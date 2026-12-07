// @vitest-environment node
/**
 * Bancontact Pro (sandbox) naast Stripe.
 *
 * Wat hier vast moet liggen:
 * - nooit actief op een productiedomein, ook niet mét sleutel;
 * - het bedrag komt van de server (zelfde `bereidBoekingVoor` als Stripe);
 * - een token van iemand anders, of een ander bedrag, levert nooit "betaald";
 * - een betaling die op ons wacht (PENDING_MERCHANT_ACKNOWLEDGEMENT) wordt
 *   alleen erkend als ze bij de boeking hoort;
 * - na betaling één order naar het portaal, gemarkeerd als TEST, één mail aan
 *   de klant, geen teammail en geen Slack — ook als callback en navraag allebei komen.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("stripe", () => ({ default: class {} }));
vi.mock("../lib/slack.js", () => ({ postToSlack: vi.fn(), logSlackFailure: vi.fn(), notifyNewOrder: vi.fn() }));
vi.mock("../lib/mail.js", () => ({ alertAvailabilityFailure: vi.fn(async () => {}), sendPaidBookingMails: vi.fn() }));
const pushOrderToVernast = vi.fn(async (_p: unknown) => ({ ok: true }));
vi.mock("../lib/vernastSync.js", () => ({
  pushOrderToVernast: (p: unknown) => pushOrderToVernast(p),
  logSyncFailure: vi.fn(),
}));

const holdForSession = vi.fn(async () => ({ ok: true }));
const releaseHold = vi.fn(async () => ({ ok: true }));
vi.mock("../lib/availability.js", () => ({
  alarmAvailabilityFailure: vi.fn(),
  availabilityVerdict: () => "vrij",
  CHECK_UNAVAILABLE_CODE: "controle_onbereikbaar",
  CHECK_UNAVAILABLE_ERROR: "x",
  checkOne: vi.fn(async () => ({ ok: true, answer: { blocked_start_dates: [] } })),
  holdForSession: (...a: unknown[]) => holdForSession(...(a as [])),
  releaseHold: (...a: unknown[]) => releaseHold(...(a as [])),
  logAvailabilityFailure: vi.fn(),
}));
vi.mock("../lib/bookingEvents.js", () => ({ recordBookingEvent: vi.fn() }));

const { POST: maak, GET: aan } = await import("../../api/bancontact-checkout.js");
const { GET: status } = await import("../../api/bancontact-status.js");
const { POST: callback } = await import("../../api/bancontact-callback.js");
const { sandboxActief, tekenToken, leesToken, magErkennen, isBetaald } = await import("../lib/bancontactPro.js");
const { setBancontactOpslag } = await import("../lib/bancontactOpslag.js");
const { notifyNewOrder } = await import("../lib/slack.js");
const { sendPaidBookingMails } = await import("../lib/mail.js");
const { bookingSummary, normalizeOptions, toCents } = await import("../lib/booking.js");
const { parseConfig } = await import("../lib/verhuur.js");

const SLEUTEL = "test-sleutel-preprod";
const PREVIEW = "https://calc-test-bouwdroger.vernast-v2.workers.dev";
const PAY_ID = "abcdefghij1234567890ABCD";
let ip = 0;

function inDagen(n: number): string {
  return new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
}

const boeking = {
  config: { size: "100", heat: "0" },
  options: {},
  customer: {
    name: "Test Klant", mail: "test@example.com", tel: "0470 00 00 00", type: "part",
    addr: "Stationsstraat 1", land: "BE", post: "2620", city: "Hemiksem",
  },
  delivery: { date: inDagen(5), slot: "10:00 – 12:00" },
};

function req(url: string, init: RequestInit = {}): Request {
  ip += 1;
  return new Request(url, {
    ...init,
    headers: { "content-type": "application/json", "cf-connecting-ip": `10.9.${ip >> 8}.${ip & 255}`, ...(init.headers ?? {}) },
  });
}

/** Nagebootste Bancontact-API: onthoudt wat er gevraagd en erkend werd. */
let remote: { status: string; amount: number; reference?: string };
const gevraagd: Record<string, unknown>[] = [];
const erkend: unknown[] = [];

beforeEach(() => {
  process.env.BANCONTACT_API_KEY_PREPROD = SLEUTEL;
  gevraagd.length = 0;
  erkend.length = 0;
  holdForSession.mockClear();
  releaseHold.mockClear();
  pushOrderToVernast.mockClear();
  pushOrderToVernast.mockImplementation(async () => ({ ok: true }));
  vi.mocked(sendPaidBookingMails).mockClear();
  const kv = new Map<string, string>();
  setBancontactOpslag({
    get: async (k) => kv.get(k) ?? null,
    put: async (k, v) => void kv.set(k, v),
  });
  vi.stubGlobal("fetch", vi.fn(async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    expect(url.startsWith("https://merchant.api.preprod.bancontact.net/v3/payments")).toBe(true);
    expect((init?.headers as Record<string, string>).Authorization).toBe(`Bearer ${SLEUTEL}`);
    if (url.endsWith("/v3/payments") && init?.method === "POST") {
      const body = JSON.parse(String(init.body));
      gevraagd.push(body);
      remote = { status: "PENDING", amount: body.amount, reference: body.reference };
      return Response.json({
        paymentId: PAY_ID, status: "PENDING", amount: body.amount, reference: body.reference,
        _links: { checkout: { href: "https://payconiq.test/checkout/x" } },
      }, { status: 201 });
    }
    if (url.endsWith("/acknowledge")) {
      erkend.push(JSON.parse(String(init?.body)));
      remote = { ...remote, status: "SUCCEEDED" };
      return new Response(null, { status: 202 });
    }
    return Response.json({ paymentId: PAY_ID, ...remote });
  }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  setBancontactOpslag(null);
  delete process.env.BANCONTACT_API_KEY_PREPROD;
});

describe("waar de sandbox aanstaat", () => {
  it("nooit op een productiedomein, ook niet met sleutel", () => {
    expect(sandboxActief("vernast-bouwdrogers.be", SLEUTEL)).toBe(false);
    expect(sandboxActief("www.vernast-bouwdrogers.be", SLEUTEL)).toBe(false);
    expect(sandboxActief("bouwdrogerservice.be", SLEUTEL)).toBe(false);
    // Met een punt achteraan is het dezelfde site (Codex-review).
    expect(sandboxActief("vernast-bouwdrogers.be.", SLEUTEL)).toBe(false);
    expect(sandboxActief("VERNAST-BOUWDROGERS.BE..", SLEUTEL)).toBe(false);
    expect(sandboxActief("calc-test-bouwdroger.vernast-v2.workers.dev", SLEUTEL)).toBe(true);
    expect(sandboxActief("localhost", SLEUTEL)).toBe(true);
    expect(sandboxActief("localhost", undefined)).toBe(false);
  });

  it("de routes weigeren op productie", async () => {
    const r = await maak(req("https://vernast-bouwdrogers.be/api/bancontact-checkout", { method: "POST", body: JSON.stringify(boeking) }));
    expect(r.status).toBe(404);
    expect(gevraagd).toHaveLength(0);
    expect(await (await aan(req("https://vernast-bouwdrogers.be/api/bancontact-checkout"))).json()).toEqual({ enabled: false });
    expect(await (await aan(req(`${PREVIEW}/api/bancontact-checkout`))).json()).toEqual({ enabled: true });
  });
});

describe("het token", () => {
  const token = { r: "VRN-2026-ABCDEFGH", a: 12345, e: Date.now() + 60_000, s: {} as never };

  it("leest terug wat we tekenden", async () => {
    const raw = await tekenToken(token, SLEUTEL);
    expect((await leesToken(raw, SLEUTEL))?.a).toBe(12345);
  });

  it("weigert een aangepast bedrag, een andere sleutel en een vervallen token", async () => {
    const raw = await tekenToken(token, SLEUTEL);
    const [body, sig] = raw.split(".");
    const vals = Buffer.from(JSON.stringify({ ...token, a: 1 })).toString("base64url");
    expect(await leesToken(`${vals}.${sig}`, SLEUTEL)).toBeNull();
    expect(await leesToken(raw, "andere-sleutel")).toBeNull();
    expect(await leesToken(`${body}.${sig}`, SLEUTEL, token.e + 1)).toBeNull();
    expect(await leesToken("onzin", SLEUTEL)).toBeNull();
  });

  it("erkent en bevestigt alleen wat bij de boeking hoort", () => {
    const ack = { paymentId: PAY_ID, status: "PENDING_MERCHANT_ACKNOWLEDGEMENT", amount: 12345, reference: token.r };
    expect(magErkennen(ack, token)).toBe(true);
    expect(magErkennen({ ...ack, amount: 12344 }, token)).toBe(false);
    expect(magErkennen({ ...ack, reference: "VRN-2026-ANDERE00" }, token)).toBe(false);
    expect(isBetaald({ ...ack, status: "SUCCEEDED" }, token)).toBe(true);
    expect(isBetaald({ ...ack, status: "SUCCEEDED", amount: 1 }, token)).toBe(false);
    // Zonder referentie is het niet de onze.
    expect(isBetaald({ ...ack, status: "SUCCEEDED", reference: undefined }, token)).toBe(false);
    expect(magErkennen({ ...ack, reference: undefined }, token)).toBe(false);
  });
});

describe("boeken met Bancontact", () => {
  async function start() {
    const r = await maak(req(`${PREVIEW}/api/bancontact-checkout`, { method: "POST", body: JSON.stringify(boeking) }));
    expect(r.status).toBe(200);
    return (await r.json()) as { checkoutUrl: string; paymentId: string; reference: string; token: string };
  }

  it("vraagt het bedrag dat de server berekent, met hold en terugkeer naar de boekingspagina", async () => {
    const d = await start();
    expect(d.checkoutUrl).toBe("https://payconiq.test/checkout/x");
    const verwacht = bookingSummary(
      parseConfig(new URLSearchParams(boeking.config)),
      normalizeOptions({ land: "BE", postcode: "2620" }),
    );
    expect(gevraagd[0].amount).toBe(toCents(verwacht.payableGross));
    expect(gevraagd[0].reference).toBe(d.reference);
    expect(String(gevraagd[0].returnUrl)).toMatch(new RegExp(`^${PREVIEW}/verhuur/boeking\\?.*&bc=`));
    expect(String(gevraagd[0].callbackUrl)).toMatch(new RegExp(`^${PREVIEW}/api/bancontact-callback\\?t=`));
    // Geen persoonsgegevens in de URL's die naar Bancontact gaan.
    expect(String(gevraagd[0].returnUrl)).not.toContain("example.com");
    expect(decodeURIComponent(String(gevraagd[0].callbackUrl))).not.toMatch(/Test Klant|Stationsstraat|0470/);
    expect(holdForSession).toHaveBeenCalledWith(expect.objectContaining({ stripeSessionId: `bc_${d.reference}` }));
  });

  it("wacht, erkent de betaling, en levert één TEST-order af", async () => {
    const d = await start();
    const vraag = () => status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`));

    expect((await (await vraag()).json()).status).toBe("bezig");

    remote = { ...remote, status: "PENDING_MERCHANT_ACKNOWLEDGEMENT" };
    const klaar = await (await vraag()).json();
    expect(erkend).toEqual([{ amount: gevraagd[0].amount, currency: "EUR" }]);
    expect(klaar.status).toBe("betaald");
    expect(klaar.reference).toBe(d.reference);
    expect(klaar.order.package).toBeTruthy();
    expect(releaseHold).toHaveBeenCalledWith(`bc_${d.reference}`);

    expect(pushOrderToVernast).toHaveBeenCalledTimes(1);
    const order = pushOrderToVernast.mock.calls[0][0] as Record<string, unknown>;
    expect(order).toMatchObject({
      source: "stripe",
      external_id: `bc_${PAY_ID}`,
      stripe_session_id: `bc_${PAY_ID}`,
      order_number: d.reference,
      payment_status: "paid",
      amount_paid: (gevraagd[0].amount as number) / 100,
      email: "test@example.com",
      online_payment_method: "bancontact",
    });
    expect(String(order.last_name)).toContain("TEST Bancontact");
    expect(String(order.customer_note)).toMatch(/^TEST — Bancontact Pro-sandbox/);
    expect(order.rental_start_date).toBeTruthy();
    expect(order.order_lines).toBeTruthy();

    expect(sendPaidBookingMails).toHaveBeenCalledTimes(1);
    expect(vi.mocked(sendPaidBookingMails).mock.calls[0][1]).toEqual({ team: false });
    expect(notifyNewOrder).not.toHaveBeenCalled();

    // Callback én nog een navraag: geen tweede order, geen tweede mail.
    await callback(req(`${PREVIEW}/api/bancontact-callback?t=${encodeURIComponent(d.token)}`, {
      method: "POST", body: JSON.stringify({ paymentId: PAY_ID }),
    }));
    await vraag();
    expect(pushOrderToVernast).toHaveBeenCalledTimes(1);
    expect(sendPaidBookingMails).toHaveBeenCalledTimes(1);
  });

  it("portaal onbereikbaar: klant ziet betaald, callback laat Bancontact opnieuw proberen", async () => {
    const d = await start();
    remote = { ...remote, status: "SUCCEEDED" };
    pushOrderToVernast.mockImplementation(async () => ({ ok: false, reason: "down" }));
    const r = await (await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`))).json();
    expect(r.status).toBe("betaald");
    expect(sendPaidBookingMails).not.toHaveBeenCalled();
    const cb = await callback(req(`${PREVIEW}/api/bancontact-callback?t=${encodeURIComponent(d.token)}`, {
      method: "POST", body: JSON.stringify({ paymentId: PAY_ID }),
    }));
    expect(cb.status).toBe(500);
    pushOrderToVernast.mockImplementation(async () => ({ ok: true }));
    const cb2 = await callback(req(`${PREVIEW}/api/bancontact-callback?t=${encodeURIComponent(d.token)}`, {
      method: "POST", body: JSON.stringify({ paymentId: PAY_ID }),
    }));
    expect(cb2.status).toBe(200);
    expect(sendPaidBookingMails).toHaveBeenCalledTimes(1);
  });

  it("een andere betaling met hetzelfde token levert niets af", async () => {
    const d = await start();
    remote = { ...remote, status: "SUCCEEDED" };
    // Een callback voor een andere betaling met een geldig token van deze boeking.
    await callback(req(`${PREVIEW}/api/bancontact-callback?t=${encodeURIComponent(d.token)}`, {
      method: "POST", body: JSON.stringify({ paymentId: "ANDEREBETALING1234567890" }),
    }));
    expect(pushOrderToVernast).not.toHaveBeenCalled();
  });

  it("een callback met een ander paymentId laat niets erkennen (Codex-review)", async () => {
    const d = await start();
    remote = { ...remote, status: "PENDING_MERCHANT_ACKNOWLEDGEMENT" };
    const r = await callback(req(`${PREVIEW}/api/bancontact-callback?t=${encodeURIComponent(d.token)}`, {
      method: "POST", body: JSON.stringify({ paymentId: "anotherPayment1234567890" }),
    }));
    expect(r.status).toBe(200);
    expect(erkend).toHaveLength(0);
    expect(pushOrderToVernast).not.toHaveBeenCalled();
  });

  it("zonder opslag begint er geen betaling", async () => {
    setBancontactOpslag(null);
    const r = await maak(req(`${PREVIEW}/api/bancontact-checkout`, { method: "POST", body: JSON.stringify(boeking) }));
    expect(r.status).toBe(503);
    expect(gevraagd).toHaveLength(0);
  });

  it("erkent niets met een ander bedrag", async () => {
    const d = await start();
    remote = { ...remote, status: "PENDING_MERCHANT_ACKNOWLEDGEMENT", amount: remote.amount + 1 };
    const r = await (await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`))).json();
    expect(r.status).toBe("bezig");
    expect(erkend).toHaveLength(0);
  });

  it("een mislukte betaling geeft de toestellen vrij", async () => {
    const d = await start();
    remote = { ...remote, status: "EXPIRED" };
    const r = await (await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`))).json();
    expect(r.status).toBe("mislukt");
    expect(releaseHold).toHaveBeenCalledWith(`bc_${d.reference}`);
  });

  it("de callback zonder geldig token doet niets", async () => {
    const r = await callback(req(`${PREVIEW}/api/bancontact-callback?t=vals`, { method: "POST", body: JSON.stringify({ paymentId: PAY_ID }) }));
    expect(r.status).toBe(200);
    expect(erkend).toHaveLength(0);
  });

  it("de callback erkent via dezelfde weg", async () => {
    const d = await start();
    remote = { ...remote, status: "PENDING_MERCHANT_ACKNOWLEDGEMENT" };
    const r = await callback(req(`${PREVIEW}/api/bancontact-callback?t=${encodeURIComponent(d.token)}`, {
      method: "POST", body: JSON.stringify({ paymentId: PAY_ID, status: "SUCCEEDED" }),
    }));
    expect(r.status).toBe(200);
    expect(erkend).toHaveLength(1);
  });
});
