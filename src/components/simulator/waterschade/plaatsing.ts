import type { Kamer } from "@/huis3d/woning";

/*
  Where a cause of water damage happens in the 3D house. Pure: rooms in, metres out,
  so it can be tested without three.js.

  The camera looks at the house from a corner (`hoek`). In the opened storey the walls
  nearest the camera are cut away, so an effect against a wall belongs on one of the two
  far walls: the back wall seen from the front, the left wall seen from the right.
*/

export interface Hoekzicht { kant: "voor" | "achter"; zij: "links" | "rechts" }

/** The leak: a pipe along a far wall that bursts, a puddle that spreads, a wall that soaks up. */
export interface LekPlek {
  kamer: Kamer;
  /** The wall the pipe runs along: "z" = parallel to the facade (back or front wall), "x" = a side wall. */
  as: "x" | "z";
  /** The wall's position on the other axis (inner face), and the direction into the room (+1/-1). */
  vast: number;
  binnen: 1 | -1;
  /** The pipe's span along the wall, and where along it it bursts. */
  van: number;
  tot: number;
  bres: number;
}

/** Rooms where a leaking pipe is believable, best first. */
const NATTE_KAMERS = ["Badkamer", "Wasplaats", "Keuken", "Toilet"];

/** The room a leak plays in: a bathroom if the house has one, else another wet room, else any room. */
export function lekKamer(kamers: Kamer[]): Kamer | null {
  for (const naam of NATTE_KAMERS) {
    const k = kamers.find((x) => x.naam === naam);
    if (k) return k;
  }
  return kamers.find((x) => x.soort !== "circulatie") ?? null;
}

/** Inner face offset: rooms are drawn on the wall axes, half an interior wall stands in the room. */
const WAND = 0.07;

export function lekPlek(kamer: Kamer, hoek: Hoekzicht): LekPlek {
  const achterZ = hoek.kant === "voor" ? kamer.z : kamer.z + kamer.l;
  const zijX = hoek.zij === "rechts" ? kamer.x : kamer.x + kamer.w;
  // Never along the wall with the fittings (bath, sink unit): the pipe would run through them.
  // Otherwise the longer far wall: more pipe, more room for the puddle.
  const zWand = hoek.kant === "voor" ? "achter" : "voor";
  const xWand = hoek.zij === "rechts" ? "links" : "rechts";
  const langs = kamer.inrichting === zWand ? false : kamer.inrichting === xWand ? true : kamer.w >= kamer.l * 0.8;
  if (langs) {
    const binnen = hoek.kant === "voor" ? 1 : -1;
    const van = kamer.x + 0.25, tot = kamer.x + kamer.w - 0.25;
    return { kamer, as: "z", vast: achterZ + binnen * WAND, binnen, van, tot, bres: van + (tot - van) * 0.55 };
  }
  const binnen = hoek.zij === "rechts" ? 1 : -1;
  const van = kamer.z + 0.25, tot = kamer.z + kamer.l - 0.25;
  return { kamer, as: "x", vast: zijX + binnen * WAND, binnen, van, tot, bres: van + (tot - van) * 0.5 };
}

/** The timeline of the leak in seconds: how hard it sprays, how far the water has spread. */
export function lekTijdlijn(t: number, hersteld: boolean) {
  const ss = (a: number, b: number, x: number) => {
    const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
  // 0-0,6 s nothing (the house opens), then the pipe bursts, sprays for a few seconds and
  // settles into a steady trickle. A repaired leak stops; the damage stays.
  const straal = ss(0.6, 1.1, t) * (1 - ss(4.5, 6.5, t) * (hersteld ? 1 : 0.7));
  const plas = ss(0.9, 7, t);
  const muur = ss(1.4, 9, t);
  return { straal, plas, muur };
}
