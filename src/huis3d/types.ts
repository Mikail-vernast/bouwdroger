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
 * Waterschade die zich vanuit één plek op één verdieping uitbreidt (nat.ts). Een laag erbovenop
 * (de waterschade van de droogsimulator) past ze elk beeld aan: ze wordt gelezen, niet getekend.
 * Zonder, of met `amt` 0, tekent het huis precies zoals voordien.
 */
export interface Schade {
  /** 0..1: hoe sterk de schade te zien is. */
  amt: number;
  /** Vloerhoogte van de beschadigde verdieping (HuisInfo.yf). */
  yf: number;
  /** Waar het water binnenkwam, in plan (wereld x/z), en hoe ver het zich uitbreidde in meter. */
  x: number; z: number; r: number;
  /** Hoe hoog het vocht in de muren opgetrokken is, in meter (0 = niet). */
  muur: number;
  /** 0..1: water dat van boven langs de muren loopt (een lek in het plafond, regen). */
  strepen: number;
  /** 0..1: de vloer is nat. */
  vloer: number;
  /** 0..1: schimmel onderaan de natte muren. */
  schimmel: number;
  /** 0..1: roet hoog op de muren (bluswater). */
  roet: number;
  /** 0..1: hoe lang het al nat is: oudere vochtkringen, zoutuitbloei en vergeling (optioneel). */
  oud?: number;
  /** Een luik in de vloer (midden in plan en huidige halve maten, m): daar wordt de vloer niet getekend (optioneel). */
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
  /** Waterschade op de open verdieping, elk beeld aangepast door een laag (zie Schade). */
  schade?: { readonly current: Schade };
  /**
   * Open de verdieping door het dak (en wat erboven ligt) weg te snijden in een cirkel die vanuit
   * dit punt groeit, in plaats van het op te tillen: je kijkt door een gat in het dak de kamer in.
   */
  openVanuit?: { x: number; z: number } | null;
}
