import type { ComponentType } from "react";
import GemeenteSjabloon from "./plaats/GemeenteSjabloon";
import { GEMEENTE_ROUTES } from "@/data/gemeente-slugs";
import type { Gemeente } from "@/data/gemeenten";
import { REGIO_BY_SLUG } from "@/data/regios";

/**
 * De Nederlandse gemeentepagina's (/bouwdroger-huren-<gemeente>).
 *
 * Geen gewone pagina maar een fabriek: App.tsx laadt in de `lazy` van de route
 * deze chunk en de teksten van alleen die provincie (`gemeenten-nl/<regio>`)
 * tegelijk, en geeft die teksten hier door. De vorm staat in
 * `plaats/GemeenteSjabloon.tsx`. Alle 674 teksten samen zijn bijna 4 MB, en
 * die kreeg vroeger elke bezoeker van één gemeentepagina mee.
 */
export function gemeentePagina(slug: string, teksten: Record<string, Gemeente>): ComponentType {
  const route = GEMEENTE_ROUTES.find((g) => g.slug === slug);
  const gemeente = teksten[slug];
  if (!route || !gemeente) throw new Error(`Geen tekst voor gemeente ${slug}`);
  const beeld = REGIO_BY_SLUG[route.regio].beeld;
  const GemeentePage = () => <GemeenteSjabloon gemeente={gemeente} beeld={beeld} />;
  return GemeentePage;
}
