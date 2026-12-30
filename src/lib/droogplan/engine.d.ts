/**
 * Typen voor de overgenomen rekenkern (`engine.js`).
 *
 * Met opzet ruim: het gegenereerde bestand is niet van ons en mag niet
 * verschuiven omdat een type hier knelt. Wat de site werkelijk gebruikt staat
 * scherp; de rest komt als `unknown` binnen en wordt in `index.ts` genarrowd —
 * dezelfde lijn als `strings()` in `api/checkout.ts`.
 */

/** Eén bouwlaag van de woning. */
export interface Niveau {
  name: string;
  rooms: number;
  area?: number | null;
  knownRoomRuns?: string;
  roomParts?: { area: number; run: number }[];
}

/** Eén ingevoerde ruimte, wanneer de werf kamer voor kamer beschreven is. */
export interface Zone {
  roomId?: string;
  name?: string;
  level?: string;
  area?: number | null;
  length?: number | null;
  width?: number | null;
  height?: number | null;
  slab?: number | null;
  wall?: number | null;
  ceiling?: number | null;
  airOnly?: boolean;
  [veld: string]: unknown;
}

/**
 * Wat een droogplan als invoer krijgt.
 *
 * Alleen de velden die de site zet staan hier bij naam. De kern leest er meer —
 * metingen, eigen factoren, vaste ventilatorplaatsen — en die blijven via de
 * index toegankelijk zonder dat ze hier opgesomd hoeven te worden.
 */
export interface Invoer {
  type: string;
  area: number;
  height: number;
  levels: Niveau[];
  work: string;
  surface?: string;
  cd?: number | null;
  pd?: number | null;
  floorGoal?: string;
  wallGoal?: string;
  under?: string;
  jobType?: string;
  heat?: string;
  hireHeat?: string;
  net?: string;
  powerType?: string;
  feedStatus?: string;
  access?: string;
  scope?: string;
  zones?: Zone[] | null;
  energyPrice?: number;
  /** 95, 90 of 80 % benutting: auto volgt de verwarming */
  capacityProfile?: string;
  /** de werf wordt verwarmd, maar beperkt */
  limitedHeating?: boolean;
  /** de verwarming moet bij het plaatsbezoek nog bevestigd worden */
  siteHeatingPending?: boolean;
  [veld: string]: unknown;
}

export interface Toestel {
  id: string;
  name: string;
  /*
    De twee unions staan hier uitgeschreven en niet als `string`. `FLEET` levert
    nooit iets anders -- vier soorten en twee stekkers -- en `toestellen.ts`
    stelt ze als union. Met `string` viel elke `vloot()` buiten dat type.
    Uitgeschreven en niet geïmporteerd uit `toestellen.ts`: dat bestand leest
    juist dít bestand, en een declaratie hoort geen ring te sluiten.
  */
  kind: "droger" | "ventilator" | "kachel" | "specialist";
  stock: number | null;
  kw: number;
  cost: number | null;
  plug: "230" | "400" | "geen";
  active: boolean;
  nom?: number;
  volume?: number;
  flow?: number | null;
  setting?: string;
  thermal?: number;
  airflow?: number;
  /*
    `tmin` en `tmax` staan hier niet als optioneel: `FLEET` zet ze in zijn eigen
    `.map()` op 5 en 32 voor élk toestel, en `tempBounds` leest ze zonder
    terugval. Zonder deze twee regels viel `vloot()` buiten het `Toestel` van
    `toestellen.ts`, dat ze wél verplicht stelt — negen typefouten, en die
    breken de deploy en niet pas de site.
  */
  tmin: number;
  tmax: number;
  rhmin?: number;
  rhmax?: number;
  [veld: string]: unknown;
}

export interface Post {
  d: Toestel;
  n: number;
}

export interface Opstellingsplan {
  days: number;
  exact: number;
  billDays: number;
  rent: number | null;
  items: Post[];
  nF: number;
  kw: number;
  kwh: number;
  coverage: number;
  phases: Record<string, unknown>[];
  byLayer: [string, number][];
  placementReview: string;
  powerAllocation?: unknown;
  [veld: string]: unknown;
}

export interface Meetkunde {
  area: number;
  volume?: number;
  rooms: number;
  levelCount: number;
  distribution: Niveau[];
  details?: Record<string, unknown>[];
  chape: number;
  plaster: number;
  issue?: string;
  [veld: string]: unknown;
}

export interface Laag {
  side: "floor" | "wall";
  name: string;
  area: number;
  thick: number | null;
  water: number | null;
  refDays: number | null;
  minWeeks: number | null;
  guideWeeks: number | null;
  calendarName: string;
  customAgeDays: number | null;
  restrictions: string[];
  goal: { value: number; unit: string; operator: string; name: string } | null;
  atGoal: boolean;
  [veld: string]: unknown;
}

export interface Uitkomst {
  g: Meetkunde;
  ls: Laag[];
  why: string;
  business?: Opstellingsplan | null;
  extended?: Opstellingsplan | null;
  technicalFast?: Opstellingsplan | null;
  packageChoices?: Opstellingsplan[];
  offerPolicy?: Record<string, unknown> | null;
  largeSite?: boolean;
  electricLimited?: boolean;
  truncated?: boolean;
  tested: number;
  [veld: string]: unknown;
}

export interface Voorraadvraag {
  available: (plan: Opstellingsplan) => boolean;
  plans: Opstellingsplan[];
}

export declare const CASE: Invoer;
export declare const FLEET: Toestel[];
export declare const DRIVERS: Record<string, [string, string, number, number, number, string]>;
/** 95 / 90 / 80 — eigen verwarming, beperkte verwarming, geen eigen verwarming. */
export declare const USAGE_PROFILES: Record<string, [string, string, number]>;
export declare const TTK_MIN_AREA: number;
export declare const MAX_OFFER_DAYS: number;
export declare const STANDARD_FLOOR_LIMIT: number;

export declare function solve(
  s: Invoer,
  fleet: Toestel[],
  profiles?: Record<string, unknown>,
  internalFans?: Record<string, string>,
  requireLargePerLevel?: boolean,
  guidelineOnly?: boolean,
  inventory?: Voorraadvraag | null
): Uitkomst;
export declare function sheetOutcome(r: Uitkomst): Record<string, unknown>;
export declare function layers(s: Invoer, profiles?: Record<string, unknown>): Laag[];
export declare function target(s: Invoer, side: "floor" | "wall"): { value: number; unit: string; operator: string; name: string } | null;
export declare function geometry(s: Invoer): Meetkunde;
export declare function packageGeometry(s: Invoer, fleet: Toestel[]): Meetkunde;
export declare function powerSurvey(s: Invoer): Record<string, unknown>;
export declare function netFor(s: Invoer): Record<string, unknown> | null;
export declare function inputIssue(s: Invoer): string;
export declare function commercialValues(s: Invoer, plan: Opstellingsplan): Record<string, unknown>;
export declare function selectCustomerPackage(s: Invoer, candidates: unknown[]): Record<string, unknown> | null;
export declare function bookedDays(days: number): number;
export declare function reserveDays(s: Invoer, baseDays: number): number;
export declare function offerLimit(s: Invoer): number;
export declare function fanLevelTargets(s: Invoer, g: Meetkunde): number[];
export declare function fanCount(s: Invoer, g: Meetkunde): number;
export declare function fanPerLevel(s: Invoer, g: Meetkunde, flow: number): number[];
export declare function floorFanMinimum(s: Invoer, level: string): number | null;
export declare function fanPlacementByLevel(
  levels: Niveau[],
  rooms: Record<string, unknown>[],
  n: number,
  flow: number,
  layout: string,
  background?: number[] | null,
  minimums?: number[],
  targets?: number[]
): { states: unknown[]; groups: { name: string; count: number; indices: number[]; area: number }[] } | null;
export declare function dryerPlacement(
  s: Invoer,
  g: Meetkunde,
  pkg: Opstellingsplan,
  rooms: Record<string, unknown>[],
  remote: boolean
): { flow: number[]; units: { id: string; name: string; index: number; floor: string | null }[]; key: string; missing: boolean };
export declare function roomContactGeometry(s: Invoer, g: Meetkunde): Record<string, unknown>[] | undefined;
export declare function zoneSurface(s: Invoer, room: Record<string, unknown>): number;
export declare function heatVolumeProfile(s: Invoer): { factor: number; label: string };
export declare function measurementZone(s: Invoer): string;
/** De kleinste kamer waarin dit toestel mag staan: 4, 11 of 14 m². */
export declare function dryerMinimumArea(d: Toestel): number;
/** De grootste vloer die dit toestel nog dekt: 90, 180, 200 of 295 m². */
export declare function dryerAreaLimit(d: Toestel): number;
export declare function utilizationRule(s: Invoer): Record<string, unknown> | null;
export declare function planMode(s: Invoer): string;
