import { describe, expect, it } from "vitest";
import { kiesBol, losseStukken, PLANK_BREED, PLANK_LANG } from "@/components/simulator/waterschade/losseStukken";
import type { WaterKaart } from "@/components/simulator/waterschade/plaatsing";
import type { Kamer } from "@/huis3d/woning";

const kamer = { id: "z", naam: "Zolder", x: 0, z: 0, w: 6, l: 8, verdieping: 2, soort: "kamer" } as unknown as Kamer;
function kaart(nat: (x: number, z: number) => boolean): WaterKaart {
  const cel = 0.1, nx = 60, nz = 80;
  const afstand = new Float32Array(nx * nz), rand = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = (i + 0.5) * cel, z = (j + 0.5) * cel;
    afstand[j * nx + i] = nat(x, z) ? 1 : Infinity;
    rand[j * nx + i] = 1;
  }
  return { nx, nz, cel, afstand, rand, verst: 1, perKamer: new Map(), kamerVan: new Int16Array(nx * nz) };
}

describe("losseStukken", () => {
  it("buckles a plank floor in one ridge of whole planks, where it is wet and free", () => {
    const k = kaart((x) => x < 3);
    const bezet = [{ x0: 0, x1: 0.6, z0: 0, z1: 8 }];
    const vloerVan = () => "planken" as const;
    expect(losseStukken({ kaart: k, bereik: 5, kamers: [kamer], vloerVan, bezet })).toEqual([]);
    const [bol, ...rest] = kiesBol({ kaart: k, bereik: 5, kamers: [kamer], vloerVan, bezet });
    expect(rest).toEqual([]);
    expect(Math.abs(bol.xc / PLANK_BREED - Math.round(bol.xc / PLANK_BREED))).toBeLessThan(1e-6);
    expect(bol.xc - bol.half).toBeGreaterThanOrEqual(0.6 - 1e-9);
    expect(bol.xc + bol.half).toBeLessThanOrEqual(3 + 1e-9);
    expect(bol.z1 - bol.z0).toBeGreaterThan(PLANK_LANG);
  });
  it("leaves herringbone flat and a dry floor alone", () => {
    expect(losseStukken({ kaart: kaart(() => true), bereik: 5, kamers: [kamer], vloerVan: () => "visgraat", bezet: [] })).toEqual([]);
    expect(kiesBol({ kaart: kaart(() => true), bereik: 5, kamers: [kamer], vloerVan: () => "visgraat", bezet: [] })).toEqual([]);
    expect(kiesBol({ kaart: kaart(() => false), bereik: 5, kamers: [kamer], vloerVan: () => "planken", bezet: [] })).toEqual([]);
  });
  it("loosens whole tiles on the tile grid", () => {
    const uit = losseStukken({ kaart: kaart(() => true), bereik: 5, kamers: [kamer], vloerVan: () => "tegelwarm", bezet: [] });
    expect(uit.length).toBeGreaterThan(0);
    for (const s of uit) {
      expect(s.soort).toBe("tegel");
      expect(Math.abs(s.x0 / 0.6 - Math.round(s.x0 / 0.6))).toBeLessThan(1e-6);
    }
  });
});
