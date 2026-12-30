/**
 * Wat een droogplan als invoer krijgt, en de controle of die invoer houdbaar is.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`inputIssue`). De controle staat
 * vóór elke berekening: een onvolledige werfbeschrijving hoort een vraag op te
 * leveren, geen pakket met een verzonnen termijn.
 */
import { clamp, heeft, positive } from "./basis.js";
import { DRIVERS, FACTORS, driver } from "./kalibratie.js";

/** Eén bouwlaag van de woning. */
export interface Niveau {
  name: string;
  /** aantal ruimtes op dit niveau */
  rooms: number;
  /** netto vloer in m²; leeg betekent "verdeel de rest gelijk" */
  area?: number | null;
  /** per kamer "m²; omtrek", wanneer het plan die draagt */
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
  run?: number | null;
  openings?: number | null;
  wall?: number | null;
  ceiling?: number | null;
  /** verse chape in deze ruimte in m² */
  slab?: number | null;
  lightOther?: number | null;
  dayRoom?: string;
  lightWall?: string;
  /** enkel luchtzijdig betrokken: geen eigen natte lagen */
  airOnly?: boolean;
}

export interface Invoer {
  // — de woning —
  /** rij | half | open | app */
  type: string;
  /** totale netto vloer in m² */
  area: number;
  /** plafondhoogte in m */
  height: number;
  levels: Niveau[];
  /** whole | partial — de hele woning of geselecteerde ruimtes */
  scope?: string;
  zones?: Zone[] | null;

  // — het werk —
  /** chape | pleister | both */
  work: string;
  /** wall | ceiling | both — welke pleistervlakken */
  surface?: string;
  chape?: string;
  plaster?: string;
  /** chapedikte in cm */
  cd?: number | null;
  /** pleisterdikte in cm */
  pd?: number | null;
  /** tegel | hout | laminaat | vinyl | hars | ander */
  floorGoal?: string;
  /** verf | behang | tegel | ander */
  wallGoal?: string;
  floorSystem?: string;
  wallSystem?: string;
  /** ja | nee — vloerverwarming aanwezig */
  under?: string;
  /** uit | vrij — of de vloerverwarming tijdens de droging mag werken */
  floorHeatMode?: string;
  floorHeatDay?: number;
  floorHeatTemp?: number;

  // — de werf —
  /** new | renov | existing | unknown */
  jobType?: string;
  place?: string;
  /** ja | nee | onbekend — wordt de werf verwarmd */
  heat?: string;
  /** ja | nee — huurverwarming meebestellen */
  hireHeat?: string;
  preferredHeat?: string;
  requiredHeatType?: string;
  /** verwachte ruimtetemperatuur vóór huurverwarming */
  baseTemp?: number;
  /** thermostaatgrens van de huurverwarming */
  maxTemp?: number;
  /** ja | nee — wind- en waterdicht bij de start */
  weather?: string;
  /** ja | nee — werfplanning geeft de droogstart vrij */
  startOK?: string;
  flueOK?: string;
  directOK?: string;
  season?: string;
  outdoorTemp?: number;
  outdoorRH?: number;
  outdoorFlow?: number;
  zoneOutdoorFlow?: number | null;
  seasonRisk?: string;
  /** open | range — hoe onzeker het werfklimaat is */
  climateRisk?: string;
  riskBaseTemp?: number | null;
  riskFloorTemp?: number | null;
  riskWater?: number | null;
  coldDrop?: number;
  probeReady?: boolean;
  autoColdAir?: boolean;
  autoColdFloor?: boolean;

  // — stroom —
  /** stop | werf | verdeler | geen */
  powerType?: string;
  /** single | single20 | two | details */
  net?: string;
  /** free | shared */
  feedStatus?: string;
  moreSockets?: string;
  gridKind?: string;
  feedA?: number;
  powerCircuits?: Record<string, unknown>[] | null;
  lineUse0?: number;
  lineUse1?: number;
  lineUse2?: number;

  // — toegang en kosten —
  /** niets | ladder | trap */
  access?: string;
  energyPrice?: number;
  fuelPrices?: Record<string, number>;
  setupCost?: number | null;
  customerMax?: number | null;
  marginFloor?: number | null;

  // — ventilatie en luchtweg —
  fanSizing?: string;
  fanPaths?: string;
  fanRoute?: string;
  fanAtDoor?: string;
  fanExtraExchange?: number;
  fanWallMode?: string;
  fanWallTemp?: number;
  fanDryerEta?: number;
  minFanHours?: number;
  fixedFanPlaces?: { scope: string; level: string; count: number }[] | null;
  roomContact?: Record<string, unknown>;
  loopSurvey?: { key: string; reach: string; speed: number };
  dryerRoomChoices?: { key?: string; map?: Record<string, number> };

  // — muur- en plafondraming —
  /** known | unknown */
  wallInput?: string;
  wall?: number | null;
  wallRun?: number | null;
  wallMethod?: string;
  wallFactor?: number | null;
  ceiling?: number | null;
  ceilingMode?: string;
  ceilingExtra?: number;
  ceilingMissing?: number;
  ceilingSlope?: number;
  ceilingAngle?: number;
  ceilingDeduction?: number;
  openArea?: number | null;
  openingsList?: string;
  windowArea?: number | null;
  doorArea?: number | null;
  lightRule?: string;
  lightAreas?: string;
  lightOther?: number | null;
  roomAspect?: number | null;

  // — grenzen en beleid —
  /** boven deze zonevloer gaat de aanvraag naar een droogplan op maat */
  maxAutoArea?: number | null;
  maxOfferWeeks?: number;
  targetWeeks?: number;
  /** de premie in % waarbinnen een snellere opstelling het pakket mag winnen */
  packagePremiumPct?: number;
  /** de planningsmarge op de reservatieduur in % */
  reservePct?: number;
  electricHeatHours?: number;

  // — warmteverlies —
  heatMethod?: string;
  heatWPerK?: number;
  heatEnvelopeArea?: number;
  heatEnvelopeU?: number;
  heatBridges?: number;
  heatAirChanges?: number;
  heatLoss?: number;
  heatZoneKey?: string | null;
  heatComparison?: string | null;
  compareWithoutHeat?: boolean;

  // — metingen en profielen —
  measurementProjectId?: string | null;
  measurements?: Record<string, Record<string, unknown>>;
  cementMix?: { projectId?: string; place?: string; jobType?: string; aggregate: number; waterRatio: number; density: number } | null;
  finishBasis?: string;
  timeSource?: string;
  gainBasis?: string;
  /** separate = een afgesloten ruimte droogt niet mee op dezelfde lucht */
  wholeAir?: string;
  zoneAir?: string;
  factorOverrides?: Record<string, number>;
}

export function record(v: unknown): boolean {
  return v != null && typeof v === "object" && !Array.isArray(v);
}

export function recordList(v: unknown): boolean {
  return Array.isArray(v) && v.every(record);
}

/** De twee oppervlaktegrenzen voor huurkachels moeten elkaar niet kruisen. */
export function heatAreaIssue(s: Invoer): string {
  const one = driver(s, "heatAreaOne"),
    two = driver(s, "heatAreaTwo");
  return Number.isFinite(one) && Number.isFinite(two) && one >= 1 && one <= 2999 && two > one && two <= 3000
    ? ""
    : "De tweede oppervlaktegrens voor huurkachels moet hoger zijn dan de eerste. Beide grenzen moeten binnen 1 tot 3.000 m² liggen.";
}

/** Wat er aan de invoer ontbreekt of niet klopt, of "" wanneer er gerekend mag worden. */
export function inputIssue(s: Invoer): string {
  if (!record(s) || !heeft(FACTORS, s.type)) return "Kies een geldig woningtype.";
  if (heatAreaIssue(s)) return heatAreaIssue(s);
  if (!["chape", "pleister", "both"].includes(s.work)) return "Kies de te drogen lagen.";
  if (s.work !== "chape" && !["wall", "ceiling", "both"].includes(s.surface as string)) return "Kies de te drogen pleistervlakken.";
  if (!Number.isFinite(s.energyPrice) || (s.energyPrice as number) < 0) return "Vul een geldige stroomprijs per kWh in.";
  if ([s.customerMax, s.marginFloor, s.setupCost].some((v) => v != null && (!Number.isFinite(v) || (v as number) < 0)) || (s.marginFloor as number) > 100)
    return "Controleer het budget, de werfkost en de minimale marge.";
  if (s.scope !== "partial" && s.work !== "chape") {
    const surfaces: (number | null | undefined)[] = [];
    if (s.surface !== "wall") surfaces.push(s.ceiling);
    if (s.surface !== "ceiling") surfaces.push(s.wallInput === "known" ? s.wall : null, s.wallRun, s.openArea, s.windowArea, s.doorArea);
    if (surfaces.some((v) => v != null && (!Number.isFinite(v) || (v as number) < 0))) return "Vul geldige maten in voor de pleistervlakken en openingen.";
  }
  if (!recordList(s.levels) || !s.levels.length || s.levels.length > 32 || s.levels.some((f) => !Number.isInteger(f.rooms) || f.rooms < 1 || f.rooms > 40))
    return "Vul per niveau 1 tot 40 kamers in.";
  if (!(s.area > 0 && Number.isFinite(s.area) && s.area <= 3000 && s.height >= 1.5 && s.height <= 8 && Number.isFinite(s.height)))
    return "Controleer de totale netto vloer en de plafondhoogte.";
  if (s.zones != null && (!recordList(s.zones) || s.zones.length > 1000 || s.zones.some((z) => !positive(z.area) || (z.area as number) > 3000)))
    return "Controleer de vloer per geselecteerde ruimte.";
  if (s.powerCircuits != null && !recordList(s.powerCircuits)) return "Controleer de ingevoerde stroomkringen.";
  if (s.fixedFanPlaces != null && !recordList(s.fixedFanPlaces)) return "Controleer de vaste ventilatorplaatsen.";
  if (s.maxAutoArea != null && (!Number.isFinite(s.maxAutoArea) || s.maxAutoArea < 1 || s.maxAutoArea > 3000)) return "Controleer de grens voor een standaardwerf.";
  if (
    (
      [
        [s.work !== "pleister", s.cd],
        [s.work !== "chape", s.pd],
      ] as [boolean, number | null | undefined][]
    ).some(([used, v]) => used && v != null && (!Number.isFinite(v) || (v as number) < 0.1 || (v as number) > 50))
  )
    return "Controleer de laagdikte in centimeter.";
  return "";
}

/** De grenzen waarbinnen een eigen factorinstelling mag vallen. */
export function driverRange(k: string): [number, number] {
  const [, , , lo, hi] = DRIVERS[k];
  return [lo, hi];
}

/** Een factor binnen zijn eigen grenzen houden. */
export function clampDriver(k: string, value: number): number {
  const [lo, hi] = driverRange(k);
  return clamp(value, lo, hi);
}
