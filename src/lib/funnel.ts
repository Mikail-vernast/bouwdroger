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
 * Eén sessie loopt over drie pagina's: calculator of simulator → pakket → boeking. Elke pagina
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

/** Langs welke ingang de sessie de huurflow begon; bepaalt de conversie. */
export type FunnelFlow = "calculator" | "simulator";

export function conversionIdFor(flow: unknown): string {
  return flow === "simulator" ? SIMULATOR_CONVERSION_ID : CALCULATOR_CONVERSION_ID;
}

export type FunnelEventType = "view" | "step" | "submit";

/**
 * Stapnummers over de hele flow. 0–4 zijn de vragen van de calculator (zie
 * `sequence()` in de op 08-12-2026 verwijderde VerhuurCalculatorPage), daarna de pagina's die volgen. Een
 * vast nummer per stap, ook als de calculator er een overslaat: zo vergelijkt de
 * trechter dezelfde stap over alle bezoekers.
 */
export const FUNNEL_STEP_PAKKET = 10;

/**
 * Boekingsstap 1–4 (extra's … betaling) → 12–15. De bevestiging is de submit.
 *
 * De dekking had tot 04-12-2026 een eigen eerste stap en droeg index 11. Ze
 * staat nu boven de extra's in dezelfde stap, maar de indexen schuiven bewust
 * niet op: 12 blijft in Vernast "Extra's" betekenen, zodat de trechter van
 * vóór en ná de samenvoeging vergelijkbaar blijft. 11 wordt niet meer
 * verstuurd.
 *
 * Hetzelfde met de datum (13): die staat sinds 04-12-2026 bovenaan de
 * extra's-stap, dus 13 wordt ook niet meer verstuurd en Gegevens blijft 14.
 */
export const BOEKING_STEP_KEYS = ["Extra's", "Datum", "Gegevens", "Betaling"] as const;
export function boekingStep(step: number): { index: number; key: string } | null {
  const key = BOEKING_STEP_KEYS[step - 1];
  return key ? { index: 11 + step, key } : null;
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
export function funnelArgs(body: unknown): Record<string, unknown> | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
  const b = body as Record<string, unknown>;

  const session = typeof b.session_id === "string" ? b.session_id : "";
  if (!SESSION_ID.test(session)) return null;

  const type = b.event_type;
  if (type !== "view" && type !== "step" && type !== "submit") return null;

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
  };
}
