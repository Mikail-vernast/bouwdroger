// @vitest-environment node
/**
 * Betalen via overschrijving. Wat vast moet liggen:
 * - alleen als de levering minstens 3 werkdagen weg is (weekends tellen niet);
 * - de order gaat ONBETAALD naar het portaal, zonder Stripe-sessie, met
 *   `online_payment_method = "overschrijving"`; buiten productie als TEST;
 * - de mededeling komt van het portaal, het bedrag van de server.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const pushOrderToVernast = vi.fn(async (_p: unknown) => ({ ok: true, data: { payment_reference: "090123456787" } }));
vi.mock("../lib/vernastSync.js", () => ({
  pushOrderToVernast: (p: unknown) => pushOrderToVernast(p),
  logSyncFailure: vi.fn(),
}));
const notifyNewOrder = vi.fn(async () => {});
vi.mock("../lib/slack.js", () => ({
  postToSlack: vi.fn(),
  logSlackFailure: vi.fn(),
  notifyNewOrder: (...a: unknown[]) => notifyNewOrder(...(a as [])),
  notifySyncFailure: vi.fn(async () => {}),
}));
vi.mock("../lib/availability.js", () => ({
  alarmAvailabilityFailure: vi.fn(),
  availabilityVerdict: () => "vrij",
  CHECK_UNAVAILABLE_CODE: "controle_onbereikbaar",
  CHECK_UNAVAILABLE_ERROR: "x",
  checkOne: vi.fn(async () => ({ ok: true, answer: { blocked_start_dates: [] } })),
  holdForSession: vi.fn(async () => ({ ok: true })),
  releaseHold: vi.fn(async () => ({ ok: true })),
  logAvailabilityFailure: vi.fn(),
}));
vi.mock("../lib/bookingEvents.js", () => ({ recordBookingEvent: vi.fn() }));

const { overschrijvingMogelijk, werkdagenNa, betaalUiterlijk, gestructureerd } = await import("../lib/overschrijvingDatum.js");
const { POST } = await import("../../api/overschrijving.js");

let ip = 0;
const dag = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
const boeking = (leverdatum: string) => ({
  config: { size: "100", heat: "0" },
  options: { payment: "levering" },
  customer: {
    name: "Test Klant", mail: "test@example.com", tel: "0470 00 00 00", type: "part",
    addr: "Stationsstraat 1", land: "BE", post: "2620", city: "Hemiksem",
  },
  delivery: { date: leverdatum, slot: "10:00 – 12:00" },
});
const post = (host: string, body: unknown) => {
  ip += 1;
  return POST(new Request(`${host}/api/overschrijving`, {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": `10.8.0.${ip}` },
    body: JSON.stringify(body),
  }));
};

describe("wanneer overschrijving kan", () => {
  it("telt werkdagen, geen weekend", () => {
    // vrijdag 11-12-2026 + 3 werkdagen = woensdag 16-12
    expect(werkdagenNa("2026-12-11", 3)).toBe("2026-12-16");
    expect(overschrijvingMogelijk("2026-12-15", "2026-12-11")).toBe(false);
    expect(overschrijvingMogelijk("2026-12-16", "2026-12-11")).toBe(true);
    expect(overschrijvingMogelijk(null, "2026-12-11")).toBe(false);
  });

  it("betalen vóór de termijn, en uiterlijk de dag vóór de levering", () => {
    expect(betaalUiterlijk("2027-01-20", "2026-12-11")).toBe("2026-12-15");
    expect(betaalUiterlijk("2026-12-15", "2026-12-11")).toBe("2026-12-14");
  });

  it("schrijft een mededeling als +++123/4567/89012+++", () => {
    expect(gestructureerd("090123456787")).toBe("+++090/1234/56787+++");
    expect(gestructureerd("VRN-2026-X")).toBe("VRN-2026-X");
  });
});

describe("boeken via overschrijving", () => {
  beforeEach(() => {
    pushOrderToVernast.mockClear();
    notifyNewOrder.mockClear();
  });
  afterEach(() => vi.unstubAllGlobals());

  it("zet een onbetaalde TEST-order in het portaal en geeft rekening + mededeling terug", async () => {
    const r = await post("https://calc-test-bouwdroger.vernast-v2.workers.dev", boeking(dag(20)));
    expect(r.status).toBe(200);
    const d = await r.json();
    expect(d).toMatchObject({ status: "aangemaakt", mededeling: "+++090/1234/56787+++", iban: "BE29 7340 7440 4564", test: true });
    expect(d.cents).toBeGreaterThan(0);
    const order = pushOrderToVernast.mock.calls[0][0] as Record<string, unknown>;
    expect(order).toMatchObject({
      external_id: `ov_test_${d.reference}`,
      payment_status: "unpaid",
      amount_paid: 0,
      paid_at: null,
      stripe_session_id: null,
      online_payment_method: "overschrijving",
    });
    expect(String(order.last_name)).toContain("(TEST overschrijving)");
    expect(notifyNewOrder).not.toHaveBeenCalled();
  });

  it("op productie een gewone order (ov_), met melding aan het team", async () => {
    const r = await post("https://vernast-bouwdrogers.be", boeking(dag(20)));
    const d = await r.json();
    const order = pushOrderToVernast.mock.calls[0][0] as Record<string, unknown>;
    expect(order.external_id).toBe(`ov_${d.reference}`);
    expect(String(order.last_name)).not.toContain("TEST");
    expect(notifyNewOrder).toHaveBeenCalledTimes(1);
  });

  it("weigert een levering die te dichtbij is", async () => {
    const r = await post("https://calc-test-bouwdroger.vernast-v2.workers.dev", boeking(dag(1)));
    expect(r.status).toBe(409);
    expect((await r.json()).code).toBe("te_snel");
    expect(pushOrderToVernast).not.toHaveBeenCalled();
  });

  it("portaal onbereikbaar: geen gegevens tonen alsof het gelukt is", async () => {
    pushOrderToVernast.mockImplementationOnce(async () => ({ ok: false, reason: "down" }) as never);
    const r = await post("https://calc-test-bouwdroger.vernast-v2.workers.dev", boeking(dag(20)));
    expect(r.status).toBe(503);
  });
});

describe("betaal-QR (EPC)", async () => {
  const { epcQrTekst } = await import("../lib/overschrijvingDatum.js");
  it("bevat rekening, bedrag en de Belgische mededeling in het vrije veld", () => {
    const tekst = epcQrTekst({ iban: "BE29 7340 7440 4564", bic: "KREDBEBB", naam: "VRNST BV", cents: 277144, mededeling: "+++112/7204/99606+++" });
    expect(tekst.split("\n")).toEqual([
      "BCD", "002", "1", "SCT", "KREDBEBB", "VRNST BV", "BE29734074404564", "EUR2771.44", "", "", "+++112/7204/99606+++",
    ]);
  });
});
