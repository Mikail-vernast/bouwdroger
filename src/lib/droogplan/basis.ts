/**
 * Rekenhulp, huurtermijnen en tarieven van het droogplan.
 *
 * Overgenomen uit het interne gereedschap "Vernast · Droogplan" versie 35.32
 * (`worker-engine`). Dat gereedschap is de bron; deze map is de kopie waarmee de
 * site rekent. Wijk er niet van af zonder de bron mee te wijzigen — anders zegt
 * het voorstel op de site iets anders dan de offerte die Vernast intern maakt.
 */
// Relatief geïmporteerd, met expliciete .js: de serverless functies in /api
// draaien buiten de Vite-alias en gebruiken dezelfde rekenregels.

/** Een getal in nl-BE-notatie; onder een halve eenheid van de laatste decimaal wordt het nul. */
export const fmt = (n: number, d = 1): string =>
  (Math.abs(n) < 0.5 / 10 ** d ? 0 : Number(n)).toLocaleString("nl-BE", { maximumFractionDigits: d });

/** Een bedrag, of "Op maat" wanneer er geen prijs te berekenen valt. */
export const money = (n: number): string =>
  Number.isFinite(n) ? new Intl.NumberFormat("nl-BE", { style: "currency", currency: "EUR" }).format(n) : "Op maat";

export const positive = (n: unknown): boolean => Number.isFinite(n) && (n as number) > 0;

export const clamp = (x: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, x));

/** Lineaire interpolatie met vlakke uiteinden — de vorm die elke fichecurve hier gebruikt. */
export function interp(xs: number[], ys: number[], x: number): number {
  if (x <= xs[0]) return ys[0];
  for (let i = 1; i < xs.length; i++) {
    if (x <= xs[i]) return ys[i - 1] + ((ys[i] - ys[i - 1]) * (x - xs[i - 1])) / (xs[i] - xs[i - 1]);
  }
  return ys.at(-1) as number;
}

export const WEEK_DAYS = 7;
/** De termijn waar een standaardvoorstel naar streeft. */
export const TARGET_DAYS = 28;
/** Daarboven beoordeelt Vernast de werf individueel. */
export const MAX_OFFER_DAYS = 38;
/** Boven deze zonevloer maakt Vernast een droogplan op maat. */
export const STANDARD_FLOOR_LIMIT = 300;

export function offerFloorLimit(s: { maxAutoArea?: number | null }): number {
  return s.maxAutoArea ?? STANDARD_FLOOR_LIMIT;
}

export function offerLimit(s: { maxOfferWeeks?: number }): number {
  return s.maxOfferWeeks === 4 ? 28 : s.maxOfferWeeks === 5 ? 35 : MAX_OFFER_DAYS;
}

export function targetLimit(s: { targetWeeks?: number; maxOfferWeeks?: number }): number {
  return Math.min([2, 3, 4].includes(s.targetWeeks as number) ? (s.targetWeeks as number) * WEEK_DAYS : TARGET_DAYS, offerLimit(s));
}

/**
 * De weekstaffel met twee weken als basis — dezelfde reeks als
 * `pricing.weeks_multiplier_*` in het portaal.
 *
 * Geldt alleen voor een toestel dat `packageHeatRate` draagt. De vloot van het
 * droogplan draagt dat niet: daar is de huur het dagtarief maal de aangerekende
 * dagen, lineair. Dat is geen vergetelheid maar het verschil tussen een
 * catalogus­pakket met een vaste termijn en een droogplan waarvan de termijn uit
 * de berekening komt.
 */
export const HEAT_WEEK_FACTORS = [0.62, 1, 1.35, 1.62, 1.89];

/**
 * Hoeveel dagen er aangerekend worden voor een droogtijd.
 *
 * Altijd minstens een week, en daarna afgerond naar hele weken — tenzij er
 * hoogstens drie dagen over de week heen steken. Die staan los, want een halve
 * week bijrekenen voor twee dagen verkoopt niemand.
 */
export function bookedDays(days: number): number {
  if (!(days > 0)) return 0;
  const actual = Math.ceil(days);
  if (actual <= WEEK_DAYS) return WEEK_DAYS;
  const rest = actual % WEEK_DAYS;
  return rest <= 3 ? actual : actual + WEEK_DAYS - rest;
}

export interface Tarief {
  /** dagtarief in euro, exclusief btw */
  cost: number;
  /** rekent dit toestel volgens de pakketstaffel in plaats van per dag? */
  packageHeatRate?: boolean;
  /** een eigen weektarief per week, wanneer de fiche dat draagt */
  weekRates?: (number | null)[];
}

/** Wat een toestel kost voor een geheel aantal weken, of `null` zonder tarief voor die week. */
export function weekPrice(d: Tarief, week: number): number | null {
  const override = d.weekRates?.[week - 1];
  if (Number.isFinite(override) && (override as number) >= 0) return override as number;
  if (!d.packageHeatRate) return d.cost * week * WEEK_DAYS;
  if (week <= HEAT_WEEK_FACTORS.length) return d.cost * 14 * HEAT_WEEK_FACTORS[week - 1];
  return null;
}

/** Wat één exemplaar kost voor deze droogtijd; `null` wanneer het een offerte op maat wordt. */
export function rentalUnit(d: Tarief, days: number): number | null {
  if (!(days > 0)) return 0;
  const bill = bookedDays(days),
    weeks = Math.floor(bill / WEEK_DAYS),
    extra = bill % WEEK_DAYS;
  const base = weekPrice(d, weeks);
  if (!extra || base == null) return base;
  if (!Number.isFinite(d.cost) || d.cost < 0) return null;
  const next = weekPrice(d, weeks + 1);
  // Een oude pakketfiche zonder vervolgtarief blijft een offerte op maat.
  if (next == null && d.packageHeatRate) return null;
  return Math.round(100 * Math.min(base + extra * d.cost, next ?? Infinity)) / 100;
}

/** De reservatieduur: de berekende huur plus de interne planningsmarge. */
export function reserveDays(s: { reservePct?: number }, baseDays: number): number {
  return baseDays * (1 + (s.reservePct ?? 10) / 100);
}

/**
 * Of een sleutel echt in deze tabel staat.
 *
 * `Object.prototype.hasOwnProperty.call` en niet `Object.hasOwn`: de repo
 * compileert tegen ES2020. En niet `tabel[key]`, want dan zou een sleutel als
 * "constructor" of "toString" een waarde uit de prototypeketen opleveren.
 */
export function heeft(tabel: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(tabel, key);
}
