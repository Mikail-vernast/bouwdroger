import type { Kamer, Raam, Vak, Wand, Woning } from "@/huis3d/woning";
import { muurVan, type Muur } from "@/huis3d/3d/interieur/plaatsing";

/*
  Where a cause of water damage happens in the 3D house. Pure: rooms in, metres out,
  so it can be tested without three.js.

  The camera looks at the house from a corner (`hoek`). In the opened storey the walls
  nearest the camera are cut away, so an effect in a wall belongs in one of the two far
  walls: the back wall seen from the front, the left wall seen from the right.

  Positions use the house's own wall frame (muurVan, the same one the furniture is placed
  with): u along the wall, n into the room, n0 = the painted wall face. So the hole sits
  exactly in the wall, not a few centimetres in front of it.
*/

export interface Hoekzicht { kant: "voor" | "achter"; zij: "links" | "rechts" }

/** The leak: a hole broken into a far wall, with the burst pipe inside it. */
export interface LekPlek {
  kamer: Kamer;
  muur: Muur;
  /** Centre of the hole along the wall (m from the wall's start). */
  u: number;
}

/** Rooms where a leaking pipe is believable, best first. */
const NATTE_KAMERS = ["Badkamer", "Wasplaats", "Keuken", "Toilet"];

/** The room a leak plays in: a bathroom if the storey has one, else another wet room, else any room. */
export function lekKamer(kamers: Kamer[]): Kamer | null {
  for (const naam of NATTE_KAMERS) {
    const k = kamers.find((x) => x.naam === naam);
    if (k) return k;
  }
  return kamers.find((x) => x.soort !== "circulatie") ?? null;
}

/** Half the width of the broken-out patch, and how far into the room it must stay clear. */
export const GAT_HALF = 0.34;
const VRIJ_DIEP = 0.75;

const overlap = (a: Vak, b: Vak) => a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;

/** The spot along wall `m` with nothing standing in front of it, nearest the middle; null if none. */
export function vrijePlek(m: Muur, meubels: { vak: Vak }[]): number | null {
  const vak = (u: number): Vak => {
    const a = m.p(u - GAT_HALF, m.n0), b = m.p(u + GAT_HALF, m.n0 + VRIJ_DIEP);
    return { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]) };
  };
  let beste: number | null = null;
  for (let u = GAT_HALF + 0.1; u <= m.L - GAT_HALF - 0.1 + 1e-6; u += 0.05) {
    if (meubels.some((x) => overlap(vak(u), x.vak))) continue;
    if (beste === null || Math.abs(u - m.L / 2) < Math.abs(beste - m.L / 2)) beste = u;
  }
  return beste;
}

export function lekPlek(kamer: Kamer, hoek: Hoekzicht, meubels: { vak: Vak }[], w: number, l: number): LekPlek {
  const zWand: Wand = hoek.kant === "voor" ? "achter" : "voor";
  const xWand: Wand = hoek.zij === "rechts" ? "links" : "rechts";
  // Never the wall with the fittings (bath, sink unit); then the longer far wall first.
  const muren = [zWand, xWand]
    .filter((wand) => wand !== kamer.inrichting)
    .map((wand) => muurVan(kamer, wand, w, l))
    .sort((a, b) => b.L - a.L);
  if (!muren.length) muren.push(muurVan(kamer, zWand, w, l));
  for (const m of muren) {
    const u = vrijePlek(m, meubels);
    if (u !== null) return { kamer, muur: m, u };
  }
  return { kamer, muur: muren[0], u: muren[0].L / 2 };
}

const ss = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/** The moment the pipe bursts, in seconds after the house stands open. */
export const BARST = 0.7;

/** The timeline of the leak in seconds: how hard it sprays, how far the water has got. */
export function lekTijdlijn(t: number, hersteld: boolean) {
  // The pipe bursts, sprays hard for a few seconds and settles into a steady flow.
  // A repaired leak stops; the damage stays.
  const straal = ss(BARST, BARST + 0.25, t) * (1 - ss(5, 7, t) * (hersteld ? 1 : 0.55));
  /** How far the water running down the wall has reached (0 = at the hole, 1 = the floor). */
  const loop = ss(BARST + 0.1, BARST + 1.3, t);
  const plas = ss(BARST + 0.6, 8, t);
  const muur = ss(BARST + 0.4, 10, t);
  return { straal, loop, plas, muur };
}

/** When the page opens the house during the flood (seconds after the cause is picked). */
export const OVERSTROMING_OPEN = 3.2;

/** Lightning strikes: start time and strength. The overlay in CSS uses the same moments. */
export const BLIKSEM: [number, number][] = [[0.7, 1], [0.9, 0.6], [2.4, 0.8], [5.5, 0.5]];

/** When the flood is over: the water has gone, the stains stay, the picture stops redrawing. */
export const OVERSTROMING_EIND = 16;

/*
  Water levels are given in two units. `…Peil` is a level on the shader's ground relief
  (a value per pixel, low in the street and in dips, high near the edges): as it rises,
  puddles form in the low spots, grow and merge, so the water never appears as a sheet.
  `…Hoogte` is how high the water surface stands in metres.
*/
// Outside the water rolls in from the street (`buitenReik`, its front) and stands high behind
// that front at once; it drains by level, so the dips hold it longest.
const buitenPeilOp = (t: number) => -0.4 + ss(0.3, 1.6, t) * 1.6 - ss(9, 13.5, t) * 1.65;
const binnenPeilOp = (t: number) => -0.25 + ss(OVERSTROMING_OPEN + 0.2, 7, t) * 1.3 - ss(9.5, 14, t) * 1.4;
const buitenHoogteOp = (t: number) => 0.06 + ss(1.8, 5.5, t) * 0.5 * (1 - ss(9, 13, t));
const binnenHoogteOp = (t: number) => 0.01 + ss(OVERSTROMING_OPEN + 0.6, 7.5, t) * 0.35 * (1 - ss(9.5, 13.5, t));
/** The level is highest here; the highest level so far is the level at min(t, this). */
const TOP = 9;

/**
 * The flood, in seconds after the cause is picked. Rain comes down hard at once and wets the
 * ground; the water rolls in over the street towards the house and rises against the facade. Once the house is open the water comes in at the front door and rises over the
 * ground floor. The rain stops, the sky clears, the water drains away and leaves wet floors,
 * a muddy edge where it stood and a tide line on the walls.
 */
export function overstromingTijdlijn(t: number) {
  // The rain stops completely: no streaks left hanging in the air once the picture stands still.
  const regen = ss(0, 0.5, t) * (1 - ss(7, 11.5, t));
  const donker = ss(0, 0.5, t) * (1 - ss(7, 11, t));
  let flits = 0;
  for (const [t0, k] of BLIKSEM) flits = Math.max(flits, k * Math.max(0, 1 - Math.abs(t - t0 - 0.05) / 0.12));
  const tm = Math.min(t, TOP);
  return {
    regen, donker, flits,
    /** How wet the ground outside is from the rain alone (0..1); it dries a little afterwards. */
    nat: ss(0.2, 1.6, t),
    /** Outside dries up at the end (the street, the gardens); the damage inside stays. */
    buitenDroog: ss(12, 15.5, t),
    /** How far the water front has come from the street towards the house (0..1). */
    buitenReik: ss(0.6, 6, t),
    buitenPeil: buitenPeilOp(t), buitenMax: buitenPeilOp(tm), buitenHoogte: buitenHoogteOp(t),
    binnenPeil: binnenPeilOp(t), binnenMax: binnenPeilOp(tm), binnenHoogte: binnenHoogteOp(t),
    /** How high the walls inside are soaked (m): the highest water plus a bit that creeps up. */
    muurNat: binnenHoogteOp(tm) + ss(OVERSTROMING_OPEN + 1.2, 13, t) * 0.24,
    /** The highest the water stood inside (m): where the tide line on the walls is. */
    binnenWater: binnenHoogteOp(tm),
  };
}

/* ───────────────────────── bluswater ───────────────────────── */

/** Where the fire starts: a ground-floor room with a window the camera sees, and a spot in it. */
export interface BrandPlek {
  kamer: Kamer;
  /** The window the flames come out of (front or right facade), null if the room has none in view. */
  raam: Raam | null;
  /** Every window of that room on the same facade (the flames come out of all of them), at most two. */
  ramen: Raam[];
  /** Where on the floor it burned hardest (x, z), between the middle of the room and its window. */
  bron: [number, number];
}

/** Rooms a fire believably starts in, in the order we show it: the living room, at the front. */
const BRAND_KAMERS = ["Leefruimte", "Keuken", "Bureau", "Berging", "Wasplaats"];

/** The window's centre on the ground plan (x, z), on the outer face of its facade. */
export function raamMidden(r: Raam, w: number, l: number, buiten = 0): [number, number] {
  const m = (r.van + r.tot) / 2;
  if (r.gevel === "voor") return [m, l + buiten];
  if (r.gevel === "achter") return [m, -buiten];
  if (r.gevel === "zij") return [w + buiten, m];
  return [-buiten, m];
}

/**
 * The fire plays on the ground floor, behind the front windows, so the flames are seen coming
 * out before the house opens: the living room first. A front window beats one in the right
 * facade; a room without a window in view only when no room has one.
 */
export function brandPlek(kamers: Kamer[], ramen: Raam[], w: number, l: number): BrandPlek | null {
  const beneden = kamers.filter((k) => k.verdieping === 0 && k.soort !== "circulatie");
  if (!beneden.length) return null;
  const opp = (r: Raam) => (r.tot - r.van) * (r.boven - r.onder);
  const zichtbaar = (k: Kamer) => ramen
    .filter((r) => r.verdieping === 0 && r.kamer === k.id && (r.gevel === "voor" || r.gevel === "zij"))
    .sort((a, b) => (a.gevel === "voor" ? 0 : 1) - (b.gevel === "voor" ? 0 : 1) || opp(b) - opp(a));
  const inZicht = (k: Kamer) => zichtbaar(k)[0] ?? null;
  const rang = (k: Kamer) => { const i = BRAND_KAMERS.indexOf(k.naam); return i < 0 ? BRAND_KAMERS.length : i; };
  const voorop = (k: Kamer) => (inZicht(k)?.gevel === "voor" ? 0 : 1);
  const metRaam = beneden.filter((k) => inZicht(k)).sort((a, b) => voorop(a) - voorop(b) || rang(a) - rang(b));
  const kamer = metRaam[0] ?? [...beneden].sort((a, b) => rang(a) - rang(b))[0];
  const raam = inZicht(kamer);
  const mx = kamer.x + kamer.w / 2, mz = kamer.z + kamer.l / 2;
  const [rx, rz] = raam ? raamMidden(raam, w, l) : [mx, mz];
  const alle = raam ? zichtbaar(kamer).filter((r) => r.gevel === raam.gevel).slice(0, 2) : [];
  return { kamer, raam, ramen: alle, bron: [mx + (rx - mx) * 0.45, mz + (rz - mz) * 0.45] };
}

/**
 * The near lane of the street in front of the house (z of its middle), from the street
 * profile in scripts/simulator-3d/straat.py (front garden, pavement, kerb, parking, cycle
 * lane, then the road): the fire engine drives there, over the rendered asphalt.
 */
export function rijstrookZ(woning: Woning, l: number): number {
  const T = 0.24;
  const app = woning === "appartement";
  const tuin = app ? 1.6 : woning === "rijwoning" ? 5.6 : 4.2;
  const voetpad = app ? 2.2 : 1.6, park = app ? 2.1 : 0;
  const weg0 = l + T + tuin + voetpad + 0.15 + park + 1.3;
  return weg0 + 1.55;
}

/** When the page opens the house after the fire (seconds after the cause is picked). */
export const BLUS_OPEN = 9.2;
/** When it is all over: the fire out, the engine gone, the damage stays. */
export const BLUS_EIND = 16;

const ease = (k: number) => k * k * (3 - 2 * k);

/**
 * The fire, in seconds after the cause is picked. A fire glows behind the window and breaks it;
 * flames lick out and black smoke climbs the facade. The fire engine comes down the street with
 * its blue lights, stops in front of the house and puts the fire out with its roof monitor: the
 * flames shrink, the smoke turns to white steam. The house opens on the ground floor: soot, a
 * charred floor and the extinguishing water everywhere. The engine drives off.
 */
export function blusTijdlijn(t: number) {
  const straal = ss(4.4, 4.8, t) * (1 - ss(8.7, 9.3, t));
  const uit = ss(5.0, 8.6, t);
  const vuur = ss(0, 0.9, t) * (1 - uit);
  // Arrives from far up the street, brakes to a stop; drives on after the fire is out.
  const aankomst = ease(Math.min(1, Math.max(0, (t - 1.2) / 2.5)));
  const vertrek = Math.pow(Math.min(1, Math.max(0, (t - 12.4) / 2.4)), 2);
  return {
    vuur,
    /** Flames out of the window: once the glass breaks. */
    uitslaan: ss(0.7, 1.4, t) * (1 - ss(5.0, 8.0, t)),
    rook: ss(0.2, 1.6, t) * (1 - ss(7.5, 11.5, t)),
    /** How much of the smoke is steam (white) instead of soot (black). */
    stoom: ss(5.0, 6.4, t),
    straal,
    /** The engine along the street: -1 far up the street, 0 at the house, +1 gone down it. */
    wagen: aankomst - 1 + vertrek,
    rijdt: t < 3.7 || t > 12.4,
    zwaai: t > 1.2 && t < 14.6 ? 1 : 0,
    /** How sooted the facade above the window is (grows while it burns). */
    gevelRoet: ss(1, 7, t),
    /** The embers in the charred floor, dying out after the house opens. */
    gloed: 1 - ss(BLUS_OPEN, BLUS_OPEN + 4, t),
    /** Extinguishing water on the floor inside: everywhere at first, then a little drains away. */
    water: 1 - ss(BLUS_OPEN + 2, BLUS_EIND, t) * 0.35,
    /** Steam still rising inside, right after it opens. */
    damp: ss(BLUS_OPEN - 0.5, BLUS_OPEN + 0.5, t) * (1 - ss(BLUS_OPEN + 1, BLUS_OPEN + 5, t)),
    donker: ss(0.5, 2.5, t) * (1 - ss(7, 11, t)),
  };
}
