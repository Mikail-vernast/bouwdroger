import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import steden from "@/data/steden.json";
import { GEMEENTE_BY_PATH, GEMEENTE_ROUTES } from "@/data/gemeente-slugs";
import { REALISATIE_REGIO } from "@/data/realisatie-regio";
import { getRealisatie } from "@/data/realisaties";
import { formatEuro } from "@/i18n/useTaal";
import { losseLevering, weekprijs } from "@/lib/afhalen";
import V3Regio from "@/components/home-v3/V3Regio";
import { Huurvoorbeeld } from "@/pages/plaats/Huurvoorbeeld";
import { stadsadvies } from "@/pages/plaats/stadsadvies";
import GemeenteSjabloon from "@/pages/plaats/GemeenteSjabloon";
import { GEMEENTE_BY_SLUG } from "@/data/gemeenten";

describe("Steden op de Nederlandstalige site", () => {
  it("toont alle gekozen steden op de homepage zonder de kaart te bedienen", () => {
    const { container } = render(<MemoryRouter><V3Regio /></MemoryRouter>);
    const links = container.querySelectorAll('nav[aria-label="Bouwdroger huren per stad"] a');
    expect([...links].map((link) => link.getAttribute("href"))).toEqual(
      steden.map((slug) => `/bouwdroger-huren-${slug}`),
    );
    expect(Object.keys(stadsadvies).sort()).toEqual([...steden].sort());
    for (const veld of ["title", "description", "kop", "intro"] as const) {
      expect(new Set(steden.map((slug) => stadsadvies[slug]![veld])).size).toBe(steden.length);
    }
  });

  it.each(steden)("%s heeft lokaal advies, het juiste project en de actuele weekhuur", (slug) => {
    const pad = `/bouwdroger-huren-${slug}`;
    const route = GEMEENTE_BY_PATH[pad];
    const advies = stadsadvies[slug]!;
    expect(advies.title.length).toBeLessThanOrEqual(60);
    expect(advies.description.length).toBeGreaterThanOrEqual(110);
    expect(advies.description.length).toBeLessThanOrEqual(160);
    if (advies.link.startsWith("/")) {
      const project = advies.link.replace("/realisaties/", "");
      expect(REALISATIE_REGIO[project]).toBe(route.regio);
      expect(getRealisatie(project)?.locatie.split("·").pop()!.trim()).toBe(route.name);
    } else {
      expect(new URL(advies.link).protocol).toBe("https:");
    }
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={[pad]}>
          <GemeenteSjabloon gemeente={GEMEENTE_BY_SLUG[slug]} beeld={{ src: "/werf.webp", alt: "" }} />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const main = container.querySelector("main")!;
    expect(main.querySelectorAll("h1")).toHaveLength(1);
    expect(main.textContent).toContain(advies.kop);
    expect(main.textContent).toContain(advies.vraag.q);
    expect(main.textContent).toContain(advies.label);
    expect(main.textContent).toContain("100% drooggarantie");
    const huur = weekprijs("ttk170", 7)!;
    const { transport } = losseLevering(route.land, route.postcode);
    expect(transport).not.toBeNull();
    expect(main.textContent).toContain(formatEuro(huur + transport!, "nl"));
    expect(main.querySelectorAll(".strk-lijst a").length).toBeLessThan(35);
  });

  it("biedt bij een onbekende postcode geen valse totaalprijs aan", () => {
    const route = { ...GEMEENTE_ROUTES[0], postcode: "0000" };
    const { container } = render(<MemoryRouter><Huurvoorbeeld route={route} /></MemoryRouter>);
    expect(container.textContent).toContain("op aanvraag");
    expect(container.textContent).not.toContain("in totaal");
  });
});
