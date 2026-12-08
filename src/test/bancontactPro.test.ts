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

vi.mock("stripe", () => ({
  default: class {
    checkout = {
      sessions: {
        // Geen Stripe-sessies: herinneringen en vangnet zien enkel Bancontact.
        list: () => ({ async *[Symbol.asyncIterator]() {} }),
        retrieve: vi.fn(),
        update: vi.fn(),
      },
    };
  },
}));
vi.mock("../lib/slack.js", () => ({
  postToSlack: vi.fn(),
  logSlackFailure: vi.fn(),
  notifyNewOrder: vi.fn(async () => {}),
  notifySyncFailure: vi.fn(async () => {}),
  notifyExtensionFailure: vi.fn(async () => {}),
}));
vi.mock("../lib/mail.js", () => ({
  alertAvailabilityFailure: vi.fn(async () => {}),
  sendPaidBookingMails: vi.fn(),
  sendPickupMails: vi.fn(),
  sendDeliveryReminderMail: vi.fn(async () => {}),
  sendExtensionOfferMail: vi.fn(async () => {}),
  sendExtensionRequest: vi.fn(async () => {}),
  alertExtensionFailure: vi.fn(async () => {}),
  alertSyncFailure: vi.fn(async () => {}),
}));
const pushExtensionToVernast = vi.fn(async (_p: unknown) => ({ ok: true }));
vi.mock("../lib/vernastExtension.js", () => ({ pushExtensionToVernast: (p: unknown) => pushExtensionToVernast(p) }));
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

const { POST: maak, GET: aan, DELETE: wissel } = await import("../../api/bancontact-checkout.js");
const { GET: status } = await import("../../api/bancontact-status.js");
const { POST: callback } = await import("../../api/bancontact-callback.js");
const { sandboxActief, tekenToken, leesToken, magErkennen, isBetaald } = await import("../lib/bancontactPro.js");
const { setBancontactOpslag, setOpslagWachttijd, leesBoeking } = await import("../lib/bancontactOpslag.js");
const await_imports = {
  extension: await import("../../api/extension.js"),
  reminders: await import("../../api/reminders.js"),
  reconcile: await import("../../api/reconcile-orders.js"),
};
const { notifyNewOrder } = await import("../lib/slack.js");
const { sendPaidBookingMails } = await import("../lib/mail.js");
const { bookingSummary, normalizeOptions, toCents } = await import("../lib/booking.js");
const { parseConfig } = await import("../lib/verhuur.js");

const SLEUTEL = "test-sleutel-preprod";
const LIVE_SLEUTEL = "test-sleutel-live";
const PROD = "https://vernast-bouwdrogers.be";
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
    list: async ({ prefix }) => ({
      keys: [...kv.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })),
      list_complete: true,
    }),
  });
  vi.stubGlobal("fetch", vi.fn(async (input: string | URL, init?: RequestInit) => {
    const url = String(input);
    // Sandbox enkel met de sandboxsleutel, live enkel met de live-sleutel — nooit gekruist.
    const live = url.startsWith("https://merchant.api.bancontact.net/v3/payments");
    expect(live || url.startsWith("https://merchant.api.preprod.bancontact.net/v3/payments")).toBe(true);
    expect((init?.headers as Record<string, string>).Authorization).toBe(`Bearer ${live ? LIVE_SLEUTEL : SLEUTEL}`);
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
  setOpslagWachttijd(1100);
  delete process.env.BANCONTACT_API_KEY_PREPROD;
  delete process.env.BANCONTACT_API_KEY;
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

  it("zonder live-sleutel weigert productie (de sandboxsleutel telt daar niet)", async () => {
    const r = await maak(req("https://vernast-bouwdrogers.be/api/bancontact-checkout", { method: "POST", body: JSON.stringify(boeking) }));
    expect(r.status).toBe(404);
    expect(gevraagd).toHaveLength(0);
    expect(await (await aan(req("https://vernast-bouwdrogers.be/api/bancontact-checkout"))).json()).toEqual({ enabled: false, test: null });
    expect(await (await aan(req(`${PREVIEW}/api/bancontact-checkout`))).json()).toEqual({ enabled: true, test: true });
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
      external_id: `bc_test_${PAY_ID}`,
      stripe_session_id: `bc_test_${PAY_ID}`,
      order_number: d.reference,
      payment_status: "paid",
      amount_paid: (gevraagd[0].amount as number) / 100,
      email: "test@example.com",
      online_payment_method: "bancontact_pro",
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

  /** KV met de hand: telt writes, kan er weigeren (429) en onthoudt de TTL. */
  function strengeOpslag() {
    const kv = new Map<string, string>();
    const ttl = new Map<string, number>();
    const o = { weiger: 0, writes: 0 };
    setBancontactOpslag({
      get: async (k) => kv.get(k) ?? null,
      put: async (k, v, opt) => {
        if (k.startsWith("bc:") && o.weiger > 0) {
          o.weiger -= 1;
          throw new Error("KV PUT failed: 429 Too Many Requests");
        }
        if (k.startsWith("bc:")) o.writes += 1;
        kv.set(k, v);
        ttl.set(k, opt?.expirationTtl ?? 0);
      },
      list: async ({ prefix }) => ({
        keys: [...kv.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })),
        list_complete: true,
      }),
    });
    setOpslagWachttijd(0);
    return { o, ttl };
  }

  it("een geweigerde KV-write (1 per seconde) kost geen mail en geen order", async () => {
    const { o } = strengeOpslag();
    const d = await start();
    remote = { ...remote, status: "SUCCEEDED" };
    const voor = o.writes;
    o.weiger = 1;
    const r = await (await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`))).json();
    expect(r.status).toBe("betaald");
    // Betaald vastleggen + één write voor afgeleverd én de claims: nooit drie na elkaar.
    expect(o.writes - voor).toBe(2);
    expect(pushOrderToVernast).toHaveBeenCalledTimes(1);
    expect(sendPaidBookingMails).toHaveBeenCalledTimes(1);
    expect(await leesBoeking(d.reference)).toMatchObject({ betaald: true, afgeleverd: true, gemaild: true });
  });

  it("betaald maar het portaal blijft plat: de boeking vervalt niet na een week", async () => {
    const { ttl } = strengeOpslag();
    const d = await start();
    expect(ttl.get(`bc:${d.reference}`)).toBe(7 * 86_400);
    remote = { ...remote, status: "SUCCEEDED" };
    pushOrderToVernast.mockImplementation(async () => ({ ok: false, reason: "down" }));
    await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`));
    expect(ttl.get(`bc:${d.reference}`)).toBe(365 * 86_400);
    expect(ttl.get(`bcp:${PAY_ID}`)).toBe(365 * 86_400);
    expect(sendPaidBookingMails).not.toHaveBeenCalled();
  });

  it("na de hold (30 min) nog niet betaald: zelf annuleren, hold vrij, vangnet kijkt niet meer", async () => {
    const d = await start();
    const geannuleerd: string[] = [];
    const oudeFetch = globalThis.fetch;
    vi.stubGlobal("fetch", vi.fn(async (input: string | URL, init?: RequestInit) => {
      if (init?.method === "DELETE") {
        geannuleerd.push(String(input));
        remote = { ...remote, status: "CANCELLED" };
        return new Response(null, { status: 204 });
      }
      return oudeFetch(input, init);
    }));
    const vraag = async () => (await (await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`))).json()).status;
    expect(await vraag()).toBe("bezig");
    expect(geannuleerd).toHaveLength(0);
    vi.setSystemTime(Date.now() + 31 * 60_000);
    try {
      expect(await vraag()).toBe("mislukt");
    } finally {
      vi.useRealTimers();
    }
    expect(geannuleerd).toEqual([expect.stringMatching(new RegExp(`/v3/payments/${PAY_ID}$`))]);
    expect(releaseHold).toHaveBeenCalledWith(`bc_${d.reference}`);
    expect(await leesBoeking(d.reference)).toMatchObject({ afgesloten: true });
  });

  it("al gedebiteerd (wacht op erkenning) na 30 min: niet annuleren, gewoon afleveren", async () => {
    const d = await start();
    remote = { ...remote, status: "PENDING_MERCHANT_ACKNOWLEDGEMENT" };
    vi.setSystemTime(Date.now() + 45 * 60_000);
    try {
      const r = await (await status(req(`${PREVIEW}/api/bancontact-status?t=${encodeURIComponent(d.token)}`))).json();
      expect(r.status).toBe("betaald");
    } finally {
      vi.useRealTimers();
    }
    expect(pushOrderToVernast).toHaveBeenCalledTimes(1);
  });

  it("betaal met kaart: Bancontact geannuleerd, hold vrij, daarna niets meer", async () => {
    const d = await start();
    const oudeFetch = globalThis.fetch;
    vi.stubGlobal("fetch", vi.fn(async (input: string | URL, init?: RequestInit) => {
      if (init?.method === "DELETE") {
        remote = { ...remote, status: "CANCELLED" };
        return new Response(null, { status: 204 });
      }
      return oudeFetch(input, init);
    }));
    const r = await wissel(req(`${PREVIEW}/api/bancontact-checkout?t=${encodeURIComponent(d.token)}`, { method: "DELETE" }));
    expect(await r.json()).toEqual({ status: "geannuleerd" });
    expect(releaseHold).toHaveBeenCalledWith(`bc_${d.reference}`);
    expect(pushOrderToVernast).not.toHaveBeenCalled();
  });

  it("betaal met kaart terwijl er net betaald is: nooit annuleren, gewoon afleveren", async () => {
    const d = await start();
    remote = { ...remote, status: "SUCCEEDED" };
    const r = await wissel(req(`${PREVIEW}/api/bancontact-checkout?t=${encodeURIComponent(d.token)}`, { method: "DELETE" }));
    expect(await r.json()).toEqual({ status: "betaald" });
    expect(pushOrderToVernast).toHaveBeenCalledTimes(1);
  });

  it("betaal met kaart met een vals token: 404", async () => {
    const r = await wissel(req(`${PREVIEW}/api/bancontact-checkout?t=vals`, { method: "DELETE" }));
    expect(r.status).toBe(404);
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

describe("live, verlengen, herinneringen en vangnet", () => {
  const { GET: verlengInfo, POST: verleng } = await_imports.extension;
  const { GET: herinneringen } = await_imports.reminders;
  const { GET: vangnet } = await_imports.reconcile;

  async function boekEnBetaal(origin: string) {
    const r = await maak(req(`${origin}/api/bancontact-checkout`, { method: "POST", body: JSON.stringify(boeking) }));
    const d = (await r.json()) as { paymentId: string; reference: string; token: string };
    remote = { ...remote, status: "SUCCEEDED" };
    await status(req(`${origin}/api/bancontact-status?t=${encodeURIComponent(d.token)}`));
    return d;
  }

  it("live op productie: echte order, zonder TEST, mét teammail en Slack", async () => {
    process.env.BANCONTACT_API_KEY = LIVE_SLEUTEL;
    expect(await (await aan(req(`${PROD}/api/bancontact-checkout`))).json()).toEqual({ enabled: true, test: false });
    await boekEnBetaal(PROD);
    const order = pushOrderToVernast.mock.calls[0][0] as Record<string, unknown>;
    expect(String(order.last_name)).not.toContain("TEST");
    expect(String(order.customer_note ?? "")).not.toContain("TEST");
    expect(order.online_payment_method).toBe("bancontact_pro");
    expect(order.stripe_session_id).toBe(`bc_${PAY_ID}`);
    expect(vi.mocked(sendPaidBookingMails).mock.calls[0][1]).toEqual({ team: true });
    expect(notifyNewOrder).toHaveBeenCalledTimes(1);
    // De preview blijft intussen de sandbox gebruiken.
    expect(await (await aan(req(`${PREVIEW}/api/bancontact-checkout`))).json()).toEqual({ enabled: true, test: true });
  });

  it("een sandboxtoken wordt nooit via productie bevestigd", async () => {
    process.env.BANCONTACT_API_KEY = LIVE_SLEUTEL;
    const r = await maak(req(`${PREVIEW}/api/bancontact-checkout`, { method: "POST", body: JSON.stringify(boeking) }));
    const d = (await r.json()) as { token: string };
    remote = { ...remote, status: "SUCCEEDED" };
    const s2 = await status(req(`${PROD}/api/bancontact-status?t=${encodeURIComponent(d.token)}`));
    expect(s2.status).toBe(404);
    expect(pushOrderToVernast).not.toHaveBeenCalled();
  });

  it("verlengen werkt met de bc_-link uit de verlengmail", async () => {
    const d = await boekEnBetaal(PREVIEW);
    const info = await (await verlengInfo(req(`${PREVIEW}/api/extension?session_id=bc_test_${d.paymentId}`))).json();
    expect(info.referentie).toBe(d.reference);
    expect(info.huur_eind).toBeTruthy();
    const r = await verleng(req(`${PREVIEW}/api/extension`, {
      method: "POST",
      body: JSON.stringify({ sessionId: `bc_test_${d.paymentId}`, extraDagen: 7, telefoon: "0470 00 00 00", opmerking: "chape nog nat" }),
    }));
    expect(r.status).toBe(200);
    expect(pushExtensionToVernast).toHaveBeenCalledWith(expect.objectContaining({ stripe_session_id: `bc_test_${d.paymentId}`, order_number: d.reference }));
    // De live-vorm van dezelfde betaling hoort niet bij een sandboxboeking.
    expect((await verlengInfo(req(`${PREVIEW}/api/extension?session_id=bc_${d.paymentId}`))).status).toBe(404);
    // Een onbekende of niet-betaalde betaling geeft niets prijs.
    expect((await verlengInfo(req(`${PREVIEW}/api/extension?session_id=bc_ONBEKEND1234567890`))).status).toBe(404);
  });

  it("de herinneringen bereiken ook Bancontact-klanten, één keer", async () => {
    process.env.CRON_SECRET = "geheim";
    process.env.STRIPE_SECRET_KEY = "sk_test_x";
    const morgen = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
    const oud = boeking.delivery.date;
    boeking.delivery.date = morgen;
    try {
      await boekEnBetaal(PREVIEW);
    } finally {
      boeking.delivery.date = oud;
    }
    const { sendDeliveryReminderMail } = await import("../lib/mail.js");
    const run = () => herinneringen(new Request(`${PREVIEW}/api/reminders`, { headers: { authorization: "Bearer geheim" } }));
    const eerste = await (await run()).json();
    expect(eerste.leveringen).toBe(1);
    expect((await (await run()).json()).leveringen).toBe(0);
    expect(sendDeliveryReminderMail).toHaveBeenCalledTimes(1);
  });

  it("het vangnet levert een betaalde boeking af die nooit bevestigd werd", async () => {
    process.env.CRON_SECRET = "geheim";
    process.env.STRIPE_SECRET_KEY = "sk_test_x";
    const r = await maak(req(`${PREVIEW}/api/bancontact-checkout`, { method: "POST", body: JSON.stringify(boeking) }));
    expect(r.status).toBe(200);
    remote = { ...remote, status: "SUCCEEDED" };
    vi.setSystemTime(Date.now() + 15 * 60_000);
    try {
      const v = await (await vangnet(new Request(`${PREVIEW}/api/reconcile-orders`, { headers: { authorization: "Bearer geheim" } }))).json();
      expect(v.afgeleverd).toBe(1);
    } finally {
      vi.useRealTimers();
    }
    expect(pushOrderToVernast).toHaveBeenCalledTimes(1);
  });
});
