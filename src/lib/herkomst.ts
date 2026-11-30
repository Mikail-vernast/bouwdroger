/**
 * Herkomst van een bezoek: via welke pagina en welke verwijzer de klant
 * binnenkwam, vastgelegd bij de eerste pageview van het tabblad.
 *
 * Het portaal wil per webshoporder kunnen tonen wat SEO oplevert. Tot nu toe
 * droeg geen enkele order een sessie, landingspagina of verwijzer — de
 * boekingspagina is zelden de eerste pagina, en tegen dat iemand betaalt is
 * `document.referrer` allang die van de vorige interne pagina.
 *
 * Vandaar: één keer vastleggen in sessionStorage (per tabblad, overleeft de
 * terugkeer van Stripe), en latere pagina's overschrijven niets. De checkout
 * stuurt het mee, de server valideert het opnieuw (`parseHerkomst`) en zet het
 * in de Stripe-metadata, en `sessionToVernast` geeft het door aan het portaal.
 *
 * De pure functies hieronder kennen geen `window`; enkel `captureEntry`,
 * `readEntry` en `funnelSessionId` raken de browser aan, en die zijn veilig bij
 * de prerender (geen window) en bij geblokkeerde storage.
 */

/** Waar de eerste pageview bewaard wordt. */
export const ENTRY_KEY = "vernast_entry:bouwdroger";

/**
 * Dezelfde sleutel als in `src/hooks/useFunnelMeting.ts`. Hier gedupliceerd in
 * plaats van geïmporteerd: die hook is een React-module en exporteert de
 * sleutel niet.
 */
export const FUNNEL_SESSION_KEY = "vernast_funnel_session:bouwdroger-huren";

/** Stripe-metadata en het portaal: max 500 tekens per waarde. */
export const MAX_LEN = 500;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Klik-ID's van advertentienetwerken: wie er een draagt, kwam via een betaalde klik. */
const PAID_CLICK_IDS = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid"] as const;
const PAID_MEDIUMS = new Set(["cpc", "ppc", "paid", "paidsocial"]);
const KEPT_UTM = ["utm_source", "utm_medium", "utm_campaign"] as const;

export interface Herkomst {
  entry_referrer?: string;
  entry_landing?: string;
  entry_paid_click?: boolean;
}

export interface HerkomstMetPayload extends Herkomst {
  funnel_session_id?: string;
}

/** Hostnaam zonder `www.`, zodat www en kaal domein als hetzelfde tellen. */
function bareHost(host: string): string {
  return host.toLowerCase().replace(/^www\./, "");
}

/**
 * De verwijzer als origin+pathname, of `undefined` als hij leeg is, geen
 * http(s) is, of van deze site zelf komt.
 */
export function externalReferrer(referrer: string, currentHost: string): string | undefined {
  if (!referrer) return undefined;
  let url: URL;
  try {
    url = new URL(referrer);
  } catch {
    return undefined;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
  if (bareHost(url.hostname) === bareHost(currentHost)) return undefined;
  return `${url.origin}${url.pathname}`.slice(0, MAX_LEN);
}

/** Pathname met alleen utm_source/utm_medium/utm_campaign als query. */
export function landingOf(url: URL): string {
  const kept = new URLSearchParams();
  for (const key of KEPT_UTM) {
    const value = url.searchParams.get(key);
    if (value) kept.set(key, value);
  }
  const query = kept.toString();
  return `${url.pathname}${query ? `?${query}` : ""}`.slice(0, MAX_LEN);
}

/** Kwam dit bezoek binnen via een betaalde klik? */
export function isPaidClick(url: URL): boolean {
  if (PAID_CLICK_IDS.some((key) => url.searchParams.has(key))) return true;
  const medium = url.searchParams.get("utm_medium")?.trim().toLowerCase();
  return medium ? PAID_MEDIUMS.has(medium) : false;
}

/** URL + referrer van de eerste pagina → de drie herkomstvelden. */
export function entryFromLocation(href: string, referrer: string): Herkomst {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return {};
  }
  const out: Herkomst = {
    entry_landing: landingOf(url),
    entry_paid_click: isPaidClick(url),
  };
  const ref = externalReferrer(referrer, url.hostname);
  if (ref) out.entry_referrer = ref;
  return out;
}

/**
 * Strenge validatie van wat de browser meestuurt. Alles wat niet klopt valt
 * weg; er gaat nooit iets door dat niet in Stripe-metadata past.
 */
export function parseHerkomst(value: unknown): HerkomstMetPayload {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const raw = value as Record<string, unknown>;
  const out: HerkomstMetPayload = {};

  if (typeof raw.funnel_session_id === "string" && UUID.test(raw.funnel_session_id)) {
    out.funnel_session_id = raw.funnel_session_id.toLowerCase();
  }
  if (typeof raw.entry_referrer === "string") {
    const ref = raw.entry_referrer.trim();
    // Enkel een absolute http(s)-URL; geen vrije tekst in de metadata.
    if (ref && ref.length <= MAX_LEN && /^https?:\/\/[^\s]+$/i.test(ref)) out.entry_referrer = ref;
  }
  if (typeof raw.entry_landing === "string") {
    const landing = raw.entry_landing.trim();
    if (landing.startsWith("/") && landing.length <= MAX_LEN && !/\s/.test(landing)) {
      out.entry_landing = landing;
    }
  }
  if (typeof raw.entry_paid_click === "boolean") out.entry_paid_click = raw.entry_paid_click;
  return out;
}

/** Stripe-metadata-sleutels, in de volgorde van het contract met het portaal. */
export const HERKOMST_META = {
  funnel_session_id: "funnel_sessie",
  entry_referrer: "herkomst_referrer",
  entry_landing: "herkomst_landing",
  entry_paid_click: "herkomst_betaald",
} as const;

/** Gevalideerde herkomst → Stripe-metadata (alleen wat bekend is). */
export function herkomstToMetadata(herkomst: HerkomstMetPayload): Record<string, string> {
  const out: Record<string, string> = {};
  if (herkomst.funnel_session_id) out[HERKOMST_META.funnel_session_id] = herkomst.funnel_session_id;
  if (herkomst.entry_referrer) out[HERKOMST_META.entry_referrer] = herkomst.entry_referrer;
  if (herkomst.entry_landing) out[HERKOMST_META.entry_landing] = herkomst.entry_landing;
  if (typeof herkomst.entry_paid_click === "boolean") {
    out[HERKOMST_META.entry_paid_click] = herkomst.entry_paid_click ? "1" : "0";
  }
  return out;
}

/**
 * Stripe-metadata → de vier payloadvelden. Valideert opnieuw: de metadata is
 * op zich vertrouwd, maar zo kan een oude of met de hand aangepaste sessie
 * niets doorgeven wat het portaal niet verwacht.
 */
export function herkomstFromMetadata(
  metadata: Record<string, string> | null | undefined,
): HerkomstMetPayload {
  if (!metadata) return {};
  const paid = metadata[HERKOMST_META.entry_paid_click];
  return parseHerkomst({
    funnel_session_id: metadata[HERKOMST_META.funnel_session_id],
    entry_referrer: metadata[HERKOMST_META.entry_referrer],
    entry_landing: metadata[HERKOMST_META.entry_landing],
    entry_paid_click: paid === "1" ? true : paid === "0" ? false : undefined,
  });
}

/* ---------- browser ---------- */

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Legt de herkomst vast bij de eerste pageview van dit tabblad. Een tweede
 * aanroep — volgende pagina, terugkeer van Stripe — verandert niets.
 */
export function captureEntry(): void {
  const store = storage();
  if (!store) return;
  try {
    if (store.getItem(ENTRY_KEY)) return;
    const entry = entryFromLocation(window.location.href, document.referrer);
    store.setItem(ENTRY_KEY, JSON.stringify(entry));
  } catch {
    // Geblokkeerde of volle storage: dan zonder herkomst, nooit een fout.
  }
}

/** De vastgelegde herkomst, gevalideerd; leeg als er niets (bruikbaars) staat. */
export function readEntry(): Herkomst {
  const store = storage();
  if (!store) return {};
  try {
    const raw = store.getItem(ENTRY_KEY);
    if (!raw) return {};
    const entry: Herkomst = parseHerkomst(JSON.parse(raw));
    // De funnelsessie komt uit haar eigen sleutel, nooit uit deze.
    delete (entry as HerkomstMetPayload).funnel_session_id;
    return entry;
  } catch {
    return {};
  }
}

/** De sessie-id van de funnelmeting, als die er is en een geldige uuid is. */
export function funnelSessionId(): string | undefined {
  const store = storage();
  if (!store) return undefined;
  try {
    const id = store.getItem(FUNNEL_SESSION_KEY);
    return id && UUID.test(id) ? id : undefined;
  } catch {
    return undefined;
  }
}

/** Wat de checkout meestuurt: herkomst plus funnelsessie, alleen wat bekend is. */
export function herkomstVoorCheckout(): HerkomstMetPayload {
  const id = funnelSessionId();
  return { ...readEntry(), ...(id ? { funnel_session_id: id } : {}) };
}
