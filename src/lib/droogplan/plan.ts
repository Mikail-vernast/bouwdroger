/**
 * De zoektocht naar het pakket: welke toestellen, hoeveel dagen, welke prijs.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`solve`, `chooseFixedPackage`,
 * `recordSelection`, `projectFanCases`). Dit is geen formule maar een
 * zoektocht: elke combinatie van kachels, ventilatoren en drogers die op de
 * voeding past wordt doorgerekend, en pas daarna kiest `selectCustomerPackage`
 * welke ervan het voorstel wordt.
 *
 * Elke bouwlaag krijgt eigen toestellen — een droger beneden droogt boven niet.
 * Dat zit in `fixedFanMinimum` (minstens één ventilator per niveau) en in
 * `distributeDryers` (een toestel kan alleen een kamer op zijn eigen niveau
 * bedienen).
 */
import { bookedDays, fmt, heeft, offerFloorLimit, offerLimit, positive } from "./basis.js";
import { driver } from "./kalibratie.js";
import {
  HEAT_ENERGY,
  capacity,
  combustion as isCombustion,
  deviceIssue,
  energyOf,
  fanSettings,
  electricHeater,
  groupDryers,
  heaterCount,
  matchesHeatComparison,
  operatingFan,
  realDryers,
  supplyQuantity,
  type Post,
  type Toestel,
} from "./toestellen.js";
import {
  packageGeometry,
  placementConflict,
  safeDryerSeat,
  separateDryZones,
  zoneSurface,
  type Meetkunde,
  type RuimteDetail,
} from "./meetkunde.js";
import {
  adverseClimate,
  climateRiskIssue,
  coldBound,
  electricHeaterLimit,
  heatFit,
  heaterGuideline,
  needsRentalHeat,
  outdoorIssue,
  planningCase,
  plannedHeatHours,
  rentalHeatIssue,
  heatLossWPerK,
} from "./klimaat.js";
import {
  fanCount,
  fanCoverage,
  fanPerLevel,
  fanPlacementByLevel,
  fixedFanMinimum,
  floorFanMinimum,
  labSum,
  roomContactGeometry,
  zoneContactCalc,
  ROOM_CONTACT_INITIAL,
  type ContactInvoer,
  type ContactUitkomst,
} from "./ventilatoren.js";
import { ELECTRIC_REVIEW, fits, netFor, placeElectric, powerSurvey, type Net } from "./stroom.js";
import { layers, measurementZone, type Laag, type Profiel } from "./lagen.js";
import {
  directDryerRoom,
  evaluate,
  evaluatePlan,
  hasLocalDryer,
  idleRentalHeat,
  preferFloorLarge,
  wallTemperatureIssue,
  type Droging,
  type Opstellingsplan,
} from "./droging.js";
import { commercialValues, earlierPackage, selectCustomerPackage, type Kandidaat, type Pakketbeleid, type Pakketsleutel } from "./pakket.js";
import { inputIssue, recordList, type Invoer, type Niveau } from "./invoer.js";

export interface Uitkomst {
  g: Meetkunde;
  ls: Laag[];
  results: Opstellingsplan[];
  tested: number;
  truncated: boolean;
  why: string;
  /** het voorstel binnen de automatische grens */
  business?: Opstellingsplan | null;
  businessBase?: Opstellingsplan | null;
  /** een voorstel voorbij die grens: individuele beoordeling */
  extended?: Opstellingsplan | null;
  extendedBase?: Opstellingsplan | null;
  packageChoices?: Opstellingsplan[];
  speedOptions?: Opstellingsplan[];
  reviewChoices?: Opstellingsplan[];
  offerPolicy?: Pakketbeleid | null;
  /** de technisch snelste opstelling, ook buiten het beleid */
  technicalFast?: Opstellingsplan | null;
  fast?: Opstellingsplan;
  cheap?: Opstellingsplan;
  policyShortest?: number;
  baseGroups?: number;
  fixedTested?: number;
  electricLimited?: boolean;
  largeSite?: boolean;
  placementIssue?: string;
  balanceIssue?: string;
  wallClimateIssue?: string;
  heatIssue?: string;
  moistureHold?: boolean;
  goalsMet?: boolean;
  blockedAir?: boolean;
}

export interface Voorraadvraag {
  available: (plan: Opstellingsplan) => boolean;
  plans: Opstellingsplan[];
}

/**
 * Het pakket voor deze werf.
 *
 * `requireLargePerLevel` en `guidelineOnly` dienen alleen de interne
 * vergelijkingen; `inventory` levert alle geprijsde alternatieven in plaats van
 * één keuze, voor de voorraadcontrole.
 */
export function solve(
  s: Invoer,
  fleet: Toestel[],
  profiles: Record<string, Profiel> = {},
  internalFans: Record<string, string> = {},
  requireLargePerLevel = false,
  guidelineOnly = false,
  inventory: Voorraadvraag | null = null
): Uitkomst {
  const invalid = inputIssue(s) || (!recordList(fleet) ? "Controleer de toestelfiches." : "");
  if (invalid)
    return {
      g: { area: 0, rooms: 0, volume: 0, levelCount: 0, distribution: [], chape: 0, plaster: 0, issue: invalid },
      ls: [],
      results: [],
      tested: 0,
      truncated: false,
      why: invalid,
    };

  const g = packageGeometry(s, fleet),
    ls = layers(s, profiles),
    out: Uitkomst = { g, ls, results: [], tested: 0, truncated: false, why: "" };
  if (!g.issue && ls.some((l) => l.atGoal)) {
    if (ls.some((l) => l.atGoal && (l.measurement?.role as string) === "check" && !l.readingWithin))
      return {
        ...out,
        moistureHold: true,
        why: "De nieuwe meting bevestigt de droge starttoestand niet. Controleer de laag en registreer zo nodig een nieuwe representatieve startmeting.",
      };
    if (s.weather !== "ja" || s.startOK !== "ja" || s.climateRisk === "open" || (s.climateRisk === "range" && positive(s.riskWater)))
      return {
        ...out,
        moistureHold: true,
        why: "Een startmeting haalt de vochtgrens, maar de droogstart, gebouwsluiting of bijkomende vochttoevoer vraagt controle. Bevestig de actuele meettoestand voor een resterende huur.",
      };
    const remaining = ls.filter((l) => !l.atGoal);
    if (!remaining.length)
      return { ...out, goalsMet: true, why: "De representatieve startmetingen voldoen voor alle ingevoerde lagen aan het bevestigde vochtcriterium." };
    const work = remaining[0].side === "floor" ? "chape" : "pleister";
    const active = solve({ ...s, work }, fleet, profiles, internalFans, requireLargePerLevel, guidelineOnly, inventory);
    return { ...active, ls };
  }
  const net = netFor(s);
  // De afzonderlijke voedingsvergelijking rekent doorgaans op een achtergrondthread.
  if (net && (s.heatComparison || inventory)) net.compareSupply = true;
  if (net && inventory) net.exactAllocations = new Map();
  const originalRiskIssue = climateRiskIssue(s);
  const unknownHeat = s.heat === "onbekend" && !(s.climateRisk === "range" && Number.isFinite(coldBound(s)));
  s = planningCase(s);
  if (needsRentalHeat(s)) {
    const preferred = s.hireHeat === "ja" ? s.preferredHeat : null;
    s = { ...s, hireHeat: "ja", requiredHeatType: s.requiredHeatType ?? (preferred && preferred !== "auto" ? preferred : "electric") };
  }
  const floorHeatEnabled = s.under === "ja" && s.floorHeatMode === "vrij";
  const planningClimate = s.climateRisk === "range" ? adverseClimate(s) : s;
  const coldestTemp = floorHeatEnabled
    ? (s.floorHeatDay ?? 0) === 0
      ? (planningClimate.floorHeatTemp as number)
      : Math.min(planningClimate.floorHeatTemp as number, planningClimate.baseTemp as number)
    : (planningClimate.baseTemp as number);
  const heatIssue = rentalHeatIssue(s, coldestTemp);
  const wallIssue = wallTemperatureIssue(s, ls);
  const placementIssue = placementConflict(s, g, !!s.requiredHeatType);
  if (g.issue) out.why = g.issue;
  else if (placementIssue && ls.length && !separateDryZones(s, g)) out.placementIssue = out.why = placementIssue;
  else if (g.area - offerFloorLimit(s) > 1e-8) {
    out.largeSite = true;
    out.why =
      "De te drogen zone is " +
      fmt(g.area, 2) +
      " m². Boven " +
      fmt(offerFloorLimit(s), 2) +
      " m² maakt Vernast een droogplan op maat. We beoordelen de indeling, stroomverdeling en plaatsing voor deze werf.";
  } else if (separateDryZones(s, g))
    out.why = "Een afgesloten ruimte heeft eigen toestellen nodig. Bekijk het voorstel per droogzone. De literraming telt de ingevoerde materialen samen.";
  else if (!ls.length && (g.chape > 0 || g.plaster > 0))
    out.why = "Dit project bevat een materiaal met de status Onafgewerkt. Controleer het materiaal bij de invoer. De totale duur wordt op maat bepaald.";
  else if (!ls.length) out.why = "De gekozen vlakken hebben samen nul te drogen oppervlakte.";
  else if (s.timeSource === "public" && ls.some((l) => !l.profile && l.side === "floor" && (l.thick as number) > 5))
    out.why = "De CFA-richtlijn gaat tot 5 cm cementchape. Kies in het rekenblad het Vernast-model voor een pakketraming bij deze dikte.";
  else if (ls.some((l) => (l.side === "floor" ? s.floorGoal : s.wallGoal) === "ander" && !l.goal))
    out.why = "Registreer het product, de grens en de meetmethode voor de eigen afwerking op het rekenblad. De waterlast blijft zichtbaar.";
  else if (
    ls.some(
      (l) =>
        l.side === "floor" &&
        !l.atGoal &&
        !l.profile &&
        l.recipe?.paste &&
        !l.recipe.issue &&
        positive(l.thick) &&
        l.coefficient > (l.recipe.mixWater as number) + 1e-8
    )
  )
    out.balanceIssue = out.why =
      "De geraamde verdamping is groter dan de hoeveelheid aanmaakwater uit het bevestigde recept. Controleer het recept en de waterfactor vóór de offerte.";
  else if (ls.some((l) => !l.atGoal && l.finishScenario && l.coefficient === 0))
    out.balanceIssue = out.why = "Met deze waterfactor valt het ruimere afwerkdoel buiten de massabalans. Controleer de factor of gebruik een gemeten doelprofiel.";
  else if (ls.some((l) => !positive(l.thick))) out.why = "Vul de ontbrekende laagdikte in voor een termijnberekening.";
  else if (wallIssue) out.wallClimateIssue = out.why = wallIssue;
  else if (heatIssue) out.heatIssue = out.why = heatIssue;
  else if (s.weather !== "ja") out.why = "Bevestig dat de droogzones wind- en waterdicht zijn bij de start.";
  else if (s.startOK !== "ja") out.why = "De werfplanning heeft de droogstart nog niet vrijgegeven. De raming van de waterlast blijft gelden vanaf aanleg.";
  else if (s.zoneOutdoorFlow != null && (!Number.isFinite(s.zoneOutdoorFlow) || s.zoneOutdoorFlow < 0 || s.zoneOutdoorFlow > 100000))
    out.why = "Controleer het gemiddelde buitenluchtdebiet van de zone.";
  else if ((s.zoneOutdoorFlow as number) > 0 && outdoorIssue(s)) out.why = outdoorIssue(s);
  else if (originalRiskIssue) out.why = originalRiskIssue;
  else if (unknownHeat) out.why = "Bevestig de verwarming of kies een expliciet koud scenario met een ondergrens voor de ruimtetemperatuur.";
  else if (!net) out.why = (powerWhy(s) as string) ?? "";
  else if (!net || s.powerType === "geen") out.why = "Vul een beschikbare aansluiting met bekende kringen in. Een verdeelkast voegt zelf geen vermogen toe.";
  if (!out.why && s.requiredHeatType === "review") out.why = "Kies opnieuw een warmtebron op deze bewaarde rekenrij.";
  if (out.why) return out;
  for (const [id, setting] of Object.entries(internalFans)) {
    const fan = fleet.find((d) => d.id === id && d.kind === "ventilator");
    if (!fan || !fanHasSetting(fan, setting)) {
      out.why = "De gekozen interne ventilatorstand is gewijzigd. Kies de stand opnieuw in deze rekenrij.";
      return out;
    }
  }
  const usable = fleet
    .map((d) => supplyQuantity(operatingFan(d, internalFans[d.id]), net as Net))
    .filter((d) => !deviceIssue(d))
    .sort((a, b) => a.id.localeCompare(b.id));
  // Ook twee technisch identieke modellen kunnen verschillende reserveringen hebben.
  const dryers = usable.filter((d) => d.kind === "droger"),
    fan = usable.filter((d) => d.kind === "ventilator");
  const dry = inventory ? dryers : groupDryers(dryers, s.marginFloor);
  const heaterLimit = guidelineOnly ? heaterGuideline(s, g.area) : electricHeaterLimit(s, g.area);
  const source = s.requiredHeatType ?? s.preferredHeat ?? "auto";
  const matching = usable.filter((d) => d.kind === "kachel" && s.hireHeat === "ja" && (source === "auto" || energyMatches(d, source)));
  const heaters = g.rooms === 1 ? [] : matching.filter((d) => !heatFit(d, s) && plannedHeatHours(d, s) > 0);
  if (s.requiredHeatType && !heaters.length) {
    out.why = matching.length
      ? heatFit(matching[0], s) || "De toegestane verwarmingsuren zijn nul. Kies een andere warmtebron of pas de werfplanning aan."
      : "Geen inzetbare verwarming voor " + (heatEnergyLabel(source) ?? "de gekozen bron") + " met een volledige fiche en vrije voorraad.";
    return out;
  }
  const directRoom = directDryerRoom(s, g);
  if (!dry.length || (!fan.length && !directRoom)) {
    out.why = "Er zijn onvoldoende inzetbare drogers of ventilatoren in het assortiment.";
    return out;
  }
  const total = (net as Net).phases.reduce((a, b) => a + b),
    minFans = directRoom ? 0 : fixedFanMinimum(s, g);
  const basics = new Map<string, { items: Post[]; key: Pakketsleutel; plan?: Opstellingsplan }>(),
    bestByDay = new Map<number, Opstellingsplan>(),
    limit = 45000;
  let visits = 0;
  const singleFit = new Map<Toestel, boolean>(),
    balanceMemo = new Map<string, Droging | null>();
  /**
   * Alle combinaties van deze modellen die binnen het resterende vermogen
   * vallen. `stop` snijdt een tak af zodra ze verzadigd is; het bezoekbudget
   * van 450.000 is de harde terugval voor een uitzonderlijk brede vloot.
   */
  function mixes(models: Toestel[], remaining: number, stop: (items: Post[]) => boolean, visit: (items: Post[], kw: number) => void, electricLimit = Infinity): void {
    const items: Post[] = [];
    function walk(i: number, kw: number) {
      if (++visits > 450000) out.truncated = true;
      if (out.truncated) return;
      if (i === models.length || stop(items)) {
        visit(items, kw);
        return;
      }
      const d = models[i];
      if (!singleFit.has(d))
        singleFit.set(
          d,
          (net as Net).site
            ? !!placeElectric([{ d, n: 1 }], net)
            : d.plug === "400"
              ? (net as Net).three && d.kw / 3 <= (net as Net).phases[0] + 1e-8
              : d.kw <= ((net as Net).three ? 2.944 : Math.max(...(net as Net).phases)) + 1e-8
        );
      const individual = singleFit.get(d);
      const powerMax = d.kw === 0 ? (d.stock as number) : Math.min(d.stock as number, Math.floor((remaining - kw + 1e-8) / d.kw));
      const max = individual ? Math.min(powerMax, electricHeater(d) ? electricLimit - heaterCount(items) : Infinity) : 0;
      walk(i + 1, kw);
      for (let n = 1; n <= max && !out.truncated; n++) {
        items.push({ d, n });
        walk(i + 1, kw + n * d.kw);
        const saturated = stop(items);
        items.pop();
        if (saturated) break;
      }
    }
    walk(0, 0);
  }
  // Extra circulatie versnelt in het model uitsluitend de vroege gipsfase.
  const fanSaturated = (items: Post[]) =>
    s.fanSizing === "full" ? fanCoverage(s, g, items) >= 1 - 1e-8 : items.reduce((a, e) => a + e.n, 0) >= Math.max(minFans, directRoom ? 1 : 0);
  const diagnostics: Record<string, string> = {};
  let idleHeatFound = false;
  const prefilterHeat = s.heatComparison && heaterLimit === heaterGuideline(s, g.area);
  const requiredWatts = ((s.maxTemp as number) - coldestTemp) * heatLossWPerK(s, g);
  const heatSaturated = (items: Post[]) =>
    (items.length > 0 || !s.requiredHeatType) &&
    !heaters.some((d) => isCombustion(d) && (d.exhaust === "inside" || d.intake === "fresh")) &&
    items.reduce((a, e) => a + (e.n * (e.d.thermal as number) * plannedHeatHours(e.d, s)) / 24, 0) * 1000 >= requiredWatts;
  function keepCandidate(items: Post[]) {
    if (prefilterHeat && !matchesHeatComparison(s.heatComparison, items)) return;
    if (heaterCount(items) > heaterLimit || (requireLargePerLevel && !preferFloorLarge(s, g, items))) return;
    if (directRoom && !items.some((e) => e.d.kind === "ventilator") && !hasLocalDryer(s, items)) return;
    const o = evaluatePlan(s, g, ls, items, net, balanceMemo, diagnostics);
    if (!o || (s.fanSizing === "full" && o.coverage < 1 - 1e-8)) return;
    // Een droger kan de thermostaat begrenzen. Een latere verwarmingsfase kan ook
    // ná het berekende einde vallen. Controleer dus de werkelijk berekende fasen.
    if (idleRentalHeat(o)) {
      idleHeatFound = true;
      return;
    }
    const values = commercialValues(s, o);
    const key: Pakketsleutel = {
      ...values,
      days: o.days,
      nF: o.nF,
      rent: o.rent,
      floorLarge: preferFloorLarge(s, g, items),
      units: o.items.reduce((sum, e) => sum + e.n, 0),
    };
    // Basisbezetting. Extra ventilatoren worden apart vergeleken op een vaste opstelling.
    const minimum = directRoom && hasLocalDryer(s, items) ? 0 : fixedFanMinimum(s, g);
    const necessary =
      s.fanSizing === "full"
        ? items
            .filter((e) => e.d.kind === "ventilator")
            .every((e) => fanCoverage(s, g, items.filter((x) => x.d.kind === "ventilator").map((x) => (x === e ? { d: x.d, n: x.n - 1 } : x))) < 1 - 1e-8)
        : o.nF === minimum;
    if (necessary) {
      const signature = JSON.stringify(o.items.map((e) => [e.d.id, e.n]));
      if (!basics.has(signature)) basics.set(signature, inventory ? { items: o.items, key, plan: o } : { items: o.items, key });
    }
    const prev = bestByDay.get(o.days);
    const rent = o.rent ?? Infinity,
      previousRent = prev?.rent ?? Infinity;
    if (!prev || rent < previousRent - 1e-7 || ((rent === previousRent || Math.abs(rent - previousRent) < 1e-7) && o.kwh < prev.kwh)) bestByDay.set(o.days, o);
  }
  mixes(
    heaters,
    total,
    heatSaturated,
    (h, hkw) => {
      if ((s.requiredHeatType && !h.length) || (prefilterHeat && !matchesHeatComparison(s.heatComparison, h))) return;
      mixes(fan, total - hkw, fanSaturated, (f, fkw) => {
        if (f.reduce((a, e) => a + e.n, 0) < minFans) return;
        mixes(dry, total - hkw - fkw, () => false, (ds) => {
          if (!ds.length) return;
          if (out.tested >= limit) {
            out.truncated = true;
            return;
          }
          out.tested++;
          keepCandidate([...realDryers(ds), ...f, ...h]);
        });
      });
    },
    heaterLimit
  );
  // Bij een brede, werkelijk uiteenlopende vloot kan het budget binnen één tak
  // opgaan. Geef dan elke droger toch een eigen kandidaat.
  if (out.truncated) {
    const support = fan.slice().sort((a, b) => (a.cost as number) - (b.cost as number) || a.kw - b.kw || a.id.localeCompare(b.id));
    const baseline: Post[] = [];
    let needed = minFans;
    for (const d of support) {
      const n = Math.min(needed, d.stock as number);
      if (n) baseline.push({ d, n });
      needed -= n;
      if (!needed) break;
    }
    if (!needed) {
      const heatOptions: Post[][] = s.requiredHeatType ? [] : [[]];
      for (const d of heaters) heatOptions.push([{ d, n: 1 }]);
      for (const heat of heatOptions) {
        const remaining = total - [...heat, ...baseline].reduce((v, e) => v + e.n * e.d.kw, 0);
        for (const d of dry) {
          if (!positive(d.volume) || !(remaining > 0)) continue;
          const min = Math.max(1, Math.ceil((g.volume as number) / (d.volume as number)));
          const max = Math.min(d.stock as number, Math.floor((remaining + 1e-8) / d.kw));
          if (max < min) continue;
          for (const count of new Set([min, Math.min(min + 1, max), Math.ceil((min + max) / 2), max])) {
            keepCandidate([...realDryers([{ d, n: count }]), ...baseline, ...heat]);
          }
        }
      }
    }
  }
  // Een referentie boven het klantbudget mag alleen het prijsverschil verklaren.
  function referenceOutsideBudget(): Opstellingsplan | null {
    if (s.customerMax == null && s.marginFloor == null) return null;
    const cfg = { ...s, customerMax: null, marginFloor: null, heatComparison: null };
    const reference = solve(cfg, fleet, profiles, internalFans, requireLargePerLevel, true);
    return reference.packageChoices?.[0] ?? reference.business ?? reference.extended ?? null;
  }
  chooseFixedPackage(s, fleet, out, internalFans, basics, net as Net, balanceMemo, referenceOutsideBudget, inventory);
  if (inventory) {
    out.electricLimited = !!(net as Net).electricSearch?.interrupted;
    if (basics.size || out.electricLimited) return out;
  }
  out.results = [...bestByDay.values()].sort((a, b) => a.days - b.days);
  out.fast = out.results[0];
  out.cheap = out.results.filter((p) => Number.isFinite(p.rent)).sort((a, b) => (a.rent as number) - (b.rent as number) || a.days - b.days)[0];
  if (!out.fast && diagnostics.wallClimateIssue) {
    out.wallClimateIssue = out.why = diagnostics.wallClimateIssue;
    return out;
  }
  if (!out.fast && idleHeatFound && s.requiredHeatType) {
    out.heatIssue = out.why =
      "De vereiste huurkachel levert tijdens de berekende droogtijd geen warmte. Controleer de thermostaatgrens, de opstart van de vloerverwarming en het werkgebied van de bouwdrogers.";
    return out;
  }
  if (!out.business && (out.policyShortest as number) > offerLimit(s))
    out.why = "Geen standaardpakket binnen " + offerLimit(s) + " actieve huurdagen voor deze werf. Individuele beoordeling nodig.";
  const startTemps = out.fast
    ? []
    : (s.climateRisk === "range" ? [s, planningClimate] : [s]).map((c) => (floorHeatEnabled && (c.floorHeatDay ?? 0) === 0 ? (c.floorHeatTemp as number) : (c.baseTemp as number)));
  const offRange = startTemps.findIndex((t) =>
    dry.every((d) => {
      const [lo, hi] = [Math.max(d.tmin, d.curve?.t[0] ?? -Infinity), Math.min(d.tmax, d.curve?.t.at(-1) ?? Infinity)];
      return t < lo || t > hi;
    })
  );
  if (offRange >= 0) {
    const t = startTemps[offRange],
      ranges = dry.map((d) => [Math.max(d.tmin, d.curve?.t[0] ?? -Infinity), Math.min(d.tmax, d.curve?.t.at(-1) ?? Infinity)]);
    const lo = Math.min(...ranges.map((r) => r[0])),
      hi = Math.max(...ranges.map((r) => r[1]));
    const autoCold = floorHeatEnabled && (s.floorHeatDay ?? 0) === 0 ? s.autoColdFloor : s.autoColdAir;
    const sourceText = autoCold
      ? "De automatische koudeproef verlaagt de temperatuur van " + fmt(startTemps[0]) + " °C met " + fmt(startTemps[0] - t) + " °C tot " + fmt(t) + " °C. "
      : "Het ingestelde koudere werfscenario rekent met " + fmt(t) + " °C. ";
    const prefix = (offRange ? sourceText : "") + "De inzetbare bouwdrogers werken bij ";
    const advice =
      t < lo
        ? "Voorzie voldoende verwarming om de ruimte binnen het werkgebied te brengen."
        : t > hi
          ? "Controleer de verwachte ruimtetemperatuur en het werkgebied van de gekozen toestellen."
          : "Controleer het werkgebied per toestel.";
    const span = t < lo || t > hi ? "Hun werkgebied loopt van " + fmt(lo) + " tot " + fmt(hi) + " °C. " : "Deze temperatuur valt buiten het werkgebied van elk beschikbaar model. ";
    out.why = prefix + fmt(t) + " °C niet. " + span + advice;
  } else if (!out.fast && dry.some((d) => !positive(d.volume)))
    out.why = "Geen passend pakket met voldoende bevestigd ruimtebereik. Vul bij de bouwdrogers het toepasbare bereik in m³ aan.";
  else if (!out.fast && fan.reduce((v, d) => v + (d.stock as number), 0) < minFans)
    out.why = "De werf vraagt minstens " + minFans + " vaste ventilatoren. De inzetbare voorraad is kleiner.";
  else if (!out.fast && s.fanSizing === "full")
    out.why = "Geen gevonden pakket voldoet tegelijk aan de volledige interne ventilatordekking en de overige werfvoorwaarden. Controleer voorraad, opstelling, stroom en klimaat.";
  else if (!out.fast && s.climateRisk === "range")
    out.why = "Geen pakket gevonden dat in beide werfscenario’s inzetbaar is en voldoende vocht afvoert binnen de ingevoerde toestel-, stroom- en werfgrenzen.";
  else if (!out.fast && (net as Net).site)
    out.why = "Geen passende combinatie voor de vrije kringen, voeding, voorraad en werfvoorwaarden. Controleer ook de bedrijfsstroom en de stekkermaat van de gewenste huurkachel.";
  else if (!out.fast)
    out.why = s.requiredHeatType
      ? "Geen inzetbaar pakket mét de vereiste huurverwarming voor dit volume en de opgegeven stroomvoorziening."
      : "Geen passende combinatie voor dit volume, de beschikbare voorraad en de opgegeven stroomkringen.";
  if (!out.fast && needsRentalHeat(s) && source === "electric")
    out.why += " Voor deze onverwarmde zone is minstens één elektrische huurkachel samen met de droogopstelling vereist.";
  if (!out.business && !out.extended && !out.why && (out.technicalFast?.days as number) > offerLimit(s))
    out.why = "Kortste getoetste vaste opstelling: " + out.technicalFast?.days + " actieve dagen. Voorbij de automatische grens beoordeelt Vernast de werf individueel.";
  if (out.business) {
    const allocation = placeElectric(out.business.items, net, true);
    if (allocation) out.business.powerAllocation = allocation;
    else {
      out.business = null;
      out.businessBase = null;
      out.offerPolicy = null;
      out.why = ELECTRIC_REVIEW;
      out.electricLimited = true;
    }
  }
  if (!out.business) {
    const fast = out.technicalFast;
    // Een ontbrekend langetermijntarief vraagt prijscontrole. Geen financieel advies.
    if (
      !out.extended &&
      (fast?.days as number) > offerLimit(s) &&
      heaterCount((fast as Opstellingsplan).items) <= heaterGuideline(s, g.area) &&
      matchesHeatComparison(s.heatComparison, (fast as Opstellingsplan).items) &&
      (fast as Opstellingsplan).rent == null &&
      s.customerMax == null &&
      s.marginFloor == null
    ) {
      out.extended = fast;
    }
    if (out.extended) {
      const allocation = placeElectric(out.extended.items, net, true);
      if (allocation) out.extended.powerAllocation = allocation;
      else {
        out.extended = null;
        out.extendedBase = null;
        out.offerPolicy = null;
      }
    }
  }
  const advised = out.business ?? out.extended;
  if (!advised && !out.why && out.fast && (s.customerMax != null || s.marginFloor != null))
    out.why = "Geen passend pakket gevonden binnen de ingestelde prijs- en margevoorwaarden. Controleer het budget en de kostprijzen.";
  out.packageChoices = (out.packageChoices ?? []).filter((p) => {
    if (!advised) return false;
    p.powerAllocation ??= placeElectric(p.items, net, true);
    return !!p.powerAllocation;
  });
  out.speedOptions = out.packageChoices.filter((p) => p.days < (advised as Opstellingsplan).days);
  if (advised && !s.heatComparison && !out.truncated) out.reviewChoices = out.packageChoices;
  if ((net as Net).electricSearch?.interrupted) {
    out.electricLimited = true;
    if (!out.business) out.why = ELECTRIC_REVIEW;
  }

  return out;
}

/**
 * Welke kamer welk toestel krijgt.
 *
 * Grote machines eerst, en alleen kamers op de toegewezen bouwlaag komen in
 * aanmerking — een toestel beneden bedient geen verdieping. Binnen een niveau
 * gaat het volgende toestel naar de bouwlaag met de hoogste resterende
 * volume-per-capaciteit, en daar naar de ruimste nog onbelaste kamer.
 */
export function distributeDryers(
  levels: Niveau[],
  units: { capacity: number }[],
  rooms: { level: string; area: number; volume: number }[]
): number[] {
  const floors = levels.map((l) => ({ name: l.name, volume: 0, capacity: 0, indices: [] as number[] }));
  const roomLoads = rooms.map(() => 0),
    seats = units.map(() => -1);
  rooms.forEach((room, i) => {
    const floor = floors.find((l) => l.name === room.level);
    if (floor) {
      floor.indices.push(i);
      floor.volume += room.volume;
    }
  });
  const usable = floors.filter((l) => l.indices.length);
  for (const { unit, index } of units.map((unit, index) => ({ unit, index })).sort((a, b) => b.unit.capacity - a.unit.capacity || a.index - b.index)) {
    if (!usable.length) break;
    const target = usable.reduce((a, b) => {
      if (!a.capacity && !b.capacity) return b.volume > a.volume ? b : a;
      if (!a.capacity || !b.capacity) return a.capacity ? b : a;
      return b.volume / b.capacity > a.volume / a.capacity ? b : a;
    });
    const seat = target.indices.reduce((a, b) => (rooms[b].area / (1 + roomLoads[b]) > rooms[a].area / (1 + roomLoads[a]) ? b : a));
    seats[index] = seat;
    roomLoads[seat]++;
    target.capacity += Math.max(0.001, unit.capacity);
  }
  return seats;
}

/** De plaats van elke droger, met de kamers onder 4 m² overgeslagen. */
export function floorDryerSeats(
  s: Invoer,
  g: Meetkunde,
  units: { capacity: number }[],
  rooms: { level: string; area: number; volume: number; floor?: number }[]
): { index: number; level?: string }[] {
  if (s.work === "both" && g.details && g.plaster > 0 && g.levelCount > 1) {
    let gypsumIndex = 0;
    const wet = (g.details as RuimteDetail[])
      .map((r) => {
        const plaster = (s.surface === "ceiling" ? 0 : r.net) + (s.surface === "wall" ? 0 : r.top);
        return { level: r.level, floor: r.floor, area: r.base + plaster, volume: r.floor * r.h, contact: plaster > 0 ? gypsumIndex++ : -1 };
      })
      .filter((r) => r.area > 0 && safeDryerSeat(r));
    return distributeDryers(g.distribution, units, wet).map((i) => ({ index: wet[i]?.contact ?? -1, level: wet[i]?.level }));
  }
  // Negeer te kleine kamers ook bij gemengd werk en de handmatige plaatsingsproef.
  const allowed = rooms.map((r, i) => ({ r, i })).filter((x) => safeDryerSeat(x.r));
  if (allowed.length < rooms.length) {
    const indices = distributeDryers(
      g.distribution,
      units,
      allowed.map((x) => x.r)
    );
    return units.map((_, i) => ({ index: allowed[indices[i]]?.i ?? -1, level: allowed[indices[i]]?.r.level }));
  }
  const seats =
    g.levelCount > 1
      ? distributeDryers(g.distribution, units, rooms)
      : (fanPlacementByLevel(g.distribution, rooms, units.length, 1, "spread")?.states ?? []).flatMap((states, i) => Array(states[0].n).fill(i) as number[]);
  return seats.map((index) => ({ index, level: rooms[index]?.level }));
}

/** De drogers met hun plaats, inclusief een handmatige keuze die nog bij deze werf hoort. */
export function dryerPlacement(
  s: Invoer,
  g: Meetkunde,
  pkg: Opstellingsplan,
  rooms: { name: string; level: string; area: number; volume: number; floor?: number }[],
  remote: boolean
) {
  const units = pkg.items
    .filter((x) => x.d.kind === "droger")
    .flatMap(({ d, n }) =>
      Array.from({ length: n }, (_, i) => ({ id: d.id + "-" + i, name: d.name + " #" + (i + 1), q: d.airflow ?? null, capacity: capacity(d, 20, 50) || (d.nom as number) || 0 }))
    );
  const flow = rooms.map(() => 0);
  const seats = floorDryerSeats(s, g, units, rooms);
  const key = JSON.stringify([measurementZone(s), rooms.map((r) => [r.name, r.level, r.area]), units.map((d) => d.id)]);
  const overrides = s.dryerRoomChoices?.key === key ? s.dryerRoomChoices.map : {};
  const placement = units.map((unit, i) => {
    const fallback = seats[i]?.index ?? -1,
      idx = remote ? -1 : overrides?.[unit.id] ?? fallback;
    const index = Number.isInteger(idx) && (idx === -1 || safeDryerSeat(rooms[idx])) ? idx : fallback;
    if (index >= 0 && positive(unit.q)) flow[index] += unit.q as number;
    const floor = remote ? null : rooms[index]?.level ?? (overrides?.[unit.id] == null ? seats[i]?.level : null);
    return { ...unit, index, fallback, floor };
  });
  return { flow, units: placement, key, missing: placement.some((u) => u.index >= 0 && !positive(u.q)) };
}

/** De invoer voor de contactberekening van de vroege gipsfase. */
export function earlyGypsumInputs(s: Invoer, g: Meetkunde, ls: Laag[], pkg: Opstellingsplan) {
  const layer = ls.find((x) => x.side === "wall");
  if (!layer || s.plaster !== "gips") return { why: "Voor cementchape ontbreekt een getoetste relatie tussen ventilatorstand en droogtijd." };
  const roomsData = roomContactGeometry(s, g);
  if (!roomsData?.length || roomsData.length > 300) return { why: "Voor deze indeling ontbreekt een kamerberekening." };
  const p = { ...ROOM_CONTACT_INITIAL, ...s.roomContact } as Record<string, unknown>;
  const first = pkg.phases[0],
    airTemp = first.temp,
    rh = first.rh;
  const surfaceGiven = s.fanWallMode === "entered";
  const surfaceTemp = surfaceGiven ? (s.fanWallTemp as number) : airTemp;
  if (surfaceGiven && !Number.isFinite(surfaceTemp)) return { why: "Vul de temperatuur van het natte gips in om de fasewinst te berekenen." };
  const remote = p.route === "remote",
    inletT = remote ? (p.sinkTemp as number) : airTemp,
    inletRh = remote ? (p.sinkRh as number) : rh;
  const dryers = dryerPlacement(s, g, pkg, roomsData, remote);
  const dryerEta = s.fanDryerEta ?? (p.eta as number);
  const doorFan = remote && ["door", "shared"].includes(s.fanAtDoor as string);
  const gross = labSum(
    pkg.items.filter((e) => e.d.kind === "droger"),
    (e) => e.n * capacity(e.d, inletT, inletRh)
  );
  const floorLoad = labSum(
    first.rates.filter((x) => x.side === "floor"),
    (x) => x.litres
  );
  const capacityNet = Math.max(0, gross + first.ventNet - first.heaterWater - first.extraWater - floorLoad - (p.otherLoad as number));
  return {
    dryers,
    p: {
      ...p,
      dryerFlows: dryers.flow,
      dryerEta,
      doorFan,
      sharedDoor: remote && s.fanAtDoor === "shared",
      doorExtra: s.fanExtraExchange,
      area: g.plaster,
      volume: labSum(roomsData, (r) => r.volume),
      rooms: roomsData.length,
      roomsData,
      airTemp,
      surfaceTemp,
      rh,
      fixedWork: true,
      loopReach: null,
      loopSpeed: null,
      layout: "spread",
      waterPerM2: (layer.water as number) / g.plaster,
      ref: (p.ref as number) * (layer.thick as number) ** driver(s, "gipsExponent"),
      capacity: capacityNet,
      exchange: remote ? (p.exchange as number) : undefined,
    } as unknown as ContactInvoer,
    duration: pkg.phases.length > 1 ? first.duration : Infinity,
    floorLoad,
  };
}

/** Dezelfde opstelling met n ventilatoren van dit model, of de reden waarom dat niet kan. */
export function compareFanCount(
  s: Invoer,
  g: Meetkunde,
  ls: Laag[],
  pkg: Opstellingsplan,
  fan: Toestel,
  n: number,
  net: Net | null = netFor(s),
  balanceMemo: Map<string, Droging | null> | null = null
): { plan?: Opstellingsplan; why?: string } {
  const fixed = pkg.items.filter((e) => e.d.kind !== "ventilator");
  if (!Number.isInteger(n) || n < 0 || n > (fan.stock as number)) return { why: "Onvoldoende voorraad" };
  const items = n ? [...fixed, { d: fan, n }] : fixed;
  if (!net || !fits(items, net)) return { why: net?.electricSearch?.last === "unknown" ? ELECTRIC_REVIEW : "Stroomkring te klein" };
  if (n < fixedFanMinimum(s, g) && !(n === 0 && directDryerRoom(s, g) && hasLocalDryer(s, fixed)))
    return { why: n === 0 ? "Vergelijkingsbasis" : "Onder de vereiste vaste bezetting" };
  const plan = evaluatePlan(s, g, ls, items, net, balanceMemo);
  if (!plan) return { why: "Werfvoorwaarden" };
  if (s.fanSizing === "full" && plan.coverage < 1 - 1e-8) return { why: "Onder vereiste dekking" };
  return { plan };
}

export function fanClimateInputs(s: Invoer, g: Meetkunde, ls: Laag[], pkg: Opstellingsplan, fan: Toestel) {
  const inputs = earlyGypsumInputs(s, g, ls, pkg) as ReturnType<typeof earlyGypsumInputs> & {
    minimums?: number[];
    targets?: number[];
    loopKey?: string;
  };
  inputs.minimums = g.distribution.map((level) => floorFanMinimum(s, level.name) ?? 1);
  inputs.targets = fanPerLevel(s, g, fan.flow as number);
  const loopKey = JSON.stringify([
    measurementZone(s),
    g.plaster,
    fan.id,
    fan.flow,
    (inputs as { p?: ContactInvoer }).p?.route,
    s.fanAtDoor ?? "wall",
    (inputs as { dryers?: { units: { id: string; index: number; q: number | null }[] } }).dryers?.units.map((d) => [d.id, d.index, d.q]),
  ]);
  if (s.loopSurvey?.key === loopKey && (inputs as { p?: ContactInvoer }).p) {
    ((inputs as { p: ContactInvoer }).p as ContactInvoer).loopReach = s.loopSurvey.reach;
    ((inputs as { p: ContactInvoer }).p as ContactInvoer).loopSpeed = s.loopSurvey.speed;
  }
  inputs.loopKey = loopKey;
  return inputs;
}

function fixedFanContact(inputs: ReturnType<typeof fanClimateInputs>, g: Meetkunde, fan: Toestel, n: number) {
  const p = (inputs as { p?: ContactInvoer }).p;
  const placement = p ? fanPlacementByLevel(g.distribution, (p.roomsData ?? []) as { level: string; area: number }[], n, fan.flow as number, p.layout, p.dryerFlows, (inputs as { minimums?: number[] }).minimums, (inputs as { targets?: number[] }).targets) : null;
  const c: ContactUitkomst | null = placement ? zoneContactCalc({ ...(p as ContactInvoer), flow: fan.flow as number, fans: n, placementStates: placement.states }) : null;
  const duration = (inputs as { duration?: number }).duration as number;
  const phaseChanges = Number.isFinite(c?.days) && ((c as ContactUitkomst).days as number) > duration + 1e-8 || (!!c && Number.isFinite(c.base) && (c.base as number) > duration + 1e-8);
  if ((inputs as { dryers?: { missing: boolean } }).dryers?.missing && c) {
    c.days = null;
    c.base = null;
    c.gain = null;
    c.reason = "Vul het luchtdebiet van de lokaal geplaatste bouwdroger in op zijn toestelfiche.";
  }
  const validTime = Number.isFinite(c?.days) && !phaseChanges;
  const blocked = c?.days === Infinity || c?.reason?.includes("vriespunt") || Boolean(p?.doorFan && n > 0 && !Number.isFinite(p?.doorExtra));
  return { c, validTime, phaseChanges, placement, blocked };
}

/**
 * Hoeveel ventilatoren van dit model er werkelijk tijd winnen.
 *
 * Elke stap moet minstens `minFanHours` (standaard 24 u) vroeger klaar zijn dan
 * de vorige die zich kwalificeerde, én de meerprijs moet die gewonnen dagen
 * waard zijn. Anders staat er een toestel bij dat de klant betaalt zonder dat
 * het de werf vooruithelpt.
 */
export function projectFanCases(
  s: Invoer,
  g: Meetkunde,
  ls: Laag[],
  pkg: Opstellingsplan,
  fan: Toestel,
  net: Net | null = netFor(s),
  balanceMemo: Map<string, Droging | null> | null = null
) {
  s = planningCase(s);
  const risk = s.climateRisk === "range",
    goal = fanCount(s, g);
  const climates = risk ? [s, adverseClimate(s)] : [s];
  const contexts = climates.map((climate, i) => {
    const extra = i ? s.riskWater ?? 0 : 0;
    const raw = risk ? (evaluate(climate, g, ls, pkg.items, net, extra, 1, balanceMemo) as Opstellingsplan) : pkg;
    return { climate, extra, raw, inputs: fanClimateInputs(climate, g, ls, raw, fan) };
  });
  const display = risk && pkg.riskGoverns ? 1 : 0,
    inputs = contexts[display].inputs;
  const coverageCount = fanPerLevel(s, g, fan.flow as number).reduce((a, b) => a + b, 0);
  const p = (inputs as { p?: ContactInvoer }).p;
  const roomLimit = p?.rooms ?? g.rooms;
  // Vergelijk tot één per natte kamer, de interne norm en wat er nu staat.
  const measuredCount = p?.rooms === 1 ? String(p?.loopReach ?? "").split(";").length : 0;
  const max = Math.min(fan.stock as number, Math.max(roomLimit, coverageCount, pkg.nF, measuredCount, p?.rooms === 1 ? 2 : 0));
  const rows: Record<string, unknown>[] = [];
  for (let n = 0; n <= max; n++) {
    const choice = compareFanCount(s, g, ls, pkg, fan, n, net, balanceMemo);
    if (balanceMemo && !choice.plan) continue;
    const contacts = contexts.map((ctx) => {
      const contact = fixedFanContact(ctx.inputs, g, fan, n);
      const completion = Object.fromEntries(ctx.raw.byLayer).wall;
      if ((ctx.inputs as { p?: ContactInvoer }).p?.route === "remote" && contact.validTime && ((contact.c as ContactUitkomst).days as number) > completion + 1e-8) {
        contact.blocked = true;
        (contact.c as ContactUitkomst).reason =
          "De geraamde overdracht naar de gang duurt voor de eerste helft al langer dan de volledige gipsraming. Controleer het debiet en de retourweg.";
      }
      return contact;
    });
    rows.push({ n, ...choice, ...contacts[display], blocked: contacts.some((x) => x.blocked), contacts });
  }
  const feasible = rows.filter((x) => x.plan && !x.blocked);
  const baseline = feasible[0];
  const timed = feasible.filter((x) => x.validTime);
  const best = timed.reduce<Record<string, unknown> | null>((a, b) => (!a || ((a.c as ContactUitkomst).days as number) > ((b.c as ContactUitkomst).days as number) + 1e-8 ? b : a), null);
  const comparable = feasible.length > 0 && feasible.every((x) => x.validTime);
  let lastQualifying: Record<string, unknown> | null = null;
  const selectable: Kandidaat[] = [];
  for (const row of feasible) {
    let comparableFinish = true;
    const cases = contexts.map(({ climate, extra, raw }, i) => {
      const reference = (baseline.contacts as ReturnType<typeof fixedFanContact>[])[i],
        trial = (row.contacts as ReturnType<typeof fixedFanContact>[])[i];
      const rawPlan = contexts.length === 1 ? (row.plan as Opstellingsplan) : (evaluate(climate, g, ls, (row.plan as Opstellingsplan).items, net, extra, 1, balanceMemo) as Opstellingsplan);
      if (!reference.validTime || !trial.validTime) {
        comparableFinish = false;
        return rawPlan;
      }
      const times = Object.fromEntries(raw.byLayer);
      const earlyDaysSaved = ((reference.c as ContactUitkomst).days as number) - ((trial.c as ContactUitkomst).days as number);
      // Geen kortere projectduur wanneer de chape bepalend is, en evenmin voor een
      // lokale raming die het hele gipstraject van de basis al overschrijdt.
      if (earlyDaysSaved <= 1e-8 || times.floor >= times.wall || ((reference.c as ContactUitkomst).days as number) > times.wall + 1e-8) return rawPlan;
      let low = 1,
        high = ((reference.c as ContactUitkomst).days as number) / ((trial.c as ContactUitkomst).days as number),
        bestPlan = rawPlan;
      // Los de materiaal- en afgiftebalans opnieuw op. Reken hoogstens de
      // afzonderlijk gemodelleerde winst van de vroege fase aan.
      const run = (factor: number) => evaluate(climate, g, ls, (row.plan as Opstellingsplan).items, net, extra, factor, balanceMemo);
      const accept = (plan: Opstellingsplan | null) => plan && plan.exact <= rawPlan.exact + 1e-8 && rawPlan.exact - plan.exact <= earlyDaysSaved + 1e-8;
      const candidate = run(high);
      if (accept(candidate)) return candidate as Opstellingsplan;
      for (let j = 0; j < 14; j++) {
        const mid = (low + high) / 2,
          plan = run(mid);
        if (accept(plan)) {
          low = mid;
          bestPlan = plan as Opstellingsplan;
        } else high = mid;
      }
      return bestPlan;
    });
    const adverseLeads = risk && cases[1].exact >= cases[0].exact;
    row.plan = risk
      ? { ...(adverseLeads ? cases[1] : cases[0]), baseDays: cases[0].days, riskDays: cases[1].days, usedElectricHeat: cases.some((c) => c.usedElectricHeat), riskGoverns: adverseLeads }
      : cases[0];
    row.endDays = (row.plan as Opstellingsplan).days;
    if (comparableFinish) row.endHours = 24 * ((baseline.plan as Opstellingsplan).exact - (row.plan as Opstellingsplan).exact);
    row.economy = commercialValues(s, row.plan as Opstellingsplan);
    row.technicalEligible =
      row === baseline ||
      (comparableFinish &&
        Number.isFinite(baseline.endHours) &&
        (row.endDays as number) < (baseline.endDays as number) &&
        (row.endHours as number) - (baseline.endHours as number) + 1e-8 >= (s.minFanHours ?? 24));
    if (!(row.economy as { eligible: boolean }).eligible) continue;
    if (row !== baseline) {
      const previous = lastQualifying ?? baseline;
      if (
        !comparableFinish ||
        !Number.isFinite(previous.endHours) ||
        (row.endDays as number) >= (previous.endDays as number) ||
        (row.endHours as number) - (previous.endHours as number) + 1e-8 < (s.minFanHours ?? 24)
      )
        continue;
      const worthwhile = (other: Record<string, unknown>) =>
        (s as unknown as { dayValue?: number }).dayValue == null ||
        (other.economy as { total?: number })?.total == null ||
        (row.plan as Opstellingsplan).rent <= (other.plan as Opstellingsplan).rent + 0.005 ||
        (row.economy as { total: number }).total - (other.economy as { total: number }).total <=
          ((other.endDays as number) - (row.endDays as number)) * ((s as unknown as { dayValue?: number }).dayValue ?? 0) + 0.005;
      if (!worthwhile(previous) || !worthwhile(baseline)) continue;
    }
    row.packageEligible = true;
    lastQualifying = row;
    const key = { ...(row.economy as object), rent: (row.plan as Opstellingsplan).rent, days: (row.plan as Opstellingsplan).days } as Pakketsleutel;
    selectable.push({ key, row, count: heaterCount((row.plan as Opstellingsplan).items) });
  }
  const packagePick = (selectCustomerPackage(s, selectable)?.best.row as Record<string, unknown>) ?? null;
  return {
    rows,
    inputs,
    goal,
    coverageCount,
    best: comparable ? best : null,
    packagePick,
    allBlocked: rows.some((x) => x.plan) && !baseline,
    first: baseline,
    max,
  };
}

/**
 * Uit alle basisopstellingen het voorstel kiezen.
 *
 * Bij enkel chape levert extra ventilatorlucht in dit model geen tijdswinst op;
 * dan zijn de basisopstellingen meteen de kandidaten. Met gips erbij wordt per
 * opstelling ook het aantal ventilatoren vergeleken.
 */
function chooseFixedPackage(
  s: Invoer,
  fleet: Toestel[],
  out: Uitkomst,
  internalFans: Record<string, string>,
  basics: Map<string, { items: Post[]; key: Pakketsleutel; plan?: Opstellingsplan }>,
  net: Net,
  balanceMemo: Map<string, Droging | null> | null,
  referenceOutsideBudget: () => Opstellingsplan | null,
  inventory: Voorraadvraag | null
): void {
  const types = fleet
    .filter((d) => d.kind === "ventilator")
    .map((d) => operatingFan(d, internalFans[d.id]))
    .filter((d) => !deviceIssue(d));
  const ordered = [...basics.values()].sort((a, b) => (earlierPackage(a.key, b.key) ? -1 : earlierPackage(b.key, a.key) ? 1 : 0));
  out.baseGroups = ordered.length;
  if (out.ls.every((l) => l.side === "floor")) {
    const first = ordered[0];
    if (first) out.technicalFast = evaluatePlan(s, out.g, out.ls, first.items, net);
    const entries: Kandidaat[] = ordered.filter((c) => c.key.eligible).map((c) => ({ ...c, count: heaterCount(c.items) }));
    out.fixedTested = ordered.length;
    for (const c of entries) out.policyShortest = Math.min(out.policyShortest ?? Infinity, c.key.days);
    const materialize = (c: Kandidaat) => c.plan ?? (evaluatePlan(s, out.g, out.ls, c.items as Post[], net) as Opstellingsplan);
    recordSelection(s, out, entries, materialize, referenceOutsideBudget, inventory, net);
    return;
  }
  out.fixedTested = ordered.length;
  const candidates: Kandidaat[] = [];
  function consider(plan: Opstellingsplan, base: Opstellingsplan, key: Pakketsleutel) {
    if (idleRentalHeat(plan)) return;
    if (
      !out.technicalFast ||
      plan.days < out.technicalFast.days ||
      (plan.days === out.technicalFast.days && (key.total ?? Infinity) < (commercialValues(s, out.technicalFast).total ?? Infinity))
    )
      out.technicalFast = plan;
    if (!key.eligible) return;
    out.policyShortest = Math.min(out.policyShortest ?? Infinity, key.days);
    candidates.push({ key, plan, base, count: heaterCount(plan.items) });
  }
  for (const { items, plan: stored } of ordered) {
    const plan = stored ?? (evaluatePlan(s, out.g, out.ls, items, net, balanceMemo) as Opstellingsplan);
    const original = plan.items.filter((e) => e.d.kind === "ventilator");
    const models = original.length === 0 ? types : original.length === 1 ? [original[0].d] : [];
    let tested = false,
      blockedModels = 0;
    for (const fan of models) {
      const compared = projectFanCases(s, out.g, out.ls, plan, fan, net, balanceMemo);
      if (compared.allBlocked) blockedModels++;
      for (const pick of compared.rows.filter((row) => row.technicalEligible)) {
        const pickPlan = pick.plan as Opstellingsplan;
        const key: Pakketsleutel = {
          ...(pick.economy as object),
          days: pickPlan.days,
          nF: pick.n as number,
          rent: pickPlan.rent,
          floorLarge: preferFloorLarge(s, out.g, pickPlan.items),
          units: pickPlan.items.reduce((sum, e) => sum + e.n, 0),
        } as Pakketsleutel;
        tested = true;
        consider(pickPlan, plan, { ...key, eligible: key.eligible && !!(inventory || pick.packageEligible) });
      }
    }
    if (models.length && blockedModels === models.length) out.blockedAir = true;
    if (!tested && !models.length && !(original.length > 1 && s.roomContact?.route === "remote")) {
      const key: Pakketsleutel = {
        ...commercialValues(s, plan),
        days: plan.days,
        nF: plan.nF,
        rent: plan.rent,
        floorLarge: preferFloorLarge(s, out.g, plan.items),
        units: plan.items.reduce((sum, e) => sum + e.n, 0),
      };
      consider(plan, plan, key);
    }
  }
  recordSelection(s, out, candidates, (c) => c.plan as Opstellingsplan, referenceOutsideBudget, inventory, net);
}

/**
 * De winnaar vastleggen.
 *
 * Een opstelling met méér kachels dan de richtlijn mag alleen winnen wanneer ze
 * tegenover de gewone referentie tegelijk korter én goedkoper is. Daarom wordt
 * die referentie eerst apart bepaald.
 */
function recordSelection(
  s: Invoer,
  out: Uitkomst,
  candidates: Kandidaat[],
  materialize: (c: Kandidaat) => Opstellingsplan,
  referenceOutsideBudget: () => Opstellingsplan | null,
  inventory: Voorraadvraag | null,
  net: Net
): void {
  const normal = heaterGuideline(s, out.g.area);
  let reference: Kandidaat | { count: number; key: Opstellingsplan } | undefined;
  if (candidates.some((c) => c.count > normal)) {
    const usual = candidates.filter((c) => c.count <= normal);
    reference = selectCustomerPackage(s, usual)?.cheapest;
    if (!reference) {
      const plan = referenceOutsideBudget();
      if (Number.isFinite(plan?.rent)) reference = { count: heaterCount((plan as Opstellingsplan).items), key: plan as Opstellingsplan };
    }
    candidates = candidates.filter(
      (c) =>
        c.count <= normal ||
        (reference && c.key.days < ((reference as Kandidaat).key.days as number) && Math.round((c.key.rent as number) * 100) < Math.round(((reference as Kandidaat).key.rent as number) * 100))
    );
  }
  // Dezelfde oppervlaktegrenzen en uitzonderingen gelden voor beide kolommen van de vergelijking.
  if (s.heatComparison) candidates = candidates.filter((c) => matchesHeatComparison(s.heatComparison, (c.items ?? (c.plan as Opstellingsplan).items) as Post[]));
  const build = (c: Kandidaat) => {
    const plan = materialize(c);
    if (c.count > normal)
      plan.heatException = { count: (reference as Kandidaat).count, days: (reference as Kandidaat).key.days, rent: (reference as Kandidaat).key.rent as number };
    return plan;
  };
  // De vervangingskeuze rangschikt zelf, met de afgesproken prijs en termijn.
  // Bewaar hier ook tragere opties en gelijktijdige alternatieven van andere modellen.
  if (inventory) {
    // Toets de kalender pas na de vergelijking met het gebruikelijke aantal
    // kachels. Die referentie kan door haar langere looptijd al bezet zijn.
    const seen = new Set<string>();
    for (const candidate of candidates) {
      const plan = build(candidate);
      if (!plan || !Number.isFinite(plan.rent)) continue;
      const signature = JSON.stringify(plan.items.map((e) => [e.d.id, e.n]).sort(([a], [b]) => String(a).localeCompare(String(b))));
      if (seen.has(signature)) continue;
      seen.add(signature);
      plan.powerAllocation = placeElectric(plan.items, net, true);
      if (plan.powerAllocation && inventory.available(plan)) inventory.plans.push(plan);
    }
    return;
  }
  const selected = selectCustomerPackage(s, candidates);
  if (!selected) return;
  out.packageChoices = selected.frontier.map(build);
  const plan = out.packageChoices[selected.frontier.indexOf(selected.best)];
  if (plan.days <= offerLimit(s)) {
    out.business = plan;
    out.businessBase = selected.best.base ?? plan;
  } else {
    out.extended = plan;
    out.extendedBase = selected.best.base ?? plan;
  }
  out.offerPolicy = { ...selected.policy, count: selected.best.count };
}

/** De samenvatting zoals het rekenblad ze doorgeeft. */
export function sheetOutcome(r: Uitkomst) {
  const pick = r.business ?? r.extended;
  const summary = pick
    ? {
        placementReview: pick.placementReview,
        days: pick.days,
        billDays: pick.billDays,
        heatLimit: pick.heatLimit,
        coverage: pick.coverage,
        baseDays: pick.baseDays,
        riskDays: pick.riskDays,
        riskGoverns: pick.riskGoverns,
        kw: pick.kw,
        rent: pick.rent,
        fuelLitres: pick.fuelLitres,
        fuelBySource: pick.fuelBySource,
        heaterWater: pick.heaterWater,
        byLayer: pick.byLayer,
        phases: pick.phases,
        items: pick.items.map(({ d, n }) => ({ name: d.name, setting: d.setting ?? "", n })),
      }
    : null;
  return {
    g: r.g,
    ls: r.ls,
    why:
      r.why ||
      (!pick && r.blockedAir ? "De vaste opstellingen bieden geen voldoende bevestigd vochtpad binnen de geraamde termijn en het opgegeven klimaat." : "") ||
      (!pick && r.fast ? "Vul ontbrekende kostprijzen in of controleer budget en minimumrendement." : ""),
    electricLimited: Boolean(r.electricLimited),
    truncated: r.truncated || (r.baseGroups as number) > (r.fixedTested as number),
    pick: r.business ? summary : null,
    ...(r.extended && !r.business ? { extended: summary } : {}),
  };
}

// — kleine hulpjes die in het gereedschap inline staan —

function fanHasSetting(fan: Toestel, setting: string): boolean {
  return fanSettings(fan).some((p) => p.setting === setting);
}

function energyMatches(d: Toestel, source: string): boolean {
  return energyOf(d) === source;
}

function heatEnergyLabel(source: string): string | undefined {
  return heeft(HEAT_ENERGY, source) ? HEAT_ENERGY[source] : undefined;
}

function powerWhy(s: Invoer): string | undefined {
  const survey = powerSurvey(s);
  return survey.why;
}
