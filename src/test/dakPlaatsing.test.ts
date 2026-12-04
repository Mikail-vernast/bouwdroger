import { describe, expect, it } from "vitest";
import type { Kamer } from "@/huis3d/woning";
import {
  AFVOER_DUUR, BED_TOP, dakHerstel, DAK_EIND, DAK_OPEN, DAK_STRAAL, PAN_LOS, SPLIJT_AF, afvoerStap, bedAs, bedOnderGat, dakGat, dakTijdlijn, dakVlak, landing, opDak, vrijPunt, zichtbareVloer,
} from "@/components/simulator/waterschade/plaatsing";

const kamer = (id: string, naam: string, x: number, z: number, w: number, l: number, verdieping = 1, soort?: Kamer["soort"]): Kamer =>
  ({ id, naam, verdieping, x, z, w, l, soort });

// A semi-detached house, 7,5 m wide and 9 m deep, two storeys under a gable roof.
const W = 7.5, L = 9;
const kamers = [
  kamer("leef", "Leefruimte", 0, 4, 7.5, 5, 0),
  kamer("s1", "Slaapkamer", 0, 4.5, 4, 4.5),
  kamer("s2", "Slaapkamer", 4, 4.5, 3.5, 4.5),
  kamer("bad", "Badkamer", 0, 0, 4, 3.3),
  kamer("ov", "Overloop", 4, 0, 3.5, 4.5, 1, "circulatie"),
];

describe("dakVlak", () => {
  it("starts at the eave in front of the facade and climbs towards the ridge", () => {
    const v = dakVlak("zadeldak", W, L, 2, 1);
    const [, y0, z0] = opDak(v, 1, 0);
    const [, y1, z1] = opDak(v, 1, v.lengte);
    expect(z0).toBeGreaterThan(L);
    expect(y1).toBeGreaterThan(y0 + 3);
    expect(z1).toBeCloseTo(L / 2, 5);
  });
});

const VOOR_RECHTS = { kant: "voor", zij: "rechts" } as const;

describe("dakGat", () => {
  const v = dakVlak("zadeldak", W, L, 2, 1);
  const gat = dakGat(v, kamers, W, L, 2, VOOR_RECHTS);

  it("breaks the roof over a front bedroom of the top storey", () => {
    expect(gat.kamer?.verdieping).toBe(1);
    expect(gat.kamer?.naam).toBe("Slaapkamer");
    expect(gat.kamer!.z + gat.kamer!.l).toBeGreaterThan(L - 0.3);
  });

  it("stays clear of the two roof windows", () => {
    const r0 = v.lengte * 0.38, r1 = r0 + 1.1;
    for (const xv of [W * 0.25, W * 0.75]) {
      const raakt = Math.abs(gat.x - xv) < 0.4 + 0.7 && gat.s > r0 - 0.8 && gat.s < r1 + 0.8;
      expect(raakt).toBe(false);
    }
  });

  it("lies straight above floor the camera can see, so hole, ceiling and room are in one picture", () => {
    const [x, z] = gat.binnen;
    expect(x).toBeCloseTo(gat.x, 5);
    expect(z).toBeCloseTo(v.zE - gat.s * Math.cos(v.hoek), 5);
    const k = gat.kamer!;
    // Not hidden behind the front wall, which is cut at 1,1 m and hides 2,2 m of floor behind it.
    expect(z).toBeLessThanOrEqual(k.z + k.l - 2.2);
    expect(z).toBeGreaterThanOrEqual(k.z);
    expect(x).toBeGreaterThanOrEqual(k.x);
    expect(x).toBeLessThanOrEqual(k.x + k.w);
  });

  it("splits the house just past the hole on the camera's side, through the room, so the hole stays on the standing roof", () => {
    expect(gat.splijt).toBeCloseTo(gat.x + SPLIJT_AF, 5);
    const k = gat.kamer!;
    expect(gat.splijt).toBeLessThan(k.x + k.w - 0.5);
    // Most of the roof stays standing: the hole is in the front room on the open side.
    expect(gat.splijt).toBeGreaterThan(W / 2);
    // Seen from the front left, it splits on the left of the hole.
    expect(dakGat(v, kamers, W, L, 2, { kant: "voor", zij: "links" }).splijt).toBeLessThan(dakGat(v, kamers, W, L, 2, { kant: "voor", zij: "links" }).x);
  });

  it("is a cluster of whole tiles that fits the roof shader, the middle one included, going one after the other", () => {
    expect(gat.weg.length).toBeGreaterThan(6);
    expect(gat.weg.length).toBeLessThanOrEqual(24);
    const [b, h] = v.cel;
    expect(gat.weg.some((c) => c.i === Math.floor(gat.x / b) && c.j === Math.floor(gat.s / h))).toBe(true);
    expect(Math.min(...gat.weg.map((c) => c.t))).toBeGreaterThanOrEqual(PAN_LOS);
    expect(Math.max(...gat.weg.map((c) => c.t))).toBeLessThan(DAK_OPEN - 0.5);
    // The tiles that only lift are not among the ones that blow away.
    for (const l of gat.los) expect(gat.weg.some((c) => c.i === l.i && c.j === l.j)).toBe(false);
  });

});

describe("vrijPunt and zichtbareVloer", () => {
  const k = kamers[1];
  const vloer = zichtbareVloer(k, { kant: "voor", zij: "rechts" });

  it("keeps clear of the two walls nearest the camera, which hide the floor behind them", () => {
    expect(vloer.z1).toBeLessThanOrEqual(k.z + k.l - 2.2);
    expect(vloer.x1).toBeLessThanOrEqual(k.x + k.w - 1.4);
  });

  const naast = (p: [number, number], vak: { x0: number; x1: number; z0: number; z1: number }) =>
    p[0] > vak.x1 || p[0] < vak.x0 || p[1] > vak.z1 || p[1] < vak.z0;

  it("finds a spot off the furniture, inside the visible floor", () => {
    const kast = { vak: { x0: 0, x1: 1.0, z0: 4.5, z1: 5.4 } };
    const p = vrijPunt([0.6, 5.0], vloer, [kast])!;
    expect(naast(p, kast.vak)).toBe(true);
    expect(p[0]).toBeGreaterThanOrEqual(vloer.x0);
    expect(p[1]).toBeLessThanOrEqual(vloer.z1);
  });

  it("never lands on a bed that fills the visible floor: then elsewhere in the room", () => {
    const bed = { vak: { x0: 0.3, x1: 2.3, z0: 4.5, z1: 6.8 } };
    expect(vrijPunt([1.2, 5.5], vloer, [bed])).toBeNull();
    expect(naast(landing([1.2, 5.5], k, { kant: "voor", zij: "rechts" }, [bed]), bed.vak)).toBe(true);
  });
});

describe("dakTijdlijn", () => {
  it("ends with everything still: no rain, no lightning, no drips, no stream; the damage stays", () => {
    // The picture stops redrawing at DAK_EIND: anything not exactly 0 then hangs there for good.
    const T = dakTijdlijn(DAK_EIND);
    for (const k of ["regen", "donker", "flits", "wind", "inloop", "drup", "straal"] as const) expect(T[k]).toBe(0);
    expect(T.plas).toBe(1);
    expect(T.muur).toBe(1);
  });

  it("pours into the room only after the house has split open", () => {
    expect(dakTijdlijn(DAK_OPEN).straal).toBe(0);
    expect(dakTijdlijn(DAK_STRAAL + 1).straal).toBeGreaterThan(0.9);
    expect(dakTijdlijn(PAN_LOS + 1).inloop).toBeGreaterThan(0.5);
  });
});

describe("bedOnderGat", () => {
  // A 160 bed with its headboard against the back wall of the room (front +Z into the room), 1,72 × 2,08.
  const bed = { vak: { x0: 4.4, x1: 6.12, z0: 4.5, z1: 6.58 }, onder: 0, top: 1.05, naam: "slaapkamer_bed_160", rot: 0 };
  const VR = { kant: "voor", zij: "rechts" } as const;

  it("reads the bed's frame from its box: back middle against the wall, length towards the foot", () => {
    const a = bedAs(bed);
    expect(a.o[0]).toBeCloseTo(5.26, 5);
    expect(a.o[1]).toBeCloseTo(4.5, 5);
    expect(a.d).toBeCloseTo(2.08, 5);
    expect(a.b).toBeCloseTo(1.72, 5);
  });

  it("lands the stream on the duvet, not on the pillows or over the edge, and runs off towards the camera", () => {
    const b = bedOnderGat([4.6, 4.9], [bed], VR)!;
    expect(b).not.toBeNull();
    const [u, v] = b.opLokaal;
    expect(v).toBeGreaterThan(0.8);
    expect(Math.abs(u)).toBeLessThan(0.86 - 0.2);
    // The edge facing the camera from the front right: the foot (+z) or the right side (+x), never the back or left.
    expect(b.uit[0] + b.uit[1]).toBeGreaterThan(0.9);
    // The puddle lies on the floor beyond that edge.
    const buiten = b.vloer[0] > bed.vak.x1 || b.vloer[1] > bed.vak.z1;
    expect(buiten).toBe(true);
  });

  it("turned a quarter, the bed's length runs along x", () => {
    const gedraaid = { ...bed, vak: { x0: 4.4, x1: 6.48, z0: 4.5, z1: 6.22 }, rot: Math.PI / 2 };
    const a = bedAs(gedraaid);
    expect(a.d).toBeCloseTo(2.08, 5);
    expect(a.az[0]).toBeCloseTo(1, 5);
    expect(a.o[0]).toBeCloseTo(4.4, 5);
  });

  it("ignores beds out of reach and other furniture", () => {
    expect(bedOnderGat([1, 1], [bed], VR)).toBeNull();
    expect(bedOnderGat([5, 5.5], [{ ...bed, naam: "slaapkamer_kast" }], VR)).toBeNull();
    expect(BED_TOP).toBeLessThan(bed.top);
  });
});

describe("afvoerStap", () => {
  it("takes the water away over AFVOER_DUUR and brings it back the same way", () => {
    let w = 0;
    for (let i = 0; i < Math.ceil(AFVOER_DUUR / 0.05); i++) w = afvoerStap(w, 1, 0.05, false);
    expect(w).toBe(1);
    expect(afvoerStap(1, 0, 0.05, false)).toBeLessThan(1);
    expect(afvoerStap(0.4, 1, 0.05, true)).toBe(1);
  });
});

describe("dakHerstel", () => {
  it("closes the underlay first, lays every tile, lowest first, and only then stops the water", () => {
    const n = 14;
    expect(dakHerstel(0.2).onderdak).toBe(1);
    expect(dakHerstel(0.2, 0, n).pan).toBe(0);
    for (let nr = 0; nr < n; nr++) expect(dakHerstel(1, nr, n).pan).toBe(1);
    expect(dakHerstel(0.5, 0, n).pan).toBeGreaterThan(dakHerstel(0.5, n - 1, n).pan);
    expect(dakHerstel(0.84).dicht).toBe(0);
    expect(dakHerstel(1).dicht).toBe(1);
  });
});
