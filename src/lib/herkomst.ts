/**
 * Herkomst van een bezoek: via welke pagina en welke verwijzer de klant
 * binnenkwam.
 *
 * Het portaal wil per webshoporder kunnen tonen wat SEO oplevert. Tot nu toe
 * droeg geen enkele order een sessie, landingspagina of verwijzer — de
 * boekingspagina is zelden de eerste pagina, en tegen dat iemand betaalt is
 * `document.referrer` allang die van de vorige interne pagina.
 *
 * Deze module is puur: geen `window`, geen `document`. Ze wordt ook door de
 * Worker gebruikt (`api/checkout.ts`, `api/afhaal-checkout.ts`,
 * `vernastOrder.ts`), en `tsconfig.worker.json` kent geen DOM. Wat de browser
 * aanraakt staat in `herkomstBrowser.ts` — importeer die nooit vanuit `api/`.
 */

/** Waar de herkomst van dit tabblad bewaard wordt. */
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

/**
 * Klik-ID's die altijd op een betaalde klik wijzen. `fbclid` hoort er bewust
 * niet bij: Facebook plakt die ook aan organische links. Die telt enkel samen
 * met een betaald `utm_medium`.
 */
const PAID_CLICK_IDS = ["gclid", "gbraid", "wbraid", "msclkid"] as const;
/** Alle klik-ID's, ook `fbclid`: elk ervan maakt van een pageview een nieuwe binnenkomst. */
const CLICK_IDS = [...PAID_CLICK_IDS, "fbclid"] as const;
/** Betaalde mediums: cpc, cpm, ppc, paid_social, paidsearch, display, retargeting, … */
const PAID_MEDIUM = /^(.*cp.*|ppc|paid.*|display|retargeting)$/i;
const KEPT_UTM = ["utm_source", "utm_medium", "utm_campaign"] as const;
/** Een utm-waarde die mee mag: geen e-mailadressen, geen vrije tekst. */
const UTM_VALUE = /^[A-Za-z0-9._-]{1,100}$/;

/** Een Android-app als verwijzer, bv. de Google-app: `android-app://<package>/`. */
const ANDROID_APP = /^android-app:\/\/([a-z0-9._]+)(?:[/?#].*)?$/i;

/** Basis om een los pad te kunnen parsen; komt nooit in de uitvoer. */
const PATH_BASE = "https://pad.invalid";

export interface Herkomst {
  entry_referrer?: string;
  entry_landing?: string;
  entry_paid_click?: boolean;
}

export interface HerkomstMetPayload extends Herkomst {
  funnel_session_id?: string;
}

/**
 * Of een string goed gevormde Unicode is. Een losse surrogaat (`"\ud800"`)
 * laat de serializer van Stripe gooien (`URIError: URI malformed`), en dan
 * valt de hele checkout in het foutpad.
 */
export function isWellFormed(value: string): boolean {
  try {
    encodeURIComponent(value);
    return true;
  } catch {
    return false;
  }
}

/** Hostnaam zonder `www.`, zodat www en kaal domein als hetzelfde tellen. */
function bareHost(host: string): string {
  return host.toLowerCase().replace(/^www\./, "");
}

/** Een niet-lege queryparameter. `?gclid=` telt niet. */
function hasValue(url: URL, key: string): boolean {
  return Boolean(url.searchParams.get(key)?.trim());
}

/**
 * Een verwijzer genormaliseerd: http(s) als origin+pathname (geen query,
 * fragment of inloggegevens), een Android-app als `android-app://<package>/`.
 * Al de rest — en alles langer dan 500 tekens — geeft `undefined`.
 */
export function normalizeReferrer(raw: string): string | undefined {
  if (!isWellFormed(raw)) return undefined;
  const value = raw.trim();
  if (!value) return undefined;

  const app = ANDROID_APP.exec(value);
  if (app) return `android-app://${app[1].toLowerCase()}/`;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return undefined;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
  const out = `${url.origin}${url.pathname}`;
  return out.length <= MAX_LEN ? out : undefined;
}

export type ReferrerKind =
  | { kind: "direct" }
  | { kind: "internal" }
  | { kind: "external"; referrer: string };

/**
 * Wat de verwijzer zegt over de herkomst.
 *
 * - leeg (of onbruikbaar): direct bezoek;
 * - van deze site zelf: interne navigatie, of een nieuw tabblad zonder kopie
 *   van de sessionStorage, of een terugkeer na een betaalapp. Daar valt geen
 *   herkomst uit af te leiden;
 * - anders: externe verwijzer, genormaliseerd. Zustersites (vernast.be, …)
 *   tellen bewust als extern.
 */
export function classifyReferrer(referrer: string, currentHost: string): ReferrerKind {
  const normalized = normalizeReferrer(referrer);
  if (!normalized) return { kind: "direct" };
  if (normalized.startsWith("http")) {
    const host = new URL(normalized).hostname;
    if (bareHost(host) === bareHost(currentHost)) return { kind: "internal" };
  }
  return { kind: "external", referrer: normalized };
}

/**
 * Pad + enkel utm_source/utm_medium/utm_campaign, en die alleen als hun
 * waarde onschuldig is. Andere query's (e-mail, session_id, …) en het fragment
 * vallen weg. `undefined` als het pad te lang is.
 */
export function landingOf(url: URL): string | undefined {
  const kept = new URLSearchParams();
  for (const key of KEPT_UTM) {
    const value = url.searchParams.get(key);
    if (value && UTM_VALUE.test(value)) kept.set(key, value);
  }
  const query = kept.toString();
  const out = `${url.pathname}${query ? `?${query}` : ""}`;
  return out.length <= MAX_LEN ? out : undefined;
}

/** Een landing uit de browser opnieuw normaliseren op de server. */
export function normalizeLanding(raw: string): string | undefined {
  if (!isWellFormed(raw) || raw.length > 2000) return undefined;
  const value = raw.trim();
  if (!value.startsWith("/") || value.startsWith("//") || /\s/.test(value)) return undefined;
  let url: URL;
  try {
    url = new URL(value, PATH_BASE);
  } catch {
    return undefined;
  }
  if (url.origin !== PATH_BASE) return undefined;
  return landingOf(url);
}

export function isPaidMedium(medium: string | null): boolean {
  return PAID_MEDIUM.test(medium?.trim() ?? "");
}

/** Kwam dit bezoek binnen via een betaalde klik? */
export function isPaidClick(url: URL): boolean {
  if (PAID_CLICK_IDS.some((key) => hasValue(url, key))) return true;
  // Een betaald medium volstaat; `fbclid` zonder betaald medium is organisch.
  return isPaidMedium(url.searchParams.get("utm_medium"));
}

/**
 * Wat er bij deze pageview in de storage moet: de nieuwe herkomst, of `null`
 * om niets te schrijven.
 *
 * - Een pageview met een externe verwijzer, een niet-lege klik-ID of een
 *   `utm_medium` is een nieuwe binnenkomst en vervangt wat er stond — wie eerst
 *   organisch kwam en later via een advertentie terug, kwam die tweede keer via
 *   de advertentie.
 * - Interne navigatie, of een lege verwijzer zonder klik-ID of utm, laat een
 *   bestaande herkomst staan.
 * - Zonder bestaande herkomst: een lege verwijzer is "direct"; een verwijzer
 *   van deze site zelf is onbekend, en dan schrijven we niets in plaats van
 *   ten onrechte "direct, niet betaald".
 */
export function decideEntry(href: string, referrer: string, hasExisting: boolean): Herkomst | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  /*
    De terugkeer na Bancontact, iDEAL of Klarna draagt `session_id` en komt
    van het domein van de bank. Dat is geen nieuwe binnenkomst; de order
    droeg zijn herkomst al mee bij het aanmaken van de sessie.
  */
  if (hasExisting && hasValue(url, "session_id")) return null;

  const ref = classifyReferrer(referrer, url.hostname);
  const marked = CLICK_IDS.some((key) => hasValue(url, key)) || hasValue(url, "utm_medium");
  const fresh = ref.kind === "external" || marked;

  if (hasExisting && !fresh) return null;
  if (!hasExisting && ref.kind === "internal" && !marked) return null;

  const out: Herkomst = { entry_paid_click: isPaidClick(url) };
  const landing = landingOf(url);
  if (landing) out.entry_landing = landing;
  if (ref.kind === "external") out.entry_referrer = ref.referrer;
  return out;
}

/**
 * Strenge validatie van wat de browser meestuurt. Alles wat niet klopt valt
 * weg; er gaat nooit iets door dat niet in Stripe-metadata past. Referrer en
 * landing worden opnieuw genormaliseerd — de server vertrouwt de normalisatie
 * van de browser niet.
 */
export function parseHerkomst(value: unknown): HerkomstMetPayload {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const raw = value as Record<string, unknown>;
  const out: HerkomstMetPayload = {};

  if (typeof raw.funnel_session_id === "string" && UUID.test(raw.funnel_session_id)) {
    out.funnel_session_id = raw.funnel_session_id.toLowerCase();
  }
  if (typeof raw.entry_referrer === "string" && raw.entry_referrer.length <= 2000) {
    const ref = normalizeReferrer(raw.entry_referrer);
    if (ref) out.entry_referrer = ref;
  }
  if (typeof raw.entry_landing === "string") {
    const landing = normalizeLanding(raw.entry_landing);
    if (landing) out.entry_landing = landing;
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

/** Of een opgeslagen string een geldige funnelsessie-id is. */
export function isFunnelSessionId(value: string | null | undefined): value is string {
  return typeof value === "string" && UUID.test(value);
}
