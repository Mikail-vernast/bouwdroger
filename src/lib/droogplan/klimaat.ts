/**
 * Het werfklimaat: dampdruk, warmteverlies van de droogzone, wat huurverwarming
 * met de ruimtetemperatuur doet, en het koudescenario waartegen elk voorstel
 * ook getoetst wordt.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32. Het projecttype bepaalt hier
 * alleen een planningsaanname over de isolatie — het is geen meting. Daarom
 * blijft een vastgelegde volumefactor altijd expliciet staan.
 */
import { clamp, fmt, heeft, positive } from "./basis.js";
import { HEAT_VOLUME, SEASONS, driver } from "./kalibratie.js";
import { combustion, electricHeater, energyOf, heatHours, type Post, type Toestel } from "./toestellen.js";
import type { Meetkunde } from "./meetkunde.js";
import type { Invoer } from "./invoer.js";

/**
 * Verzadigingsdampdruk maal de relatieve vochtigheid, in kPa.
 *
 * ASHRAE Fundamentals hoofdstuk 1 (SI), vergelijking 6. Voor koude buitenlucht
 * onder het tripelpunt blijft de referentie vloeibaar water (Buck 1996) — anders
 * springt de berekende vochtlast bij vorst.
 */
export function vapourPressure(t: number, rh: number): number {
  if (t < 0.01) return 0.61121 * Math.exp(((18.678 - t / 234.5) * t) / (257.14 + t)) * (rh / 100);
  const k = t + 273.15;
  const logPa =
    -5800.2206 / k +
    1.3914993 -
    0.048640239 * k +
    4.1764768e-5 * k * k -
    1.4452093e-8 * k * k * k +
    6.5459673 * Math.log(k);
  return (Math.exp(logPa) * rh) / 100000;
}

/** Vochtverhouding in kg per kg droge lucht bij 101,325 kPa. */
export function moistureRatio(p: number): number {
  return (0.62198 * p) / (101.325 - p);
}

export function outdoorClimate(s: Invoer): { t: number; rh: number } {
  const ref = SEASONS[s.season as string];
  return { t: s.outdoorTemp ?? ref?.t, rh: s.outdoorRH ?? ref?.rh };
}

export function outdoorIssue(s: Invoer): string {
  const { t, rh } = outdoorClimate(s);
  if (!Number.isFinite(t) || t < -30 || t > 45 || !Number.isFinite(rh) || rh < 0 || rh > 100)
    return "Vul de buitentemperatuur en buiten-RV in op Werf of kies een seizoensreferentie.";
  return "";
}

/** De ondergrens van de ruimtetemperatuur in het koudescenario. */
export function coldBound(s: Invoer): number | null {
  if (s.riskBaseTemp != null) return s.riskBaseTemp;
  if (s.seasonRisk === "ja" && s.heat !== "ja" && SEASONS[s.season as string]) return outdoorClimate(s).t;
  return null;
}

/** Wat er aan een verbrandingstoestel nog bevestigd moet worden vóór het mag meerekenen. */
export function heatFit(d: Toestel, s: Invoer): string {
  if (!combustion(d)) return "";
  if (d.exhaust === "outside" && s.flueOK !== "ja") return "Bevestig op Werf dat de rookgassen buiten de droogzone worden afgevoerd.";
  if (d.exhaust === "inside" && s.directOK !== "ja")
    return "Bevestig op Werf dat direct gestookte verwarming hier volgens de fabrikant mag werken en de ventilatie is beoordeeld.";
  if (d.exhaust === "inside" && !((s.outdoorFlow as number) > 0 && (s.outdoorFlow as number) <= 100000))
    return "Vul op Werf het bevestigde extra buitenluchtdebiet in.";
  if (d.exhaust === "inside" || d.intake === "fresh") return outdoorIssue(s);
  return "";
}

/** De verliescoëfficiënt hoort bij de hele verbonden droogzone, niet bij een losse kamer. */
export function heatZoneKey(s: Invoer): string {
  const partial = s.scope === "partial";
  const parts = partial
    ? (s.zones ?? []).map((r) => [r.roomId, r.level, r.area, r.length, r.width, r.height ?? s.height])
    : (s.levels ?? []).map((l) => [l.name, l.area, l.rooms]);
  return JSON.stringify([
    s.measurementProjectId ?? null,
    s.place ?? "",
    s.jobType,
    s.type,
    partial,
    partial ? null : s.area,
    s.height,
    parts.map((p) => JSON.stringify(p)).sort(),
  ]);
}

export function heatVolumeProfile(s: Invoer): { factor: number; label: string } {
  return heeft(HEAT_VOLUME, s.jobType as string) ? HEAT_VOLUME[s.jobType as string] : HEAT_VOLUME.unknown;
}

export function heatVolumeEstimate(s: Invoer): number {
  return heatVolumeProfile(s).factor;
}

export function heatVolumeFactor(s: Invoer): number {
  return s.heatLoss === undefined ? heatVolumeEstimate(s) : s.heatLoss;
}

/** Het warmteverlies van de droogzone in W/K. */
export function heatLossWPerK(s: Invoer, g: Meetkunde): number {
  if (s.heatMethod === "known") return s.heatWPerK as number;
  if (s.heatMethod === "envelope") {
    // Effectieve ventilatie en infiltratie bij de basistemperatuur, exclusief de
    // extra lucht die een specifieke huurkachel aanvoert. 0,34 Wh/(m³·K).
    return (s.heatEnvelopeArea as number) * (s.heatEnvelopeU as number) + (s.heatBridges as number) + 0.34 * (s.heatAirChanges as number) * (g.volume as number);
  }
  return heatVolumeFactor(s) * (g.volume as number);
}

export function heatLossIssue(s: Invoer): string {
  if (!s.heatMethod || s.heatMethod === "volume") {
    const factor = heatVolumeFactor(s);
    return positive(factor) && factor >= 0.1 && factor <= 10
      ? ""
      : "Controleer het warmteverlies van de droogzone. Vul een waarde van 0,1 tot 10 W/m³/K in.";
  }
  if (s.heatZoneKey != null && s.heatZoneKey !== heatZoneKey(s))
    return "De warmteverliesgegevens horen bij een andere werf of droogzone. Controleer de zonegegevens of kies de raming op basis van het volume.";
  if (s.heatMethod === "known")
    return positive(s.heatWPerK) && (s.heatWPerK as number) <= 1000000 ? "" : "Vul het totale warmteverlies van de droogzone in W/K in.";
  if (s.heatMethod !== "envelope") return "Kies hoe het warmteverlies van de droogzone wordt bepaald.";
  if (!positive(s.heatEnvelopeArea) || (s.heatEnvelopeArea as number) > 100000 || !positive(s.heatEnvelopeU) || (s.heatEnvelopeU as number) > 50)
    return "Controleer de verliesoppervlakte van de gebouwschil en de gemiddelde U-waarde.";
  if (
    !Number.isFinite(s.heatBridges) ||
    (s.heatBridges as number) < 0 ||
    (s.heatBridges as number) > 100000 ||
    !Number.isFinite(s.heatAirChanges) ||
    (s.heatAirChanges as number) < 0 ||
    (s.heatAirChanges as number) > 100
  )
    return "Vul de extra verliezen van de bouwknopen en de effectieve luchtwisseling van deze droogzone in.";
  return "";
}

export function heatLossSummary(s: Invoer, g: Meetkunde): string {
  if (heatLossIssue(s) || !positive(g.volume)) return "Warmteverlies te controleren";
  const source = s.heatLoss === undefined ? heatVolumeProfile(s).label : "vastgelegde volumefactor";
  const outsideRange = s.heatLoss === undefined && (g.volume as number) > 1000 && heatVolumeProfile(s) !== HEAT_VOLUME.unknown;
  const basis =
    s.heatMethod === "known"
      ? "opgegeven voor de zone"
      : s.heatMethod === "envelope"
        ? "gebouwschil en luchtwisseling"
        : "raming bij " + fmt(heatVolumeFactor(s), 3) + " W/m³/K · " + source + (outsideRange ? " · boven 1.000 m³ is dit een extrapolatie" : "");
  return fmt(heatLossWPerK(s, g), 2) + " W/K · " + basis;
}

export function electricHoursLimit(s: Invoer): number {
  return Number.isFinite(s.electricHeatHours) ? clamp(s.electricHeatHours as number, 0, 24) : 12;
}

/** Elektrische huurkachels draaien hoogstens het toegestane aantal uren per dag. */
export function plannedHeatHours(d: Toestel, s: Invoer): number {
  return electricHeater(d) ? Math.min(heatHours(d), electricHoursLimit(s)) : heatHours(d);
}

export interface Warmtefase {
  temp: number;
  fuelBySource: Record<string, number>;
  dryMassFlow: number;
  outRatio: number;
  /** het deel van de dag dat de thermostaat de kachels laat draaien */
  load: number;
  kwHeat: number;
  fuel: number;
  /** liter water per dag uit direct gestookte verwarming */
  water: number;
  electricHeatKwhDay: number;
  electricity: number;
}

/**
 * Wat de huurverwarming met de ruimtetemperatuur doet.
 *
 * De thermostaatgrens knipt de stijging af: `load` is het deel van de dag dat de
 * kachels werkelijk draaien. Een direct gestookt toestel voert zijn
 * verbrandingswater in de zone en brengt buitenlucht mee; dat telt hier als
 * extra vochtlast en als extra ventilatieverlies.
 */
export function heatingPhase(base: number, s: Invoer, g: Meetkunde, heat: Post[]): Warmtefase {
  const sum = (fn: (d: Toestel) => number) => heat.reduce((a, { d, n }) => a + (n * fn(d) * plannedHeatHours(d, s)) / 24, 0);
  const thermal = sum((d) => d.thermal as number),
    direct = heat.some(({ d }) => combustion(d) && d.exhaust === "inside");
  const supplyFlow = heat.reduce((a, { d, n }) => a + (combustion(d) && d.exhaust === "outside" && d.intake === "fresh" ? n * (d.supplyFlow as number) : 0), 0);
  const heaterFlow = (direct ? (s.outdoorFlow as number) : 0) + supplyFlow;
  const flow = heaterFlow + (s.zoneOutdoorFlow ?? 0);
  const outsideAir = outdoorClimate(s),
    outside = flow ? outsideAir.t : base;
  const vapOut = flow ? vapourPressure(outside, outsideAir.rh) : 0;
  const dryMassFlow = (flow * (101.325 - vapOut) * 1000) / (287.05 * (outside + 273.15));
  // De opgegeven basistemperatuur en warmteverliesfactor omvatten de bestaande zoneventilatie.
  const ventLoss = flow ? (dryMassFlow * (heaterFlow / flow) * 1005) / 3600 : 0;
  const loss = heatLossWPerK(s, g),
    roomBase = (base * loss + outside * ventLoss) / (loss + ventLoss);
  const rise = (1000 * thermal) / (loss + ventLoss);
  const load = rise > 0 ? clamp(((s.maxTemp as number) - roomBase) / rise, 0, 1) : 0;
  const temp = load > 0 ? Math.min(s.maxTemp as number, roomBase + rise * load) : roomBase;
  const fuelBySource: Record<string, number> = {};
  for (const { d, n } of heat) {
    if (!combustion(d)) continue;
    const source = energyOf(d);
    fuelBySource[source] = (fuelBySource[source] ?? 0) + n * (d.fuelRate as number) * plannedHeatHours(d, s) * load;
  }
  return {
    temp,
    fuelBySource,
    dryMassFlow,
    outRatio: moistureRatio(vapOut),
    load,
    kwHeat: thermal * load,
    fuel: Object.values(fuelBySource).reduce((a, b) => a + b, 0),
    water: 24 * load * sum((d) => (combustion(d) && d.exhaust === "inside" ? (d.fuelRate as number) * (d.vapour as number) : 0)),
    electricHeatKwhDay: 24 * load * sum((d) => (electricHeater(d) ? d.kw : 0)),
    electricity: 24 * load * sum((d) => d.kw),
  };
}

/**
 * Het planningsscenario waartegen élk voorstel ook getoetst wordt.
 *
 * Voor bestaande projecten geldt de proef vanaf de verwachte aanhoudende
 * temperatuur: standaard één graad lager dan opgegeven. Zo valt een werf die in
 * de praktijk kouder blijft niet buiten de berekende termijn.
 */
export function planningCase(s: Invoer): Invoer {
  if (s.climateRisk === "open" || s.probeReady) return s;
  const explicit = s.climateRisk === "range";
  const drop = s.coldDrop ?? 1;
  const base = explicit ? coldBound(s) : null;
  const floor = explicit ? s.riskFloorTemp : null;
  return {
    ...s,
    probeReady: true,
    climateRisk: "range",
    autoColdAir: base == null,
    autoColdFloor: floor == null,
    riskBaseTemp: Math.min(s.baseTemp as number, base ?? (s.baseTemp as number) - drop),
    riskFloorTemp: Math.min(s.floorHeatTemp ?? 20, floor ?? (s.floorHeatTemp ?? 20) - drop),
    riskWater: explicit ? s.riskWater ?? 0 : 0,
  };
}

export function climateRiskIssue(s: Invoer): string {
  if (s.climateRisk === "open")
    return "De vochttoevoer of het werfklimaat is nog onbeheerst. Voor deze werf is de huurtermijn open. Herbereken zodra de oorzaak en de omstandigheden gekend zijn.";
  if (s.climateRisk !== "range") return "";
  const floorHeat = s.under === "ja" && s.floorHeatMode === "vrij";
  const temperatures = [coldBound(s), ...(floorHeat ? [s.riskFloorTemp] : [])];
  if (
    temperatures.some((t) => t != null && (!Number.isFinite(t) || (t as number) < -20 || (t as number) > 30)) ||
    (s.riskWater != null && (!Number.isFinite(s.riskWater) || s.riskWater < 0 || s.riskWater > 10000))
  )
    return "Controleer de ondergrenzen in °C en de bijkomende vochtlast in L/d.";
  if (!temperatures.some((t) => Number.isFinite(t)) && !positive(s.riskWater))
    return "Vul voor het werfrisico een aanhoudende lagere ruimtetemperatuur of een geraamde bijkomende vochtlast in. Bij onbekende invloed kies je een open termijn.";
  return "";
}

export function adverseClimate(s: Invoer): Invoer {
  const lower = (base: number, value: number | null | undefined) => (value == null ? base : Math.min(base, value));
  return { ...s, baseTemp: lower(s.baseTemp as number, coldBound(s)), floorHeatTemp: lower(s.floorHeatTemp as number, s.riskFloorTemp) };
}

/** Een onverwarmde werf krijgt verplicht huurverwarming mee, tenzij de vloerverwarming al draait. */
export function needsRentalHeat(s: Invoer): boolean {
  const floorActive = s.under === "ja" && s.floorHeatMode === "vrij" && !((s.floorHeatDay as number) > 0);
  return s.heat === "nee" && !floorActive && !s.compareWithoutHeat;
}

/** Eén kachel tot 80 m², twee tot 160 m², daarboven hoogstens drie. */
export function heaterGuideline(s: Invoer, area: number): number {
  return area <= driver(s, "heatAreaOne") ? 1 : area <= driver(s, "heatAreaTwo") ? 2 : 3;
}

/**
 * Hoeveel elektrische huurkachels er hoogstens mee mogen.
 *
 * Bij een onverwarmde start mag er één extra bij — maar alleen als het hele
 * pakket op dezelfde voeding daardoor goedkoper én sneller wordt dan de beste
 * gewone opstelling. Die vergelijking gebeurt in `recordSelection`.
 */
export function electricHeaterLimit(s: Invoer, area: number): number {
  const normal = heaterGuideline(s, area);
  return needsRentalHeat(s) ? Math.min(3, normal + 1) : normal;
}

export function rentalHeatIssue(s: Invoer, coldestTemp: number): string {
  const floor = s.under === "ja" && s.floorHeatMode === "vrij";
  const day = s.floorHeatDay ?? 0;
  if (floor && (!Number.isInteger(day) || day < 0 || day > 365 || !Number.isFinite(s.floorHeatTemp) || (s.floorHeatTemp as number) < 5 || (s.floorHeatTemp as number) > 30))
    return "Controleer de startdag en de verwachte ruimtetemperatuur met vloerverwarming.";
  if ((!floor || day > 0) && !Number.isFinite(s.baseTemp)) return "Vul de verwachte ruimtetemperatuur vóór de huurverwarming in.";
  const lossIssue = heatLossIssue(s);
  if (lossIssue) return lossIssue;
  if (s.hireHeat === "ja" && (!Number.isFinite(s.maxTemp) || (s.maxTemp as number) < -20 || (s.maxTemp as number) > 35))
    return "Vul een thermostaatgrens voor de huurverwarming in van −20 tot 35 °C.";
  if (s.requiredHeatType !== "electric") return "";
  if (!electricHoursLimit(s)) return "De toegestane verwarmingsuren zijn nul. Controleer de verwarmingsuren voor deze droogzone.";
  if ((s.maxTemp as number) <= coldestTemp)
    return (
      "De vereiste huurkachel levert bij een thermostaatgrens van " +
      fmt(s.maxTemp as number, 2) +
      " °C geen warmte. De laagste geraamde ruimtetemperatuur is " +
      fmt(coldestTemp, 2) +
      " °C. Controleer de verwarming en de thermostaatgrens vóór de prijsberekening."
    );
  return "";
}
