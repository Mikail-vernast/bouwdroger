import { describe, expect, it } from "vitest";
import { BINNENMUUR_D, kelderBinnenmuren, kelderGaten, kelderMaat, kelderMaatIn, kelderPlan, kelderRaam, kelderTrap, type KelderBinnenmuur, type KelderMaat } from "./kelder";

const maat = (o: Partial<KelderMaat>): KelderMaat => kelderMaatIn(10, 10, { w: 6, l: 5, h: 2.4, ...o });
const muren = (m: KelderMaat) => kelderBinnenmuren(m, kelderTrap([], 10, m));

describe("kelderMaatIn", () => {
  it("leaves the options out when not asked", () => {
    expect(kelderMaatIn(10, 10, { w: 6, l: 5, h: 2.4 })).toEqual({ w: 6, l: 5, h: 2.4 });
  });
  it("clamps kamers to 1..4", () => {
    expect(maat({ kamers: 9 }).kamers).toBe(4);
    expect(maat({ kamers: 0 }).kamers).toBe(1);
    expect(maat({ kamers: Number.NaN }).kamers).toBe(1);
  });
});

type Vak = { x0: number; x1: number; z0: number; z1: number };
const vakVan = (b: KelderBinnenmuur): Vak => (b.as === "z"
  ? { x0: b.pos - b.d / 2, x1: b.pos + b.d / 2, z0: b.van, z1: b.tot }
  : { x0: b.van, x1: b.tot, z0: b.pos - b.d / 2, z1: b.pos + b.d / 2 });
const overlapt = (a: Vak, b: Vak) => a.x0 < b.x1 - 1e-9 && b.x0 < a.x1 - 1e-9 && a.z0 < b.z1 - 1e-9 && b.z0 < a.z1 - 1e-9;

describe("kelderBinnenmuren", () => {
  it("has none for an open cellar", () => {
    expect(muren(maat({}))).toEqual([]);
    expect(muren(maat({ kamers: 1 }))).toEqual([]);
  });
  it("splits off the stair room with one long wall for two rooms", () => {
    const m = maat({ w: 8, l: 7, kamers: 2 });
    const t = kelderTrap([], 10, m);
    const [lang, ...rest] = muren(m);
    expect(rest).toEqual([]);
    expect(lang).toMatchObject({ as: "z", van: 0, tot: 7, d: BINNENMUUR_D });
    expect(lang.pos).toBeGreaterThanOrEqual(t.x + t.w + 0.8 - 1e-9);
  });
  it("splits the right part front and back for three rooms", () => {
    const bm = muren(maat({ w: 8, l: 7, kamers: 3 }));
    expect(bm.map((b) => b.as)).toEqual(["z", "x"]);
    const [lang, dwars] = bm;
    expect(dwars.van).toBeCloseTo(lang.pos + BINNENMUUR_D / 2, 9);
    expect(dwars.tot).toBe(8);
    expect(dwars.deur.a0).toBeCloseTo(dwars.van + 0.35, 9);
    // The long wall's door opens into the front room.
    expect(lang.deur.a0).toBeGreaterThan(dwars.pos + BINNENMUUR_D / 2);
  });
  it("splits the stair room behind the stair for four rooms, staggered", () => {
    const m = maat({ w: 8, l: 7, h: 2.4, kamers: 4 });
    const t = kelderTrap([], 10, m);
    const bm = muren(m);
    expect(bm.map((b) => b.as)).toEqual(["z", "x", "x"]);
    const [lang, links, rechts] = bm;
    expect(links.van).toBe(0);
    expect(links.tot).toBeCloseTo(lang.pos - BINNENMUUR_D / 2, 9);
    expect(links.pos).toBeLessThanOrEqual(t.z - 0.4 + 1e-9);
    expect(links.pos - BINNENMUUR_D / 2).toBeGreaterThanOrEqual(1.5 - 1e-9);
    expect(Math.abs(links.pos - rechts.pos)).toBeGreaterThanOrEqual(0.6 - 1e-9);
    // Its door beside the stair, not behind it.
    expect(links.deur.a0).toBeGreaterThanOrEqual(t.x + t.w);
  });
  it("never overlaps, keeps the stair clear, every door in its wall and every room wide enough", () => {
    for (const w of [2.4, 3, 4, 5, 6, 8, 10]) for (const l of [2.9, 3.5, 4, 5, 6, 7, 9]) for (const h of [1.6, 2.4]) for (const kamers of [2, 3, 4]) {
      const m = maat({ w, l, h, kamers });
      const t = kelderTrap([], 10, m);
      const bm = muren(m);
      expect(bm.length).toBeLessThanOrEqual(kamers - 1);
      const trapVak = { x0: t.x, x1: t.x + t.w, z0: t.z, z1: t.z + t.l };
      bm.forEach((b, i) => {
        const v = vakVan(b);
        expect(overlapt(v, trapVak)).toBe(false);
        bm.slice(i + 1).forEach((c) => expect(overlapt(v, vakVan(c))).toBe(false));
        expect(v.x0).toBeGreaterThanOrEqual(-1e-9);
        expect(v.x1).toBeLessThanOrEqual(m.w + 1e-9);
        expect(v.z0).toBeGreaterThanOrEqual(-1e-9);
        expect(v.z1).toBeLessThanOrEqual(m.l + 1e-9);
        expect(b.deur.a0).toBeGreaterThanOrEqual(b.van + 0.3 - 1e-9);
        expect(b.deur.a1).toBeLessThanOrEqual(b.tot - 0.3 + 1e-9);
        expect(b.deur.a1 - b.deur.a0).toBeCloseTo(0.9, 9);
        expect(b.deur.boven).toBe(h > 2.15 ? 2.0 : null);
      });
      const lang = bm[0];
      if (!lang) continue;
      const h2 = BINNENMUUR_D / 2;
      expect(lang.pos - h2).toBeGreaterThanOrEqual(1.5 - 1e-6);
      expect(m.w - lang.pos - h2).toBeGreaterThanOrEqual(1.5 - 1e-6);
      for (const zijde of ["links", "rechts"] as const) {
        const zs = bm.filter((b) => b.as === "x" && (zijde === "links" ? b.tot <= lang.pos : b.van >= lang.pos)).map((b) => b.pos).sort((a, b) => a - b);
        const randen = [0, ...zs, m.l];
        randen.slice(1).forEach((b, i) => {
          const dd = (i === 0 ? 0 : h2) + (i === randen.length - 2 ? 0 : h2);
          expect(b - randen[i] - dd).toBeGreaterThanOrEqual(1.5 - 1e-6);
        });
      }
    }
  });
  it("puts the long wall's door near the front, with a lintel only in a tall cellar", () => {
    const [hoog] = muren(maat({ kamers: 2, h: 2.4 }));
    expect(hoog.deur).toEqual({ a0: expect.closeTo(3.6, 6), a1: 4.5, boven: 2.0 });
    expect(muren(maat({ kamers: 2, h: 2.0 }))[0].deur.boven).toBeNull();
  });
});

describe("kelderRaam", () => {
  it("is null without a window, and the light well goes with it", () => {
    const m = maat({ raam: false });
    expect(kelderRaam([], 10, m)).toBeNull();
    expect(kelderGaten([], 10, 10, { kant: "voor", zij: "links" }, m)).toHaveLength(1);
    expect(kelderRaam([], 10, maat({}))).not.toBeNull();
  });
});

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
