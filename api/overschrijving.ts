/**
 * Boeken met betaling via overschrijving — voor wie op de computer wil betalen
 * zonder app of kaart.
 *
 * POST (?t=<bancontact-token> als de klant uit het Bancontact-paneel komt) met
 * dezelfde payload als `/api/checkout`. Zelfde validatie, prijs en
 * beschikbaarheid (`bereidBoekingVoor`). Daarna:
 *   1. een lopende Bancontact-betaling annuleren (nooit twee betalingen);
 *   2. de order als ONBETAALD naar het portaal (`ov_<referentie>`): de
 *      toestellen liggen vast, het portaal mailt IBAN + gestructureerde
 *      mededeling, en Ponto koppelt de overschrijving later aan de order;
 *   3. de bezoeker krijgt dezelfde gegevens meteen op het scherm.
 *
 * Alleen als de levering minstens OVERSCHRIJVING_MIN_WERKDAGEN weg is: een
 * overschrijving heeft tijd nodig. Buiten productie een TEST-order.
 */
import { annuleerVoorWissel } from "../src/lib/bancontactAfhandeling.js";
import { bancontactOmgeving, isProductieHost } from "../src/lib/bancontactPro.js";
import { bereidBoekingVoor, json } from "../src/lib/boekingAanvraag.js";
import { toCents } from "../src/lib/booking.js";
import {
  betaalUiterlijk,
  gestructureerd,
  overschrijvingMogelijk,
  VERNAST_BIC,
  VERNAST_IBAN,
} from "../src/lib/overschrijvingDatum.js";
import { notifyNewOrder } from "../src/lib/slack.js";
import { overschrijvingPayload } from "../src/lib/overschrijving.js";
import { logSyncFailure, pushOrderToVernast } from "../src/lib/vernastSync.js";

export async function POST(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const test = !isProductieHost(url.hostname);

  /*
    Eerst een lopende Bancontact-betaling stoppen. Al betaald? Dan niets doen:
    de pagina blijft navragen en toont de bevestiging.
  */
  const bc = url.searchParams.get("t");
  if (bc) {
    const omgeving = bancontactOmgeving(url.hostname);
    if (omgeving) {
      const wissel = await annuleerVoorWissel(omgeving, bc);
      if (wissel === "betaald") return json({ status: "betaald" });
      if (wissel === "bezig") return json({ status: "bezig" }, 409);
    }
  }

  const boeking = await bereidBoekingVoor(request.clone(), "checkout");
  if (boeking instanceof Response) return boeking;
  const { email, reference, summary, metadata } = boeking;

  const leverdatum = metadata.leverdatum ?? metadata.huur_start ?? "";
  if (!overschrijvingMogelijk(leverdatum)) {
    return json(
      {
        error: "Voor deze leverdatum is een overschrijving te traag. Betaal met Bancontact of met de kaart.",
        code: "te_snel",
      },
      409,
    );
  }

  const cents = toCents(summary.payableGross);
  const payload = overschrijvingPayload({ reference, metadata, email, cents, test });
  const sync = await pushOrderToVernast(payload);
  logSyncFailure(`overschrijving ${reference}`, sync);
  if (!sync.ok) {
    return json({ error: "Uw boeking kon niet bewaard worden. Probeer het opnieuw of bel ons op 03 689 90 65." }, 503);
  }

  // Het team hoort het bij een echte boeking; een test laat het met rust.
  if (!test) await notifyNewOrder({ payload, pickup: false, orderUrl: url.origin }).catch(() => undefined);

  const ref = typeof sync.data?.payment_reference === "string" ? sync.data.payment_reference : null;
  return json({
    status: "aangemaakt",
    reference,
    cents,
    iban: VERNAST_IBAN,
    bic: VERNAST_BIC,
    // Zonder mededeling (oud portaal) betaalt de klant met het ordernummer; dat koppelt het team met de hand.
    mededeling: ref ? gestructureerd(ref) : reference,
    gestructureerd: ref !== null,
    betaalUiterlijk: betaalUiterlijk(leverdatum),
    test,
  });
}
