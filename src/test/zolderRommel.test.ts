import { describe, expect, it } from "vitest";
import { overlapt, type Kamer } from "@/huis3d/woning";
import { vrijeHoogteOnder, zolderRommel } from "@/components/simulator/waterschade/rommel";

const zolder: Kamer = { id: "2-0", naam: "Zolder", verdieping: 2, x: 0, z: 0, w: 10, l: 10, soort: "kamer" };
const hoogte = vrijeHoogteOnder({ dak: "zadeldak", zE: 10.59, yE: 6.3, hoek: 0.6, l: 10, yf: 6.1 });
const trap = { x0: 5.85, x1: 8.85, z0: 5.9, z1: 6.74 };

describe("zolderRommel", () => {
  const groepen = zolderRommel(zolder, { bron: [4.5, 7.5], vrijeHoogte: hoogte, vermijd: [trap], kant: "voor", zij: "rechts", open: { splijt: 4.85, rechts: true } });

  it("vult een grote open zolder met alle groepen", () => {
    expect(groepen.map((g) => g.naam)).toEqual(["stapel", "tapijt", "stoel", "hoek", "kratten", "matras", "kerst", "rek", "kast", "stapel2"]);
  });

  it("zet in de kleine bergzolder van een ingerichte zolder wat past, zonder overlap", () => {
    const berg: Kamer = { id: "2-1", naam: "Zolder", verdieping: 2, x: 3.1, z: 0, w: 4.9, l: 4, soort: "kamer" };
    const klein = zolderRommel(berg, { bron: [5.5, 2], vrijeHoogte: hoogte, vermijd: [], kant: "voor", zij: "rechts", open: null });
    expect(klein.length).toBeGreaterThan(1);
    expect(klein.length).toBeLessThan(10);
    for (const g of klein) {
      expect(g.vak.x0).toBeGreaterThanOrEqual(berg.x - 1e-6);
      expect(g.vak.z1).toBeLessThanOrEqual(berg.z + berg.l + 1e-6);
    }
    for (let i = 0; i < klein.length; i++) {
      for (let j = i + 1; j < klein.length; j++) expect(overlapt(klein[i].vak, klein[j].vak)).toBe(false);
    }
  });

  it("blijft uit de straal, het trapgat, de lage dakvoet en elkaars weg", () => {
    for (const g of groepen) {
      expect(overlapt(g.vak, trap)).toBe(false);
      expect(overlapt(g.vak, { x0: 3.9, x1: 5.1, z0: 6.9, z1: 8.1 })).toBe(false);
      expect(g.vak.x0).toBeGreaterThanOrEqual(4.85 + 0.25 - 1e-6);
      expect(g.vak.x1).toBeLessThanOrEqual(10 - 0.75 + 1e-6);
      const top = Math.max(...g.stukken.map((s) => s.y + s.h));
      expect(Math.min(hoogte(g.vak.z0), hoogte(g.vak.z1))).toBeGreaterThan(top);
    }
    for (let i = 0; i < groepen.length; i++) {
      for (let j = i + 1; j < groepen.length; j++) expect(overlapt(groepen[i].vak, groepen[j].vak)).toBe(false);
    }
  });

  it("de stapel staat dichter bij het water dan de hoek", () => {
    const d = (n: string) => {
      const g = groepen.find((x) => x.naam === n)!;
      return Math.hypot((g.vak.x0 + g.vak.x1) / 2 - 4.5, (g.vak.z0 + g.vak.z1) / 2 - 7.5);
    };
    expect(d("stapel")).toBeLessThan(d("hoek"));
  });
});
