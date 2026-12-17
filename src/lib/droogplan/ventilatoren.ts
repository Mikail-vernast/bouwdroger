/**
 * Ventilatoren: hoeveel er per bouwlaag nodig zijn, waar ze staan, en hoeveel
 * sneller de eerste gipsfase daardoor verloopt.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32. De plaatsingsregel is een
 * plaatsingsregel: zoveel m² en zoveel ruimtes per referentieventilator, met
 * altijd minstens één per bouwlaag — een toestel beneden bedient geen
 * verdieping. Wat extra luchtbeweging aan tijd oplevert, komt uit de aparte
 * contactberekening hieronder en geldt alleen voor de vroege gipsfase.
 */
import { positive } from "./basis.js";
import { driver } from "./kalibratie.js";
import { capacity, type Post, type Toestel } from "./toestellen.js";
import { estimatedRoomRun, projectShape, type Meetkunde } from "./meetkunde.js";
import { moistureRatio, vapourPressure } from "./klimaat.js";
import type { Invoer, Niveau } from "./invoer.js";

const labSum = <T,>(rows: T[], value: (row: T) => number): number => rows.reduce((total, row) => total + value(row), 0);

/** Een vaste ventilatorplaats die de werf oplegt, los van de norm. */
export function floorFanMinimum(s: Invoer, level: string): number | null {
  const entry = (s.fixedFanPlaces ?? []).find((x) => x.scope === (s.scope === "partial" ? "partial" : "whole") && x.level === level);
  return Number.isInteger(entry?.count) && (entry?.count as number) > 0 ? (entry?.count as number) : null;
}

/** De basisbezetting: minstens één ventilator per bouwlaag. */
export function fixedFanMinimum(s: Invoer, g: Meetkunde): number {
  return g.distribution.reduce((n, level) => n + (floorFanMinimum(s, level.name) ?? 1), 0);
}

export function fanRoomFactor(s: Invoer): number {
  const key = s.fanPaths === "limited" ? "fanRoomsLimited" : s.fanPaths === "open" ? "fanRoomsOpen" : "fanRooms";
  return driver(s, key);
}

/**
 * De norm per bouwlaag: het hoogste van de vaste plaats, de oppervlakteregel en
 * de kamerregel. Oppervlakte, kamers en niveaus worden apart getoetst, want ze
 * dekken elk een ander tekort.
 */
export function fanLevelTargets(s: Invoer, g: Meetkunde): number[] {
  return g.distribution.map((level) =>
    Math.max(
      floorFanMinimum(s, level.name) ?? 1,
      Math.ceil((level.area as number) / driver(s, "fanArea") - 1e-10),
      Math.ceil(level.rooms / fanRoomFactor(s) - 1e-10)
    )
  );
}

export function fanCount(s: Invoer, g: Meetkunde): number {
  return fanLevelTargets(s, g).reduce((a, b) => a + b, 0);
}

export function referenceFlow(s: Invoer, g: Meetkunde): number {
  return s.factorOverrides?.fanFlow ?? g.referenceFanFlow ?? driver(s, "fanFlow");
}

/** Hoeveel exemplaren van dít model er per bouwlaag nodig zijn voor de norm. */
export function fanPerLevel(s: Invoer, g: Meetkunde, flow: number): number[] {
  const credit = Math.min(1, flow / referenceFlow(s, g));
  return fanLevelTargets(s, g).map((n) => Math.ceil(n / credit - 1e-10));
}

/**
 * Welk deel van de norm deze ventilatoren dekken.
 *
 * Plaatsen worden één voor één toegewezen: overtollig debiet op één plaats kan
 * geen onbereikbare verdieping bedienen.
 */
export function fanCoverage(s: Invoer, g: Meetkunde, fans: Post[]): number {
  const target = fanLevelTargets(s, g),
    filled = target.map(() => 0);
  const total = target.reduce((a, b) => a + b, 0),
    ref = referenceFlow(s, g);
  for (const { d, n } of fans.slice().sort((a, b) => (b.d.flow as number) - (a.d.flow as number))) {
    const credit = Math.min(1, (d.flow as number) / ref);
    for (let j = 0; j < n; j++) {
      let best = -1,
        gain = 0;
      for (let i = 0; i < target.length; i++) {
        const step = Math.min(credit, target[i] - filled[i]);
        if (step > gain + 1e-10 || (step > 1e-10 && Math.abs(step - gain) < 1e-10 && filled[i] / target[i] < filled[best] / target[best])) {
          best = i;
          gain = step;
        }
      }
      if (best < 0) break;
      filled[best] += gain;
    }
  }
  return total ? filled.reduce((a, b) => a + b, 0) / total : 0;
}

/**
 * De proefreeks waarmee de winst van extra luchtbeweging op het natte gips
 * gemeten is: per voortgang de relatieve tijd bij drie snelheden.
 */
export const FAN_READINGS: number[][] = [
  [0, 0, 0, 0],
  [0.2, 0.38, 0.21, 0.1],
  [0.25, 0.5, 0.27, 0.13],
  [0.3, 0.61, 0.33, 0.16],
  [0.35, 0.72, 0.4, 0.19],
  [0.4, 0.84, 0.47, 0.23],
  [0.45, 0.96, 0.55, 0.27],
  [0.5, 1.09, 0.62, 0.31],
  [0.55, 1.19, 0.69, 0.34],
  [0.6, 1.27, 0.77, 0.38],
  [0.65, 1.38, 0.86, 0.43],
  [0.7, 1.5, 0.96, 0.47],
  [0.75, 1.62, 1.05, 0.53],
  [0.8, 1.75, 1.15, 0.6],
];

export const FAN_ANCHORS = FAN_READINGS.filter((r) => [0, 0.25, 0.5, 0.75, 0.8].includes(r[0]));

export const ROOM_CONTACT_INITIAL: Record<string, unknown> = {
  roomSource: "example",
  fanSource: "example",
  capacitySource: "example",
  rooms: 4,
  area: 100,
  volume: 260,
  thickness: 1,
  fans: 2,
  flow: 5100,
  layout: "spread",
  climate: "warm",
  climateModel: "surface",
  ref: 6,
  capacity: 45,
  otherLoad: 0,
  route: "local",
  sinkTemp: 20,
  sinkRh: 50,
  ownAir: 20,
  ownWall: 20,
  ownRh: 50,
  length: 5,
  depth: 0.25,
  eta: 50,
  threshold: 0.3,
  exchange: 50,
};

/** De relatieve tijd van een fase bij deze luchtsnelheid, uit de proefreeks. */
export function labTime(row: number[], speed: number): number {
  if (!row[0]) return 0;
  const upper = speed > 1.2,
    a = upper ? row[2] : row[1],
    b = upper ? row[3] : row[2];
  const weight = upper ? (speed - 1.2) / 1.3 : speed / 1.2;
  return a * (b / a) ** weight;
}

/** De snelheid langs het natte vlak, uit debiet en de doorsnede van de luchtstrook. */
export function fanStrip(flow: number, area: number, cover: number, length: number, depth: number, share: number): { section: number; speed: number } | null {
  if (![flow, area, cover, length, depth, share].every(Number.isFinite) || flow < 0 || area <= 0 || cover < 0 || cover > 100 || length <= 0 || depth <= 0 || share < 0 || share > 100)
    return null;
  if (!cover) return { section: 0, speed: 0 };
  const section = ((area * cover) / 100) * depth / length;
  return { section, speed: (flow * share) / 100 / (3600 * section) };
}

/** Hoeveel vocht er per dag naar een aangrenzende, drogere ruimte verdwijnt. */
export function zoneTransfer(exchange: number, t: number, rh: number, tsink: number, rhsink: number): number {
  if (![exchange, t, rh, tsink, rhsink].every(Number.isFinite) || exchange < 0 || t < -30 || t > 60 || tsink < -30 || tsink > 60 || rh < 0 || rh > 100 || rhsink < 0 || rhsink > 100)
    return NaN;
  const vap = vapourPressure(t, rh),
    dryAirDensity = ((101.325 - vap) * 1000) / (287.05 * (t + 273.15));
  return 24 * exchange * dryAirDensity * (moistureRatio(vap) - moistureRatio(vapourPressure(tsink, rhsink)));
}

export interface Opstelling {
  n: number;
  /** het debiet van deze plaats; leeg betekent "n maal het fichedebiet" */
  q?: number;
  frac: number;
}

/** Hoe de ventilatoren over de kamers staan: samen, gespreid of roterend. */
export function contactStates(fans: number, rooms: number, layout: string, index: number, flows?: number[] | null): Opstelling[] {
  if (flows?.length && flows.some((q) => q !== flows[0])) {
    const allocations = Array.from({ length: rooms }, () => ({ n: 0, q: 0 }));
    flows.forEach((q, i) => {
      const a = allocations[layout === "together" ? 0 : i % rooms];
      a.n++;
      a.q += q;
    });
    if (layout !== "rotate") return [{ ...allocations[index], frac: 1 }];
    return allocations.map((a) => ({ ...a, frac: 1 / rooms }));
  }
  if (layout === "together") return [{ n: index === 0 ? fans : 0, frac: 1 }];
  const each = Math.floor(fans / rooms),
    extra = fans % rooms;
  if (layout === "spread" || extra === 0) return [{ n: each + Number(index < extra), frac: 1 }];
  return [
    { n: each, frac: 1 - extra / rooms },
    { n: each + 1, frac: extra / rooms },
  ];
}

export interface ContactInvoer {
  rooms: number;
  area: number;
  volume: number;
  fans: number;
  flow: number;
  layout: string;
  waterPerM2: number;
  ref: number;
  capacity: number;
  threshold: number;
  length: number;
  depth: number;
  eta: number;
  airTemp: number;
  surfaceTemp: number;
  rh: number;
  climateModel: string;
  roomsData?: { name: string; area: number; volume: number; level?: string }[];
  /** local = in de kamer zelf, remote = via een aangrenzende ruimte */
  route?: string;
  flows?: number[] | null;
  dryerFlows?: number[];
  dryerEta?: number;
  doorFan?: boolean;
  sharedDoor?: boolean;
  doorExtra?: number;
  exchange?: number;
  sinkTemp?: number;
  sinkRh?: number;
  otherLoad?: number;
  fixedWork?: boolean;
  loopReach?: string | null;
  loopSpeed?: number | null;
  placementStates?: Opstelling[][];
}

export interface ContactUitkomst {
  valid: boolean;
  reason: string;
  zones: Record<string, unknown>[];
  days: number | null;
  base: number | null;
  gain: number | null;
  water?: number;
  nominal?: number;
  dp?: number;
  rateFactor?: number;
  path?: number;
  instant?: number;
  geomCover?: number;
}

/**
 * Hoe lang de eerste helft van het gips erover doet bij deze luchtbeweging.
 *
 * De proefreeks is uitgewerkt tot 2,5 m/s langs het vlak; daarboven weigert de
 * berekening een getal te geven in plaats van te extrapoleren. Dat is met opzet:
 * wat erbuiten valt, hoort beoordeeld te worden, niet geraden.
 */
export function zoneContactCalc(p: ContactInvoer): ContactUitkomst {
  const missing = (reason: string): ContactUitkomst => ({ valid: false, reason, days: null, base: null, gain: null, zones: [] });
  const { rooms, area, volume, fans, flow, layout, waterPerM2, ref, capacity: cap0, threshold, length, depth, eta, airTemp, surfaceTemp, rh, climateModel } = p;
  if (
    ![rooms, area, volume, fans, flow, waterPerM2, ref, cap0, threshold, length, depth, eta, airTemp, surfaceTemp, rh].every(Number.isFinite) ||
    !Number.isInteger(rooms) ||
    rooms < 1 ||
    rooms > 300 ||
    !Number.isInteger(fans) ||
    fans < 0 ||
    [area, volume, waterPerM2, ref, threshold, length, depth].some((x) => x <= 0) ||
    flow < 0 ||
    cap0 < 0 ||
    eta < 0 ||
    eta > 100 ||
    rh < 0 ||
    rh > 100 ||
    [airTemp, surfaceTemp].some((t) => t < -30 || t > 60) ||
    !["spread", "together", "rotate"].includes(layout) ||
    !["surface", "device"].includes(climateModel)
  )
    return missing("Controleer de invoer voor kamers, lucht, gips en afvoer.");
  if (surfaceTemp <= 0) return missing("Het gipsoppervlak ligt op of onder het vriespunt. De proef met vloeibaar water geeft hier geen betrouwbare duur.");
  const geometry = p.roomsData ?? Array.from({ length: rooms }, (_, i) => ({ name: "Kamer " + (i + 1), area: area / rooms, volume: volume / rooms }));
  if (
    geometry.length !== rooms ||
    geometry.some((r) => !positive(r.area) || !positive(r.volume)) ||
    Math.abs(labSum(geometry, (r) => r.area) - area) > 1e-6 * Math.max(1, area) ||
    Math.abs(labSum(geometry, (r) => r.volume) - volume) > 1e-6 * Math.max(1, volume)
  )
    return missing("De som van de ingevoerde natte kameroppervlaktes en volumes moet overeenkomen met de droogzone.");
  if (p.flows && (p.flows.length !== fans || p.flows.some((q) => !Number.isFinite(q) || q < 0) || Math.abs(labSum(p.flows, (q) => q) - fans * flow) > 1e-6 * Math.max(1, fans * flow)))
    return missing("Controleer de debieten van de afzonderlijke ventilatoren.");
  if (p.dryerFlows && (p.dryerFlows.length !== rooms || p.dryerFlows.some((q) => !Number.isFinite(q) || q < 0) || !Number.isFinite(p.dryerEta) || (p.dryerEta as number) < 0 || (p.dryerEta as number) > 100))
    return missing("Controleer het bruikbare debiet uit de bouwdrogers.");
  if (p.doorFan && fans > 0 && (!Number.isFinite(p.doorExtra) || (p.doorExtra as number) < 0 || (p.doorExtra as number) > flow))
    return missing("Vul de extra effectieve uitwisseling in voor de gekozen ventilator, tussen nul en zijn fichedebiet.");
  const remote = p.exchange != null;
  const path = remote ? zoneTransfer(p.exchange as number, airTemp, rh, p.sinkTemp as number, p.sinkRh as number) : Infinity;
  if (remote && !Number.isFinite(path)) return missing("Controleer het uitwisselingsdebiet en het klimaat van de centrale ruimte.");
  const dp = vapourPressure(surfaceTemp, 100) - vapourPressure(airTemp, rh);
  const rateFactor = dp <= 1e-9 ? 0 : climateModel === "surface" ? dp / vapourPressure(20, 50) : 1;
  const loop =
    p.fixedWork && rooms === 1 && String(p.loopReach ?? "").trim()
      ? String(p.loopReach)
          .split(";")
          .map((v) => (v.trim() === "" ? NaN : Number(v.trim().replace(",", "."))))
      : [];
  if (
    loop.length &&
    (!Number.isFinite(p.loopSpeed) || (p.loopSpeed as number) <= 0 || (p.loopSpeed as number) > 2.5 || loop.some((v, i) => !Number.isFinite(v) || v < 0 || v > 100 || (i && v < loop[i - 1])))
  )
    return missing("Controleer de gemeten lusdekking per aantal (0–100%, oplopend) en de representatieve snelheid langs het gips (tot 2,5 m/s).");
  const phases = FAN_ANCHORS.filter((row) => row[0] <= 0.5);
  const zones = geometry.map((room, i) => {
    const areaShare = room.area / area,
      water = room.area * waterPerM2;
    const cap = Math.min(cap0 * areaShare, Math.max(0, path));
    const dryerQ = p.dryerFlows?.[i] ?? 0;
    const makeState = ({ n, q = n * flow, frac }: { n: number; q?: number; frac: number }) => {
      const atDoor = p.doorFan === true && n > 0,
        wallFans = n - Number(atDoor && !p.sharedDoor);
      const diverted = atDoor ? (p.sharedDoor ? (p.doorExtra as number) : flow) : 0;
      let wallQ = Math.max(0, q - diverted);
      if (p.fixedWork && wallFans > 1) wallQ = Math.min(p.flows?.length ? Math.max(...p.flows) : flow, wallQ);
      const covered = p.fixedWork && rooms === 1 && wallFans > 0 && loop.length ? loop[Math.min(wallFans, loop.length) - 1] / 100 : 0;
      const strip = fanStrip((wallQ * eta) / 100 + (dryerQ * (p.dryerEta ?? 0)) / 100, room.area, 100, length, depth, 100);
      const transport = atDoor ? zoneTransfer((p.exchange as number) + (p.doorExtra as number), airTemp, rh, p.sinkTemp as number, p.sinkRh as number) : path;
      const background = (fanStrip((dryerQ * (p.dryerEta ?? 0)) / 100, room.area, 100, length, depth, 100) as { speed: number }).speed;
      return {
        n,
        q,
        frac,
        v: covered > 0 ? (p.loopSpeed as number) : (strip as { speed: number }).speed,
        covered,
        background,
        measured: !!(p.fixedWork && rooms === 1 && wallFans > 0 && loop.length > 0),
        limit: Math.min(cap0 * areaShare, Math.max(0, transport)),
      };
    };
    const states = (p.placementStates?.[i] ?? contactStates(fans, rooms, layout, i, p.flows)).map(makeState);
    const timeFor = (options: ReturnType<typeof makeState>[]): number | null => {
      if (rateFactor <= 0 || options.every((x) => x.limit <= 0)) return Infinity;
      if (options.some((x) => x.frac > 0 && (x.v > 2.5 + 1e-10 || x.background > 2.5 + 1e-10))) return null;
      let days = 0;
      for (let j = 1; j < phases.length; j++) {
        const stageWater = water * (phases[j][0] - phases[j - 1][0]);
        const removal = labSum(options, (state) => {
          const rateAt = (v: number) => (stageWater * rateFactor) / ((ref * (labTime(phases[j], Math.min(2.5, v)) - labTime(phases[j - 1], Math.min(2.5, v)))) / 1.09);
          const release = state.measured ? state.covered * rateAt(state.v) + (1 - state.covered) * rateAt(state.background) : rateAt(state.v);
          return state.frac * Math.min(state.limit, release);
        });
        days += stageWater / removal;
      }
      return days;
    };
    return {
      ...room,
      water,
      cap,
      states,
      fans: labSum(states, (x) => x.frac * x.n),
      duty: labSum(states, (x) => (x.n > 0 ? x.frac : 0)),
      turns: labSum(states, (x) => x.frac * x.q) / room.volume,
      velocity: Math.max(...states.map((x) => x.v)),
      geomCover: labSum(states, (x) =>
        x.measured ? x.frac * (x.covered * Math.min(1, x.v / threshold) + (1 - x.covered) * Math.min(1, x.background / threshold)) : x.frac * Math.min(1, x.v / threshold)
      ),
      base: timeFor([makeState({ n: 0, frac: 1 })]),
      days: timeFor(states),
    };
  });
  const outOfRange = zones.some((z) => z.days === null || z.base === null);
  const base = zones.some((z) => z.base === null) ? null : Math.max(...zones.map((z) => z.base as number));
  const days = outOfRange ? null : Math.max(...zones.map((z) => z.days as number));
  const reason = outOfRange
    ? "Een berekende luchtsnelheid ligt boven de uitgewerkte 2,5 m/s."
    : rateFactor === 0
      ? "Het vochtige oppervlak bereikt bij dit klimaat het dauwpunt of ligt eronder."
      : remote && path <= 0 && !Number.isFinite(days as number)
        ? "Het opgegeven vochtpad voert in dit klimaat geen vocht uit de natte kamer af."
        : cap0 <= 0
          ? "De beschikbare ontvochtiging is nul."
          : "";
  return {
    valid: !outOfRange,
    reason,
    zones: zones as unknown as Record<string, unknown>[],
    days,
    base,
    gain: Number.isFinite(days as number) && Number.isFinite(base as number) ? 100 * (1 - (days as number) / (base as number)) : null,
    water: area * waterPerM2,
    nominal: (fans * flow) / volume,
    dp,
    rateFactor,
    path,
    instant: (100 * labSum(zones, (z) => z.area * z.duty)) / area,
    geomCover: (100 * labSum(zones, (z) => z.area * z.geomCover)) / area,
  };
}

/** De natte kamers, met hun aandeel in muur en plafond, voor de contactberekening. */
export function roomContactGeometry(s: Invoer, g: Meetkunde): { name: string; level: string; floor: number; area: number; volume: number }[] | undefined {
  if (Array.isArray(g.details))
    return g.details
      .map((d) => ({
        name: d.name,
        level: d.level,
        floor: d.floor,
        volume: d.floor * d.h,
        area: (s.surface === "ceiling" ? 0 : d.net) + (s.surface === "wall" ? 0 : d.top),
      }))
      .filter((d) => d.area > 0);
  const levels = g.distribution;
  if (!levels?.length || levels.some((f) => !positive(f.area) || !Number.isInteger(f.rooms) || f.rooms < 1)) return undefined;
  const shape = projectShape(s);
  const roomRun = (f: Niveau, i: number) => (f.roomParts ? f.roomParts[i].run : estimatedRoomRun(f.area as number, f.rooms, shape) / f.rooms);
  const wallWeight = labSum(levels, (f) => (f.roomParts ? labSum(f.roomParts, (r) => r.run) : f.rooms * roomRun(f, 0)));
  const list: { name: string; level: string; floor: number; area: number; volume: number }[] = [];
  // Per ronde één kamer per niveau, ook wanneer het pakket minder ventilatoren dan kamers heeft.
  for (let i = 0; i < Math.max(...levels.map((f) => f.rooms)); i++) {
    for (const f of levels) {
      if (i >= f.rooms) continue;
      const roomArea = f.roomParts ? f.roomParts[i].area : (f.area as number) / f.rooms;
      const wall = s.surface === "ceiling" ? 0 : ((g.wall as number) * roomRun(f, i)) / wallWeight;
      const ceiling = s.surface === "wall" ? 0 : ((g.ceiling as number) * roomArea) / g.area;
      list.push({ name: f.name + " · kamer " + (i + 1), level: f.name, floor: roomArea, area: wall + ceiling, volume: roomArea * s.height });
    }
  }
  return list;
}

/**
 * De ventilatoren over de bouwlagen verdelen.
 *
 * Eerst één per bouwlaag reserveren, daarna de vaste minima aanvullen, en pas
 * met wat overblijft de natste kamers bedienen — in die volgorde, want een
 * verdieping zonder toestel droogt niet mee.
 */
export function fanPlacementByLevel(
  levels: Niveau[],
  rooms: { level: string; area: number }[],
  n: number,
  flow: number,
  layout: string,
  background: number[] | null = null,
  minimums: number[] = [],
  targets: number[] = []
): { states: Opstelling[][]; groups: { name: string; indices: number[]; area: number; count: number }[] } | null {
  const groups = levels.map((l) => ({ name: l.name, indices: [] as number[], area: 0, count: 0 }));
  for (const [i, room] of rooms.entries()) {
    const group = groups.find((g) => g.name === room.level);
    if (!group) return null;
    group.indices.push(i);
    group.area += room.area;
  }
  for (const group of groups)
    group.indices.sort((a, b) => (background ? background[a] / rooms[a].area - background[b] / rooms[b].area : 0) || rooms[b].area - rooms[a].area || a - b);
  const byArea = groups.slice().sort((a, b) => b.area - a.area);
  if (layout === "together") {
    if (byArea[0]) byArea[0].count = n;
  } else {
    for (const [i, group] of byArea.entries()) group.count = Number(i < n);
    let available = Math.max(0, n - groups.length);
    for (const [i, group] of groups.entries()) {
      const add = Math.min(available, Math.max(0, (minimums[i] ?? 1) - group.count));
      group.count += add;
      available -= add;
    }
    for (let left = available; left > 0; left--) {
      const open = byArea.filter((g) => g.count < g.indices.length);
      const under = groups.filter((g, i) => g.count < targets[i] && g.indices.length);
      const candidates = under.length ? under : open.length ? open : byArea.filter((g) => g.indices.length);
      const next = candidates.reduce<{ name: string; indices: number[]; area: number; count: number } | null>(
        (a, b) => (!a || b.area / (1 + b.count) > a.area / (1 + a.count) ? b : a),
        null
      );
      if (!next) break;
      next.count++;
    }
  }
  const states: Opstelling[][] = Array(rooms.length);
  for (const group of groups) {
    group.indices.forEach((index, position) => {
      states[index] = contactStates(group.count, group.indices.length, layout, position).map((x) => ({ ...x, q: x.n * flow }));
    });
  }
  return { states, groups };
}

/** Enkel voor de toestelplaatsing: de capaciteit van een droger bij 20 °C en 50% RV. */
export function unitCapacity(d: Toestel): number {
  return capacity(d, 20, 50) || (d.nom as number) || 0;
}

export { labSum };
