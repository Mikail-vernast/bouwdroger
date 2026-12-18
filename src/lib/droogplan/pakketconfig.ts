/**
 * Van de antwoorden van de huurflow naar de invoer van het droogplan.
 *
 * `PackageConfig` is wat de calculator en de simulator al jaren doorgeven: een
 * oppervlakte uit de catalogus, een werksoort, twee diktes, of de klant zelf
 * verwarmt, en de hoogste verdieping. De rekenkern vraagt meer. Wat de flow niet
 * vraagt, staat hier als vaste aanname — op één plek, zodat de pagina en
 * `api/checkout.ts` met exact dezelfde veronderstellingen rekenen. Liepen die
 * uiteen, dan zou het scherm een andere prijs tonen dan Stripe aanrekent.
 *
 * De aannames volgen het gereedschap zelf (`CASE` in 35.32), behalve waar de
 * flow het antwoord wél kent. Afwijken van die lijst betekent afwijken van wat
 * Vernast intern rekent, en hoort dus eerst daar te gebeuren.
 */
// Relatief met .js, zoals alles in src/lib: api/ draait buiten de Vite-alias.
import type { Invoer, Niveau } from "./invoer.js";

/** Zoals de huurflow een configuratie doorgeeft. */
export interface Pakketconfig {
  /** oppervlakte in m², zoals de catalogus ze verkoopt */
  size: string;
  /** pleister | chape | beide | waterschade */
  wat: string;
  /** pleisterdikte in cm */
  pd: string;
  /** chapedikte in cm */
  cd: string;
  /** true = de klant zorgt zelf voor verwarming, dus geen kachels in het pakket */
  heat: boolean;
  /** hoogste verdieping; gelijkvloers = 0 */
  floors?: number;
}

/** Hoeveel ruimtes een bouwlaag draagt, zoals de simulator ze tekent. */
export const KAMERS_PER_LAAG = [3, 3, 2, 2];
export const LAAGNAAM = ["Gelijkvloers", "+1", "+2", "+3"];

/**
 * Wat de huurflow niet vraagt.
 *
 * - `height` 2,6 m: bij chape geeft 2,4 of 3,0 m exact dezelfde termijn.
 * - `wallGoal` verf: verf, behang en tegels vragen alle drie < 1 CM-%.
 * - `floorGoal` tegels: de meest verkochte afwerking, en de grens (2 CM-%)
 *   waar de catalogustermijnen stilzwijgend al van uitgingen. Parket vraagt
 *   strenger en dus langer; wie dat kiest hoort het te kunnen zeggen.
 * - `net` twee vrije kringen van 16 A: hier wijkt de flow bewust af van de
 *   uitgangswaarde van het gereedschap (één stopcontact). Reden: op één
 *   stopcontact krijgt een werf van 300 m² helemaal géén voorstel — de kring kan
 *   de nodige drogers niet dragen — terwijl de catalogus tot 300 m² verkoopt. Tot
 *   260 m² maakt de keuze bij chape geen enkel verschil (36, 44 en 51 dagen in
 *   beide gevallen), dus dit koopt geen kortere termijn: het voorkomt dat we de
 *   grootste klanten een prijs weigeren. Bij pleisterwerk telt het wél mee, en
 *   daarom hoort de aanname op het scherm te staan.
 * - `jobType` nieuwbouw: speelt alleen mee via het warmteverlies, en dus alleen
 *   wanneer er huurverwarming in het pakket zit.
 */
export const FLOW_AANNAMES = {
  type: "rij",
  height: 2.6,
  wallGoal: "verf",
  floorGoal: "tegel",
  under: "nee",
  surface: "both",
  net: "two",
  feedStatus: "free",
  powerType: "stop",
  jobType: "new",
} as const;

/** De bouwlagen met hun ruimtes bij een hoogste verdieping. */
export function niveausVoorVerdiepingen(floors: number | undefined): Niveau[] {
  const lagen = Math.min(LAAGNAAM.length, Math.max(1, (floors ?? 1) + 1));
  return Array.from({ length: lagen }, (_, i) => ({ name: LAAGNAAM[i], rooms: KAMERS_PER_LAAG[i] }));
}

/** De werksoort van de huurflow als die van de rekenkern. */
export function werksoortVoor(wat: string): string | null {
  if (wat === "chape" || wat === "pleister") return wat;
  if (wat === "beide") return "both";
  // Waterschade kent de kern niet: daar ligt geen verse laag maar opgenomen
  // water, en de waterlast volgt uit de schade, niet uit een dikte.
  return null;
}

/**
 * De invoer voor het droogplan, of `null` wanneer deze configuratie er geen kent.
 *
 * `null` betekent niet "geen pakket" maar "hier rekent de kern niet over" — de
 * aanroeper hoort dan terug te vallen op wat er al was, niet een termijn te
 * verzinnen.
 */
export function invoerUitPakketconfig(c: Pakketconfig): Partial<Invoer> | null {
  const work = werksoortVoor(c.wat);
  const area = Number(c.size);
  if (!work || !Number.isFinite(area) || area <= 0) return null;
  const cd = Number(c.cd),
    pd = Number(c.pd);
  return {
    ...FLOW_AANNAMES,
    area,
    levels: niveausVoorVerdiepingen(c.floors),
    work,
    cd: Number.isFinite(cd) && cd > 0 ? cd : 6,
    pd: Number.isFinite(pd) && pd > 0 ? pd : 1.5,
    // `heat: true` betekent dat de klant zelf verwarmt. Staat die op false, dan
    // hoort er huurverwarming bij en bekort die de droging.
    heat: c.heat ? "ja" : "nee",
  };
}
