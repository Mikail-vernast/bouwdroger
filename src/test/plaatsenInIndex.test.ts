import { describe, expect, it } from "vitest";
import { GEMEENTE_ROUTES, GEMEENTEN_IN_INDEX, gemeenteInIndex } from "../data/gemeente-slugs";
import { REGIO_ROUTES, REGIOS_IN_INDEX, regioInIndex } from "../data/regio-slugs";

/*
  Sinds 14-12-2026 mogen alleen de centrumsteden en de Vlaamse provincies in
  Google; de rest staat op noindex. Zie GEMEENTEN_IN_INDEX in gemeente-slugs.ts.
*/
describe("gemeentepagina's in de index", () => {
  it("elke centrumstad op de lijst bestaat ook echt als pagina", () => {
    const slugs = new Set(GEMEENTE_ROUTES.map((g) => g.slug));
    for (const slug of GEMEENTEN_IN_INDEX) expect(slugs, slug).toContain(slug);
  });

  it("houdt er niet meer dan een handvol over", () => {
    const geindexeerd = GEMEENTE_ROUTES.filter((g) => gemeenteInIndex(g, "nl"));
    expect(geindexeerd).toHaveLength(14);
  });

  it("indexeert een centrumstad alleen in het Nederlands", () => {
    const gent = GEMEENTE_ROUTES.find((g) => g.slug === "gent")!;
    expect(gemeenteInIndex(gent, "nl")).toBe(true);
    expect(gemeenteInIndex(gent, "fr")).toBe(false);
    expect(gemeenteInIndex(gent, "en")).toBe(false);
  });

  it("zet een kleinere gemeente op noindex", () => {
    const lier = GEMEENTE_ROUTES.find((g) => g.slug === "lier")!;
    expect(gemeenteInIndex(lier, "nl")).toBe(false);
  });
});

describe("provinciepagina's in de index", () => {
  it("elke provincie op de lijst bestaat ook echt als pagina", () => {
    const slugs = new Set(REGIO_ROUTES.map((r) => r.slug));
    for (const slug of REGIOS_IN_INDEX) expect(slugs, slug).toContain(slug);
  });

  it("zet een Waalse of Nederlandse provincie in het Nederlands op noindex, niet in het Frans", () => {
    expect(regioInIndex("antwerpen", "nl")).toBe(true);
    expect(regioInIndex("henegouwen", "nl")).toBe(false);
    expect(regioInIndex("henegouwen", "fr")).toBe(true);
    expect(regioInIndex("zeeland", "nl")).toBe(false);
  });
});
