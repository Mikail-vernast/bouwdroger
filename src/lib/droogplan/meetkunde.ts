/**
 * Hoeveel er te drogen valt: netto vloer per bouwlaag, bruto muur, openingen,
 * plafond en het volume van de droogzone.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`geometry`, `roomGeometry`).
 * Twee wegen naar dezelfde cijfers: de hele woning uit woningtype, oppervlakte
 * en kamers, of ruimte per ruimte wanneer het plan er is. Beide eindigen in
 * dezelfde vorm, zodat de rest van de berekening het verschil niet merkt.
 */
import { clamp, fmt, heeft, positive } from "./basis.js";
import { FACTORS, LIGHT_RULES, SURFACE_PROFILES, driver } from "./kalibratie.js";
import { fleetReferenceFlow, type Toestel } from "./toestellen.js";
import type { Invoer, Niveau, Zone } from "./invoer.js";

/** Trotec TTK S, handleiding TC-013 p. 4 en 9: nooit in een kamer van 4 m² of kleiner. */
export const TTK_MIN_AREA = 4;
export const TTK_SAFETY_URL =
  "https://de.trotec.com/fileadmin/downloads/Entfeuchtung/TTK140S-170S-350S-650S/TRT-BA-TTK140S-170S-350S-650S-TC-013-EN.pdf#page=4";
export const DRYER_REVIEW =
  "Controleer per bouwdroger de toestelfiche en de werkelijke kamer. Die moet groter zijn dan 4 m² en vrij van ontstekingsbronnen, ook van elektrische kachels. Controleer ook de luchtweg.";
export const HEATED_REVIEW =
  "Plaats een bouwdroger nooit samen met een kachel in één kamer. Deze prijs veronderstelt gescheiden opstelling. Vernast moet per droger een kamer groter dan 4 m² zonder ontstekingsbronnen, de toestelrevisie en de luchtweg ter plaatse controleren.";

export interface RuimteDetail {
  name: string;
  level: string;
  floor: number;
  h: number;
  gross: number;
  estimate: number;
  /** te drogen muur in deze ruimte */
  net: number;
  /** te drogen plafond */
  top: number;
  /** verse chape */
  base: number;
  light: number;
  deduction: { cut: number; method: string };
  measuredWall: boolean;
}

export interface Meetkunde {
  issue?: string;
  caution?: string;
  area: number;
  volume?: number;
  levelCount: number;
  distribution: Niveau[];
  details?: RuimteDetail[];
  rooms: number;
  method?: string;
  roomShape?: number;
  knownWall?: boolean;
  areaPerFloor?: number;
  exterior?: number;
  partitions?: number;
  grossByRooms?: number;
  grossTraditional?: number;
  estimated?: number;
  openingPct?: number;
  deduction?: { cut: number; method: string; windows?: number; doors?: number; inside?: number; doorFactor?: number };
  light?: number;
  wall?: number;
  ceiling?: number;
  ceilingEstimate?: number;
  ceilingDeduction?: number;
  /** te drogen pleistervlak in m² */
  plaster: number;
  /** te drogen chape in m² */
  chape: number;
  wallFactor?: number;
  ratio?: number;
  /** de ondergrens van 4 m², zodra geen enkele kamer eraan voldoet */
  placementFloorIssue?: string;
  /** hoeveel bouwlagen er werkelijk natte lagen dragen */
  dryingLevels?: number;
  referenceFanFlow?: number;
}

/** Een openingenstaat per wandzijde: "naam; aantal; breedte; hoogte; bepleisterde zijden". */
export function listedOpenings(raw: unknown): { area: number | null; error?: string } {
  if (!String(raw ?? "").trim()) return { area: null };
  let area = 0;
  for (const [i, line] of String(raw).trim().split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const [name, n, w, h, faces, ...extra] = line.split(";").map((v) => v.trim().replace(",", "."));
    if (
      !name ||
      extra.length ||
      !Number.isInteger(+n) ||
      +n < 1 ||
      !Number.isFinite(+w) ||
      +w <= 0 ||
      !Number.isFinite(+h) ||
      +h <= 0 ||
      ![1, 2].includes(+faces)
    )
      return { area: null, error: "Controleer regel " + (i + 1) + " van de openingenstaat (naam; aantal; breedte; hoogte; bepleisterde zijden)." };
    area += Number(n) * +w * +h * +faces;
  }
  return { area };
}

/** De daglichtreferentie: Antwerpen vraagt 10% van de vloer, Vlaanderen een twaalfde. */
export function lightOpening(rule: string, floors: number[]): number {
  return floors.reduce((sum, a) => sum + (rule === "ant" ? Math.max(1, 0.1 * a) : a / 12), 0);
}

export function wallDeduction(
  gross: number,
  pct: number,
  measured: number | null | undefined,
  light: number,
  other: number | null | undefined
): { cut: number; method: string } {
  if (measured != null) return { cut: measured, method: "opmeting" };
  if (light > 0 && other != null) return { cut: light + other, method: "daglichtscenario plus overige openingen" };
  if (light > 0) return { cut: Math.max(light, (gross * pct) / 100), method: "planraming met daglichtreferentie" };
  return { cut: (gross * pct) / 100, method: "planraming" };
}

/**
 * De raming van ramen en deuren voor de hele woning.
 *
 * Ramen schalen met de gevelmaat of met de vloer, afhankelijk van het
 * woningtype; deuren volgen het aantal binnenopeningen, elk aan twee zijden,
 * plus één inkom.
 */
export function projectOpenings(
  s: Invoer,
  gross: number,
  pct: number,
  measured: number | null | undefined,
  light: number,
  method: string
): { cut: number; method: string; windows?: number; doors?: number; inside?: number; doorFactor?: number } {
  const automatic = s.factorOverrides?.wallOpening == null;
  if (method !== "plan" || measured != null || (s.windowArea == null && (!automatic || (light > 0 && s.lightOther != null)))) {
    return wallDeduction(gross, pct, measured, light, s.lightOther);
  }
  const perFloor = clamp(s.area / s.levels.length, 15, 350);
  const rate = driver(s, SURFACE_PROFILES[s.type].glazing) / 100;
  const windowEstimate = s.area * rate * Math.pow(perFloor / 80, driver(s, s.type + "Exponent") - 1);
  const windows = s.windowArea ?? Math.max(light, windowEstimate);
  const inside = s.levels.reduce((sum, f) => sum + Math.max(0, f.rooms - 1), 0);
  const doorFactor = driver(s, s.type + "Doors");
  const doors = s.doorArea ?? inside * doorFactor * 2 * driver(s, "insideDoor") + driver(s, "entranceArea");
  return {
    cut: windows + doors,
    windows,
    doors,
    inside,
    doorFactor,
    method: (s.windowArea == null ? "ramen geraamd" : "ramen opgemeten") + " en " + (s.doorArea == null ? "deuren geraamd" : "deuren opgemeten"),
  };
}

/** Het plafond: gelijk aan de vloer, of uitgewerkt met hellingen en trapgaten. */
export function ceilingArea(s: Invoer, pct: number): { area: number; issue?: string } {
  const simple = s.area * (1 - pct / 100);
  if (s.ceiling != null || s.ceilingMode !== "detail" || s.work === "chape" || s.surface === "wall") return { area: simple };
  const extra = s.ceilingExtra ?? 0,
    missing = s.ceilingMissing ?? 0,
    slope = s.ceilingSlope ?? 0,
    angle = s.ceilingAngle ?? 0;
  const flat = s.area + extra - missing;
  if ([extra, missing, slope, angle].some((v) => !Number.isFinite(v) || v < 0) || flat < 0 || slope > flat + 1e-8 || angle > 80 || (slope > 0 && angle === 0)) {
    return {
      area: simple,
      issue:
        "Controleer het plafond. De aftrek en de horizontale projectie moeten binnen de beschreven oppervlakte vallen. Vul bij een helling een hoek van meer dan 0 tot 80° in.",
    };
  }
  return { area: flat + slope * (1 / Math.cos((angle * Math.PI) / 180) - 1) };
}

export function lightRoomAreas(raw: unknown): number[] {
  if (!String(raw ?? "").trim()) return [];
  return String(raw)
    .split(";")
    .map((v) => Number(v.trim().replace(",", ".")));
}

/**
 * De omtrek die bij een oppervlakte hoort.
 *
 * Eén rechthoekige kamer omsluit haar vloer met minstens de omtrek van een
 * vierkant. Bij meerdere onbekende kamers kunnen de ongelijke vloeren de
 * gezamenlijke raming juist verlagen.
 */
export function estimatedRoomRun(area: number, rooms: number, shape: number): number {
  return 4 * (rooms === 1 ? Math.max(1, shape) : shape) * Math.sqrt(area * rooms);
}

/** De vormfactor van de kamers: hoeveel langer hun omtrek loopt dan bij een vierkant. */
export function projectShape(s: Invoer): number {
  if (s.roomAspect != null && positive(s.roomAspect)) {
    const root = Math.sqrt(s.roomAspect);
    return (root + 1 / root) / 2;
  }
  if ((s.wallMethod ?? (s.wallFactor != null ? "artifact" : "plan")) !== "plan") return 1;
  const n = s.levels.reduce((sum, f) => sum + f.rooms, 0);
  if (!positive(s.area) || !positive(n)) return 1;
  return driver(s, s.type + "Shape") + driver(s, s.type + "Slope") * clamp(Math.log2(s.area / n / 14), -1, 1);
}

/** De ingevoerde kamermaten van één bouwlaag, aangevuld met een raming voor de rest. */
export function floorRoomRuns(raw: unknown, floor: Niveau, shape: number): { parts?: { area: number; run: number }[]; error?: string } {
  const rows = String(raw)
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => line.split(";").map((v) => Number(v.trim().replace(",", "."))));
  const error = "Controleer de kamermaten voor " + floor.name + " (netto m² en omtrek in m, één kamer per regel).";
  if (rows.length > floor.rooms || rows.some((r) => r.length !== 2 || !r.every(positive))) return { error };
  const knownArea = rows.reduce((v, r) => v + r[0], 0),
    remaining = (floor.area as number) - knownArea,
    left = floor.rooms - rows.length;
  if (remaining < -0.001 || (left === 0 ? Math.abs(remaining) > 0.001 : remaining <= 0)) return { error };
  // Ook gebogen kamers mogen. Geen gesloten omtrek omsluit meer oppervlakte dan een cirkel met dezelfde omtrek.
  if (rows.some(([area, run]) => run + 0.025 < 2 * Math.sqrt(Math.PI * area))) return { error };
  const parts = rows.map(([area, run]) => ({ area, run }));
  if (left) for (let i = 0; i < left; i++) parts.push({ area: remaining / left, run: estimatedRoomRun(remaining, left, shape) / left });
  return { parts };
}

/** De meetkunde van de hele woning, uit woningtype, oppervlakte, hoogte en kamers. */
export function geometry(s: Invoer): Meetkunde {
  if (s.scope === "partial") return roomGeometry(s);
  const floors = s.levels,
    areaPerFloor = s.area / floors.length;
  const explicit = floors.filter((f) => f.area != null),
    remaining = s.area - explicit.reduce((sum, f) => sum + (f.area as number), 0);
  const missing = floors.length - explicit.length;
  const floorIssue =
    explicit.some((f) => !positive(f.area)) || (missing ? remaining <= 0 : Math.abs(remaining) > 0.001)
      ? "De vloeren per niveau moeten samen de totale netto vloer vormen. Controleer de opgegeven m²."
      : "";
  const distribution: Niveau[] = floors.map((f) => ({ ...f, area: f.area ?? Math.max(0, remaining) / Math.max(1, missing) }));
  const factor = s.wallFactor ?? FACTORS[s.type];
  const exterior = distribution.reduce((v, f) => v + 4.1 * Math.sqrt(f.area as number) * factor * s.height, 0);
  const partitions = distribution.reduce((v, f) => v + 2 * 1.15 * (f.rooms - 1) * Math.sqrt((f.area as number) / f.rooms) * s.height, 0);
  const shape = projectShape(s);
  const knownWall = s.wallInput === "known" || (s.wallInput !== "unknown" && s.wall != null);
  // Een ontbrekende opmeting mag bij een droge vloer nooit als nul te drogen muur gelden.
  const issue =
    floorIssue ||
    (s.work !== "chape" && s.surface !== "ceiling" && knownWall && s.wall == null ? "Vul de gekende muuroppervlakte in of kies Ik weet het niet." : "");
  const allowHints =
    !knownWall && s.work !== "chape" && s.surface !== "ceiling" && s.wallRun == null && (s.wallMethod ?? (s.wallFactor != null ? "artifact" : "plan")) === "plan";
  let roomHintError = "";
  for (const f of distribution) {
    if (!allowHints || !String(f.knownRoomRuns ?? "").trim()) continue;
    const detail = floorRoomRuns(f.knownRoomRuns, f, shape);
    if (detail.error) roomHintError = detail.error;
    else f.roomParts = detail.parts;
  }
  const grossByRooms = distribution.reduce(
    (sum, f) => sum + s.height * (f.roomParts ? f.roomParts.reduce((v, r) => v + r.run, 0) : estimatedRoomRun(f.area as number, f.rooms, shape)),
    0
  );
  const grossTraditional = exterior + partitions;
  const method = s.wallMethod ?? (s.wallFactor != null ? "artifact" : "plan");
  const openingPct = method === "plan" ? driver(s, "wallOpening") : 12;
  const gross = s.wallRun != null ? s.wallRun * s.height : method === "artifact" ? grossTraditional : grossByRooms;
  const eligible = heeft(LIGHT_RULES, s.lightRule as string) ? lightRoomAreas(s.lightAreas) : [];
  const invalid =
    eligible.some((a) => !positive(a)) ||
    eligible.length > floors.reduce((v, f) => v + f.rooms, 0) ||
    eligible.reduce((v, a) => v + a, 0) > s.area + 1e-8;
  const light = invalid ? 0 : lightOpening(s.lightRule as string, eligible);
  const listed = listedOpenings(s.openingsList);
  const measured = s.openArea ?? listed.area;
  const deduction = projectOpenings(s, gross, openingPct, measured, light, method);
  if (s.openArea == null && listed.area != null) deduction.method = "openingenstaat per wandzijde";
  const estimated = Math.max(0, gross - deduction.cut);
  // Een gemeenschappelijk trapgat valt bij netto vloer over beide niveaus in beide totalen weg.
  const ceilingDeduction = s.ceilingDeduction ?? (s.type === "app" && floors.length === 1 ? driver(s, "apartmentOpening") : driver(s, "ceilingOpening"));
  const top = ceilingArea(s, ceilingDeduction),
    ceilingEstimate = top.area;
  const wall = knownWall ? s.wall ?? 0 : estimated,
    ceiling = s.ceiling ?? ceilingEstimate;
  const plaster = s.work === "chape" ? 0 : (s.surface === "ceiling" ? 0 : wall) + (s.surface === "wall" ? 0 : ceiling);
  const needsEstimate = !knownWall && s.work !== "chape" && s.surface !== "ceiling";
  const lightIssue =
    needsEstimate && measured == null && s.windowArea == null && invalid
      ? "Controleer de lijst met kameroppervlaktes. Aantal en som mogen de ingevoerde droogzone niet overschrijden."
      : "";
  const grossLimit = 3 * Math.max(grossByRooms, grossTraditional);
  const caution =
    s.work !== "chape" && s.surface !== "wall" && s.ceiling != null && s.ceiling > 2 * s.area
      ? "Het ingevoerde plafond (" +
        fmt(s.ceiling) +
        " m²) is meer dan het dubbele van de vloeroppervlakte (" +
        fmt(s.area) +
        " m²). Controleer de invoer."
      : s.work !== "chape" && s.surface !== "ceiling" && knownWall && (s.wall as number) > grossLimit
        ? "De ingevoerde muuroppervlakte (" +
          fmt(s.wall as number) +
          " m²) is meer dan drie keer de bruto muurraming voor deze woning (" +
          fmt(grossLimit / 3) +
          " m²). Controleer de invoer."
        : "";
  return {
    caution,
    issue:
      issue ||
      top.issue ||
      roomHintError ||
      (needsEstimate && s.openArea == null && listed.error) ||
      lightIssue ||
      (needsEstimate && deduction.cut > gross ? "De oppervlakte van de openingen is groter dan de bruto muur." : "") ||
      "",
    deduction,
    light,
    area: s.area,
    levelCount: floors.length,
    distribution,
    method,
    openingPct,
    knownWall,
    areaPerFloor,
    exterior,
    partitions,
    grossByRooms,
    grossTraditional,
    estimated,
    wall,
    ceiling,
    ceilingDeduction,
    ceilingEstimate,
    plaster,
    volume: s.area * s.height,
    rooms: floors.reduce((a, f) => a + f.rooms, 0),
    wallFactor: factor,
    chape: s.work === "pleister" ? 0 : s.area,
    ratio: plaster / s.area,
  };
}

/** Elke rij is één fysieke ruimte in hetzelfde droogcircuit. Nul betekent geen verse laag. */
export function separateDryZones(s: Invoer, g: Meetkunde): boolean {
  return g.rooms > 1 && (s.scope === "partial" ? s.zoneAir : s.wholeAir) === "separate";
}

/** De te drogen oppervlakte van één ruimte: haar verse chape plus haar pleistervlakken. */
export function zoneSurface(s: Invoer, room: { base: number; net: number; top: number }): number {
  const slab = s.work === "pleister" ? 0 : room.base;
  const gypsum = s.work === "chape" ? 0 : (s.surface === "ceiling" ? 0 : room.net) + (s.surface === "wall" ? 0 : room.top);
  return slab + gypsum;
}

/** De meetkunde van een werf die ruimte per ruimte is ingevoerd. */
export function roomGeometry(s: Invoer): Meetkunde {
  const levels = new Map<string, Niveau>();
  const keys = ["area", "length", "width", "height", "run", "openings", "wall", "ceiling", "slab", "lightOther"] as const;
  let invalid = 0;
  const rows: Zone[] = (s.zones ?? []).map((raw, i) => {
    if (raw && keys.every((k) => raw[k] == null || (Number.isFinite(raw[k]) && (raw[k] as number) >= 0))) return raw;
    invalid ||= i + 1;
    return { ...raw, ...Object.fromEntries(keys.map((k) => [k, Number.isFinite(raw?.[k]) && (raw[k] as number) >= 0 ? raw[k] : null])) } as Zone;
  });
  let area = 0,
    volume = 0,
    wall = 0,
    ceiling = 0,
    slab = 0,
    grossTotal = 0,
    estimatedWall = 0;
  let issue = rows.length ? "" : "Voeg minstens één ruimte van de droogzone toe.";
  if (invalid) issue = "Controleer ruimte " + invalid + ". Een maat of oppervlakte is negatief of ongeldig.";
  const floorOf = (r: Zone) => (positive(r.length) && positive(r.width) ? (r.length as number) * (r.width as number) : r.area ?? 0);
  const roomShape = driver(s, "roomShape");
  const perimeterOf = (room: Zone) =>
    positive(room.length) && positive(room.width) ? 2 * ((room.length as number) + (room.width as number)) : 4 * Math.sqrt(floorOf(room)) * roomShape;
  // Zonder eigen percentage volgt de aftrek dezelfde raam- en deurraming als bij de volledige woning.
  const surfaceProfile = SURFACE_PROFILES[s.type];
  let openingPct = driver(s, "wallOpening");
  if (s.factorOverrides?.wallOpening == null && surfaceProfile && rows.length) {
    const counts = new Map<string, number>();
    let floorSum = 0,
      grossSum = 0;
    for (const room of rows) {
      const floor = floorOf(room),
        h = room.height ?? s.height;
      if (!positive(floor) || !positive(h)) continue;
      const level = room.level || "Gelijkvloers";
      counts.set(level, (counts.get(level) ?? 0) + 1);
      floorSum += floor;
      grossSum += (room.run ?? perimeterOf(room)) * h;
    }
    if (positive(floorSum) && positive(grossSum)) {
      const perFloor = clamp(floorSum / counts.size, 15, 350);
      const windows = ((floorSum * driver(s, surfaceProfile.glazing)) / 100) * Math.pow(perFloor / 80, driver(s, s.type + "Exponent") - 1);
      const inside = [...counts.values()].reduce((sum, n) => sum + Math.max(0, n - 1), 0);
      // Elke gekozen ruimte heeft minstens één deurzijde, ook als ze alleen op haar niveau staat.
      const roomsTotal = [...counts.values()].reduce((sum, n) => sum + n, 0);
      const doors = Math.max(
        inside * driver(s, s.type + "Doors") * 2 * driver(s, "insideDoor") + driver(s, "entranceArea"),
        roomsTotal * driver(s, "insideDoor")
      );
      openingPct = clamp((100 * (windows + doors)) / grossSum, 0, 50);
    }
  }
  let caution = "";
  const details: RuimteDetail[] = rows.map((room, i) => {
    const floor = floorOf(room),
      h = room.height ?? s.height,
      level = room.level || "Gelijkvloers";
    const perimeter = perimeterOf(room);
    const gross = (room.run ?? perimeter) * h;
    const applicable = ["living", "sleep"].includes(room.dayRoom as string) || (room.dayRoom === "otherAnt" && s.lightRule === "ant");
    const light = heeft(LIGHT_RULES, s.lightRule as string) && applicable && room.lightWall === "yes" && positive(floor) ? lightOpening(s.lightRule as string, [floor]) : 0;
    const deduction = wallDeduction(gross, openingPct, room.openings, light, room.lightOther);
    const estimate = Math.max(0, gross - deduction.cut);
    const dry = room.airOnly === true;
    const net = dry ? 0 : room.wall ?? estimate,
      top = dry ? 0 : room.ceiling ?? floor,
      base = dry ? 0 : room.slab ?? floor;
    if (!issue && (room.length != null || room.width != null) && !(positive(room.length) && positive(room.width)))
      issue = "Vul voor ruimte " + (i + 1) + " zowel een positieve lengte als breedte in.";
    if (!issue && (!positive(h) || floor > 3000)) issue = "Controleer de hoogte en vloeroppervlakte van ruimte " + (i + 1) + ".";
    if (!issue && !positive(floor)) issue = "Vul de netto vloeroppervlakte van ruimte " + (i + 1) + " in.";
    if (!issue && s.work !== "pleister" && base > floor + 0.00001) issue = "De verse chape in ruimte " + (i + 1) + " is groter dan haar vloer.";
    if (!issue && s.work !== "chape" && s.surface !== "ceiling" && room.wall == null && deduction.cut > gross)
      issue = "De openingen in ruimte " + (i + 1) + " zijn groter dan de bruto muur.";
    if (!caution && s.work !== "chape" && s.surface !== "wall" && room.ceiling != null && positive(floor) && room.ceiling > 2 * floor)
      caution =
        "Het plafond van " + (room.name || "ruimte " + (i + 1)) + " (" + fmt(room.ceiling) + " m²) is meer dan het dubbele van haar vloer (" + fmt(floor) + " m²). Controleer de invoer.";
    if (!caution && s.work !== "chape" && s.surface !== "ceiling" && room.wall != null && gross > 0 && room.wall > 3 * gross)
      caution =
        "De muuroppervlakte van " + (room.name || "ruimte " + (i + 1)) + " (" + fmt(room.wall) + " m²) is meer dan drie keer haar bruto wand (" + fmt(gross) + " m²). Controleer de invoer.";
    const group = levels.get(level) ?? { name: level, rooms: 0, area: 0 };
    group.rooms++;
    group.area = (group.area as number) + floor;
    levels.set(level, group);
    area += floor;
    volume += floor * h;
    wall += net;
    ceiling += top;
    slab += base;
    grossTotal += gross;
    estimatedWall += estimate;
    return { name: room.name || "Ruimte " + (i + 1), level, floor, h, gross, estimate, net, top, base, light, deduction, measuredWall: room.wall != null };
  });
  const plaster = s.work === "chape" ? 0 : (s.surface === "ceiling" ? 0 : wall) + (s.surface === "wall" ? 0 : ceiling);
  return {
    issue,
    caution,
    area,
    volume,
    levelCount: levels.size,
    distribution: [...levels.values()],
    details,
    rooms: rows.length,
    method: "zones",
    roomShape,
    knownWall: rows.length > 0 && rows.every((r) => r.wall != null),
    areaPerFloor: levels.size ? area / levels.size : 0,
    grossByRooms: grossTotal,
    estimated: estimatedWall,
    wall,
    ceiling,
    ceilingEstimate: area,
    ceilingDeduction: 0,
    openingPct,
    plaster,
    chape: s.work === "pleister" ? 0 : slab,
    ratio: area ? plaster / area : 0,
  };
}

/**
 * Of er überhaupt een kamer groot genoeg is voor een bouwdroger.
 *
 * Alleen de vloer van een afzonderlijke kamer telt, nooit de som van de woning
 * en nooit het wandvlak: een toestel staat in één kamer.
 */
export function dryerFloorIssue(s: Invoer, g: Meetkunde): string {
  if (!g.rooms || !positive(g.area)) return "";
  let possible = g.area > TTK_MIN_AREA;
  if (possible && g.details) possible = g.details.some((r) => r.floor > TTK_MIN_AREA);
  if (possible && !g.details && g.distribution?.length) {
    possible = g.distribution.some((f) => {
      if ((f.area as number) <= TTK_MIN_AREA) return false;
      if (!String(f.knownRoomRuns ?? "").trim()) return true;
      const known = floorRoomRuns(f.knownRoomRuns, f, projectShape(s));
      if (known.error) return true;
      const count = String(f.knownRoomRuns).split(/\r?\n/).filter((t) => t.trim()).length;
      const parts = known.parts as { area: number }[];
      return parts.slice(0, count).some((p) => p.area > TTK_MIN_AREA) || parts.slice(count).reduce((sum, p) => sum + p.area, 0) > TTK_MIN_AREA;
    });
  }
  if (!possible)
    return "Een TTK-bouwdroger vereist een kamer groter dan 4 m². Geen van de opgegeven kamers voldoet. Vernast beoordeelt een andere oplossing zonder plaatsing in deze kamer.";
  return "";
}

/** Een kachel en een bouwdroger mogen nooit in dezelfde kamer staan. */
export function placementConflict(s: Invoer, g: Meetkunde, heated: boolean): string {
  if (!g.rooms) return "";
  const sizeIssue = g.placementFloorIssue ?? dryerFloorIssue(s, g);
  if (sizeIssue) return sizeIssue;
  if (heated && g.rooms === 1)
    return "Een bouwdroger en een kachel mogen niet in dezelfde kamer staan. Deze droogzone telt maar één kamer. Vernast controleert een andere oplossing vóór de prijsberekening.";
  return "";
}

export function safeDryerSeat(room?: { floor?: number | null }): boolean {
  return !!room && (room.floor == null || room.floor > TTK_MIN_AREA);
}

/** De meetkunde met de plaatsings- en ventilatorreferenties die het pakket nodig heeft. */
export function packageGeometry(s: Invoer, fleet: Toestel[]): Meetkunde {
  const g = geometry(s);
  g.placementFloorIssue = dryerFloorIssue(s, g);
  g.dryingLevels = g.details ? new Set(g.details.filter((r) => zoneSurface(s, r) > 0).map((r) => r.level)).size : g.levelCount;
  g.referenceFanFlow = fleetReferenceFlow(fleet);
  return g;
}
