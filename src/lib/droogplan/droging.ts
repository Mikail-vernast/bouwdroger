/**
 * De droogsimulatie: hoe lang deze opstelling erover doet.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`drying`, `evaluate`). Per fase
 * wordt de luchtvochtigheid gezocht waarbij wat de toestellen afvoeren precies
 * opweegt tegen wat de lagen afgeven; daar hoort een droogsnelheid bij, en dus
 * een duur. Lukt dat evenwicht nergens binnen het werkgebied van de fiches, dan
 * is er geen termijn — en dus geen voorstel.
 */
import { bookedDays, clamp, fmt, positive, rentalUnit } from "./basis.js";
import { driver } from "./kalibratie.js";
import { capacity, rhBounds, tempBounds, type Post, type Toestel } from "./toestellen.js";
import { DRYER_REVIEW, HEATED_REVIEW, placementConflict, type Meetkunde } from "./meetkunde.js";
import {
  adverseClimate,
  heatFit,
  heatLossIssue,
  heatingPhase,
  moistureRatio,
  outdoorIssue,
  planningCase,
  vapourPressure,
  type Warmtefase,
} from "./klimaat.js";
import { fanCoverage, floorFanMinimum } from "./ventilatoren.js";
import { fits, type Net } from "./stroom.js";
import { measurementZone, type Laag } from "./lagen.js";
import type { Invoer } from "./invoer.js";

/**
 * Hoeveel van een laag er per dag afgaat.
 *
 * Evenredig met het verschil tot verzadiging: bij 50% RV halveert de snelheid
 * tegenover volkomen droge lucht, bij 90% blijft een tiende over.
 */
export function materialRate(refDays: number, rh: number, temperatureFactor: number): number {
  return (100 - rh) / (50 * refDays * temperatureFactor);
}

export interface Fase {
  duration: number;
  temp: number;
  rh: number;
  rates: { side: string; litres: number }[];
  rate: number;
  heaterWater: number;
  extraWater: number;
  ventNet: number;
  condensate: number;
  fuel: number;
  fuelBySource: Record<string, number>;
  heatElectricity: number;
  electricHeatKwhDay: number;
  kwHeat: number;
}

export interface Droging {
  /** de berekende duur in dagen, onafgerond */
  exact: number;
  /** de actieve droogdagen, naar boven afgerond */
  days: number;
  phases: Fase[];
  /** per laag de dag waarop ze haar grens haalt */
  byLayer: [string, number][];
}

/**
 * De droging in fasen.
 *
 * Elke fase loopt tot er een laag klaar is of de verwarming verandert. Binnen
 * een fase wordt het evenwichtspunt in RV gezocht met bisectie en twee
 * tussentijdse pogingen om het nulpunt rechtstreeks te interpoleren — exact op
 * de lineaire fichetrajecten, en nauwkeurig genoeg bij een knik.
 */
export function drying(
  ls: Laag[],
  dryers: Post[],
  initialTemp: number,
  heatChange: { day: number; temp: number; heat: Warmtefase } | null,
  tempStep = 7,
  firstHeat: Warmtefase | null = null,
  extraWater = 0,
  earlyGipsFactor = 1
): Droging | null {
  ls = ls.filter((l) => !l.atGoal);
  const layer = ls.map((l) => ({ l, left: 1, done: 0 })),
    phases: Fase[] = [];
  const split = earlyGipsFactor > 1 + 1e-8 && ls.some((l) => l.side === "wall" && !l.calibrated);
  const early = (x: { l: Laag; left: number }) => split && !x.l.calibrated && x.l.side === "wall" && x.left > 0.5 + 1e-9;
  let elapsed = 0;
  for (let stage = 0; stage < ls.length + (heatChange ? 1 : 0) + Number(split); stage++) {
    const wet = layer.filter((x) => x.left > 1e-8);
    if (!wet.length) break;
    const beforeChange = heatChange && elapsed < heatChange.day - 1e-9;
    const temp = heatChange && !beforeChange ? heatChange.temp : initialTemp;
    const tf = clamp(2 ** ((20 - temp) / tempStep), 0.45, 2.5);
    const heater = heatChange && !beforeChange ? heatChange.heat : firstHeat;
    const water = heater?.water ?? 0;
    const exchange = (rh: number) =>
      heater?.dryMassFlow ? 24 * heater.dryMassFlow * (moistureRatio(vapourPressure(temp, rh)) - heater.outRatio) : 0;
    const supply = (rh: number) => dryers.reduce((a, { d, n }) => a + n * capacity(d, temp, rh), 0) + exchange(rh) - water - extraWater;
    const bands = dryers.map((e) => rhBounds(e.d));
    let lo = Math.max(35, ...bands.map((b) => b[0])),
      hi = Math.min(95, ...bands.map((b) => b[1]));
    if (lo > hi || dryers.some((e) => !positive(capacity(e.d, temp, hi)))) return null;
    const rate = (x: { l: Laag; left: number }, rh: number) => (early(x) ? earlyGipsFactor : 1) * materialRate(x.l.refDays as number, rh, tf);
    const release = (rh: number) => wet.reduce((a, x) => a + rate(x, rh) * (x.l.water as number), 0);
    if (hi < 95 && supply(hi) < release(hi)) return null;

    if (supply(lo) >= release(lo)) hi = lo;
    else if (supply(hi) >= release(hi)) {
      // Interpoleer het nulpunt binnen het laatste interval. Dat is exact op de
      // lineaire fichetrajecten. Verfijn bij een knik of niet-lineaire buitenlucht.
      for (let i = 0; i < 42; i++) {
        if (i === 14 || i === 26) {
          const left = supply(lo) - release(lo),
            right = supply(hi) - release(hi);
          const estimate = lo + ((hi - lo) * -left) / (right - left);
          if (Number.isFinite(estimate) && Math.abs(supply(estimate) - release(estimate)) <= 1e-12 * Math.max(1, release(estimate))) {
            hi = estimate;
            break;
          }
        }
        const mid = (lo + hi) / 2;
        if (supply(mid) >= release(mid)) hi = mid;
        else lo = mid;
      }
    }
    const rh = hi,
      scale = Math.min(1, supply(rh) / release(rh));
    if (!positive(scale)) return null;
    const duration = Math.min(beforeChange ? heatChange.day - elapsed : Infinity, ...wet.map((x) => (early(x) ? x.left - 0.5 : x.left) / (rate(x, rh) * scale)));
    if (!Number.isFinite(duration)) return null;
    const rates = wet.map((x) => ({ side: x.l.side, litres: rate(x, rh) * scale * (x.l.water as number) }));
    elapsed += duration;
    wet.forEach((x) => {
      x.left = Math.max(0, x.left - duration * rate(x, rh) * scale);
      if (x.left <= 1e-8) x.done = elapsed;
    });
    const rateTotal = rates.reduce((a, x) => a + x.litres, 0);
    const totalVapour = rateTotal + water + extraWater;
    const ventNet = Math.min(totalVapour, exchange(rh));
    phases.push({
      duration,
      temp,
      rh,
      rates,
      rate: rateTotal,
      heaterWater: water,
      extraWater,
      ventNet,
      condensate: Math.max(0, totalVapour - ventNet),
      fuel: heater?.fuel ?? 0,
      fuelBySource: heater?.fuelBySource ?? {},
      heatElectricity: heater?.electricity ?? 0,
      electricHeatKwhDay: heater?.electricHeatKwhDay ?? 0,
      kwHeat: heater?.kwHeat ?? 0,
    });
  }
  if (!phases.length || elapsed <= 0 || layer.some((x) => x.left > 1e-8)) return null;
  return { exact: elapsed, days: Math.max(1, Math.ceil(elapsed - 1e-8)), phases, byLayer: layer.map((x) => [x.l.side, x.done]) };
}

export function wallTemperatureIssue(s: Invoer, ls: Laag[]): string {
  if (s.fanWallMode !== "entered" || !ls.some((l) => l.side === "wall" && !l.atGoal)) return "";
  if (!Number.isFinite(s.fanWallTemp) || (s.fanWallTemp as number) < -30 || (s.fanWallTemp as number) > 60)
    return "Vul de gemeten temperatuur van het natte gips in. De invoer moet tussen −30 en 60 °C liggen.";
  if ((s.fanWallTemp as number) <= 0) return "Het natte gips ligt op of onder het vriespunt. Meet de oppervlaktetemperatuur opnieuw zodra het gips is ontdooid.";
  return "";
}

export interface Opstellingsplan extends Droging {
  placementReview: string;
  usedElectricHeat: boolean;
  heatLimit: number | null;
  fuelBySource: Record<string, number>;
  items: Post[];
  kw: number;
  temp: number;
  coverage: number;
  flow: number;
  /** aantal ventilatoren */
  nF: number;
  dayPrice: number | null;
  /** de huur van deze opstelling voor de aangerekende dagen */
  rent: number | null;
  billDays: number;
  fuelLitres: number;
  heaterWater: number;
  kwh: number;
  baseDays?: number;
  riskDays?: number;
  riskGoverns?: boolean;
  heatException?: { count: number; days: number; rent: number };
  powerAllocation?: unknown;
}

/**
 * Eén opstelling doorrekenen: klimaat, droogtijd, stroom en huurprijs.
 *
 * De ruimtebereikcontrole staat vooraan en is hard: de drogers samen moeten het
 * volume van de droogzone dekken, anders is dit geen opstelling maar een hoop.
 */
export function evaluate(
  s: Invoer,
  g: Meetkunde,
  ls: Laag[],
  items: Post[],
  net: Net | null,
  extraWater = 0,
  earlyGipsFactor = 1,
  balanceMemo: Map<string, Droging | null> | null = null,
  diagnostics: Record<string, string> | null = null
): Opstellingsplan | null {
  const of = (k: string) => items.filter((x) => x.d.kind === k),
    sum = <T,>(a: T[], fn: (e: T) => number) => a.reduce((v, e) => v + fn(e), 0);
  const dry = of("droger"),
    fan = of("ventilator"),
    heat = of("kachel");
  if (dry.length && placementConflict(s, g, heat.length > 0)) return null;
  if (s.heatMethod && s.heatMethod !== "volume" && heatLossIssue(s)) return null;
  if (!dry.length || sum(dry, (e) => e.n * (e.d.volume ?? 0)) + 1e-8 < (g.volume as number)) return null;
  if (heat.some(({ d }) => heatFit(d, s)) || ((s.zoneOutdoorFlow as number) > 0 && outdoorIssue(s))) return null;
  const floorHeat = s.under === "ja" && s.floorHeatMode === "vrij";
  const day = s.floorHeatDay ?? 0;
  // Huurwarmte stuurt niet boven het werkgebied van de bouwdrogers in dit pakket.
  const dryLimit = Math.min(...dry.map((e) => tempBounds(e.d)[1]));
  const rentalClimate = heat.length && (s.maxTemp as number) > dryLimit ? { ...s, maxTemp: dryLimit } : s;
  const firstHeat = heatingPhase(floorHeat && day === 0 ? (s.floorHeatTemp as number) : (s.baseTemp as number), rentalClimate, g, heat);
  const temp = firstHeat.temp;
  const next = floorHeat && day > 0 ? heatingPhase(s.floorHeatTemp as number, rentalClimate, g, heat) : null;
  const heatChange = next ? { day, temp: next.temp, heat: next } : null;
  const nF = sum(fan, (e) => e.n),
    flow = sum(fan, (e) => e.n * (e.d.flow as number));
  const coverage = fanCoverage(s, g, fan);
  const kw = sum(items, (e) => e.d.kw * e.n);
  if (!fits(items, net)) return null;
  const key =
    balanceMemo && JSON.stringify([s.baseTemp, s.floorHeatTemp, extraWater, earlyGipsFactor, [...dry, ...heat].map((e) => [e.d.id, e.n])]);
  let result: Droging | null;
  if (balanceMemo?.has(key as string)) result = balanceMemo.get(key as string) as Droging | null;
  else {
    result = drying(ls, dry, temp, heatChange, s.gainBasis === "device" ? Infinity : driver(s, "tempStep"), firstHeat, extraWater, earlyGipsFactor);
    if (balanceMemo && balanceMemo.size < 4096) balanceMemo.set(key as string, result);
  }
  if (!result) return null;
  // De ingevoerde wandtemperatuur is een startmeting. Ook gemengde opstellingen
  // en vaste vergelijkingen moeten bij de start vocht kunnen laten verdampen.
  const first = result.phases[0];
  if (s.fanWallMode === "entered" && first.rates.some((rate) => rate.side === "wall")) {
    if (wallTemperatureIssue(s, ls)) return null;
    if (vapourPressure(s.fanWallTemp as number, 100) - vapourPressure(first.temp, first.rh) <= 1e-9) {
      if (diagnostics)
        diagnostics.wallClimateIssue =
          "Bij de ingevoerde gipstemperatuur van " +
          fmt(s.fanWallTemp as number, 1) +
          " °C kan het vocht in het berekende startklimaat onvoldoende verdampen. Controleer de wandtemperatuur en de werfcondities.";
      return null;
    }
  }
  const fuelBySource: Record<string, number> = {};
  for (const phase of result.phases)
    for (const [source, litres] of Object.entries(phase.fuelBySource)) fuelBySource[source] = (fuelBySource[source] ?? 0) + litres * phase.duration;
  const billDays = bookedDays(result.days);
  const priced = items.every((e) => rentalUnit(e.d, (result as Droging).days) != null);
  const rent = priced ? sum(items, (e) => (rentalUnit(e.d, (result as Droging).days) as number) * e.n) : null;
  const dayPrice = priced ? (rent as number) / billDays : null;
  return {
    ...result,
    placementReview: heat.length ? HEATED_REVIEW : DRYER_REVIEW,
    usedElectricHeat: result.phases.some((p) => p.electricHeatKwhDay > 1e-8),
    heatLimit: rentalClimate !== s ? dryLimit : null,
    fuelBySource,
    items: items.map((x) => ({ ...x })),
    kw,
    temp,
    coverage,
    flow,
    nF,
    dayPrice,
    rent,
    billDays,
    fuelLitres: result.phases.reduce((v, p) => v + p.fuel * p.duration, 0),
    heaterWater: result.phases.reduce((v, p) => v + p.heaterWater * p.duration, 0),
    kwh: 24 * result.exact * sum([...dry, ...fan], (e) => e.n * e.d.kw) + result.phases.reduce((v, p) => v + p.heatElectricity * p.duration, 0),
  };
}

/**
 * Dezelfde opstelling, ook getoetst in het koudescenario.
 *
 * Welk van de twee de termijn bepaalt, hangt van de uitkomst af: het langste
 * telt. Zo valt een werf die kouder blijft dan verwacht niet buiten de
 * berekende huur.
 */
export function evaluatePlan(
  s: Invoer,
  g: Meetkunde,
  ls: Laag[],
  items: Post[],
  net: Net | null,
  balanceMemo: Map<string, Droging | null> | null = null,
  diagnostics: Record<string, string> | null = null
): Opstellingsplan | null {
  s = planningCase(s);
  const base = evaluate(s, g, ls, items, net, 0, 1, balanceMemo, diagnostics);
  if (!base || s.climateRisk !== "range") return base;
  const adverse = evaluate(adverseClimate(s), g, ls, items, net, s.riskWater ?? 0, 1, balanceMemo, diagnostics);
  if (!adverse) return null;
  const riskGoverns = adverse.exact >= base.exact;
  return {
    ...(riskGoverns ? adverse : base),
    baseDays: base.days,
    riskDays: adverse.days,
    usedElectricHeat: base.usedElectricHeat || adverse.usedElectricHeat,
    riskGoverns,
  };
}

/** Een huurkachel die tijdens de berekende droogtijd geen warmte levert, hoort niet in het pakket. */
export function idleRentalHeat(plan: Opstellingsplan): boolean {
  return !plan.usedElectricHeat && !(plan.fuelLitres > 0) && plan.items.some((e) => e.d.kind === "kachel");
}

/**
 * Het geval waarin een bouwdroger zelf voor de luchtbeweging zorgt: één
 * bepleisterde ruimte op één bouwlaag, waar het toestel in die ruimte staat.
 */
export function directDryerRoom(s: Invoer, g: Meetkunde): boolean {
  return (
    (s.fanSizing ?? "auto") === "auto" &&
    s.work === "pleister" &&
    g.rooms === 1 &&
    g.levelCount === 1 &&
    !floorFanMinimum(s, g.distribution[0].name) &&
    g.plaster > 0 &&
    (s.fanRoute ?? (s.roomContact?.route as string)) !== "remote" &&
    ((s.fanDryerEta ?? (s.roomContact?.eta as number) ?? 50) as number) > 0
  );
}

export function hasLocalDryer(s: Invoer, items: Post[]): boolean {
  let map: Record<string, number> = {};
  if (s.dryerRoomChoices?.key) {
    try {
      if (JSON.parse(s.dryerRoomChoices.key)[0] === measurementZone(s)) map = s.dryerRoomChoices.map ?? {};
    } catch {
      /* een bewaarde keuze van een andere werf telt gewoon niet mee */
    }
  }
  return items.some(
    (e) => e.d.kind === "droger" && positive(e.d.airflow) && Array.from({ length: e.n }, (_, i) => i).some((i) => map[e.d.id + "-" + i] !== -1)
  );
}

/** Of deze opstelling één grote droger per bouwlaag zet — de voorkeursopstelling. */
export function preferFloorLarge(s: Invoer, g: Meetkunde, items: Post[]): boolean {
  const levels = g.dryingLevels ?? g.levelCount;
  return (
    levels > 0 &&
    (s.fanRoute ?? (s.roomContact?.route as string)) !== "remote" &&
    !Object.keys(s.dryerRoomChoices?.map ?? {}).length &&
    items.some((e) => e.d.kind === "droger" && e.d.id === "ult" && e.n >= levels)
  );
}

export type { Toestel };
