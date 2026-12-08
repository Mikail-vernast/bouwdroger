/**
 * De hoofdgemeente per Belgische postcode, als `"postcode|naam"`.
 *
 * `plaatsen.ts` (GeoNames) zet elke deelgemeente naast de gemeente zelf op
 * dezelfde postcode, zonder te zeggen welke de gemeente is: op 2500 staan
 * Koningshooikt en Lier, alfabetisch, en Koningshooikt won. De gemeente-
 * pagina's kennen de hoofdpostcode van elke gemeente al, dus die zijn hier de
 * bron — geen tweede lijst om bij te houden. `gemeente-slugs.ts` zit sowieso
 * in de entry-chunk (de router leest het), dit kost dus niets extra.
 *
 * De Franse naam telt ook: op 4000 staan zowel Luik als Liège. En een fusie-
 * gemeente telt met elk van haar delen: GeoNames kent "Tongeren-Borgloon"
 * niet, wel Tongeren op 3700.
 */
import { GEMEENTE_ROUTES } from "./gemeente-slugs.js";

export const HOOFDGEMEENTEN: ReadonlySet<string> = new Set(
  GEMEENTE_ROUTES.flatMap((g) =>
    [g.name, g.nameFr, g.nameEn]
      .filter((n): n is string => Boolean(n))
      .flatMap((n) => (n.includes("-") ? [n, ...n.split("-")] : [n]))
      .map((n) => `${g.postcode}|${n}`),
  ),
);
