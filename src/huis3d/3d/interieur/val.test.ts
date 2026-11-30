import { describe, expect, it } from "vitest";
import type { Stuk } from "./plaatsing";
import { valSleutel, valVolgorde } from "./val";

const stuk = (naam: string, kamer: string, x: number, z: number, extra: Partial<Stuk> = {}): Stuk => ({
  naam, kamer, x, z, y: 0, rot: 0, sx: 1, sy: 1, sz: 1, top: 0.8, schaduw: true,
  vak: { x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3 },
  ...extra,
});

const keuken = [
  stuk("keuken_ladekast_60", "k", 0.3, 0),
  stuk("keuken_onderkast_60", "k", 0.9, 0),
  stuk("keuken_ovenkast_60", "k", 1.5, 0),
  stuk("keuken_werkblad", "k", 0.9, 0, { vak: undefined }),
  stuk("keuken_spoelbak", "k", 0.9, 0, { vak: undefined }),
  stuk("keuken_bovenkast_60", "k", 0.3, 0, { vak: undefined }),
  stuk("keuken_dampkap_60", "k", 1.5, 0, { vak: undefined }),
];
const leef = [
  stuk("leef_zetel", "l", 4, 2, { top: 0.9 }),
  stuk("leef_salontafel", "l", 4, 3, { top: 0.4 }),
  stuk("leef_lamp", "l", 5, 1, { y: 0.8, vak: undefined, top: 0.3 }),
];
const sleutels = (st: Stuk[]) => new Set(st.map(valSleutel));

describe("valVolgorde", () => {
  it("laat bij een lege vorige indeling alles vallen, binnen 0,6 s", () => {
    const val = valVolgorde([...keuken, ...leef], new Set());
    expect(val.size).toBe(keuken.length + leef.length);
    for (const t of val.values()) {
      expect(t).toBeGreaterThanOrEqual(0.25);
      expect(t).toBeLessThanOrEqual(0.6 + 1e-9);
    }
  });

  it("laat het keukenblok als één geheel vallen", () => {
    const val = valVolgorde(keuken, new Set());
    expect(new Set(keuken.map((s) => val.get(s))).size).toBe(1);
  });

  it("laat het hele blok vallen als één stuk ervan nieuw is", () => {
    const vorig = sleutels(keuken.slice(1));
    const val = valVolgorde(keuken, vorig);
    expect(keuken.every((s) => val.has(s))).toBe(true);
  });

  it("laat wat op zijn plek blijft staan", () => {
    const nieuw = stuk("slaap_bed", "s", 8, 8);
    const val = valVolgorde([...leef, nieuw], sleutels(leef));
    expect([...val.keys()]).toEqual([nieuw]);
  });

  it("laat wat ergens op staat na de vloermeubels van die kamer vallen", () => {
    const val = valVolgorde(leef, new Set());
    const lamp = val.get(leef[2])!;
    expect(lamp).toBeGreaterThan(val.get(leef[0])!);
    expect(lamp).toBeGreaterThan(val.get(leef[1])!);
  });

  it("perst ook een volle laag binnen 0,6 s", () => {
    const veel = Array.from({ length: 120 }, (_, i) => stuk(`ding_${i}`, `kamer_${i % 9}`, i, i));
    const val = valVolgorde(veel, new Set());
    expect(Math.max(...val.values())).toBeLessThanOrEqual(0.6 + 1e-9);
  });

  it("laat een meubel dat nog in de lucht hangt verder vallen, een blok met één vertrektijd", () => {
    const onderweg = new Map([[valSleutel(keuken[0]), -0.2], [valSleutel(keuken[3]), -0.1], [valSleutel(leef[0]), -0.15]]);
    const val = valVolgorde([...keuken, ...leef], sleutels([...keuken, ...leef]), (k) => onderweg.get(k));
    for (const s of keuken) expect(val.get(s)).toBe(-0.2);
    expect(val.get(leef[0])).toBe(-0.15);
    expect(val.has(leef[1])).toBe(false);
  });
});
