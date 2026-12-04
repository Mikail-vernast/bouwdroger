import type { Dak } from "./woning";
import type { Periode } from "./periode";

/*
  Bouwmaten van de getekende woning, in meter. Gedeeld door de SVG-woning
  (IsoHouse) en de 3D-woning (IsoHouse3D): wie hier iets aanpast, past beide
  tekeningen tegelijk aan — anders tonen de geprerenderde SVG en de 3D die
  erna verschijnt een ander huis.
*/
export const H = 2.6; // vrije hoogte
export const SLAB = 0.3;
export const FH = H + SLAB;
export const T = 0.24; // buitenmuur
export const TI = 0.12; // binnenmuur
export const HC = 1.1; // snijhoogte opengewerkt
/** Knieschot van een zolder: zo hoog boven de zoldervloer begint het dak. */
export const KNIE = 1.0;

/** Is de bovenste laag een zolder: een schuin dak boven drie of meer lagen (zie woning.isZolder). */
const zolderBoven = (lagen: number, dak: Dak) => dak !== "plat" && lagen > 2;

/**
 * Hoogte van de buitenmuren van bouwlaag v. Een zolder heeft alleen knieschoten: hij
 * zit ónder het dak, niet eronder als een volle verdieping met het dak erbovenop.
 */
export function muurHoogte(v: number, lagen: number, dak: Dak): number {
  return zolderBoven(lagen, dak) && v === lagen - 1 ? KNIE : H;
}

/** Waar het dak begint: bovenop de muren van de bovenste laag. Zonder zolder is dat lagen * FH. */
export function dakVoet(lagen: number, dak: Dak): number {
  return (lagen - 1) * FH + SLAB + muurHoogte(lagen - 1, lagen, dak);
}
/** Dorpel en vensterbank liggen zo ver boven de onderkant van het raamgat: nooit in hetzelfde vlak (z-fighting). */
export const VENSTER_OP = 0.012;

/**
 * Height of the ridge above the top floor slab. A gable roof from before 1950 is
 * steep (± 45°), one after 1990 ± 40°, in between ± 37°. straat.py uses the same
 * formula: the neighbours' roofs join this one.
 */
export function nokHoogte(dak: Dak, l: number, periode: Periode = "1950-1990"): number {
  if (dak !== "zadeldak") return dak === "lessenaar" ? 2.4 : 0.4;
  return periode === "voor1950" ? Math.min(l * 0.5, 5.2) : periode === "na1990" ? Math.min(l * 0.42, 4.6) : Math.min(l * 0.38, 4.2);
}

/**
 * Hoeveel ruimte er op een zolder onder het dak is, boven de zoldervloer, op diepte z: vanaf
 * het knieschot loopt het dak op tot de nok (zadeldak: in het midden; lessenaar: achteraan).
 * Min een dikte voor kepers, latten en pannen. Een kleerkast van 2,2 m tegen het knieschot
 * stak anders door de pannen.
 */
export function zolderHoogte(dak: Dak, l: number, periode: Periode = "1950-1990"): (z: number) => number {
  const nok = nokHoogte(dak, l, periode);
  const dikte = 0.25;
  if (dak === "plat") return () => H;
  if (dak === "lessenaar") return (z) => KNIE + nok * (1 - Math.min(1, Math.max(0, z / l))) - dikte;
  return (z) => KNIE + nok * (1 - Math.min(1, Math.abs(z - l / 2) / (l / 2))) - dikte;
}
