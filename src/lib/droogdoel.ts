/**
 * Droogdoel, verwarming en de beoordeling van een droogplan (calculator V3).
 *
 * De simulator vroeg tot hier alleen "is er verwarming, ja of nee" en kende geen
 * vloerafwerking. Dit bestand vertaalt de nieuwe antwoorden — welke afwerking
 * er op de chape komt en welke verwarming de woning heeft — naar wat de
 * rekenkern al kent (`verwarmt`, dus wel of
 * geen kachels in het pakket) en naar een status: klaar om te boeken, of eerst
 * een technische controle.
 *
 * Wat hier bewust NIET staat: restvochtgrenzen, opstookprotocollen,
 * warmtevermogens of stroomlimieten. Die bestonden nergens in deze repo, en de
 * opdracht (Vernast_Calculator_Implementatieplan_V3, §11) verbiedt ze te
 * verzinnen. `RESTVOCHT_DOEL` is daarom de plek waar Vernast ze invult zodra ze
 * gevalideerd zijn; zolang een waarde `null` is, verandert de afwerking de
 * droogtijd niet en blijft het vaste pakket uit de catalogus gelden — zoals het
 * vóór deze wijziging voor elke chape gold.
 *
 * Gedeeld met `api/`: relatieve imports met `.js`, geen `@/`.
 */

/** De zes vloerafwerkingen, in de volgorde van de kaarten. */
export const AFWERKINGEN = [
  "ceramic_tiles",
  "parquet",
  "laminate",
  "pvc_vinyl",
  "resin_floor",
  "other_unknown",
] as const;
export type Afwerking = (typeof AFWERKINGEN)[number];

/** De vier verwarmingen, in de volgorde van de kaarten. Bewust geen vijfde voor "gemengd". */
export const VERWARMINGEN = ["radiators", "underfloor", "electric", "none"] as const;
export type Verwarming = (typeof VERWARMINGEN)[number];

export function isAfwerking(v: unknown): v is Afwerking {
  return typeof v === "string" && (AFWERKINGEN as readonly string[]).includes(v);
}
export function isVerwarming(v: unknown): v is Verwarming {
  return typeof v === "string" && (VERWARMINGEN as readonly string[]).includes(v);
}

/** Een restvochtgrens hoort altijd bij haar meetmethode: CM-% en massa-% zijn niet om te rekenen. */
export interface Restvocht {
  waarde: number;
  methode: "CM" | "massa" | "anders";
}

/**
 * Het restvochtdoel per afwerking, voor zandcementchape zonder vloerverwarming.
 *
 * Allemaal `null`: er stond geen enkele gevalideerde waarde in de repo, en een
 * getal uit een algemene tabel zou hier lezen als een belofte van Vernast. Vul
 * pas in met een waarde die Vernast zelf hanteert bij de eindmeting, mét
 * methode. Zolang `null` blijft de droogtijd die van het cataloguspakket.
 */
export const RESTVOCHT_DOEL: Record<Afwerking, Restvocht | null> = {
  ceramic_tiles: null,
  parquet: null,
  laminate: null,
  pvc_vinyl: null,
  resin_floor: null,
  other_unknown: null,
};

/**
 * Wat de afwerking doet met de boekbaarheid. "catalogus" = het vaste pakket
 * geldt, zoals vandaag voor elke chape. "controle" = eerst een technieker.
 *
 * "Andere / nog onbekend" mag nooit stil terugvallen op het doel van een
 * andere afwerking (opdracht §3.4): zonder gevalideerde conservatieve fallback
 * wordt het plan voorlopig en gaat het naar technische controle.
 */
export const AFWERKING_ROUTE: Record<Afwerking, "catalogus" | "controle"> = {
  ceramic_tiles: "catalogus",
  parquet: "catalogus",
  laminate: "catalogus",
  pvc_vinyl: "catalogus",
  resin_floor: "catalogus",
  other_unknown: "controle",
};

/** Het droogdoel van pleisterwerk: dat bestond al en vraagt geen extra keuze. */
export const PLEISTER_DOEL = "schilderen_behangen" as const;

/**
 * Telt de bestaande verwarming mee als warmtebron? `true` = geen kachels in het
 * pakket, precies wat het oude "ja, de verwarming werkt" deed.
 *
 * Wie een verwarming aanduidt, zegt dat ze er is en draait: de vervolgvraag
 * "mag ze draaien tijdens het drogen?" is er op 12-12-2026 op vraag weer uit.
 * Eén uitzondering blijft: vloerverwarming onder een natte chape telt nooit.
 * Ze mag pas aan volgens het opstookprotocol van die chape, en dat kennen we
 * niet — rekenen we erop, dan droogt de vloer zonder warmte.
 */
export function verwarmingTelt(verwarming: Verwarming | null, chapeNat: boolean): boolean {
  if (!verwarming || verwarming === "none") return false;
  if (verwarming === "underfloor" && chapeNat) return false;
  return true;
}

/** Waarom een plan naar technische controle gaat. */
export type ControleReden =
  /** "Andere / nog onbekend": geen gevalideerd droogdoel. */
  | "afwerking_onbekend"
  /** Bestaande elektrische verwarming draait mee: haar belasting is onbekend en geen nul. */
  | "elektrische_last_onbekend";

export interface Beoordeling {
  /** "klaar" = het vaste pakket is boekbaar; "controle" = voorlopig, eerst een technieker. */
  status: "klaar" | "controle";
  redenen: ControleReden[];
  /** Telt de bestaande verwarming mee (dus geen kachels)? */
  verwarmt: boolean;
}

export interface DroogInvoer {
  /** Ligt er natte chape (alleen chape, of chape + pleister)? */
  chapeNat: boolean;
  afwerking: Afwerking | null;
  verwarming: Verwarming | null;
}

/**
 * De beoordeling van één set antwoorden.
 *
 * Elektrische verwarming: we tellen haar warmte mee, maar haar stroomverbruik
 * kennen we niet — en het zit op dezelfde aansluiting als de drogers. Er
 * bestaat (nog) geen gevalideerde reserve, en onbekend is geen nul (opdracht
 * §4.3, R05). Daarom technische controle.
 */
export function beoordeel(i: DroogInvoer): Beoordeling {
  const redenen: ControleReden[] = [];
  if (i.chapeNat && i.afwerking && AFWERKING_ROUTE[i.afwerking] === "controle") redenen.push("afwerking_onbekend");
  if (i.verwarming === "electric") redenen.push("elektrische_last_onbekend");
  return {
    status: redenen.length ? "controle" : "klaar",
    redenen,
    verwarmt: verwarmingTelt(i.verwarming, i.chapeNat),
  };
}

/**
 * Eén regel voor het portaal en de bevestiging: welk droogdoel bij de
 * eindmeting hoort en op welke warmte gerekend werd. Nederlands, los van de
 * taal van de klant — het is een notitie voor Vernast.
 */
const AFWERKING_NL: Record<Afwerking, string> = {
  ceramic_tiles: "keramische tegels",
  parquet: "parket",
  laminate: "laminaat",
  pvc_vinyl: "PVC / vinyl",
  resin_floor: "gietvloer (epoxy of PU)",
  other_unknown: "andere / nog onbekend",
};
const VERWARMING_NL: Record<Verwarming, string> = {
  radiators: "radiatoren",
  underfloor: "vloerverwarming",
  electric: "elektrische verwarming",
  none: "geen verwarming",
};

export function droogdoelNotitie(i: { afwerking: Afwerking | null; verwarming: Verwarming | null }): string {
  const delen: string[] = [];
  if (i.afwerking) delen.push(`Vloerafwerking: ${AFWERKING_NL[i.afwerking]}`);
  if (i.verwarming) {
    delen.push(`Verwarming: ${VERWARMING_NL[i.verwarming]}`);
  }
  return delen.join(" · ");
}

/** Query-parameters naar pakket en boeking: `afw` en `vw`. */
export function droogdoelNaarQuery(i: { afwerking: Afwerking | null; verwarming: Verwarming | null }): string {
  return (i.afwerking ? `&afw=${i.afwerking}` : "") + (i.verwarming ? `&vw=${i.verwarming}` : "");
}

/**
 * Tegenhanger van `droogdoelNaarQuery`. Wat niet in de lijsten staat valt weg:
 * een oude link met alleen `heat=1` levert hier niets op, en dat is juist —
 * daaruit valt niet af te leiden welke verwarming er is (opdracht §8.2).
 */
export function droogdoelUitQuery(qs: URLSearchParams): { afwerking: Afwerking | null; verwarming: Verwarming | null } {
  const afw = qs.get("afw");
  const vw = qs.get("vw");
  return { afwerking: isAfwerking(afw) ? afw : null, verwarming: isVerwarming(vw) ? vw : null };
}
