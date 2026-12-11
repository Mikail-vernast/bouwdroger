import type { Dak, Kamer, Opening, Raam, Vak, Wand, Woning } from "@/huis3d/woning";
import type { Meubel } from "@/huis3d/types";
import { FH, T, dakVoet, nokHoogte } from "@/huis3d/maten";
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

/** When the leak's puddle has spread out: from then on "no standing water" takes it away. */
export const LEK_DROOG = 8;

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
// Inside the water only partly drains by itself: it stays standing about 10 cm deep, unless the
// visitor says there is no water any more (`weg` 1), then it drains away completely.
const afvoerBinnen = (weg: number) => 0.3 + 0.7 * weg;
const binnenPeilOp = (t: number, weg: number) => -0.25 + ss(OVERSTROMING_OPEN + 0.2, 7, t) * 1.3 - ss(9.5, 14, t) * 1.4 * afvoerBinnen(weg);
const buitenHoogteOp = (t: number) => 0.06 + ss(1.8, 5.5, t) * 0.5 * (1 - ss(9, 13, t));
const binnenHoogteOp = (t: number, weg: number) => 0.01 + ss(OVERSTROMING_OPEN + 0.6, 7.5, t) * 0.35 * (1 - ss(9.5, 13.5, t) * afvoerBinnen(weg));
/** The level is highest here; the highest level so far is the level at min(t, this). */
const TOP = 9;

/**
 * The flood, in seconds after the cause is picked. Rain comes down hard at once and wets the
 * ground; the water rolls in over the street towards the house and rises against the facade. Once the house is open the water comes in at the front door and rises over the
 * ground floor. The rain stops, the sky clears, the water outside drains away; inside it sinks
 * to about 10 cm and stays, unless it has been taken away (`weg` 0..1, "no standing water"):
 * then it drains completely and leaves wet floors, a muddy edge and a tide line on the walls.
 */
export function overstromingTijdlijn(t: number, weg = 0) {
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
    binnenPeil: binnenPeilOp(t, weg), binnenMax: binnenPeilOp(tm, 0), binnenHoogte: binnenHoogteOp(t, weg),
    /** How high the walls inside are soaked (m): the highest water plus a bit that creeps up. */
    muurNat: binnenHoogteOp(tm, 0) + ss(OVERSTROMING_OPEN + 1.2, 13, t) * 0.24,
    /** The highest the water stood inside (m): where the tide line on the walls is. */
    binnenWater: binnenHoogteOp(tm, 0),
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
const BRAND_KAMERS = ["Leefruimte", "Keuken", "Slaapkamer", "Bureau", "Zolder", "Berging", "Wasplaats"];

/** The window's centre on the ground plan (x, z), on the outer face of its facade. */
export function raamMidden(r: Raam, w: number, l: number, buiten = 0): [number, number] {
  const m = (r.van + r.tot) / 2;
  if (r.gevel === "voor") return [m, l + buiten];
  if (r.gevel === "achter") return [m, -buiten];
  if (r.gevel === "zij") return [w + buiten, m];
  return [-buiten, m];
}

/**
 * The fire plays on storey `verdieping` (the ground floor unless the visitor ticked another),
 * behind the front windows, so the flames are seen coming out before the house opens: the living
 * room first. A front window beats one in the right facade; a room without a window in view only
 * when no room has one.
 */
export function brandPlek(kamers: Kamer[], ramen: Raam[], w: number, l: number, verdieping = 0): BrandPlek | null {
  const beneden = kamers.filter((k) => k.verdieping === verdieping && k.soort !== "circulatie");
  if (!beneden.length) return null;
  const opp = (r: Raam) => (r.tot - r.van) * (r.boven - r.onder);
  const zichtbaar = (k: Kamer) => ramen
    .filter((r) => r.verdieping === verdieping && r.kamer === k.id && (r.gevel === "voor" || r.gevel === "zij"))
    .sort((a, b) => (a.gevel === "voor" ? 0 : 1) - (b.gevel === "voor" ? 0 : 1) || opp(b) - opp(a));
  const inZicht = (k: Kamer) => zichtbaar(k)[0] ?? null;
  const rang = (k: Kamer) => { const i = BRAND_KAMERS.indexOf(k.naam); return i < 0 ? BRAND_KAMERS.length : i; };
  const voorop = (k: Kamer) => (inZicht(k)?.gevel === "voor" ? 0 : 1);
  // How far a room lies from the front facade (the street, where the fire brigade comes). On an
  // attic the front is roof, without windows: then the room nearest the street burns, not the
  // storage room at the back with a window in the side gable (Brent 11-12-2026).
  const achteraf = (k: Kamer) => Math.max(0, l - (k.z + k.l));
  const metRaam = beneden.filter((k) => inZicht(k)).sort((a, b) => voorop(a) - voorop(b) || (voorop(a) ? achteraf(a) - achteraf(b) : 0) || rang(a) - rang(b));
  const kamer = metRaam[0] ?? [...beneden].sort((a, b) => rang(a) - rang(b))[0];
  const raam = inZicht(kamer);
  const mx = kamer.x + kamer.w / 2;
  // Without a window in the front: in the part of the room towards the street, not halfway a deep
  // room (an open attic runs front to back, and the fire then sat at the back; it is fixed there
  // for the rest of the form, brandPlekBij).
  const mz = raam?.gevel === "voor" ? kamer.z + kamer.l / 2 : kamer.z + kamer.l - Math.min(1.6, kamer.l / 2);
  const [rx, rz] = raam ? raamMidden(raam, w, l) : [mx, mz];
  const alle = raam ? zichtbaar(kamer).filter((r) => r.gevel === raam.gevel).slice(0, 2) : [];
  const naar = raam?.gevel === "voor" ? 0.45 : 0.3;
  return { kamer, raam, ramen: alle, bron: [mx + (rx - mx) * naar, mz + (raam?.gevel === "voor" ? (rz - mz) * naar : 0)] };
}

/**
 * The seat of the fire clear of the stair opening (Brent 01-12-2026): with no window in view it
 * sat in the middle of the room, and on an attic that is the stairwell — the charred patch hung
 * over the hole. Moved to the nearest free floor at least `marge` from every opening.
 */
export function bronVrijVanTrap(bron: [number, number], kamer: Kamer, gaten: Vak[], marge = 0.9): [number, number] {
  const vrij = (x: number, z: number) => !gaten.some((g) => x > g.x0 - marge && x < g.x1 + marge && z > g.z0 - marge && z < g.z1 + marge);
  if (vrij(bron[0], bron[1])) return bron;
  let beste = bron, bd = Infinity;
  for (let x = kamer.x + 0.8; x <= kamer.x + kamer.w - 0.8; x += 0.2) {
    for (let z = kamer.z + 0.8; z <= kamer.z + kamer.l - 0.8; z += 0.2) {
      const d = Math.hypot(x - bron[0], z - bron[1]);
      if (d < bd && vrij(x, z)) { bd = d; beste = [x, z]; }
    }
  }
  return beste;
}

/**
 * The near lane of the street in front of the house (z of its middle), from the street
 * profile in scripts/simulator-3d/straat.py (front garden, pavement, kerb, parking, cycle
 * lane, then the road): the fire engine drives there, over the rendered asphalt.
 */
export function rijstrookZ(woning: Woning, l: number): number {
  const app = woning === "appartement";
  const tuin = app ? 1.6 : woning === "rijwoning" ? 5.6 : 4.2;
  const voetpad = app ? 2.2 : 1.6, park = app ? 2.1 : 0;
  const weg0 = l + T + tuin + voetpad + 0.15 + park + 1.3;
  return weg0 + 1.55;
}

/** When the page opens the house after the fire (seconds after the cause is picked). */
export const BLUS_OPEN = 6.4;
/** When it is all over: the fire out, the engine gone, the damage stays. */
export const BLUS_EIND = 11;
/** When the fire is out and the water lies on the floor: from then on "no standing water" takes it away. */
export const BLUS_DROOG = BLUS_OPEN + 3;

const ease = (k: number) => k * k * (3 - 2 * k);

/**
 * The fire, in seconds after the cause is picked. A fire glows behind the window and breaks it;
 * flames lick out and black smoke climbs the facade. The fire engine comes down the street with
 * its blue lights, stops in front of the house and puts the fire out with its roof monitor: the
 * flames shrink, the smoke turns to white steam. The house opens on the ground floor: soot, a
 * charred floor and the extinguishing water everywhere. The engine drives off.
 */
export function blusTijdlijn(t: number) {
  // Faster since 01-12-2026 (Brent: the engine took too long): it is on its way almost at once
  // and stands at the house after 2.3 s instead of 3.7; the rest follows, the house opens at 6.4 s.
  const straal = ss(2.6, 2.9, t) * (1 - ss(5.9, 6.4, t));
  const uit = ss(3.0, 5.8, t);
  const vuur = ss(0, 0.9, t) * (1 - uit);
  // Arrives from far up the street, brakes to a stop; drives on after the fire is out.
  const aankomst = ease(Math.min(1, Math.max(0, (t - 0.4) / 1.9)));
  const vertrek = Math.pow(Math.min(1, Math.max(0, (t - 8.4) / 2.0)), 2);
  return {
    vuur,
    /** Flames out of the window: once the glass breaks. */
    uitslaan: ss(0.7, 1.4, t) * (1 - ss(3.0, 5.4, t)),
    rook: ss(0.2, 1.2, t) * (1 - ss(5.0, 8.0, t)),
    /** How much of the smoke is steam (white) instead of soot (black). */
    stoom: ss(3.0, 4.2, t),
    straal,
    /** The engine along the street: -1 far up the street, 0 at the house, +1 gone down it. */
    wagen: aankomst - 1 + vertrek,
    rijdt: t < 2.3 || t > 8.4,
    zwaai: t > 0.4 && t < 10.4 ? 1 : 0,
    /** How sooted the facade above the window is (grows while it burns). */
    gevelRoet: ss(0.8, 4.8, t),
    /** The embers in the charred floor, dying out after the house opens. */
    gloed: 1 - ss(BLUS_OPEN, BLUS_OPEN + 4, t),
    /** Extinguishing water on the floor inside: everywhere at first, then a little drains away. */
    water: 1 - ss(BLUS_OPEN + 2, BLUS_EIND, t) * 0.35,
    /** Steam still rising inside, right after it opens. */
    damp: ss(BLUS_OPEN - 0.5, BLUS_OPEN + 0.5, t) * (1 - ss(BLUS_OPEN + 1, BLUS_OPEN + 5, t)),
    donker: ss(0.4, 1.8, t) * (1 - ss(5, 8, t)),
  };
}

/* ───────────── "dak of regen": a storm blows tiles off the roof ───────────── */

/** The roof overhang at the eaves (OV in IsoHouse3D): the roof's lower edge lies this far beyond the facade. */
const OV = 0.35;

/**
 * The front roof plane, the one the camera sees: its lower edge (the eave, at `zE`, height
 * `yE`), its pitch and its length up the slope. A point on it is (x, s): x across the house,
 * s up the slope from the eave. A flat roof is a plane with pitch 0 (its gravel bed).
 * `cel` is one roof element: a tile of the shared texture (8 across and 6 up per 2,16 m,
 * starting at x = 0 and s = 0, so a missing tile lines up with the joints), a zinc sheet, or a
 * patch of roofing felt.
 */
export interface DakVlak {
  dak: Dak;
  zE: number; yE: number;
  hoek: number; lengte: number;
  x0: number; x1: number;
  cel: [number, number];
}

export function dakVlak(dak: Dak, w: number, l: number, lagen: number, buren: number): DakVlak {
  const y = dakVoet(lagen, dak);
  const nok = nokHoogte(dak, l);
  const x0 = buren >= 1 ? -T : -T - OV, x1 = buren === 2 ? w + T : w + T + OV;
  if (dak === "plat") return { dak, zE: l + T - 0.2, yE: y + 0.36, hoek: 0, lengte: l + 2 * T - 0.4, x0: -T + 0.2, x1: w + T - 0.2, cel: [0.6, 0.6] };
  // Lean-to: low at the street, high at the garden.
  const [zE, yE, zT, yT] = dak === "lessenaar"
    ? [l + T + OV, y + 0.4, -T - OV, y + nok + 0.05]
    : [l + T + OV, y - 0.05, l / 2, y + nok];
  return { dak, zE, yE, hoek: Math.atan2(yT - yE, zE - zT), lengte: Math.hypot(yT - yE, zE - zT), x0, x1, cel: dak === "lessenaar" ? [0.5, 0.9] : [0.27, 0.36] };
}

/** A point on the roof plane, `h` above its surface. */
export function opDak(v: DakVlak, x: number, s: number, h = 0): [number, number, number] {
  const sin = Math.sin(v.hoek), cos = Math.cos(v.hoek);
  return [x, v.yE + s * sin + h * cos, v.zE - s * cos + h * sin];
}

export interface DakGat {
  /** The room under the hole, on the top storey. */
  kamer: Kamer | null;
  /** Centre of the hole on the roof plane. */
  x: number; s: number;
  /** The roof elements that blow away (column, row, the second they go), first to last. */
  weg: { i: number; j: number; t: number }[];
  /** Elements beside the hole that only lift (and stay lifted at `hoek` radians). */
  los: { i: number; j: number; hoek: number }[];
  /** Right under the hole (x, z): where the water comes down into the room. */
  binnen: [number, number];
  /**
   * Where the house splits open (x): just past the hole on the camera's side. The roof with the
   * hole stays standing beyond it; on this side the roof lifts away and the room shows.
   */
  splijt: number;
}

/** A deterministic random stream: the hole is the same on every visit. */
function zaadReeks(zaad: number) {
  let s = zaad;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** The second the first tile lifts off; the others follow within half a second. */
export const PAN_LOS = 1.1;

/**
 * Where the storm breaks the roof. The hole lies straight above a spot of the top storey's
 * floor the camera can see, in a front room, a bedroom by preference, the one nearest the side
 * the house splits open on, clear of the roof windows. Within that room it sits at the far edge
 * of the floor you can see: the house splits just past it, so most of the roof stays standing
 * and most of the room lies open. The hole is a ragged cluster of whole tiles, lower rows first (the wind
 * gets under a tile at its lower edge).
 */
export function dakGat(v: DakVlak, kamers: Kamer[], w: number, l: number, lagen: number, hoek: Hoekzicht): DakGat {
  const boven = kamers.filter((k) => k.verdieping === lagen - 1);
  const rang = (k: Kamer) => (k.soort === "circulatie" ? 4 : 0) + (k.z + k.l > l - 0.3 ? 0 : 2) + (/Slaapkamer|Zolder/.test(k.naam) ? 0 : 1);
  const open = (k: Kamer) => (hoek.zij === "rechts" ? k.x + k.w : -k.x);
  const kamer = [...boven].sort((a, b) => rang(a) - rang(b) || open(b) - open(a))[0] ?? null;
  const cos = Math.max(Math.cos(v.hoek), 0.3);
  const klem = (x: number, a: number, b: number) => Math.min(Math.max(x, a), Math.max(a, b));
  // The far edge (from the open side) of the floor the camera sees in that room, in its depth's middle.
  const zicht = kamer ? zichtbareVloer(kamer, hoek) : { x0: w / 2, x1: w / 2, z0: l / 2, z1: l / 2 };
  const zx0 = Math.min(zicht.x0, zicht.x1), zx1 = Math.max(zicht.x0, zicht.x1);
  const rand = Math.min(0.35, (zx1 - zx0) / 2);
  let x = hoek.zij === "rechts" ? zx0 + rand : zx1 - rand;
  const z0 = (Math.min(zicht.z0, zicht.z1) + Math.max(zicht.z0, zicht.z1)) / 2;
  let s = klem((v.zE - z0) / cos, 0.8, v.lengte - 1.0);
  // An open attic is one room the whole width, straight under the roof: at its far edge the hole
  // sat against the gable, only a strip of roof stayed standing and the attic read as a flat roof
  // terrace (Brent, 01-12-2026). There: 45 % across, so half the roof stands with its cut open,
  // and halfway up the slope, so the water lands well behind the low front wall, in view.
  const zolder = kamer?.naam === "Zolder";
  if (zolder && kamer) {
    x = hoek.zij === "rechts" ? kamer.x + kamer.w * 0.45 : kamer.x + kamer.w * 0.55;
    s = klem(v.lengte * 0.55, 0.8, v.lengte - 1.0);
  }
  // Clear of the two roof windows (a gable roof longer than 3,2 m has them, at a quarter and
  // three quarters of the width, from 38 % up the slope for 1,1 m).
  if (v.dak === "zadeldak" && v.lengte > 3.2) {
    const r0 = v.lengte * 0.38 - 0.85, r1 = v.lengte * 0.38 + 1.1 + 0.85;
    for (const xv of [w * 0.25, w * 0.75]) {
      if (Math.abs(x - xv) < 1.25 && s > r0 && s < r1) {
        const naar = kamer ? (x < xv ? xv - 1.3 : xv + 1.3) : x;
        x = kamer ? klem(naar, kamer.x + 0.45, kamer.x + kamer.w - 0.45) : naar;
      }
    }
  }
  x = klem(x, v.x0 + 0.9, v.x1 - 0.9);
  if (kamer) s = klem(s, (v.zE - (kamer.z + kamer.l - 0.45)) / cos, (v.zE - (kamer.z + 0.45)) / cos);

  const [b, h] = v.cel;
  const r = zaadReeks(11);
  const i0 = Math.floor(x / b), j0 = Math.floor(s / h);
  const kandidaat: { i: number; j: number; d: number }[] = [];
  for (let j = j0 - 4; j <= j0 + 4; j++) {
    for (let i = i0 - 4; i <= i0 + 4; i++) {
      if (j < 0 || (i + 0.5) * b < v.x0 + 0.15 || (i + 0.5) * b > v.x1 - 0.15) continue;
      const d = Math.hypot(((i + 0.5) * b - x) / 0.68, ((j + 0.5) * h - s) / 0.8) + (r() - 0.5) * 0.45;
      kandidaat.push({ i, j, d: i === i0 && j === j0 ? 0 : d });
    }
  }
  // At most 24: the roof shader keeps one slot per missing tile.
  const gaan = kandidaat.filter((c) => c.d < 1).sort((a, c) => a.j - c.j || a.d - c.d).slice(0, 24);
  const weg = gaan.map((c, n) => ({ i: c.i, j: c.j, t: PAN_LOS + n * (0.55 / Math.max(1, gaan.length)) + r() * 0.05 }));
  const isWeg = (i: number, j: number) => weg.some((c) => c.i === i && c.j === j);
  const los = kandidaat
    .filter((c) => !isWeg(c.i, c.j) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([di, dj]) => isWeg(c.i + di, c.j + dj)))
    .sort((a, c) => a.d - c.d)
    .slice(0, 3)
    .map((c) => ({ i: c.i, j: c.j, hoek: 0.14 + r() * 0.16 }));
  const splijt = x + (hoek.zij === "rechts" ? SPLIJT_AF : -SPLIJT_AF);
  return { kamer, x, s, weg, los, binnen: [x, v.zE - s * cos], splijt };
}

/** When the page opens the top storey (seconds after the cause is picked). */
export const DAK_OPEN = 2.6;
/** When the water pours from under the roof into the room. */
export const DAK_STRAAL = DAK_OPEN + 0.9;
/** How far past the middle of the hole the house splits: through its edge, the tear stays whole. */
export const SPLIJT_AF = 0.35;
/** When it is all over: the rain stopped, the drips too; the damage stays. */
export const DAK_EIND = 13;
const DAK_BLIKSEM: [number, number][] = [[0.55, 0.7], [0.95, 1]];

/**
 * "Dak of regen", in seconds after the cause is picked. It pours, lightning, a gust: tiles
 * tear off and tumble into the garden. The house splits open just beside the hole: the roof with
 * the hole stays standing, the rest lifts away, and the room under it shows. Drops come through,
 * then the water pours into the room. The rain stops; the damage stays.
 */
export function dakTijdlijn(t: number) {
  let flits = 0;
  for (const [t0, k] of DAK_BLIKSEM) flits = Math.max(flits, k * Math.max(0, 1 - Math.abs(t - t0 - 0.05) / 0.12));
  const regen = ss(0.1, 0.9, t) * (1 - ss(9, 11, t));
  return {
    regen,
    donker: ss(0, 1, t) * (1 - ss(9.5, 12, t)),
    flits,
    /** The gust: it slants the rain and rattles the tiles. */
    wind: ss(0.8, 1.1, t) * (1 - ss(2.2, 3.5, t)),
    rammel: ss(0.7, 0.95, t),
    /** Rain pouring into the hole. */
    inloop: ss(PAN_LOS + 0.1, PAN_LOS + 0.6, t) * regen,
    /** The roof gets wet: darker, with water running down it. */
    dakNat: ss(0.2, 1.5, t) * (1 - ss(10, 12, t) * 0.5),
    /** Drops from under the roof before the stream, and after the rain. */
    drup: ss(DAK_OPEN + 0.3, DAK_OPEN + 0.6, t) * (1 - ss(11, 12.6, t)),
    /** The stream into the room: a gush, then steady, thinning to nothing as the rain stops. */
    straal: ss(DAK_STRAAL - 0.05, DAK_STRAAL + 0.25, t) * (1 + 0.35 * (1 - ss(DAK_STRAAL + 0.3, DAK_STRAAL + 1.2, t))) * (1 - ss(9.2, 11.2, t)),
    /** How far the front of that stream has fallen (0..1 of the room's height). */
    val: ss(DAK_STRAAL, DAK_STRAAL + 0.5, t),
    /** The bed soaking up where the stream lands on it. */
    bed: ss(DAK_STRAAL, DAK_STRAAL + 3, t),
    /** Water running off the bed's edge to the floor: once the duvet is soaked, until the drips stop. */
    afloop: ss(DAK_STRAAL + 0.9, DAK_STRAAL + 1.6, t) * (1 - ss(11, 12.6, t)),
    plas: ss(DAK_STRAAL + 0.1, DAK_STRAAL + 5.5, t),
    /** The wet patch spreading down the walls. */
    muur: ss(DAK_OPEN + 1, DAK_STRAAL + 6, t),
  };
}

/**
 * The spot nearest `p` inside `gebied` where no furniture stands, so the water from the ceiling
 * lands on the floor and not through a bed or a wardrobe. Null when furniture covers all of it.
 */
export function vrijPunt(p: [number, number], gebied: Vak, meubels: { vak: Vak }[]): [number, number] | null {
  const klem = (v: number, a: number, b: number) => Math.min(Math.max(v, a), Math.max(a, b));
  const binnen = (x: number, z: number): [number, number] => [klem(x, gebied.x0, gebied.x1), klem(z, gebied.z0, gebied.z1)];
  const vrij = ([x, z]: [number, number]) =>
    !meubels.some(({ vak }) => x > vak.x0 - 0.18 && x < vak.x1 + 0.18 && z > vak.z0 - 0.18 && z < vak.z1 + 0.18);
  for (let r = 0; r <= 2.6; r += 0.2) {
    for (let a = 0; a < (r === 0 ? 1 : 16); a++) {
      const q = binnen(p[0] + r * Math.cos((a / 16) * Math.PI * 2), p[1] + r * Math.sin((a / 16) * Math.PI * 2));
      if (vrij(q)) return q;
    }
  }
  return null;
}

/**
 * Where water from the ceiling lands in room `k`: off the furniture on the floor the camera sees;
 * failing that, off the furniture anywhere in the room; failing that, right under the leak.
 */
export function landing(p: [number, number], k: Kamer, hoek: Hoekzicht, meubels: { vak: Vak }[]): [number, number] {
  const kamerVloer = { x0: k.x + 0.4, x1: k.x + k.w - 0.4, z0: k.z + 0.4, z1: k.z + k.l - 0.4 };
  return vrijPunt(p, zichtbareVloer(k, hoek), meubels) ?? vrijPunt(p, kamerVloer, meubels) ?? p;
}

/**
 * Where a roof leak's water ends up on the floor (DakEffect), from the point right under the hole:
 * on a bed there, the puddle in front of its edge; otherwise the nearest free floor, as long as
 * that is close (else straight down). The wet floor (NatSchade) spreads from this same spot, or
 * the stain lay beside the stream (Brent 11-12-2026).
 */
export function dakPlas(inval: [number, number], k: Kamer | null, meubels: Meubel[], hoek: Hoekzicht): { val: [number, number]; plas: [number, number]; bed: BedNat | null } {
  const bed = k ? bedOnderGat(inval, meubels, hoek) : null;
  if (bed && k) {
    const p = landing(bed.vloer, k, hoek, meubels);
    return { val: bed.op, plas: Math.hypot(p[0] - bed.vloer[0], p[1] - bed.vloer[1]) < 0.6 ? p : bed.vloer, bed };
  }
  const p = k ? landing(inval, k, hoek, meubels) : inval;
  const vrij: [number, number] = Math.hypot(p[0] - inval[0], p[1] - inval[1]) < 0.85 ? p : inval;
  return { val: vrij, plas: vrij, bed: null };
}

/**
 * The floor of room `k` the camera can see from corner `hoek`. The two walls nearest the camera
 * are cut at HC = 1,1 m, and from the iso camera (1, 1, 1) a height counts twice as much on
 * screen as a depth: such a wall hides the floor up to 2 × 1,1 m behind it. A room too small
 * for that gets the spot furthest from those walls.
 */
export function zichtbareVloer(k: Kamer, hoek: Hoekzicht): Vak {
  const ver = 0.45, dicht = 2 * 1.1 + 0.25;
  return {
    x0: k.x + (hoek.zij === "links" ? dicht : ver), x1: k.x + k.w - (hoek.zij === "rechts" ? dicht : ver),
    z0: k.z + (hoek.kant === "achter" ? dicht : ver), z1: k.z + k.l - (hoek.kant === "voor" ? dicht : ver),
  };
}

/** How high the top of the duvet lies on the kit's beds (the headboard is higher). */
export const BED_TOP = 0.56;
/** Where the pillows end, from the headboard: the duvet starts there. */
const BED_KUSSENS = 0.62;

/**
 * A bed seen as its own frame: the back middle (against the headboard wall) and its two axes in
 * the world, the width across (`b`) and the length from the headboard to the foot (`d`).
 */
export interface BedAs { o: [number, number]; ax: [number, number]; az: [number, number]; b: number; d: number }

/** The frame of a placed bed (the kit's beds stand with their back against a wall, front +Z). */
export function bedAs(m: Meubel): BedAs {
  const r = m.rot ?? 0, c = Math.cos(r), s = Math.sin(r);
  const wx = m.vak.x1 - m.vak.x0, wz = m.vak.z1 - m.vak.z0;
  // Beds turn in quarter turns: the length runs along the vak's side that the local z points along.
  const d = Math.abs(s) > 0.5 ? wx : wz, b = Math.abs(s) > 0.5 ? wz : wx;
  const cx = (m.vak.x0 + m.vak.x1) / 2, cz = (m.vak.z0 + m.vak.z1) / 2;
  return { o: [cx - (d / 2) * s, cz - (d / 2) * c], ax: [c, -s], az: [s, c], b, d };
}

export interface BedNat {
  bed: Meubel; as: BedAs;
  /** Where the stream lands on the duvet (world x, z), and in the bed's frame (across, from the headboard). */
  op: [number, number]; opLokaal: [number, number];
  /** Where the water runs over the edge (world), which way is out (world), and where it pools on the floor. */
  rand: [number, number]; uit: [number, number]; vloer: [number, number];
}

/**
 * The bed the water from the roof falls on: the nearest bed whose duvet lies within `bereik` of
 * the spot under the hole. The stream lands on the duvet (not the pillows, not the edge), soaks
 * it, and runs off over the edge that faces the camera most, onto the floor in front of it.
 * Null without such a bed: then the water lands on the floor.
 */
export function bedOnderGat(p: [number, number], meubels: Meubel[], hoek: Hoekzicht, bereik = 1.5): BedNat | null {
  const kijk: [number, number] = [hoek.zij === "rechts" ? 1 : -1, hoek.kant === "voor" ? 1 : -1];
  let best: BedNat | null = null, bestAf = bereik;
  for (const m of meubels) {
    if (!m.naam?.startsWith("slaapkamer_bed")) continue;
    const a = bedAs(m);
    const naarWereld = (u: number, v: number): [number, number] => [a.o[0] + a.ax[0] * u + a.az[0] * v, a.o[1] + a.ax[1] * u + a.az[1] * v];
    // The spot under the hole in the bed's frame, kept on the duvet with a margin.
    const dx = p[0] - a.o[0], dz = p[1] - a.o[1];
    const u = Math.min(Math.max(dx * a.ax[0] + dz * a.ax[1], -a.b / 2 + 0.28), a.b / 2 - 0.28);
    const v = Math.min(Math.max(dx * a.az[0] + dz * a.az[1], BED_KUSSENS + 0.25), a.d - 0.3);
    const op = naarWereld(u, v);
    const af = Math.hypot(op[0] - p[0], op[1] - p[1]);
    if (af >= bestAf) continue;
    // The edge facing the camera most: the foot (+v), or the side (±u).
    const randen = [
      { uit: a.az, punt: [u, a.d] as [number, number] },
      { uit: a.ax, punt: [a.b / 2, v] as [number, number] },
      { uit: [-a.ax[0], -a.ax[1]] as [number, number], punt: [-a.b / 2, v] as [number, number] },
    ];
    const r = randen.reduce((x, y) => (y.uit[0] * kijk[0] + y.uit[1] * kijk[1] > x.uit[0] * kijk[0] + x.uit[1] * kijk[1] ? y : x));
    const rand = naarWereld(r.punt[0], r.punt[1]);
    best = {
      bed: m, as: a, op, opLokaal: [u, v], rand, uit: r.uit,
      vloer: [rand[0] + r.uit[0] * 0.4, rand[1] + r.uit[1] * 0.4],
    };
    bestAf = af;
  }
  return best;
}

/** How long it takes to take the standing water away once the visitor says there is none. */
export const AFVOER_DUUR = 1.8;

/**
 * The standing water taken away (0..1), one step of `dt` seconds towards `doel`. Linear and
 * reversible: "Nee" drains it, "Ja" again brings it back; the shaders ease it.
 */
export function afvoerStap(nu: number, doel: number, dt: number, direct: boolean): number {
  return stapNaar(nu, doel, dt, AFVOER_DUUR, direct);
}

/** One step of `dt` seconds of a value 0..1 that moves linearly to `doel` in `duur` seconds. */
export function stapNaar(nu: number, doel: number, dt: number, duur: number, direct: boolean): number {
  if (direct) return doel;
  const stap = Math.min(dt, 0.1) / duur;
  return doel > nu ? Math.min(doel, nu + stap) : Math.max(doel, nu - stap);
}

/*
  "Is the leak or the cause repaired? Yes": once the damage has been shown, the defect itself is
  put right in the picture (a repair clamp round the split pipe, new tiles in the roof) and the
  water stops coming. A value 0..1 per effect, stepped with stapNaar, so switching the answer back
  undoes it; the damage the water did stays either way.
*/
/** The leak: when the clamp may come (seconds after the house opened), and how long it takes. */
export const LEK_HERSTEL = 5.5, LEK_HERSTEL_DUUR = 1.6;
/** The roof: when the repair may start (the bed is soaked by then), and how long it takes. */
export const DAK_HERSTEL = DAK_STRAAL + 3.2, DAK_HERSTEL_DUUR = 2.6;

/**
 * The roof repair at `k` (0..1): first the underlay is closed (0 → 0.2), then the new tiles drop
 * into place one by one, lowest row first as a roofer lays them (0.2 → 0.9), then the water stops.
 * `nr` of `n` tiles: how far that tile has dropped (0 = not there yet, 1 = in place).
 */
export function dakHerstel(k: number, nr = 0, n = 1) {
  const begin = 0.2 + (0.7 * nr) / Math.max(1, n), duur = Math.min(Math.max(0.08, 1.54 / Math.max(1, n)), 1 - begin);
  return {
    onderdak: ss(0, 0.2, k),
    pan: ss(begin, begin + duur, k),
    /** The water through the hole stops once the last tile is on. */
    dicht: ss(0.85, 1, k),
  };
}

/** Two rooms share a wall: they touch along an edge for at least `min` metres. */
export function grenzen(a: Kamer, b: Kamer, min = 0.6): boolean {
  const e = 0.12;
  const langsX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const langsZ = Math.min(a.z + a.l, b.z + b.l) - Math.max(a.z, b.z);
  const zRaak = Math.abs(a.z + a.l - b.z) < e || Math.abs(b.z + b.l - a.z) < e;
  const xRaak = Math.abs(a.x + a.w - b.x) < e || Math.abs(b.x + b.w - a.x) < e;
  return (zRaak && langsX >= min) || (xRaak && langsZ >= min);
}

export type Omvang = "verdieping" | "een" | "twee" | "meer";
export type Grootte = "klein" | "middel" | "groot";
/** A size bucket, or the surface per room in m² once the visitor set one with the slider. */
export type Maat = Grootte | number;

/** A room's size class, as the form asks it: up to 10 m², 10 to 20, more than 20. */
export function grootteVan(k: Kamer): Grootte {
  const m2 = k.w * k.l;
  return m2 < 10 ? "klein" : m2 <= 20 ? "middel" : "groot";
}

/**
 * The rooms worth showing damage in, best first: the ones a visitor recognises and the camera
 * sees well. A toilet, a cloakroom, a hall or a small store room is too small to read in the
 * cut-open house: the damage would go unseen.
 */
const TOON_KAMERS = ["Leefruimte", "Keuken", "Slaapkamer", "Badkamer", "Zolder", "Kelder", "Bureau", "Wasplaats", "Berging"];
export const toonbaar = (k: Kamer) => k.soort !== "circulatie" && TOON_KAMERS.includes(k.naam) && k.w * k.l >= 6;
const rangToon = (k: Kamer) => (toonbaar(k) ? TOON_KAMERS.indexOf(k.naam) : TOON_KAMERS.length + (k.soort === "circulatie" ? 10 : 0));

/**
 * Rooms ranked for a size: rooms worth showing first, then the right size class, then the
 * nearest in m²; without a size, the living room, the kitchen, then the other rooms.
 */
export function opGrootte(kamers: Kamer[], grootte: Maat | null): Kamer[] {
  const doel = typeof grootte === "number" ? grootte : grootte === "klein" ? 6 : grootte === "middel" ? 15 : 28;
  // A bucket keeps to rooms of that bucket; an exact surface just takes the nearest room.
  const emmer = (k: Kamer) => (typeof grootte === "string" && grootteVan(k) !== grootte ? 100 : 0);
  const kost = (k: Kamer) =>
    (k.soort === "circulatie" ? 2000 : toonbaar(k) ? 0 : 1000)
    + (grootte ? emmer(k) + Math.abs(k.w * k.l - doel) : rangToon(k) * 10 - k.w * k.l * 0.01);
  return [...kamers].sort((a, b) => kost(a) - kost(b));
}

/** The room the damage centres on: the living room or kitchen downstairs, a bedroom upstairs (see TOON_KAMERS). */
export function hoofdKamer(kamers: Kamer[], grootte: Maat | null): Kamer | null {
  return opGrootte(kamers, grootte)[0] ?? null;
}

/**
 * The room a leak starts in: a wet room worth showing (bathroom, kitchen, laundry), the one
 * nearest the size asked; a storey without one gets its main room (a pipe runs through every wall).
 */
export function lekKamerVoor(kamers: Kamer[], grootte: Maat | null): Kamer | null {
  const nat = kamers.filter((k) => toonbaar(k) && NATTE_KAMERS.includes(k.naam));
  if (nat.length) {
    if (!grootte) return [...nat].sort((a, b) => NATTE_KAMERS.indexOf(a.naam) - NATTE_KAMERS.indexOf(b.naam))[0];
    return opGrootte(nat, grootte)[0];
  }
  return hoofdKamer(kamers, grootte) ?? lekKamer(kamers);
}

/**
 * The rooms the damage reaches, from the room where it started (`bron`): the whole storey, or
 * one, two or more rooms (three). The water spreads to the rooms next door, preferring rooms of
 * the size the visitor gave, rooms before hall and landing; the storey's rooms only.
 */
/** `aantal` overrides the count of `omvang` (the panel asks 1, 2, 3 or 4+ rooms; "meer" alone means 3). */
/**
 * `halEerst`: extinguishing water runs out of the fire room into the hall the firefighters came
 * through, so with no room next door left the hall counts before a room further on (Brent
 * 11-12-2026). For a leak the water crosses the landing to the next room, which counts instead.
 */
export function natteKamers(bron: Kamer | null, kamers: Kamer[], omvang: Omvang | null, grootte: Maat | null = null, aantal: number | null = null, openingen?: readonly Opening[], halEerst = false): Kamer[] {
  const op = bron ? kamers.filter((k) => k.verdieping === bron.verdieping) : kamers;
  if (!op.length) return [];
  // By id: the caller may hold the source room from an earlier plan (useZelfde keeps it stable
  // across rebuilds), an equal but different object, and it was then counted twice.
  const start = (bron && op.find((k) => k.id === bron.id)) ?? bron ?? opGrootte(op, grootte)[0];
  if (omvang === "verdieping") return [start, ...op.filter((k) => k.id !== start.id)];
  const n = aantal ?? (omvang === "meer" ? 3 : omvang === "twee" ? 2 : 1);
  const uit: Kamer[] = [start];
  const midden = (k: Kamer) => [k.x + k.w / 2, k.z + k.l / 2];
  const afstand = (k: Kamer) => Math.min(...uit.map((u) => Math.hypot(midden(u)[0] - midden(k)[0], midden(u)[1] - midden(k)[1])));
  while (uit.length < n) {
    const alleOver = op.filter((k) => !uit.some((u) => u.id === k.id));
    if (!alleOver.length) break;
    // With the doors known: only rooms the water can walk to (a door from a wet room, or across
    // the halls). A bedroom whose only door is on the other side stays dry (Brent 01-12-2026).
    const bereikbaar = openingen ? alleOver.filter((k) => uit.some((u) => route(u, k, op, openingen) !== null)) : alleOver;
    const kamersOver = bereikbaar.filter((k) => k.soort !== "circulatie");
    // A hall is not the wet room the visitor counted while a real room lies next door (see `hal`).
    const over = kamersOver.length ? kamersOver : bereikbaar.length ? bereikbaar : alleOver;
    // Rooms worth showing first: next door if one is, else the nearest (the water crossed the hall
    // to get there). Only then the small rooms and the hall, next door.
    const toon = over.filter(toonbaar);
    const naast = (k: Kamer) => uit.some((u) => (openingen ? deurTussen(u, k, openingen) !== null : grenzen(u, k)));
    const buren = toon.filter(naast);
    const kamer = buren.length ? opGrootte(buren, grootte)[0]
      : toon.length ? [...toon].sort((a, b) => afstand(a) - afstand(b))[0]
      : opGrootte(over.filter((k) => uit.some((u) => grenzen(u, k))), grootte)[0]
        // With the doors known every room left is reachable: the nearest.
        ?? (openingen ? [...over].sort((a, b) => afstand(a) - afstand(b))[0] : undefined);
    // Extinguishing water: when that room lies further on (it touches no wet room), the hall it is
    // reached through is the next wet room (Brent 11-12-2026: after a fire in the front bedroom the
    // living room at the back got wet as third room, past the dry hall).
    const hal = halEerst && kamer && !uit.some((u) => grenzen(u, kamer))
      ? bereikbaar.filter((k) => k.soort === "circulatie" && naast(k)) : [];
    const volgende = hal.length ? opGrootte(hal, grootte)[0] : kamer;
    if (!volgende) break;
    uit.push(volgende);
  }
  return uit;
}

/** A doorway between two rooms: its middle (world x, z) and half its width. */
export type Deur = [number, number, number];

/** The opening in the wall the two rooms share, if there is one. */
export function deurTussen(a: Kamer, b: Kamer, openingen: readonly Opening[]): Deur | null {
  const e = 0.15;
  for (const o of openingen) {
    if (o.verdieping !== a.verdieping || o.soort === "voordeur") continue;
    const m = (o.van + o.tot) / 2;
    const raakt = (k: Kamer) => o.as === "x"
      ? (Math.abs(k.z - o.vast) < e || Math.abs(k.z + k.l - o.vast) < e) && m > k.x && m < k.x + k.w
      : (Math.abs(k.x - o.vast) < e || Math.abs(k.x + k.w - o.vast) < e) && m > k.z && m < k.z + k.l;
    if (raakt(a) && raakt(b)) return o.as === "x" ? [m, o.vast, (o.tot - o.van) / 2] : [o.vast, m, (o.tot - o.van) / 2];
  }
  return null;
}

/** Where two halls that lie against each other open into one another: the middle of the shared edge. */
function naad(a: Kamer, b: Kamer): Deur | null {
  if (!grenzen(a, b)) return null;
  const e = 0.12;
  if (Math.abs(a.z + a.l - b.z) < e || Math.abs(b.z + b.l - a.z) < e) {
    const x0 = Math.max(a.x, b.x), x1 = Math.min(a.x + a.w, b.x + b.w);
    return [(x0 + x1) / 2, Math.abs(a.z + a.l - b.z) < e ? b.z : a.z, (x1 - x0) / 2];
  }
  const z0 = Math.max(a.z, b.z), z1 = Math.min(a.z + a.l, b.z + b.l);
  return [Math.abs(a.x + a.w - b.x) < e ? b.x : a.x, (z0 + z1) / 2, (z1 - z0) / 2];
}

/** How water gets from room to room: through a door, or between two halls open to each other. */
export function doorgang(a: Kamer, b: Kamer, openingen: readonly Opening[]): Deur | null {
  return deurTussen(a, b, openingen) ?? (a.soort === "circulatie" && b.soort === "circulatie" ? naad(a, b) : null);
}

/**
 * The way water walks from wet room `van` to room `naar`: straight through a door, or across
 * halls and landings (only circulation in between; water doesn't cross a dry bedroom).
 * Each step: the room it crosses and where it goes in and out. Null when there is no way.
 */
export function route(van: Kamer, naar: Kamer, alle: readonly Kamer[], openingen: readonly Opening[]): { kamer: Kamer; in: Deur; uit: Deur }[] | null {
  const direct = doorgang(van, naar, openingen);
  if (direct) return [];
  const gangen = alle.filter((k) => k.soort === "circulatie" && k !== van && k !== naar);
  // Breadth first over the halls, from the halls `van` opens into.
  const vorige = new Map<Kamer, { kamer: Kamer | null; deur: Deur }>();
  const rij: Kamer[] = [];
  for (const g of gangen) { const d = doorgang(van, g, openingen); if (d) { vorige.set(g, { kamer: null, deur: d }); rij.push(g); } }
  while (rij.length) {
    const g = rij.shift()!;
    const eind = doorgang(g, naar, openingen);
    if (eind) {
      const stappen: { kamer: Kamer; in: Deur; uit: Deur }[] = [];
      let k: Kamer | null = g, uit: Deur = eind;
      while (k) { const v = vorige.get(k)!; stappen.unshift({ kamer: k, in: v.deur, uit }); uit = v.deur; k = v.kamer; }
      return stappen;
    }
    for (const h of gangen) {
      if (vorige.has(h)) continue;
      const d = doorgang(g, h, openingen);
      if (d) { vorige.set(h, { kamer: g, deur: d }); rij.push(h); }
    }
  }
  return null;
}

/** One wet room in the water's path: where the water comes in, from which room, and when. */
export interface Stroom {
  kamer: Kamer;
  /** The wet room it flows in from (null: the source, or a room reached across the hall). */
  van: Kamer | null;
  /** Where it comes in (world x, z): the door from `van`, else the room's own low point. */
  in: [number, number];
  /** Doors to the other wet rooms: the water stands up to them, not a dry rim. */
  deuren: Deur[];
  /** Seconds after the first room starts that the water reaches this one. */
  start: number;
  /**
   * Reached across halls or a landing (not themselves wet): the trickle across each, from where
   * it comes in to where it goes on, and when it sets off there.
   */
  gangen: { kamer: Kamer; van: Deur; naar: Deur; start: number }[];
}

/** How long a room takes to fill, and how far behind the room before it the next one starts. */
// vul/volgende/perMeter: the order and spacing in stroomPad. The front walks at inhaal × the distance
// it still has to go, never slower than snelheid (m/s): a gush that slows as it spreads, and a room
// 10 m away is reached in about 3 s instead of 8 (Brent, 01-12-2026: "duurt te lang").
export const STROOM = { vul: 3.4, volgende: 2.4, perMeter: 0.32, snelheid: 1.8, inhaal: 0.45 } as const;

/**
 * The path of the water through the wet rooms (natteKamers' order): the source fills first,
 * then each room fills from the door to the wet room it borders, once the water there is far
 * enough along. A room with no door to a wet room (reached across the hall) starts from its own
 * middle, after the one before it. Pure: rooms and openings in, a path out.
 */
export function stroomPad(kamers: readonly Kamer[], openingen: readonly Opening[], alle: readonly Kamer[] = []): Stroom[] {
  const uit: Stroom[] = [];
  kamers.forEach((k, i) => {
    const deuren = kamers.filter((x) => x !== k).map((x) => deurTussen(k, x, openingen)).filter((d): d is Deur => !!d).slice(0, 3);
    const midden: [number, number] = [k.x + k.w / 2, k.z + k.l / 2];
    if (i === 0) { uit.push({ kamer: k, van: null, in: midden, deuren, start: 0, gangen: [] }); return; }
    // The nearest way from a room that is already wet: straight through a door, else across halls.
    let beste: { vorige: Stroom; stappen: { kamer: Kamer; in: Deur; uit: Deur }[] } | null = null;
    for (const vorige of uit) {
      const stappen = route(vorige.kamer, k, alle, openingen);
      if (stappen && (!beste || stappen.length < beste.stappen.length)) beste = { vorige, stappen };
    }
    if (!beste) { uit.push({ kamer: k, van: null, in: midden, deuren, start: (uit[uit.length - 1]?.start ?? 0) + STROOM.volgende, gangen: [] }); return; }
    const { vorige, stappen } = beste;
    if (!stappen.length) {
      const d = deurTussen(k, vorige.kamer, openingen)!;
      uit.push({ kamer: k, van: vorige.kamer, in: [d[0], d[1]], deuren, start: vorige.start + STROOM.volgende, gangen: [] });
      return;
    }
    // The room it leaves by gets that door too: its water must reach it.
    const eerste = stappen[0].in, laatste = stappen[stappen.length - 1].uit;
    if (vorige.deuren.length < 3 && !vorige.deuren.some((d) => d[0] === eerste[0] && d[1] === eerste[1])) vorige.deuren.push(eerste);
    let t = vorige.start + STROOM.volgende * 0.6;
    const gangen = stappen.map((st) => {
      const g = { kamer: st.kamer, van: st.in, naar: st.uit, start: t };
      t += Math.hypot(st.uit[0] - st.in[0], st.uit[1] - st.in[1]) * STROOM.perMeter;
      return g;
    });
    uit.push({ kamer: k, van: vorige.kamer, in: [laatste[0], laatste[1]], deuren: [...deuren, laatste].slice(0, 3), start: t, gangen });
  });
  return uit;
}

/** Where the fire burns for a size: a room of that size on the storey if there is one. */
export function brandPlekVoor(kamers: Kamer[], ramen: Raam[], w: number, l: number, verdieping: number, grootte: Maat | null): BrandPlek | null {
  // Only in a room worth showing, and with a size, in the one nearest that size.
  const op = kamers.filter((k) => k.verdieping === verdieping);
  const doel = grootte ? hoofdKamer(op, grootte) : null;
  const zelfde = kamers.filter((k) => k.verdieping !== verdieping || (doel ? k === doel : toonbaar(k)));
  if (zelfde.some((k) => k.verdieping === verdieping)) return brandPlek(zelfde, ramen, w, l, verdieping);
  return brandPlek(kamers, ramen, w, l, verdieping);
}

/** Where the fire burned, as a share of the house (0..1 across and deep) and the room's name. */
export interface BrandAnker { fx: number; fz: number; naam: string }

export const brandAnker = (p: BrandPlek, w: number, l: number): BrandAnker => ({ fx: p.bron[0] / w, fz: p.bron[1] / l, naam: p.kamer.naam });

/** Where the fire burned, once it has: per storey. Shared by the fire and the wet floor. */
export interface BrandVast { current: { verd: number; a: BrandAnker } | null }

/**
 * The fire's room, the same for the soot (BluswaterEffect) and the wet rooms (NatSchade): fixed
 * the first time, then found back by its spot in the house. The wet floor used to pick a room by
 * size on its own, so the wet rooms lay at the back while the soot was in the front bedroom
 * (Brent 11-12-2026).
 */
export function brandPlekVast(vast: BrandVast, kamers: Kamer[], ramen: Raam[], w: number, l: number, verdieping: number, grootte: Maat | null): BrandPlek | null {
  const a = vast.current?.verd === verdieping ? vast.current.a : null;
  const p = a ? brandPlekBij(kamers, ramen, w, l, verdieping, a) : brandPlekVoor(kamers, ramen, w, l, verdieping, grootte);
  if (p && !a) vast.current = { verd: verdieping, a: brandAnker(p, w, l) };
  return p;
}

/**
 * The fire for a house that changed after it burned (Brent 01-12-2026): the m² slider widens the
 * house and re-plans its rooms, and the room choice by size then put the soot in another room.
 * The fire already happened, so it stays where it was: the room that now lies at the same spot
 * of the house (a front-left room stays front-left), the same name breaking a near tie.
 */
export function brandPlekBij(kamers: Kamer[], ramen: Raam[], w: number, l: number, verdieping: number, anker: BrandAnker): BrandPlek | null {
  const x = anker.fx * w, z = anker.fz * l;
  const buiten = (k: Kamer) => Math.hypot(Math.max(k.x - x, 0, x - k.x - k.w), Math.max(k.z - z, 0, z - k.z - k.l));
  const op = kamers.filter((k) => k.verdieping === verdieping && k.soort !== "circulatie");
  const score = (k: Kamer) => buiten(k) + (k.naam === anker.naam ? 0 : 0.5);
  const kamer = [...op].sort((a, b) => score(a) - score(b))[0];
  if (!kamer) return null;
  return brandPlek(kamers.filter((k) => k.verdieping !== verdieping || k === kamer), ramen, w, l, verdieping);
}

/**
 * Where a flood's water stands on storey `verdieping` when it doesn't fill the whole storey: the
 * main room (living room, kitchen) of the size asked. The cellar is one room.
 */
export function vloedBron(kamers: Kamer[], verdieping: number, grootte: Maat | null): Kamer | null {
  const op = kamers.filter((k) => k.verdieping === verdieping);
  if (op.length <= 1) return op[0] ?? null;
  return hoofdKamer(op, grootte);
}

/**
 * The water of one storey as one body (Brent 01-12-2026: separate pools per room read as a second
 * layer laid on top, not as water running on). A grid of `cel` m over the storey; per cell how far
 * the water walks from where it starts (through doors, around walls, along the trickle across a
 * hall) and how far that cell is from the edge of the floor it may cover. The shader floods every
 * cell whose walking distance is below the front, so the water leaves a room through its door,
 * crosses the landing and spreads into the next room as one front.
 */
export interface WaterKaart {
  nx: number; nz: number; cel: number;
  /** Walking distance in m from the source; Infinity = the water doesn't come there. */
  afstand: Float32Array;
  /** Distance in m to the edge of the floor the water may cover (walls, a dry room, the stairwell). */
  rand: Float32Array;
  /** The farthest reachable cell. */
  verst: number;
  /** Per wet room: the nearest and farthest walking distance in it (the walls' damp follows). */
  perKamer: Map<string, [number, number]>;
  /** Per cell the index in `alle` of the room it lies in (-1: none). */
  kamerVan: Int16Array;
}

/**
 * A trickle across a hall goes round the stair opening (Brent 01-12-2026): straight from door to
 * door it crossed the hole, the cells over the hole carry no water, and the room behind it (the
 * storage room of a converted attic) never got wet. Tries an L, then a detour along each side of
 * the hole, and keeps the shortest path that stays clear of it and on the hall's floor.
 */
export function omHetGat(a: [number, number], b: [number, number], gat: Vak, alle: readonly Kamer[], m = 0.35): { van: [number, number]; naar: [number, number] }[] {
  const g = { x0: gat.x0 - m, x1: gat.x1 + m, z0: gat.z0 - m, z1: gat.z1 + m };
  // On the hall's own floor: a detour through the rooms beside it is no trickle across the hall
  // (with the hole against the front wall it went through the bedroom and the bathroom).
  const gangen = alle.filter((k) => k.soort === "circulatie");
  const opVloer = (x: number, z: number) => gangen.some((k) => x >= k.x - 0.01 && x <= k.x + k.w + 0.01 && z >= k.z - 0.01 && z <= k.z + k.l + 0.01);
  const vrij = (p: [number, number], q: [number, number]) => {
    const n = Math.max(2, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.05));
    for (let i = 0; i <= n; i++) {
      const x = p[0] + ((q[0] - p[0]) * i) / n, z = p[1] + ((q[1] - p[1]) * i) / n;
      if ((x > g.x0 && x < g.x1 && z > g.z0 && z < g.z1) || !opVloer(x, z)) return false;
    }
    return true;
  };
  const pad = (...pts: [number, number][]) => pts.slice(1).map((q, i) => ({ van: pts[i], naar: q }));
  if (vrij(a, b)) return pad(a, b);
  const kandidaten: [number, number][][] = [
    [a, [a[0], b[1]], b], [a, [b[0], a[1]], b],
    ...[g.x0, g.x1].map((x): [number, number][] => [a, [x, a[1]], [x, b[1]], b]),
    ...[g.z0, g.z1].map((z): [number, number][] => [a, [a[0], z], [b[0], z], b]),
  ];
  const goed = kandidaten.filter((k) => k.slice(1).every((q, i) => vrij(k[i], q)));
  if (!goed.length) return pad(a, b);
  const lengte = (k: [number, number][]) => k.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - k[i][0], q[1] - k[i][1]), 0);
  return pad(...goed.sort((x, y) => lengte(x) - lengte(y))[0]);
}

export function waterKaart(o: {
  alle: readonly Kamer[]; natte: readonly Kamer[]; openingen: readonly Opening[];
  w: number; l: number; bron: [number, number];
  /** Trickles across halls: segments from door to door, and how wide. */
  sporen: { van: [number, number]; naar: [number, number] }[];
  gat?: Vak | null; cel?: number;
}): WaterKaart {
  const cel = o.cel ?? 0.1;
  const nx = Math.max(1, Math.ceil(o.w / cel)), nz = Math.max(1, Math.ceil(o.l / cel));
  const N = nx * nz;
  const kamerVan = new Int16Array(N).fill(-1);
  const mag = new Uint8Array(N);
  const natIdx = new Set(o.natte.map((k) => o.alle.indexOf(k)));
  const sporen = o.gat ? o.sporen.flatMap((sp) => omHetGat(sp.van, sp.naar, o.gat!, o.alle)) : o.sporen;
  const spoorAfst = (x: number, z: number) => Math.min(Infinity, ...sporen.map(({ van: a, naar: b }) => {
    const ab = [b[0] - a[0], b[1] - a[1]], len2 = ab[0] * ab[0] + ab[1] * ab[1] || 1e-6;
    const t = Math.max(0, Math.min(1, ((x - a[0]) * ab[0] + (z - a[1]) * ab[1]) / len2));
    return Math.hypot(x - a[0] - ab[0] * t, z - a[1] - ab[1] * t);
  }));
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = (i + 0.5) * cel, z = (j + 0.5) * cel, c = j * nx + i;
    const ki = o.alle.findIndex((k) => x >= k.x && x < k.x + k.w && z >= k.z && z < k.z + k.l);
    kamerVan[c] = ki;
    if (ki < 0) continue;
    if (o.gat && x > o.gat.x0 && x < o.gat.x1 && z > o.gat.z0 && z < o.gat.z1) continue;
    if (natIdx.has(ki) || (o.alle[ki].soort === "circulatie" && spoorAfst(x, z) < 0.3)) mag[c] = 1;
  }
  // Can the water step from cell a to cell b? Same room, or across a doorway at that spot.
  const doorgangen = new Map<string, Deur | null>();
  const kanStap = (a: number, b: number) => {
    if (!mag[a] || !mag[b]) return false;
    const ka = kamerVan[a], kb = kamerVan[b];
    if (ka === kb) return true;
    const sleutel = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
    if (!doorgangen.has(sleutel)) doorgangen.set(sleutel, doorgang(o.alle[ka], o.alle[kb], o.openingen));
    const d = doorgangen.get(sleutel);
    if (!d) return false;
    const mx = ((a % nx) + (b % nx) + 1) / 2 * cel, mz = (Math.floor(a / nx) + Math.floor(b / nx) + 1) / 2 * cel;
    return Math.hypot(mx - d[0], mz - d[1]) < d[2] + cel * 0.6;
  };
  // Walking distance: Dijkstra over 8 neighbours (no corner cutting through a wall).
  const afstand = new Float32Array(N).fill(Infinity);
  const [bx, bz] = o.bron;
  let start = Math.min(nz - 1, Math.max(0, Math.floor(bz / cel))) * nx + Math.min(nx - 1, Math.max(0, Math.floor(bx / cel)));
  if (!mag[start]) {
    let beste = -1, bd = Infinity;
    for (let c = 0; c < N; c++) if (mag[c]) { const d = Math.hypot(((c % nx) + 0.5) * cel - bx, (Math.floor(c / nx) + 0.5) * cel - bz); if (d < bd) { bd = d; beste = c; } }
    start = beste;
  }
  const buren: [number, number, number][] = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, Math.SQRT2], [1, -1, Math.SQRT2], [-1, 1, Math.SQRT2], [-1, -1, Math.SQRT2]];
  if (start >= 0) {
    afstand[start] = 0;
    // A small binary heap of [distance, cell].
    const hd: number[] = [0], hc: number[] = [start];
    const duw = (d: number, c: number) => {
      let i = hd.length; hd.push(d); hc.push(c);
      while (i > 0) { const p = (i - 1) >> 1; if (hd[p] <= hd[i]) break; [hd[p], hd[i]] = [hd[i], hd[p]]; [hc[p], hc[i]] = [hc[i], hc[p]]; i = p; }
    };
    const pak = () => {
      const d = hd[0], c = hc[0], ld = hd.pop()!, lc = hc.pop()!;
      if (hd.length) {
        hd[0] = ld; hc[0] = lc;
        let i = 0;
        for (;;) {
          const a = 2 * i + 1, b = a + 1; let m = i;
          if (a < hd.length && hd[a] < hd[m]) m = a;
          if (b < hd.length && hd[b] < hd[m]) m = b;
          if (m === i) break;
          [hd[m], hd[i]] = [hd[i], hd[m]]; [hc[m], hc[i]] = [hc[i], hc[m]]; i = m;
        }
      }
      return [d, c] as const;
    };
    while (hd.length) {
      const [d, c] = pak();
      // Float32 storage rounds: compare with a margin, or a cell is skipped as "already shorter".
      if (d > afstand[c] + 1e-4) continue;
      const ci = c % nx, cj = Math.floor(c / nx);
      for (const [di, dj, kost] of buren) {
        const ni = ci + di, nj = cj + dj;
        if (ni < 0 || nj < 0 || ni >= nx || nj >= nz) continue;
        const n = nj * nx + ni;
        if (!kanStap(c, n)) continue;
        if (di && dj && (!kanStap(c, cj * nx + ni) || !kanStap(c, nj * nx + ci))) continue;
        const nd = d + kost * cel;
        if (nd < afstand[n] - 1e-5) { afstand[n] = nd; duw(afstand[n], n); }
      }
    }
  }
  // Distance to the edge: from every reachable cell that touches a wall, a dry cell or the outside.
  const rand = new Float32Array(N).fill(Infinity);
  const rij: number[] = [];
  for (let c = 0; c < N; c++) {
    if (!Number.isFinite(afstand[c])) continue;
    const ci = c % nx, cj = Math.floor(c / nx);
    let randCel = ci === 0 || cj === 0 || ci === nx - 1 || cj === nz - 1;
    for (const [di, dj] of buren.slice(0, 4)) {
      const ni = ci + di, nj = cj + dj;
      if (ni >= 0 && nj >= 0 && ni < nx && nj < nz && !kanStap(c, nj * nx + ni)) randCel = true;
    }
    if (randCel) { rand[c] = cel * 0.5; rij.push(c); }
  }
  for (let k = 0; k < rij.length; k++) {
    const c = rij[k], ci = c % nx, cj = Math.floor(c / nx);
    for (const [di, dj, kost] of buren) {
      const ni = ci + di, nj = cj + dj;
      if (ni < 0 || nj < 0 || ni >= nx || nj >= nz) continue;
      const n = nj * nx + ni;
      if (!Number.isFinite(afstand[n]) || !kanStap(c, n)) continue;
      const nd = rand[c] + kost * cel;
      if (nd < rand[n] - 1e-6) { rand[n] = nd; rij.push(n); }
    }
  }
  let verst = 0;
  const perKamer = new Map<string, [number, number]>();
  for (let c = 0; c < N; c++) {
    const d = afstand[c];
    if (!Number.isFinite(d)) continue;
    verst = Math.max(verst, d);
    const k = o.alle[kamerVan[c]];
    const m = perKamer.get(k.id);
    perKamer.set(k.id, m ? [Math.min(m[0], d), Math.max(m[1], d)] : [d, d]);
  }
  return { nx, nz, cel, afstand, rand, verst, perKamer, kamerVan };
}
