/**
 * Wanneer betalen via overschrijving kan, en tegen wanneer. Gedeeld door de
 * boekingspagina (knop tonen of niet) en `api/overschrijving.ts` (weigeren),
 * zodat ze nooit iets anders zeggen.
 *
 * Een overschrijving staat pas na een paar uur tot een werkdag op de rekening,
 * en Ponto haalt de afschriften periodiek op. Wie overmorgen geleverd wil
 * worden, betaalt dus beter met Bancontact of de kaart.
 */

/** Zoveel werkdagen moeten er minstens tussen vandaag en de levering liggen. */
export const OVERSCHRIJVING_MIN_WERKDAGEN = 3;
/** Binnen zoveel werkdagen vragen we de betaling (en altijd vóór de levering). */
export const OVERSCHRIJVING_BETAALTERMIJN = 2;

/** Vandaag in België, als YYYY-MM-DD. */
export function vandaagBrussel(nu = new Date()): string {
  return nu.toLocaleDateString("sv-SE", { timeZone: "Europe/Brussels" });
}

function plusDag(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function isWerkdag(iso: string): boolean {
  const dag = new Date(`${iso}T12:00:00Z`).getUTCDay();
  return dag !== 0 && dag !== 6;
}

/** De datum `n` werkdagen na `van` (zaterdag en zondag tellen niet). */
export function werkdagenNa(van: string, n: number): string {
  let d = van;
  let over = n;
  while (over > 0) {
    d = plusDag(d, 1);
    if (isWerkdag(d)) over -= 1;
  }
  return d;
}

/** Kan een levering op `leverdatum` nog via overschrijving betaald worden? */
export function overschrijvingMogelijk(leverdatum: string | null | undefined, vandaag = vandaagBrussel()): boolean {
  if (!leverdatum || !/^\d{4}-\d{2}-\d{2}$/.test(leverdatum)) return false;
  return leverdatum >= werkdagenNa(vandaag, OVERSCHRIJVING_MIN_WERKDAGEN);
}

/** Tegen wanneer de overschrijving binnen moet zijn: na de termijn, maar uiterlijk de dag vóór de levering. */
export function betaalUiterlijk(leverdatum: string, vandaag = vandaagBrussel()): string {
  const termijn = werkdagenNa(vandaag, OVERSCHRIJVING_BETAALTERMIJN);
  const voorLevering = plusDag(leverdatum, -1);
  return termijn < voorLevering ? termijn : voorLevering;
}

/** `123456789012` → `+++123/4567/89012+++`; iets anders blijft zoals het is. */
export function gestructureerd(ref: string | null | undefined): string {
  const digits = (ref ?? "").replace(/\D/g, "");
  if (digits.length !== 12) return (ref ?? "").trim();
  return `+++${digits.slice(0, 3)}/${digits.slice(3, 7)}/${digits.slice(7)}+++`;
}

/** Rekening van Vernast (zelfde als op de proforma's in het portaal). */
export const VERNAST_IBAN = "BE29 7340 7440 4564";
export const VERNAST_BIC = "KREDBEBB";

/** Naam van de begunstigde, zoals op de rekening. */
export const VERNAST_BEGUNSTIGDE = "VRNST BV";

/**
 * De tekst in een EPC-QR ("girocode"): een SEPA-overschrijving die bank-apps
 * scannen en zelf invullen. Versie 002, zodat de BIC mag ontbreken. De Belgische
 * gestructureerde mededeling hoort niet in het veld voor een ISO-11649-referentie
 * (dat is `RF…`); ze gaat in het vrije veld, zoals Belgische banken ze lezen.
 */
export function epcQrTekst(input: { iban: string; bic: string; naam: string; cents: number; mededeling: string }): string {
  const bedrag = (input.cents / 100).toFixed(2);
  return [
    "BCD",
    "002",
    "1",
    "SCT",
    input.bic.trim(),
    input.naam.trim().slice(0, 70),
    input.iban.replace(/\s/g, "").toUpperCase(),
    `EUR${bedrag}`,
    "",
    "",
    input.mededeling.trim().slice(0, 140),
  ].join("\n");
}
