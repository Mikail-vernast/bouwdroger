import type { Keuze } from "./WaterschadeAanvraag.copy";

/*
  Where a cause of water damage can be, and which storey the 3D house shows for it.

  Not every cause fits every storey: a flood comes in from below (cellar, ground floor), a roof
  lets the rain in at the top, the fire brigade puts the water in through the windows (not in a
  cellar). A leak can be on any storey. The form only offers the storeys that fit the cause, and
  the house plays the cause on the storey the visitor ticked last, so what they tick is what
  they see. Pure, so it can be tested without the page.

  Storeys as the house numbers them: -1 cellar, 0 ground floor, 1 first floor, `lagen - 1` the
  attic (the house gets a third storey when the attic is ticked).
*/

export type Plek = Keuze["plek"];
export type Oorzaak = Keuze["oorzaak"];

const ALLE: readonly Plek[] = ["kelder", "gelijkvloers", "verdieping", "zolder"];

/** The storeys each cause can be on. */
export const PLEKKEN_VOOR: Record<Oorzaak, readonly Plek[]> = {
  lek: ALLE,
  overstroming: ["kelder", "gelijkvloers"],
  dak: ["verdieping", "zolder"],
  bluswater: ["gelijkvloers", "verdieping", "zolder"],
  anders: ALLE,
};

export const kanOp = (oorzaak: Oorzaak | null, plek: Plek) => !oorzaak || PLEKKEN_VOOR[oorzaak].includes(plek);

/** The ticked storeys that still fit when the cause changes (in the order they were ticked). */
export const passend = (oorzaak: Oorzaak | null, plekken: readonly Plek[]) => plekken.filter((p) => kanOp(oorzaak, p));

/**
 * Storeys above ground: always ground floor, first floor and the attic under the roof, like most
 * houses here. Ticking the attic used to add it as a storey, and the house grew taller under the
 * visitor's eyes (Brent 11-12-2026).
 */
export const lagenVoor = (_plekken: readonly Plek[]) => 3;

/** The house's storey number of a place. */
export function verdiepingVan(plek: Plek, lagen: number): number {
  if (plek === "kelder") return -1;
  if (plek === "gelijkvloers") return 0;
  if (plek === "verdieping") return 1;
  return lagen - 1;
}

export interface Scene {
  /** The storey the house opens and the cause plays on. */
  verdieping: number;
  /** Storeys above ground. */
  lagen: number;
  /** The house gets its cellar. */
  kelder: boolean;
}

/**
 * The scene for a cause and the ticked storeys. `standaard` is the storey a cause plays on when
 * nothing (fitting) is ticked: for a leak, the bathroom's storey.
 *
 * The last ticked storey wins: that is the one the visitor just looked for.
 */
export function wsScene(oorzaak: Oorzaak | null, plekken: readonly Plek[], standaard = 0): Scene {
  const ok = passend(oorzaak, plekken);
  const lagen = lagenVoor(ok);
  const kelder = ok.includes("kelder");
  const laatste = ok[ok.length - 1];
  // A roof: on the attic, where the hole is (also when the first floor is wet too), or on the first
  // floor when only that is wet: the rain came on through the attic floor.
  if (oorzaak === "dak") return { verdieping: ok.length === 1 && ok[0] === "verdieping" ? 1 : lagen - 1, lagen, kelder };
  return { verdieping: laatste ? verdiepingVan(laatste, lagen) : Math.min(standaard, lagen - 1), lagen, kelder };
}

/** The m² slider of "how much is wet": a square-root scale, so the small sizes get room. */
export const M2 = { min: 4, max: 150 } as const;
export const naarPos = (v: number) => Math.sqrt((Math.min(M2.max, Math.max(M2.min, v)) - M2.min) / (M2.max - M2.min));
export const vanPos = (p: number) => Math.round(M2.min + p * p * (M2.max - M2.min));

/**
 * The facade width the house is drawn at for a wet surface: the slider walks the same fixed
 * widths as the site simulator's floor-area slider (BREEDTES, one pre-rendered street each), so
 * more m² makes the house, and with it the wet rooms, visibly bigger.
 */
export function wsBreedte(m2: number, stappen: readonly number[]): number {
  return stappen[Math.round(naarPos(m2) * (stappen.length - 1))];
}
