import { useCallback, useEffect, useRef } from "react";
import { cleanUrl, clickId, readClickIds, type FunnelDetail, type FunnelEvent, type FunnelEventType, type FunnelFlow } from "@/lib/funnel";
import { leesContact } from "@/lib/contactVooraf";
import { EVENTS, push as pushDataLaag } from "@/lib/gtm";
import { magMarketing, magMeten, naAntwoord } from "@/lib/toestemming";

/**
 * Meet de huurflow voor Vernast › Marketing › Conversies: `view` bij het openen
 * van een pagina, `step` per stap in beeld, `submit` bij een betaalde boeking,
 * `ping` wanneer het tabblad verborgen wordt.
 * Zie `src/lib/funnel.ts` voor waarom en `api/funnel.ts` voor de doorgifte.
 *
 * Alles is fire-and-forget: een mislukte meting mag de flow nooit blokkeren.
 * Draait alleen in effects, dus niet tijdens het prerenderen.
 *
 * Alles hangt aan de toestemming uit `src/lib/toestemming.ts`: geen event
 * zonder `meting`, geen klik-ID en geen contact zonder `marketing`.
 */

const SESSION_KEY = "vernast_funnel_session:bouwdroger-huren";
const CLICK_KEY = "vernast_click_ids";
const INTERN_KEY = "vernast_intern";
/** Zo lang telt een advertentieklik mee, gelijk aan het standaard klikvenster van Google Ads. */
const CLICK_TTL_MS = 30 * 24 * 60 * 60 * 1000;

interface StoredClick {
  gclid: string | null;
  fbclid: string | null;
  at: number;
}

let laatsteKlik: StoredClick | null = null;

/**
 * Bewaart de klik-ID uit het adres waarop het bezoek binnenkomt. Wie via een advertentie op
 * de homepage landt en dan naar de simulator klikt, heeft daar geen gclid meer in de
 * adresbalk; zonder dit telde hij als SEO. De nieuwste klik wint. Aangeroepen vanuit de
 * Layout (elke ingang) én bij elk event (een pagina-effect loopt vóór dat van de Layout).
 */
export function captureClickIds(): void {
  if (typeof window === "undefined") return;
  const ids = readClickIds(window.location.href);
  // In het geheugen tot er een antwoord is: dat komt soms pas een pagina later.
  if (ids.gclid || ids.fbclid) laatsteKlik = { ...ids, at: Date.now() };
  if (!laatsteKlik || !magMarketing()) return;
  try {
    window.localStorage.setItem(CLICK_KEY, JSON.stringify(laatsteKlik));
  } catch {
    /* geen opslag: dan telt alleen een klik op deze pagina zelf */
  }
}

function storedClickIds(): { gclid: string | null; fbclid: string | null } {
  try {
    const raw = window.localStorage.getItem(CLICK_KEY);
    if (!raw) return { gclid: null, fbclid: null };
    const v = JSON.parse(raw) as Partial<StoredClick>;
    if (typeof v.at !== "number" || Date.now() - v.at > CLICK_TTL_MS) return { gclid: null, fbclid: null };
    return { gclid: clickId(v.gclid), fbclid: clickId(v.fbclid) };
  } catch {
    return { gclid: null, fbclid: null };
  }
}

/**
 * Ons eigen verkeer. Open de site één keer met `?intern=1` en deze browser telt niet meer
 * mee (`?intern=0` draait het terug). Zo'n event gaat met utm_source=test, dat Vernast al
 * als test markeert. Op 27-11-2026 waren twee van de eerste dertien bezoekers van de
 * droogsimulator Brent zelf, waaronder de enige die tot de betaling kwam.
 */
function isInternal(): boolean {
  try {
    const flag = new URL(window.location.href).searchParams.get("intern");
    if (flag === "1") window.localStorage.setItem(INTERN_KEY, "1");
    if (flag === "0") window.localStorage.removeItem(INTERN_KEY);
    return window.localStorage.getItem(INTERN_KEY) === "1";
  } catch {
    return false;
  }
}
const FLOW_KEY = "vernast_funnel_flow:bouwdroger-huren";

/**
 * De ingang (calculator of simulator) blijft in de sessie staan, zodat de
 * pakket- en boekingspagina hun stappen bij dezelfde conversie tellen.
 */
function rememberFlow(flow: FunnelFlow): void {
  if (!magMeten()) return;
  try {
    window.sessionStorage.setItem(FLOW_KEY, flow);
  } catch {
    /* geen opslag: dan telt het als rechtstreeks */
  }
}

/**
 * Zonder opgeslagen ingang begon de sessie niet in de simulator: wie rechtstreeks op de pakket-
 * of boekingspagina landt. Tot 08-12-2026 telde dat als calculator, die er niet meer is.
 */
function currentFlow(): FunnelFlow {
  try {
    const flow = window.sessionStorage.getItem(FLOW_KEY);
    return flow === "simulator" || flow === "calculator" ? flow : "rechtstreeks";
  } catch {
    return "rechtstreeks";
  }
}

function uuid(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  // Oudere iPhones en http kennen randomUUID niet; zonder dit viel de hele meting weg.
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/**
 * Eén sessie over calculator → pakket → boeking, en terug van Stripe: dat is
 * hetzelfde tabblad, dus sessionStorage overleeft het.
 */
function sessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const fresh = uuid();
    window.sessionStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch {
    return uuid();
  }
}

/** Niet meten vanaf een dev-machine; `?funnel_debug=1` zet het lokaal toch aan. */
function isRealVisitor(): boolean {
  const url = new URL(window.location.href);
  if (url.searchParams.get("funnel_debug") === "1") return true;
  const host = window.location.hostname;
  return host !== "localhost" && host !== "127.0.0.1" && !host.endsWith(".local");
}

function send(
  type: FunnelEventType,
  step?: number,
  stepKey?: string,
  detail?: FunnelDetail,
  // De pagina waar het gebeurde: een event dat op toestemming wachtte vertrekt soms een pagina later.
  href = window.location.href,
): void {
  // Vóór `sessionId()`, zodat een weigeraar ook geen sessiesleutel krijgt.
  if (!isRealVisitor() || !magMeten()) return;
  const url = new URL(href);
  captureClickIds();
  const clicks = storedClickIds();
  const internal = isInternal();
  // Het contact van het startscherm gaat mee met elk event (de bezoeker kreeg te lezen dat we het
  // bewaren); Vernast koppelt het aan deze sessie. Dat is marketing: een bestelling stuurt de
  // gegevens los hiervan, want die horen bij de overeenkomst.
  const contact = magMarketing() ? leesContact() : {};
  const event: FunnelEvent = {
    session_id: sessionId(),
    event_type: type,
    step_index: step,
    step_key: stepKey ?? null,
    // Zonder querystring (op utm na): na Stripe staat er een session_id in.
    landing_page: cleanUrl(href, true),
    referrer: cleanUrl(document.referrer, false),
    device_type: window.matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop",
    utm_source: internal ? "test" : url.searchParams.get("utm_source"),
    utm_medium: url.searchParams.get("utm_medium"),
    utm_campaign: url.searchParams.get("utm_campaign"),
    flow: currentFlow(),
    gclid: clicks.gclid,
    fbclid: clicks.fbclid,
    detail: detail ?? null,
    contact_email: contact.mail ?? null,
    contact_phone: contact.tel ?? null,
  };
  /*
    Dezelfde stap ook naar Google Tag Manager. Google Ads kan bieden op een
    microconversie — wie het droogplan haalt, wie aan de betaling begint — en
    dat zijn precies de stappen die hier toch al langskomen; ze een tweede keer
    los instrumenteren zou betekenen dat de twee tellingen uit elkaar gaan
    lopen.

    Niet bij `ping` ("nog hier" is geen stap) en niet bij `submit`: de betaalde
    boeking stuurt haar eigen conversie mét bedrag en referentie vanuit
    `VerhuurBoekingPage`, en twee events voor één betaling is in Google Ads een
    dubbele conversie.
  */
  if (type === "view" || type === "step") {
    pushDataLaag(EVENTS.funnelStap, {
      stap_nummer: step,
      stap: stepKey,
      soort: type,
      flow: event.flow,
    });
  }

  // keepalive: de submit valt vlak voor een navigatie, en die mag hem niet afbreken.
  void fetch("/api/funnel", {
    method: "POST",
    keepalive: true,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(event),
  }).catch(() => undefined);
}

interface Options {
  /** Huidige stap, of null zolang er geen stap in beeld is. */
  step: number | null;
  stepKey?: string;
  /** Alleen op een ingangspagina: welke conversie de rest van de sessie telt. */
  flow?: FunnelFlow;
  /** false = deze pagina meet niet (bv. de waterschadesimulator, geen boeking). */
  enabled?: boolean;
  /** Wat de bezoeker bij deze stap koos; gaat mee met het step-event. */
  detail?: FunnelDetail | null;
}

export function useFunnelMeting({ step, stepKey, flow, enabled = true, detail }: Options) {
  // Een re-render of terugklikken mag niet opnieuw tellen; de database vangt
  // het ook af, maar dan na een netwerkrondje.
  const sent = useRef<Set<string>>(new Set());

  const once = useCallback((type: FunnelEventType, s?: number, key?: string, d?: FunnelDetail | null) => {
    if (!enabled) return;
    const k = `${type}:${s ?? -1}`;
    if (sent.current.has(k)) return;
    sent.current.add(k);
    const href = window.location.href;
    naAntwoord(() => {
      // Vóór het eerste event, zodat ook de view van deze pagina bij de juiste conversie telt.
      if (flow) rememberFlow(flow);
      send(type, s, key, d ?? undefined, href);
    });
  }, [enabled, flow]);

  // The detail travels with the step event, but must not re-fire it when it changes.
  const detailRef = useRef(detail);
  detailRef.current = detail;

  useEffect(() => {
    once("view");
  }, [once]);

  useEffect(() => {
    if (step === null || step < 0) return;
    once("step", step, stepKey, detailRef.current);
  }, [once, step, stepKey]);

  /*
    "Nog hier" bij het verbergen van het tabblad. Zonder dat weet Vernast niet hoe lang
    iemand op zijn laatste stap bleef: na die stap komt er geen event meer. Niet ontdubbeld —
    elk vertrek telt, de database schuift alleen `last_seen` op.
  */
  useEffect(() => {
    if (!enabled) return;
    const ping = () => {
      if (document.visibilityState === "hidden") send("ping");
    };
    document.addEventListener("visibilitychange", ping);
    return () => document.removeEventListener("visibilitychange", ping);
  }, [enabled]);

  /** Aanroepen als de boeking écht betaald is, niet bij het klikken op betalen. */
  const trackSubmit = useCallback(() => once("submit"), [once]);

  return { trackSubmit };
}
