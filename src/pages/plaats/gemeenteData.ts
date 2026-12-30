import type { GemeenteRoute } from "@/data/gemeente-slugs";
import type { Taal } from "@/i18n/taal";
import { GEMEENTE_BY_SLUG } from "@/data/gemeenten";
import { REGIO_BY_SLUG } from "@/data/regios";
import { LAAD_GEMEENTEN_FR } from "@/data/gemeenten-fr/laders";
import { LAAD_GEMEENTEN_EN } from "@/data/gemeenten-en/laders";
import { LAAD_REGIO_FR } from "@/data/regios-fr";
import { LAAD_REGIO_EN } from "@/data/regios-en";

/** Alleen via de routeloader importeren. De statische build bewaart per
 * URL enkel de eigen tekst en foto in de HTML en in de navigatiedata. */
export async function gemeenteData({ slug, regio }: GemeenteRoute, taal: Taal) {
  const [teksten, provincie] = taal === "nl"
    ? [GEMEENTE_BY_SLUG, REGIO_BY_SLUG[regio]] as const
    : await Promise.all([
        (taal === "fr" ? LAAD_GEMEENTEN_FR : LAAD_GEMEENTEN_EN)[regio](),
        (taal === "fr" ? LAAD_REGIO_FR : LAAD_REGIO_EN)[regio](),
      ]);
  const gemeente = teksten[slug];
  if (!gemeente || !provincie) throw new Error(`Geen gemeentetekst voor ${slug} (${taal})`);
  return { gemeente, beeld: provincie.beeld };
}
