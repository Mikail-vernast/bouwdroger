/**
 * Trechtermeting voor de huurflow, gedeeld door de browser en `api/funnel.ts`.
 *
 * In Vernast › Marketing › Conversies stond "Bouwdroger huren — calculator" op
 * "niet gemeten": de flow leverde een betaalde bestelling van € 1.108 op, maar
 * hoeveel mensen de calculator openden en waar ze afhaakten was onbekend. De
 * Vernast-funnels sturen daarvoor events naar de RPC `track_conversion_funnel`;
 * deze site doet nu hetzelfde, via `api/funnel.ts` en de poort
 * `bouwdroger-availability` (`action: "funnel"`), met het secret dat er al is.
 *
 * Eén sessie loopt over drie pagina's: simulator → pakket → boeking. Elke pagina
 * stuurt een `view` (de database telt die één keer per sessie), zodat wie
 * rechtstreeks op /verhuur/boeking landt ook als bezoeker telt en de ratio nooit
 * boven 100% uitkomt.
 */

/** `marketing_conversions.id` van "Bouwdroger huren — calculator" in Vernast. */
export const CALCULATOR_CONVERSION_ID = "a8354178-b784-43e9-b275-b594b3c1e085";

/**
 * `marketing_conversions.id` van "Bouwdroger huren — droogsimulator" in Vernast.
 * Sinds 27-11-2026 gaan alle knoppen naar de simulator in plaats van de
 * calculator; de calculatorconversie blijft bestaan voor wie de calculator nog
 * rechtstreeks opent (oude links, advertenties) en voor de historiek.
 */
export const SIMULATOR_CONVERSION_ID = "ded6ebf9-19b7-4077-962f-7bc6c37559be";

/**
 * `marketing_conversions.id` van "Bouwdroger huren — rechtstreeks" (08-12-2026): wie de pakket-
 * of boekingspagina opent zonder eerst de simulator (een oude link, een advertentie, een
 * gedeelde URL). Die sessies vielen terug op de calculator, die sinds 08-12-2026 niet meer
 * bestaat, en vervuilden daar de trechter.
 */
export const RECHTSTREEKS_CONVERSION_ID = "5c0f9a3e-6d1b-4c8e-9a52-3f7d2b8e1c40";

/** Langs welke ingang de sessie de huurflow begon; bepaalt de conversie. */
export type FunnelFlow = "calculator" | "simulator" | "rechtstreeks";

export function conversionIdFor(flow: unknown): string {
  if (flow === "simulator") return SIMULATOR_CONVERSION_ID;
  if (flow === "calculator") return CALCULATOR_CONVERSION_ID;
  return RECHTSTREEKS_CONVERSION_ID;
}

/** `ping` zegt alleen "nog hier" (tabblad verborgen): zo krijgt ook de laatste stap een duur. */
export type FunnelEventType = "view" | "step" | "submit" | "ping";

/**
 * Stapnummers over de hele flow, in de volgorde waarin de bezoeker ze ziet (08-12-2026).
 *
 * Tot dan liepen de nummers niet gelijk met de flow: het startscherm telde als "Woning", de
 * postcode werd niet gemeten, en de boeking stuurde 13 → 14 → 12 → 15 omdat haar delen van
 * volgorde wisselden terwijl hun nummer bleef. De Vernast-trechter sorteert op nummer en telt
 * "bereikt" als "minstens zo ver", dus wie bij Extra's (12) zat, telde als gestopt vóór de
 * Datum (13) die hij al gehad had. Vernast negeert de oude nummers sinds de meetdatum
 * (`marketing_conversions.measure_from`); een nummer betekent vanaf dan altijd deze stap.
 */
export const FUNNEL_STAPPEN = [
  "Startscherm", "Woning", "Verdiepingen", "Bouwfase", "Materiaal", "Postcode", "Droogplan",
  "Pakket", "Datum", "Gegevens", "Extra's", "Betaling",
] as const;

export interface FunnelStap {
  index: number;
  key: string;
}

function stap(index: number): FunnelStap {
  return { index, key: FUNNEL_STAPPEN[index] };
}

export const FUNNEL_STEP_PAKKET = 7;

/**
 * De stap van de simulator. `gestart` = het startscherm is voorbij, `stap` = 0–4
 * (woning … droogplan), `vraagPc` = het postcodescherm dat binnen stap 3 vóór het droogplan staat.
 */
export function simulatorStap(gestart: boolean, simStap: number, vraagPc: boolean): FunnelStap | null {
  if (!gestart) return stap(0);
  if (simStap === 3 && vraagPc) return stap(5);
  if (simStap >= 0 && simStap <= 3) return stap(simStap + 1);
  if (simStap === 4) return stap(6);
  return null;
}

/** De delen van de boeking, in de volgorde waarin ze voorbijkomen. */
export type BoekingDeel = "datum" | "gegevens" | "extras" | "betaling";
const BOEKING_INDEX: Record<BoekingDeel, number> = { datum: 8, gegevens: 9, extras: 10, betaling: 11 };

export function boekingStap(deel: BoekingDeel): FunnelStap {
  return stap(BOEKING_INDEX[deel]);
}

/**
 * Wat de bezoeker bij een stap koos, voor het detail per bezoeker in Vernast: korte labels en
 * het bedrag van het pakket. Klein gehouden; de database weigert alles boven 2000 tekens.
 */
export interface FunnelDetail {
  chips?: string[];
  amount?: number;
}

const WONING_NL: Record<string, string> = {
  rijwoning: "Rijwoning", halfopen: "Halfopen woning", open: "Vrijstaande woning", appartement: "Appartement",
};
const FASE_NL: Record<string, string> = {
  ruwbouw: "Ruwbouw", ramen: "Ramen erin", chape: "Chape gegoten", gepleisterd: "Gepleisterd",
  tegels: "Tegels gelegd", afgewerkt: "Afgewerkt",
};
const WAT_NL: Record<string, string> = {
  pleister: "Pleisterwerk", chape: "Chape", beide: "Pleister + chape", waterschade: "Waterschade",
};

/** Het detail van het droogplan: de antwoorden van de simulator in het Nederlands (Vernast is NL). */
export function simulatorDetail(a: {
  woning: string | null; verdiepingen: number; fase: string | null; wat: string | null;
  size: string; weken: number; prijs: number;
}): FunnelDetail {
  const chips = [
    a.woning ? WONING_NL[a.woning] ?? a.woning : null,
    `${a.verdiepingen} ${a.verdiepingen === 1 ? "bouwlaag" : "bouwlagen"}`,
    a.fase ? FASE_NL[a.fase] ?? a.fase : null,
    a.wat ? WAT_NL[a.wat] ?? a.wat : null,
    a.size === "custom" ? "Op maat" : `${a.size} m²`,
    `${a.weken} ${a.weken === 1 ? "week" : "weken"}`,
  ].filter((c): c is string => Boolean(c));
  return { chips, amount: Math.round(a.prijs) };
}

/** Het detail van de pakketpagina. */
export function pakketDetail(a: { size: string; wat: string; weken: number; prijs: number }): FunnelDetail {
  return {
    chips: [
      a.size === "custom" ? "Pakket op maat" : `Pakket ${a.size} m²`,
      WAT_NL[a.wat] ?? a.wat,
      `${a.weken} ${a.weken === 1 ? "week" : "weken"}`,
    ],
    amount: Math.round(a.prijs),
  };
}

/** Externe input: alleen wat op een detail lijkt, en ingekort. */
export function cleanDetail(value: unknown): FunnelDetail | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  const chips = Array.isArray(v.chips)
    ? v.chips.filter((c): c is string => typeof c === "string" && c.trim() !== "").slice(0, 10).map((c) => c.slice(0, 60))
    : [];
  const amount = typeof v.amount === "number" && Number.isFinite(v.amount) && v.amount >= 0 && v.amount < 1_000_000
    ? Math.round(v.amount * 100) / 100
    : null;
  if (!chips.length && amount === null) return null;
  return { ...(chips.length ? { chips } : {}), ...(amount !== null ? { amount } : {}) };
}

export interface FunnelEvent {
  session_id: string;
  event_type: FunnelEventType;
  step_index?: number;
  step_key?: string | null;
  landing_page?: string | null;
  referrer?: string | null;
  device_type?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  /** Ingang van de sessie; zonder waarde telt het als calculator (oudere tabbladen). */
  flow?: FunnelFlow;
  /** Klik-ID van de advertentie waarmee het bezoek binnenkwam (zie `readClickIds`). */
  gclid?: string | null;
  fbclid?: string | null;
  detail?: FunnelDetail | null;
  /** Het contact van het startscherm van de simulator (zie contactVooraf.ts). */
  contact_email?: string | null;
  contact_phone?: string | null;
}

/** Wat de server zelf over de bezoeker weet (Cloudflare `request.cf` en headers). */
export interface VisitorInfo {
  ip: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
  postal_code: string | null;
  isp: string | null;
  user_agent: string | null;
  language: string | null;
}

/** Browser en besturingssysteem in gewone taal, uit de user agent. Grof, en dat volstaat. */
export function browserOs(ua: string | null): { browser: string | null; os: string | null } {
  if (!ua) return { browser: null, os: null };
  const os = /iPhone|iPad|iPod/.test(ua) ? "iOS"
    : /Android/.test(ua) ? "Android"
    : /Windows/.test(ua) ? "Windows"
    : /Mac OS X|Macintosh/.test(ua) ? "macOS"
    : /CrOS/.test(ua) ? "ChromeOS"
    : /Linux/.test(ua) ? "Linux"
    : null;
  const browser = /Edg\//.test(ua) ? "Edge"
    : /OPR\/|Opera/.test(ua) ? "Opera"
    : /SamsungBrowser/.test(ua) ? "Samsung Internet"
    : /FBAN|FBAV|FB_IAB/.test(ua) ? "Facebook-app"
    : /Instagram/.test(ua) ? "Instagram-app"
    : /CriOS|Chrome\//.test(ua) ? "Chrome"
    : /FxiOS|Firefox\//.test(ua) ? "Firefox"
    : /Safari\//.test(ua) ? "Safari"
    : null;
  return { browser, os };
}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const PHONE = /^[+\d\s()./-]{6,30}$/;

function contactEmail(value: unknown): string | null {
  return typeof value === "string" && value.length <= 200 && EMAIL.test(value.trim()) ? value.trim() : null;
}

function contactPhone(value: unknown): string | null {
  return typeof value === "string" && PHONE.test(value.trim()) && /\d{6}/.test(value.replace(/\D/g, "")) ? value.trim() : null;
}

/**
 * Klik-ID's uit een adres. `cleanUrl` haalt ze bewust uit `landing_page` (een meting
 * hoort geen querystring te dragen), maar daardoor telde in Vernast elke
 * advertentiebezoeker als SEO: zonder gclid/fbclid kan de database geen advertentie
 * herkennen. Ze gaan nu als eigen veld mee. gbraid/wbraid zijn Google's varianten
 * voor iOS-verkeer zonder gclid; ze tellen als Google Ads.
 */
export function readClickIds(href: string): { gclid: string | null; fbclid: string | null } {
  let u: URL;
  try {
    u = new URL(href);
  } catch {
    return { gclid: null, fbclid: null };
  }
  const p = u.searchParams;
  return {
    gclid: clickId(p.get("gclid") ?? p.get("gbraid") ?? p.get("wbraid")),
    fbclid: clickId(p.get("fbclid")),
  };
}

/** Een klik-ID is een token van letters, cijfers, `-` en `_`; al de rest is geen klik-ID. */
export function clickId(value: unknown): string | null {
  return typeof value === "string" && /^[A-Za-z0-9_-]{4,200}$/.test(value) ? value : null;
}

const SESSION_ID = /^[A-Za-z0-9-]{8,64}$/;

function text(value: unknown, max: number): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.slice(0, max) : null;
}

/**
 * Een adres zonder wat er niet in een meting hoort: alleen origin + pad, plus
 * de utm-parameters als `keepUtm`. Stripe zet na het betalen een `session_id`
 * in de adresbalk van de boekingspagina; die mag niet naar Vernast. Geen
 * geldige URL → null.
 */
export function cleanUrl(value: unknown, keepUtm: boolean): string | null {
  if (typeof value !== "string" || !value) return null;
  let u: URL;
  try {
    u = new URL(value);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const out = new URL(u.origin + u.pathname);
  if (keepUtm) {
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
      const v = u.searchParams.get(k);
      if (v) out.searchParams.set(k, v);
    }
  }
  return out.toString().slice(0, 500);
}

/**
 * De argumenten voor `track_conversion_funnel`, of null als de aanvraag niet
 * klopt. Externe input: alles wordt hier genarrowd en ingekort, de RPC kort
 * daarna nog eens zelf in.
 */
export function funnelArgs(body: unknown, visitor?: VisitorInfo): Record<string, unknown> | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
  const b = body as Record<string, unknown>;

  const session = typeof b.session_id === "string" ? b.session_id : "";
  if (!SESSION_ID.test(session)) return null;

  const type = b.event_type;
  if (type !== "view" && type !== "step" && type !== "submit" && type !== "ping") return null;

  let step = -1;
  if (type === "step") {
    if (typeof b.step_index !== "number" || !Number.isInteger(b.step_index)) return null;
    if (b.step_index < 0 || b.step_index > 50) return null;
    step = b.step_index;
  }

  const device = b.device_type === "mobile" || b.device_type === "desktop" ? b.device_type : null;

  return {
    p_session_id: session,
    p_event_type: type,
    p_conversion_id: conversionIdFor(b.flow),
    p_step_index: step,
    p_step_key: text(b.step_key, 80),
    p_utm_source: text(b.utm_source, 120),
    p_utm_medium: text(b.utm_medium, 120),
    p_utm_campaign: text(b.utm_campaign, 200),
    p_landing_page: cleanUrl(b.landing_page, true),
    p_referrer: cleanUrl(b.referrer, false),
    p_device_type: device,
    p_gclid: clickId(b.gclid),
    p_fbclid: clickId(b.fbclid),
    p_detail: type === "step" ? cleanDetail(b.detail) : null,
    p_contact_email: contactEmail(b.contact_email),
    p_contact_phone: contactPhone(b.contact_phone),
    ...(visitor ? visitorArgs(visitor) : {}),
  };
}

function visitorArgs(v: VisitorInfo): Record<string, unknown> {
  const { browser, os } = browserOs(v.user_agent);
  return {
    p_ip: v.ip && v.ip !== "onbekend" ? v.ip.slice(0, 64) : null,
    p_country: text(v.country, 2),
    p_region: text(v.region, 80),
    p_city: text(v.city, 80),
    p_postal_code: text(v.postal_code, 12),
    p_isp: text(v.isp, 120),
    p_user_agent: text(v.user_agent, 400),
    p_browser: browser,
    p_os: os,
    p_language: text(v.language, 20),
  };
}
