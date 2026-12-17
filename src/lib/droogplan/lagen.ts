/**
 * De natte lagen: hoeveel water erin zit, welke grenswaarde geldt voor de
 * gekozen afwerking, en hoeveel dagen de referentiedroging duurt.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`target`, `layers`). De
 * grenswaarden zijn planningsdoelen van Vernast met de bron erbij — strenger
 * dan het product toelaat waar de documentatie uiteenloopt. Vernast geeft geen
 * vrijgave: de vloerder of de schilder controleert zelf vóór hij begint.
 */
import { fmt, positive } from "./basis.js";
import { DRIVERS, MATERIALS, SOURCES, driver } from "./kalibratie.js";
import { geometry, type Meetkunde } from "./meetkunde.js";
import type { Invoer } from "./invoer.js";

export interface Grenswaarde {
  value: number;
  unit: string;
  operator: string;
  name: string;
  url?: string;
  conditions?: string;
}

export interface Profiel {
  value: number;
  unit: string;
  operator: string;
  source: string;
  days?: number;
  ref?: number;
  water?: number;
  minAgeDays?: number;
  conditions?: string;
  startSource?: string;
  startMin?: number;
  startMax?: number;
  startWater?: number;
  startDays?: number;
  startRef?: number;
}

export interface Laag {
  side: "floor" | "wall";
  name: string;
  /** de kalenderwachttijd van het afwerksysteem in weken, als harde eis */
  minWeeks: number | null;
  /** dezelfde wachttijd als richtlijn in plaats van eis */
  guideWeeks: number | null;
  calendarName: string;
  customAgeDays: number | null;
  restrictions: string[];
  /** te drogen oppervlakte in m² */
  area: number;
  /** laagdikte in cm */
  thick: number | null;
  goal: Grenswaarde | null;
  spec?: Profiel | null;
  profile?: { water?: number; ref?: number; days?: number } | null;
  measurement?: Record<string, unknown> | null;
  comparable: boolean;
  readingWithin: boolean;
  /** verdampbaar water in liter */
  water: number | null;
  publicTime: boolean;
  startKey: string;
  start: boolean;
  baseline?: Record<string, unknown> | null;
  /** de startmeting haalt de grens al */
  atGoal: boolean;
  calibrated: boolean;
  modelGoal: Grenswaarde | null;
  /** referentieduur in dagen bij 20 °C en 50% RV */
  refDays: number | null;
  coefficient: number;
  baseCoefficient: number;
  timeFactor: number;
  finishScenario: boolean;
  ref: number;
  days: number;
  exponent: number;
  recipe?: Recept | null;
  useRecipe?: boolean;
  equilibrium?: number;
}

export interface Recept {
  issue?: string;
  /** cementpasta in kg/m³ */
  paste?: number;
  /** eindvocht in CM-% */
  equilibrium?: number;
  /** aanmaakwater in liter per m² per cm */
  mixWater?: number;
}

/**
 * De grenswaarde voor deze afwerking.
 *
 * Vloer en muur hebben elk hun eigen bron. Vloerverwarming verstrengt de grens,
 * want de vloer droogt daarna nog na onder een afwerking die geen vocht meer
 * doorlaat.
 */
export function target(s: Invoer, side: "floor" | "wall"): Grenswaarde | null {
  if (side === "wall") {
    if (s.plaster === "gips" && ["verf", "behang", "tegel"].includes(s.wallGoal as string))
      return {
        value: 1,
        unit: "CM-%",
        operator: "<",
        name: "Knauf MP 75 E · Belgische ATG 1617 §7.3",
        url: SOURCES.atg,
        conditions:
          s.wallGoal === "tegel"
            ? "ATG §7.3 geeft algemeen < 1 CM-% en voor tegelwerk maximaal 1 CM-%. De calculator hanteert de strengere grens. Minstens 10 mm in één laag, enkel vlakgezet, passende primer en tegellijm."
            : "Gladgestreken, ook in de diepte voldoende hard. Stem de impregneerlaag af op de afwerking.",
      };
    return null;
  }
  if (s.chape !== "cement") return null;
  const heated = s.under !== "nee";
  if (["hout", "laminaat", "vinyl"].includes(s.floorGoal as string)) {
    const wood = s.floorGoal === "hout";
    return {
      value: heated ? 1.5 : wood ? 1.8 : 2,
      unit: "CM-%",
      operator: "<",
      name: "Vernast-planningsdoel · " + (wood ? "parket" : s.floorGoal === "vinyl" ? "klikvinyl" : "laminaat"),
      url: SOURCES.tkb,
      conditions: wood
        ? "TKB 16 en Quick-Step. Voor één planning gebruiken we 1,8 CM-% onverwarmd en 1,5 CM-% verwarmd. TKB onderscheidt doorsnedemonsters tot 65 mm en monsters uit het onderste deel. Volg de meetdiepte van het gekozen systeem."
        : "TKB 16 en Quick-Step. Klikvinyl ook vergeleken met Moduleo. Gebruik het plaatsingsvoorschrift en registreer de CM-meting.",
    };
  }
  if (s.floorGoal === "tegel")
    return {
      value: 2,
      unit: "CM-%",
      operator: "<",
      name: "Vernast-planningsdoel · klassieke keramische betegeling",
      url: heated ? SOURCES.bostik : SOURCES.schluter,
      conditions:
        "Traditionele opbouw. Voor deze planning minstens 28 dagen oud." +
        (heated ? " Opstart- en afkoelprotocol documenteren." : "") +
        " PCI-systemen kunnen een ruimere grens toelaten.",
    };
  if (s.floorGoal === "hars")
    return {
      value: heated ? 2.5 : 4,
      unit: "CM-%",
      operator: "<",
      name: "Vernast-planningsdoel · hars op sterke cementchape",
      url: SOURCES.bwResin,
      conditions:
        "Buildwise geeft voor een cementdekvloer met hoge sterkte 4,0% zonder en 2,5% met vloerverwarming, met staalname op minstens halve dikte. Vernast plant strikt onder de grens. Controleer sterkte, primer en gekozen systeem. De voorbeeldfiche van Arturo PU2030 vraagt minstens 28 dagen vanaf aanleg.",
    };
  return null;
}

/** De sleutel van de droogzone; toestelposities veranderen hem niet. */
export function measurementZone(s: Invoer): string {
  if (s.scope === "partial")
    return JSON.stringify(["partial", s.height, (s.zones ?? []).map(({ roomId, ...room }) => room)]);
  return JSON.stringify(["whole", s.type, s.area, s.levels, s.height, s.wall, s.ceiling]);
}

export function profileKey(s: Invoer, k: "floor" | "wall"): string {
  const floor = k === "floor",
    goal = floor ? s.floorGoal : s.wallGoal;
  const parts: (string | undefined)[] = floor ? [s.chape, goal, s.under] : [s.plaster, goal];
  if (goal === "ander") parts.push(String((floor ? s.floorSystem : s.wallSystem) ?? "").trim().toLowerCase());
  return parts.join("|");
}

/** Start en opvolging hebben dezelfde fysieke context. Een naam of lijstpositie is geen meetkenmerk. */
export function startReadingKey(s: Invoer, side: "floor" | "wall", area: number, goal: Grenswaarde | null): string {
  const floor = side === "floor",
    partial = s.scope === "partial";
  const parts = partial
    ? (s.zones ?? []).map((r) =>
        JSON.stringify([
          r.roomId,
          r.level || "Gelijkvloers",
          r.area,
          r.length,
          r.width,
          r.height ?? s.height,
          r.airOnly === true,
          floor ? r.slab : [r.wall, r.ceiling, r.run, r.openings, r.lightOther, r.dayRoom || "unknown", r.lightWall || "unknown"],
        ])
      )
    : s.levels.map((f) => JSON.stringify([f.name, f.rooms, f.area, f.knownRoomRuns || ""]));
  // Verschillende optelvolgordes geven minieme afrondingsverschillen in de totale oppervlakte.
  return JSON.stringify([
    "vocht-2",
    s.measurementProjectId,
    s.place ?? "",
    s.jobType,
    s.type,
    partial,
    partial ? null : s.area,
    s.height,
    parts.sort(),
    side,
    profileKey(s, side),
    floor ? s.cd : s.pd,
    floor ? null : s.surface,
    Math.round(area * 1e8) / 1e8,
    goal?.value,
    goal?.unit,
    goal?.operator,
    goal?.name,
  ]);
}

export function validStartCurve(p?: Profiel | null): boolean {
  return (
    !!p &&
    typeof p.startSource === "string" &&
    !!p.startSource.trim() &&
    [p.startMin, p.startMax, p.startWater, p.startDays, p.startRef].every(positive) &&
    (p.startMin as number) >= p.value &&
    (p.startMax as number) >= (p.startMin as number) &&
    (p.startMax as number) <= 100
  );
}

/** IBF BEB 02/2013-A, p. 1–4. Verhoudingen in massadelen, verse dichtheid in kg/m³. */
export function ibfRecipe(mix: { aggregate: number; waterRatio: number; density: number }): Recept {
  const { aggregate, waterRatio, density } = mix;
  if (![aggregate, waterRatio, density].every(positive) || aggregate < 4 || aggregate > 8 || waterRatio < 0.4 || waterRatio > 0.7)
    return { issue: "Vul 4 tot 8 massadelen toeslag, een water-cementfactor van 0,40 tot 0,70 en de verse dichtheid in kg/m³ in." };
  const cement = density / (1 + aggregate + waterRatio);
  const paste = cement * (1 + waterRatio);
  const equilibrium = 0.00225 * paste;
  const [, , , minimum, maximum] = DRIVERS.cementEquilibrium;
  if (equilibrium < minimum || equilibrium > maximum)
    return { issue: "Dit recept valt buiten het instelbereik van de eindfase. Controleer vooral de eenheid van de verse dichtheid." };
  return { paste, equilibrium, mixWater: (cement * waterRatio) / 100 };
}

export function layerRecipe(s: Invoer): Recept | null {
  const mix = s.cementMix;
  if (!mix) return null;
  if (mix.projectId !== s.measurementProjectId || mix.place !== (s.place ?? "") || mix.jobType !== s.jobType)
    return { issue: "Het bewaarde recept hoort bij een andere werf. De gewone materiaalfactor geldt." };
  const estimate = ibfRecipe(mix);
  if (estimate.issue) return estimate;
  if (s.under !== "nee" || !positive(s.cd) || (s.cd as number) < 4 || (s.cd as number) > 8)
    return { ...estimate, issue: "De IBF-schatting geldt voor cementchape zonder vloerverwarming, binnen 4 tot 8 cm. De gewone materiaalfactor geldt." };
  return estimate;
}

/** TKB 10, grafiek 1, reeks B. De laboratoriumcurve dient alleen als vergelijking. */
export function tkbLabDays(cm: number): number | null {
  return [2, 1.8, 1.5].includes(cm) ? Math.pow(4.3 / cm, 1 / 0.409) : null;
}

/**
 * De natte lagen van dit project.
 *
 * Per laag: de oppervlakte, het verdampbare water, de grenswaarde, de
 * referentieduur en de kalenderwachttijd van het afwerksysteem. Een materiaal
 * met de status "onafgewerkt" levert géén laag op — dan is er niets te rekenen
 * en gaat de aanvraag naar maatwerk.
 */
export function layers(s: Invoer, profiles: Record<string, Profiel> = {}): Laag[] {
  const g: Meetkunde = geometry(s),
    list: Laag[] = [];
  if ((g.chape > 0 && s.chape !== "cement") || (g.plaster > 0 && s.plaster !== "gips")) return list;
  for (const side of ["floor", "wall"] as const) {
    const isFloor = side === "floor",
      a = isFloor ? g.chape : g.plaster;
    if (!a) continue;
    const material = MATERIALS[(isFloor ? s.chape : s.plaster) as string],
      thick = (isFloor ? s.cd : s.pd) ?? null,
      spec = profiles[profileKey(s, side)],
      freshProfile = spec && positive(spec.days) && positive(spec.ref) && positive(spec.water) ? spec : null;
    const goal: Grenswaarde | null = spec ? { value: spec.value, unit: spec.unit, operator: spec.operator, name: spec.source } : target(s, side);
    const savedMeasurement = s.measurements?.[side] as Record<string, unknown> | undefined;
    const startKey = startReadingKey(s, side, a, goal);
    const measurement = savedMeasurement?.startKey === startKey && savedMeasurement.key === profileKey(s, side) ? savedMeasurement : null;
    const comparable = !!(
      measurement &&
      ["start", "check"].includes(measurement.role as string) &&
      Number.isFinite(measurement.value) &&
      (measurement.value as number) >= 0 &&
      (measurement.value as number) <= 100 &&
      measurement.applies === true &&
      goal &&
      measurement.unit === goal.unit
    );
    const readingWithin =
      comparable && (goal?.operator === "<" ? (measurement?.value as number) < (goal as Grenswaarde).value : (measurement?.value as number) <= (goal as Grenswaarde).value);
    const standardGoal = target(s, side);
    // Een opvolgmeting toetst het afwerkcriterium. De planning blijft vanaf de bevestigde start.
    const baseline = (measurement?.role === "check" ? measurement.baseline : measurement) as Record<string, unknown> | null;
    const start = !!(
      baseline &&
      baseline.role === "start" &&
      baseline.applies === true &&
      baseline.startKey === startKey &&
      baseline.key === profileKey(s, side) &&
      goal &&
      baseline.unit === goal.unit &&
      Number.isFinite(baseline.value) &&
      (baseline.value as number) >= 0 &&
      (baseline.value as number) <= 100
    );
    const atGoal = start && (goal?.operator === "<" ? (baseline?.value as number) < (goal as Grenswaarde).value : (baseline?.value as number) <= (goal as Grenswaarde).value);
    const calibrated =
      start && !atGoal && validStartCurve(spec) && thick === spec.startRef && (baseline?.value as number) >= (spec.startMin as number) && (baseline?.value as number) <= (spec.startMax as number);
    const profile = calibrated ? { water: spec.startWater as number, ref: spec.startRef as number, days: spec.startDays as number } : freshProfile;
    const stem = isFloor ? "cement" : "gips",
      coefficient = (profile as { water?: number })?.water ?? driver(s, stem + "Water");
    const basis = s.finishBasis ?? "planning";
    const modelGoal = profile ? goal : standardGoal;
    const adjustToGoal = basis === "balance" || (basis === "planning" && (modelGoal as Grenswaarde)?.value < 2);
    const finishScenario = isFloor && !profile && !atGoal && modelGoal?.unit === "CM-%" && s.timeSource !== "public" && adjustToGoal;
    // Differentiële massabalans op natte basis voor de referentiemix, verankerd op 2 CM-%.
    const dryMass = 21.53 * 0.935;
    const delta = finishScenario ? dryMass * (1 / 0.98 - 1 / (1 - (modelGoal as Grenswaarde).value / 100)) : 0;
    const factor = Math.max(0, coefficient + delta);
    const water = atGoal ? 0 : thick ? a * thick * factor : null;
    const recipe = isFloor ? layerRecipe(s) : null;
    const useRecipe = !!(recipe && !recipe.issue && finishScenario && (modelGoal as Grenswaarde).value < 2);
    const equilibrium = useRecipe ? (recipe as Recept).equilibrium : driver(s, "cementEquilibrium");
    let timeFactor = factor / coefficient;
    if (finishScenario && (modelGoal as Grenswaarde).value < 2) {
      // Modelanker van 6,5 uit het verdampbare massadeel van de verse referentiemix.
      // De standaard CM-doelen (vanaf 1,5) liggen boven het instelbare evenwicht (max. 1,4).
      const startMoisture = ((21.53 - dryMass) / 21.53) * 100;
      const logTime = (value: number) => Math.log((startMoisture - (equilibrium as number)) / (value - (equilibrium as number)));
      timeFactor = Math.max(1 + delta, logTime((modelGoal as Grenswaarde).value) / logTime(2));
    }
    // Afzonderlijke kalendervereiste voor het getoonde productsysteem. Een eigen profiel kan bij een ander product horen.
    let minWeeks: number | null = null,
      guideWeeks: number | null = null,
      calendarName = "";
    if (isFloor && positive(thick) && s.floorGoal === "laminaat") {
      guideWeeks = Math.min(thick as number, 4) + 2 * Math.max(0, Math.min(thick as number, 6) - 4) + 4 * Math.max((thick as number) - 6, 0);
      calendarName = "Quick-Step laminaat";
    } else if (isFloor && positive(thick) && s.floorGoal === "hout") {
      guideWeeks = 1.5 * Math.min(thick as number, 6) + 4 * Math.max((thick as number) - 6, 0);
      calendarName = "Quick-Step, uitsluitend bij zwevende plaatsing";
    } else if (isFloor && positive(thick) && s.floorGoal === "vinyl") {
      minWeeks = Math.min(thick as number, 4) + 2 * Math.max((thick as number) - 4, 0);
      calendarName = "Quick-Step Alpha Vinyl";
    } else if (standardGoal && (!isFloor || ["hars", "tegel"].includes(s.floorGoal as string))) {
      // Tegels en hars: vier weken vanaf aanleg, ongeacht de dikte.
      minWeeks = 4;
      calendarName = isFloor ? (s.floorGoal === "hars" ? "Arturo PU2030" : "Conventioneel tegelwerk") : "Knauf MP 75 E";
    }
    const customAgeDays = positive(spec?.minAgeDays) ? (spec?.minAgeDays as number) : null;
    const restrictions: string[] = [];
    if (spec?.conditions) restrictions.push(spec.conditions);
    if (spec && !profile && !atGoal && standardGoal && (spec.unit !== standardGoal.unit || spec.value !== standardGoal.value || spec.operator !== standardGoal.operator)) {
      restrictions.push(
        "De vochtcontrole volgt het eigen criterium. De huur gebruikt de materiaalraming voor de standaardafwerking met planningsgrens " +
          standardGoal.operator +
          " " +
          fmt(standardGoal.value, 2) +
          " " +
          standardGoal.unit +
          "."
      );
    }
    if (
      spec &&
      standardGoal &&
      (spec.unit !== standardGoal.unit || spec.value > standardGoal.value || (spec.value === standardGoal.value && spec.operator !== "<" && standardGoal.operator === "<"))
    ) {
      restrictions.push(
        "Het standaardprofiel voor deze afwerking vraagt " +
          standardGoal.operator +
          " " +
          fmt(standardGoal.value, 2) +
          " " +
          standardGoal.unit +
          ". Controleer het afwijkende eigen criterium bij het gekozen product."
      );
    }
    if (!isFloor && standardGoal?.url === SOURCES.atg) {
      if (s.wallGoal === "tegel" && positive(thick) && (thick as number) < 1) restrictions.push("Dunner dan 10 mm. Deze laag valt buiten het tegelvoorbeeld van ATG 1617.");
      if (s.surface !== "wall" && (g.ceiling as number) > 0 && (thick as number) > 1.5)
        restrictions.push("Het plafond is dikker dan 15 mm. ATG 1617 dekt deze uitvoering van MP 75 E niet.");
      if (s.wallGoal === "tegel" && (thick as number) > 2.5) restrictions.push("Boven 25 mm schrijft dit product twee lagen voor. Het tegelvoorbeeld vereist één laag.");
    }
    const publicTime = s.timeSource === "public" && !profile && (side === "wall" || (positive(thick) && (thick as number) <= 5));
    const days = (profile as { days?: number })?.days ?? (publicTime ? (isFloor ? 50 : 14) : driver(s, stem + "Days"));
    const ref = (profile as { ref?: number })?.ref ?? material.ref,
      exponent = publicTime ? 1 : driver(s, stem + "Exponent");
    list.push({
      side,
      name: material.name,
      minWeeks,
      guideWeeks,
      calendarName,
      customAgeDays,
      restrictions,
      area: a,
      thick,
      goal,
      spec,
      profile,
      measurement,
      comparable,
      readingWithin,
      water,
      publicTime,
      startKey,
      start,
      baseline,
      atGoal,
      calibrated,
      modelGoal,
      refDays: atGoal ? 0 : thick ? days * Math.pow(thick / ref, exponent) * timeFactor : null,
      coefficient: factor,
      baseCoefficient: coefficient,
      timeFactor,
      finishScenario,
      ref,
      days,
      exponent,
      ...(isFloor ? { recipe, useRecipe, equilibrium } : {}),
    });
  }
  return list;
}

/**
 * De wachttijd van het afwerksysteem, in woorden.
 *
 * Dit is géén onderdeel van de huurtermijn: de chape mag al droog gemeten zijn
 * en tóch te jong voor tegels. Het staat naast de berekende huur, zoals in het
 * gereedschap, zodat de klant beide ziet.
 */
export function afwerkKalender(layer: Laag): string {
  const parts: string[] = [];
  if (layer.guideWeeks) parts.push("Richttijd vanaf aanleg · " + fmt(layer.guideWeeks, 2) + " weken (" + layer.calendarName + ")");
  if (layer.minWeeks) parts.push("Minimumleeftijd vanaf aanleg · " + fmt(layer.minWeeks, 2) + " weken (" + layer.calendarName + ")");
  if (layer.customAgeDays) parts.push("Eigen productfiche · minstens " + fmt(layer.customAgeDays, 1) + " dagen vanaf aanleg");
  return parts.join(" · ");
}
