import { describe, expect, it } from "vitest";
import type { Kamer } from "@/huis3d/woning";
import {
  DAK_EIND, DAK_INSTORT, DAK_OPEN, PAN_LOS, dakGat, dakTijdlijn, dakVlak, landing, opDak, vrijPunt, zichtbareVloer,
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

describe("dakGat", () => {
  const v = dakVlak("zadeldak", W, L, 2, 1);
  const gat = dakGat(v, kamers, W, L, 2);

  it("breaks the roof over a front bedroom of the top storey", () => {
    expect(gat.kamer?.verdieping).toBe(1);
    expect(gat.kamer?.naam).toBe("Slaapkamer");
    expect(gat.kamer!.z + gat.kamer!.l).toBeGreaterThan(L - 0.3);
  });

  it("stays below the roof windows (they start at 38 % of the slope)", () => {
    expect(gat.s + 0.8).toBeLessThan(v.lengte * 0.38);
    expect(gat.s).toBeGreaterThan(0.5);
  });

  it("is a cluster of whole tiles that fits the roof shader, the middle one included, going one after the other", () => {
    expect(gat.weg.length).toBeGreaterThan(6);
    expect(gat.weg.length).toBeLessThanOrEqual(24);
    const [b, h] = v.cel;
    expect(gat.weg.some((c) => c.i === Math.floor(gat.x / b) && c.j === Math.floor(gat.s / h))).toBe(true);
    expect(Math.min(...gat.weg.map((c) => c.t))).toBeGreaterThanOrEqual(PAN_LOS);
    expect(Math.max(...gat.weg.map((c) => c.t))).toBeLessThan(DAK_OPEN - 2);
    // The tiles that only lift are not among the ones that blow away.
    for (const l of gat.los) expect(gat.weg.some((c) => c.i === l.i && c.j === l.j)).toBe(false);
  });

  it("lets the water through inside that room, and next door in a room (not the landing)", () => {
    const [x, z] = gat.binnen;
    const k = gat.kamer!;
    expect(x).toBeGreaterThanOrEqual(k.x);
    expect(x).toBeLessThanOrEqual(k.x + k.w);
    expect(z).toBeGreaterThanOrEqual(k.z);
    expect(z).toBeLessThanOrEqual(k.z + k.l);
    expect(gat.buur?.kamer.soort).not.toBe("circulatie");
    expect(gat.buur?.kamer.id).not.toBe(k.id);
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
    for (const k of ["regen", "donker", "flits", "wind", "inloop", "drup", "straal", "buur"] as const) expect(T[k]).toBe(0);
    expect(T.plas).toBe(1);
    expect(T.muur).toBe(1);
  });

  it("pours in through the ceiling only after the house has opened", () => {
    expect(dakTijdlijn(DAK_OPEN).straal).toBe(0);
    expect(dakTijdlijn(DAK_INSTORT + 1).straal).toBeGreaterThan(0.9);
    expect(dakTijdlijn(PAN_LOS + 1).inloop).toBeGreaterThan(0.5);
  });
});
