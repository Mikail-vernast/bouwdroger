import { describe, expect, it } from "vitest";
import { kelderMaat, kelderPlan } from "./kelder";

describe("kelderPlan", () => {
  const W = 7.5, L = 10;
  it("fills the house at full size", () => {
    for (const n of [1, 2, 3] as const) {
      const k = kelderPlan(W, L, 1, n);
      expect([k.w, k.l]).toEqual([W, L]);
      expect(k.kamers).toHaveLength(n);
    }
  });
  it("never shrinks while the area grows", () => {
    for (const n of [1, 2, 3] as const) {
      let vorig = 0;
      for (let d = 0; d <= 1.001; d += 0.05) {
        const k = kelderPlan(W, L, d, n), opp = k.w * k.l;
        expect(opp).toBeGreaterThanOrEqual(vorig - 1e-6);
        expect(k.w).toBeLessThanOrEqual(W + 1e-9);
        expect(k.l).toBeLessThanOrEqual(L + 1e-9);
        vorig = opp;
      }
    }
  });
  it("takes the area asked for once it is above the smallest cellar", () => {
    const k = kelderPlan(W, L, 0.6, 1);
    expect(k.w * k.l).toBeCloseTo(45, 5);
  });
  it("covers its outline with rooms, each reachable from the one with the stair", () => {
    const k = kelderPlan(W, L, 0.5, 3);
    expect(k.kamers.reduce((s, r) => s + r.w * r.l, 0)).toBeCloseTo(k.w * k.l, 6);
    expect(kelderMaat(k.kamers, W, L)).toEqual({ w: k.w, l: k.l });
    for (const r of k.kamers.slice(1)) expect(k.openingen.some((o) => o.van >= r.x && o.tot <= r.x + r.w && o.vast === r.z)).toBe(true);
  });
});
