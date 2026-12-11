import { describe, expect, it } from "vitest";
import { BINNENMUUR_D, kelderBinnenmuren, kelderGaten, kelderMaatIn, kelderRaam, kelderTrap, type KelderMaat } from "./kelder";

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

describe("kelderBinnenmuren", () => {
  it("has none for an open cellar", () => {
    expect(muren(maat({}))).toEqual([]);
    expect(muren(maat({ kamers: 1 }))).toEqual([]);
  });
  it("keeps the stair clear and every room wide enough", () => {
    for (const w of [2.4, 3, 4, 5, 6, 8, 10]) for (const kamers of [2, 3, 4]) {
      const m = maat({ w, kamers });
      const t = kelderTrap([], 10, m);
      const bm = muren(m);
      expect(bm.length).toBeLessThanOrEqual(kamers - 1);
      if (bm.length) expect(bm[0].x).toBeGreaterThanOrEqual(t.x + t.w + 0.7 - 1e-9);
      const randen = [0, ...bm.map((b) => b.x), m.w];
      randen.slice(1).forEach((b, i) => {
        const d = (i === 0 ? 0 : BINNENMUUR_D / 2) + (i === randen.length - 2 ? 0 : BINNENMUUR_D / 2);
        expect(b - randen[i] - d).toBeGreaterThanOrEqual(1.4 - 1e-6);
      });
    }
  });
  it("fits as many rooms as the width allows", () => {
    expect(muren(maat({ w: 8, kamers: 4 }))).toHaveLength(3);
    expect(muren(maat({ w: 6, kamers: 4 }))).toHaveLength(2);
    expect(muren(maat({ w: 3, kamers: 4 }))).toHaveLength(0);
    expect(muren(maat({ w: 4, kamers: 4 }))).toHaveLength(1);
  });
  it("puts the door near the front, with a lintel only in a tall cellar", () => {
    const [hoog] = muren(maat({ kamers: 2, h: 2.4 }));
    expect(hoog.deur).toEqual({ z0: expect.closeTo(3.6, 6), z1: 4.5, boven: 2.0 });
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
