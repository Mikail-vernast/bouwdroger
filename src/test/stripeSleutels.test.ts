// @vitest-environment node
/**
 * Stripe-testsleutels op de preview, nooit op productie. De preview is een versie
 * van dezelfde Worker: daarom aparte namen (`_TEST`), zodat een prod-deploy de
 * testsleutel nooit kan erven. Zie `src/lib/stripeSleutels.ts`.
 */
import { afterEach, describe, expect, it } from "vitest";
import { stripeSleutels } from "../lib/stripeSleutels";
import { controleerKeyMode } from "../../worker/guardKeyMode";

const NAMEN = ["STRIPE_SECRET_KEY", "STRIPE_PUBLISHABLE_KEY", "STRIPE_SECRET_KEY_TEST", "STRIPE_PUBLISHABLE_KEY_TEST"];
const oud = Object.fromEntries(NAMEN.map((n) => [n, process.env[n]]));
afterEach(() => {
  for (const n of NAMEN) {
    if (oud[n] === undefined) delete process.env[n];
    else process.env[n] = oud[n];
  }
});
const zet = (test: boolean) => {
  process.env.STRIPE_SECRET_KEY = "sk_live_x";
  process.env.STRIPE_PUBLISHABLE_KEY = "pk_live_x";
  if (test) {
    process.env.STRIPE_SECRET_KEY_TEST = "sk_test_x";
    process.env.STRIPE_PUBLISHABLE_KEY_TEST = "pk_test_x";
  } else {
    delete process.env.STRIPE_SECRET_KEY_TEST;
    delete process.env.STRIPE_PUBLISHABLE_KEY_TEST;
  }
};
const PREVIEW = "calc-test-bouwdroger.vernast-v2.workers.dev";

describe("stripeSleutels", () => {
  it("productie leest nooit de testsleutel", () => {
    zet(true);
    expect(stripeSleutels("vernast-bouwdrogers.be")).toEqual({ secret: "sk_live_x", publishable: "pk_live_x" });
    expect(stripeSleutels(new Request("https://www.vernast-bouwdrogers.be/api/checkout")).secret).toBe("sk_live_x");
  });

  it("de preview krijgt de testsleutels", () => {
    zet(true);
    expect(stripeSleutels(PREVIEW)).toEqual({ secret: "sk_test_x", publishable: "pk_test_x" });
    expect(controleerKeyMode(PREVIEW, "/api/checkout")).toBeNull();
    expect(controleerKeyMode("vernast-bouwdrogers.be", "/api/checkout")).toBeNull();
  });

  it("zonder testsleutel blijft de preview geblokkeerd, zoals vroeger", () => {
    zet(false);
    expect(stripeSleutels(PREVIEW).secret).toBe("sk_live_x");
    expect(controleerKeyMode(PREVIEW, "/api/checkout")).toMatchObject({ verwacht: "test", gevonden: "live" });
  });

  it("routes met een vaste sleutel blijven op de preview geblokkeerd met een livesleutel", () => {
    zet(true);
    expect(controleerKeyMode(PREVIEW, "/api/stripe-webhook")).toMatchObject({ gevonden: "live" });
    expect(controleerKeyMode(PREVIEW, "/api/extension")).toMatchObject({ gevonden: "live" });
  });
});
