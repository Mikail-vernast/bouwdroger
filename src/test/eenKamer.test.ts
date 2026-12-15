import { describe, expect, it } from "vitest";
import { planVoor, programmaVan, WONING, type Woning } from "@/huis3d/woning";

describe("one room on a single storey", () => {
  for (const woning of Object.keys(WONING) as Woning[]) {
    it(`${woning}: the whole floor is that one room, with the front door into it`, () => {
      const p = planVoor(woning, 1, "plat", [programmaVan("gelijkvloers", 1, 1)]);
      expect(p.kamers).toHaveLength(1);
      expect(p.kamers[0]).toMatchObject({ soort: "kamer", x: 0, z: 0, w: WONING[woning].w, l: WONING[woning].l });
      expect(p.openingen.filter((o) => o.soort === "voordeur")).toHaveLength(1);
    });
  }
  it("one room upstairs is the whole storey, with the stairwell inside it", () => {
    // De overloop was er 8 × 5,5 m naast een slaapkamer van 8 × 4,5 m: wie één
    // ruimte koos, zag er twee (Brent, 15-12-2026).
    const p = planVoor("halfopen", 2, "plat", [programmaVan("gelijkvloers", 3, 2), programmaVan("boven", 1, 2)]);
    const boven = p.kamers.filter((k) => k.verdieping === 1);
    expect(boven).toHaveLength(1);
    expect(boven[0]).toMatchObject({ soort: "kamer", x: 0, z: 0, w: WONING.halfopen.w, l: WONING.halfopen.l });
    expect(p.trappen.some((t) => t.verdieping === 1)).toBe(true);
  });

  it("two rooms keep their hall", () => {
    const p = planVoor("rijwoning", 1, "plat", [programmaVan("gelijkvloers", 2, 1)]);
    expect(p.kamers.filter((k) => k.soort === "kamer")).toHaveLength(2);
  });
});
