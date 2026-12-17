/**
 * Welk voorstel de klant krijgt.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`commercialValues`,
 * `selectCustomerPackage`). De keuze gaat in deze volgorde: eerst de goedkoopste
 * huur, daarna — en alleen binnen een premie van 10% op die huur — een snellere
 * opstelling. Niet "zo weinig mogelijk toestellen": het aantal toestellen is
 * pas het derde criterium, ná prijs en termijn.
 */
import { bookedDays, clamp } from "./basis.js";
import { heaterCount, type Post } from "./toestellen.js";
import type { Opstellingsplan } from "./droging.js";
import type { Invoer } from "./invoer.js";

export interface Kostenbeeld {
  /** wat de klant in totaal kwijt is: huur, toegang, stroom en brandstof */
  total: number | null;
  revenue: number | null;
  /** eenmalig draagwerk: € 115 zonder toegang, € 39 met ladder */
  access: number;
  fuelCost: number | null;
  contribution: number | null;
  margin: number | null;
  /** of dit voorstel binnen budget en margevloer valt */
  eligible: boolean;
}

export function commercialValues(s: Invoer, plan: Opstellingsplan): Kostenbeeld {
  const fuel = Object.entries(plan.fuelBySource ?? {}).filter(([, l]) => l > 1e-8);
  const priced = fuel.every(([k]) => Number.isFinite(s.fuelPrices?.[k]) && (s.fuelPrices as Record<string, number>)[k] >= 0);
  const fuelCost = priced ? fuel.reduce((a, [k, l]) => a + l * (s.fuelPrices as Record<string, number>)[k], 0) : null;
  const access = s.access === "niets" ? 115 : s.access === "ladder" ? 39 : 0;
  const revenue = plan.rent == null ? null : plan.rent + access;
  const energyKnown = Number.isFinite(s.energyPrice) && (s.energyPrice as number) >= 0 && Number.isFinite(plan.kwh) && plan.kwh >= 0;
  const total = priced && energyKnown && Number.isFinite(revenue) ? (revenue as number) + plan.kwh * (s.energyPrice as number) + (fuelCost as number) : null;
  const haveCosts = Number.isFinite(s.setupCost) && (s.setupCost as number) >= 0 && plan.items.every((e) => Number.isFinite(e.d.ownCost) && (e.d.ownCost as number) >= 0);
  const contribution =
    haveCosts && revenue != null
      ? (revenue as number) - (s.setupCost as number) - (plan.billDays ?? bookedDays(plan.days)) * plan.items.reduce((v, e) => v + (e.d.ownCost as number) * e.n, 0)
      : null;
  const margin = contribution != null && (revenue as number) > 0 ? (100 * contribution) / (revenue as number) : null;
  const eligible =
    Number.isFinite(total) &&
    (s.customerMax == null || (total as number) <= s.customerMax + 0.000001) &&
    (s.marginFloor == null || (margin != null && margin + 1e-8 >= s.marginFloor));
  return { total, revenue, access, fuelCost, contribution, margin, eligible };
}

export interface Pakketsleutel extends Kostenbeeld {
  days: number;
  nF: number;
  rent: number | null;
  floorLarge?: boolean;
  units: number;
}

/** Rangschik toegelaten voorstellen op hele huurdagen, daarna op totale klantkosten. */
export function earlierPackage(a?: Pakketsleutel | null, b?: Pakketsleutel | null): boolean {
  if (!a) return false;
  if (!b) return true;
  if (a.days !== b.days) return a.days < b.days;
  if (Number.isFinite(a.total) !== Number.isFinite(b.total)) return Number.isFinite(a.total);
  if (Number.isFinite(a.total) && Math.abs((a.total as number) - (b.total as number)) > 0.005) return (a.total as number) < (b.total as number);
  if (a.units !== b.units) return a.units < b.units;
  if (a.nF !== b.nF) return a.nF < b.nF;
  if (a.contribution != null && b.contribution != null && Math.abs(a.contribution - b.contribution) > 0.005) return a.contribution > b.contribution;
  return false;
}

/** De premie waarbinnen een snellere opstelling het pakket mag winnen, in procent. */
export function packagePremium(s: Invoer): number {
  return Number.isFinite(s.packagePremiumPct) ? clamp(s.packagePremiumPct as number, 0, 100) : 10;
}

/** Prijzen worden op eurocenten vergeleken, zoals op het voorstel. */
export function byRentAndTime(a: Pakketsleutel, b: Pakketsleutel): number {
  return (
    Math.round((a.rent as number) * 100) - Math.round((b.rent as number) * 100) ||
    a.days - b.days ||
    a.units - b.units ||
    Math.round((a.total as number) * 100) - Math.round((b.total as number) * 100) ||
    0
  );
}

export interface Pakketbeleid {
  cheapest: number;
  billDays: number;
  dayValue: number;
  /** de hoogste huur die nog mag winnen */
  ceiling: number;
  pct: number;
  count?: number;
}

/**
 * Eén prijsbasis over alle actieve termijnen.
 *
 * De beoordeelde termijn bepaalt uitsluitend de afhandeling van de winnaar,
 * nooit welke huur als minimum geldt — anders zou een langere termijn zijn eigen
 * plafond omhoog duwen.
 */
export function packagePolicy(s: Invoer, cheapestPlan: Pakketsleutel): Pakketbeleid {
  const cents = Math.round((cheapestPlan.rent as number) * 100),
    pct = packagePremium(s);
  const billDays = bookedDays(cheapestPlan.days),
    cheapest = cents / 100;
  // Een fractie van een cent mag de huurgrens niet verhogen.
  const ceiling = Math.floor((cents * (100 + pct)) / 100 + 1e-8) / 100;
  return { cheapest, billDays, dayValue: cheapest / billDays, ceiling, pct };
}

/** Kruislings vergelijken in centen. De dagwaarde wordt alleen voor de weergave afgerond. */
export function weightedRent(plan: Pakketsleutel, policy: Pakketbeleid): number {
  return Math.round((plan.rent as number) * 100) * policy.billDays + Math.round(policy.cheapest * 100) * plan.days;
}

export function packageScore(plan: Pakketsleutel, policy: Pakketbeleid): number {
  return weightedRent(plan, policy) / (100 * policy.billDays);
}

export interface Kandidaat {
  key: Pakketsleutel;
  plan?: Opstellingsplan;
  base?: Opstellingsplan;
  row?: unknown;
  items?: Post[];
  count: number;
}

export interface Pakketkeuze {
  cheapest: Kandidaat;
  best: Kandidaat;
  /** per termijn de goedkoopste, oplopend in prijs en aflopend in dagen */
  frontier: Kandidaat[];
  policy: Pakketbeleid;
}

/**
 * Het pakket dat de klant te zien krijgt.
 *
 * Per aantal huurdagen blijft de goedkoopste opstelling over; daaruit volgt de
 * grens waarbij een kortere termijn ook werkelijk goedkoper per dag is. Binnen
 * de premie wint de opstelling met de laagste gewogen huur, bij gelijke stand de
 * snelste. Hoogstens drie kachels, hoe dan ook.
 */
export function selectCustomerPackage(s: Invoer, candidates: Kandidaat[]): Pakketkeuze | null {
  const byDay = new Map<number, Kandidaat>();
  for (const c of candidates) {
    const k = c.key;
    if (!k.eligible || !Number.isFinite(k.rent) || (k.rent as number) < 0 || !(k.days > 0) || !(c.count <= 3)) continue;
    const other = byDay.get(k.days);
    if (!other || byRentAndTime(k, other.key) < 0) byDay.set(k.days, c);
  }
  if (!byDay.size) return null;
  const ordered = [...byDay.values()].sort((a, b) => byRentAndTime(a.key, b.key));
  const frontier: Kandidaat[] = [];
  for (const c of ordered) {
    if (!frontier.length || c.key.days < (frontier.at(-1) as Kandidaat).key.days) frontier.push(c);
  }
  const cheapest = frontier[0],
    policy = packagePolicy(s, cheapest.key);
  let best = cheapest;
  for (const c of frontier) {
    if (Math.round((c.key.rent as number) * 100) > Math.round(policy.ceiling * 100)) break;
    const delta = weightedRent(c.key, policy) - weightedRent(best.key, policy);
    if (delta < 0 || (delta === 0 && c.key.days < best.key.days)) best = c;
  }
  return { cheapest, best, frontier, policy };
}

export { heaterCount };
