/**
 * De cookietoestemming van de bezoeker.
 *
 * `src/pages/PrivacyPage.tsx` beloofde in drie talen "de cookie-instellingen op
 * de website" en "enkel met uw toestemming, analytische en marketingcookies",
 * terwijl er nergens iets gevraagd werd: de trechtermeting vertrok bij de
 * eerste render en `captureClickIds` zette de klik-ID van een advertentie in
 * `localStorage` nog vóór de bezoeker iets gezien had. Precies het verkeer dat
 * rechtstreeks op /verhuur/boeking of /verhuur/machines landt — dat uit een
 * advertentie — kreeg nooit de vraag, want die pagina's hebben geen header en
 * geen footer.
 *
 * Twee categorieën, en niet meer, omdat de hele meting langs die twee assen
 * loopt:
 *
 * - `meting`   — de trechterevents naar Vernast (sessie, stappen, duur) en de
 *                paginaweergaven in de Tag Manager-container.
 * - `marketing`— de klik-ID's gclid/fbclid (30 dagen), het contact dat de
 *                bezoeker zelf in de simulator of de stap Gegevens intikt,
 *                gekoppeld aan zijn bezoek, en de advertentiecookies van Google
 *                Ads. Dát is het deel waarop later een mail of een advertentie
 *                kan volgen; de gegevens van een *betaalde* bestelling gaan los
 *                hiervan naar het portaal, want die horen bij de overeenkomst
 *                zelf (art. 6.1.b AVG) en niet bij een cookie.
 *
 * Sinds 29-12-2026 staat er wél een tag van derden op de site: de
 * GTM-container GTM-KW3D468Q. Deze module blijft de enige bron van de keuze —
 * `src/lib/gtm.ts` vertaalt ze naar de vier signalen van Consent Mode v2 en
 * laadt de container pas na een ja op marketing; `index.html` zet alles op geweigerd. Een derde
 * categorie erbij betekent dus: hier een veld, daar een signaal, en
 * `TOESTEMMING_VERSIE` omhoog.
 *
 * Noodzakelijk blijft altijd staan: de boekingssessie in `sessionStorage`, de
 * winkelwagen van de afhaalshop en de taal-/klantkeuze. Daar is geen
 * toestemming voor nodig en die wordt dus ook niet gevraagd.
 *
 * Het antwoord staat in `localStorage`, niet in een cookie: de server heeft het
 * nooit nodig — alle meting vertrekt vanuit de browser — en zo reist er niets
 * mee met elke aanvraag.
 */

const SLEUTEL = "vernast-toestemming";

/*
  De poort staat aan sinds 30-12-2026, samen met de cookiebanner.

  Eén schakelaar voor het geheel, en niet twee, omdat de twee helften elkaar
  nodig hebben: de banner verbergen terwijl de poort dicht blijft, legt de hele
  trechtermeting stil zonder dat iemand nog toestemming kán geven. Daarom zet
  `actief = false` beide tegelijk terug op hoe het was — geen banner, en
  `magMeten()`/`magMarketing()` die gewoon ja zeggen.

  De site meet alleen nog na een antwoord; reken op fors minder gemeten sessies
  in Vernast › Marketing › Conversies, want wie weigert telt nergens meer mee.
*/
let actief = true;

/** Of de toestemmingspoort meedoet. Zie de opmerking bij `actief`. */
export function toestemmingActief(): boolean {
  return actief;
}

/**
 * Alleen voor de tests: de poort aan- of uitzetten zonder dit bestand te
 * wijzigen, zodat beide toestanden bewaakt blijven. `src/test/setup.ts` zet ze
 * standaard uit, zodat een test over iets anders geen banner tegenkomt.
 */
export function _zetActief(waarde: boolean): void {
  actief = waarde;
}

/**
 * Verhoog dit nummer wanneer er een categorie bijkomt of wanneer een bestaande
 * categorie iets anders gaat dekken. Een oud antwoord telt dan niet meer en de
 * banner vraagt het opnieuw — toestemming geldt voor wat er gevraagd is, niet
 * voor wat er later bij komt.
 */
export const TOESTEMMING_VERSIE = 1;

export interface Toestemming {
  meting: boolean;
  marketing: boolean;
  versie: number;
  /** ISO-datum van het antwoord: bewijs dat en wanneer er gevraagd is. */
  op: string;
}

export type ToestemmingKeuze = Pick<Toestemming, "meting" | "marketing">;

/** Het event waarmee de footerlink de banner heropent. */
export const HEROPEN_EVENT = "vernast:toestemming";

type Luisteraar = () => void;
const luisteraars = new Set<Luisteraar>();

/*
  In het geheugen naast localStorage, zodat `magMeten()` tijdens een flow niet
  bij elke meting opnieuw hoeft te parsen. `undefined` = nog niet gelezen,
  `null` = gelezen en er staat niets.
*/
let cache: Toestemming | null | undefined;

function parse(ruw: string | null): Toestemming | null {
  if (!ruw) return null;
  try {
    const v = JSON.parse(ruw) as Record<string, unknown>;
    // Een antwoord op een oudere vragenlijst dekt de huidige categorieën niet.
    if (v?.versie !== TOESTEMMING_VERSIE) return null;
    return {
      meting: v.meting === true,
      marketing: v.marketing === true,
      versie: TOESTEMMING_VERSIE,
      op: typeof v.op === "string" ? v.op : "",
    };
  } catch {
    return null;
  }
}

/** Het bewaarde antwoord, of null zolang er nog niets gevraagd of geantwoord is. */
export function leesToestemming(): Toestemming | null {
  if (typeof window === "undefined") return null;
  if (cache !== undefined) return cache;
  try {
    cache = parse(window.localStorage.getItem(SLEUTEL));
  } catch {
    // Privémodus: dan blijft het antwoord in het geheugen van deze pagina staan.
    cache = null;
  }
  return cache;
}

export function bewaarToestemming(keuze: ToestemmingKeuze): void {
  const waarde: Toestemming = {
    meting: keuze.meting,
    marketing: keuze.marketing,
    versie: TOESTEMMING_VERSIE,
    op: new Date().toISOString(),
  };
  cache = waarde;
  try {
    window.localStorage.setItem(SLEUTEL, JSON.stringify(waarde));
  } catch {
    /* geen opslag: dan wordt het bij het volgende bezoek opnieuw gevraagd */
  }
  /*
    Weigert de bezoeker marketing nadat hij eerder aanvaardde, dan moet wat er
    al ligt ook weg. Anders blijft de klik-ID van zijn advertentie nog dertig
    dagen staan en reist ze mee met elke meting.
  */
  if (!keuze.marketing) vergeetMarketing();
  for (const fn of luisteraars) fn();
  // Pas na de luisteraars: die geven de keuze eerst aan Google door.
  for (const fn of wachtrij.splice(0)) fn();
}

/*
  Wat er gebeurde vóór de bezoeker antwoordde. Alleen in het geheugen van deze
  pagina: er wordt niets bewaard of verstuurd, en na een weigering doet elke
  functie hierin zelf niets meer omdat ze `magMeten()`/`magMarketing()` vraagt.
*/
const wachtrij: Luisteraar[] = [];

/**
 * Voert `fn` uit zodra er een antwoord is — meteen als dat er al staat. Zonder
 * dit verdween de eerste paginaweergave (en een betaling op een pagina met open
 * banner) ook bij wie daarna aanvaardde.
 */
export function naAntwoord(fn: Luisteraar): void {
  if (isBeantwoord()) fn();
  else wachtrij.push(fn);
}

/** De sleutels die alleen met toestemming mogen bestaan. Zie `useFunnelMeting`. */
const MARKETING_SLEUTELS = ["vernast_click_ids", "_gcl_ls"] as const;
const METING_SLEUTELS = ["vernast_funnel_session:bouwdroger-huren", "vernast_funnel_flow:bouwdroger-huren"] as const;

function vergeetMarketing(): void {
  try {
    for (const sleutel of MARKETING_SLEUTELS) window.localStorage.removeItem(sleutel);
    for (const sleutel of METING_SLEUTELS) window.sessionStorage.removeItem(sleutel);
  } catch {
    /* niets te wissen zonder opslag */
  }
  wisGoogleCookies();
}

/** De advertentiecookies die de Google-tag zette (`_gcl_au`, `_gcl_aw`, …), op elk domeinniveau. */
function wisGoogleCookies(): void {
  if (typeof document === "undefined") return;
  const delen = window.location.hostname.split(".");
  const domeinen = delen.map((_, i) => `;domain=.${delen.slice(i).join(".")}`);
  for (const naam of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!naam.startsWith("_gcl")) continue;
    for (const domein of ["", ...domeinen]) {
      document.cookie = `${naam}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${domein}`;
    }
  }
}

/** `true` zodra de bezoeker geantwoord heeft, wat hij ook koos. */
export function isBeantwoord(): boolean {
  // Staat de poort uit, dan is er niets te vragen en verschijnt de banner niet.
  if (!actief) return true;
  return leesToestemming() !== null;
}

export function magMeten(): boolean {
  if (!actief) return true;
  return leesToestemming()?.meting === true;
}

export function magMarketing(): boolean {
  if (!actief) return true;
  return leesToestemming()?.marketing === true;
}

/** Voor `useSyncExternalStore` in de banner. */
export function abonneer(fn: Luisteraar): () => void {
  luisteraars.add(fn);
  return () => luisteraars.delete(fn);
}

/** Alleen voor de tests: het geheugen leegmaken tussen twee gevallen. */
export function vergeetCache(): void {
  cache = undefined;
  wachtrij.length = 0;
}
