/**
 * Het gat tussen een open tab en een nieuwe deploy.
 *
 * Elke route in `App.tsx` laadt lui: pas bij de klik haalt de browser de chunk
 * van die pagina op, met de inhoudshash in de bestandsnaam. Cloudflare Workers
 * serveert per deploy alleen de assets uit díe versie — een hash uit een
 * vorige versie bestaat niet meer, de assetlaag vindt niets en het pad valt
 * door naar de Worker, die er de 404-pagina van maakt. `import()` krijgt dus
 * HTML terug in plaats van JavaScript en weigert ("Failed to fetch dynamically
 * imported module"), react-router ziet een route-fout en de bezoeker krijgt
 * "Er liep iets mis aan onze kant" op een pagina die gewoon bestaat.
 *
 * Dat raakt bij élke deploy iedereen die de site op dat moment open heeft
 * staan, en het gaat pas weg na een harde herlading — precies wat de bezoeker
 * zelf niet weet te doen. Gereproduceerd op 15-12-2026 door de assets na het
 * laden van de startpagina op 404 te zetten en dan een link te klikken: 500,
 * "Er liep iets mis aan onze kant".
 *
 * Dit is geen fout om te tónen maar om te herstellen: de HTML staat op
 * `max-age=0, must-revalidate`, dus één herlading levert de nieuwe pagina mét
 * haar nieuwe hashes op en de bezoeker landt alsnog waar hij heen klikte.
 *
 * Een netwerk dat even wegvalt geeft dezelfde melding; ook dan is herladen het
 * juiste antwoord. Daarom herstelt dit op de melding en niet op de oorzaak.
 */

/**
 * Hoe de browsers het zeggen. Elke engine heeft zijn eigen zin, dus matchen op
 * de tekst betekent alle drie opnemen; `unable to preload css` komt van Vite's
 * eigen preloader, die dezelfde ontbrekende bestanden tegenkomt.
 */
const MELDINGEN = [
  "failed to fetch dynamically imported module", // Chrome, Edge
  "error loading dynamically imported module", // Firefox
  "importing a module script failed", // Safari
  "unable to preload css", // vite's __vitePreload
];

/** Is dit een chunk die niet binnenkwam, en niet een echte bug in de pagina? */
export function isModuleLaadfout(error: unknown): boolean {
  const bericht =
    error instanceof Error ? error.message : typeof error === "string" ? error : "";
  const klein = bericht.toLowerCase();
  return MELDINGEN.some((m) => klein.includes(m));
}

/**
 * Welk pad al een herlading gehad heeft. In `sessionStorage` en niet in het
 * geheugen, want de herlading wist het geheugen juist; en per pad, zodat een
 * chunk die écht stuk is (een mislukte build) hoogstens één keer herlaadt in
 * plaats van de bezoeker in een lus te zetten.
 */
const SLEUTEL = "vernast.versieherstel";

function gelezen(): string[] {
  try {
    const ruw = sessionStorage.getItem(SLEUTEL);
    const v: unknown = ruw ? JSON.parse(ruw) : null;
    return Array.isArray(v) ? v.filter((p): p is string => typeof p === "string") : [];
  } catch {
    /* privévenster of geblokkeerde opslag: dan maar zonder geheugen */
    return [];
  }
}

/**
 * Herlaadt de pagina, maar hoogstens één keer per pad per tabsessie.
 *
 * Geeft terug of er herladen is. Is dat niet zo, dan hoort de foutpagina
 * alsnog in beeld te komen: twee keer dezelfde chunk niet kunnen halen is geen
 * deploy meer maar een echt probleem, en dan is "bel ons even" het betere
 * antwoord dan een tab die blijft verversen.
 */
export function herstelNaDeploy(
  pad: string,
  herlaad: () => void = () => window.location.reload()
): boolean {
  const gedaan = gelezen();
  if (gedaan.includes(pad)) return false;

  try {
    sessionStorage.setItem(SLEUTEL, JSON.stringify([...gedaan, pad]));
  } catch {
    /*
      Zonder opslag kunnen we een lus niet uitsluiten, dus herladen we dan
      liever niet: een foutpagina is beter dan een tab die blijft verversen.
    */
    return false;
  }

  herlaad();
  return true;
}
