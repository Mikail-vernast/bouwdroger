/**
 * GEGENEREERD BESTAND — niet met de hand aanpassen.
 *
 * Geschreven door `scripts/fetch-tarieven.mjs` vóór elke build: de calculator-
 * pakketten die in het Vernast-portaal op actief staan (sleutel `calc` van de
 * gepubliceerde tarieven). Leeg zolang er geen enkel actief is — dan ziet de
 * site alleen de vaste pakketten.
 *
 * Compact als rijen in plaats van objecten: er kunnen er meer dan duizend zijn,
 * en dit bestand belandt in de browserbundel van de pakketpagina's.
 * Kolommen: zie CALC_KOLOMMEN in src/data/packages.ts.
 */
export const CALC_PAKKETTEN: readonly (readonly (string | number | boolean | null)[])[] = [];
