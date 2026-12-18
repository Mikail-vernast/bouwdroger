// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { kelderLadder, kelderLuik, luikVak } from "./kelder";
import { afwerkingVoor } from "./3d/interieur/palet";
import { type Manifest, richLaagIn } from "./3d/interieur/plaatsing";
import { overlapt, planVoor, WONING, type Programma, type Woning } from "./woning";

const kit = JSON.parse(readFileSync(new URL("../../public/simulator/3d/interieur/interieur.json", import.meta.url), "utf8")) as Manifest;
const PROGRAMMA: Programma[] = [{ Leefruimte: 1, Keuken: 1, Wasplaats: 1, Toilet: 1 }, { Slaapkamer: 2, Badkamer: 1 }];
// The widths the damp simulator's area slider draws.
const MATEN: [Woning, number[]][] = [["rijwoning", [6.5, 7, 7.5, 8, 8.5, 9]], ["halfopen", [7, 7.5, 8, 8.5, 9, 9.5]], ["open", [9.5, 10, 10.5, 11, 11.5, 12]]];

describe("kelderluik", () => {
  for (const [woning, breedtes] of MATEN) for (const w of breedtes) {
    it(`${woning} ${w} m: free of furniture, and the room keeps all of its own`, () => {
      const plan = planVoor(woning, 2, "zadeldak", PROGRAMMA, w);
      const luik = kelderLuik(plan.kamers)!;
      expect(luik).not.toBeNull();
      const hier = <X extends { verdieping: number }>(xs: X[]) => xs.filter((x) => x.verdieping === 0);
      const afw = afwerkingVoor(plan.kamers), laag = hier(plan.kamers);
      const basis = { laag, openingen: hier(plan.openingen), ramen: hier(plan.ramen), trappen: hier(plan.trappen), w, l: WONING[woning].l, kit, palet: (k: { id: string }) => afw.get(k.id)!.palet };
      const met = richLaagIn({ ...basis, luik }), zonder = richLaagIn(basis);
      expect(met.vakken.filter((v) => overlapt(v, luikVak(luik), 1e-3))).toEqual([]);
      const namen = (i: typeof met) => i.stukken.filter((s) => s.kamer === laag.find((k) => k.x < 1e-6 && k.z < 1e-6)!.id).map((s) => s.naam).sort();
      // The narrowest houses have no laundry: the hatch is in the kitchen, whose block gets shorter.
      if (laag.some((k) => k.naam === "Wasplaats")) expect(namen(met)).toEqual(namen(zonder));
      else expect(namen(met)).toEqual(expect.arrayContaining(["keuken_spoelbak", "keuken_kookplaat", "keuken_onderkast_60", "keuken_tafel_160"]));
    });
  }
  it("the ladder comes up inside the opening", () => {
    const luik = kelderLuik(planVoor("rijwoning", 2, "zadeldak", PROGRAMMA, 8).kamers)!, t = kelderLadder(luik);
    expect(t.x).toBeGreaterThan(luik.x0);
    expect(t.x + t.w).toBeLessThan(luik.x1);
    expect(t.z).toBeGreaterThan(luik.z0);
    expect(t.z + t.l).toBeLessThan(luik.z1);
  });
});
