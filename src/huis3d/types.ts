import type { Periode } from "./periode";
import type { ReactNode } from 'react';
import type { FilmPlan } from './film';
import type { Materiaal } from './materiaal';
import type { Dak, Kamer, Opening, Plaatsing, Raam, Trap, Vak, Woning } from './woning';

/**
 * The corner the camera looks from. The drying simulator always looks from the front
 * right (the street render is made for that corner only); the damp simulator turns to
 * the corner from which the damp wall is a far wall, seen from inside its room.
 */
export interface Hoek { kant: 'voor' | 'achter'; zij: 'links' | 'rechts' }

/**
 * A piece of furniture as a layer on top needs it: its box in plan (world x/z) and its
 * bottom and top above the floor. Wall cabinets have no floor spot but do hide the wall.
 */
export interface Meubel { vak: Vak; onder: number; top: number; /** Stands against a wall (kit: muur): a counter, a sink, a wall cabinet. */ muur?: boolean }

/**
 * Furniture that makes way: `groep` puts a piece in a named group (or none), and the house
 * fades each group to `zicht.current[groep]` (1 = there, 0 = gone). The damp simulator uses
 * it for the furniture in front of a damp wall, so the damp shows along the whole wall.
 * `groep` must keep its identity between renders: a new one re-merges the furniture.
 */
export interface Wijk { groep: (m: Meubel) => string | null; zicht: { readonly current: Readonly<Record<string, number>> } }

/**
 * Water damage spreading from one spot on one storey (nat.ts). A layer on top (the
 * drying simulator's water damage) changes it every frame: it is read, not rendered.
 * Without it, or at `amt` 0, the house draws exactly as before.
 */
export interface Schade {
  /** 0..1: how strongly the damage shows. */
  amt: number;
  /** Floor height of the damaged storey (HuisInfo.yf). */
  yf: number;
  /** Where the water came in, in plan (world x/z), and how far it has spread in metres. */
  x: number; z: number; r: number;
  /** How high the damp has risen up the walls, in metres (0 = not at all). */
  muur: number;
  /** 0..1: water running down the walls from above (a leak in the ceiling, rain). */
  strepen: number;
  /** 0..1: the floor is wet. */
  vloer: number;
  /** 0..1: mould at the foot of the wet walls. */
  schimmel: number;
  /** 0..1: soot high on the walls (fire water). */
  roet: number;
  /** 0..1: how long it has been wet: older tide marks, salt bloom and staining (optional). */
  oud?: number;
  /** A hatch cut into the floor (centre in plan and current half sizes, m): the floor is not drawn there (optional). */
  luik?: { x: number; z: number; hb: number; hd: number } | null;
}

/** What the 3D house draws (bouwdroger: the props of IsoHouse, the SVG house it replaces). */
export interface IsoHouseProps {
  woning: Woning;
  /** Facade width in metres (a step from BREEDTES); without it the type's default. */
  breedte?: number;
  /** Building period: roof pitch, facade, joinery, front windows and the street (periode.ts). */
  periode?: Periode;
  verdiepingen: number;
  dak: Dak;
  kamers: Kamer[];
  /** Doors and passages from the plan; without them no openings. */
  openingen?: Opening[];
  trappen?: Trap[];
  /** Windows from the plan; without them no windows. */
  ramen?: Raam[];
  /** Opened up, with the active storey showing. */
  open: boolean;
  actief: number;
  plaatsingen?: Plaatsing[];
  werkend?: boolean;
  materiaal?: Materiaal;
  /** Small variant for the choice cards: no labels, no animation. */
  mini?: boolean;
  /** Length of one drying cycle in seconds, for the damp haze. */
  cyclus?: number;
  /** Which segment of the drying film this floor plays (placing or drying, and how far). */
  filmPlan?: FilmPlan;
  /** Counts up on "play again": the film starts over. */
  filmRonde?: number;
  className?: string;
  /** The corner the camera looks from; left out = the front right, as in the drying simulator. */
  hoek?: Hoek;
  /** Keep drawing every frame (a film on top of the house); otherwise only on change. */
  altijd?: boolean;
  /** Extra 3D on top of the house, in the house's own coordinates (HuisContext tells where things are). */
  children?: ReactNode;
  /** Furniture that fades away on request (damp simulator: in front of a damp wall). */
  wijk?: Wijk;
  /**
   * A cellar under the house (kelder.ts): `actief` -1 opens it. Left out, the house has none
   * and never loads its textures (the drying simulator).
   */
  kelder?: boolean;
  /** Water damage on the open storey, changed by a layer every frame (see Schade). */
  schade?: { readonly current: Schade };
  /**
   * Open the storey by cutting the roof (and what lies above) away in a circle that grows from
   * this point, instead of lifting it off: you look through a hole in the roof into the room.
   */
  openVanuit?: { x: number; z: number } | null;
}
