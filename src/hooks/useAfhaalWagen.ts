import { useCallback, useSyncExternalStore } from "react";
import { PICKUP_BY_KEY } from "@/data/afhalen";
import { WAGEN_EVENT, WAGEN_KEY } from "@/hooks/useWagenAantal";
import { normalizeDays, normalizeExtras, normalizeSlot, parseSelection, serializeSelection, type PickupExtras } from "@/lib/afhalen";
import { EVENTS, push as pushDataLaag } from "@/lib/gtm";

/**
 * De winkelwagen van de afhaalwebshop.
 *
 * Afhalen was één lange pagina: toestellen, datum, gegevens en betalen onder
 * elkaar. Nu loopt het als een webshop over vier routes — producten,
 * winkelwagen, boeking, bevestiging — en de keuze moet die overgangen
 * overleven, net als een herlaad of een tweede tabblad. Vandaar localStorage
 * en geen React-state: wie morgen terugkomt, vindt zijn wagen terug.
 *
 * Wat hier staat is een voorkeur, geen bestelling. De selectie gaat altijd
 * door `parseSelection` (onbekende sleutels en aantallen boven de vloot vallen
 * weg), en `api/afhaal-checkout.ts` herrekent alles server-side.
 */
export interface AfhaalWagen {
  /** Aantal per `product_key`, al begrensd op wat er in het rek staat. */
  qty: Record<string, number>;
  /** Huurperiode in dagen — altijd een van `PICKUP_PERIODS`. */
  days: number;
  /** Afhaaldatum `YYYY-MM-DD`; leeg tot de bezoeker er een kiest. */
  date: string;
  slot: string;
  /** Opmerking die al klaarstaat, bv. de condenspomp van de toebehorenfiche. */
  note: string;
  /** Afhalen of leveren; `""` tot de bezoeker kiest. Dat is de eerste vraag. */
  wijze: "" | "afhalen" | "leveren";
  /** Postcode en land van het leveradres, voor de transportprijs in de wagen. */
  postcode: string;
  land: "BE" | "NL";
  /**
   * De extra's uit de vierde stap: condenspompen en de keuzes uit `EXTRAS`.
   * Een voorkeur zoals de rest van de wagen -- `api/afhaal-checkout.ts`
   * herrekent ze, en `normalizeExtras` gooit eruit wat het portaal niet kent.
   */
  extras: PickupExtras;
}

const KEY = WAGEN_KEY;

/** Twee weken: de periode die de meeste afhalers nemen, en die het ontwerp toont. */
const LEEG: AfhaalWagen = {
  qty: {},
  days: 14,
  date: "",
  slot: normalizeSlot(""),
  note: "",
  wijze: "",
  postcode: "",
  land: "BE",
  extras: { pumps: 0, keuzes: [] },
};

function zuiver(raw: Partial<AfhaalWagen> | null | undefined): AfhaalWagen {
  if (!raw || typeof raw !== "object") return LEEG;
  const qty: Record<string, number> = {};
  for (const line of parseSelection(serializeSelection((raw.qty as Record<string, number>) ?? {})))
    qty[line.product.key] = line.qty;
  return {
    qty,
    days: raw.days === undefined ? LEEG.days : normalizeDays(raw.days),
    extras: normalizeExtras(raw.extras),
    date: typeof raw.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.date) ? raw.date : "",
    slot: normalizeSlot(raw.slot),
    note: typeof raw.note === "string" ? raw.note.slice(0, 500) : "",
    wijze: raw.wijze === "afhalen" || raw.wijze === "leveren" ? raw.wijze : "",
    postcode: typeof raw.postcode === "string" ? raw.postcode.slice(0, 10) : "",
    land: raw.land === "NL" ? "NL" : "BE",
  };
}

/*
  `useSyncExternalStore` wil een stabiele snapshot: hetzelfde object zolang de
  opgeslagen tekst niet verandert. Anders rendert React eindeloos opnieuw.
*/
let cacheRaw: string | null | undefined;
let cacheWagen: AfhaalWagen = LEEG;
const luisteraars = new Set<() => void>();

function lees(): AfhaalWagen {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // Privémodus zonder opslag: de wagen leeft dan enkel in het geheugen.
    return cacheWagen;
  }
  if (raw === cacheRaw) return cacheWagen;
  cacheRaw = raw;
  try {
    cacheWagen = zuiver(raw ? (JSON.parse(raw) as Partial<AfhaalWagen>) : null);
  } catch {
    cacheWagen = LEEG;
  }
  return cacheWagen;
}

function schrijf(next: AfhaalWagen): void {
  const clean = zuiver(next);
  const raw = JSON.stringify(clean);
  cacheRaw = raw;
  cacheWagen = clean;
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    // Zie `lees`: zonder opslag blijft de wagen staan tot de pagina sluit.
  }
  luisteraars.forEach((fn) => fn());
  // Het mandje in de header (useWagenAantal) luistert hierop: `storage` vuurt niet in dit tabblad.
  window.dispatchEvent(new Event(WAGEN_EVENT));
}

function abonneer(fn: () => void): () => void {
  luisteraars.add(fn);
  // Een ander tabblad dat de wagen wijzigt, werkt deze pagina ook bij.
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) fn();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    luisteraars.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

/*
  Bij de prerender en de hydratatie is de wagen leeg: wat in localStorage
  staat, kent de build niet. React wisselt na de hydratatie zelf naar de echte
  inhoud, zonder de #418-fout die een initializer met `localStorage` gaf.
*/
const serverWagen = () => LEEG;

export function useAfhaalWagen() {
  const wagen = useSyncExternalStore(abonneer, lees, serverWagen);

  const zet = useCallback((patch: Partial<AfhaalWagen>) => schrijf({ ...lees(), ...patch }), []);

  const zetAantal = useCallback((key: string, aantal: number) => {
    const max = PICKUP_BY_KEY[key]?.max ?? 0;
    const huidig = lees();
    const nieuw = Math.max(0, Math.min(max, Math.floor(aantal)));
    schrijf({ ...huidig, qty: { ...huidig.qty, [key]: nieuw } });
    /*
      Alleen een toestel erbíj is een signaal voor Google Ads; een toestel
      wegnemen of het aantal terugzetten is er geen. Zonder die vergelijking
      telde elke klik op de min-knop ook als "winkelwagen gevuld" en was het
      event waardeloos om op te bieden.
    */
    if (nieuw > (huidig.qty[key] ?? 0)) {
      pushDataLaag(EVENTS.winkelwagen, { toestel: key, aantal: nieuw, dagen: huidig.days });
    }
  }, []);

  const stap = useCallback(
    (key: string, delta: number) => zetAantal(key, (lees().qty[key] ?? 0) + delta),
    [zetAantal],
  );

  const leeg = useCallback(() => schrijf({ ...lees(), qty: {} }), []);

  return { wagen, zet, zetAantal, stap, leeg };
}

/** De selectie als `"ttk170:2,ttv4500:1"`, voor de API en de URL. */
export function wagenSelectie(wagen: AfhaalWagen): string {
  return serializeSelection(wagen.qty);
}

/** Voor tests: de opslag en de cache terug op nul. */
export function _resetAfhaalWagen(): void {
  cacheRaw = undefined;
  cacheWagen = LEEG;
  try {
    localStorage.removeItem(KEY);
  } catch {
    // niets
  }
}
