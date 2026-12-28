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
export interface Meubel {
  vak: Vak; onder: number; top: number;
  /** Stands against a wall (kit: muur): a counter, a sink, a wall cabinet. */
  muur?: boolean;
  /** The kit object (e.g. "slaapkamer_bed_160") and its turn about y: its front (+Z) faces into the room. */
  naam?: string; rot?: number;
}

/**
 * Furniture that makes way: `groep` puts a piece in a named group (or none), and the house
 * fades each group to `zicht.current[groep]` (1 = there, 0 = gone). The damp simulator uses
 * it for the furniture in front of a damp wall, so the damp shows along the whole wall.
 * `groep` must keep its identity between renders: a new one re-merges the furniture.
 */
export interface Wijk { groep: (m: Meubel) => string | null; zicht: { readonly current: Readonly<Record<string, number>> } }

/** What the 3D house draws (bouwdroger: the props of IsoHouse, the SVG house it replaces). */
export interface IsoHouseProps {
  woning: Woning;
  /** Facade width in metres (a step from BREEDTES); without it the type's default. */
  breedte?: number;
  /**
   * The width this type usually has here, when an area slider changes `breedte`: the street pictures
   * are made for this one, every other width stands in the live street (straatLive.tsx).
   */
  basisBreedte?: number;
  /** Widths the slider can reach from here: their live streets are fetched ahead. */
  breedteVooraf?: readonly number[];
  /** Storeys of the apartment block around the unit (1 or 2, default 1): as many as the unit, or it sticks out above its neighbours. */
  straatLagen?: number;
  /** Building period: roof pitch, facade, joinery, front windows and the street (periode.ts). */
  periode?: Periode;
  /**
   * Streets the visitor may pick next (another type or width), decoded ahead in the background so
   * a switch does not wait for its picture. The other periods of the shown street come by themselves.
   */
  straatVooraf?: ReadonlyArray<{ woning: Woning; breedte: number }>;
  /**
   * The other periods of the shown street, decoded ahead as well (default true). Off once the
   * period can no longer change: a street picture is ~170-370 kB, wasted on a phone line.
   */
  periodesVooraf?: boolean;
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
  /** The room names over the plan (KEUKEN, WASPLAATS). Off in the damp simulator (Brent, 15-12-2026). */
  kamerLabels?: boolean;
  /** Length of one drying cycle in seconds, for the damp haze. */
  cyclus?: number;
  /** Which segment of the drying film this floor plays (placing or drying, and how far). */
  filmPlan?: FilmPlan;
  /** Counts up on "play again": the film starts over. */
  filmRonde?: number;
  className?: string;
  /** The corner the camera looks from; left out = the front right, as in the drying simulator. */
  hoek?: Hoek;
  /** How far a finger has turned the house off `hoek` (radians), read per frame; pass `altijd` while it does. */
  sleep?: { readonly current: number };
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
  /**
   * The cellar's own size (kelder.ts: KelderMaat), in the back left corner of the footprint, the
   * rest bare soil: the house keeps its size. Its stair then comes down the left wall
   * towards the front; `h` its clear height (the floor rises, the top stays at the ground).
   * Without it, the rooms define the footprint. `kamers` (1..4, default 1) splits it with brick
   * partitions (kelderBinnenmuren); `raam: false` leaves out its window and light well.
   */
  kelderMaat?: { w: number; l: number; h?: number; kamers?: number; raam?: boolean };
  /**
   * With `kelder`: a hatch in the ground floor (kelder.ts kelderLuik) with a ladder down to the
   * cellar, in place of the cellar's concrete stair. `wijk` group "luik" closes it (0).
   */
  kelderLuik?: boolean;
}
