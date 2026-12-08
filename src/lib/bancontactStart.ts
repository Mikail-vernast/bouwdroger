/**
 * Starts a Bancontact Pro payment for a prepared booking and stores the booking
 * in KV, so the callback or the status lookup can turn it into an order.
 *
 * Shared by two routes:
 * - `api/bancontact-checkout.ts`: Bancontact on its own (phone: the app opens).
 * - `api/checkout.ts?qr=1`: on a computer, the KBC Bancontact QR next to the
 *   Stripe form on the same page (08-12-2026). The Stripe session id is stored
 *   with the booking: before we acknowledge a Bancontact payment that session is
 *   expired, so the customer can never pay twice (see `bancontactAfhandeling.ts`).
 */
import { toCents } from "./booking.js";
import { betaalPad } from "./betaalTaal.js";
import { type VoorbereideBoeking } from "./boekingAanvraag.js";
import { bancontactApi, type BancontactBetaling, type BancontactOmgeving, type BoekingSamenvatting, tekenToken } from "./bancontactPro.js";
import { bewaarBoeking } from "./bancontactOpslag.js";
import { deviceLineLabel } from "./verhuur.js";

export type QrStart =
  | { ok: true; betaling: BancontactBetaling & { checkout: string }; token: string; cents: number }
  | { ok: false; reden: string; status: number };

export async function startBancontact(
  omgeving: BancontactOmgeving,
  boeking: VoorbereideBoeking,
  extra: { stripeSessionId?: string } = {},
): Promise<QrStart> {
  const { taal, email, reference, origin, query, summary, period, lines, metadata } = boeking;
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
  // Valid longer than the hold: whoever comes back after half an hour must still learn whether they paid.
  const token = await tekenToken({ r: reference, a: cents, e: Date.now() + 24 * 60 * 60_000, s: samenvatting }, omgeving.key);

  /*
    KBC's firewall answers 403 to any payment whose callback or return URL points
    at localhost. Locally nothing can reach us anyway: the page polls
    `/api/bancontact-status`, so a harmless public placeholder is enough.
  */
  // Also LAN test addresses (192.168.x.x, 10.x, *.nip.io): KBC's firewall rejects those too (403, 08-12-2026).
  const lokaal =
    /^https?:\/\/(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|[^/]+\.nip\.io)(:\d+)?$/.test(origin);
  const extern = lokaal ? "https://example.com" : origin;

  const api = bancontactApi(omgeving);
  let aangemaakt: Awaited<ReturnType<typeof api.maak>>;
  try {
    aangemaakt = await api.maak({
      amount: cents,
      currency: "EUR",
      // `reference` (max 35) shows up in the Bancontact portal and in every callback.
      reference,
      // What the customer sees in the app (max 140).
      description: `Vernast bouwdrogers ${reference}`,
      callbackUrl: `${extern}/api/bancontact-callback?t=${encodeURIComponent(token)}`,
      // Only the hosted payment page returns to returnUrl (spec v3).
      returnUrl: `${extern}${betaalPad("/verhuur/boeking", taal)}?${query}&bc=${encodeURIComponent(token)}`,
    });
  } catch (error: unknown) {
    return { ok: false, reden: `bancontact: ${error instanceof Error ? error.message : "onbekende fout"}`, status: 502 };
  }

  const betaling = aangemaakt.betaling;
  if (!aangemaakt.ok || !betaling?.checkout) {
    return { ok: false, reden: `bancontact http ${aangemaakt.status}`, status: 502 };
  }

  /*
    Store the booking before the customer can pay: the callback needs it to
    create the order. If that fails, cancel the payment right away — a payment
    nobody can deliver must not be scannable.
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
      ...(extra.stripeSessionId ? { stripeSessionId: extra.stripeSessionId } : {}),
    });
  } catch (error: unknown) {
    await api.annuleer(betaling.paymentId);
    return { ok: false, reden: `bancontact: opslag (${error instanceof Error ? error.message : error})`, status: 503 };
  }

  return { ok: true, betaling: { ...betaling, checkout: betaling.checkout }, token, cents };
}
