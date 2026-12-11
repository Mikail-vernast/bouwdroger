import { H, T } from "./maten";
import type { Hoek } from "./types";
import type { Kamer, Raam, Trap, Vak } from "./woning";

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
   * How many rooms, 1..4 (left out: 1, one open cellar). From 2 on, brick partitions run from
   * the back wall to the front one, each with a door near the front (kelderBinnenmuren).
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
const KAMER_MIN = 1.4;
/** Clear room beside the side stair before the first partition. */
const TRAP_VRIJ = 0.7;
const DEUR = { b: 0.9, voor: 0.5, eind: 0.4, latei: 2.0, latei_vanaf: 2.15 } as const;

/**
 * A partition in a cellar of its own size: a brick wall across the whole length (z 0..l, back
 * wall to front wall), centred on `x`, `d` thick. `deur` is its opening: z0..z1 along the wall,
 * and `boven` the underside of the lintel over it, in metres above the floor, or null when the
 * opening runs up to the top of the wall (a low cellar).
 */
export interface KelderBinnenmuur {
  x: number;
  d: number;
  deur: { z0: number; z1: number; boven: number | null };
}

/**
 * The partitions of a cellar of `maat.kamers` rooms (none for one room), left to right. The
 * first room keeps the side stair clear (its partition stands at least TRAP_VRIJ beyond the
 * stair), every room keeps at least KAMER_MIN clear; when the width cannot hold all the rooms
 * asked, it gets as many as fit. Pure: the damp layer puts its coating on these same faces.
 */
export function kelderBinnenmuren(maat: KelderMaat, trap: KelderTrap): KelderBinnenmuur[] {
  const { w, l, h } = maat;
  const d = BINNENMUUR_D;
  const start = Math.max(trap.x + trap.w + TRAP_VRIJ, KAMER_MIN + d / 2);
  const z1 = Math.min(l - DEUR.voor, l - DEUR.eind);
  const z0 = Math.max(DEUR.eind, z1 - DEUR.b);
  const deur = { z0, z1: Math.max(z0, z1), boven: h > DEUR.latei_vanaf ? DEUR.latei : null };
  for (let n = Math.min(KAMERS_MAX, Math.max(1, Math.round(maat.kamers ?? 1))); n >= 2; n--) {
    // Even rooms, unless the first would crowd the stair: then it takes what the stair needs
    // and the others share the rest.
    const xs = w / n >= start
      ? Array.from({ length: n - 1 }, (_, i) => (w * (i + 1)) / n)
      : Array.from({ length: n - 1 }, (_, i) => start + ((w - start) * i) / (n - 1));
    const randen = [0, ...xs, w];
    const vrij = randen.slice(1).map((b, i) => b - randen[i] - (i === 0 || i === n - 1 ? d / 2 : d));
    if (Math.min(...vrij) >= KAMER_MIN - 1e-6) return xs.map((x) => ({ x, d, deur: { ...deur } }));
  }
  return [];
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
