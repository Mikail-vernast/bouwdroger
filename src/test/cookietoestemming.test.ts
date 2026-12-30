/**
 * De cookietoestemming en wat eraan hangt.
 *
 * De aanleiding: `src/pages/PrivacyPage.tsx` beloofde in drie talen "enkel met
 * uw toestemming, analytische en marketingcookies", terwijl de trechtermeting
 * bij de eerste render vertrok en `captureClickIds` de klik-ID van een
 * advertentie in `localStorage` zette nog vóór de bezoeker iets gezien had.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  TOESTEMMING_VERSIE,
  _zetActief,
  bewaarToestemming,
  isBeantwoord,
  leesToestemming,
  magMarketing,
  magMeten,
  vergeetCache,
} from "@/lib/toestemming";

const SLEUTEL = "vernast-toestemming";
const CLICK_KEY = "vernast_click_ids";

/*
  Node 22+ zet een eigen, onbruikbare `localStorage` op globalThis die die van
  jsdom schaduwt (zie afhaalWebshop.test.tsx). Een eigen opslag per test houdt
  de toestemming bovendien los van de vorige test.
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

beforeEach(() => {
  verseOpslag();
  vergeetCache();
  // De poort staat in productie nog uit; deze tests beschrijven hoe ze werkt
  // zodra ze aangezet wordt. Het laatste blok bewaakt de stand van vandaag.
  _zetActief(true);
});

afterEach(() => _zetActief(false));

describe("cookietoestemming", () => {
  it("meet niets zolang er niets gevraagd of geantwoord is", () => {
    expect(isBeantwoord()).toBe(false);
    expect(magMeten()).toBe(false);
    expect(magMarketing()).toBe(false);
  });

  it("onthoudt een antwoord per categorie", () => {
    bewaarToestemming({ meting: true, marketing: false });
    vergeetCache();
    expect(isBeantwoord()).toBe(true);
    expect(magMeten()).toBe(true);
    expect(magMarketing()).toBe(false);
  });

  it("legt vast wanneer er geantwoord is, als bewijs dat de vraag gesteld is", () => {
    bewaarToestemming({ meting: false, marketing: false });
    expect(Date.parse(leesToestemming()!.op)).not.toBeNaN();
  });

  it("telt een weigering als antwoord: de banner komt niet elk bezoek terug", () => {
    bewaarToestemming({ meting: false, marketing: false });
    vergeetCache();
    expect(isBeantwoord()).toBe(true);
    expect(magMeten()).toBe(false);
  });

  /*
    Toestemming geldt voor wat er gevraagd is. Komt er een categorie bij, dan
    dekt een oud antwoord die niet en hoort de vraag opnieuw gesteld te worden.
  */
  it("vraagt opnieuw wanneer de vragenlijst gewijzigd is", () => {
    localStorage.setItem(
      SLEUTEL,
      JSON.stringify({ meting: true, marketing: true, versie: TOESTEMMING_VERSIE - 1, op: "2026-12-01T00:00:00.000Z" }),
    );
    expect(isBeantwoord()).toBe(false);
    expect(magMarketing()).toBe(false);
  });

  it("negeert rommel in de opslag in plaats van ermee te breken", () => {
    localStorage.setItem(SLEUTEL, "{geen json");
    expect(isBeantwoord()).toBe(false);
  });

  /*
    Zonder dit bleef de klik-ID van een advertentie na het intrekken nog dertig
    dagen staan en reisde ze mee met elke meting — precies wat de bezoeker net
    had uitgezet.
  */
  it("wist de klik-ID en de meetsessie zodra marketing ingetrokken wordt", () => {
    localStorage.setItem(CLICK_KEY, JSON.stringify({ gclid: "abc", fbclid: null, at: Date.now() }));
    sessionStorage.setItem("vernast_funnel_session:bouwdroger-huren", "s-1");
    bewaarToestemming({ meting: true, marketing: false });
    expect(localStorage.getItem(CLICK_KEY)).toBeNull();
    expect(sessionStorage.getItem("vernast_funnel_session:bouwdroger-huren")).toBeNull();
  });

  it("laat de klik-ID staan wanneer marketing wél aanvaard wordt", () => {
    localStorage.setItem(CLICK_KEY, JSON.stringify({ gclid: "abc", fbclid: null, at: Date.now() }));
    bewaarToestemming({ meting: true, marketing: true });
    expect(localStorage.getItem(CLICK_KEY)).not.toBeNull();
  });
});

/*
  Zolang de schakelaar in `toestemming.ts` uit staat, hoort de site zich te
  gedragen zoals vóór 15-12-2026: geen vraag, en een meting die gewoon loopt.
  Dit blok is er zodat het uitzetten een gecontroleerde toestand blijft en
  niet stilletjes de hele trechter stillegt.
*/
describe("met de poort uit", () => {
  beforeEach(() => _zetActief(false));

  it("meet en markeert zoals voorheen, zonder iets te vragen", () => {
    expect(magMeten()).toBe(true);
    expect(magMarketing()).toBe(true);
  });

  it("heeft niets te vragen, dus verschijnt de banner niet", () => {
    expect(isBeantwoord()).toBe(true);
  });
});
