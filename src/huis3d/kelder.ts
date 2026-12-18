import { FH, H, T } from "./maten";
import type { Hoek } from "./types";
import type { Kamer, Opening, Raam, Trap, Vak } from "./woning";

/*
  The cellar under the house: one room over the whole footprint, a storey below the ground
  floor (verdieping -1), with a concrete stair under the house's own stair. Optional: only a
  simulator that asks for it (`kelder` on IsoHouse3D) gets it, so the drying simulator's
  house stays as it was. Pure data, no three.js: a page can plan with it before the 3D loads.
*/

/** The cellar's storey number: one below the ground floor. */
export const KELDER = -1;

/** The cellar as a room: the whole footprint, inside the outer walls. */
export function kelderKamer(w: number, l: number): Kamer {
  return { id: "kelder", naam: "Kelder", verdieping: KELDER, x: 0, z: 0, w, l };
}

/** The smallest cellar that is still drawn: room for the stair and the window beside it, and per row of rooms. */
const MIN_W = 4.8, MIN_L = 2.8, MIN_L_TWEE = 4.8;

export interface KelderPlan { w: number; l: number; kamers: Kamer[]; openingen: Opening[] }

/**
 * A cellar under part of the house: `deel` (0..1) of its floor area, in 1 to 3 rooms. It keeps the
 * house's back left corner, where the stair comes up, and grows towards the street and the right.
 * Two rooms lie one behind the other, the third splits the front one; each opens onto the back
 * room, the one with the stair.
 */
export function kelderPlan(w: number, l: number, deel: number, aantal: 1 | 2 | 3): KelderPlan {
  const klem = (x: number, a: number, b: number) => Math.min(b, Math.max(Math.min(a, b), x));
  const opp = w * l * klem(deel, 0, 1);
  const minL = aantal === 1 ? MIN_L : MIN_L_TWEE;
  // The house's own proportions, and where one side meets its limit the other takes the rest.
  let kl = klem(l * Math.sqrt(opp / (w * l)), minL, l);
  const kw = klem(opp / kl, MIN_W, w);
  kl = klem(opp / kw, minL, l);
  const kamer = (id: string, x: number, z: number, b: number, d: number): Kamer => ({ id, naam: "Kelder", verdieping: KELDER, x, z, w: b, l: d });
  if (aantal === 1) return { w: kw, l: kl, kamers: [kamer("kelder", 0, 0, kw, kl)], openingen: [] };
  const z = kl * 0.5;
  const gat = (mid: number): Opening => ({ verdieping: KELDER, as: "x", vast: z, van: mid - 0.45, tot: mid + 0.45, soort: "open", kant: 1 });
  if (aantal === 2) return { w: kw, l: kl, kamers: [kamer("kelder", 0, 0, kw, z), kamer("kelder-2", 0, z, kw, kl - z)], openingen: [gat(kw * 0.62)] };
  const x = kw / 2;
  return {
    w: kw, l: kl,
    kamers: [kamer("kelder", 0, 0, kw, z), kamer("kelder-2", 0, z, x, kl - z), kamer("kelder-3", x, z, kw - x, kl - z)],
    openingen: [gat(x * 0.6), gat(x + x * 0.4)],
  };
}

/** The footprint the cellar's rooms cover; the whole house when there are none. */
export function kelderMaat(kamers: readonly Kamer[], w: number, l: number): { w: number; l: number } {
  const k = kamers.filter((x) => x.verdieping === KELDER);
  return k.length ? { w: Math.max(...k.map((x) => x.x + x.w)), l: Math.max(...k.map((x) => x.z + x.l)) } : { w, l };
}

/** Run of the cellar stair along its length, when the house has no stair to put it under. */
const LOS_RUN = 3.2;

/**
 * The cellar stair: against the back wall, from the left wall, climbing towards it (richting
 * -1), so its foot faces the camera from the front right and it comes up in the corner, its top
 * tread level with the ground. As long as the house's own stair, within limits, and short
 * enough to leave the window a free stretch of the back wall. (Until 01-12-2026 it stood
 * under the ground floor's stair, in the middle of the room: with the house lifted away that
 * read as a block standing loose on the floor.)
 */
export function kelderTrap(trappen: readonly Trap[], w: number): Trap {
  const boven = trappen.find((t) => t.verdieping === 0 && t.op);
  const run = Math.max(2.6, Math.min(Math.max(boven?.w ?? LOS_RUN, LOS_RUN), 3.9, w - 2.2));
  return { verdieping: KELDER, x: 0, z: 0, w: run, l: 0.95, op: true, richting: -1 };
}

/**
 * The hatch to the cellar in the ground floor (optional, `kelderLuik` on IsoHouse3D): in the back
 * left corner, the corner every cellar keeps whatever its size (kelderPlan), so in the laundry
 * where there is one. Close to the left wall, so the
 * cut wall on the right hides none of it, and far enough from the back
 * wall for the open lid to lean against it.
 */
const LUIK: Vak = { x0: 0.42, x1: 1.52, z0: 0.3, z1: 1 };

/** The hatch in this plan, or null: only in a room that has the space for it beside its door. */
export function kelderLuik(kamers: readonly Kamer[]): Vak | null {
  const k = kamers.find((x) => x.verdieping === 0 && x.x < 1e-6 && x.z < 1e-6);
  return k && k.soort !== "circulatie" && k.w >= LUIK.x1 + 0.6 && k.l >= LUIK.z1 + 1.8 ? LUIK : null;
}

/** The floor the hatch needs: the opening, the lid against the wall, the corner behind it and a step in front. */
export const luikVak = (luik: Vak): Vak => ({ x0: 0, x1: luik.x1 + 0.45, z0: 0, z1: luik.z1 + 0.03 });

/** Steep as a ship's ladder: 72 degrees, so the whole flight fits under the hatch. */
const LADDER_HELLING = Math.tan((72 * Math.PI) / 180);

/**
 * The ladder under the hatch, from the cellar floor up to the ground floor. Like kelderTrap it
 * climbs towards the left wall, so its treads face the camera from the front right, both in the
 * cellar and through the open hatch. The one place both storeys take it from.
 */
export function kelderLadder(luik: Vak): Trap {
  return { verdieping: KELDER, x: luik.x0 + 0.08, z: luik.z0 + 0.1, w: FH / LADDER_HELLING, l: luik.z1 - luik.z0 - 0.2, op: true, richting: -1 };
}

/** The cellar window: 80 cm wide, just under the ground, in the back wall (the garden side). */
const RAAM_B = 0.8;
export const KELDERRAAM = { onder: H - 0.6, boven: H - 0.15 } as const;

/**
 * The cellar window, in the back wall on the widest stretch the stair leaves free, so the
 * stair never runs up in front of it. A light well outside brings the daylight down to it.
 */
export function kelderRaam(trappen: readonly Trap[], w: number): Raam {
  const t = kelderTrap(trappen, w);
  // A stair more than a metre from the back wall leaves the whole wall free.
  const stukken: [number, number][] = t.z < 1
    ? [[0.4, t.x - 0.3], [t.x + t.w + 0.3, w - 0.4]]
    : [[0.4, w - 0.4]];
  const [a, b] = stukken.reduce((m, s) => (s[1] - s[0] > m[1] - m[0] ? s : m));
  const mid = b - a >= RAAM_B ? (a + b) / 2 : w / 2;
  return { verdieping: KELDER, gevel: "achter", van: mid - RAAM_B / 2, tot: mid + RAAM_B / 2, ...KELDERRAAM, soort: "raam", kamer: "kelder" };
}

/*
  No trench in front of the near walls (until 01-12-2026 there was one, 1.8 m wide, with the near
  walls cut at HC): the street is a flat picture, and its front layer holds whatever stands in
  front of the house, the neighbour's house beside the drive included. Over a trench that layer
  had to fade, and the cellar then showed through the neighbour's roof, the car stood in the
  trench, and its soil and dark rim read as a slab hanging over the street. The pit is the
  cellar itself: walls up to the ground, and everything of the street stands in front of it.
*/
/** The light well, out from the back wall. */
export const KOKER = 0.7;

/**
 * The holes in the ground while the cellar is open: the pit (the cellar and the trench on its
 * near sides) and the light well. The ground of the street (straat.tsx) stays everywhere else,
 * so it covers the cellar where it really lies in front of it.
 */
export function kelderGaten(trappen: readonly Trap[], w: number, l: number, hoek: Hoek): Vak[] {
  const voorNabij = hoek.kant === "voor";
  const put: Vak = { x0: -T, x1: w + T, z0: -T, z1: l + T };
  if (!voorNabij) return [put];
  const r = kelderRaam(trappen, w);
  return [put, { x0: r.van - 0.12, x1: r.tot + 0.12, z0: -T - KOKER, z1: -T }];
}
