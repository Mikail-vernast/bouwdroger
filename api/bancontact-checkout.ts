/**
 * Boeken met Bancontact Pro. Op een preview of localhost de sandbox (TEST-
 * orders), op een productiedomein de live-omgeving — zie `bancontactOmgeving`.
 *
 * GET  → `{ enabled }`: staat Bancontact aan op dit domein? De boekingspagina
 *        rekent dan via Bancontact af in plaats van Stripe.
 * POST → zelfde payload als `/api/checkout`. Zelfde validatie, prijs en
 *        beschikbaarheidscontrole (`bereidBoekingVoor`), daarna een betaling bij
 *        Bancontact en een hold op de toestellen. Antwoord: de betaalpagina van
 *        Bancontact (`checkoutUrl`) waar de browser heen gaat.
 *
 * DELETE ?t=<token> → de klant kiest toch voor de kaart (Stripe): de betaling
 *        bij Bancontact annuleren en de hold vrijgeven, zodat de Stripe-sessie
 *        de toestellen meteen kan vastleggen. Al betaald? Dan `{ status: "betaald" }`
 *        en gebeurt er niets — nooit twee keer laten betalen.
 *
 * Na betaling: order naar het portaal (sandbox als TEST), zie `src/lib/bancontactLevering.ts`.
 */
import { holdForSession, logAvailabilityFailure } from "../src/lib/availability.js";
import { foutmelding } from "../src/lib/betaalTaal.js";
import { bereidBoekingVoor, HOLD_MINUTES, json } from "../src/lib/boekingAanvraag.js";
import { annuleerVoorWissel } from "../src/lib/bancontactAfhandeling.js";
import { bancontactOmgeving, holdId } from "../src/lib/bancontactPro.js";
import { heeftOpslag } from "../src/lib/bancontactOpslag.js";
import { startBancontact } from "../src/lib/bancontactStart.js";

export async function GET(request: Request): Promise<Response> {
  const omgeving = bancontactOmgeving(new URL(request.url).hostname);
  return json({ enabled: omgeving !== null && heeftOpslag(), test: omgeving?.test ?? null });
}

export async function POST(request: Request): Promise<Response> {
  const omgeving = bancontactOmgeving(new URL(request.url).hostname);
  if (!omgeving) {
    return json({ error: "Betalen met Bancontact is hier niet beschikbaar." }, 404);
  }
  // Zonder opslag kan een betaalde boeking nooit een order worden: dan niet beginnen.
  if (!heeftOpslag()) {
    console.error("[bancontact-checkout] BANCONTACT_BOEKINGEN ontbreekt");
    return json({ error: "Betalen met Bancontact is tijdelijk niet beschikbaar." }, 503);
  }

  const boeking = await bereidBoekingVoor(request, "checkout");
  if (boeking instanceof Response) return boeking;
  const gestart = await startBancontact(omgeving, boeking);
  if ("reden" in gestart) {
    console.error(`[bancontact-checkout] ${boeking.reference} niet gestart: ${gestart.reden}`);
    return boeking.refused(
      json({ error: foutmelding("Betaling kon niet gestart worden. Probeer het opnieuw of bel ons op 03 689 90 65.", boeking.taal) }, gestart.status),
      "stripe_fout",
      gestart.reden.slice(0, 180),
    );
  }
  const { betaling, token, cents } = gestart;
  const { reference, summary, period, lines } = boeking;

  /*
    Zelfde hold als bij Stripe, met een eigen sleutel (`bc_<referentie>`), zodat
    de toestellen apart liggen terwijl de klant in zijn app betaalt.
  */
  const hold = await holdForSession({
    stripeSessionId: holdId(reference),
    orderNumber: reference,
    start: period.start,
    days: summary.days,
    items: lines,
    minutes: HOLD_MINUTES,
  });
  logAvailabilityFailure(`hold ${holdId(reference)}`, hold);

  /*
    Op een computer laadt de gehoste pagina van Bancontact in preprod geen QR;
    de boekingspagina toont dan zelf de QR (`qrcode`). Op gsm gaat de klant via
    de betaalpagina naar zijn app en komt via returnUrl terug.
  */
  return json({
    checkoutUrl: betaling.checkout,
    qrcode: betaling.qrcode ?? null,
    paymentId: betaling.paymentId,
    reference,
    token,
    cents,
    // Tot wanneer de toestellen vastliggen; de pagina toont het als "geldig tot".
    geldigTot: Date.now() + HOLD_MINUTES * 60_000,
  });
}

export async function DELETE(request: Request): Promise<Response> {
  const omgeving = bancontactOmgeving(new URL(request.url).hostname);
  if (!omgeving) return json({ error: "Niet gevonden." }, 404);
  const uitkomst = await annuleerVoorWissel(omgeving, new URL(request.url).searchParams.get("t"));
  if (uitkomst === "onbekend") return json({ error: "Niet gevonden." }, 404);
  // Nog niet zeker (Bancontact onbereikbaar, of de klant is net aan het bevestigen): 409.
  return json({ status: uitkomst }, uitkomst === "bezig" ? 409 : 200);
}
