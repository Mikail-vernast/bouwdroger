/**
 * Herkomst van een bezoek: van de binnenkomst-URL tot de payload naar het
 * portaal. Zie `src/lib/herkomst.ts` en `src/lib/herkomstBrowser.ts`.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import type Stripe from "stripe";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  classifyReferrer,
  decideEntry,
  ENTRY_KEY,
  FUNNEL_SESSION_KEY,
  herkomstFromMetadata,
  herkomstToMetadata,
  isPaidClick,
  landingOf,
  normalizeLanding,
  normalizeReferrer,
  parseHerkomst,
} from "../lib/herkomst.js";
import { captureEntry, herkomstVoorCheckout, readEntry } from "../lib/herkomstBrowser.js";
import { sessionToVernast } from "../lib/vernastOrder.js";

const SESSIE = "3f2b8c1e-4a5d-4e6f-9a7b-1c2d3e4f5a6b";
const SITE = "https://vernast-bouwdrogers.be";
const HOST = "vernast-bouwdrogers.be";

describe("normalizeReferrer", () => {
  it("geeft origin+pathname zonder query, fragment of inloggegevens", () => {
    expect(normalizeReferrer("https://www.google.com/search?q=bouwdroger#x")).toBe("https://www.google.com/search");
    expect(normalizeReferrer("https://user:pw@x.example/p?a=1")).toBe("https://x.example/p");
  });

  it("laat android-app://<package>/ door, genormaliseerd", () => {
    expect(normalizeReferrer("android-app://com.google.android.googlequicksearchbox/")).toBe(
      "android-app://com.google.android.googlequicksearchbox/",
    );
    expect(normalizeReferrer("android-app://com.google.android.gm/https/mail.google.com?x=1")).toBe(
      "android-app://com.google.android.gm/",
    );
    expect(normalizeReferrer("android-app://com.google.android.googlequicksearchbox")).toBe(
      "android-app://com.google.android.googlequicksearchbox/",
    );
  });

  it("weigert leeg, ongeldig, niet-http en te lang", () => {
    expect(normalizeReferrer("")).toBeUndefined();
    expect(normalizeReferrer("geen url")).toBeUndefined();
    expect(normalizeReferrer("javascript:alert(1)")).toBeUndefined();
    expect(normalizeReferrer("android-app://com.evil/<script>")).toBe("android-app://com.evil/");
    expect(normalizeReferrer("android-app://com evil/")).toBeUndefined();
    expect(normalizeReferrer(`https://x.be/${"a".repeat(600)}`)).toBeUndefined();
    expect(normalizeReferrer("https://x.be/\ud800")).toBeUndefined();
  });
});

describe("classifyReferrer", () => {
  it("leeg is direct", () => {
    expect(classifyReferrer("", HOST)).toEqual({ kind: "direct" });
  });

  it("de eigen site, met of zonder www, is intern", () => {
    expect(classifyReferrer(`${SITE}/verhuur`, HOST)).toEqual({ kind: "internal" });
    expect(classifyReferrer("https://www.vernast-bouwdrogers.be/", HOST)).toEqual({ kind: "internal" });
  });

  it("zustersites en apps zijn extern", () => {
    expect(classifyReferrer("https://vernast.be/", HOST)).toEqual({ kind: "external", referrer: "https://vernast.be/" });
    // De Google-app is zoekverkeer (de SQL in Vernast herkent hem); Gmail niet,
    // maar die verwijzer bewaren we evengoed.
    expect(classifyReferrer("android-app://com.google.android.googlequicksearchbox/", HOST)).toEqual({
      kind: "external",
      referrer: "android-app://com.google.android.googlequicksearchbox/",
    });
    expect(classifyReferrer("android-app://com.google.android.gm/", HOST)).toEqual({
      kind: "external",
      referrer: "android-app://com.google.android.gm/",
    });
  });
});

describe("landingOf en normalizeLanding", () => {
  it("houdt enkel onschuldige utm_source, utm_medium en utm_campaign over", () => {
    const url = new URL(
      `${SITE}/verhuur?gclid=abc&utm_source=google&utm_term=x&utm_medium=cpc&utm_campaign=lente_2026&foo=1#top`,
    );
    expect(landingOf(url)).toBe("/verhuur?utm_source=google&utm_medium=cpc&utm_campaign=lente_2026");
  });

  it("gooit e-mail en andere vrije tekst in utm weg", () => {
    expect(landingOf(new URL(`${SITE}/?utm_source=klant%40example.test&utm_medium=email`))).toBe("/?utm_medium=email");
  });

  it("de server houdt niets over van gevoelige query's of het fragment", () => {
    expect(normalizeLanding("/verhuur?email=klant%40example.test&session_id=SECRET#x")).toBe("/verhuur");
    expect(parseHerkomst({ entry_landing: "/verhuur?email=klant%40example.test&session_id=SECRET" })).toEqual({
      entry_landing: "/verhuur",
    });
  });

  it("weigert wat geen pad op deze site is", () => {
    expect(normalizeLanding("https://evil.be/")).toBeUndefined();
    expect(normalizeLanding("//evil.be/")).toBeUndefined();
    expect(normalizeLanding("/a b")).toBeUndefined();
    expect(normalizeLanding(`/${"a".repeat(600)}`)).toBeUndefined();
    expect(normalizeLanding("/\ud800")).toBeUndefined();
  });
});

describe("isPaidClick", () => {
  it.each(["gclid", "gbraid", "wbraid", "msclkid"])("%s telt altijd als betaalde klik", (key) => {
    expect(isPaidClick(new URL(`https://a.be/?${key}=x`))).toBe(true);
  });

  it.each(["gclid", "msclkid"])("een lege %s telt niet", (key) => {
    expect(isPaidClick(new URL(`https://a.be/?${key}=`))).toBe(false);
    expect(isPaidClick(new URL(`https://a.be/?${key}`))).toBe(false);
  });

  it.each(["cpc", "PPC", "cpm", "paid", "paid_social", "paidsocial", "paidsearch", "display", "retargeting"])(
    "utm_medium=%s telt als betaald",
    (medium) => {
      expect(isPaidClick(new URL(`https://a.be/?utm_medium=${medium}`))).toBe(true);
    },
  );

  it("fbclid alleen is organisch, met een betaald medium betaald", () => {
    expect(isPaidClick(new URL("https://a.be/?fbclid=x"))).toBe(false);
    expect(isPaidClick(new URL("https://a.be/?fbclid=x&utm_medium=social"))).toBe(false);
    expect(isPaidClick(new URL("https://a.be/?fbclid=x&utm_medium=paid_social"))).toBe(true);
  });

  it("organisch, e-mail en niets zijn niet betaald", () => {
    expect(isPaidClick(new URL("https://a.be/?utm_medium=email"))).toBe(false);
    expect(isPaidClick(new URL("https://a.be/?utm_medium=organic"))).toBe(false);
    expect(isPaidClick(new URL("https://a.be/"))).toBe(false);
  });
});

describe("decideEntry", () => {
  it("eerste bezoek via Google", () => {
    expect(decideEntry(`${SITE}/verhuur?utm_medium=cpc`, "https://www.google.be/", false)).toEqual({
      entry_landing: "/verhuur?utm_medium=cpc",
      entry_paid_click: true,
      entry_referrer: "https://www.google.be/",
    });
  });

  it("eerste bezoek zonder referrer is direct", () => {
    expect(decideEntry(`${SITE}/`, "", false)).toEqual({ entry_landing: "/", entry_paid_click: false });
  });

  it("interne referrer zonder bestaande herkomst: niets opslaan", () => {
    expect(decideEntry(`${SITE}/verhuur/boeking`, `${SITE}/verhuur`, false)).toBeNull();
  });

  it("interne navigatie laat een bestaande herkomst staan", () => {
    expect(decideEntry(`${SITE}/verhuur/boeking`, `${SITE}/verhuur`, true)).toBeNull();
    expect(decideEntry(`${SITE}/verhuur/boeking`, "", true)).toBeNull();
  });

  it("een nieuwe externe binnenkomst vervangt de oude", () => {
    expect(decideEntry(`${SITE}/verhuur?gclid=abc`, "", true)).toEqual({
      entry_landing: "/verhuur",
      entry_paid_click: true,
    });
    expect(decideEntry(`${SITE}/`, "https://www.bing.com/", true)?.entry_referrer).toBe("https://www.bing.com/");
    expect(decideEntry(`${SITE}/?utm_medium=email`, "", true)?.entry_landing).toBe("/?utm_medium=email");
  });

  it("een lege klik-ID is geen nieuwe binnenkomst", () => {
    expect(decideEntry(`${SITE}/verhuur?gclid=`, "", true)).toBeNull();
  });

  it("de terugkeer van de bank vervangt de herkomst niet", () => {
    expect(decideEntry(`${SITE}/verhuur/boeking?session_id=cs_x`, "https://bank.example/", true)).toBeNull();
  });
});

describe("parseHerkomst", () => {
  it("laat geldige waarden door en normaliseert de referrer opnieuw", () => {
    expect(
      parseHerkomst({
        funnel_session_id: SESSIE,
        entry_referrer: "https://www.google.com/search?q=bouwdroger+huren#frag",
        entry_landing: "/verhuur?utm_source=google",
        entry_paid_click: false,
      }),
    ).toEqual({
      funnel_session_id: SESSIE,
      entry_referrer: "https://www.google.com/search",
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
    expect(parseHerkomst(null)).toEqual({});
    expect(parseHerkomst(["x"])).toEqual({});
    expect(parseHerkomst("x")).toEqual({});
  });

  it("verwerpt slecht gevormde Unicode", () => {
    expect(parseHerkomst({ entry_landing: "/\ud800", entry_referrer: "https://x.be/\udfff" })).toEqual({});
  });

  it("herkomstToMetadata(parseHerkomst(rommel)) gooit nooit", () => {
    const rommel: unknown[] = [
      undefined,
      null,
      0,
      "x",
      [],
      { entry_landing: "/\ud800" },
      { entry_referrer: "https://x.be/\ud800?\udc00" },
      { entry_landing: "/%E0%A4%A" },
      { entry_landing: 5, entry_referrer: {}, funnel_session_id: [], entry_paid_click: 1 },
      { entry_landing: `/${"é".repeat(3000)}` },
      { entry_referrer: `android-app://${"a".repeat(3000)}/` },
    ];
    for (const value of rommel) {
      const meta = herkomstToMetadata(parseHerkomst(value));
      // Precies wat Stripe met de metadata doet.
      expect(() => new URLSearchParams(meta).toString()).not.toThrow();
      for (const v of Object.values(meta)) {
        expect(() => encodeURIComponent(v)).not.toThrow();
        expect(v.length).toBeLessThanOrEqual(500);
      }
    }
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
  afterEach(() => {
    vi.restoreAllMocks();
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("legt de binnenkomst vast en interne navigatie overschrijft niets", () => {
    window.history.replaceState(null, "", "/bouwdroger-huren?utm_source=google&gclid=x");
    captureEntry();
    const eerste = readEntry();
    expect(eerste.entry_landing).toBe("/bouwdroger-huren?utm_source=google");
    expect(eerste.entry_paid_click).toBe(true);

    window.history.replaceState(null, "", "/verhuur/boeking");
    captureEntry();
    expect(readEntry()).toEqual(eerste);
  });

  it("interne referrer zonder bestaande entry: niets opgeslagen", () => {
    vi.spyOn(document, "referrer", "get").mockReturnValue(`${window.location.origin}/verhuur`);
    window.history.replaceState(null, "", "/verhuur/boeking");
    captureEntry();
    expect(window.sessionStorage.getItem(ENTRY_KEY)).toBeNull();
    expect(readEntry()).toEqual({});
  });

  it("een storage-getter die gooit breekt niets", () => {
    vi.spyOn(window, "sessionStorage", "get").mockImplementation(() => {
      throw new Error("SecurityError");
    });
    expect(() => captureEntry()).not.toThrow();
    expect(readEntry()).toEqual({});
    expect(herkomstVoorCheckout()).toEqual({});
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
        herkomst_referrer: "android-app://com.google.android.googlequicksearchbox/",
        herkomst_landing: "/verhuur?utm_source=google",
        herkomst_betaald: "0",
      }),
    );
    expect(payload.funnel_session_id).toBe(SESSIE);
    expect(payload.entry_referrer).toBe("android-app://com.google.android.googlequicksearchbox/");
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

describe("de browsermodule blijft uit de Worker", () => {
  const root = resolve(__dirname, "../..");

  function sources(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) return sources(path);
      return /\.(ts|tsx|mts)$/.test(name) ? [path] : [];
    });
  }

  it("niets onder api/ of vernastOrder.ts importeert herkomstBrowser", () => {
    const files = [...sources(join(root, "api")), join(root, "src/lib/vernastOrder.ts")];
    expect(files.length).toBeGreaterThan(5);
    const offenders = files.filter((file) => /herkomstBrowser/.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });

  it("de pure module verwijst niet naar window of document", () => {
    const code = readFileSync(join(root, "src/lib/herkomst.ts"), "utf8")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*$/gm, "");
    expect(code).not.toMatch(/\b(window|document|sessionStorage|localStorage)\b/);
  });
});
