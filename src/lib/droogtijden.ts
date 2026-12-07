/**
 * Droogtijden per materiaaldikte, zoals /nieuwbouw-drogen ze in een tabel toont.
 *
 * De huurtermijn met bouwdroger komt uit de catalogus: de shop leidt ze af uit
 * de dikte (chape 5/6/7 cm, pleisterwerk 1/2/3 cm) en zet ze als `rentalWeeks`
 * op elk vast pakket. Een tabel met overgetypte weken zou weglopen zodra het
 * portaal een termijn aanpast — dan beloofde /nieuwbouw-drogen drie weken voor een
 * pakket dat er vier aanrekent. Daarom wordt ze hier uit dezelfde pakketten
 * gelezen als waarmee de calculator en de checkout rekenen.
 */
import {
  alleenCalculatorPakketten, getCalcPackages, getFixedPackages, packageThicknesses,
  type Package, type WorkType,
} from "../data/packages.js";
import { pakketDagen, packageWeeks } from "./vastPakket.js";

/**
 * De pakketten waaruit de termijnen komen, met hun dikte voor deze werksoort.
 * Zonder vaste pakketten: de calculator-pakketten in een verwarmde woning — de
 * gewone situatie, en dezelfde die de calculator als beginstand neemt. Een
 * onverwarmde woning van 400 m² zou elke rij uitrekken tot een bereik dat
 * niemand iets zegt. Weken = dagen naar boven afgerond op een hele week.
 */
function termijnBron(soort: WorkType): { dikte: number | null; weken: number }[] {
  if (alleenCalculatorPakketten()) {
    return getCalcPackages()
      .filter((p) => p.workType === soort && p.heated)
      .map((p: Package) => ({
        dikte: soort === "chape" ? p.chapeCm ?? null : soort === "pleister" ? p.pleisterCm ?? null : null,
        weken: Math.ceil(pakketDagen(p) / 7),
      }));
  }
  return getFixedPackages()
    .filter((p) => p.workType === soort)
    .map((p) => ({ dikte: p.thicknessCm ?? null, weken: packageWeeks(p) }));
}

export interface DroogtermijnRij {
  /** Dikte in cm. */
  dikte: number;
  /** Kortste en langste huurtermijn over alle oppervlaktes, in weken. */
  min: number;
  max: number;
}

/**
 * De huurtermijn per dikte voor een werksoort, oplopend naar dikte.
 *
 * Normaal is die termijn voor elke oppervlakte gelijk; loopt ze toch uiteen,
 * dan geeft de rij het bereik in plaats van één oppervlakte stil voor te trekken.
 */
export function droogtermijnen(soort: WorkType): DroogtermijnRij[] {
  const bron = termijnBron(soort);
  return packageThicknesses(soort).map((dikte) => {
    const weken = bron.filter((p) => p.dikte === dikte).map((p) => p.weken);
    return { dikte, min: Math.min(...weken), max: Math.max(...weken) };
  });
}

/** "2 weken", of "2 tot 3 weken" als de termijn per oppervlakte verschilt. */
export function termijnLabel(rij: Pick<DroogtermijnRij, "min" | "max">): string {
  const eenheid = (n: number) => (n === 1 ? "week" : "weken");
  return rij.min === rij.max
    ? `${rij.min} ${eenheid(rij.min)}`
    : `${rij.min} tot ${rij.max} ${eenheid(rij.max)}`;
}

/** De huurtermijn van één waterschade- of combipakket, dat geen dikte kent. */
export function termijnZonderDikte(soort: WorkType): DroogtermijnRij | null {
  const weken = termijnBron(soort).map((p) => p.weken);
  if (weken.length === 0) return null;
  return { dikte: 0, min: Math.min(...weken), max: Math.max(...weken) };
}

/**
 * De gangbare vuistregel voor natuurlijk drogen van zandcementchape: ongeveer
 * een week per centimeter voor de eerste vier centimeter, daarna twee weken per
 * extra centimeter — bij een goed verluchte ruimte rond 20 °C.
 *
 * Dit is een richtwaarde uit de bouwpraktijk, geen belofte en geen meting: ze
 * staat op de pagina om het verschil met actief drogen te tonen, met de
 * uitdrukkelijke vermelding dat alleen een restvochtmeting beslist.
 */
export function natuurlijkeChapeWeken(dikteCm: number): number {
  if (dikteCm <= 4) return dikteCm;
  return 4 + (dikteCm - 4) * 2;
}

/**
 * Dezelfde soort vuistregel voor binnenpleisterwerk: ongeveer één week per
 * centimeter laagdikte, en in een gesloten, onverwarmde ruwbouw al snel het
 * dubbele. Een gipspleister van 1 cm die in een verluchte, verwarmde woning in
 * een week droog is, staat in een dichtgemaakte werf in december na een maand
 * nog steeds vochtig.
 *
 * Net als bij chape is dit een richtwaarde uit de bouwpraktijk en geen
 * belofte: ze staat op de pagina om het verschil met actief drogen te tonen,
 * en alleen een meting beslist of de schilder mag beginnen. Het bereik is
 * daarom bewust een bereik, en geen enkel getal.
 */
export function natuurlijkePleisterWeken(dikteCm: number): { min: number; max: number } {
  return { min: dikteCm, max: dikteCm * 2 };
}

/**
 * Dezelfde vuistregel, maar als bereik: de bovengrens is de winterwerf.
 *
 * `natuurlijkeChapeWeken` geldt bij een goed verluchte ruimte rond 20 °C, en
 * dat is precies de omstandigheid die er tussen november en maart niet is. Eén
 * getal ("± 6 weken") leest dan als een belofte die in december niet gehaald
 * wordt; de helft erbij is de marge die aannemers op een koude, dichtgemaakte
 * werf in de praktijk aanhouden.
 *
 * Gevraagd op 13-11-2026: "maak het iets langer want het duurt ook langer in de
 * winter". Het blijft een richtwaarde — alleen een restvochtmeting beslist.
 */
export function natuurlijkeChapeBereik(dikteCm: number): { min: number; max: number } {
  const min = natuurlijkeChapeWeken(dikteCm);
  return { min, max: Math.round(min * 1.5) };
}

/** "6 tot 9 weken", of "4 weken" als beide grenzen samenvallen. */
export function bereikLabel(bereik: { min: number; max: number }): string {
  const eenheid = (n: number) => (n === 1 ? "week" : "weken");
  return bereik.min === bereik.max
    ? `${bereik.min} ${eenheid(bereik.min)}`
    : `${bereik.min} tot ${bereik.max} ${eenheid(bereik.max)}`;
}
