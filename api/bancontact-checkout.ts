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
import { toCents } from "../src/lib/booking.js";
import { betaalPad, foutmelding } from "../src/lib/betaalTaal.js";
import { bereidBoekingVoor, HOLD_MINUTES, json } from "../src/lib/boekingAanvraag.js";
import { werkBetalingBij } from "../src/lib/bancontactAfhandeling.js";
import { bancontactApi, bancontactOmgeving, holdId, leesToken, tekenToken, type BoekingSamenvatting } from "../src/lib/bancontactPro.js";
import { bewaarBoeking, heeftOpslag, leesBoeking } from "../src/lib/bancontactOpslag.js";
import { deviceLineLabel } from "../src/lib/verhuur.js";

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
  const { taal, email, reference, origin, query, summary, period, lines, metadata, refused } = boeking;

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
  const token = await tekenToken({ r: reference, a: cents, e: Date.now() + 24 * 60 * 60_000, s: samenvatting }, omgeving.key);

  const api = bancontactApi(omgeving);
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
    De boeking bewaren vóór de klant kan betalen: de callback moet ze vinden om
    er een order van te maken. Lukt dat niet, dan de betaling meteen annuleren —
    een betaling die niemand kan afleveren hoort niet scanbaar te zijn.
  */
  try {
    await bewaarBoeking({
      reference,
      paymentId: betaling.paymentId,
      cents,
      email,
      metadata,
      orderUrl: `${origin}${betaalPad("/verhuur/boeking", taal)}?${query}`,
      createdAt: new Date().toISOString(),
      test: omgeving.test,
    });
  } catch (error: unknown) {
    console.error(`[bancontact-checkout] ${reference} niet bewaard: ${error instanceof Error ? error.message : error}`);
    await api.annuleer(betaling.paymentId);
    return refused(
      json({ error: foutmelding("Betaling kon niet gestart worden. Probeer het opnieuw of bel ons op 03 689 90 65.", taal) }, 503),
      "stripe_fout",
      "bancontact: opslag",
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
    cents,
    // Tot wanneer de toestellen vastliggen; de pagina toont het als "geldig tot".
    geldigTot: Date.now() + HOLD_MINUTES * 60_000,
  });
}

export async function DELETE(request: Request): Promise<Response> {
  const omgeving = bancontactOmgeving(new URL(request.url).hostname);
  if (!omgeving) return json({ error: "Niet gevonden." }, 404);
  const token = await leesToken(new URL(request.url).searchParams.get("t"), omgeving.key);
  const boeking = token ? await leesBoeking(token.r) : null;
  if (!token || !boeking || boeking.test !== omgeving.test) return json({ error: "Niet gevonden." }, 404);

  await bancontactApi(omgeving).annuleer(boeking.paymentId);
  // Daarna de echte stand: geannuleerd (hold vrij), of toch net betaald.
  const uitkomst = await werkBetalingBij(omgeving, boeking.paymentId, token);
  if (uitkomst === "betaald" || uitkomst === "betaald_niet_afgeleverd") return json({ status: "betaald" });
  if (uitkomst === "mislukt") return json({ status: "geannuleerd" });
  // Nog niet zeker (Bancontact onbereikbaar, of de klant is net aan het bevestigen).
  return json({ status: "bezig" }, 409);
}
