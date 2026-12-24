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
 * A cellar of its own size (`kelderMaat` on IsoHouse3D), in the back left corner of the
 * footprint; the rest of the footprint is bare soil. Without one the cellar is the
 * whole footprint, as the drying and the water damage simulators draw it.
 */
export interface KelderMaat {
  w: number; l: number;
  /** Clear height, floor to ground: the floor rises in a lower cellar, the top stays at the ground. */
  h: number;
  /**
   * How many rooms, 1..4 (left out: 1, one open cellar). From 2 on, brick partitions split it:
   * a long wall beside the stair, cross walls from 3 on, each with a door (kelderBinnenmuren).
   */
  kamers?: number;
  /** Whether the cellar has its window in the back wall (left out: true). False: no window, no light well. */
  raam?: boolean;
}

/** The smallest cellar with a side stair: the stair, its foot, and a metre and a half beside it. */
const MIN_B = 2.4;
const ZIJ_RUN = { min: 1.6, max: 3.4, voet: 1.3 } as const;
/** Clear height of a cellar of its own size: from crawl-high to a tall one. */
const HOOGTE = { min: 1.2, max: 3.0 } as const;
/** Rise and going of a cellar stair's step. */
export const OPTREDE = 0.215;
const AANTREDE = 0.27;
/** How many steps a side stair has for this cellar height. */
export const treden = (h: number) => Math.max(5, Math.round(h / OPTREDE));
export const KELDER_MIN_L = ZIJ_RUN.min + ZIJ_RUN.voet;

/** The asked size, kept inside the footprint and big enough for the stair. */
export function kelderMaatIn(w: number, l: number, gevraagd: KelderMaat): KelderMaat {
  const kamers = gevraagd.kamers;
  return {
    w: Math.min(w, Math.max(MIN_B, gevraagd.w)),
    l: Math.min(l, Math.max(KELDER_MIN_L, gevraagd.l)),
    h: Math.min(HOOGTE.max, Math.max(HOOGTE.min, gevraagd.h)),
    // Only when asked, so a cellar without them stays exactly the object it was.
    ...(kamers !== undefined && { kamers: Number.isFinite(kamers) ? Math.min(KAMERS_MAX, Math.max(1, Math.round(kamers))) : 1 }),
    ...(gevraagd.raam !== undefined && { raam: gevraagd.raam }),
  };
}

/** At most this many rooms in a cellar of its own size. */
export const KAMERS_MAX = 4;
/** A partition: its thickness, the narrowest room it may leave, and its door. */
export const BINNENMUUR_D = 0.14;
const KAMER_MIN = 1.5;
/** Clear room beside the side stair before the long partition. */
const TRAP_VRIJ = 0.8;
/** How far a cross wall stays behind the foot of the side stair, and how far two cross walls are staggered. */
const VOET_VRIJ = 0.4;
const VERSPRING = 0.6;
const DEUR = { b: 0.9, voor: 0.5, eind: 0.4, hoek: 0.35, marge: 0.3, latei: 2.0, latei_vanaf: 2.15 } as const;

/**
 * A partition in a cellar of its own size, a brick wall `d` thick centred on `pos`. As "z" it
 * runs front-to-back at x = pos, from z = van to z = tot; as "x" it runs parallel to the back
 * wall at z = pos, from x = van to x = tot. `deur` is its opening along that run (a0..a1, the
 * same axis as van/tot), and `boven` the underside of the lintel over it, in metres above the
 * floor, or null when the opening runs up to the top of the wall (a low cellar).
 */
export interface KelderBinnenmuur {
  /** 'z': runs front-to-back at x = pos, from z = van to z = tot. 'x': runs parallel to the back wall at z = pos, from x = van to x = tot. */
  as: "x" | "z";
  pos: number; van: number; tot: number;
  /** Thickness, centred on pos (BINNENMUUR_D). */
  d: number;
  /** The door opening along the wall's run (same axis as van/tot): a0..a1. boven = lintel underside above the floor, or null when the opening is full height. */
  deur: { a0: number; a1: number; boven: number | null };
}

const op05 = (v: number) => Math.round(v / 0.05) * 0.05;
/** The multiples of 0.05 in lo..hi, nearest to `doel` first. */
function kandidaten(lo: number, hi: number, doel: number): number[] {
  const uit: number[] = [];
  for (let v = Math.ceil(lo / 0.05 - 1e-9) * 0.05; v <= hi + 1e-9; v += 0.05) uit.push(op05(v));
  return uit.sort((a, b) => Math.abs(a - doel) - Math.abs(b - doel));
}

/**
 * The partitions of a cellar of `maat.kamers` rooms (none for one room). A long wall ("z")
 * splits off the stair room on the left, with a door near the front, by the stair's top; from
 * 3 rooms a cross wall ("x") splits the right part into a front and a back room, from 4 a second
 * one, staggered, splits the stair room behind the stair's foot (or, when the stair leaves no
 * room for that, the right part once more). Every room keeps KAMER_MIN clear both ways; what
 * does not fit is left out, down to fewer rooms. Pure: the damp layer coats these same faces.
 */
export function kelderBinnenmuren(maat: KelderMaat, trap: KelderTrap): KelderBinnenmuur[] {
  const { w, l, h } = maat;
  const d = BINNENMUUR_D, h2 = d / 2;
  const n = Math.min(KAMERS_MAX, Math.max(1, Math.round(maat.kamers ?? 1)));
  if (n < 2) return [];
  const boven = h > DEUR.latei_vanaf ? DEUR.latei : null;

  // The long wall: a room's width beside the stair, a little under half the cellar.
  const xs = op05(Math.ceil(Math.max(trap.x + trap.w + TRAP_VRIJ, KAMER_MIN + h2, op05(w * 0.45)) / 0.05 - 1e-9) * 0.05);
  if (w - xs - h2 < KAMER_MIN - 1e-6) return [];
  const za1 = Math.max(DEUR.eind + DEUR.b, l - DEUR.voor);
  const za0 = Math.max(DEUR.eind, za1 - DEUR.b);
  const lang: KelderBinnenmuur = { as: "z", pos: xs, van: 0, tot: l, d, deur: { a0: za0, a1: za1, boven } };
  if (n < 3) return [lang];

  // A cross wall from van to tot at z, its door `a0` along it, kept within the run.
  const dwars = (z: number, van: number, tot: number, a0: number): KelderBinnenmuur => {
    const a = Math.max(van + DEUR.marge, Math.min(a0, tot - DEUR.marge - DEUR.b));
    return { as: "x", pos: z, van, tot, d, deur: { a0: a, a1: a + DEUR.b, boven } };
  };
  const rechts = (z: number) => dwars(z, xs + h2, w, xs + h2 + DEUR.hoek);
  // Every cross wall stays behind the long wall's door, which opens into the front rooms.
  const zMax = za0 - h2 - 0.1;
  const diep = { lo: KAMER_MIN + h2, hi: Math.min(l - KAMER_MIN - h2, zMax) };
  const zR3 = kandidaten(diep.lo, diep.hi, l * 0.5)[0];
  if (zR3 === undefined) return [lang];
  if (n < 4) return [lang, rechts(zR3)];

  // The stair room's cross wall: behind the stair's foot, its door just beside the stair.
  const linksTot = xs - h2;
  const dL0 = trap.x + trap.w + 0.1;
  const deurLinks = dL0 + DEUR.b <= linksTot - DEUR.marge + 1e-9;
  const zLs = deurLinks ? kandidaten(KAMER_MIN + h2, Math.min(trap.z - VOET_VRIJ, zMax), l * 0.4) : [];
  const zRs = kandidaten(diep.lo, diep.hi, l * 0.58);
  let best: [number, number] | null = null;
  for (const zL of zLs) for (const zR of zRs) {
    if (Math.abs(zL - zR) < VERSPRING - 1e-9) continue;
    const kost = Math.abs(zL - l * 0.4) + Math.abs(zR - l * 0.58);
    if (!best || kost < Math.abs(best[0] - l * 0.4) + Math.abs(best[1] - l * 0.58) - 1e-9) best = [zL, zR];
  }
  if (best) return [lang, dwars(best[0], 0, linksTot, dL0), rechts(best[1])];

  // No room behind the stair: the right part in three, back to front.
  const zAs = kandidaten(diep.lo, diep.hi, l / 3);
  for (const z1 of zAs) {
    const z2 = kandidaten(z1 + KAMER_MIN + d, diep.hi, (z1 + l) / 2)[0];
    if (z2 !== undefined) return [lang, rechts(z1), rechts(z2)];
  }
  return [lang, rechts(zR3)];
}

/**
 * The cellar stair. `as` is the way it runs: "x" along the back wall (a house's own stairs all
 * run along x), "z" down the left wall. The rectangle is x..x+w, z..z+l either way; the run is
 * w along x and l along z, and `richting` +1 climbs towards +x or +z.
 */
export type KelderTrap = Trap & { as: "x" | "z" };

/** The run of a stair: its length along the way it climbs. */
export const trapRun = (t: KelderTrap) => (t.as === "x" ? t.w : t.l);

/**
 * The cellar stair: against the back wall, from the left wall, climbing towards it (richting
 * -1), so its foot faces the camera from the front right and it comes up in the corner, its top
 * tread level with the ground. As long as the house's own stair, within limits, and short
 * enough to leave the window a free stretch of the back wall. (Until 01-12-2026 it stood
 * under the ground floor's stair, in the middle of the room: with the house lifted away that
 * read as a block standing loose on the floor.)
 */
export function kelderTrap(trappen: readonly Trap[], w: number, maat?: KelderMaat): KelderTrap {
  if (maat) {
    // Down the left wall from the hall: its top at the cellar's front wall, where the house's
    // ground floor would go on, its foot towards the back.
    // As many steps as the height asks, each a normal going, as far as the cellar's length allows.
    const run = Math.max(ZIJ_RUN.min, Math.min(treden(maat.h) * AANTREDE, ZIJ_RUN.max, maat.l - ZIJ_RUN.voet));
    return { verdieping: KELDER, x: 0, z: maat.l - run, w: 0.95, l: run, op: true, richting: 1, as: "z" };
  }
  const boven = trappen.find((t) => t.verdieping === 0 && t.op);
  const run = Math.max(2.6, Math.min(Math.max(boven?.w ?? LOS_RUN, LOS_RUN), 3.9, w - 2.2));
  return { verdieping: KELDER, x: 0, z: 0, w: run, l: 0.95, op: true, richting: -1, as: "x" };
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
 * Null when the cellar of its own size has none (`maat.raam === false`): then there is no hole
 * in the back wall, no light well, and nothing to keep clear in front of it. Without a `maat`
 * there is always a window, so that overload stays a plain Raam.
 */
export function kelderRaam(trappen: readonly Trap[], w: number): Raam;
export function kelderRaam(trappen: readonly Trap[], w: number, maat: KelderMaat | undefined): Raam | null;
export function kelderRaam(trappen: readonly Trap[], w: number, maat?: KelderMaat): Raam | null {
  if (maat?.raam === false) return null;
  const t = kelderTrap(trappen, w, maat);
  const bw = maat?.w ?? w;
  // A stair more than a metre from the back wall leaves the whole wall free.
  const stukken: [number, number][] = t.z < 1
    ? [[0.4, t.x - 0.3], [t.x + t.w + 0.3, bw - 0.4]]
    : [[0.4, bw - 0.4]];
  const [a, b] = stukken.reduce((m, s) => (s[1] - s[0] > m[1] - m[0] ? s : m));
  const mid = b - a >= RAAM_B ? (a + b) / 2 : bw / 2;
  // Just under the ground, whatever the height: in a lower cellar it sits lower over the floor.
  const hoog = maat?.h ?? H;
  const hoogte = { onder: hoog - (H - KELDERRAAM.onder), boven: hoog - (H - KELDERRAAM.boven) };
  return { verdieping: KELDER, gevel: "achter", van: mid - RAAM_B / 2, tot: mid + RAAM_B / 2, ...hoogte, soort: "raam", kamer: "kelder" };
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
export function kelderGaten(trappen: readonly Trap[], w: number, l: number, hoek: Hoek, maat?: KelderMaat): Vak[] {
  const voorNabij = hoek.kant === "voor";
  // The whole footprint, also with a smaller cellar: Kelder3D fills the rest with soil.
  const put: Vak = { x0: -T, x1: w + T, z0: -T, z1: l + T };
  if (!voorNabij) return [put];
  const r = kelderRaam(trappen, w, maat);
  if (!r) return [put];
  return [put, { x0: r.van - 0.12, x1: r.tot + 0.12, z0: -T - KOKER, z1: -T }];
}
