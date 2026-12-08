/**
 * Input masks for the Belgian phone + e-mail fields in the booking flows.
 *
 * The phone mask formats while typing (0473 43 99 50 / 03 689 90 65) and the
 * e-mail mask simply strips what can never be part of an address, so a pasted
 * "  Jan@Voorbeeld.BE " still lands as a usable value.
 */

const MOBILE_PREFIX = /^04[5-9]/;
/** Zones written as two digits: 02 Brussel, 03 Antwerpen, 04 Luik, 09 Gent. */
const TWO_DIGIT_ZONE = /^0[2349]/;

/** Splits digits into fixed-size groups, dropping whatever no longer fits. */
function group(digits: string, sizes: readonly number[]): string {
  const parts: string[] = [];
  let rest = digits;
  for (const size of sizes) {
    if (!rest) break;
    parts.push(rest.slice(0, size));
    rest = rest.slice(size);
  }
  return parts.join(" ");
}

/**
 * A national number (with its leading 0) in the groups people write.
 *
 * Belgian numbers are 9 digits, mobiles 10. A 10-digit number that is no
 * Belgian mobile is Dutch: `06 12 34 56 78` for a mobile, `010 123 4567` for a
 * landline. While typing, the 10th digit decides — up to 9 digits a `06…`
 * reads as a Belgian 3-digit zone (061 Libramont), which it might well be.
 */
function groupNational(digits: string): string {
  if (MOBILE_PREFIX.test(digits)) return group(digits.slice(0, 10), [4, 2, 2, 2]);
  if (digits.length >= 10) {
    const nl = digits.slice(0, 10);
    return nl.startsWith("06") ? group(nl, [2, 2, 2, 2, 2]) : group(nl, [3, 3, 4]);
  }
  if (TWO_DIGIT_ZONE.test(digits)) return group(digits, [2, 3, 2, 2]);
  return group(digits, [3, 2, 2, 2]);
}

/** Belgian number after `+32`, without its 0: `470 12 34 56`, `3 123 45 67`. */
function groupBelgianIntl(national: string): string {
  if (/^4[5-9]/.test(national)) return group(national.slice(0, 9), [3, 2, 2, 2]);
  if (/^[2349]/.test(national)) return group(national.slice(0, 8), [1, 3, 2, 2]);
  return group(national.slice(0, 8), [2, 2, 2, 2]);
}

/** Dutch number after `+31`, without its 0: `6 12 34 56 78`, `10 123 4567`. */
function groupDutchIntl(national: string): string {
  const n = national.slice(0, 9);
  return n.startsWith("6") ? group(n, [1, 2, 2, 2, 2]) : group(n, [2, 3, 4]);
}

/**
 * Formats what someone types into a phone number, while they type.
 *
 * - `0470123456` → `0470 12 34 56` (mobile), `031234567` → `03 123 45 67`
 *   (2-digit zones 02, 03, 04, 09), `011123456` → `011 12 34 56`
 * - `470123456` → `0470 12 34 56` (the leading zero people leave out)
 * - `+32470123456`, `32470123456`, `0032470123456` → `+32 470 12 34 56`
 * - `+31612345678`, `0031612345678` → `+31 6 12 34 56 78`; `0612345678` → `06 12 34 56 78`
 * - a `+` with any other country code keeps its digits, ungrouped
 *
 * The spaces are only for the eye: `normalizePhone` strips them again.
 */
export function maskPhone(raw: string): string {
  const trimmed = raw.trimStart();
  let digits = trimmed.replace(/\D/g, "");
  // "0032 …" is how a Belgian writes "+32 …".
  let hasPlus = trimmed.startsWith("+");
  if (!hasPlus && digits.startsWith("00")) {
    // "0", "00" and "003" are still on their way to a country code: leave them.
    if (digits.length < 4) return digits;
    hasPlus = true;
    digits = digits.slice(2);
  }

  if (!digits) return hasPlus ? "+" : "";

  // Without a plus, only more digits than any national number makes it international.
  const country = hasPlus || (digits.length > 9 && !digits.startsWith("0")) ? digits.slice(0, 2) : "";
  if (country === "32") {
    const national = digits.slice(2).replace(/^0+/, "");
    return national ? `+32 ${groupBelgianIntl(national)}` : "+32";
  }
  if (country === "31") {
    const national = digits.slice(2).replace(/^0+/, "");
    return national ? `+31 ${groupDutchIntl(national)}` : "+31";
  }

  // A foreign country code: keep the digits, we only know how to group BE and NL.
  if (hasPlus) return `+${digits.slice(0, 15)}`;

  return groupNational(digits.startsWith("0") ? digits : `0${digits}`);
}

/**
 * Digits-only form used for storage and validation: `0473439950`,
 * `+32473439950`. `0032…` becomes `+32…`.
 */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (raw.trimStart().startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00") && digits.length > 4) return `+${digits.slice(2)}`;
  if (/^3[12]/.test(digits) && digits.length > 9) return `+${digits}`;
  if (!digits) return "";
  return digits.startsWith("0") ? digits : `0${digits}`;
}

/*
  Strenger sinds 07-12-2026: "0000 00 00 00" en "0499 99 99 99" gingen erdoor,
  want alleen het aantal cijfers telde. Nu moet het nummer bestaan in het
  Belgische (of Nederlandse) nummerplan, en vallen de klassieke verzinsels weg:
  één cijfer herhaald, of 1234567 als abonneenummer.
*/
/** Het abonneedeel ziet eruit als iets wat iemand verzon. */
function verzonnen(abonnee: string): boolean {
  return /^(\d)\1+$/.test(abonnee) || "01234567890".includes(abonnee) || "9876543210".includes(abonnee);
}

/** Belgisch nationaal nummer zonder de 0: gsm `4[5-9]` + 7 cijfers, vast 8 cijfers. */
function belgischNationaal(n: string): boolean {
  if (/^4[5-9]\d{7}$/.test(n)) return !verzonnen(n.slice(2));
  if (/^[1-9]\d{7}$/.test(n) && !n.startsWith("4") || /^4\d{7}$/.test(n)) return !verzonnen(n.slice(2));
  return false;
}

/** Nederlands nationaal nummer zonder de 0: altijd 9 cijfers, gsm begint met 6. */
function nederlandsNationaal(n: string): boolean {
  return /^[1-9]\d{8}$/.test(n) && !verzonnen(n.slice(1));
}

/**
 * True voor een nummer dat kan bestaan: Belgisch (0473 43 99 50, 03 689 90 65,
 * +32 …), Nederlands (06 12 34 56 78, +31 …) of een ander land met `+`.
 */
export function isValidPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  if (normalized.startsWith("+32")) return belgischNationaal(normalized.slice(3).replace(/^0/, ""));
  if (normalized.startsWith("+31")) return nederlandsNationaal(normalized.slice(3).replace(/^0/, ""));
  if (normalized.startsWith("+")) {
    const rest = normalized.slice(1);
    return rest.length >= 8 && rest.length <= 15 && !verzonnen(rest.slice(-7));
  }
  if (!/^0\d{8,9}$/.test(normalized)) return false;
  const nationaal = normalized.slice(1);
  // Tien cijfers: een Belgische gsm (04xx) of een Nederlands nummer (06…, 010…).
  if (nationaal.length === 9) return /^4[5-9]/.test(nationaal) ? belgischNationaal(nationaal) : nederlandsNationaal(nationaal);
  return belgischNationaal(nationaal);
}

/** Strips everything an address can never contain and lowercases it. */
export function maskEmail(raw: string): string {
  return raw.replace(/[\s,;<>()[\]\\"]/g, "").toLowerCase();
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(maskEmail(raw));
}

/**
 * Formats a postcode while typing. Belgian postcodes are four digits (`2500`);
 * Dutch ones are four digits and two letters (`1234 AB`) — the site delivers in
 * Noord-Brabant and Zeeland too, so both have to fit.
 */
export function maskPostcode(raw: string): string {
  // A country prefix ("B-2500", "NL-1234 AB") is dropped: the field holds the code.
  const compact = raw.replace(/[^0-9a-zA-Z]/g, "").toUpperCase().replace(/^[A-Z]+(?=\d)/, "");
  const digits = compact.match(/^\d{0,4}/)?.[0] ?? "";
  const letters = compact.slice(digits.length).replace(/[^A-Z]/g, "").slice(0, 2);
  // Letters only make sense after a full four-digit block.
  return digits.length === 4 && letters ? `${digits} ${letters}` : digits;
}

/** True for a Belgian (`2500`) or Dutch (`1234 AB`) postcode. */
export function isValidPostcode(raw: string): boolean {
  return /^[1-9]\d{3}( [A-Z]{2})?$/.test(maskPostcode(raw));
}

/**
 * Keeps a typed name to what a name can hold: letters (with accents), spaces,
 * hyphens, apostrophes and dots. No leading space, no double spaces — the
 * trailing space stays so the visitor can type the next word.
 */
export function maskName(raw: string): string {
  return raw
    .replace(/[^\p{L}\s'’.-]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/^\s+/, "")
    .slice(0, 120);
}

/**
 * A street name: letters, digits ("Rue du 1er Mai"), spaces, hyphens,
 * apostrophes and dots. Same whitespace rules as `maskName`.
 */
export function maskStreet(raw: string): string {
  return raw
    .replace(/[^\p{L}\d\s'’.-]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/^\s+/, "")
    .slice(0, 160);
}

/**
 * A house number: starts with digits, then an optional suffix such as
 * "12A", "12 bus 3" or "12/3". Upper-cased, at most 15 characters.
 */
export function maskHouseNumber(raw: string): string {
  const cleaned = raw
    .replace(/[^0-9a-zA-Z\s/-]/g, "")
    .replace(/\s+/g, " ")
    .replace(/^[^0-9]+/, "")
    .toUpperCase()
    .slice(0, 15);
  // "12 BUS 3" reads wrong; Belgian addresses write "bus" in lower case.
  return cleaned.replace(/ BUS\b/g, " bus");
}

export function isValidHouseNumber(raw: string): boolean {
  return /^\d{1,5}/.test(maskHouseNumber(raw).trim());
}

/**
 * A VAT number. Belgian ones (`BE` + 10 digits, or just the digits) are written the way
 * invoices show them, `BE 0123.456.789`, already while typing. A number with another
 * country prefix (`NL123456789B01`) keeps its own format: upper case, no spaces.
 */
export function maskBtw(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const land = /^[A-Z]{2}/.exec(cleaned)?.[0];
  if (land && land !== "BE") return cleaned.slice(0, 16);
  const cijfers = cleaned.replace(/^BE/, "").replace(/\D/g, "").slice(0, 10);
  if (!cijfers) return land ? "BE" : "";
  const groepen = [cijfers.slice(0, 4), cijfers.slice(4, 7), cijfers.slice(7, 10)].filter(Boolean);
  return `BE ${groepen.join(".")}`;
}

/**
 * A company name: letters, digits and the punctuation names use (& . , - ' ( ) / +).
 * Same whitespace rules as `maskName`.
 */
export function maskBedrijf(raw: string): string {
  return raw
    .replace(/[^\p{L}\d\s&.,'’()/+-]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/^\s+/, "")
    .slice(0, 120);
}
