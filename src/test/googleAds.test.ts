/**
 * De Google-tag van de site: wat er in `window.dataLayer` belandt.
 *
 * Deze meting is onzichtbaar — een verkeerde of ontbrekende push merkt niemand
 * op het scherm, alleen Google Ads telt dan weken later niets. Vandaar tests op
 * precies de dingen die bij de eerste installatie mis kunnen gaan.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EVENTS, GTM_ID, meldConversie, meldPagina, push, toestemmingSignalen, volgContactKliks } from "@/lib/gtm";
import { _zetActief, bewaarToestemming, vergeetCache } from "@/lib/toestemming";

/*
  Node 22+ zet een eigen, onbruikbare `localStorage` op globalThis die die van
  jsdom schaduwt (zie cookietoestemming.test.ts). Een eigen opslag per test
  houdt de toestemming bovendien los van de vorige test.
*/
function verseOpslag() {
  for (const naam of ["localStorage", "sessionStorage"]) {
    const opslag = new Map<string, string>();
    vi.stubGlobal(naam, {
      getItem: (k: string) => opslag.get(k) ?? null,
      setItem: (k: string, v: string) => void opslag.set(k, v),
      removeItem: (k: string) => void opslag.delete(k),
    });
  }
}

/** De hostnaam bepaalt of er gemeten wordt; jsdom staat standaard op localhost. */
function alsBezoeker(href = "https://vernast-bouwdrogers.be/verhuur/boeking") {
  Object.defineProperty(window, "location", {
    configurable: true,
    value: new URL(href) as unknown as Location,
  });
}

function laag(): Array<Record<string, unknown>> {
  return (window.dataLayer ?? []) as Array<Record<string, unknown>>;
}

beforeEach(() => {
  window.dataLayer = [];
  document.body.innerHTML = "";
  verseOpslag();
  vergeetCache();
  _zetActief(false);
  alsBezoeker();
});

afterEach(() => {
  _zetActief(false);
  vergeetCache();
  vi.restoreAllMocks();
});

describe("de container", () => {
  it("is de container uit Google Ads", () => {
    expect(GTM_ID).toBe("GTM-KW3D468Q");
  });

  it("staat in de schil van elke route, met het gtm.js-event erbij", async () => {
    const { readFileSync } = await import("node:fs");
    const schil = readFileSync("index.html", "utf8");
    expect(schil).toContain("googletagmanager.com/gtm.js?id=");
    expect(schil).toContain(GTM_ID);
    // Zonder deze push laadt de container wel en vuurt er geen enkele tag.
    expect(schil).toContain("event: 'gtm.js'");
    // De dataLayer moet bestaan vóór het script hem gebruikt.
    expect(schil.indexOf("window.dataLayer = window.dataLayer")).toBeLessThan(schil.indexOf("w[l].push({ 'gtm.start'"));
  });

  it("mag van de CSP laden — anders komt de container er nooit in", async () => {
    const { readFileSync } = await import("node:fs");
    const config = JSON.parse(readFileSync("vercel.json", "utf8")) as {
      headers: Array<{ headers: Array<{ key: string; value: string }> }>;
    };
    const csp = config.headers
      .flatMap((blok) => blok.headers)
      .find((h) => h.key === "Content-Security-Policy")?.value;
    expect(csp).toBeTruthy();
    expect(csp).toContain("script-src");
    const scriptSrc = csp!.split(";").find((deel) => deel.trim().startsWith("script-src"));
    expect(scriptSrc).toContain("https://www.googletagmanager.com");
  });

  /*
    De container laden is niet genoeg: een conversie vertrekt als script, als
    pixel én als fetch, elk naar eigen hosts. Ontbreekt er één, dan staat de tag
    in Google Ads op "mislukt" terwijl de site er normaal uitziet (30-12-2026).
  */
  it.each([
    ["script-src", ["https://www.googleadservices.com", "https://googleads.g.doubleclick.net"]],
    ["img-src", ["https://www.googleadservices.com", "https://googleads.g.doubleclick.net", "https://www.google.com", "https://www.google.be", "https://google.com", "https://ad.doubleclick.net"]],
    ["connect-src", ["https://www.googleadservices.com", "https://*.g.doubleclick.net", "https://www.google.com", "https://www.google.be", "https://google.com", "https://ad.doubleclick.net", "https://pagead2.googlesyndication.com"]],
  ])("laat een Ads-conversie vertrekken via %s", async (richtlijn, hosts) => {
    const { readFileSync } = await import("node:fs");
    const config = JSON.parse(readFileSync("vercel.json", "utf8")) as {
      headers: Array<{ headers: Array<{ key: string; value: string }> }>;
    };
    const csp = config.headers.flatMap((blok) => blok.headers).find((h) => h.key === "Content-Security-Policy")!.value;
    const bronnen = csp.split(";").map((deel) => deel.trim().split(/\s+/)).find(([naam]) => naam === richtlijn) ?? [];
    for (const host of hosts) expect(bronnen).toContain(host);
  });
});

describe("de toestemming", () => {
  it("staat op granted zolang de poort uitstaat — zoals de trechtermeting", () => {
    expect(toestemmingSignalen()).toEqual({
      analytics_storage: "granted",
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  });

  it("weigert alles zolang er met de poort aan nog niets geantwoord is", () => {
    _zetActief(true);
    expect(toestemmingSignalen()).toEqual({
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });

  it("scheidt meting van marketing, zoals de cookiebanner ze vraagt", () => {
    _zetActief(true);
    bewaarToestemming({ meting: true, marketing: false });
    expect(toestemmingSignalen()).toEqual({
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  });

  it("stuurt niets wanneer de bezoeker allebei weigert", () => {
    _zetActief(true);
    bewaarToestemming({ meting: false, marketing: false });
    meldPagina("/machines", "Machines");
    expect(laag()).toHaveLength(0);
  });

  it("stuurt wél bij marketing zonder meting — Consent Mode filtert de tags", () => {
    _zetActief(true);
    bewaarToestemming({ meting: false, marketing: true });
    meldConversie(EVENTS.boekingBetaald, { waarde: 500, transactie_id: "BDR-2026-0001" });
    expect(laag()[0]).toMatchObject({ event: EVENTS.boekingBetaald, waarde: 500 });
  });
});

describe("wat er gepusht wordt", () => {
  it("meet niet vanaf een dev-machine", () => {
    alsBezoeker("http://localhost:8080/machines");
    meldPagina("/machines", "Machines");
    expect(laag()).toHaveLength(0);
  });

  it("stuurt elke route als pagina_bekeken — de router herlaadt niets", () => {
    meldPagina("/verhuur/boeking", "Boeking");
    expect(laag()[0]).toEqual({
      event: EVENTS.pagina,
      pagina_pad: "/verhuur/boeking",
      pagina_titel: "Boeking",
    });
  });

  it("laat lege velden weg in plaats van ze als null door te geven", () => {
    push(EVENTS.contactKlik, { kanaal: "telefoon", pagina_pad: undefined, leeg: null });
    expect(laag()[0]).toEqual({ event: EVENTS.contactKlik, kanaal: "telefoon" });
  });
});

describe("een conversie", () => {
  it("draagt het bedrag in euro en de referentie als transactie-ID", () => {
    meldConversie(EVENTS.boekingBetaald, { waarde: 1108.336, transactie_id: "BDR-2026-0042", wat: "Pakket 150 m²" });
    expect(laag()[0]).toMatchObject({
      event: EVENTS.boekingBetaald,
      waarde: 1108.34,
      valuta: "EUR",
      transactie_id: "BDR-2026-0042",
      wat: "Pakket 150 m²",
    });
  });

  it("zet geen bedrag neer wanneer het er niet is — anders staat er € 0 in Ads", () => {
    meldConversie(EVENTS.boekingBetaald, { waarde: null, transactie_id: "BDR-2026-0043" });
    expect(laag()[0]).not.toHaveProperty("waarde");
  });

  it("geeft de klantgegevens mee voor verbeterde conversies", () => {
    meldConversie(EVENTS.vraag, { bron: "contact" }, { email: " jan@voorbeeld.be ", telefoon: "0470 00 00 00" });
    expect(laag()[0]).toMatchObject({ klant_email: "jan@voorbeeld.be", klant_telefoon: "0470 00 00 00" });
  });

  it("laat die gegevens vallen zonder toestemming voor marketing", () => {
    _zetActief(true);
    bewaarToestemming({ meting: true, marketing: false });
    meldConversie(EVENTS.vraag, { bron: "contact" }, { email: "jan@voorbeeld.be" });
    expect(laag()[0]).not.toHaveProperty("klant_email");
    // De conversie zelf gaat wél door: meting is toegestaan.
    expect(laag()[0]).toMatchObject({ event: EVENTS.vraag, bron: "contact" });
  });
});

describe("contactkliks", () => {
  it("telt bellen, mailen en WhatsApp, en verder niets", () => {
    // jsdom probeert een echte navigatie op een klik; die hoort hier niet bij.
    const blokkeer = (e: Event) => e.preventDefault();
    document.addEventListener("click", blokkeer);
    const stop = volgContactKliks();
    for (const href of ["tel:+3236899065", "mailto:info@vernast-bouwdrogers.be", "https://wa.me/3233185045", "/machines"]) {
      const link = document.createElement("a");
      link.setAttribute("href", href);
      // Het icoontje in de link: `closest("a")` hoort die klik ook te vangen.
      const span = document.createElement("span");
      link.append(span);
      document.body.append(link);
      span.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    }
    stop();
    document.removeEventListener("click", blokkeer);
    expect(laag().map((regel) => regel.kanaal)).toEqual(["telefoon", "email", "whatsapp"]);
  });
});
