/**
 * Is dit voorstel vrij in de agenda, en zo niet: wat dan wel.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`replacementCandidates`,
 * `stockFits`, `stockRank`, `lockedEconomics`), met één bewuste afwijking: de
 * **kalender zelf komt niet mee.**
 *
 * Het gereedschap bouwt zijn eigen bezettingsoverzicht uit een tabel met
 * reservaties (`stockSchedule`, `peakReserved`). Die tabel staat in het portaal,
 * en deze repo heeft geen database — dat is een bewuste keuze. Een tweede
 * berekening van dezelfde bezetting hier zou een tweede waarheid opleveren over
 * wie welk toestel heeft. Daarom levert `api/availability.ts` de vrije aantallen
 * aan (Vernast geeft `capacity` en `peak` per toestel) en rekent deze module
 * daarmee verder.
 *
 * Wat wél overgenomen is, is alles wat niet aan de kalender hangt: welke
 * alternatieven er technisch en commercieel zijn, en hoe ze gerangschikt worden.
 */
// Relatief met .js, zoals alles in src/lib: api/ draait buiten de Vite-alias.
import { bookedDays } from "./basis.js";
import { commercialValues, type Kostenbeeld } from "./pakket.js";
import { solve, type Voorraadvraag } from "./plan.js";
import { PORTAAL_PRODUCT } from "./vloot.js";
import type { Opstellingsplan } from "./droging.js";
import type { Toestel } from "./toestellen.js";
import type { Invoer } from "./invoer.js";
import type { Profiel } from "./lagen.js";

/** Hoeveel exemplaren er vrij zijn; `null` = het portaal weet het niet. */
export interface VrijAantal {
  free: number | null;
  peak?: number;
}

/** Wat het portaal over een periode terugmeldt. */
export interface AgendaAntwoord {
  /** totale voorraad per gepubliceerd product */
  capacity: Record<string, number>;
  /** hoogste gelijktijdige bezetting in de gevraagde periode */
  peak: Record<string, number>;
}

/**
 * De vrije aantallen per toestel uit het antwoord van het portaal.
 *
 * Toestellen die het portaal niet publiceert — de TEH-huurkachels — krijgen
 * `free: null`: onbekend, niet nul. Nul zou ze uit elk voorstel gooien terwijl
 * ze per vrije stroomkring gepland worden en niet uit het magazijn komen.
 */
export function vrijPerToestel(antwoord: AgendaAntwoord, fleet: Toestel[]): Map<string, VrijAantal> {
  const kaart = new Map<string, VrijAantal>();
  const heeft = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);
  for (const d of fleet) {
    const key = PORTAAL_PRODUCT[d.id];
    if (!key || !heeft(antwoord.capacity ?? {}, key)) {
      kaart.set(d.id, { free: null });
      continue;
    }
    const capacity = Number(antwoord.capacity[key]);
    const peak = Number(antwoord.peak?.[key] ?? 0);
    kaart.set(d.id, { peak, free: Number.isFinite(capacity) ? Math.max(0, capacity - (Number.isFinite(peak) ? peak : 0)) : null });
  }
  return kaart;
}

/** Of elk toestel uit dit voorstel in de opgegeven aantallen vrij is. */
export function stockFits(available: (days: number) => Map<string, VrijAantal>, plan: Opstellingsplan): boolean {
  const counts = available(plan.billDays ?? bookedDays(plan.days));
  return plan.items.every((e) => counts.has(e.d.id) && (counts.get(e.d.id)?.free ?? Infinity) >= e.n);
}

/**
 * Eén vaste kaart voor elke huurduur.
 *
 * Het portaal antwoordt per bevraagde periode. Wie één keer vraagt voor de
 * lángste kandidaat, krijgt de hoogste bezetting en dus de laagste vrije
 * aantallen: een ondergrens. Daarmee belooft de site nooit een toestel dat er
 * niet is — hoogstens laat ze er één liggen dat bij een kortere huur wél vrij
 * was geweest. Die kant op mag de fout vallen.
 */
export function agendaVoorAlles(antwoord: AgendaAntwoord, fleet: Toestel[]): (days: number) => Map<string, VrijAantal> {
  const kaart = vrijPerToestel(antwoord, fleet);
  return () => kaart;
}

export interface Prijsafspraak {
  /** de termijn van de oorspronkelijke offerte in dagen */
  days: number;
  /** het afgesproken bedrag */
  rent: number;
}

export function quoteValid(q: unknown): boolean {
  const r = q as Prijsafspraak;
  return (
    r != null &&
    typeof r === "object" &&
    Number.isSafeInteger(r.days) &&
    r.days > 0 &&
    r.days <= 36500 &&
    Number.isFinite(r.rent) &&
    r.rent >= 0 &&
    r.rent <= 1e9
  );
}

/** Een kalenderdag als dagnummer; NaN bij een datum die niet bestaat. */
export function stockDay(value: unknown): number {
  if (typeof value !== "string" || !/^\d{4}-\d\d-\d\d$/.test(value)) return NaN;
  const t = Date.parse(value + "T00:00:00Z");
  return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === value ? t / 86400000 : NaN;
}

/** De laatste dag van een reservatie. Beide grensdagen zijn bezet. */
export function stockEnd(start: unknown, days: number): string {
  const t = stockDay(start) + days - 1;
  if (!Number.isSafeInteger(days) || days < 1 || !Number.isFinite(t) || t > 2932896) return "";
  return new Date(t * 86400000).toISOString().slice(0, 10);
}

export function stockCount(n: unknown): boolean {
  return Number.isInteger(n) && (n as number) >= 0 && (n as number) <= 100;
}

export interface Vervangbeeld extends Kostenbeeld {
  normal: number;
  locked: number;
  gap: number;
  discount: number;
  cost: number | null;
}

/**
 * De cijfers op de afgesproken prijs in plaats van op de huur van dit toestel.
 *
 * Een vervanging mag de klant niets extra kosten: budget en marge worden
 * herrekend op wat er in de offerte staat, nooit op de losse huurprijs van de
 * opstelling die toevallig vrij is.
 */
export function lockedEconomics(s: Invoer, plan: Opstellingsplan, price: number): Vervangbeeld {
  const cents = (n: number) => Math.round((n + Number.EPSILON) * 100);
  const normal = cents(plan.rent as number),
    locked = cents(price);
  const values = commercialValues(s, { ...plan, rent: locked / 100 });
  const cost = values.contribution == null ? null : cents((values.revenue as number) - values.contribution);
  return { normal, locked, gap: normal - locked, discount: Math.max(0, normal - locked), cost, ...values };
}

export function stockCompare(a: (number | string)[], b: (number | string)[]): number {
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  }
  return 0;
}

export interface Vervangkandidaat extends Vervangbeeld {
  plan: Opstellingsplan;
  units: number;
  key: string;
  late: boolean;
  ceiling: number;
  /** toestellen waarvan het portaal het vrije aantal niet gaf */
  unknown: string[];
  end: string;
  labels?: string[];
}

/**
 * De drie voorstellen die Vernast te zien krijgt.
 *
 * De hoofdkeuze houdt eerst de afgesproken termijn vast; lukt dat niet, dan
 * telt de kleinste vertraging. Daarnaast de voordeligste en de snelste inzet.
 * Vallen die samen, dan krijgt één kandidaat meerdere etiketten in plaats van
 * dat dezelfde opstelling er drie keer staat.
 */
export function stockRank(candidates: Vervangkandidaat[], quote: Prijsafspraak): { choices: Vervangkandidaat[]; real: boolean } {
  const real = candidates.length > 0 && candidates.every((c) => c.cost != null);
  const value = (c: Vervangkandidaat) => (real ? (c.cost as number) : c.normal);
  const fastest = (c: Vervangkandidaat) => [c.plan.days, value(c), c.discount, c.units, c.plan.kwh, c.key];
  const cheapest = (c: Vervangkandidaat) => [value(c), c.plan.days, c.units, c.plan.kwh, c.key];
  // Behoud eerst de termijn. Wanneer dat niet lukt is de kleinste vertraging leidend.
  const main = (c: Vervangkandidaat) => [Math.max(0, c.plan.days - quote.days), c.discount, value(c), c.units, c.plan.kwh, c.plan.days, c.key];
  const pick = (by: (c: Vervangkandidaat) => (number | string)[]) =>
    candidates.reduce<Vervangkandidaat | null>((w, c) => (!w || stockCompare(by(c), by(w)) < 0 ? c : w), null);
  const choices: Vervangkandidaat[] = [];
  for (const [label, c] of [
    ["Beste vervanging", pick(main)],
    ["Voordeligste inzet", pick(cheapest)],
    ["Snelste inzet", pick(fastest)],
  ] as [string, Vervangkandidaat | null][]) {
    if (!c) continue;
    const same = choices.find((x) => x.key === c.key);
    if (same) (same.labels as string[]).push(label);
    else choices.push({ ...c, labels: [label] });
  }
  return { choices, real };
}

/**
 * Elke geprijsde opstelling die op deze voeding past en door de agenda komt.
 *
 * Zoekt op één voeding: de werkelijke voorraad hangt af van de huurperiode, en
 * die is pas bekend ná de technische berekening van een specifieke opstelling.
 */
export function replacementCandidates(
  s: Invoer,
  fleet: Toestel[],
  profiles: Record<string, Profiel> = {},
  originalDays: number,
  available: (plan: Opstellingsplan) => boolean = () => true
) {
  const inventory: Voorraadvraag = { available, plans: [] };
  const result = solve(s, fleet, profiles, {}, false, false, inventory);
  const limited = !!(result.truncated || result.electricLimited);
  const plans = inventory.plans;
  let why = "";
  if (limited) why = "De vergelijking van de toestellen of de stroomverdeling is onvolledig. Controleer de alternatieven vóór de reservatie.";
  else if (!plans.length) why = result.why || "Geen geprijsde opstelling beschikbaar voor de volledige huurperiode op deze voeding.";
  return { plans, why, limited, tested: result.tested, onTime: plans.some((p) => p.days <= originalDays) };
}

export interface Vervangvraag {
  /** de werf, zoals bij `droogplan()` */
  invoer: Invoer;
  /** de afgesproken termijn en prijs */
  quote: Prijsafspraak;
  /** de eerste dag van de reservatie, als "jjjj-mm-dd" */
  start: string;
  /** wat het portaal over de periode meldde */
  agenda: AgendaAntwoord;
  fleet: Toestel[];
  profielen?: Record<string, Profiel>;
}

export interface Vervanguitkomst {
  choices: Vervangkandidaat[];
  /** of de rangschikking op werkelijke kosten kon steunen */
  real: boolean;
  why: string;
  limited: boolean;
  filters: { calendar: number; commercial: number };
  tested: number;
  count: number;
  /** kandidaten waarvan het portaal een vrij aantal schuldig bleef */
  unconfirmed: number;
}

/**
 * Welke opstellingen vrij zijn in de agenda, gerangschikt.
 *
 * Dit is `replacementSearch` uit het gereedschap, met het bezettingsoverzicht
 * vervangen door het antwoord van het portaal. De tweede netvariant van het
 * gereedschap zit er niet in: dat is een interne vergelijking van twee
 * voedingen, geen vraag van een klant.
 */
export function vrijeOpstellingen(req: Vervangvraag): Vervanguitkomst {
  const { invoer: s, quote, start, agenda, fleet, profielen = {} } = req;
  if (!quoteValid(quote) || !stockEnd(start, quote.days)) throw Error("Controleer de oorspronkelijke prijs, start en termijn.");
  const available = agendaVoorAlles(agenda, fleet);
  const filters = { calendar: 0, commercial: 0 };
  const permits = (p: Opstellingsplan) => {
    if (!stockFits(available, p)) {
      filters.calendar++;
      return false;
    }
    return true;
  };
  // Herbereken budget en marge op de klantprijs, nooit op de losse vervangingshuur.
  const out = replacementCandidates({ ...s, customerMax: null, marginFloor: null }, fleet, profielen, quote.days, permits);
  const candidates: Vervangkandidaat[] = [];
  for (const p of out.plans) {
    if (!Number.isFinite(p.rent) || (p.rent as number) < 0 || !p.powerAllocation) continue;
    const late = p.days > quote.days;
    const economic = lockedEconomics(s, p, quote.rent);
    let ceiling = economic.locked;
    if (late && s.customerMax != null && Number.isFinite(economic.total)) {
      ceiling = Math.min(ceiling, Math.floor((s.customerMax - (economic.total as number) + economic.locked / 100 + 1e-8) * 100));
    }
    const check = ceiling < economic.locked ? lockedEconomics(s, p, ceiling / 100) : economic;
    if (ceiling < 0 || !check.eligible) {
      filters.commercial++;
      continue;
    }
    const free = available(p.billDays ?? bookedDays(p.days));
    const unknown = p.items.filter((e) => free.get(e.d.id)?.free == null).map((e) => e.d.name);
    const units = p.items.reduce((v, e) => v + e.n, 0);
    const key = JSON.stringify(p.items.map((e) => [e.d.id, e.n, e.d.setting ?? ""]).sort());
    candidates.push({
      ...economic,
      eligible: check.eligible,
      total: check.total,
      margin: check.margin,
      contribution: check.contribution,
      revenue: check.revenue,
      plan: p,
      units,
      key,
      late,
      ceiling,
      unknown,
      end: stockEnd(start, p.billDays ?? bookedDays(p.days)),
    });
  }
  const known = candidates.filter((c) => !c.unknown.length);
  // Zo lang aantallen ontbreken blijft een raming zichtbaar, zonder reservatiemogelijkheid.
  const pool = known.length ? known : candidates;
  const { choices, real } = stockRank(pool, quote);
  const why = out.limited
    ? out.why
    : choices.length
      ? ""
      : filters.commercial
        ? "Geen vervanging voldoet aan de budget- of margegrens met de afgesproken prijs. Controleer ook de eigen kosten en verbruikstarieven."
        : filters.calendar
          ? "Geen pakket past gedurende de volledige huur in de beschikbare voorraad en de vereiste voeding."
          : out.why || "Geen technisch passend pakket met volledige huurprijzen.";
  return { choices, real, why, limited: out.limited, filters, tested: out.tested, count: pool.length, unconfirmed: candidates.length - known.length };
}
