/**
 * De stroomvoorziening van de werf en de verdeling van de toestellen erover.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32 (`powerSurvey`, `searchElectric`,
 * `placeElectric`). Er wordt in ampère gerekend, niet in kilowatt: twee
 * toestellen die samen binnen het vermogen van een kring passen, passen daarom
 * nog niet op hetzelfde contactpunt. Elke kring wordt tot 80% van haar
 * beveiliging belast.
 */
import { positive } from "./basis.js";
import { POWER_RESERVE, electricalKey, runningAmps, type Post, type Toestel } from "./toestellen.js";
import type { Invoer } from "./invoer.js";

export interface Kring {
  /** op welke geleider(s) deze uitgang hangt */
  lines: number[];
  cee: boolean;
  /** de beveiliging in ampère */
  rating: number;
  /** aantal afzonderlijke contactpunten */
  points: number;
  /** de stekkerstroom van één contactpunt */
  socket: number;
  other: number;
  /** wat er na aftrek van de reserve en de andere belasting vrij is */
  limit: number;
  occupied?: boolean;
  splitFrom?: number;
  group?: number;
  sourceIndex?: number;
  /** de aanvoer van een onderverdeler, gedeeld door al haar eindkringen */
  feederLine?: number;
  feederLines?: number[];
  index?: number;
  free?: number;
  resources?: number[];
  used?: boolean;
}

export interface Zoekbudget {
  left: number;
  perPackage: number;
  yes?: { sig: Map<string, number>; witness: Plek[] }[];
  no?: Map<string, number>[];
  unresolved?: Set<string>;
  interrupted?: boolean;
  last?: string;
}

export interface Plek {
  key: string;
  branch: number;
  point: number;
}

export interface Net {
  site: boolean;
  system: string;
  /** vrije stroom per geleider van de voeding */
  upstream: number[];
  /** vrije stroom per aanvoer van een onderverdeler */
  subfeeds: number[];
  circuits: Kring[];
  three: boolean;
  /** kW-bovengrens, enkel om te snoeien */
  phases: number[];
  why: string;
  compareSupply?: boolean;
  electricSearch?: Zoekbudget;
  exactAllocations?: Map<string, Plek[] | false>;
}

export const ELECTRIC_REVIEW = "De stroomverdeling is nog niet volledig bevestigd. Laat Vernast de verdeling per kring nakijken.";
export const ELECTRIC_PARTIAL = "Voor dit pakket is de stroomverdeling bevestigd. Andere toestelcombinaties vragen nog controle.";
const DEFAULT_ELECTRIC_BUDGET = { left: 1000000, perPackage: 60000 };
const COMPARISON_ELECTRIC_BUDGET = { left: 12000000, perPackage: 240000 };

/**
 * Wat de werf aan stroom biedt, of de vraag die nog beantwoord moet worden.
 *
 * De eenvoudige gevallen (één stopcontact, een stopcontact van 20 A, twee
 * aparte kringen) vragen een expliciete bevestiging dat de voeding die kringen
 * ook tegelijk aankan; zonder die bevestiging is "16 A" op papier geen 16 A op
 * de werf.
 */
export function powerSurvey(s: Invoer): Net | { why: string; field?: string; row?: number; site?: false } {
  const fail = (why: string, field?: string, row?: number) => ({ why, field, row });
  if (s.powerType === "geen") return fail("Er is nog geen actieve stroomvoorziening. Zodra er stroom is, kunnen we de toestellen en de huurduur berekenen.");
  if (!["stop", "werf", "verdeler"].includes(s.powerType as string)) return fail("Kies welke elektrische voorziening op de werf in gebruik is.", "powerType");
  if (!["single", "single20", "two", "details"].includes(s.net as string))
    return fail(
      "De vrije stroom is nog onbekend. Bezorg een foto van de opschriften op de gesloten kast en laat de vrije kringen en het gelijktijdige verbruik bevestigen.",
      "net"
    );
  const details = s.net === "details";
  const shared = s.feedStatus === "shared";
  if (!details && !shared && s.feedStatus !== "free") return fail("Bevestig of de gekozen kringen en hun voeding gelijktijdig vrij zijn.", "feedStatus");
  const system = details ? (s.gridKind as string) : "mono";
  if (!["mono", "delta", "star"].includes(system)) return fail("Vul de bevestigde netspanning en het aantal fasen in.", "gridKind");
  const lines = system === "mono" ? 1 : 3;
  const paths: number[][] = system === "mono" ? [[0]] : system === "star" ? [[0], [1], [2]] : [[0, 1], [1, 2], [2, 0]];
  const nonnegative = (x: unknown) => Number.isFinite(x) && (x as number) >= 0;
  let circuits: Kring[] = [];
  const subfeeds: number[] = [],
    branchOther = Array(lines).fill(0);
  if (details) {
    if (!Array.isArray(s.powerCircuits) || !s.powerCircuits.length)
      return fail("Voeg de werkelijk beschikbare, onafhankelijk beveiligde uitgangen toe.", "addPower");
    for (const [index, raw] of s.powerCircuits.entries()) {
      const row = raw as Record<string, number | string | undefined>;
      const cee = row.path === "cee",
        route = cee ? [0, 1, 2] : paths[Number(row.path)];
      if (!route || (!cee && !["0", "1", "2"].includes(String(row.path))) || (cee && (system !== "star" || s.powerType === "stop")))
        return fail("Controleer de faseverdeling en de spanning van uitgang " + (index + 1) + ".", "path", index);
      const points = cee ? 1 : Number(row.points);
      const badField = !(cee ? [16, 32, 63] : [10, 16, 20]).includes(row.rating as number)
        ? "rating"
        : !nonnegative(row.other)
          ? "other"
          : !Number.isInteger(points) || points < 1 || points > 8
            ? "points"
            : null;
      if (badField) return fail("Vul bij elke uitgang de beveiliging, het aantal aparte contactpunten en de andere belasting in.", badField, index);
      if (cee && ![16, 32, 63].includes(row.socket as number)) return fail("Bevestig de stekkermaat van de 400 V-uitgang.", "socket", index);
      const usage = (row.usage as string) ?? "direct";
      if (!["direct", "split", "occupied"].includes(usage) || (!cee && usage !== "direct")) return fail("Controleer het gebruik van uitgang " + (index + 1) + ".", "usage", index);
      for (const j of route) branchOther[j] += row.other as number;
      if (usage === "split") {
        const counts =
          row.groupLayout === "perPhase"
            ? [row.groupsL1 as number, row.groupsL2 as number, row.groupsL3 as number]
            : (Array(3).fill((row.groupsPerPhase as number) ?? 1) as number[]);
        const redCounts = [(row.red16 as number) ?? 0, (row.red32 as number) ?? 0],
          ordinary = counts.some((n) => n > 0);
        if (!redCounts.every((n) => Number.isInteger(n) && n >= 0 && n <= 4)) return fail("Controleer de vrije rode uitgangen op de verdeelkast.", "usage", index);
        if (
          !["equal", "perPhase"].includes((row.groupLayout as string) ?? "equal") ||
          !counts.every((n) => [0, 1, 2].includes(n)) ||
          (!ordinary && !redCounts.some((n) => n > 0)) ||
          (ordinary && (![10, 16, 20].includes(row.outRating as number) || !Number.isInteger(row.outPoints) || (row.outPoints as number) < 1 || (row.outPoints as number) > 8))
        )
          return fail("Bevestig de verdeling, automaten en vrije contactpunten van de verdeelkast.", "outRating", index);
        const inputLimit = Math.max(0, POWER_RESERVE * Math.min(row.socket as number, row.rating as number) - (row.other as number));
        const feederLines = [0, 1, 2].map((phase) => lines + subfeeds.length + phase);
        for (let phase = 0; phase < 3; phase++) {
          // Alle eindkringen op deze fase van dezelfde verdeelkast delen één aanvoer.
          const feederLine = lines + subfeeds.length;
          subfeeds.push(inputLimit);
          for (let group = 0; group < counts[phase]; group++)
            circuits.push({
              lines: [phase],
              cee: false,
              rating: row.outRating as number,
              points: row.outPoints as number,
              socket: 16,
              other: 0,
              limit: Math.min(inputLimit, POWER_RESERVE * (row.outRating as number)),
              splitFrom: row.socket as number,
              group: group + 1,
              sourceIndex: index,
              feederLine,
            });
        }
        for (const [kind, count] of redCounts.entries()) {
          const socket = kind === 0 ? 16 : 32;
          for (let group = 1; group <= count; group++)
            circuits.push({
              lines: route,
              cee: true,
              rating: socket,
              points: 1,
              socket,
              other: 0,
              limit: Math.min(inputLimit, POWER_RESERVE * socket),
              splitFrom: row.socket as number,
              group,
              sourceIndex: index,
              feederLines,
            });
        }
      } else {
        circuits.push({
          lines: route,
          cee,
          rating: row.rating as number,
          other: row.other as number,
          points,
          socket: cee ? (row.socket as number) : 16,
          occupied: usage === "occupied",
          sourceIndex: index,
          limit: 0,
        });
      }
    }
  } else {
    const rating = s.net === "single20" ? 20 : 16;
    const points = s.net === "single20" && s.moreSockets === "ja" ? 2 : 1;
    circuits = Array.from({ length: s.net === "two" ? 2 : 1 }, () => ({ lines: [0], cee: false, rating, other: 0, points, socket: 16, limit: 0 }));
  }
  let upstream: number[];
  if (details || shared) {
    if (!positive(s.feedA) || (s.feedA as number) > 250) return fail("Vul de kleinste bevestigde voedingsbeveiliging in tussen de aansluiting en deze uitgangen.", "feedA");
    const other = Array.from({ length: lines }, (_, i) => (s as unknown as Record<string, number>)["lineUse" + i]);
    const missingLine = other.findIndex((x) => !nonnegative(x));
    if (missingLine >= 0)
      return fail("Vul de andere gelijktijdige belasting per geleider in. Vul 0 in wanneer deze vrij is.", "lineUse" + missingLine);
    upstream = other.map((use, i) => Math.max(0, POWER_RESERVE * (s.feedA as number) - Math.max(use, branchOther[i])));
  } else {
    // Het eenvoudige geval vraagt de expliciete bevestiging dat de voeding alle
    // gekozen kringen tegelijk kan dragen.
    upstream = [circuits.reduce((n, c) => n + c.rating * POWER_RESERVE, 0)];
  }
  circuits = circuits.map((c) => ({ ...c, limit: c.occupied ? 0 : c.limit || Math.max(0, POWER_RESERVE * c.rating - c.other) }));
  // kW-grenzen dienen alleen om te snoeien. De echte toets gebeurt in ampère per pad.
  const branchUpper = circuits.reduce((n, c) => n + c.limit * (c.cee ? Math.sqrt(3) * 0.4 : 0.23), 0);
  const upper = system === "star" ? Math.min(branchUpper, upstream.reduce((sum, a) => sum + (a * 0.4) / Math.sqrt(3), 0)) : branchUpper;
  return {
    site: true,
    system,
    upstream,
    subfeeds,
    circuits,
    three: system === "star" && circuits.some((c) => c.cee && c.limit > 0),
    phases: [upper],
    why: "",
  };
}

export function netFor(s: Invoer): Net | null {
  const net = powerSurvey(s);
  return net.why ? null : (net as Net);
}

interface Typepost {
  key: string;
  d: Toestel;
  n: number;
  amps: number;
  three: boolean;
}

/**
 * Een driefasig toestel op een onderverdeler deelt ook de drie aanvoergeleiders
 * van die verdeler met zijn 230 V-uitgangen. Daarom worden hier alternatieve
 * plaatsingen geprobeerd in plaats van de eerste die past.
 */
function searchMixedOutlets(types: Typepost[], net: Net, search: Zoekbudget): Plek[] | false | null {
  const sockets = net.circuits.map((b, index) => ({ ...b, index })).filter((b) => b.cee && b.limit > 0);
  const triples = types.filter((t) => t.three),
    ordinary = types.filter((t) => !t.three);
  if (triples.reduce((sum, t) => sum + t.n, 0) > sockets.length) return false;
  const units = triples.flatMap((t) => Array(t.n).fill(t) as Typepost[]);
  const lines = net.upstream.concat(net.subfeeds),
    used = new Set<number>();
  const maximum = Math.min(search.left, search.perPackage),
    budget: Zoekbudget = { left: maximum, perPackage: maximum };
  function place(i: number): Plek[] | false | null {
    if (budget.left <= 0) return null;
    budget.left--;
    if (i === units.length) return searchElectric(ordinary, { ...net, upstream: lines.slice(0, 3), subfeeds: lines.slice(3) }, budget);
    const t = units[i],
      seen = new Set<string>();
    for (const b of sockets) {
      if (b.socket !== t.d.connectorA || used.has(b.index) || t.amps > b.limit + 1e-8 || t.amps > b.socket + 1e-8) continue;
      const resources = b.lines.concat(b.feederLines ?? []),
        key = resources.join(",") + "|" + b.limit;
      if (seen.has(key) || resources.some((j) => t.amps > lines[j] + 1e-8)) continue;
      seen.add(key);
      used.add(b.index);
      const before = resources.map((j) => lines[j]);
      for (const j of resources) lines[j] -= t.amps;
      const result = place(i + 1);
      if (result === null) return null;
      if (result !== false) return [{ key: t.key, branch: b.index, point: 0 }, ...result];
      resources.forEach((j, k) => (lines[j] = before[k]));
      used.delete(b.index);
    }
    return false;
  }
  const result = place(0);
  search.left -= maximum - budget.left;
  return result;
}

/**
 * Zoek een plaatsing van alle toestellen over de kringen.
 *
 * Eerst vier snelle pogingen met een andere voorkeursvolgorde; lukt geen
 * daarvan, dan volgt de volledige zoektocht met snoeigrenzen (`room`,
 * `enoughOutlets`) en een cache van doodlopende toestanden. `null` betekent
 * "budget op, onbeslist" — dat is iets anders dan `false`, "past niet".
 */
export function searchElectric(types: Typepost[], net: Net, search: Zoekbudget): Plek[] | false | null {
  if (types.some((t) => t.three) && net.circuits.some((b) => b.feederLines)) return searchMixedOutlets(types, net, search);
  const lines = net.upstream.concat(net.subfeeds ?? []),
    eps = 1e-8;
  const branches = net.circuits.map((c, index) => ({
    ...c,
    index,
    free: c.limit,
    resources: c.feederLine == null ? c.lines : [...c.lines, c.feederLine],
  }));
  const tri = types.filter((t) => t.three);
  types = types.filter((t) => !t.three);
  const order = branches.filter((b) => !b.cee),
    counts = new Map<number, number>();
  for (const b of order) counts.set(b.lines[0], (counts.get(b.lines[0]) ?? 0) + 1);
  order.sort((a, b) => (counts.get(a.lines[0]) as number) - (counts.get(b.lines[0]) as number) || a.lines[0] - b.lines[0] || a.free - b.free);
  const activeLines: number[][] = Array(order.length),
    suffixLines = new Set<number>();
  for (let k = order.length - 1; k >= 0; k--) {
    for (const j of order[k].resources) suffixLines.add(j);
    activeLines[k] = [...suffixLines];
  }
  const remaining = types.map((t) => t.n),
    choice: ({ t: number; point: number }[] | null)[] = order.map(() => null);
  // Elke geschikte CEE verbruikt dezelfde drie voedingsgeleiders. De kleinste
  // passende uitgang houdt alle grotere vrij voor wat er nog komt.
  const witness: Plek[] = [];
  for (const t of tri) {
    const sockets = branches
      .filter((b) => b.cee && b.socket === t.d.connectorA && b.free + eps >= t.amps && b.socket + eps >= t.amps && !b.used)
      .sort((a, b) => a.free - b.free);
    if (sockets.length < t.n || net.upstream.some((_, j) => lines[j] + eps < t.n * t.amps)) return false;
    for (let i = 0; i < t.n; i++) {
      sockets[i].used = true;
      witness.push({ key: t.key, branch: sockets[i].index, point: 0 });
    }
    for (let j = 0; j < net.upstream.length; j++) lines[j] -= t.n * t.amps;
  }
  if (!types.length) return witness;
  const demand = types.reduce((sum, t) => sum + t.n * t.amps, 0);
  // Verdeling van een typekeuze over de contactpunten van één kring. Eén toestel
  // per contactpunt mag tot de stekkerstroom, meerdere toestellen samen blijven
  // binnen de reserve van dat contactpunt.
  const arranged = new Map<string, { t: number; point: number }[] | null>();
  function arrange(counts: number[], points: number, socket: number): { t: number; point: number }[] | null {
    const key = points + "|" + socket + "|" + counts.join(",");
    if (arranged.has(key)) return arranged.get(key) as { t: number; point: number }[] | null;
    const list: number[] = [];
    counts.forEach((n, t) => {
      for (let i = 0; i < n; i++) list.push(t);
    });
    const load = Array(points).fill(0),
      result: { t: number; point: number }[] = [];
    // Een gevalideerde 230 V-kring voedt hoogstens 16 A, met contactpunten van
    // 16 A. Vanaf twee punten gaat elk volgend (kleiner) toestel naar het minst
    // belaste punt. Zijn alle punten bezet, dan draagt het nieuwe punt hoogstens
    // 2/3 van de kringbelasting — onder de gedeelde grens. Eén punt wordt
    // rechtstreeks tegen de gedeelde of individuele grens getoetst.
    for (const t of list) {
      const point = load.indexOf(Math.min(...load));
      const amps = types[t].amps,
        cap = load[point] > 0 ? POWER_RESERVE * socket : socket;
      if (load[point] + amps > cap + eps) {
        arranged.set(key, null);
        return null;
      }
      load[point] += amps;
      result.push({ t, point });
    }
    arranged.set(key, result);
    return result;
  }
  // Bovengrens voor wat de kringen vanaf positie k nog kunnen dragen, begrensd per geleider.
  function room(k: number): number {
    const cap = new Map<string, number>();
    for (let i = k; i < order.length; i++) {
      const b = order[i],
        key = b.lines.join("");
      cap.set(key, (cap.get(key) ?? 0) + Math.max(0, Math.min(b.free, b.points * b.socket)));
    }
    const L = lines.map((x) => Math.max(0, x));
    if (net.system !== "delta") return [...cap].reduce((n, [key, c]) => n + Math.min(c, L[Number(key)]), 0);
    const a = cap.get("01") ?? 0,
      b = cap.get("12") ?? 0,
      c = cap.get("20") ?? 0;
    return Math.min(a + b + c, (L[0] + L[1] + L[2]) / 2, L[0] + b, L[1] + c, L[2] + a, L[0] + L[1], L[1] + L[2], L[0] + L[2]);
  }
  // Snelle eerste poging: grootste toestellen eerst, telkens op de kring die
  // volgens de gekozen voorkeur het best past.
  function quick(prefer: (x: { b: typeof order[number]; free: number }, L: number[]) => number): { t: number; point: number }[][] | null {
    const L = lines.slice(),
      st = order.map((b) => ({ b, free: b.free, load: Array(b.points).fill(0), count: Array(b.points).fill(0), put: [] as { t: number; point: number }[] }));
    for (let t = 0; t < types.length; t++)
      for (let i = 0; i < types[t].n; i++) {
        const amps = types[t].amps;
        let best: { x: (typeof st)[number]; p: number; score: number } | null = null;
        for (const x of st) {
          if (x.free + eps < amps || x.b.resources.some((j) => L[j] + eps < amps)) continue;
          let p = -1;
          for (let q = 0; q < x.b.points; q++)
            if (x.count[q] && x.load[q] + amps <= POWER_RESERVE * x.b.socket + eps && (p < 0 || x.load[q] > x.load[p])) p = q;
          if (p < 0 && amps <= x.b.socket + eps) p = x.count.indexOf(0);
          if (p < 0) continue;
          const score = prefer(x, L);
          if (!best || score < best.score) best = { x, p, score };
        }
        if (!best) return null;
        const { x, p } = best;
        x.free -= amps;
        x.load[p] += amps;
        x.count[p]++;
        x.put.push({ t, point: p });
        for (const j of x.b.resources) L[j] -= amps;
      }
    return st.map((x) => x.put);
  }
  function enoughOutlets(k: number): boolean {
    let required = 0;
    for (let t = 0; t < types.length; t++) {
      const amps = types[t].amps;
      required += remaining[t];
      if (!remaining[t]) continue;
      let available = 0;
      const perLine = lines.map(() => 0);
      for (let j = k; j < order.length; j++) {
        const b = order[j];
        const byPoint = amps <= b.socket + eps ? Math.max(1, Math.floor((POWER_RESERVE * b.socket + eps) / amps)) : 0;
        const capacity = Math.min(byPoint * b.points, Math.floor((b.free + eps) / amps));
        if (net.system === "delta") available += capacity;
        else perLine[b.lines[0]] += capacity;
      }
      if (net.system !== "delta") available = perLine.reduce((v, n, j) => v + Math.min(n, Math.floor((lines[j] + eps) / amps)), 0);
      if (available < required) return false;
    }
    return true;
  }
  if (demand > room(0) + eps || !enoughOutlets(0)) return false;
  let plan: ({ t: number; point: number }[] | null)[] | null = null;
  for (const prefer of [
    (x: { b: { lines: number[] }; free: number }, L: number[]) => -Math.min(...x.b.lines.map((j) => L[j])) * 1000 + x.free,
    (x: { free: number }) => x.free,
    (x: { free: number }) => -x.free,
    () => 0,
  ] as ((x: { b: typeof order[number]; free: number }, L: number[]) => number)[]) {
    plan = quick(prefer);
    if (plan) break;
  }
  // Grenzen tellen zowel kringtoestanden als deelcombinaties. Een uitstap op het
  // budget plant zich apart voort en belandt nooit in de negatieve cache.
  let steps = Math.min(search.left, search.perPackage);
  const initial = steps;
  const exhausted = () => steps-- <= 0;
  const dead = new Set<string>();
  function fill(k: number): boolean | null {
    if (exhausted()) return null;
    const rest = remaining.reduce((n, c, t) => n + c * types[t].amps, 0);
    if (remaining.every((n) => n === 0)) return true;
    if (k === order.length || rest > room(k) + eps || !enoughOutlets(k)) return false;
    if (k === order.length - 1) {
      const b = order[k];
      if (rest > b.free + eps || b.resources.some((j) => rest > lines[j] + eps)) return false;
      const layout = arrange(remaining, b.points, b.socket);
      if (!layout) return false;
      choice[k] = layout;
      return true;
    }
    const state = k + "|" + remaining.join(",") + "|" + activeLines[k].map((j) => lines[j]).join(",");
    if (dead.has(state)) return false;
    const b = order[k],
      cap = Math.min(b.free, ...b.resources.map((j) => lines[j]));
    // Alle typekeuzes die binnen deze kring en haar geleiders passen. De grootste toestellen komen eerst aan bod.
    const pick = types.map(() => 0),
      tail = Array(types.length + 1).fill(0);
    for (let i = types.length - 1; i >= 0; i--) tail[i] = tail[i + 1] + types[i].amps * remaining[i];
    const minimumHere = rest - room(k + 1);
    function tryCounts(t: number, total: number): boolean | null {
      if (exhausted()) return null;
      if (total + tail[t] + eps < minimumHere) return false;
      if (t < types.length) {
        const max = Math.min(remaining[t], Math.floor((cap - total + eps) / types[t].amps));
        for (let n = max; n >= 0; n--) {
          pick[t] = n;
          const status = tryCounts(t + 1, total + n * types[t].amps);
          if (status !== false) return status;
        }
        return false;
      }
      const layout = arrange(pick, b.points, b.socket);
      if (!layout) return false;
      const before = b.resources.map((j) => lines[j]);
      for (const j of b.resources) lines[j] -= total;
      for (let j = 0; j < pick.length; j++) remaining[j] -= pick[j];
      choice[k] = layout;
      const status = fill(k + 1);
      if (status !== true) {
        for (let j = 0; j < pick.length; j++) remaining[j] += pick[j];
        b.resources.forEach((v, j) => (lines[v] = before[j]));
        choice[k] = null;
      }
      return status;
    }
    const found = tryCounts(0, 0);
    if (found === false) dead.add(state);
    return found;
  }
  if (!plan) {
    const found = fill(0);
    search.left -= initial - Math.max(0, steps);
    if (found !== true) return found as false | null;
    plan = choice.map((layout) => layout ?? []);
  }
  order.forEach((b, k) => {
    for (const { t, point } of (plan as { t: number; point: number }[][])[k]) witness.push({ key: types[t].key, branch: b.index, point });
  });
  return witness;
}

export interface Stroomrapport {
  branches: (Kring & { free: number; paths: number[]; alloc: { id: string; name: string; amps: number; point: number }[] })[];
  lines: number[];
  subfeeds: number[];
}

/** De gevonden plaatsing uitschrijven per kring, zodat de technieker ze kan nalopen. */
export function electricReport(items: Post[], net: Net, slots: Plek[]): Stroomrapport | false {
  const branches = net.circuits.map((c) => ({ ...c, free: c.limit, paths: Array(c.points).fill(c.socket), alloc: [] as { id: string; name: string; amps: number; point: number }[] }));
  const lines = net.upstream.concat(net.subfeeds ?? []),
    assigned = new Map<string, Plek[]>();
  for (const slot of slots) {
    if (!assigned.has(slot.key)) assigned.set(slot.key, []);
    (assigned.get(slot.key) as Plek[]).push(slot);
  }
  for (const { d, n } of items) {
    const amps = runningAmps(d);
    if (!amps) continue;
    const pool = assigned.get(electricalKey(d, amps));
    for (let i = 0; i < n; i++) {
      const slot = pool?.pop();
      if (!slot) return false;
      const b = branches[slot.branch],
        point = slot.point,
        three = d.plug === "400",
        eps = 1e-8;
      if (!b || !Number.isInteger(point) || point < 0 || point >= b.points || three !== b.cee || (three && (b.alloc.length || d.connectorA !== b.socket))) return false;
      const used = b.socket - b.paths[point],
        shared = b.feederLines ?? (b.feederLine == null ? [] : [b.feederLine]);
      if (
        amps > b.free + eps ||
        used + amps > (used > 0 ? POWER_RESERVE : 1) * b.socket + eps ||
        b.lines.some((j) => amps > lines[j] + eps) ||
        shared.some((j) => amps > lines[j] + eps)
      )
        return false;
      b.free -= amps;
      b.paths[point] -= amps;
      for (const j of b.lines) lines[j] -= amps;
      for (const j of shared) lines[j] -= amps;
      b.alloc.push({ id: d.id, name: d.name, amps, point: point + 1 });
    }
  }
  return { branches, lines: lines.slice(0, net.upstream.length), subfeeds: lines.slice(net.upstream.length) };
}

/**
 * Of deze toestellen over de kringen te verdelen zijn, met de gevonden
 * verdeling als `report`.
 *
 * Eerder bevestigde en eerder afgewezen samenstellingen worden hergebruikt: een
 * deelverzameling van wat paste, past ook; een superset van wat niet paste,
 * past evenmin. Dat scheelt het leeuwendeel van de zoektochten.
 */
export function placeElectric(items: Post[], net: Net | null, report = false): Stroomrapport | boolean {
  if (!net?.site) return false;
  if (net.electricSearch) net.electricSearch.last = "impossible";
  const types = new Map<string, Typepost>();
  for (const { d, n } of items) {
    if (!Number.isSafeInteger(n) || n < 0) return false;
    if (!n) continue;
    const amps = runningAmps(d);
    if (!amps) continue;
    if (!Number.isFinite(amps) || (d.plug !== "230" && !(net.three && d.plug === "400"))) return false;
    const key = electricalKey(d, amps);
    if (types.has(key)) (types.get(key) as Typepost).n += n;
    else types.set(key, { key, d, n, amps, three: d.plug === "400" });
  }
  const sig = new Map(Array.from(types, ([key, t]) => [key, t.n]));
  const search = (net.electricSearch ??= {
    ...(net.compareSupply ? COMPARISON_ELECTRIC_BUDGET : DEFAULT_ELECTRIC_BUDGET),
    yes: [],
    no: [],
    unresolved: new Set<string>(),
  });
  const within = (a: Map<string, number>, b: Map<string, number>) => {
    for (const [key, n] of a) if (n > (b.get(key) ?? 0)) return false;
    return true;
  };
  const stamp = JSON.stringify([...sig].sort(([a], [b]) => a.localeCompare(b)));
  function confirmed(witness: Plek[]): Stroomrapport | boolean {
    (search as Zoekbudget).last = "placed";
    (search as Zoekbudget).unresolved?.delete(stamp);
    net?.exactAllocations?.set(stamp, witness);
    return report ? electricReport(items, net as Net, witness) : true;
  }
  // Het voorraadoverzicht vraagt ook alle gedomineerde pakketten en hun
  // stroomrapport op. Zoek die rechtstreeks op, zonder telkens de volledige
  // lijst met eerder bevestigde deelverzamelingen te doorlopen.
  if (net.exactAllocations?.has(stamp)) {
    const witness = net.exactAllocations.get(stamp);
    return witness ? confirmed(witness as Plek[]) : false;
  }
  for (const v of search.no as Map<string, number>[])
    if (within(v, sig)) {
      search.last = "impossible";
      search.unresolved?.delete(stamp);
      return false;
    }
  for (const v of search.yes as { sig: Map<string, number>; witness: Plek[] }[]) if (within(sig, v.sig)) return confirmed(v.witness);
  if (search.unresolved?.has(stamp)) {
    search.last = "unknown";
    return false;
  }
  const list = [...types.values()].sort((a, b) => b.amps - a.amps || a.key.localeCompare(b.key));
  const witness = searchElectric(list, net, search);
  if (witness === null) {
    search.interrupted = true;
    search.last = "unknown";
    search.unresolved?.add(stamp);
    return false;
  }
  if (witness === false) {
    if (net.exactAllocations) {
      net.exactAllocations.set(stamp, false);
      return false;
    }
    search.no = (search.no as Map<string, number>[]).filter((v) => !within(sig, v));
    (search.no as Map<string, number>[]).push(sig);
    search.last = "impossible";
    return false;
  }
  if (net.exactAllocations) return confirmed(witness);
  search.yes = (search.yes as { sig: Map<string, number>; witness: Plek[] }[]).filter((v) => !within(v.sig, sig));
  (search.yes as { sig: Map<string, number>; witness: Plek[] }[]).push({ sig, witness });
  return confirmed(witness);
}

/** Of de opstelling op deze voeding past — in ampère bij een opgemeten werf, anders in kW. */
export function fits(items: Post[], net: Net | null): boolean {
  if (!net) return false;
  if (net.site) return !!placeElectric(items, net);
  if (items.reduce((v, e) => v + e.n * e.d.kw, 0) > net.phases.reduce((v, k) => v + k, 0) + 1e-8) return false;
  const phases = [...net.phases],
    single: number[] = [];
  for (const { d, n } of items) {
    if (d.plug === "400") {
      if (!net.three) return false;
      for (let i = 0; i < 3; i++) phases[i] -= (d.kw * n) / 3;
    } else {
      if (net.three && d.kw > 2.944 + 1e-8) return false;
      for (let i = 0; i < n; i++) single.push(d.kw);
    }
  }
  if (phases.some((x) => x < -1e-8)) return false;
  single.sort((a, b) => b - a);
  // Een verworpen tussenstand (toestelindex + resterende fasebelasting) wordt maar één keer onderzocht.
  const dead = new Set<string>();
  function distribute(i: number): boolean {
    if (i === single.length) return true;
    const state = i + "|" + phases.map((v) => Math.round(v * 1e6)).sort((a, b) => a - b).join(",");
    if (dead.has(state)) return false;
    const seen = new Set<number>();
    for (let j = 0; j < phases.length; j++) {
      const v = phases[j],
        key = Math.round(v * 1e6);
      if (v + 1e-8 < single[i] || seen.has(key)) continue;
      seen.add(key);
      phases[j] -= single[i];
      if (distribute(i + 1)) return true;
      phases[j] = v;
    }
    dead.add(state);
    return false;
  }
  return distribute(0);
}
