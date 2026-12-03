import { describe, expect, it } from "vitest";
import type { Kamer, Raam } from "@/huis3d/woning";
import { BLUS_EIND, blusTijdlijn, brandPlek, rijstrookZ } from "@/components/simulator/waterschade/plaatsing";

const kamer = (id: string, naam: string, x: number, z: number, w: number, l: number, verdieping = 0): Kamer => ({ id, naam, verdieping, x, z, w, l });
const raam = (kamerId: string, gevel: Raam["gevel"], van: number, tot: number, verdieping = 0): Raam =>
  ({ verdieping, gevel, van, tot, onder: 0.9, boven: 2.1, soort: "raam", kamer: kamerId });

describe("brandPlek", () => {
  const kamers = [kamer("k", "Keuken", 0, 0, 4, 3), kamer("l", "Leefruimte", 0, 3, 6, 5), kamer("s", "Slaapkamer", 0, 0, 6, 8, 1)];

  it("burns in the living room, behind its front windows, all of them", () => {
    const p = brandPlek(kamers, [raam("k", "zij", 0.5, 1.5), raam("l", "voor", 1, 2.5), raam("l", "voor", 3.5, 5)], 6, 8);
    expect(p?.kamer.naam).toBe("Leefruimte");
    expect(p?.raam?.gevel).toBe("voor");
    expect(p?.ramen).toHaveLength(2);
  });

  it("prefers a room with a front window over one with only a side window", () => {
    const p = brandPlek(kamers, [raam("l", "zij", 4, 5), raam("k", "voor", 1, 2)], 6, 8);
    expect(p?.kamer.naam).toBe("Keuken");
  });

  it("never burns upstairs, and its seat lies inside the room", () => {
    const p = brandPlek(kamers, [raam("s", "voor", 1, 3, 1)], 6, 8)!;
    expect(p.kamer.verdieping).toBe(0);
    const [x, z] = p.bron;
    expect(x).toBeGreaterThanOrEqual(p.kamer.x);
    expect(x).toBeLessThanOrEqual(p.kamer.x + p.kamer.w);
    expect(z).toBeGreaterThanOrEqual(p.kamer.z);
    expect(z).toBeLessThanOrEqual(p.kamer.z + p.kamer.l);
  });
});

describe("blusTijdlijn", () => {
  it("ends with everything exactly still: no fire, no jet, no blue lights, the engine gone", () => {
    // The picture stops redrawing at BLUS_EIND: anything not exactly 0 then hangs there for good.
    const T = blusTijdlijn(BLUS_EIND);
    expect(T.vuur).toBe(0);
    expect(T.uitslaan).toBe(0);
    expect(T.rook).toBe(0);
    expect(T.straal).toBe(0);
    expect(T.zwaai).toBe(0);
    expect(T.donker).toBe(0);
    expect(T.wagen).toBe(1);
  });

  it("the engine stands still at the house while the jet runs", () => {
    for (const t of [2.9, 4.5, 5.9]) {
      const T = blusTijdlijn(t);
      expect(T.straal).toBeGreaterThan(0);
      expect(T.wagen).toBe(0);
    }
  });
});

describe("rijstrookZ", () => {
  it("lies on the road, past the front garden and the pavement", () => {
    expect(rijstrookZ("halfopen", 9)).toBeGreaterThan(9 + 7);
    expect(rijstrookZ("halfopen", 9)).toBeLessThan(9 + 13);
  });
});
