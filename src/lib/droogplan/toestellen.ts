/**
 * De toestelfiches en wat je ermee rekent: capaciteit bij een klimaat,
 * bedrijfsstroom, ventilatorstanden en de controle of een fiche volledig is.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32. De dagtarieven hieronder horen
 * gelijk te lopen met wat het portaal publiceert in `src/data/tarieven.ts`;
 * `src/test/droogplanTarieven.test.ts` faalt zodra ze uiteenlopen. Pas een
 * tarief dus aan in het portaal, niet hier.
 */
import { clamp, heeft, interp, positive } from "./basis.js";
import { DRIVERS } from "./kalibratie.js";

export type Soort = "droger" | "ventilator" | "kachel" | "specialist";

export interface FicheCurve {
  t: number[];
  rh: number[];
  /** per temperatuur een rij liters, één waarde per RV-kolom */
  l: number[][];
}

export interface Ventilatorstand {
  setting: string;
  flow: number;
  kw: number;
  exitSpeed?: number | null;
  outletArea?: number | null;
  powerBound?: boolean;
  context?: string;
}

export interface Toestel {
  id: string;
  name: string;
  kind: Soort;
  /** vrije voorraad; `null` bij een toestel dat op de voeding gepland wordt */
  stock: number | null;
  /** netopname in kW */
  kw: number;
  /** dagtarief in euro, exclusief btw */
  cost: number | null;
  plug: "230" | "400" | "geen";
  active: boolean;
  origin?: string;
  article?: string;
  /** bouwdroger: liters per 24 u bij 30 °C en 80% RV */
  nom?: number;
  /** bouwdroger: een tweede fichepunt bij 20 °C en 60% RV */
  cap20?: number;
  /** bouwdroger: het toepasbare ruimtebereik in m³ */
  volume?: number;
  /** bouwdroger en ventilator: luchtverplaatsing in m³/u */
  airflow?: number;
  flow?: number | null;
  setting?: string;
  tmin: number;
  tmax: number;
  rhmin?: number;
  rhmax?: number;
  curve?: FicheCurve | null;
  points?: [number, number, number][];
  otherSettings?: Ventilatorstand[];
  exitSpeed?: number | null;
  outletArea?: number | null;
  powerBound?: boolean;
  /** kachel: warmtevermogen in kW */
  thermal?: number;
  /** kachel: vollasturen per dag */
  hours?: number;
  energy?: string;
  heatType?: string;
  /** verbrandingstoestel: liter brandstof per uur */
  fuelRate?: number | null;
  /** verbrandingstoestel: liter water per liter brandstof */
  vapour?: number;
  exhaust?: string;
  intake?: string;
  supplyFlow?: number;
  /** elektrische kachel die per vrije kring gepland wordt in plaats van uit voorraad */
  planBySupply?: boolean;
  /** bedrijfsstroom uit de fiche in ampère */
  runA?: number | null;
  planA?: number | null;
  connectorA?: number;
  /** rekent volgens de pakketstaffel in plaats van per dag */
  packageHeatRate?: boolean;
  weekRates?: (number | null)[];
  /** eigen kostprijs per dag, voor de margecontrole */
  ownCost?: number;
  /** samengevoegde modellen met dezelfde fiche maar een ander tarief */
  group?: Toestel[];
}

/**
 * De vloot zoals het gereedschap ze kent.
 *
 * De drie bouwdrogers dragen hun fichepunt bij 30 °C / 80 % RV (`nom`) en hun
 * toepasbare ruimtebereik (`volume`). Dat bereik is wat de toestelkeuze stuurt:
 * de drogers samen moeten het volume van de droogzone dekken.
 */
export const FLEET: Toestel[] = (
  [
    { id: "boost", name: "Boost · TTK 170 S", kind: "droger", airflow: 580, stock: 14, kw: 0.6, nom: 35.5, volume: 225, cost: 9, plug: "230", active: true },
    { id: "perf", name: "Performance · TTK 350 S", kind: "droger", airflow: 490, stock: 9, kw: 1.4, nom: 63.5, volume: 450, cost: 12, plug: "230", active: true },
    {
      id: "ult",
      name: "Ultimate · TTK 650 S",
      kind: "droger",
      airflow: 925,
      stock: 4,
      kw: 2.1,
      nom: 88,
      volume: 735,
      cost: 16,
      plug: "230",
      active: true,
      origin:
        "Trotec S-serie rev. 013 · 88 L/24 u bij 30 °C / 80% RV. Voorlopig pakkettarief op basis van Vernast Ultimate afhaalprijs € 16/dag excl. btw.",
    },
    { id: "high", name: "Highflow · TTV 4500", kind: "ventilator", setting: "Stand 3", stock: 14, kw: 0.25, flow: 5300, cost: 4, plug: "230", active: true },
    {
      id: "turbo",
      name: "Turboflow · radiaal",
      kind: "ventilator",
      article: "1510003031",
      setting: "Stand 3",
      stock: 8,
      kw: 1.05,
      runA: 5.2,
      flow: 2250,
      exitSpeed: 10,
      cost: 5,
      plug: "230",
      active: true,
      origin: "Trotec TFV 30 S · handleiding 010. Vermogen en bedrijfsstroom op maximale stand.",
    },
    {
      id: "heat33",
      name: "Trotec TEH 30 T · 3,3 kW",
      article: "1410000205",
      kind: "kachel",
      energy: "electric",
      planBySupply: true,
      stock: null,
      kw: 3.3,
      thermal: 3.3,
      runA: 15,
      cost: 4,
      plug: "230",
      active: true,
      origin: "Trotec TEH 30 T · art. 1410000205 · fabrieksfiche 3,3 kW en 15 A. Voorlopig Vernast-dagtarief per toestel.",
    },
    {
      id: "heat25",
      name: "Trotec TEH 20 T · 2,5 kW",
      article: "1410000203",
      kind: "kachel",
      energy: "electric",
      planBySupply: true,
      stock: null,
      kw: 2.5,
      thermal: 2.5,
      runA: 11.4,
      cost: 3,
      plug: "230",
      active: true,
      origin: "Trotec TEH 20 T · art. 1410000203 · fabrieksfiche 2,5 kW en 11,4 A. Voorlopig Vernast-dagtarief per toestel.",
    },
    { id: "hp30", name: "Heatpower 30", kind: "kachel", stock: 0, kw: 30, thermal: 30, cost: 12, plug: "400", active: false },
    { id: "hb20", name: "Heatboost 20", kind: "kachel", stock: 0, kw: 20, thermal: 20, cost: 9, plug: "400", active: false },
    { id: "rev", name: "Revolution", kind: "specialist", stock: 1, kw: null, cost: 25, plug: "230", active: false },
    {
      id: "diesel-invullen",
      name: "Dieselheater · fiche invullen",
      kind: "kachel",
      energy: "diesel",
      stock: 0,
      kw: null,
      cost: null,
      thermal: null,
      exhaust: "",
      fuelRate: null,
      plug: "230",
      active: false,
    },
  ] as unknown as Toestel[]
).map((d) => ({
  ...d,
  origin:
    d.origin ??
    (d.id === "diesel-invullen"
      ? ""
      : d.id === "high"
        ? "TTV 4500 art. 1.510.000.010 · Belgische productpagina · stand 3. Controleer de revisie op de werf."
        : ["boost", "perf", "ult"].includes(d.id)
          ? "Portaal v94 en Trotec S-serie, controleer toestelrevisie"
          : "Portaal v94"),
  tmin: 5,
  tmax: 32,
  ...(d.kind === "droger" ? { rhmin: 30, rhmax: 90 } : {}),
  curve: null,
}));

/**
 * De twee Trotec-revisies van de S-serie.
 *
 * Beide revisies geven per toestel één ontvochtigingspunt bij 30 °C en 80 % RV.
 * De maxima in de handleiding zijn géén tweede meetconditie — wie ze zo leest,
 * krijgt een curve die bij hoge RV te veel liters belooft.
 */
export const TTK_REVISIONS: Record<string, { nom: Record<string, number>; rhmin: number; source: string }> = {
  "013": {
    nom: { boost: 35.5, perf: 63.5, ult: 88 },
    rhmin: 30,
    source: "https://de.trotec.com/fileadmin/downloads/Entfeuchtung/TTK140S-170S-350S-650S/TRT-BA-TTK140S-170S-350S-650S-TC-013-EN.pdf#page=18",
  },
  "010": {
    nom: { boost: 40, perf: 55, ult: 91 },
    rhmin: 50,
    source: "https://uk.trotec.com/fileadmin/downloads/Entfeuchtung/TTK140S-170S-350S-650S/TRT-BA-TTK140S-170S-350S-650S-TC-010-EN.pdf#page=18",
  },
};

export const TTV_REVISIONS: Record<string, { flow: number[]; kw: number }> = {
  "008": { flow: [2300, 3450, 5300], kw: 0.25 },
  "010": { flow: [2000, 3700, 5100], kw: 0.246 },
};

/** Bedrijfsstroom per bouwdroger in ampère, uit de fabrieksfiche. */
export const RUN_REFERENCE: Record<string, number> = { boost: 2.8, perf: 6.1, ult: 9.5 };

/** Een kring wordt tot 80% van haar beveiliging belast. */
export const POWER_RESERVE = 0.8;

export function ttkModel(d: Toestel): string | null {
  if (d.kind !== "droger") return null;
  const match = /\bTTK\s*(170|350|650)\s*S\b/i.exec(d.name);
  return match ? ({ "170": "boost", "350": "perf", "650": "ult" } as Record<string, string>)[match[1]] : null;
}

export function ttkReference(d: Toestel, revision: string) {
  const model = ttkModel(d);
  if (!model || !heeft(TTK_REVISIONS, revision)) return null;
  const spec = TTK_REVISIONS[revision],
    base = FLEET.find((device) => device.id === model) as Toestel;
  return {
    nom: spec.nom[model],
    airflow: base.airflow,
    kw: base.kw,
    runA: RUN_REFERENCE[model],
    plug: "230",
    tmin: 5,
    tmax: 32,
    rhmin: spec.rhmin,
    rhmax: 90,
    origin: "Trotec S-serie rev. " + revision + " · p. 18 · 30 °C / 80% RV",
  };
}

export function ttkRevision(d: Toestel): string | null {
  const model = ttkModel(d);
  if (!model) return null;
  return (
    Object.keys(TTK_REVISIONS).find((key) => {
      const spec = TTK_REVISIONS[key];
      return d.nom === spec.nom[model] && d.tmin === 5 && d.tmax === 32 && d.rhmin === spec.rhmin && d.rhmax === 90;
    }) ?? null
  );
}

/** Losse fichepunten kunnen verschillende temperaturen en RV-waarden hebben. */
export function pointsFor(d: Toestel): [number, number, number][] {
  const points: [number, number, number][] = [...((d.points ?? []) as [number, number, number][])];
  if (positive(d.nom)) points.push([30, 80, d.nom as number]);
  if (positive(d.cap20)) points.push([20, 60, d.cap20 as number]);
  return points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

export function validPoints(d: Toestel): boolean {
  if (!Array.isArray(d.points) || d.points.length > 100 || d.points.some((p) => !Array.isArray(p) || p.length !== 3 || !p.every(Number.isFinite)))
    return false;
  const a = pointsFor(d);
  return (
    a.some((p) => p[2] > 0) &&
    a.every(
      ([t, h, q], i) =>
        t >= d.tmin && t <= d.tmax && h >= (d.rhmin ?? 35) && h <= (d.rhmax ?? 95) && q >= 0 && q <= 10000 && (!i || a[i - 1][0] !== t || (h > a[i - 1][1] && q >= a[i - 1][2]))
    )
  );
}

/**
 * Hoe de capaciteit meebeweegt met temperatuur en luchtvochtigheid, tegenover
 * het fichepunt bij 30 °C en 80 % RV. Bij 20 °C blijft 62% over, bij 60 % RV 65%.
 * Daarom verdwijnt er geen vaste "benuttingsgraad" in deze berekening: de
 * herleiding zit in deze twee curves.
 */
export const tempIndex = (t: number): number => interp([5, 10, 15, 20, 25, 30, 35], [0.17, 0.3, 0.45, 0.62, 0.8, 1, 1.08], t);
export const humidIndex = (rh: number): number => interp([35, 40, 50, 60, 70, 80, 90], [0.27, 0.34, 0.48, 0.65, 0.82, 1, 1.15], rh);

export function rowsAt(d: Toestel): { t: number; h: number[]; q: number[] }[] {
  const rows: { t: number; h: number[]; q: number[] }[] = [];
  for (const [t, h, q] of pointsFor(d)) {
    if (!rows.length || (rows.at(-1) as { t: number }).t !== t) rows.push({ t, h: [], q: [] });
    const row = rows.at(-1) as { h: number[]; q: number[] };
    row.h.push(h);
    row.q.push(q);
  }
  return rows;
}

export function rhBounds(d: Toestel): [number, number] {
  return [Math.max(d.rhmin ?? 35, d.curve?.rh[0] ?? 0), Math.min(d.rhmax ?? 95, d.curve?.rh.at(-1) ?? 100)];
}

export function tempBounds(d: Toestel): [number, number] {
  return [Math.max(d.tmin, d.curve?.t[0] ?? -Infinity), Math.min(d.tmax, d.curve?.t.at(-1) ?? Infinity)];
}

/** Liters per 24 u bij dit inlaatklimaat; nul buiten het werkgebied van de fiche. */
export function capacity(d: Toestel, t: number, rh: number): number {
  const [lo, hi] = rhBounds(d);
  if (!Number.isFinite(t) || !Number.isFinite(rh) || t < d.tmin || t > d.tmax || rh < lo || rh > hi) return 0;
  if (d.curve) {
    const g = d.curve;
    if (t < g.t[0] || t > (g.t.at(-1) as number)) return 0;
    return interp(
      g.t,
      g.l.map((row) => interp(g.rh, row, rh)),
      t
    );
  }
  if (!d.points?.length && !positive(d.cap20)) return positive(d.nom) ? (d.nom as number) * tempIndex(t) * humidIndex(rh) : 0;
  const rows = rowsAt(d);
  if (!rows.length) return 0;
  const value = (row: { h: number[]; q: number[] }) => {
    const edge = clamp(rh, row.h[0], row.h.at(-1) as number);
    return (interp(row.h, row.q, edge) * humidIndex(rh)) / humidIndex(edge);
  };
  const edge = clamp(t, rows[0].t, (rows.at(-1) as { t: number }).t);
  return (
    (interp(
      rows.map((r) => r.t),
      rows.map(value),
      edge
    ) *
      tempIndex(t)) /
    tempIndex(edge)
  );
}

/** Waarop de getoonde capaciteit steunt — een fichepunt, interpolatie of een raming. */
export function capacityBasis(d: Toestel, t: number, rh: number): string {
  const [minT, maxT] = tempBounds(d),
    [minRh, maxRh] = rhBounds(d);
  if (!Number.isFinite(t) || !Number.isFinite(rh)) return "Onbekend inlaatklimaat";
  if (t < minT || t > maxT || rh < minRh || rh > maxRh) return "Buiten werkgebied";
  if (d.curve) return d.curve.t.includes(t) && d.curve.rh.includes(rh) ? "Eigen matrixpunt" : "Interpolatie in eigen matrix";
  const rows = rowsAt(d),
    row = rows.find((r) => r.t === t);
  if (!rows.length) return "Geen fichepunt";
  const revision = ttkRevision(d);
  if (row && row.h.includes(rh)) return revision && t === 30 && rh === 80 ? "Trotec · rev. " + revision + " · fichepunt" : "Ingevoerd meetpunt";
  const covered = (r?: { h: number[] }) => !!r && r.h[0] <= rh && (r.h.at(-1) as number) >= rh;
  if (row ? covered(row) : covered(rows.filter((r) => r.t < t).at(-1)) && covered(rows.find((r) => r.t > t)))
    return "Interpolatie tussen fichepunten";
  return "Raming met Vernast-curve" + (revision ? " · basis rev. " + revision : "") + (revision && t < 11 ? " · ontdooiduur kan variëren" : "");
}

/** Of een eigen capaciteitsmatrix leesbaar is: oplopende assen, volledige rijen. */
export function readableGrid(g?: FicheCurve | null): boolean {
  if (!g || !Array.isArray(g.t) || !Array.isArray(g.rh) || !Array.isArray(g.l) || g.t.length < 2 || g.rh.length < 2 || g.t.length > 15 || g.rh.length > 15 || g.l.length !== g.t.length)
    return false;
  const ascending = (a: number[]) => a.every((x, i) => Number.isFinite(x) && (!i || x > a[i - 1]));
  return (
    ascending(g.t) &&
    ascending(g.rh) &&
    g.rh[0] >= 0 &&
    (g.rh.at(-1) as number) <= 100 &&
    g.l.every((r) => Array.isArray(r) && r.length === g.rh.length && r.every((v, i) => Number.isFinite(v) && v >= 0 && (!i || v >= r[i - 1])))
  );
}

export const validGrid = readableGrid;

export const HEAT_ENERGY: Record<string, string> = {
  electric: "Elektriciteit",
  diesel: "Diesel",
  petroleum: "Petroleum",
  other: "Andere vloeibare brandstof",
};

export function energyOf(d: Toestel): string {
  return d.energy ?? (d.heatType === "kabel" ? "review" : "electric");
}

export function combustion(d: Toestel): boolean {
  return d.kind === "kachel" && ["diesel", "petroleum", "other"].includes(energyOf(d));
}

export function heatHours(d: Toestel): number {
  return d.hours ?? 24;
}

export function electricHeater(d: Toestel): boolean {
  return d.kind === "kachel" && energyOf(d) === "electric";
}

export function isHeater33(d: Toestel): boolean {
  return electricHeater(d) && Math.abs(d.kw - 3.3) < 1e-6;
}

export interface Post {
  d: Toestel;
  n: number;
}

export function heaterCount(items: Post[]): number {
  return items.reduce((count, e) => count + (electricHeater(e.d) ? e.n : 0), 0);
}

export function matchesHeatComparison(mode: string | null | undefined, items: Post[]): boolean {
  if (!mode) return true;
  return items.some((e) => isHeater33(e.d) && e.n > 0) === (mode === "with33");
}

/**
 * Een elektrische huurkachel zonder eigen voorraadcijfer wordt niet uit het
 * depot geteld maar per vrije kring gepland: hoeveel er passen hangt af van de
 * werf, niet van het magazijn.
 */
export function supplyPlanned(d: Toestel): boolean {
  return d.planBySupply === true && d.kind === "kachel" && d.plug === "230" && energyOf(d) === "electric" && d.stock == null;
}

export function supplyQuantity(d: Toestel, net: { circuits: { cee?: boolean; socket: number; limit: number; points: number }[] }): Toestel {
  if (!supplyPlanned(d)) return d;
  const amps = runningAmps(d);
  let count = 0;
  if (positive(amps) && Number.isFinite(amps))
    for (const b of net.circuits) {
      if (b.cee || amps > b.socket) continue;
      const branch = Math.floor((b.limit + 1e-8) / amps);
      const contacts = b.points * Math.floor((b.socket + 1e-8) / amps);
      count += Math.min(branch, contacts);
    }
  return { ...d, stock: count };
}

function referenceAmps(d: Toestel): number | null {
  const model = FLEET.find((m) => m.id === d.id && m.name === d.name && m.kind === d.kind && m.plug === d.plug);
  return model ? RUN_REFERENCE[d.id] : null;
}

/**
 * De bedrijfsstroom waarmee de kringverdeling rekent.
 *
 * Nooit minder dan wat het vermogen bij de netspanning oplevert: een fiche die
 * een lagere ampèrewaarde opgeeft dan zijn eigen kW toelaat, zou anders een
 * kring overladen.
 */
export function runningAmps(d: Toestel): number {
  if (d.plug === "geen" && d.kw === 0) return 0;
  const electricMin = (d.kw * 1000) / (d.plug === "400" ? 400 * Math.sqrt(3) : 230);
  const fromSheet = d.runA ?? (d.runA === undefined ? referenceAmps(d) : null);
  if (positive(fromSheet)) return Math.max(fromSheet as number, electricMin);
  if (positive(d.planA)) return Math.max(d.planA as number, electricMin);
  if (d.planA === undefined && d.id === "high" && d.name === "Highflow · TTV 4500" && d.plug === "230") return Math.max(1.2, electricMin);
  return Infinity;
}

export const electricalKey = (d: Toestel, amps: number): string => (d.plug === "400" ? "T" + d.connectorA + ":" : "S:") + amps;

/** Waarom een toestel niet inzetbaar is, of "" wanneer de fiche volstaat. */
export function deviceIssue(d: Toestel): string {
  if (!d.active) return "Uitgeschakeld";
  if (!supplyPlanned(d) && (!Number.isInteger(d.stock) || (d.stock as number) < 1)) return "Geen vrije voorraad";
  if ((!positive(d.kw) && !(combustion(d) && d.kw === 0 && d.plug === "geen")) || d.cost == null || !Number.isFinite(d.cost) || d.cost < 0)
    return "Vermogen of tarief ontbreekt";
  if (d.kind === "specialist") return "Specialistische plaatsing vereist";
  if (
    d.kind === "droger" &&
    ((d.volume != null && !positive(d.volume)) ||
      !(d.curve ? validGrid(d.curve) : positive(d.nom) || positive(d.cap20) || d.points?.length) ||
      !(d.tmax > d.tmin) ||
      !((d.rhmax ?? 95) > (d.rhmin ?? 35)))
  )
    return "Drogerfiche onvolledig";
  if (d.kind === "droger" && !d.curve && positive(d.cap20) && positive(d.nom) && (d.cap20 as number) > (d.nom as number)) return "Controleer de twee meetpunten";
  if (d.kind === "droger" && d.curve) {
    const [minT, maxT] = tempBounds(d),
      [minRh, maxRh] = rhBounds(d);
    if (minT > maxT || Math.max(35, minRh) > Math.min(95, maxRh)) return "De matrix overlapt het bruikbare werkgebied niet";
  }
  if (d.kind === "droger" && !d.curve && d.points?.length && !validPoints(d)) return "Controleer de fichepunten en het werkgebied";
  if (d.kind === "ventilator" && !positive(d.flow)) return "Luchtdebiet ontbreekt";
  if (d.kind === "kachel") {
    if (!heeft(HEAT_ENERGY, energyOf(d))) return "Kies de energiebron in de toestelfiche";
    if (!positive(heatHours(d)) || heatHours(d) > 24) return "Vul de vollasturen per dag in";
    if (d.plug === "geen" && d.kw !== 0) return "Controleer netopname en aansluiting";
    if (combustion(d) && (!positive(d.fuelRate) || !["inside", "outside"].includes(d.exhaust as string))) return "Verbruik of rookgasroute ontbreekt";
    if (combustion(d) && d.exhaust === "outside" && (!["return", "fresh"].includes(d.intake as string) || (d.intake === "fresh" && !positive(d.supplyFlow))))
      return "Vul de herkomst en het debiet van de verwarmde lucht in";
    if (combustion(d) && d.exhaust === "inside" && !positive(d.vapour)) return "Vochtproductie van de brandstof ontbreekt";
  }
  if (d.kind === "kachel" && !positive(d.thermal)) return "Warmtevermogen ontbreekt";
  return "";
}

export function fanOutletIssue(p: { exitSpeed?: number | null; outletArea?: number | null }): string {
  return (["exitSpeed", "outletArea"] as const).some((k) => p[k] != null && (!positive(p[k]) || (p[k] as number) > (k === "exitSpeed" ? 200 : 100)))
    ? "Controleer de uitblaassnelheid en de effectieve vrije uitblaasdoorsnede."
    : "";
}

export function fanOutlet(p: { exitSpeed?: number | null; outletArea?: number | null; flow?: number | null }) {
  if (positive(p.exitSpeed)) return { speed: p.exitSpeed as number, basis: "fiche" };
  if (positive(p.outletArea) && positive(p.flow)) return { speed: (p.flow as number) / (3600 * (p.outletArea as number)), basis: "debiet / vrije doorsnede" };
  return null;
}

const fanContext = (d: Toestel): string => JSON.stringify(["ventilator", d.plug, "", "", ""]);

/**
 * De standen die een ventilator kan draaien.
 *
 * De lagere standen van de Highflow en de Turboflow staan niet als los
 * fichepunt in de catalogus; ze worden uit de revisie afgeleid en dragen
 * `powerBound`, want hun opgenomen vermogen is dat van de hoogste stand.
 */
export function fanSettings(d: Toestel): Ventilatorstand[] {
  const main: Ventilatorstand = {
    setting: d.setting || "Fichestand",
    flow: d.flow as number,
    kw: d.kw,
    exitSpeed: d.exitSpeed,
    outletArea: d.outletArea,
  };
  const points: Ventilatorstand[] = [main, ...(d.otherSettings ?? []).filter((p) => p.context === fanContext(d))];
  if (d.id === "turbo" && d.article === "1510003031" && main.flow === 2250 && d.plug === "230") {
    for (const [setting, flow] of [
      ["Stand 1", 1350],
      ["Stand 2", 1880],
    ] as [string, number][]) {
      if (!points.some((p) => p.setting === setting)) points.push({ setting, flow, kw: main.kw, powerBound: true });
    }
  }
  if (d.id === "high") {
    const high = points.find((p) => p.setting === "Stand 3");
    const spec = Object.values(TTV_REVISIONS).find((r) => r.flow[2] === high?.flow);
    if (spec && d.plug === "230" && (high as Ventilatorstand).exitSpeed == null && (high as Ventilatorstand).outletArea == null) {
      const i = points.indexOf(high as Ventilatorstand);
      points[i] = { ...(high as Ventilatorstand), exitSpeed: spec.flow[2] === 5100 ? 10 : 11 };
    }
    if (spec && d.plug === "230")
      for (let i = 0; i < 2; i++) {
        const name = "Stand " + (i + 1);
        if (!points.some((p) => p.setting === name)) points.push({ setting: name, flow: spec.flow[i], kw: (high as Ventilatorstand).kw, powerBound: true });
      }
  }
  return points.filter((p) => positive(p.flow) && positive(p.kw));
}

export function maximumFanSetting(d: Toestel, points: Ventilatorstand[]): Ventilatorstand | null {
  if (d.id === "high") return points.find((p) => p.setting === "Stand 3") ?? null;
  return points.reduce<Ventilatorstand | null>((best, p) => (!best || p.flow > best.flow ? p : best), null);
}

/** Het toestel zoals het draait: op de gekozen stand, anders op zijn hoogste. */
export function operatingFan(d: Toestel, internal?: string): Toestel {
  if (d.kind !== "ventilator") return d;
  const points = fanSettings(d);
  const p = internal ? points.find((x) => x.setting === internal) : maximumFanSetting(d, points);
  return p
    ? { ...d, setting: p.setting, flow: p.flow, kw: p.kw, exitSpeed: p.exitSpeed ?? null, outletArea: p.outletArea ?? null, powerBound: p.powerBound === true }
    : { ...d, flow: null };
}

/**
 * Twee modellen met dezelfde fiche maar een ander tarief tellen als één keuze —
 * behalve wanneer er een margevloer geldt, want dan kan uitgerekend de duurdere
 * variant de enige rendabele zijn.
 */
export function groupDryers(models: Toestel[], marginFloor?: number | null): Toestel[] {
  const groups = new Map<string, Toestel[]>();
  for (const d of models) {
    const key = JSON.stringify([
      marginFloor == null ? null : d.cost,
      d.packageHeatRate ?? false,
      d.weekRates ?? null,
      d.ownCost ?? null,
      d.airflow ?? null,
      d.kw,
      d.plug,
      runningAmps(d),
      d.connectorA,
      d.volume,
      d.nom,
      d.cap20,
      d.points,
      d.curve,
      d.tmin,
      d.tmax,
      d.rhmin ?? 35,
      d.rhmax ?? 95,
    ]);
    if (!groups.has(key)) groups.set(key, []);
    (groups.get(key) as Toestel[]).push(d);
  }
  return [...groups.values()]
    .map((group) => {
      if (group.length === 1) return group[0];
      group.sort((a, b) => (a.cost as number) - (b.cost as number) || a.id.localeCompare(b.id));
      return { ...group[0], stock: group.reduce((v, d) => v + (d.stock as number), 0), group };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

/** Een gegroepeerde keuze terug uitsplitsen naar de werkelijke modellen in het depot. */
export function realDryers(mix: Post[]): Post[] {
  return mix.flatMap(({ d, n }) => {
    if (!d.group) return [{ d, n }];
    const units: Post[] = [];
    for (const model of d.group) {
      const count = Math.min(n, model.stock as number);
      if (count) units.push({ d: model, n: count });
      n -= count;
      if (!n) break;
    }
    return units;
  });
}

/**
 * Het debiet waartegen de ventilatornorm van een werf gemeten wordt: het
 * maximale fichedebiet van de Highflow, of de ingestelde norm.
 */
export function fleetReferenceFlow(fleet: Toestel[]): number {
  const high = fleet.find((d) => d.id === "high" && d.kind === "ventilator");
  return (high && (operatingFan(high).flow as number)) || DRIVERS.fanFlow[2];
}
