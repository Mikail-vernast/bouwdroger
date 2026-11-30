/**
 * Herkomst van een bezoek: van de eerste URL tot de payload naar het portaal.
 * Zie `src/lib/herkomst.ts`.
 */
import type Stripe from "stripe";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  captureEntry,
  ENTRY_KEY,
  entryFromLocation,
  externalReferrer,
  FUNNEL_SESSION_KEY,
  herkomstFromMetadata,
  herkomstToMetadata,
  herkomstVoorCheckout,
  isPaidClick,
  landingOf,
  parseHerkomst,
  readEntry,
} from "../lib/herkomst.js";
import { sessionToVernast } from "../lib/vernastOrder.js";

const SESSIE = "3f2b8c1e-4a5d-4e6f-9a7b-1c2d3e4f5a6b";

describe("externalReferrer", () => {
  it("geeft origin+pathname zonder query", () => {
    expect(externalReferrer("https://www.google.com/search?q=bouwdroger", "vernast-bouwdrogers.be")).toBe(
      "https://www.google.com/search",
    );
  });

  it("negeert de eigen site, ook met of zonder www", () => {
    expect(externalReferrer("https://vernast-bouwdrogers.be/verhuur", "vernast-bouwdrogers.be")).toBeUndefined();
    expect(externalReferrer("https://www.vernast-bouwdrogers.be/", "vernast-bouwdrogers.be")).toBeUndefined();
  });

  it("negeert leeg, ongeldig en niet-http", () => {
    expect(externalReferrer("", "a.be")).toBeUndefined();
    expect(externalReferrer("geen url", "a.be")).toBeUndefined();
    expect(externalReferrer("android-app://com.google.android.gm/", "a.be")).toBeUndefined();
  });

  it("knipt op 500 tekens", () => {
    const lang = `https://x.be/${"a".repeat(800)}`;
    expect(externalReferrer(lang, "a.be")?.length).toBe(500);
  });
});

describe("landingOf", () => {
  it("houdt enkel utm_source, utm_medium en utm_campaign over", () => {
    const url = new URL(
      "https://vernast-bouwdrogers.be/verhuur?gclid=abc&utm_source=google&utm_term=x&utm_medium=cpc&utm_campaign=lente&foo=1",
    );
    expect(landingOf(url)).toBe("/verhuur?utm_source=google&utm_medium=cpc&utm_campaign=lente");
  });

  it("zonder utm blijft enkel het pad", () => {
    expect(landingOf(new URL("https://vernast-bouwdrogers.be/bouwdroger-huren/gent?x=1#y"))).toBe(
      "/bouwdroger-huren/gent",
    );
  });
});

describe("isPaidClick", () => {
  it.each(["gclid", "gbraid", "wbraid", "fbclid", "msclkid"])("%s telt als betaalde klik", (key) => {
    expect(isPaidClick(new URL(`https://a.be/?${key}=x`))).toBe(true);
  });

  it.each(["cpc", "PPC", "paid", "paidsocial"])("utm_medium=%s telt als betaald", (medium) => {
    expect(isPaidClick(new URL(`https://a.be/?utm_medium=${medium}`))).toBe(true);
  });

  it("organisch, e-mail en niets zijn niet betaald", () => {
    expect(isPaidClick(new URL("https://a.be/?utm_medium=email"))).toBe(false);
    expect(isPaidClick(new URL("https://a.be/"))).toBe(false);
  });
});

describe("entryFromLocation", () => {
  it("combineert landing, referrer en betaalde klik", () => {
    expect(
      entryFromLocation("https://vernast-bouwdrogers.be/verhuur?utm_medium=cpc", "https://www.google.be/"),
    ).toEqual({
      entry_landing: "/verhuur?utm_medium=cpc",
      entry_paid_click: true,
      entry_referrer: "https://www.google.be/",
    });
  });

  it("zonder externe referrer valt die sleutel weg", () => {
    expect(entryFromLocation("https://vernast-bouwdrogers.be/", "")).toEqual({
      entry_landing: "/",
      entry_paid_click: false,
    });
  });
});

describe("parseHerkomst", () => {
  it("laat geldige waarden door", () => {
    expect(
      parseHerkomst({
        funnel_session_id: SESSIE,
        entry_referrer: "https://www.google.com/",
        entry_landing: "/verhuur?utm_source=google",
        entry_paid_click: false,
      }),
    ).toEqual({
      funnel_session_id: SESSIE,
      entry_referrer: "https://www.google.com/",
      entry_landing: "/verhuur?utm_source=google",
      entry_paid_click: false,
    });
  });

  it("gooit alles weg wat niet klopt", () => {
    expect(
      parseHerkomst({
        funnel_session_id: "niet-een-uuid",
        entry_referrer: "javascript:alert(1)",
        entry_landing: "https://evil.be/",
        entry_paid_click: "true",
      }),
    ).toEqual({});
    expect(parseHerkomst({ entry_landing: `/${"a".repeat(600)}` })).toEqual({});
    expect(parseHerkomst({ entry_referrer: `https://x.be/${"a".repeat(600)}` })).toEqual({});
    expect(parseHerkomst(null)).toEqual({});
    expect(parseHerkomst(["x"])).toEqual({});
    expect(parseHerkomst("x")).toEqual({});
  });
});

describe("metadata heen en terug", () => {
  it("vier sleutels, elk onder 500 tekens", () => {
    const meta = herkomstToMetadata({
      funnel_session_id: SESSIE,
      entry_referrer: "https://www.google.com/",
      entry_landing: "/verhuur",
      entry_paid_click: true,
    });
    expect(Object.keys(meta)).toHaveLength(4);
    for (const value of Object.values(meta)) expect(value.length).toBeLessThanOrEqual(500);
    expect(herkomstFromMetadata(meta)).toEqual({
      funnel_session_id: SESSIE,
      entry_referrer: "https://www.google.com/",
      entry_landing: "/verhuur",
      entry_paid_click: true,
    });
  });

  it("onbekend blijft weg", () => {
    expect(herkomstToMetadata({})).toEqual({});
    expect(herkomstFromMetadata({})).toEqual({});
    expect(herkomstFromMetadata(null)).toEqual({});
  });
});

describe("captureEntry en readEntry", () => {
  beforeEach(() => window.sessionStorage.clear());
  afterEach(() => window.sessionStorage.clear());

  it("legt de eerste pagina vast en overschrijft daarna niets", () => {
    window.history.replaceState(null, "", "/bouwdroger-huren?utm_source=google&gclid=x");
    captureEntry();
    const eerste = readEntry();
    expect(eerste.entry_landing).toBe("/bouwdroger-huren?utm_source=google");
    expect(eerste.entry_paid_click).toBe(true);

    window.history.replaceState(null, "", "/verhuur/boeking");
    captureEntry();
    expect(readEntry()).toEqual(eerste);
  });

  it("stuurt de funnelsessie mee als die geldig is", () => {
    window.sessionStorage.setItem(ENTRY_KEY, JSON.stringify({ entry_landing: "/" }));
    window.sessionStorage.setItem(FUNNEL_SESSION_KEY, SESSIE);
    expect(herkomstVoorCheckout()).toEqual({ entry_landing: "/", funnel_session_id: SESSIE });

    window.sessionStorage.setItem(FUNNEL_SESSION_KEY, "rommel");
    expect(herkomstVoorCheckout()).toEqual({ entry_landing: "/" });
  });

  it("rommel in de storage geeft een lege herkomst, geen fout", () => {
    window.sessionStorage.setItem(ENTRY_KEY, "{niet json");
    expect(readEntry()).toEqual({});
  });
});

describe("sessionToVernast met herkomst", () => {
  function sessie(metadata: Record<string, string>): Stripe.Checkout.Session {
    return {
      id: "cs_test_herkomst",
      payment_status: "paid",
      amount_total: 6050,
      currency: "eur",
      created: 1_700_000_000,
      client_reference_id: "BD-TEST",
      customer_email: "klant@example.com",
      metadata: { referentie: "BD-TEST", totaal_incl_btw: "60.50", ...metadata },
    } as unknown as Stripe.Checkout.Session;
  }

  it("mapt de metadata naar de vier payloadvelden", () => {
    const payload = sessionToVernast(
      sessie({
        funnel_sessie: SESSIE,
        herkomst_referrer: "https://www.google.com/",
        herkomst_landing: "/verhuur?utm_source=google",
        herkomst_betaald: "0",
      }),
    );
    expect(payload.funnel_session_id).toBe(SESSIE);
    expect(payload.entry_referrer).toBe("https://www.google.com/");
    expect(payload.entry_landing).toBe("/verhuur?utm_source=google");
    expect(payload.entry_paid_click).toBe(false);
  });

  it("een oude sessie zonder herkomst stuurt de velden niet mee", () => {
    const payload = sessionToVernast(sessie({}));
    for (const key of ["funnel_session_id", "entry_referrer", "entry_landing", "entry_paid_click"]) {
      expect(payload).not.toHaveProperty(key);
    }
  });
});
