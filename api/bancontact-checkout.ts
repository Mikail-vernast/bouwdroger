/**
 * Boeken met Bancontact Pro — SANDBOX (preprod), alleen buiten productie.
 *
 * GET  → `{ enabled }`: staat de Bancontact-sandbox aan op dit domein? De
 *        boekingspagina toont dan de Bancontact-knop in plaats van Stripe.
 * POST → zelfde payload als `/api/checkout`. Zelfde validatie, prijs en
 *        beschikbaarheidscontrole (`bereidBoekingVoor`), daarna een betaling bij
 *        Bancontact en een hold op de toestellen. Antwoord: de betaalpagina van
 *        Bancontact (`checkoutUrl`) waar de browser heen gaat.
 *
 * Waarom geen order naar het portaal: zie `src/lib/bancontactPro.ts`.
 */
import { holdForSession, logAvailabilityFailure } from "../src/lib/availability.js";
import { toCents } from "../src/lib/booking.js";
import { betaalPad, foutmelding } from "../src/lib/betaalTaal.js";
import { bereidBoekingVoor, HOLD_MINUTES, json } from "../src/lib/boekingAanvraag.js";
import { bancontactApi, holdId, sandboxActief, tekenToken, type BoekingSamenvatting } from "../src/lib/bancontactPro.js";
import { deviceLineLabel } from "../src/lib/verhuur.js";

function sleutel(): string | undefined {
  return process.env.BANCONTACT_API_KEY_PREPROD || undefined;
}

export async function GET(request: Request): Promise<Response> {
  return json({ enabled: sandboxActief(new URL(request.url).hostname, sleutel()) });
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = sleutel();
  if (!apiKey || !sandboxActief(new URL(request.url).hostname, apiKey)) {
    return json({ error: "Betalen met Bancontact is hier niet beschikbaar." }, 404);
  }

  const boeking = await bereidBoekingVoor(request, "checkout");
  if (boeking instanceof Response) return boeking;
  const { taal, reference, origin, query, summary, period, lines, metadata, refused } = boeking;

  const cents = toCents(summary.payableGross);
  const samenvatting: BoekingSamenvatting = {
    package: metadata.pakket,
    devices: lines.map(deviceLineLabel),
    deliveryDate: metadata.leverdatum,
    deliverySlot: metadata.tijdslot,
    rentalStart: period.start,
    rentalEnd: period.end,
    rentalDays: summary.days,
    total: Number(metadata.totaal_incl_btw),
    paid: Number(metadata.nu_betaald),
    balance: Number(metadata.saldo_bij_levering),
  };
  // Langer geldig dan de hold: wie na een half uur terugkomt, moet nog horen of hij betaald heeft.
  const token = await tekenToken({ r: reference, a: cents, e: Date.now() + 24 * 60 * 60_000, s: samenvatting }, apiKey);

  const api = bancontactApi(apiKey);
  let aangemaakt: Awaited<ReturnType<typeof api.maak>>;
  try {
    aangemaakt = await api.maak({
      amount: cents,
      currency: "EUR",
      // `reference` (max 35) zien we terug in het portaal van Bancontact en in elke callback.
      reference,
      // Wat de klant in zijn app ziet (max 140).
      description: `Vernast bouwdrogers ${reference}`,
      callbackUrl: `${origin}/api/bancontact-callback?t=${encodeURIComponent(token)}`,
      // Alleen de gehoste betaalpagina stuurt terug naar returnUrl (spec v3).
      returnUrl: `${origin}${betaalPad("/verhuur/boeking", taal)}?${query}&bc=${encodeURIComponent(token)}`,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "onbekende fout";
    console.error(`[bancontact-checkout] ${reference} niet aangemaakt: ${message}`);
    return refused(
      json({ error: foutmelding("Betaling kon niet gestart worden. Probeer het opnieuw of bel ons op 03 689 90 65.", taal) }, 502),
      "stripe_fout",
      `bancontact: ${message.slice(0, 180)}`,
    );
  }

  const betaling = aangemaakt.betaling;
  if (!aangemaakt.ok || !betaling?.checkout) {
    console.error(`[bancontact-checkout] ${reference}: status ${aangemaakt.status}, geen betaalpagina`);
    return refused(
      json({ error: foutmelding("Betaling kon niet gestart worden. Probeer het opnieuw of bel ons op 03 689 90 65.", taal) }, 502),
      "stripe_fout",
      `bancontact http ${aangemaakt.status}`,
    );
  }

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
  });
}
