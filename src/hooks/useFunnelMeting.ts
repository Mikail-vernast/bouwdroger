import { useCallback, useEffect, useRef } from "react";
import { cleanUrl, clickId, readClickIds, type FunnelDetail, type FunnelEvent, type FunnelEventType, type FunnelFlow } from "@/lib/funnel";
import { leesContact } from "@/lib/contactVooraf";
import { isPaidClick, isPaidMedium } from "@/lib/herkomst";
import { readEntry } from "@/lib/herkomstBrowser";
import { EVENTS, push as pushDataLaag } from "@/lib/gtm";
import { magMarketing, magMeten } from "@/lib/toestemming";

/**
 * Meet de huurflow voor Vernast › Marketing › Conversies: `view` bij het openen
 * van een pagina, `step` per stap in beeld, `submit` bij een betaalde boeking,
 * `ping` wanneer het tabblad verborgen wordt.
 * Zie `src/lib/funnel.ts` voor waarom en `api/funnel.ts` voor de doorgifte.
 *
 * Alles is fire-and-forget: een mislukte meting mag de flow nooit blokkeren.
 * Draait alleen in effects, dus niet tijdens het prerenderen.
 *
 * Sinds 15-12-2026 hangt alles hier aan de toestemming uit
 * `src/lib/toestemming.ts`: geen event zonder `meting`, geen klik-ID en geen
 * contact zonder `marketing`. Dat kost trechtercijfers — wie weigert, telt
 * nergens mee, ook niet als bezoeker — en dat is de bedoeling: de
 * privacyverklaring beloofde die keuze al (artikel 7) terwijl ze nergens
 * gevraagd werd.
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

/**
 * Bewaart de klik-ID uit het adres waarop het bezoek binnenkomt. Wie via een advertentie op
 * de homepage landt en dan naar de simulator klikt, heeft daar geen gclid meer in de
 * adresbalk; zonder dit telde hij als SEO. De nieuwste klik wint. Aangeroepen vanuit de
 * Layout (elke ingang) én bij elk event (een pagina-effect loopt vóór dat van de Layout).
 */
export function captureClickIds(): void {
  if (typeof window === "undefined") return;
  // De herkomst van een advertentieklik dertig dagen bijhouden is marketing,
  // niet meting: zonder dat vinkje blijft er niets staan.
  if (!magMarketing()) return;
  const ids = readClickIds(window.location.href);
  if (!ids.gclid && !ids.fbclid) return;
  try {
    const stored: StoredClick = { ...ids, at: Date.now() };
    window.localStorage.setItem(CLICK_KEY, JSON.stringify(stored));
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

// System gebruikt het eerste ontvangen event voor de herkomst. Een stap kan
// vóór de view aankomen. Geef beide dezelfde bron, maar bewaar voor de
// staprapportage het pad van de simulator, het pakket of de boeking.
function funnelHerkomst(type: FunnelEventType, url: URL, internal: boolean) {
  const entry = readEntry();
  const landing = entry.entry_landing ? new URL(url.origin + entry.entry_landing) : url;
  const campaign = landing.searchParams;
  const paid = entry.entry_paid_click || isPaidClick(url);
  // Een advertentielink heeft soms alleen een klik-ID. System gebruikt
  // het medium om die sessies ook vóór de bestelling uit SEO te houden.
  const medium = campaign.get("utm_medium")?.trim() || null;
  return {
    landing_page: cleanUrl(type === "view" ? landing.href : url.href, true),
    referrer: cleanUrl(entry.entry_referrer ?? (entry.entry_landing ? null : document.referrer), false),
    utm_source: internal ? "test" : campaign.get("utm_source"),
    utm_medium: paid && !isPaidMedium(medium) ? "paid" : medium,
    utm_campaign: campaign.get("utm_campaign"),
  };
}

function send(type: FunnelEventType, step?: number, stepKey?: string, detail?: FunnelDetail): void {
  if (typeof window === "undefined" || !isRealVisitor()) return;
  // Vóór `sessionId()`, zodat een weigeraar ook geen sessiesleutel krijgt.
  if (!magMeten()) return;
  const url = new URL(window.location.href);
  captureClickIds();
  const clicks = storedClickIds();
  const internal = isInternal();
  /*
    Het contact van het startscherm gaat mee met elk event (de bezoeker kreeg te lezen dat we het
    bewaren); Vernast koppelt het aan deze sessie. Alleen met toestemming voor marketing: een
    e-mailadres aan een bezoek koppelen vóór er iets besteld is, is precies wat later een mail
    mogelijk maakt. Bij een betaalde bestelling gaan de gegevens los hiervan naar het portaal —
    die horen bij de overeenkomst (art. 6.1.b AVG), niet bij een cookie.
  */
  const contact = magMarketing() ? leesContact() : {};
  const event: FunnelEvent = {
    session_id: sessionId(),
    event_type: type,
    step_index: step,
    step_key: stepKey ?? null,
    ...funnelHerkomst(type, url, internal),
    device_type: window.matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop",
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
    // Vóór het eerste event, zodat ook de view van deze pagina bij de juiste conversie telt.
    if (flow) rememberFlow(flow);
    const k = `${type}:${s ?? -1}`;
    if (sent.current.has(k)) return;
    sent.current.add(k);
    send(type, s, key, d ?? undefined);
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
