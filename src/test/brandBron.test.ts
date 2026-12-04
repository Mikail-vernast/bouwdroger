import { describe, expect, it } from "vitest";
import type { Kamer } from "@/huis3d/woning";
import { brandAnker, brandPlek, brandPlekBij, bronVrijVanTrap, omHetGat } from "@/components/simulator/waterschade/plaatsing";

const zolder: Kamer = { id: "2-0", naam: "Zolder", verdieping: 2, x: 0, z: 0, w: 8, l: 10, soort: "kamer" };
const trapgat = { x0: 3.5, x1: 4.5, z0: 4, z1: 6.5 };

describe("bronVrijVanTrap", () => {
  it("laat een brandhaard op vrije vloer staan", () => {
    expect(bronVrijVanTrap([1.5, 2], zolder, [trapgat])).toEqual([1.5, 2]);
  });
  it("schuift een brandhaard boven het trapgat naar de dichtste vrije vloer, binnen de kamer", () => {
    const [x, z] = bronVrijVanTrap([4, 5], zolder, [trapgat], 1.5);
    const vrij = x <= trapgat.x0 - 1.5 || x >= trapgat.x1 + 1.5 || z <= trapgat.z0 - 1.5 || z >= trapgat.z1 + 1.5;
    expect(vrij).toBe(true);
    expect(x).toBeGreaterThan(0.5); expect(x).toBeLessThan(7.5);
    expect(z).toBeGreaterThan(0.5); expect(z).toBeLessThan(9.5);
    expect(Math.hypot(x - 4, z - 5)).toBeLessThan(3.5);
  });
});

describe("omHetGat", () => {
  // The converted attic of 3 rooms: the landing z 4..6.8, the stair hole against its front wall.
  const kamer = (id: string, naam: string, x: number, z: number, w: number, l: number, soort: Kamer["soort"] = "kamer"): Kamer =>
    ({ id, naam, verdieping: 2, x, z, w, l, soort });
  const alle = [kamer("2-0", "Zolder", 0, 0, 8, 4), kamer("2-1", "Overloop", 0, 4, 8, 2.8, "circulatie"), kamer("2-2", "Badkamer", 0, 6.8, 3.2, 3.2), kamer("2-3", "Slaapkamer", 3.2, 6.8, 4.8, 3.2)];
  const gat = { x0: 3.85, x1: 6.85, z0: 5.9, z1: 6.74 };
  it("goes round the stair hole over the landing itself, not through the rooms beside it", () => {
    const pad = omHetGat([7.425, 6.8], [0.575, 6.8], gat, alle);
    expect(pad.length).toBeGreaterThan(1);
    for (const { van, naar } of pad) for (const [x, z] of [van, naar]) {
      expect(z).toBeGreaterThanOrEqual(4 - 0.01);
      expect(z).toBeLessThanOrEqual(6.8 + 0.01);
      expect(x > gat.x0 - 0.3 && x < gat.x1 + 0.3 && z > gat.z0 - 0.3 && z < gat.z1 + 0.3).toBe(false);
    }
    expect(pad[0].van).toEqual([7.425, 6.8]);
    expect(pad[pad.length - 1].naar).toEqual([0.575, 6.8]);
  });
  it("keeps a straight trickle that misses the hole", () => {
    expect(omHetGat([0.575, 4], [0.575, 6.8], gat, alle)).toEqual([{ van: [0.575, 4], naar: [0.575, 6.8] }]);
  });
});

describe("brandPlekBij", () => {
  const k = (id: string, naam: string, x: number, z: number, w: number, l: number): Kamer => ({ id, naam, verdieping: 1, x, z, w, l, soort: "kamer" });
  it("houdt het vuur in de kamer op dezelfde plek als het huis breder wordt en anders indeelt", () => {
    // 8 m wide: the front-left bedroom burned.
    const smal = [k("a", "Slaapkamer", 0, 5, 4, 5), k("b", "Badkamer", 4, 5, 4, 5), k("c", "Slaapkamer", 0, 0, 8, 5)];
    const p = brandPlek(smal, [], 8, 10, 1)!;
    const a = brandAnker({ ...p, kamer: smal[0], bron: [2, 8] }, 8, 10);
    // 12 m wide, re-planned: a second bedroom at the back right, the front-left one is still there.
    const breed = [k("x", "Slaapkamer", 0, 5, 6, 5), k("y", "Badkamer", 6, 5, 6, 5), k("z", "Slaapkamer", 6, 0, 6, 5), k("w", "Bureau", 0, 0, 6, 5)];
    expect(brandPlekBij(breed, [], 12, 10, 1, a)?.kamer.id).toBe("x");
  });
});
