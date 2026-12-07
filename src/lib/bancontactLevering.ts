/**
 * Een betaalde Bancontact-boeking afleveren: order naar het portaal, hold vrij,
 * bevestigingsmail naar de klant.
 *
 * Zelfde vertaling als bij Stripe (`sessionToVernast`), zodat een Bancontact-
 * order in het portaal er precies zo uitziet als een Stripe-order. Wat anders is:
 *
 * - SANDBOX = TESTORDER. Elke order die hierlangs komt is met de preprod van
 *   Bancontact betaald, dus er is geen geld. Ze komt wel echt in het portaal
 *   (keuze Brent, 07-12-2026: "ik wil dat er een echte order doorkomt"), maar
 *   gemarkeerd: "(TEST Bancontact)" achter de achternaam en een waarschuwing
 *   vooraan de notitie. Een factuur maakt het portaal pas bij de ophaling, dus
 *   een geannuleerde testorder laat geen factuurnummer achter.
 * - Geen Slack-melding en geen interne mail: het team hoort niet uit te rukken
 *   voor een test. De klant (de tester) krijgt wél zijn bevestigingsmail.
 * - Idempotent zoals bij Stripe: het portaal op `(source, external_id)`, de mail
 *   met een vlag in de opslag. Callback en navraag kunnen tegelijk lopen.
 */
import type Stripe from "stripe";
import { logAvailabilityFailure, releaseHold } from "./availability.js";
import { bewaarBoeking, leesBoeking, type WachtendeBoeking } from "./bancontactOpslag.js";
import { holdId } from "./bancontactPro.js";
import { sendPaidBookingMails } from "./mail.js";
import { sessionToVernast } from "./vernastOrder.js";
import { logSyncFailure, pushOrderToVernast, type VernastOrderPayload } from "./vernastSync.js";

export const TEST_NOTITIE = "TEST — Bancontact Pro-sandbox, geen echt geld. Niet leveren; annuleren na de test.";

/** De vorm van een betaalde Stripe-sessie, met wat `sessionToVernast` leest. */
function alsSessie(b: WachtendeBoeking, betaaldOp: Date): Stripe.Checkout.Session {
  return {
    id: `bc_${b.paymentId}`,
    client_reference_id: b.reference,
    metadata: b.metadata,
    payment_status: "paid",
    amount_total: b.cents,
    currency: "eur",
    customer_email: b.email,
    customer_details: null,
    created: Math.floor(betaaldOp.getTime() / 1000),
  } as unknown as Stripe.Checkout.Session;
}

export function bancontactPayload(b: WachtendeBoeking, betaaldOp: Date): VernastOrderPayload {
  const payload = sessionToVernast(alsSessie(b, betaaldOp), "bancontact");
  return {
    ...payload,
    last_name: `${payload.last_name ?? ""} (TEST Bancontact)`.trim(),
    customer_note: `${TEST_NOTITIE}${payload.customer_note ? `\n${payload.customer_note}` : ""}`,
  };
}

/**
 * Levert af wat nog niet afgeleverd is. `false` als het portaal niet bereikbaar
 * was — de volgende navraag of callback probeert opnieuw.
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
    const sync = await pushOrderToVernast(payload);
    logSyncFailure(`bancontact ${reference}`, sync);
    if (!sync.ok) return false;
    b.afgeleverd = true;
    await bewaarBoeking(b);
    // De order neemt de toestellen over; de hold zou ze anders dubbel tellen.
    logAvailabilityFailure(`release ${holdId(reference)}`, await releaseHold(holdId(reference)));
  }

  if (!b.gemaild) {
    // Eerst de vlag, dan de mail: liever één gemiste testmail dan twee.
    b.gemaild = true;
    await bewaarBoeking(b);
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
      { team: false },
    );
  }
  return true;
}
