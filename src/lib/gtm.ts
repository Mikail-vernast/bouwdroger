/**
 * De Google-tag van de site: één Tag Manager-container, gevoed door
 * `window.dataLayer`.
 *
 * Waarom een container en niet `gtag.js` met een AW-nummer rechtstreeks: een
 * conversieactie in Google Ads krijgt een eigen label, en dat label hoort niet
 * in deze repo. Zet je het hier, dan kost elke nieuwe conversie — een tweede
 * formulier, een extra campagne, een remarketinglijst — een deploy. Met een
 * container stuurt de site alleen *wat er gebeurde* en beslist Google Ads in
 * de GTM-interface welke conversie daarbij hoort. Zie `docs/google-ads.md`
 * voor welke tags daar tegenover de events hieronder staan.
 *
 * De snippet die Google Ads aanreikt staat bewust niet in `index.html` zoals
 * hij uit het scherm komt. Die luidde:
 *
 *     <script async src=".../gtm.js?id=GTM-KW3D468Q"></script>
 *     <script>window.dataLayer = window.dataLayer || [];
 *       function gtag(){dataLayer.push(arguments);} gtag('js', new Date());</script>
 *
 * Dat is de `gtag.js`-snippet met de URL van een container erin, en zo werkt
 * geen van beide: de container start pas als er een `gtm.js`-event in de
 * dataLayer staat (dát is waar een "Alle pagina's"-trigger op afgaat), en
 * `gtag('js', ...)` is daar geen vervanging voor. De juiste vorm staat in
 * `index.html`.
 *
 * Twee dingen die deze site anders maken dan een gewone pagina:
 *
 * 1. **Toestemming.** `src/lib/toestemming.ts` is de enige bron. `index.html`
 *    zet Consent Mode v2 op geweigerd; `meldToestemming()` geeft de keuze door
 *    en laadt de container pas na een ja op marketing. Er vertrekt dus niets
 *    naar Google vóór dat antwoord — zo staat het in de privacyverklaring.
 * 2. **Eén document, veel pagina's.** De router wisselt van pagina zonder dat
 *    de browser iets herlaadt, dus `gtm.js` vuurt maar één keer. Elke route
 *    stuurt daarom zelf `pagina_bekeken` (zie `Layout.tsx`) — ook de eerste,
 *    zodat je in GTM op dat ene event kunt afgaan in plaats van op een
 *    mengeling van "Alle pagina's" en "Geschiedeniswijziging".
 */
import { abonneer, magMarketing, magMeten, naAntwoord } from "./toestemming.js";

/** De container van vernast-bouwdrogers.be. */
export const GTM_ID = "GTM-KW3D468Q";

/**
 * De events die de site stuurt. Een naam wijzigen betekent een trigger in GTM
 * wijzigen, dus staan ze hier op één plek en niet los in de pagina's.
 */
export const EVENTS = {
  pagina: "pagina_bekeken",
  /** Een stap in de huurflow (simulator → pakket → boeking). */
  funnelStap: "funnel_stap",
  /** Toestel in de winkelwagen van de machineshop. */
  winkelwagen: "winkelwagen_gevuld",
  /** De bezoeker begint aan de betaalde boeking. */
  afrekenen: "afrekenen_gestart",
  /** Betaalde boeking van een droogpakket (/verhuur/boeking). */
  boekingBetaald: "boeking_betaald",
  /** Betaalde afhaling of losse levering (/verhuur/machines). */
  machinesBetaald: "machines_betaald",
  /** Boekingsaanvraag zonder online betaling (de oudere /booking-weg). */
  boekingAangevraagd: "boeking_aangevraagd",
  /** Een offerte op maat: transport buiten de zones, een wagen op aanvraag. */
  offerte: "offerte_aangevraagd",
  /** Een contact- of vraagformulier dat de server aanvaardde. */
  vraag: "vraag_verzonden",
  /** Een klik op bellen, mailen of WhatsApp. */
  contactKlik: "contact_klik",
} as const;

export type GtmEvent = (typeof EVENTS)[keyof typeof EVENTS];

/** Wat er naast de naam meegaat. Platte waarden; GTM leest ze als variabele. */
export type Velden = Record<string, string | number | boolean | null | undefined>;

/**
 * Gegevens van de klant voor *verbeterde conversies*: Google Ads koppelt een
 * klik aan een conversie betrouwbaarder met een e-mailadres erbij dan met een
 * cookie alleen. GTM hasht ze zelf in de browser (variabele "Door gebruiker
 * verstrekte gegevens"); daarom gaan ze hier onversleuteld mee — en alléén met
 * toestemming voor marketing, want zonder die toestemming mag een bezoek niet
 * aan een persoon hangen.
 */
export interface Klantgegevens {
  email?: string | null;
  telefoon?: string | null;
  naam?: string | null;
  postcode?: string | null;
  land?: string | null;
}

interface DataLaagRegel extends Velden {
  event: string;
}

type DataLaag = Array<DataLaagRegel | IArguments | unknown>;

declare global {
  interface Window {
    dataLayer?: DataLaag;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Niet meten vanaf een dev-machine. Dezelfde regel als `useFunnelMeting`: wat
 * op localhost gebeurt hoort niet in de cijfers van een campagne. `?gtm_debug`
 * zet het lokaal toch aan, zodat de voorbeeldmodus van GTM bruikbaar blijft.
 */
function echteBezoeker(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (new URL(window.location.href).searchParams.get("gtm_debug") === "1") return true;
  } catch {
    /* geen geldige URL: dan telt alleen de hostnaam hieronder */
  }
  const host = window.location.hostname;
  return host !== "localhost" && host !== "127.0.0.1" && !host.endsWith(".local");
}

/** De dataLayer, ook als `index.html` niet geladen is (tests, prerender). */
function dataLaag(): DataLaag | null {
  if (typeof window === "undefined") return null;
  if (!window.dataLayer) window.dataLayer = [];
  return window.dataLayer;
}

/**
 * Eén regel in de dataLayer. Fire-and-forget, net als de trechtermeting: een
 * geblokkeerde container of een ontbrekende dataLayer mag nooit een boeking
 * tegenhouden.
 *
 * `undefined`-velden gaan er niet in. In GTM is een ontbrekende variabele leeg,
 * maar een variabele die letterlijk `undefined` bevat laat een conversie met
 * een lege waarde door; dan staat er in Google Ads een bestelling van € 0.
 */
export function push(event: GtmEvent, velden: Velden = {}): void {
  naAntwoord(() => schrijf(event, velden));
}

function schrijf(event: GtmEvent, velden: Velden): void {
  const laag = dataLaag();
  /*
    Meting óf marketing volstaat, en niet meting alleen. Een conversie is
    marketing, een paginaweergave is meting, en de cookiebanner vraagt die twee
    los van elkaar: wie alleen marketing aanvaardt zou anders geen enkele
    Ads-conversie opleveren terwijl zijn `ad_storage` op `granted` staat. Welke
    tag er daarna écht vuurt beslist Consent Mode in de container — dat is
    precies waarvoor het bestaat. Weigert de bezoeker allebei, dan komt er hier
    niets meer in de dataLayer.
  */
  if (!laag || !echteBezoeker() || (!magMeten() && !magMarketing())) return;
  const regel: DataLaagRegel = { event };
  for (const [sleutel, waarde] of Object.entries(velden)) {
    if (waarde !== undefined && waarde !== null) regel[sleutel] = waarde;
  }
  laag.push(regel);
}

/**
 * De `gtag`-vorm, en niet `dataLayer.push({...})`.
 *
 * Consent Mode herkent een toestemmingsregel alleen aan een echt
 * `arguments`-object: `dataLayer.push(["consent", "update", {...}])` met een
 * gewone array negeert GTM stil. Vandaar een functie zonder parameters —
 * `arguments` bestaat niet in een pijlfunctie en is bij restparameters niet
 * hetzelfde object. `index.html` zet dezelfde functie klaar; dit is het
 * vangnet voor een pagina die zonder die schil draait (een test, de prerender).
 */
function zorgVoorGtag(): Window["gtag"] | null {
  const laag = dataLaag();
  if (!laag) return null;
  if (typeof window.gtag !== "function") {
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      laag.push(arguments);
    };
  }
  return window.gtag;
}

type Signaal = "granted" | "denied";

/**
 * De toestand van `toestemming.ts` in de vier signalen van Consent Mode v2.
 *
 * `analytics_storage` hangt aan meting, de drie advertentiesignalen aan
 * marketing — precies de tweedeling die de cookiebanner vraagt. Staat de poort
 * uit (`toestemmingActief() === false`), dan zeggen `magMeten()` en
 * `magMarketing()` ja en staat hier dus alles op `granted`; dat is bewust
 * dezelfde keuze als voor de trechtermeting, zodat er niet twee verschillende
 * antwoorden op één vraag bestaan.
 */
export function toestemmingSignalen(): Record<string, Signaal> {
  const ja = (waar: boolean): Signaal => (waar ? "granted" : "denied");
  const marketing = magMarketing();
  return {
    analytics_storage: ja(magMeten()),
    ad_storage: ja(marketing),
    ad_user_data: ja(marketing),
    ad_personalization: ja(marketing),
  };
}

/**
 * De keuze van de bezoeker doorgeven aan Google. Aangeroepen vlak vóór de
 * eerste render (`main.tsx`) en opnieuw bij elke wijziging (`Layout.tsx`
 * abonneert via `volgToestemming`).
 */
export function meldToestemming(): void {
  if (!echteBezoeker()) return;
  // De eerste aanroep valt vóór de eerste render: dan staat de klik-ID nog in de URL.
  klikBijBinnenkomst ??= klikParameters();
  zorgVoorGtag()?.("consent", "update", toestemmingSignalen());
  if (magMarketing()) laadContainer();
  /*
    Een container die eenmaal draait is niet meer te stoppen; na het intrekken
    zou hij cookieloze pings blijven sturen. Opnieuw laden is de enige manier.
  */
  else if (containerGeladen) window.location.reload();
}

let containerGeladen = false;
let klikBijBinnenkomst: Array<[string, string]> | null = null;

const KLIK_PARAMETERS = ["gclid", "gbraid", "wbraid", "gad_source", "gad_campaignid"];

function klikParameters(): Array<[string, string]> {
  const p = new URLSearchParams(window.location.search);
  return KLIK_PARAMETERS.flatMap((naam) => {
    const waarde = p.get(naam);
    return waarde ? [[naam, waarde] as [string, string]] : [];
  });
}

/**
 * De snippet van Tag Manager, maar pas na toestemming. Antwoordt de bezoeker
 * een pagina later dan waar de advertentie hem bracht, dan is de klik-ID uit de
 * adresbalk verdwenen; de Google-tag leest hem alleen daar, dus zetten we hem
 * er terug bij.
 */
function laadContainer(): void {
  if (containerGeladen) return;
  containerGeladen = true;
  if (klikBijBinnenkomst?.length && klikParameters().length === 0) {
    const url = new URL(window.location.href);
    for (const [naam, waarde] of klikBijBinnenkomst) url.searchParams.set(naam, waarde);
    window.history.replaceState(window.history.state, "", url);
  }
  // Zonder deze regel laadt de container wel en vuurt er geen enkele tag.
  dataLaag()?.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}

/** Alleen voor de tests: alsof de pagina opnieuw geladen is. */
export function _vergeetContainer(): void {
  containerGeladen = false;
  klikBijBinnenkomst = null;
}

/**
 * Elke wijziging van de toestemming doorgeven zolang de schil leeft. De
 * cookiebanner roept `bewaarToestemming` aan en die verwittigt zijn
 * abonnees; zo hoeft de banner zelf niets van Google te weten.
 */
export function volgToestemming(): () => void {
  return abonneer(meldToestemming);
}

/** De pagina waar de bezoeker nu staat. Zie de uitleg bovenaan over de router. */
export function meldPagina(pad: string, titel: string): void {
  push(EVENTS.pagina, { pagina_pad: pad, pagina_titel: titel });
}

/**
 * Een conversie: iets waar in Google Ads een conversieactie tegenover staat.
 *
 * `waarde` is altijd **exclusief btw en in euro**, net als overal in deze repo
 * (zie `src/lib/booking.ts`): zo is wat Ads als omzet telt hetzelfde getal als
 * wat het portaal factureert. `transactie_id` is de referentie van de order —
 * Google ontdubbelt daarop, en dat is nodig omdat de bevestigingspagina een
 * herlaadbare URL is.
 */
export function meldConversie(
  event: GtmEvent,
  gegevens: { waarde?: number | null; transactie_id?: string | null; wat?: string | null } & Velden,
  klant?: Klantgegevens,
): void {
  const { waarde, transactie_id, ...rest } = gegevens;
  // Pas na het antwoord: `klantVelden` hangt van de keuze af.
  naAntwoord(() =>
    push(event, {
      ...rest,
      ...(typeof waarde === "number" && Number.isFinite(waarde) ? { waarde: Math.round(waarde * 100) / 100 } : {}),
      valuta: "EUR",
      transactie_id: transactie_id ?? undefined,
      ...klantVelden(klant),
    }),
  );
}

/** Zie `Klantgegevens`: alleen met toestemming voor marketing. */
function klantVelden(klant?: Klantgegevens): Velden {
  if (!klant || !magMarketing()) return {};
  const schoon = (waarde: string | null | undefined) => {
    const tekst = typeof waarde === "string" ? waarde.trim() : "";
    return tekst === "" ? undefined : tekst.slice(0, 200);
  };
  return {
    klant_email: schoon(klant.email),
    klant_telefoon: schoon(klant.telefoon),
    klant_naam: schoon(klant.naam),
    klant_postcode: schoon(klant.postcode),
    klant_land: schoon(klant.land),
  };
}

/**
 * Klikken op bellen, mailen en WhatsApp, met één luisteraar op het document.
 *
 * Die links staan overal: in de navbar, in beide footers, in de zwevende
 * contactknop, in de tekst van elke inhoudspagina en in de bevestiging na een
 * boeking. Ze stuk voor stuk instrumenteren betekent dat de volgende die
 * erbij komt vergeten wordt — en op een telefoonnummer klikken is voor een
 * verhuurder van bouwdrogers een even goede lead als een formulier.
 *
 * `closest("a")` vangt ook de klik op het icoontje of het label binnen de link.
 */
export function volgContactKliks(): () => void {
  if (typeof document === "undefined") return () => undefined;
  const luister = (gebeurtenis: MouseEvent) => {
    const doel = gebeurtenis.target as Element | null;
    const link = doel?.closest?.("a");
    const href = link?.getAttribute("href") ?? "";
    const soort = href.startsWith("tel:") ? "telefoon"
      : href.startsWith("mailto:") ? "email"
      : /^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href) ? "whatsapp"
      : null;
    if (!soort) return;
    push(EVENTS.contactKlik, { kanaal: soort, pagina_pad: window.location.pathname });
  };
  document.addEventListener("click", luister);
  return () => document.removeEventListener("click", luister);
}
