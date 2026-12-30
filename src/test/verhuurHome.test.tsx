import { describe, expect, it } from "vitest";
import { act, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import V3Hero from "@/components/home-v3/V3Hero";
import V3Products from "@/components/home-v3/V3Products";
import V3StatRule from "@/components/home-v3/V3StatRule";
import V3Faq, { useFaqVragen } from "@/components/home-v3/V3Faq";
import V3HowItWorks from "@/components/home-v3/V3HowItWorks";
import V3Market from "@/components/home-v3/V3Market";
import { DROGERS, euro } from "@/data/tarieflijst";
import LuchtontvochtigerHurenPage from "@/pages/LuchtontvochtigerHurenPage";
import { parseSelection, pickupSummary } from "@/lib/afhalen";
import { bewaarVoorkeur, formatEuro, lokaalPad } from "@/i18n/useTaal";
import { SEO } from "@/data/seo";

const laagsteWeekprijs = Math.min(...DROGERS.map(({ key }) =>
  pickupSummary(parseSelection(`${key}:1`), 7).net
));
const laagsteDagprijs = laagsteWeekprijs / 7;

function Uitleg() {
  const vragen = useFaqVragen();
  return <><V3Hero /><V3Market /><V3HowItWorks /><V3Faq vragen={vragen} /></>;
}

describe("Prijs en voorwaarden op de drie homepages", () => {
  it.each(["nl", "fr", "en"] as const)("verwijst in het %s naar tarieven, transport en garantie", (taal) => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[taal === "nl" ? "/" : "/" + taal]}><Uitleg /></MemoryRouter>
      </HelmetProvider>,
    );
    const paden = (groep: string) => Array.from(container.querySelectorAll(groep + " a"), a => a.getAttribute("href"));
    expect(paden(".mkt")).toEqual(["/machines", "/gids/stroomverbruik-bouwdroger", "/drooggarantie"].map(p => lokaalPad(p, taal)));
    expect(paden("#hiwStage")[2]).toBe(lokaalPad("/levering", taal));
    expect(paden("#hiwStage")[4]).toBe(lokaalPad("/drooggarantie", taal));
    expect(paden(".faq-list").slice(0, 2)).toEqual([lokaalPad("/prijzen", taal), lokaalPad("/drooggarantie", taal)]);
    for (const img of container.querySelectorAll(".mkt img")) {
      expect(img).toHaveAttribute("width", "34");
      expect(img).toHaveAttribute("height", "34");
    }
    const eenheid = { nl: "per dag", fr: "par jour", en: "per day" }[taal];
    expect(container.querySelector(".faq-list summary")?.textContent).toContain(eenheid);
    for (const blok of [".hero-los", ".faq-list .a"]) {
      const tekst = container.querySelector(blok)?.textContent;
      expect(tekst).toContain(formatEuro(laagsteDagprijs, taal));
      expect(tekst).toContain(eenheid);
      expect(tekst).not.toContain(formatEuro(laagsteWeekprijs, taal));
    }
    expect(container.querySelector(".hero-los")?.textContent).toContain(
      { nl: "minimaal 7 dagen", fr: "7 jours minimum", en: "minimum 7 days" }[taal],
    );
  });

  it("wisselt kop en FAQ samen naar de prijs inclusief btw", () => {
    const { container } = render(
      <HelmetProvider><MemoryRouter><Uitleg /></MemoryRouter></HelmetProvider>,
    );
    try {
      act(() => bewaarVoorkeur({ klant: "particulier", taal: "nl", land: "BE" }));
      for (const blok of [".hero-los", ".faq-list .a"]) {
        expect(container.querySelector(blok)?.textContent).toContain(`${formatEuro(laagsteDagprijs * 1.21, "nl")} incl. btw per dag`);
      }
      const garantie = container.querySelector(".faq-list details:nth-child(2)")?.textContent;
      expect(garantie).toContain("kosteloos verder");
      expect(garantie).toContain("Losse toestellen en zelf afgehaalde toestellen vallen buiten de garantie");
    } finally {
      act(() => bewaarVoorkeur({ klant: "bedrijf", taal: "nl", land: "BE" }));
    }
  });
});

describe("Bouwdroger huren op de homepage", () => {
  it("zet de drooggarantie bij het pakket en de dagprijs bij de minimumhuur van een losse bouwdroger", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter><V3Hero /><V3StatRule /><V3Products /></MemoryRouter>
      </HelmetProvider>,
    );
    expect(SEO.home.title).toMatch(/^Bouwdroger huren/);
    expect(container.querySelector("h1")?.textContent).toMatch(/^Bouwdroger huren/);
    expect(SEO.home.title).toContain("100% drooggarantie");
    expect(container.querySelector("h1")?.textContent).toContain("100% drooggarantie");
    const belofte = container.querySelector(".hero-belofte");
    expect(belofte?.textContent).toContain("plaatsen uw droogpakket");
    expect(belofte?.textContent).toContain("kosteloos verder");
    expect(belofte?.querySelector('a[href="/drooggarantie#voorwaarden"]')).toBeTruthy();
    const los = container.querySelector(".hero-los")?.textContent;
    expect(los).toContain("Losse bouwdroger");
    expect(los).toContain(formatEuro(laagsteDagprijs, "nl"));
    expect(los).toContain("excl. btw per dag bij afhaling in Aartselaar");
    expect(los).not.toContain("garantie");
    expect(container.querySelector('.hero a[href="/verhuur/machines"]')).toBeTruthy();
    expect(container.querySelector('.hero a[href="/verhuur/simulator"]')).toBeTruthy();
    expect(container.querySelector('#toestellen a[href="/prijzen"]')?.textContent).toContain("huurprijzen");
    expect(container.querySelector(".statrule")?.textContent).not.toContain("Voorschot");
  });
});

it("toont dezelfde weekprijs voor een luchtontvochtiger en benoemt de leveringskost", () => {
  const { container } = render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/luchtontvochtiger-huren"]}>
        <LuchtontvochtigerHurenPage />
      </MemoryRouter>
    </HelmetProvider>,
  );
  expect(container.querySelector("h1")?.textContent).toMatch(/^Luchtontvochtiger huren/);
  const intro = container.querySelector(".hero h1 + p")?.textContent;
  expect(intro).toContain(`${euro(laagsteWeekprijs)} per week exclusief btw`);
  expect(intro).toContain("Levering van een los toestel betaalt u apart");
});
