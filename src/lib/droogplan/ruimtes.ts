/**
 * Van de kamers op de plattegrond naar de geselecteerde ruimtes van het droogplan.
 *
 * De droogsimulator en de werfsimulator tekenen een woning als `Kamer[]` uit
 * `src/huis3d/woning.ts`: elke kamer draagt haar plaats en haar maten in meter.
 * De rekenkern kent `scope: "partial"` met een lijst `zones` — dezelfde ruimtes,
 * maar dan als droogzone.
 *
 * Bewust **structureel getypt** in plaats van `Kamer` importeren: dan hoeft
 * `src/lib/droogplan` niets van het 3D-model te weten, en sleept `api/` dat model
 * ook niet mee in zijn bundel.
 *
 * Waarom dit beter is dan de hele woning opgeven: `roomGeometry` rekent met de
 * werkelijke lengte en breedte van elke kamer, dus met haar werkelijke omtrek.
 * De woningweg moet die omtrek schatten (`estimatedRoomRun`, een vormfactor op
 * de wortel van de oppervlakte). Wie de plattegrond heeft, hoort hem te gebruiken.
 */
// Relatief met .js, zoals alles in src/lib: api/ draait buiten de Vite-alias.
import type { Invoer, Niveau, Zone } from "./invoer.js";

/** Wat een kamer minstens moet dragen om een droogzone te worden. */
export interface Plankamer {
  id: string;
  naam: string;
  /** 0 = gelijkvloers */
  verdieping: number;
  /** breedte in meter */
  w: number;
  /** diepte in meter */
  l: number;
  /** hal, gang en overloop zijn circulatie */
  soort?: string;
}

/** Zoals de bouwlagen op de site heten; `verdieping` 0 is het gelijkvloers. */
export function laagNaam(verdieping: number): string {
  return verdieping === 0 ? "Gelijkvloers" : "+" + verdieping;
}

export interface RuimteKeuze {
  /** de kamers die de bezoeker aanduidde */
  kamers: Plankamer[];
  /** plafondhoogte in meter; de rekenkern gebruikt hem per ruimte */
  hoogte?: number;
  /**
   * Ruimtes die wel aan dezelfde lucht hangen maar zelf geen verse laag dragen —
   * een hal waar niets ligt, bijvoorbeeld. Ze tellen mee voor het volume en voor
   * de luchtweg, niet voor de waterlast.
   */
  alleenLucht?: (kamer: Plankamer) => boolean;
}

/**
 * De ruimtes als droogzone.
 *
 * Lengte en breedte gaan mee, niet alleen de oppervlakte: daarmee kent de
 * berekening de echte omtrek van elke kamer en dus haar echte muurvlak.
 */
export function zonesVoorKamers({ kamers, hoogte, alleenLucht }: RuimteKeuze): Zone[] {
  return kamers.map((kamer) => ({
    roomId: kamer.id,
    name: kamer.naam,
    level: laagNaam(kamer.verdieping),
    // `area` moet erbij, ook al is ze af te leiden: de invoercontrole eist per
    // ruimte een positieve vloer. `roomGeometry` rekent daarna met lengte maal
    // breedte, dus de twee blijven gelijk.
    area: Math.round(kamer.w * kamer.l * 100) / 100,
    length: kamer.l,
    width: kamer.w,
    ...(hoogte ? { height: hoogte } : {}),
    ...(alleenLucht?.(kamer) ? { airOnly: true } : {}),
  }));
}

/**
 * De bouwlagen die bij deze ruimtes horen.
 *
 * `levels` blijft nodig naast `zones`: de invoercontrole toetst er het aantal
 * ruimtes per niveau aan, en de ventilatorregel verdeelt erover. De namen moeten
 * dus gelijklopen met wat `zonesVoorKamers` als `level` zet.
 */
export function niveausVoorKamers(kamers: Plankamer[]): Niveau[] {
  const per = new Map<number, number>();
  for (const kamer of kamers) per.set(kamer.verdieping, (per.get(kamer.verdieping) ?? 0) + 1);
  return [...per.keys()]
    .sort((a, b) => a - b)
    .map((verdieping) => ({ name: laagNaam(verdieping), rooms: per.get(verdieping) as number }));
}

/**
 * De invoer voor een droogplan over geselecteerde ruimtes.
 *
 * `area` blijft meegaan omdat de invoercontrole hem eist, maar `roomGeometry`
 * rekent met de som van de ruimtes zelf — die twee hoeven dus niet gelijk te zijn
 * en de ruimtes winnen.
 */
export function invoerVoorRuimtes(keuze: RuimteKeuze, rest: Partial<Invoer> = {}): Partial<Invoer> {
  const zones = zonesVoorKamers(keuze);
  const vloer = keuze.kamers.reduce((v, kamer) => v + kamer.w * kamer.l, 0);
  return {
    ...rest,
    scope: "partial",
    zones,
    levels: niveausVoorKamers(keuze.kamers),
    area: Math.round(vloer * 100) / 100,
    ...(keuze.hoogte ? { height: keuze.hoogte } : {}),
  };
}

/**
 * Het woningtype van de simulator als dat van de rekenkern.
 *
 * `src/huis3d/woning.ts` schrijft `rijwoning`, de rekenkern `rij` — en die
 * sleutel stuurt de gevelfactor (`FACTORS`) en het hele oppervlakteprofiel. Wie
 * hem verkeerd doorgeeft, krijgt stil een ander muurvlak en dus een andere
 * droogtijd, zonder foutmelding. Daarom staat de vertaling hier, één keer.
 */
export const WONINGTYPE: Record<string, string> = {
  rijwoning: "rij",
  halfopen: "half",
  open: "open",
  appartement: "app",
};

export function woningtypeVoor(woning: string): string {
  return Object.prototype.hasOwnProperty.call(WONINGTYPE, woning) ? WONINGTYPE[woning] : "rij";
}

/** Of deze kamer circulatie is: een hal, gang of overloop. */
export function isCirculatie(kamer: Plankamer): boolean {
  return kamer.soort === "circulatie";
}
