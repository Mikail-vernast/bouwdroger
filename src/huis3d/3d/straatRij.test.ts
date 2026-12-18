import { describe, expect, it } from "vitest";
import { openRij, type Data } from "./straatLive";

// Material 0 is brick, 1 the roof tiles. Boxes: x0 x1 y0 y1 z0 z1 in mm.
const dak = (x0: number, x1: number, z0 = -590, z1 = 5000) => [1, x0, 5750, z0, x1, 5750, z0, x1, 9600, z1, x0, 9600, z1];
const muur = (x0: number, x1: number, hoog: number, z0 = 0, z1 = 10000) => [0, x0, x1, 0, hoog, z0, z1];
const straat = (blok: number[][], vlak: number[][]): Data => ({ mat: ["steen1", "pannen"], verf: [[0, 0, 0], [0, 0, 0]], blok, vlak, haag: [], struik: [], boom: [], auto: [], tuinset: [] });
const W = 7.5, L = 10;
const daken = (d: Data) => d.vlak.filter((v) => v[0] === 1);

describe("the row of neighbours beside an opened terraced house", () => {
  // Two cut neighbours (no roofs) on the right, three whole ones behind them; a whole one on the left and one across the street.
  const d = straat(
    [muur(7740, 14000, 1400), muur(14720, 20000, 1400), muur(20700, 28000, 5750), muur(28180, 34000, 5750), muur(34660, 41000, 5750), muur(-6220, -240, 5750)],
    [dak(20700, 28180), dak(28180, 34660), dak(34660, 41640), dak(-6220, -240), dak(20700, 28180, 30000, 36000)],
  );
  const open = openRij(d, "rechts", W, L);

  it("leaves no roof that swings in front of the rooms as the camera turns", () => {
    expect(daken(open)).toEqual([dak(-6220, -240), dak(20700, 28180, 30000, 36000)]);
    expect(open.blok.filter((v) => v[1] > 7500).every((v) => v[4] === 1400)).toBe(true);
  });
  it("puts the cut pair where the whole houses stood", () => {
    const xs = open.blok.filter((v) => v[1] > 7500).map((v) => v[1]).sort((a, b) => a - b);
    expect(xs).toHaveLength(6);
    expect(xs[2]).toBe(20700);
  });
  it("does the same on the left", () => {
    const om = (v: number[], blok: boolean) => v.map((q, i) => (i > 0 && (blok ? i < 3 : i % 3 === 1) ? 7500 - q : q));
    const l = openRij(straat(d.blok.map((v) => { const m = om(v, true); return [m[0], m[2], m[1], ...m.slice(3)]; }), d.vlak.map((v) => om(v, false))), "links", W, L);
    expect(daken(l)).toHaveLength(2);
    expect(l.blok).toHaveLength(open.blok.length);
  });
  it("leaves a street without a cut pair alone", () => {
    const heel = straat([], [dak(7740, 14720)]);
    expect(openRij(heel, "rechts", W, L)).toBe(heel);
  });
});
