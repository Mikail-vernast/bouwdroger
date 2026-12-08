/**
 * Een betaalde Bancontact-boeking afleveren: order naar het portaal, hold vrij,
 * bevestigingsmail, en bij een echte order de Slack-melding en de teammail.
 *
 * Zelfde vertaling als bij Stripe (`sessionToVernast`), zodat een Bancontact-
 * order in het portaal er precies zo uitziet als een Stripe-order. Het portaal
 * herkent hem aan `bc_` in `stripe_session_id` (geen Stripe-sessie: geen
 * Stripe-terugbetaling, saldo via een nieuwe link).
 *
 * SANDBOX = TESTORDER. Met de preprod-sleutel is er geen geld. De order komt
 * wel echt in het portaal (keuze Brent, 07-12-2026), maar gemarkeerd:
 * "(TEST Bancontact)" achter de achternaam en een waarschuwing vooraan de
 * notitie, en zonder Slack of teammail. Een factuur maakt het portaal pas bij de
 * ophaling, dus een geannuleerde testorder laat geen factuurnummer achter.
 *
 * Idempotent zoals bij Stripe: het portaal op `(source, external_id)`, mail en
 * Slack met een vlag in de opslag. Callback, navraag en vangnet kunnen samen lopen.
 */
import type Stripe from "stripe";
import { logAvailabilityFailure, releaseHold } from "./availability.js";
import { bewaarBoeking, leesBoeking, type WachtendeBoeking } from "./bancontactOpslag.js";
import { holdId } from "./bancontactPro.js";
import { sendPaidBookingMails } from "./mail.js";
import { notifyNewOrder } from "./slack.js";
import { sessionToVernast } from "./vernastOrder.js";
import { logSyncFailure, pushOrderToVernast, type VernastOrderPayload } from "./vernastSync.js";

export const TEST_NOTITIE = "TEST — Bancontact Pro-sandbox, geen echt geld. Niet leveren; annuleren na de test.";

/** Hoe Bancontact Pro in het portaal en de mails heet (Stripe gebruikt "bancontact" voor zijn eigen variant). */
export const BETAALMETHODE = "bancontact_pro";

/**
 * Hoe de betaling in het portaal heet (`stripe_session_id` en `external_id`):
 * `bc_<paymentId>`, en `bc_test_<paymentId>` voor de sandbox. Zo sluit de
 * bankkoppeling in Vernast testbetalingen uit — die worden nooit uitbetaald.
 * Een paymentId is alfanumeriek, dus `bc_test_` is nooit een echt id.
 */
export function betaalId(b: Pick<WachtendeBoeking, "paymentId" | "test">): string {
  return b.test ? `bc_test_${b.paymentId}` : `bc_${b.paymentId}`;
}

/** Omgekeerd: het paymentId uit `bc_…` of `bc_test_…`, of null. */
export function paymentIdUit(id: string): string | null {
  const m = /^bc_(?:test_)?([A-Za-z0-9]{10,64})$/.exec(id);
  return m ? m[1] : null;
}

/**
 * De vorm van een betaalde Stripe-sessie, met wat `sessionToVernast` en de
 * verlengroute lezen. `id` = `betaalId`: zo heet de betaling overal.
 */
export function alsSessie(b: WachtendeBoeking, betaaldOp = new Date(b.createdAt)): Stripe.Checkout.Session {
  return {
    id: betaalId(b),
    client_reference_id: b.reference,
    metadata: b.metadata,
    payment_status: "paid",
    amount_total: b.cents,
    currency: "eur",
    customer_email: b.email,
    customer_details: null,
    return_url: b.orderUrl,
    created: Math.floor(betaaldOp.getTime() / 1000),
  } as unknown as Stripe.Checkout.Session;
}

export function bancontactPayload(b: WachtendeBoeking, betaaldOp?: Date): VernastOrderPayload {
  const payload = sessionToVernast(alsSessie(b, betaaldOp), BETAALMETHODE);
  if (!b.test) return payload;
  return {
    ...payload,
    last_name: `${payload.last_name ?? ""} (TEST Bancontact)`.trim(),
    customer_note: `${TEST_NOTITIE}${payload.customer_note ? `\n${payload.customer_note}` : ""}`,
  };
}

/**
 * Levert af wat nog niet afgeleverd is. `false` als het portaal niet bereikbaar
 * was — de volgende navraag, callback of het vangnet probeert opnieuw.
 */
export async function leverBancontactAf(reference: string, paymentId: string, betaaldOp = new Date()): Promise<boolean> {
  const b = await leesBoeking(reference);
  if (!b) {
    console.error(`[bancontact] ${reference}: betaald, maar geen boeking in de opslag`);
    return false;
  }
  // Alleen de betaling die bij het aanmaken bij deze boeking hoorde, nooit een andere.
  if (b.paymentId !== paymentId) {
    console.error(`[bancontact] ${reference}: betaling ${paymentId} hoort niet bij deze boeking`);
    return false;
  }

  const payload = bancontactPayload(b, betaaldOp);

  if (!b.afgeleverd) {
    // Eerst vastleggen dát er betaald is: zo vervalt de boeking niet na een
    // week als het portaal een tijd onbereikbaar blijft.
    if (!b.betaald) {
      b.betaald = true;
      await bewaarBoeking(b);
    }
    const sync = await pushOrderToVernast(payload);
    logSyncFailure(`bancontact ${reference}`, sync);
    if (!sync.ok) return false;
    /*
      Afgeleverd en de claims op Slack en mail in één write: KV aanvaardt één
      write per sleutel per seconde, en drie na elkaar liet een geweigerde
      tweede write de mail en de melding voorgoed overslaan. Eerst de claim,
      dan het bericht: liever één gemist dan twee.
    */
    b.afgeleverd = true;
    const meld = !b.test && !b.gemeld;
    const mail = !b.gemaild;
    b.gemeld = b.gemeld || meld;
    b.gemaild = true;
    await bewaarBoeking(b);
    // De order neemt de toestellen over; de hold zou ze anders dubbel tellen.
    logAvailabilityFailure(`release ${holdId(reference)}`, await releaseHold(holdId(reference)));
    // Computer checkout: the hold sat on the Stripe session under the QR.
    if (b.stripeSessionId) logAvailabilityFailure(`release ${b.stripeSessionId}`, await releaseHold(b.stripeSessionId));
    if (meld) await notifyNewOrder({ payload, pickup: false, orderUrl: b.orderUrl });
    if (mail) await stuurBevestiging(b, payload);
    return true;
  }

  // Al afgeleverd (een oudere versie, of een claim die nog openstond).
  if (!b.test && !b.gemeld) {
    b.gemeld = true;
    await bewaarBoeking(b);
    await notifyNewOrder({ payload, pickup: false, orderUrl: b.orderUrl });
  }

  if (!b.gemaild) {
    b.gemaild = true;
    await bewaarBoeking(b);
    await stuurBevestiging(b, payload);
  }
  return true;
}

async function stuurBevestiging(b: WachtendeBoeking, payload: ReturnType<typeof bancontactPayload>): Promise<void> {
  const m = b.metadata;
  await sendPaidBookingMails(
    {
      payload,
      paidAmount: b.cents / 100,
      paymentType: m.betaalwijze === "online" ? "full" : "deposit",
      discount: Number(m.korting) || 0,
      street: m.werf_straat ?? payload.address ?? "",
      zip: m.werf_postcode ?? "",
      city: m.werf_gemeente ?? "",
      orderUrl: b.orderUrl,
    },
    { team: !b.test },
  );
}
