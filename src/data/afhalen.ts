/**
 * De catalogus van de afhaalpagina.
 *
 * Die pagina had een eigen prijslijst uit de designhandoff: "Small Bouwdroger
 * € 5/dag" naast dezelfde machine op /verhuur/toestel/ttk170 voor € 18/dag. Twee
 * prijzen voor één toestel, en enkel de tweede komt uit het portaal. Wie via de
 * afhaalpagina boekte, kreeg dus een bevestiging met een bedrag dat nergens
 * klopte — en een order die het depot niet kon herkennen, want die verzonnen
 * sleutels (`corov`, `haspel`, …) bestaan niet in `bouwdroger_equipment`.
 *
 * Daarom staat hier geen prijs meer. Alles komt uit `TARIEVEN.products`, precies
 * dezelfde bron als de toestelpagina's, en `key` is tegelijk de `product_key`
 * waarmee het portaal materieel toewijst.
 */
import { TARIEVEN } from "./tarieven.js";

/** Waar het toestel op de order als aantal meetelt. */
export type PickupKind = "droger" | "ventilator" | "verwarming";

export interface PickupProduct {
  /**
   * Sleutel uit de gepubliceerde tarieven — wat in de URL staat, en tegelijk de
   * `product_key` in `bouwdroger_equipment`. Daarmee wijst het portaal precies
   * het toestel toe dat de klant gekozen heeft.
   */
  key: string;
  group: string;
  name: string;
  short: string;
  sub: string;
  image: string;
  specs: string[];
  /** Afhaalprijs per dag, excl. btw. Komt uit het portaal. */
  day: number;
  /** Korte toepassing uit het portaal ("Kleine ruimtes"), als pil op de foto. */
  badge?: string;
  /**
   * Draagt het toestel het eco-keurmerk. Staat hier en niet in de tarieven: het
   * portaal publiceert het niet, terwijl de kaarten op de homepage
   * (`V3Products`) het wel tonen. Zonder deze vlag droeg hetzelfde toestel een
   * groene ECO-chip op de homepage en geen op /verhuur/machines.
   */
  eco?: boolean;
  kind: PickupKind;
  /**
   * Het hoogste aantal dat iemand van dit toestel kan reserveren: onze vloot,
   * afgetopt op {@link MAX_PER_PRODUCT}. Van de adsorptiedroger hebben we er
   * één — zonder dit plafond kon een bezoeker er acht bestellen.
   */
  max: number;
}

/** Wat niet uit de tarieven komt: indeling, specs en de koppeling met het depot. */
const META: Record<string, Omit<PickupProduct, "key" | "name" | "short" | "sub" | "image" | "day" | "max" | "badge">> = {
  ttk170: {
    group: "Bouwdrogers",
    specs: ["50 liter per dag", "tot 250 m³", "0,75 kW", "reservoir"],
    eco: true,
    kind: "droger",
  },
  ttk350: {
    group: "Bouwdrogers",
    specs: ["70 liter per dag", "tot 400 m³", "1,1 kW", "pompklaar"],
    eco: true,
    kind: "droger",
  },
  ttk650: {
    /*
      110 en niet 90. De toestelpagina van de Ultimate geeft 110 l/24 u op als
      kerncijfer en in haar fiche; hier stond 90, en op de kaart van de
      homepage opnieuw 110. Twee geïndexeerde pagina's die elkaar tegenspreken
      over hetzelfde toestel -- de toestelpagina is de bron.
    */
    group: "Bouwdrogers",
    specs: ["110 liter per dag", "tot 600 m³", "1,4 kW", "pompklaar"],
    eco: true,
    kind: "droger",
  },
  ttv4500: {
    group: "Ventilatoren",
    specs: ["4 500 m³/u", "3 standen", "0,2 kW"],
    kind: "ventilator",
  },
  teddh30: {
    group: "Elektrische kachels",
    specs: ["30 kW", "thermostaat", "400 V"],
    kind: "verwarming",
  },
  /*
    De radiaalventilator en de kachel van 20 kW vullen geen pakketrol in: op die
    rol toewijzen zou even goed de axiaalventilator of de kachel van 30 kW mogen
    sturen. Wie hier expliciet een radiaal of de kleine kachel reserveert, moet
    net dat toestel krijgen — vandaar dat een afhaalregel op `product_key` gaat
    en niet op `device_key`. Zie `pickupDeviceLines`.
  */
  radiaal2250: {
    group: "Ventilatoren",
    specs: ["2 250 m³/u", "3 standen", "IP55"],
    kind: "ventilator",
  },
  teddh20: {
    group: "Elektrische kachels",
    specs: ["20 kW", "thermostaat", "400 V"],
    kind: "verwarming",
  },
  revolution: {
    group: "Bouwdrogers",
    specs: ["adsorptie", "via slangen", "koude ruimtes"],
    kind: "droger",
  },
};

/**
 * De volgorde waarin de afhaalpagina de toestellen toont — enkel wat het
 * portaal publiceert. Zet iemand daar een toestel op "niet te huur", dan
 * verdwijnt het hier mee in plaats van als lege kaart te blijven staan.
 */
export const PICKUP_ORDER = [
  "ttk170",
  "ttk350",
  "ttk650",
  "revolution",
  "ttv4500",
  "radiaal2250",
  "teddh30",
  "teddh20",
].filter((key) => TARIEVEN.products[key as keyof typeof TARIEVEN.products]);

/**
 * Het algemene plafond per toestelsoort op één afhaalreservatie. Wie er meer
 * nodig heeft, belt ons — dan kijken we of het logistiek haalbaar is.
 * Staan er minder in de vloot, dan wint dat aantal (zie `PickupProduct.max`).
 */
export const MAX_PER_PRODUCT = 8;

export const PICKUP_PRODUCTS: PickupProduct[] = PICKUP_ORDER.map((key) => {
  const t = TARIEVEN.products[key as keyof typeof TARIEVEN.products];
  /*
    `stock` kwam er pas bij in augustus 2026. Draait de build op een oudere
    momentopname, dan ontbreekt het veld en geldt gewoon het algemene plafond —
    dat is precies hoe de pagina zich daarvoor gedroeg.
  */
  const stock = "stock" in t ? Number((t as { stock: number }).stock) : MAX_PER_PRODUCT;
  return {
    key,
    ...META[key],
    name: t.name,
    short: t.short,
    sub: t.sum,
    image: t.img[0],
    day: Number(t.day),
    badge: "badge" in t && t.badge ? String(t.badge) : undefined,
    max: Math.max(0, Math.min(MAX_PER_PRODUCT, stock)),
  };
});

export const PICKUP_BY_KEY: Record<string, PickupProduct> = Object.fromEntries(
  PICKUP_PRODUCTS.map((p) => [p.key, p])
);

export const PICKUP_GROUPS = [...new Set(PICKUP_PRODUCTS.map((p) => p.group))];

/**
 * Huurperiodes. Gelijk aan die van de toestelpagina, zodat een keuze daar
 * ("1 maand") hier niet stilzwijgend iets anders wordt.
 *
 * Drie dagen stond hier als kortste keuze, maar zo kort verhuren wij niet: een
 * toestel dat heen en weer rijdt kost ons een volle dag logistiek, en in drie
 * dagen droogt er bij nieuwbouw niets dat het halen waard is. Een week is de
 * ondergrens.
 *
 * Daarboven loopt de lijst in hele weken door tot acht, en niet meer in
 * "1 maand / 2 maanden". Drogen wordt in weken gepland -- de chape mag er zes
 * op, de pleister drie -- en met maanden erbij ontbrak juist de stap die de
 * klant nodig had: wie na drie weken nog één week tekortkwam, moest een volle
 * maand nemen. Alles in dezelfde eenheid maakt de prijs bovendien
 * vergelijkbaar van regel tot regel.
 */
export const PICKUP_PERIODS: [number, string][] = [
  [7, "1 week"],
  [14, "2 weken"],
  [21, "3 weken"],
  [28, "4 weken"],
  [35, "5 weken"],
  [42, "6 weken"],
  [49, "7 weken"],
  [56, "8 weken"],
];

export const PICKUP_DAYS = PICKUP_PERIODS.map(([days]) => days);

/**
 * De langhuurstaffel: vanaf hoeveel dagen welke korting, als fractie van de
 * huurprijs excl. btw.
 *
 * Een lange huur kost ons per dag minder -- één keer klaarzetten, één keer
 * innemen, geen rek dat tussendoor leegstaat -- en dat voordeel loopt op
 * naarmate de periode langer wordt. Daarom een staffel en geen enkel
 * percentage: met één vast getal vanaf vier weken is de stap van vier naar
 * acht weken voor de klant puur dubbel betalen, terwijl ze ons bijna niets
 * extra kost. Nu wordt elke week erbij een beetje goedkoper.
 *
 * Op dagen en niet op een label, zodat een periode die er later bij komt
 * vanzelf in de juiste trede valt. Oplopend sorteren is hier geen smaak maar
 * een voorwaarde: `langhuurKorting` neemt de laatste trede die gehaald wordt.
 * En de percentages mogen nooit dalen -- dan zou een week langer huren
 * goedkoper uitvallen dan een week korter.
 */
export const LANGHUUR_STAFFEL: [dagen: number, fractie: number][] = [
  [28, 0.1],
  [35, 0.12],
  [42, 0.12],
  [49, 0.14],
  [56, 0.15],
];

/**
 * Weekprijzen voor afhalen, excl. btw, per toestel en per stuk: 1, 2, 3 en 4
 * weken. Wie langer huurt, betaalt per extra week een kwart van de prijs
 * voor vier weken (zie `weekprijs` in `lib/afhalen.ts`).
 *
 * Een weekprijs vervangt dagprijs × dagen én de langhuurstaffel. Tot
 * 22-12-2026 zat er een daling per week in de bedragen (Boost 12 → 11 → 10 → 9
 * euro per dag), zodat week 1 een derde duurder was dan week 4. Daarmee toonde
 * de catalogus € 12 per dag voor een Boost terwijl dezelfde machine bij
 * bouwdrogerservice.be voor € 9 per dag staat -- ons eigen tarief, op onze
 * eigen prijslijst, maar pas vanaf vier weken. Wie vergeleek, vergeleek ons
 * weektarief met hun dagtarief en zag ons een derde duurder.
 *
 * Daarom nu één dagprijs voor elke huurduur: elke rij is dagprijs × 7 per week
 * (Boost 9, Performance 12, Ultimate 16, Revolution 25, Highflow 4,
 * Turboflow 5). De tabel blijft bestaan omdat ze de langhuurkorting uitschakelt
 * -- die mag er niet nog eens bovenop, anders zakken we onder onze eigen
 * prijslijst -- en omdat een staffel later weer in deze bedragen past.
 *
 * Een toestel dat hier niet staat (een nieuw toestel uit het portaal)
 * rekent zoals voorheen met zijn dagprijs en de staffel hierboven.
 *
 * Staat bewust hier en niet in het portaal, omdat het portaal per toestel nog
 * alleen een dagprijs kent. Zodra het weekprijzen publiceert, hoort deze
 * tabel uit `tarieven.ts` te komen in plaats van hier.
 */
export const AFHAAL_WEEKPRIJZEN: Record<string, readonly [number, number, number, number]> = {
  ttk170: [63, 126, 189, 252],
  ttk350: [84, 168, 252, 336],
  ttk650: [112, 224, 336, 448],
  revolution: [175, 350, 525, 700],
  ttv4500: [28, 56, 84, 112],
  radiaal2250: [35, 70, 105, 140],
  /*
    De twee kachels stonden op de rij van de ventilator: 42 euro voor een week
    30 kW (15-12-2026 rechtgezet). Het commentaar erboven verraadde waarom --
    "in de prijslijst elektrische kachel 3,30 kW en 2,50 kW" -- maar deze
    toestellen zijn de TEddH 30 T en 20 T van 30 en 20 kW op 400 V, met een
    dagprijs van 12 en 9 euro in het portaal. Die van 3,30 kW en 2,50 kW staan
    bij bouwdrogerservice.be op 4 en 3 euro per dag; dat zijn andere, veel
    kleinere toestellen en dus niet de prijs voor deze twee.
  */
  teddh30: [84, 168, 252, 336],
  teddh20: [63, 126, 189, 252],
};

/** De eerste trede: vanaf hier staat er überhaupt korting op. */
export const LONG_STAY_DAYS = LANGHUUR_STAFFEL[0][0];

/** De hoogste korting in de staffel — voor "oplopend tot 15%" in de teksten. */
export const LONG_STAY_MAX = LANGHUUR_STAFFEL[LANGHUUR_STAFFEL.length - 1][1];

export const PICKUP_SLOTS = [
  "07:30 – 08:00",
  "08:00 – 10:00",
  "10:00 – 12:00",
  "13:00 – 15:00",
  "15:00 – 17:00",
];
