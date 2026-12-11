/**
 * Verhuurplatform — data uit de Claude Design handoff
 * (design_handoff_vernast_verhuur). De prijzen zijn afgeleid van één
 * klantvoorbeeld (€ 616 voor "Gebouw kleiner dan 180 m2 incl. verwarming,
 * 2 weken"); zodra de echte tarieflijst er is, hoeft enkel dit bestand mee.
 */

import { TARIEVEN } from "./tarieven.js";
import { altVoorBeeld } from "../lib/altTekst.js";
import { TOESTEL_SLUG_VERTAALD } from "../i18n/paden.js";

export type DeviceKey = "small" | "medium" | "axiaal" | "kachel";

export interface Device {
  name: string;
  sub: string;
  img: string;
  /** huurprijs per toestel per 2 weken, in euro */
  w2: number;
  /** vochtafvoer in liter per 24 u */
  cap: number;
  /** luchtverzet in m³/u */
  air: number;
}

/**
 * De verkoopcatalogus komt uit het portaal (tab Pakketten). Vroeger stond ze
 * hier als letterlijke lijst; prijzen aanpassen vroeg toen een codewijziging.
 */
export const CAT: Record<DeviceKey, Device> = Object.fromEntries(
  Object.entries(TARIEVEN.devices).map(([key, d]) => [
    key,
    { name: d.name, sub: d.sub, img: d.img, w2: Number(d.w2), cap: Number(d.cap), air: Number(d.air) },
  ])
) as Record<DeviceKey, Device>;

/** `droger` telt small + medium op, `totaal` alle toestellen. */
export interface ImageRule {
  device: DeviceKey | "droger" | "totaal";
  min: number;
  image: string;
}

export const WET_IMG = "/verhuur/pkg-9.jpg";

/** Langer huren is goedkoper per week. */
export const WEEKS: Record<number, number> = {
  1: Number(TARIEVEN.pricing.weeks_multiplier_1),
  2: Number(TARIEVEN.pricing.weeks_multiplier_2),
  3: Number(TARIEVEN.pricing.weeks_multiplier_3),
  4: Number(TARIEVEN.pricing.weeks_multiplier_4),
};

/*
  Boost en Performance, niet Small en Medium.

  De pakketpagina zette "Boost, 50 l / 24 u" (de naam die het portaal
  publiceert) als kop boven een alinea die over "de Small Bouwdroger" ging, en
  de fichetabs eronder heetten opnieuw Small en Medium. Dat is hetzelfde tweede
  namenstelsel dat op 13-11-2026 uit het menu, de footer en de toestelpagina's
  verdween — zie `TOESTEL_LABEL` in `navigation.ts`. De rolsleutels
  (`small`, `medium`) blijven: die staan in de pakketconfiguratie en in het
  portaal. `DEVICE_LABEL` in `lib/verhuur.ts` blijft ook Small en Medium
  zeggen; dat zijn de depotnamen op de werklijst en in de mails, geen
  websitetekst.
*/
export const ROLE: Record<DeviceKey, { tag: string; txt: string }> = {
  small: {
    tag: "Capaciteit",
    txt: "De Boost bouwdroger onttrekt tot 50 liter vocht per 24 uur. Compact, verrijdbaar en stil genoeg om te blijven staan terwijl er gewerkt wordt. Dit is de basiscapaciteit van uw pakket: zonder voldoende liters per dag sleept de droging aan.",
  },
  medium: {
    tag: "Extra capaciteit",
    /*
      70 liter, niet 80. De pakketpagina schreef 80 terwijl
      /verhuur/toestel/ttk350 — hetzelfde toestel, zelfde foto, zelfde prijs —
      70 L/dag opgaf. Beide pagina's staan in de index; wie ze naast elkaar
      leest, weet niet wat hij huurt. De toestelpagina houdt de typespecificatie
      en is dus de bron.
    */
    txt: "De Performance bouwdroger haalt tot 70 liter per 24 uur uit de lucht. Wij zetten dit toestel bij zodra het volume of de vochtbelasting oploopt, bijvoorbeeld bij dikkere chape of een volledige woning in één keer.",
  },
  axiaal: {
    tag: "Circulatie",
    /*
      4 500 is het cijfer dat de Highflow op zijn eigen toestelpagina draagt en
      dat ook in de modelnaam zit. De 5 300 hieronder in de specs is iets
      anders — dat is het maximum vrij uitblazend — maar los in lopende tekst
      leest het als een tweede, tegenstrijdig getal voor dezelfde ventilator.
    */
    txt: "Elke axiaalventilator verplaatst 4 500 m³ lucht per uur. Tegen een natte muur of chape vormt zich een dun laagje verzadigde lucht, daar stopt de droging. De ventilatoren doorbreken dat laagje zodat er telkens droge lucht in contact komt met het natte oppervlak.",
  },
  kachel: {
    tag: "Temperatuur",
    txt: "De elektrische kachel van 3,30 kW brengt de ruimte op werkingstemperatuur. Onder 15 °C neemt lucht nauwelijks vocht op en geeft de bouwmassa haar water traag af, met warmte erbij werkt de ontvochtiger weer op volle capaciteit.",
  },
};

/* ============================================================
   Technische fiches (tabs op de pakketpagina)
   ============================================================ */

export interface SpecSheet {
  k: string;
  tab: string;
  h: string;
  /** paragrafen, met <b> voor nadruk zoals in het design */
  p: string[];
  h4: string;
  /** [groepsnaam, [[label, waarde], ...]] */
  g: [string, [string, string][]][];
}

export const SPECS: SpecSheet[] = [
  {
    k: "small",
    tab: "Boost bouwdroger",
    h: "Compact, stil en altijd inzetbaar",
    p: [
      "Met een ontvochtigingscapaciteit tot <b>50 liter per 24 uur</b> haalt deze bouwdroger het vocht uit ruimtes tot ongeveer 250 m³. Verrijdbaar, compact en stil genoeg om te blijven staan terwijl er gewerkt wordt.",
      "Het toestel werkt <b>volledig automatisch</b>: de ingebouwde hygrostaat schakelt terug zodra de streefvochtigheid bereikt is. Wij sluiten standaard een condensslang aan zodat u geen water moet aftappen.",
    ],
    h4: "Automatisch, zuinig en onderhoudsvrij",
    g: [
      [
        "Ontvochtiging",
        [
          ["Capaciteit max. [l/24 u]", "50"],
          ["Werkbereik [°C]", "5 – 32"],
          ["Werkbereik [% RV]", "30 – 90"],
        ],
      ],
      ["Luchthoeveelheid", [["Niveau max. [m³/h]", "300"]]],
      [
        "Elektrische waarden",
        [
          ["Netaansluiting", "230 V / 50 Hz"],
          ["Opgenomen vermogen [kW]", "0,75"],
          ["Aansluitstekker", "CEE 7/7"],
        ],
      ],
      [
        "Afmetingen",
        [
          ["b × d × h [cm]", "43 × 43 × 65"],
          ["Gewicht [kg]", "32"],
          ["Waterreservoir", "met continu-afvoer"],
        ],
      ],
    ],
  },
  {
    k: "medium",
    tab: "Performance bouwdroger",
    h: "Krachtig bij hogere vochtbelasting",
    p: [
      "Deze bouwdroger onttrekt tot <b>70 liter per 24 uur</b> en dekt volumes tot ongeveer 400 m³. Wij zetten het toestel bij zodra de vochtbelasting oploopt, dikkere chape, een volledige woning of een kortere deadline.",
      "Ondanks het hogere vermogen blijft het geluidsniveau laag genoeg voor bewoonde ruimtes, en de <b>automatische werking</b> betekent dat u het toestel gewoon kunt laten staan.",
    ],
    h4: "Meer capaciteit, dezelfde eenvoud",
    g: [
      [
        "Ontvochtiging",
        [
          ["Capaciteit max. [l/24 u]", "70"],
          ["Werkbereik [°C]", "5 – 32"],
          ["Werkbereik [% RV]", "30 – 90"],
        ],
      ],
      ["Luchthoeveelheid", [["Niveau max. [m³/h]", "550"]]],
      [
        "Elektrische waarden",
        [
          ["Netaansluiting", "230 V / 50 Hz"],
          ["Opgenomen vermogen [kW]", "1,1"],
          ["Aansluitstekker", "CEE 7/7"],
        ],
      ],
      [
        "Afmetingen",
        [
          ["b × d × h [cm]", "50 × 50 × 87"],
          ["Gewicht [kg]", "50"],
          ["Waterreservoir", "met continu-afvoer"],
        ],
      ],
    ],
  },
  {
    k: "axiaal",
    tab: "Axiaal Ventilatoren",
    h: "Robuuste ventilatiekracht",
    p: [
      "Met een luchtverplaatsing tot <b>4.500 m³/u</b> is deze axiaalventilator ideaal om droogprocessen te versnellen of frisse lucht te circuleren. Compact van formaat, maar stevig gebouwd, u zet hem moeiteloos neer waar ventilatie het verschil maakt.",
      "Deze ventilator draait op een gewone <b>230V-aansluiting</b>, is <b>spatwaterdicht (IP55)</b> en verbruikt slechts <b>0,25 kW</b>. Met <b>3 standen</b> en een luchtsnelheid tot <b>39,6 km/u</b> is hij klaar voor elke situatie, binnen én buiten.",
    ],
    h4: "Stil, zuinig en inzetbaar",
    g: [
      ["Luchthoeveelheid", [["Niveau max., vrij uitblazend [m³/h]", "5.300"]]],
      ["Luchtdruk", [["Niveau max. [Pa]", "80"]]],
      ["Ventilator", [["Ventilatorsnelheden", "3"]]],
      [
        "Luchtuitstroomsnelheid",
        [
          ["m/s", "11"],
          ["km/h", "39,6"],
        ],
      ],
      [
        "Elektrische waarden",
        [
          ["Netaansluiting", "230 V / 50 Hz"],
          ["Nominale stroomopname [A]", "1,1"],
          ["Opgenomen vermogen [kW]", "0,25"],
          ["aanbevolen afzekering [A]", "10"],
        ],
      ],
      ["Elektrische aansluiting", [["Aansluitstekker", "CEE 7/7"]]],
    ],
  },
  {
    k: "radiaal",
    tab: "Radiaal Ventilatoren",
    h: "Gericht drogen van chape en vloeren",
    p: [
      "De radiaalventilator blaast een <b>smalle, krachtige straal</b> net boven de vloer. Daarmee komt u onder chape, achter plinten en in hoeken waar een axiaalventilator niet bijraakt, precies waar het vocht het langst blijft zitten.",
      "Met <b>2.250 m³/u</b>, drie standen en een <b>extra stopcontact</b> voor doorvoer is dit het toestel dat wij standaard bijzetten bij chape en na waterschade.",
    ],
    h4: "Perfect voor gesloten ruimtes en chape",
    g: [
      ["Luchthoeveelheid", [["Niveau max. [m³/h]", "2.250"]]],
      [
        "Ventilator",
        [
          ["Ventilatorstanden", "3"],
          ["Extra stopcontact", "ja, doorvoer"],
        ],
      ],
      [
        "Elektrische waarden",
        [
          ["Netaansluiting", "230 V / 50 Hz"],
          ["Opgenomen vermogen [kW]", "0,50"],
          ["Beschermingsgraad", "IP55"],
        ],
      ],
      [
        "Afmetingen",
        [
          ["b × d × h [cm]", "48 × 39 × 45"],
          ["Gewicht [kg]", "15"],
          ["Stapelbaar", "ja"],
        ],
      ],
    ],
  },
  {
    k: "kachel",
    tab: "Elektrische kachel 3,30 kW",
    h: "Ideaal voor tijdelijke verwarming",
    p: [
      "Droging is temperatuurafhankelijk: onder <b>15 °C</b> neemt lucht nauwelijks vocht op en geeft de bouwmassa haar water traag af. Deze kachel brengt de ruimte op werkingstemperatuur zodat de bouwdrogers weer op volle capaciteit werken.",
      "De <b>ingebouwde thermostaat</b> houdt de gewenste temperatuur automatisch aan, de ventilator verspreidt de warmte gelijkmatig en de <b>overhittingsbeveiliging</b> maakt onbewaakt gebruik mogelijk.",
    ],
    h4: "Ingebouwde thermostaat en directe warmte",
    g: [
      [
        "Verwarming",
        [
          ["Verwarmingsvermogen [kW]", "3,30"],
          ["Standen", "2 + ventilatie"],
          ["Thermostaat", "ingebouwd, instelbaar"],
        ],
      ],
      ["Luchthoeveelheid", [["Niveau max. [m³/h]", "300"]]],
      [
        "Elektrische waarden",
        [
          ["Netaansluiting", "230 V / 50 Hz"],
          ["Nominale stroomopname [A]", "14,3"],
          ["aanbevolen afzekering [A]", "16"],
        ],
      ],
      [
        "Veiligheid",
        [
          ["Beveiliging", "overhittingsbeveiliging"],
          ["Behuizing", "staal, gepoedercoat"],
          ["Gewicht [kg]", "10"],
        ],
      ],
    ],
  },
];

/* ============================================================
   Boekingsflow
   ============================================================ */

export interface CoverTier {
  k: string;
  name: string;
  price: number;
  badge: string;
  sub: string;
  inc: string[];
  off: string[];
}

export const COVER: CoverTier[] = TARIEVEN.cover.map((c) => ({
  k: c.k,
  name: c.name,
  price: Number(c.price),
  badge: c.badge,
  sub: c.sub,
  inc: [...c.inc],
  off: [...c.off],
}));

export const PUMP = {
  price: Number(TARIEVEN.pricing.pump_price_per_day),
  name: "Condenspomp per bouwdroger",
  sub: "Geen reservoir of kuip legen: de pomp voert het condenswater rechtstreeks en automatisch af, ook naar een hoger gelegen afvoer. Het is zuiver condenswater en mag gewoon in de afvoer.",
};

/**
 * De huurperiode ligt vast op twee weken: die zit in de pakketprijs en bepaalt
 * ook de automatisch ingeplande ophaaldatum.
 */
export const FIXED_WEEKS = Number(TARIEVEN.pricing.fixed_weeks);

/** Eenmalig draagwerk wanneer de toestellen via een ladder naar boven moeten. */
export const LADDER_FEE = Number(TARIEVEN.pricing.ladder_fee);

/** Ladder meebrengen en toestellen dragen wanneer de klant geen toegang voorziet. */
export const ACCESS_PROVISION_FEE = 115;

/** Hoogste verdieping die het formulier laat kiezen. */
export const MAX_FLOORS = Number(TARIEVEN.pricing.max_floors);

export interface Extra {
  k: string;
  name: string;
  sub: string;
  price: number;
  unit: string;
  perWeek?: boolean;
}

export const EXTRAS: Extra[] = TARIEVEN.extras.map((x) => ({
  k: x.k,
  name: x.name,
  sub: x.sub,
  price: Number(x.price),
  unit: x.unit,
  perWeek: x.perWeek,
}));

/**
 * Pakketten worden altijd geleverd en geplaatst — zelf afhalen kan enkel bij
 * losse toestellen, en loopt via /afhalen.
 */
export const DELIVERY = [
  {
    k: "lever",
    name: "Laten leveren & installeren",
    sub: "Wij brengen alles op de dag die u kiest, plaatsen het en stellen de streefwaarde in. Ophaling na de huurperiode inbegrepen; buiten 50 km geldt een transportvergoeding.",
    price: 0,
    tag: "Inbegrepen",
  },
];

/* ============================================================
   Productpagina's (per toestel)
   ============================================================ */

export interface Product {
  name: string;
  short: string;
  type: string;
  badge: string;
  /** dagprijs in euro */
  day: number;
  img: string[];
  /**
   * Eén omschrijving per foto in `img`, in dezelfde volgorde. De foto's zelf
   * komen uit het portaal; de omschrijving is redactioneel en staat hier.
   * Lees ze via `productImageAlt`, die ook een nieuw portaalbeeld opvangt.
   */
  imgAlt: string[];
  /**
   * Infobeelden uit de ontwerpmap (`Post voor pakketen`): een specificatieplaat
   * en een afmetingenplaat per toestel, als `[bestand, alt]`.
   *
   * Ze staan los van `img` en niet erachter geplakt: `img` komt uit het portaal
   * en `imgAlt` loopt daarmee op index gelijk. Publiceert iemand daar een foto
   * bij, dan zou alles erachter van alt-tekst verschuiven. De galerij toont ze
   * ná de portaalfoto's, met hun eigen omschrijving.
   */
  posts: [src: string, alt: string][];
  sum: string;
  /** [label, waarde, eenheid] */
  key: [string, string, string][];
  aboutTitle: string;
  /** paragrafen, met <strong> voor nadruk zoals in het design */
  about: string[];
  bullets: [string, string][];
  specs: [string, string][];
  faq: [string, string][];
}

/**
 * Infobeelden die op élke toestelpagina horen. Nu één plaat: de belofte over
 * prijs en planning, die niet over een toestel gaat maar over de manier waarop
 * wij verhuren.
 */
const GEDEELDE_POSTS: [string, string][] = [
  [
    "/vernast/post/transparantie.webp",
    "Transparantie in prijs en planning: automatische berekening, geen onzekerheid over de duur, volledig gedroogd voor de volgende bouwfase",
  ],
];

/**
 * De toestelpagina's. Naam, dagprijs, badge, samenvatting en foto's komen uit
 * het portaal (tab Pakketten → Tarieven bewerken); de lange teksten, specs en
 * FAQ blijven hier staan — die zijn redactioneel en horen niet in een prijsveld.
 */
const PRODUCT_COPY: Record<
  string,
  Omit<Product, "name" | "short" | "type" | "badge" | "day" | "img" | "sum" | "posts"> & {
    posts?: [string, string][];
    extraPhotos?: [src: string, alt: string][];
    photoReplacements?: Record<string, string>;
    photoOrder?: string[];
  }
> = {
  ttk170: {
    photoOrder: [
      "/vernast/eco-boost.webp",
      "/vernast/boost-vooraanzicht-werfruimte.webp",
      "/vernast/boost-achteraanzicht-werfruimte.webp",
      "/vernast/boost-zijaanzicht-vernast-werfruimte.webp",
      "/vernast/boost-werf-nat-pleister-leefruimte.webp",
      "/vernast/boost-werf-nat-pleister-kamer.webp",
      "/vernast/boost-werf-keuken-aansluitingen-v3.webp",
      "/vernast/lineup-dryers-werfruimte.webp",
    ],
    extraPhotos: [
      ["/vernast/boost-werf-keuken-aansluitingen-v3.webp", "Boost bouwdroger naast een keukeneiland in opbouw in een lichte nieuwbouwwoning, met gedeeltelijk geplaatste keukenkasten"],
      ["/vernast/boost-zijaanzicht-vernast-werfruimte.webp", "Boost bouwdroger in driekwartaanzicht met Vernast-opdruk in een lichte werfruimte"],
      ["/vernast/boost-vooraanzicht-werfruimte.webp", "Boost TTK 170 S bouwdroger recht van voren in een lichte werfruimte, zonder uitstekende kabel"],
      ["/vernast/boost-achteraanzicht-werfruimte.webp", "Achteraanzicht van de Boost TTK 170 S bouwdroger met ventilatieroosters in een lichte werfruimte, zonder uitstekende kabel"],
      ["/vernast/boost-werf-nat-pleister-leefruimte.webp", "Boost bouwdroger in een nieuwbouwleefruimte met geplaatste ramen en zichtbaar nat pleisterwerk"],
      ["/vernast/boost-werf-nat-pleister-kamer.webp", "Boost bouwdroger in een pas gepleisterde kamer met gesloten ramen en vochtige pleisterplekken"],
    ],
    photoReplacements: {
      "/vernast/lineup-dryers.webp": "/vernast/lineup-dryers-werfruimte.webp",
    },
    imgAlt: [
      "Vernast Boost, condensontvochtiger Boost van 50 liter per dag voor ruimtes tot 250 m³",
      "De drie Vernast eco-bouwdrogers naast elkaar, de Boost is het kleinste model",
    ],
    posts: [
      ["/vernast/post/boost-info-poster.webp", "Vernast infoposter van de Small bouwdroger: automatische werking, geluidsniveau en waterreservoir"],
      ["/vernast/post/boost-afmetingen.webp", "Afmetingen van de Vernast Boost: 54 × 49 × 96,3 cm"],
    ],
    key: [
      ["Vochtafvoer", "50", "L/dag"],
      ["Bereik", "250", "m³"],
      ["Verbruik", "0,75", "kW"],
    ],
    aboutTitle: "Wanneer kiest u de Boost?",
    about: [
      "Dit is ons instaptoestel, maar met 50 liter vochtafvoer per dag is het bepaald geen lichtgewicht. Voor ruimtes tot ongeveer <strong>250 m³</strong> (bijvoorbeeld een appartement of een verdieping van een woning) haalt dit toestel het bouwvocht er efficiënt uit.",
      "De Boost is verrijdbaar en compact genoeg om via een normale deur of trap binnen te krijgen. Hij draait stil genoeg om in een bewoonde ruimte te blijven staan, wat hem geschikt maakt voor renovaties waar u ondertussen woont.",
      "Werkt u in een grotere ruimte of gaat het om waterschade waarbij snelheid telt? Kijk dan naar de <strong>Performance</strong> of <strong>Ultimate</strong>.",
    ],
    bullets: [
      ["Tot 250 m³", "Eén kamer, appartement of verdieping: het volume dat dit toestel comfortabel aankan."],
      ["Stil genoeg voor bewoonde ruimtes", "U kunt blijven wonen of werken terwijl het toestel draait."],
      ["Verrijdbaar en compact", "Past door normale deuren en is met één persoon te verplaatsen."],
      ["Continu-afvoer mogelijk", "Wij sluiten standaard een condensslang aan zodat u niets moet legen."],
    ],
    specs: [
      ["Type", "Condensontvochtiger"],
      ["Vochtafvoer (30 °C / 80 % RV)", "50 L/dag"],
      ["Aanbevolen volume", "tot 250 m³"],
      ["Luchtdebiet", "300 m³/u"],
      ["Opgenomen vermogen", "0,75 kW"],
      ["Voedingsspanning", "230 V / 50 Hz"],
      ["Werkingsbereik temperatuur", "5 – 32 °C"],
      ["Reservoir", "met continu-afvoeroptie"],
      ["Hygrostaat", "ingebouwd"],
      ["Afmetingen (b × d × h)", "ca. 43 × 43 × 65 cm"],
      ["Gewicht", "ca. 32 kg"],
      ["Mobiliteit", "wielen + duwbeugel"],
    ],
    faq: [
      [
        "Is dit toestel groot genoeg voor mijn woning?",
        "Voor één kamer, een appartement of een verdieping tot ongeveer 250 m³ volstaat de Boost. Voor een volledige nieuwbouwwoning raden we de Performance aan. Laat het gerust berekenen via de configurator, dan weet u het zeker.",
      ],
      [
        "Kan ik het toestel zelf verplaatsen?",
        "Ja. Het toestel weegt ongeveer 27 kg en staat op wielen met een duwbeugel. Eén persoon kan het rollen; voor trappen is twee personen aangeraden.",
      ],
      [
        "Hoeveel geluid maakt het?",
        "Beduidend minder dan een bouwventilator. U kunt in dezelfde woning blijven werken of wonen, al is het niet ideaal in een slaapkamer terwijl u slaapt.",
      ],
    ],
  },
  ttk350: {
    photoOrder: [
      "/vernast/eco-performance.webp",
      "/vernast/performance-vooraanzicht-werfruimte.webp",
      "/vernast/performance-achteraanzicht-werfruimte.webp",
      "/vernast/performance-zijaanzicht-vernast-werfruimte.webp",
      "/vernast/performance-werf-nat-pleister.webp",
      "/vernast/performance-werf-keuken-v2.webp",
      "/vernast/lineup-dryers-werfruimte.webp",
    ],
    photoReplacements: {
      "/vernast/lineup-dryers.webp": "/vernast/lineup-dryers-werfruimte.webp",
    },
    extraPhotos: [
      ["/vernast/performance-vooraanzicht-werfruimte.webp", "Performance TTK 350 S bouwdroger recht van voren in een lichte werfruimte zonder uitstekende kabel"],
      ["/vernast/performance-achteraanzicht-werfruimte.webp", "Achteraanzicht van de Performance TTK 350 S bouwdroger in een lichte werfruimte zonder uitstekende kabel"],
      ["/vernast/performance-zijaanzicht-vernast-werfruimte.webp", "Performance bouwdroger in driekwartaanzicht met Vernast-opdruk in een lichte werfruimte"],
      ["/vernast/performance-werf-nat-pleister.webp", "Performance bouwdroger in een nieuwbouwleefruimte met nat pleisterwerk en geplaatste ramen"],
      ["/vernast/performance-werf-keuken-v2.webp", "Performance bouwdroger in een keukenuitbouw met gedeeltelijk geplaatste eiken kasten en grote tuinramen"],
    ],
    imgAlt: [
      "Vernast Performance, condensontvochtiger Performance van 70 liter per dag voor ruimtes tot 400 m³",
      "De drie Vernast eco-bouwdrogers naast elkaar, de Performance is het middelste model",
    ],
    posts: [
      ["/vernast/post/performance-info-poster.webp", "Vernast infoposter van de Medium bouwdroger: automatische werking, geluidsniveau en waterreservoir"],
      ["/vernast/post/performance-afmetingen-v2.webp", "Afmetingen van de Vernast Performance: 53 × 50 × 96,5 cm, gewicht 39 kg volgens de aangeleverde poster"],
    ],
    key: [
      ["Vochtafvoer", "70", "L/dag"],
      ["Bereik", "400", "m³"],
      ["Verbruik", "1,1", "kW"],
    ],
    aboutTitle: "Wanneer kiest u de Performance?",
    about: [
      "Dit is het toestel dat we het vaakst leveren, en met reden: met <strong>70 liter vochtafvoer per dag</strong> en een bereik tot <strong>400 m³</strong> dekt het een volledige nieuwbouwwoning of een grote renovatie in één keer.",
      "Bij nieuwbouw zit het meeste vocht in de chape en het pleisterwerk. Die geven hun water traag af, natuurlijke droging duurt weken. De Performance verlaagt de luchtvochtigheid ver genoeg om dat proces flink in te korten: <strong>twee tot vier weken</strong>, afhankelijk van de dikte van chape of pleister, zodat uw vloerder en schilder sneller kunnen starten.",
      "Voor het beste resultaat combineert u dit toestel met een <strong>ventilator Highflow</strong>. Zonder luchtbeweging droogt vooral de lucht en niet de bouwmassa; met circulatie wint u dagen.",
    ],
    bullets: [
      ["Tot 400 m³", "Een volledige nieuwbouwwoning of grote renovatie in één toestel."],
      ["70 L per dag", "Voldoende capaciteit om verse chape en pleisterwerk snel op vocht te krijgen."],
      ["5 – 7 dagen droogtijd", "Typische doorlooptijd bij nieuwbouw met correcte plaatsing en circulatie."],
      ["Ingebouwde hygrostaat", "Het toestel schakelt zelf terug zodra de streefvochtigheid bereikt is."],
    ],
    specs: [
      ["Type", "Condensontvochtiger"],
      ["Vochtafvoer (30 °C / 80 % RV)", "70 L/dag"],
      ["Aanbevolen volume", "tot 400 m³"],
      ["Luchtdebiet", "550 m³/u"],
      ["Opgenomen vermogen", "1,1 kW"],
      ["Voedingsspanning", "230 V / 50 Hz"],
      ["Werkingsbereik temperatuur", "5 – 32 °C"],
      ["Reservoir", "met continu-afvoeroptie"],
      ["Hygrostaat", "ingebouwd"],
      ["Afmetingen (b × d × h)", "ca. 50 × 50 × 87 cm"],
      ["Gewicht", "ca. 50 kg"],
      ["Mobiliteit", "wielen + duwbeugel"],
    ],
    faq: [
      [
        "Waarom is dit het meest gehuurde toestel?",
        "Omdat het volume van een gemiddelde nieuwbouwwoning of grondige renovatie precies in het bereik van dit toestel valt. Het is krachtig genoeg om snel te werken, maar nog compact en zuinig genoeg voor normaal gebruik.",
      ],
      [
        "Heb ik er een ventilator bij nodig?",
        "Aangeraden, geen verplichting. Een ontvochtiger droogt de lucht; een ventilator zorgt dat die droge lucht ook effectief langs muren en vloeren strijkt. In de praktijk verkort die combinatie de droogtijd merkbaar, vooral bij dikke chape.",
      ],
      [
        "Wat als mijn ruimte groter is dan 400 m³?",
        "Dan plaatsen we ofwel de Ultimate, ofwel meerdere toestellen. De configurator rekent automatisch uit hoeveel units u nodig heeft.",
      ],
      [
        "Moet ik water aftappen?",
        "Nee. Bij de installatie sluiten we een condensslang aan op een afvoer. Is er geen afvoer in de buurt, dan plaatsen we een reservoir en spreken we de frequentie met u af.",
      ],
    ],
  },
  ttk650: {
    imgAlt: [
      "Vernast Ultimate, condensontvochtiger Ultimate van 110 liter per dag voor ruimtes tot 600 m³",
      "De drie Vernast eco-bouwdrogers naast elkaar, de Ultimate is het grootste model",
    ],
    posts: [
      ["/vernast/post/ultimate-afmetingen.webp", "Afmetingen van de Vernast Ultimate: 61,6 × 51,1 × 102,2 cm, 52 kg"],
    ],
    key: [
      ["Vochtafvoer", "110", "L/dag"],
      ["Bereik", "600", "m³"],
      ["Verbruik", "1,4", "kW"],
    ],
    aboutTitle: "Wanneer kiest u de Ultimate?",
    about: [
      "Met <strong>110 liter per dag</strong> en een bereik tot <strong>600 m³</strong> is dit het toestel voor situaties waar volume of snelheid het probleem is: grote werven, industriële ruimtes, ruime kelders of acute waterschade.",
      "Bij <strong>waterschade</strong> is dit vaak de juiste keuze. Na een lek of overstroming zit het water niet alleen in de lucht maar diep in vloeren, muren en isolatie. Hoe sneller u de luchtvochtigheid omlaag brengt, hoe kleiner de kans op schimmel en structurele schade, de eerste 48 uur zijn beslissend.",
      "Droogt u een <strong>kelder of onverwarmde ruimte</strong>? Combineer dit toestel met de <strong>Heatpower 30</strong>. Onder 15 °C werkt condensatiedroging traag; met de kachel brengt u de temperatuur op peil en komt het vocht wel los.",
    ],
    bullets: [
      ["Tot 600 m³", "Grote werven, industriële ruimtes en ruime kelders in één toestel."],
      ["110 L per dag", "De hoogste vochtafvoer in ons gamma, voor acute situaties."],
      ["Eerste keuze bij waterschade", "Snel de luchtvochtigheid omlaag om schimmel en rot te voorkomen."],
      ["Combineer met kachel", "In koude ruimtes brengt de Heatpower 30 de temperatuur op werkingsniveau."],
    ],
    specs: [
      ["Type", "Condensontvochtiger"],
      ["Vochtafvoer (30 °C / 80 % RV)", "110 L/dag"],
      ["Aanbevolen volume", "tot 600 m³"],
      ["Luchtdebiet", "700 m³/u"],
      ["Opgenomen vermogen", "1,4 kW"],
      ["Voedingsspanning", "230 V / 50 Hz"],
      ["Werkingsbereik temperatuur", "5 – 32 °C"],
      ["Reservoir", "met continu-afvoeroptie"],
      ["Hygrostaat", "ingebouwd"],
      ["Afmetingen (b × d × h)", "ca. 55 × 55 × 95 cm"],
      ["Gewicht", "ca. 52 kg"],
      ["Mobiliteit", "wielen + duwbeugel"],
    ],
    faq: [
      [
        "Is dit toestel geschikt voor waterschade?",
        "Ja, het is onze eerste keuze bij waterschade. De hoge capaciteit haalt de luchtvochtigheid snel omlaag, wat cruciaal is in de eerste 48 uur. We combineren het bijna altijd met een of meerdere ventilatoren.",
      ],
      [
        "Werkt het in een koude kelder?",
        "Beperkt. Onder 15 °C daalt het rendement van elke condensontvochtiger sterk. Voor kelders leveren we dit toestel samen met de Heatpower 30, zodat de temperatuur op werkingsniveau komt.",
      ],
      [
        "Hoeveel stroom verbruikt het?",
        "1,4 kW bij volle werking, vergelijkbaar met een waterkoker die continu op halve kracht staat. Over een week is dat een beperkte kost tegenover de schade die u voorkomt.",
      ],
      [
        "Kan ik meerdere toestellen huren?",
        "Zeker. Bij volumes boven 600 m³ plaatsen we meerdere units. De configurator berekent automatisch het juiste aantal.",
      ],
    ],
  },
  ttv4500: {
    imgAlt: [
      "Vernast Turbo Highflow, bouwventilator met 4.500 m³/u luchtverzet",
    ],
    extraPhotos: [
      ["/vernast/vent-axiaal-vooraanzicht.webp", "Vernast TTV 4500 axiaalventilator recht van voren in een lichte werfruimte"],
    ],
    posts: [
      ["/vernast/post/axiaal-specs.webp", "Kenmerken van de Vernast Highflow axiaalventilator: hoge luchtopbrengst, spatwaterdicht IP55, 230 V, drie standen"],
      ["/vernast/post/axiaal-afmetingen.webp", "Afmetingen van de Vernast Highflow: 35,8 × 51,5 × 52 cm, 15 kg"],
    ],
    key: [
      ["Luchtverzet", "4 500", "m³/u"],
      ["Standen", "3", ""],
      ["Verbruik", "0,2", "kW"],
    ],
    aboutTitle: "Waarom een ventilator bij het drogen?",
    about: [
      "Een ontvochtiger droogt de <strong>lucht</strong>. Maar het vocht zit in uw <strong>muren, chape en vloer</strong>. Zonder luchtbeweging vormt zich een dun laagje verzadigde lucht tegen die oppervlakken, en daar stopt de droging.",
      "Een ventilator doorbreekt dat laagje. Door de lucht continu langs de bouwmassa te blazen blijft er telkens droge lucht in contact met het natte oppervlak, waardoor het vocht sneller vrijkomt. In de praktijk kan dat <strong>dagen verschil</strong> maken.",
      "Met <strong>4 500 m³/u</strong> en drie standen is dit toestel geschikt voor grote ruimtes. Het is licht, stapelbaar en richtbaar, zodat u de luchtstroom precies op de natte zone kunt zetten. Bij waterschade beschouwen wij een ventilator als <strong>essentieel</strong>, niet als optie.",
    ],
    bullets: [
      ["4 500 m³/u luchtverzet", "Genoeg debiet om een grote ruimte volledig in beweging te houden."],
      ["Onmisbaar bij waterschade", "Zonder circulatie droogt de lucht wel, de bouwmassa niet."],
      ["Zeer zuinig", "0,2 kW: het goedkoopste toestel om uw droogtijd te verkorten."],
      ["Richtbaar en stapelbaar", "Zet de luchtstroom precies waar het vocht zit; meerdere units combineerbaar."],
    ],
    specs: [
      ["Type", "Axiale bouwventilator"],
      ["Luchtverzet", "4 500 m³/u"],
      ["Snelheidsstanden", "3"],
      ["Opgenomen vermogen", "0,2 kW"],
      ["Voedingsspanning", "230 V / 50 Hz"],
      ["Rotordiameter", "ca. 45 cm"],
      ["Behuizing", "kunststof, stapelbaar"],
      ["Richtbaar", "ja, kantelbaar frame"],
      ["Afmetingen (b × d × h)", "ca. 56 × 30 × 62 cm"],
      ["Gewicht", "ca. 15 kg"],
      ["Toepassing", "bouwdroging, waterschade, ventilatie werf"],
    ],
    faq: [
      [
        "Heb ik een ventilator echt nodig?",
        "Bij nieuwbouw is het sterk aangeraden, bij waterschade beschouwen wij het als noodzakelijk. Een ontvochtiger zonder circulatie droogt vooral de lucht; met een ventilator komt het vocht ook effectief uit de muur en de chape.",
      ],
      [
        "Hoeveel ventilatoren heb ik nodig?",
        "Als richtlijn: één ventilator per grote ruimte of per natte zone. Bij een woning met meerdere kamers plaatsen we er vaak twee of drie. Onze technicus adviseert ter plaatse.",
      ],
      [
        "Kan ik hem alleen huren, zonder ontvochtiger?",
        "Dat kan, bijvoorbeeld om een werf te ventileren of verf sneller te laten drogen. Voor bouwvocht raden we altijd de combinatie met een ontvochtiger aan, een ventilator alleen verplaatst het vocht, hij verwijdert het niet.",
      ],
    ],
  },
  /*
    De vermogens hier stonden op 20 en 30 kW met 400 V krachtstroom. Dat was
    verzonnen: het zijn een Trotec TEH 20 T en een TEH 30 T, compacte kachels
    van 2,5 en 3,3 kW op een gewoon stopcontact. De "20" en "30" in de naam
    zijn typenummers, geen kilowatts. De oude Shopify-fiche had het juist
    ("2,50 kW", "3,30 kW"); een eerdere opkuis nam deze pagina als bron en
    trok die cijfers net de verkeerde kant op. Alles hieronder komt uit de
    fiches van Trotec (art. 1410000203 en 1410000205).

    De twee delen dezelfde behuizing: 28 x 26 x 30 cm en ca. 10,6 kg, voor
    allebei. Eén dealer geeft voor de 30 T 32,5 x 26 x 33 cm op, maar twee
    andere en onze eigen afmetingenplaat houden het op dezelfde maten als de
    20 T. Alleen het vermogen, de stroomopname en het geluid verschillen.
  */
  teddh30: {
    imgAlt: [
      "Vernast elektrische bouwkachel Heatpower 30, 3,3 kW met ingebouwde thermostaat",
    ],
    posts: [
      ["/vernast/post/kachel-30-specs.webp", "Kenmerken van de Vernast Heatpower 30: ingebouwde thermostaat, gelijkmatige verdeling, directe warmte, oververhittingsbeveiliging"],
      ["/vernast/post/kachel-30-afmetingen.webp", "Afmetingen van de Vernast Heatpower 30: 28 × 26 × 30 cm, 10 kg"],
    ],
    key: [
      ["Vermogen", "3,3", "kW"],
      ["Aansluiting", "230", "V"],
      ["Luchtdebiet", "300", "m³/u"],
      ["Thermostaat", "ja", ""],
    ],
    aboutTitle: "Waarom verwarmen bij het drogen?",
    about: [
      "Droging is temperatuurafhankelijk. Warme lucht kan veel meer vocht vasthouden dan koude lucht, en warme bouwmassa geeft haar vocht sneller af. <strong>Onder 15 °C daalt het rendement van een condensontvochtiger sterk</strong>; onder 10 °C wordt het proces echt traag.",
      "Precies daar komt deze kachel in beeld. In een <strong>kelder, een garage of een afgesloten kamer</strong> tilt de Heatpower 30 de temperatuur met zijn 3,3 kW een flink stuk op, waardoor de ontvochtiger weer op capaciteit kan werken. Voor een volledige ruwbouw is hij te klein: dan werkt u zone per zone of zet u meerdere toestellen in.",
      "Hij draait op een <strong>gewoon stopcontact van 230 V</strong>, geen krachtstroom nodig. Let wel op de stroom: <strong>14,4 A vult een kring van 16 A bijna helemaal</strong>. Geef hem een eigen kring, niet dezelfde als de ontvochtiger, en gebruik geen opgerolde haspel.",
    ],
    bullets: [
      ["3,3 kW verwarmingsvermogen", "Genoeg om een kelder, garage of afgesloten kamer op werkingstemperatuur te brengen."],
      ["Gewoon stopcontact", "230 V, geen krachtstroom. Wel 14,4 A, dus alleen op een eigen kring van 16 A."],
      ["Ingebouwde thermostaat", "De ventilator blijft draaien, het verwarmingselement schakelt zelf aan en uit."],
      ["Warme lucht gericht sturen", "Slangaansluiting van ø 155 mm, zodat de warmte terechtkomt waar het vocht zit."],
    ],
    specs: [
      ["Type", "Elektrische bouwkachel met ventilator"],
      ["Verwarmingsvermogen", "3,3 kW"],
      ["Luchtdebiet", "300 m³/u"],
      ["Max. uitblaastemperatuur", "75 °C"],
      ["Voedingsspanning", "230 V / 1~ / 50 Hz"],
      ["Stroomopname", "max. 14,4 A (zekering 16 A)"],
      ["Thermostaat", "ingebouwd, instelbaar"],
      ["Slangaansluiting", "ø 155 mm"],
      ["Geluidsniveau", "63 dB(A) op 1 m"],
      ["Behuizing", "staalplaat, dubbelwandig"],
      ["Beveiliging", "oververhittingsbeveiliging"],
      ["Afmetingen (l × b × h)", "28 × 26 × 30 cm"],
      ["Gewicht", "ca. 10,6 kg"],
      ["Toepassing", "kelders, garages, badkamers, afgesloten kamers"],
    ],
    faq: [
      [
        "Waarom heb ik een kachel nodig bij een ontvochtiger?",
        "Omdat droging temperatuurafhankelijk is. Onder 15 °C kan de lucht weinig vocht opnemen en geeft de bouwmassa haar water traag af. De kachel brengt de ruimte op temperatuur zodat de ontvochtiger op volle capaciteit werkt, samen droogt u aanzienlijk sneller.",
      ],
      [
        "Heb ik krachtstroom nodig?",
        "Nee. Dit toestel werkt op een gewoon stopcontact van 230 V. Het trekt wel 14,4 A, bijna de volledige capaciteit van een kring van 16 A. Zet hem dus niet samen met de ontvochtiger op dezelfde kring of op een verdeeldoos, en rol een verlengkabel volledig af.",
      ],
      [
        "Warmt hij een volledige ruwbouw op?",
        "Nee, daar is 3,3 kW te weinig voor. Hij is op zijn plaats in een afgesloten volume: een kelder, een garage, een badkamer, één kamer. Gaat het om een hele woning in aanbouw, dan werkt u zone per zone met gesloten deuren, of zet u meerdere toestellen in. Vraag ons gerust wat voor uw werf past.",
      ],
      [
        "Verbruikt dit veel stroom?",
        "Op vol vermogen 3,3 kWh per draaiuur, vergelijkbaar met een elektrisch vuurtje in huis. Dankzij de thermostaat draait het element niet continu: zodra de ingestelde temperatuur bereikt is, blijft alleen de ventilator lopen.",
      ],
      [
        "Kan de kachel onbewaakt blijven staan?",
        "De thermostaat en oververhittingsbeveiliging maken continu gebruik mogelijk. Onze technicus legt bij de installatie uit hoe u het toestel veilig plaatst en welke afstand tot materialen u moet respecteren.",
      ],
    ],
  },
  teddh20: {
    imgAlt: [
      "Vernast elektrische bouwkachel Heatboost 20, 2,5 kW met thermostaat voor kleinere ruimtes",
    ],
    key: [
      ["Vermogen", "2,5", "kW"],
      ["Aansluiting", "230", "V"],
      ["Luchtdebiet", "300", "m³/u"],
      ["Thermostaat", "ja", ""],
    ],
    aboutTitle: "Wanneer kiest u de Heatboost 20?",
    about: [
      "Dezelfde rol als de <strong>Heatpower 30</strong>, maar een maat kleiner: <strong>2,5 kW tegenover 3,3 kW</strong>. Deze kachel houdt een kleiner volume — een kruipkelder, een badkamer, een berging, een kleine kamer — op de temperatuur waarbij uw ontvochtiger nog rendeert.",
      "Onder 15 °C neemt lucht nauwelijks vocht op en geeft de bouwmassa haar water traag af. In een onverwarmde ruimte is verwarmen dus geen comfortkeuze maar de voorwaarde om überhaupt te drogen, zonder kachel loopt uw huurperiode simpelweg langer.",
      "Ook dit toestel hangt aan een <strong>gewoon stopcontact van 230 V</strong>. Met <strong>10,9 A</strong> laat hij op een kring van 16 A nog wat ruimte over, waar de Heatpower 30 die kring vrijwel volledig inneemt. Via de slangaansluiting van ø 155 mm stuurt u de warme lucht tot 7 m ver, bijvoorbeeld een kruipruimte in.",
    ],
    bullets: [
      ["2,5 kW verwarmingsvermogen", "Voor een kleiner volume: kruipkelder, badkamer, berging of kleine kamer."],
      ["De maat onder de Heatpower 30", "Lichter op de stroomkring, voor ruimtes waar 3,3 kW niet nodig is."],
      ["Ingebouwde thermostaat", "Houdt de streeftemperatuur aan zonder dat u erbij moet blijven."],
      ["Slang tot 7 m", "Blaas de warme lucht via ø 155 mm tot in een kruipruimte of een afgesloten hoek."],
    ],
    specs: [
      ["Type", "Elektrische bouwkachel met ventilator"],
      ["Verwarmingsvermogen", "2,5 kW"],
      ["Luchtdebiet", "300 m³/u"],
      ["Voedingsspanning", "230 V / 1~ / 50 Hz"],
      ["Stroomopname", "max. 10,9 A (zekering 16 A)"],
      ["Thermostaat", "ingebouwd, instelbaar"],
      ["Slangaansluiting", "ø 155 mm, slang tot 7 m"],
      ["Geluidsniveau", "62 dB(A) op 1 m"],
      ["Behuizing", "staalplaat, dubbelwandig"],
      ["Beveiliging", "oververhittingsbeveiliging"],
      ["Afmetingen (l × b × h)", "28 × 26 × 30 cm"],
      ["Gewicht", "ca. 10,6 kg"],
      ["Toepassing", "kruipkelders, badkamers, bergingen, kleine kamers"],
    ],
    faq: [
      [
        "Wat is het verschil met de Heatpower 30?",
        "Enkel het vermogen: 2,5 kW tegenover 3,3 kW. Voor een badkamer, een berging of een kruipkelder volstaat deze versie. Gaat het om een kelder of een garage, kies dan de Heatpower 30. Beide draaien op 230 V.",
      ],
      [
        "Heb ik krachtstroom nodig?",
        "Nee, een gewoon stopcontact van 230 V volstaat. Hij trekt maximaal 10,9 A, dus hij past op een kring van 16 A zonder die helemaal vol te zetten. Rol een verlengkabel wel altijd volledig af.",
      ],
      [
        "Volstaat een kachel alleen om te drogen?",
        "Nee. Warmte maakt het vocht los uit de bouwmassa, maar voert het niet af. Combineer altijd met een ontvochtiger, anders slaat datzelfde vocht elders in de ruimte weer neer.",
      ],
    ],
  },
  radiaal2250: {
    imgAlt: [
      "Vernast Turbo van 2.250 m³/u, blaast gericht over vloeren en chape",
      "Afmetingen van de Vernast radiaalventilator: 54,5 × 51,5 × 49 cm, 20 kg",
    ],
    posts: [
      ["/vernast/post/radiaal-specs.webp", "Kenmerken van de Vernast Turboflow radiaalventilator: 2 250 m³/u, spatwaterdicht IP55, drie standen, extra stopcontact"],
      ["/vernast/post/radiaal-afmetingen.webp", "Afmetingen van de Vernast Turboflow: 54,5 × 51,5 × 49 cm, 20 kg"],
    ],
    key: [
      ["Luchtverzet", "2 250", "m³/u"],
      ["Standen", "3", ""],
      ["Bescherming", "IP55", ""],
    ],
    aboutTitle: "Axiaal of radiaal, wat kiest u?",
    about: [
      "Een <strong>axiaalventilator</strong> zet een hele ruimte in beweging. Een <strong>radiaalventilator</strong> doet iets anders: die perst de lucht in een smalle, krachtige straal vlak over het oppervlak. Precies wat u nodig heeft bij <strong>vloeren en chape</strong>.",
      "Door die gerichte straal blaast het toestel de verzadigde luchtlaag weg die tegen een natte vloer blijft hangen. U kunt hem ook onder kasten, tegen een plint of in een hoek richten, plekken waar een axiaalventilator niet bij komt.",
      "Met <strong>2 250 m³/u</strong>, drie standen en een <strong>spatwaterdichte behuizing (IP55)</strong> is dit het toestel dat wij standaard bijzetten bij chapedroging en na waterschade. Combineer hem met een ontvochtiger: de ventilator maakt het vocht los, de ontvochtiger haalt het uit de lucht.",
    ],
    bullets: [
      ["Gerichte luchtstraal", "Blaast vlak over vloeren en chape in plaats van door de ruimte."],
      ["Komt waar u niet bij kunt", "Onder kasten, tegen plinten en in hoeken, dankzij het kantelbare frame."],
      ["Spatwaterdicht (IP55)", "Blijft veilig draaien op een natte vloer na waterschade."],
      ["Doorlusbaar", "Extra stopcontact op het toestel zodat u meerdere units kunt koppelen."],
    ],
    specs: [
      ["Type", "Radiale bouwventilator"],
      ["Luchtverzet", "2 250 m³/u"],
      ["Snelheidsstanden", "3"],
      ["Opgenomen vermogen", "max. 1,2 kW"],
      ["Beschermingsgraad", "IP55"],
      ["Voedingsspanning", "230 V / 50 Hz"],
      ["Doorvoerstopcontact", "ja, 6 A"],
      ["Behuizing", "kunststof, stapelbaar"],
      ["Richtbaar", "ja, meerdere blaashoeken"],
      ["Afmetingen (b × d × h)", "ca. 54,5 × 51,5 × 49 cm"],
      ["Gewicht", "ca. 15 kg"],
      ["Toepassing", "vloer- en chapedroging, waterschade"],
    ],
    faq: [
      [
        "Wanneer kies ik radiaal in plaats van axiaal?",
        "Zit het vocht in de vloer of de chape, dan is radiaal de betere keuze: de luchtstraal strijkt vlak over het oppervlak. Gaat het om een volledige ruimte of om muren, dan zet u beter een axiaalventilator in. Bij waterschade combineren wij vaak beide.",
      ],
      [
        "Hoeveel toestellen heb ik nodig?",
        "Als richtlijn één radiaalventilator per natte zone of per kamer. Voor een volledige verdieping na waterschade zetten we er meestal twee of drie in, aangevuld met een ontvochtiger.",
      ],
      [
        "Mag hij op een natte vloer staan?",
        "Ja, de behuizing is spatwaterdicht (IP55). Zet het toestel wel op een vlakke ondergrond en nooit in staand water.",
      ],
    ],
  },
  /*
    Nog niet zichtbaar op de site: dit toestel staat in het portaal op "niet te
    huur" omdat er geen exemplaar in het depot ligt. De pagina verschijnt zodra
    die schakelaar aan gaat — de teksten hieronder staan klaar, de technische
    fiche moet dan nog aangevuld worden met de cijfers van het gekozen model.
  */
  revolution: {
    extraPhotos: [
      ["/vernast/luchtkussen-wand-overzicht.webp", "Adsorptiedroger met luchtslang naar folie over een vochtige wand"],
      ["/vernast/luchtkussen-wand-detail.webp", "Detail van de luchtslang onder wandfolie met een uitlaatopening"],
      ["/vernast/luchtkussen-vloer.webp", "Adsorptiedroger met droge lucht onder folie over een natte vloer"],
    ],
    imgAlt: [
      "Vernast Revolution, rode adsorptiedroger met slangaansluitingen voor plaatselijk drogen",
    ],
    key: [
      ["Techniek", "Adsorptie", ""],
      ["Drogen", "via slangen", ""],
      ["Koude ruimtes", "ja", ""],
    ],
    aboutTitle: "Wanneer kiest u deze adsorptiedroger?",
    about: [
      "Een condensontvochtiger droogt de lucht in een ruimte. Deze <strong>adsorptiedroger</strong> doet het omgekeerde: hij blaast droge lucht via <strong>slangen</strong> precies naar de plek waar het vocht zit, onder een zwevende vloer, in een wandopbouw of in een geïsoleerde constructie.",
      "Daardoor droogt u <strong>gericht</strong> in plaats van de hele ruimte, wat na waterschade vaak het verschil maakt tussen uitbreken en drogen. Adsorptie werkt bovendien door bij <strong>lagere temperaturen</strong>, waar een condensontvochtiger rendement verliest.",
      "Twijfelt u of dit het juiste toestel is voor uw situatie? Bel ons, dit is bij uitstek een toestel dat wij liever eerst samen met u inschatten.",
    ],
    bullets: [
      ["Droogt gericht via slangen", "Onder vloeren, in wanden en op moeilijk bereikbare plekken."],
      ["Werkt ook bij lage temperatuur", "Adsorptie verliest, anders dan condensatie, weinig rendement in de koude."],
      ["Vermijdt uitbreken", "Vaak de manier om een zwevende vloer te redden na waterschade."],
      ["Advies vooraf", "Wij bekijken samen of uw constructie zich hiervoor leent."],
    ],
    specs: [
      ["Type", "Adsorptiedroger"],
      ["Werking", "droge lucht via slangen naar de natte zone"],
      ["Opgenomen vermogen (20 °C / 60 % RV)", "0,42 kW"],
      ["Aansluitvermogen", "0,55 kW"],
      ["Voedingsspanning", "230 V / 50 Hz"],
      ["Toepassing", "vloeropbouw, wanden, isolatie, koude ruimtes"],
    ],
    faq: [
      [
        "Wat is het verschil met een gewone bouwdroger?",
        "Een condensontvochtiger droogt de lucht in de ruimte; dit toestel blaast droge lucht via slangen rechtstreeks in de constructie. Zit het vocht onder een vloer of in een wand, dan raakt een gewone bouwdroger er niet bij.",
      ],
      [
        "Wanneer is dit de juiste keuze?",
        "Vooral na waterschade waarbij water onder een zwevende vloer of in de isolatie is gelopen. Ook in onverwarmde ruimtes, waar een condensontvochtiger aan rendement inboet.",
      ],
    ],
  },
};

/**
 * De volledige toestelpagina: bewerkbare velden uit het portaal, samengevoegd
 * met de redactionele tekst hierboven.
 *
 * Wat het portaal niet publiceert, bestaat hier niet. Een toestel dat daar op
 * "niet te huur" gezet wordt, verdwijnt uit de gepubliceerde tarieven — zonder
 * deze filter zou de build daarop stukvallen (`t.name` op undefined) en dus
 * helemaal geen nieuwe site opleveren.
 */
export const PRODUCTS: Record<string, Product> = Object.fromEntries(
  Object.entries(PRODUCT_COPY).flatMap(([key, copy]) => {
    const t = TARIEVEN.products[key as keyof typeof TARIEVEN.products];
    if (!t) return [];
    // Foto en beschrijving samen sorteren; infoplaten blijven apart achteraan.
    const photos: [string, string][] = [
      ...t.img.map((src, i): [string, string] => [
        copy.photoReplacements?.[src] ?? src,
        copy.imgAlt[i] ?? altVoorBeeld(src, t.name),
      ]),
      ...(copy.extraPhotos ?? []),
    ];
    if (copy.photoOrder) {
      const rank = new Map(copy.photoOrder.map((src, i) => [src, i]));
      photos.sort(([a], [b]) => (rank.get(a) ?? rank.size) - (rank.get(b) ?? rank.size));
    }
    return [
      [
        key,
        {
          ...copy,
          posts: [...(copy.posts ?? []), ...GEDEELDE_POSTS],
          name: t.name,
          short: t.short,
          type: t.type,
          badge: t.badge,
          day: Number(t.day),
          img: photos.map(([src]) => src),
          imgAlt: photos.map(([, alt]) => alt),
          sum: t.sum,
        },
      ],
    ];
  })
);

/**
 * De alt-tekst van foto `i` van een toestel. Publiceert het portaal een foto
 * waar hier nog geen omschrijving voor staat, dan beschrijft `altVoorBeeld`
 * die aan de hand van de bestandsnaam, en anders is het de toestelnaam.
 */
export function productImageAlt(product: Pick<Product, "name" | "img" | "imgAlt">, i: number): string {
  return product.imgAlt[i] ?? altVoorBeeld(product.img[i] ?? "", product.name);
}

/**
 * De kerngegevens van een toestel als leesbare pillen: ["70 liter per dag",
 * "tot 400 m³", "1,1 kW"].
 *
 * Stond eerst alleen in `V3Products` op de homepage, terwijl /machines dezelfde
 * cijfers als `waarde + eenheid` toonde — "70 L/dag" naast "70 liter per dag"
 * voor hetzelfde toestel. Beide pagina's lezen nu dezelfde functie, zodat een
 * hernoemd veld in het portaal op allebei hetzelfde oplevert.
 */
export function toestelChips(product: Pick<Product, "key">, aantal = 3): string[] {
  return product.key.slice(0, aantal).map(([name, value, unit]) => {
    if (name === "Vochtafvoer") return `${value} liter per dag`;
    if (name === "Bereik") return `tot ${value} m³`;
    if (unit) return `${value} ${unit}`;
    if (/^\d/.test(value)) return `${value} ${name.toLowerCase()}`; // "Standen 3" → "3 standen"
    // "Thermostaat ja" → "thermostaat", maar "Techniek adsorptie" → "adsorptie".
    return value === "ja" ? name.toLowerCase() : value;
  });
}

/** De gammavolgorde, beperkt tot wat het portaal vandaag te huur aanbiedt. */
export const PRODUCT_ORDER = [
  "ttk170",
  "ttk350",
  "ttk650",
  "revolution",
  "ttv4500",
  "radiaal2250",
  "teddh30",
  "teddh20",
].filter((key) => PRODUCTS[key]);

/**
 * Waar een toestel staat: /verhuur/<soort>/<maat>, bv. /verhuur/bouwdroger/70-liter.
 *
 * Tot 11-2026 was dat de sleutel zelf: /verhuur/toestel/ttk350. Een typenummer
 * is geen zoekopdracht — niemand tikt "ttk350" in, mensen zoeken op het
 * soortwoord plus de maat waarop ze vergelijken ("bouwdroger 70 liter",
 * "bouwkachel 30 kW"). Daarna stond het onder /verhuur/toestel/bouwdroger-70-liter;
 * sinds 12-2026 is de soort de map en de maat de pagina, zonder "toestel"
 * ertussen (zie `TOESTEL_MATEN` in i18n/paden.ts).
 *
 * De sleutels zelf blijven ongemoeid: die staan in verstuurde orders, in de
 * Stripe-metadata en in het portaal. Alleen de URL verandert.
 *
 * De getallen hier zijn met opzet bevroren en worden niet uit `PRODUCTS`
 * afgeleid. Publiceert het portaal morgen 55 in plaats van 50 liter, dan hoort
 * de URL niet mee te verspringen — een URL die wijzigt bij een prijspublicatie
 * verliest zijn posities en breekt elke link die ernaar wijst.
 */
export const TOESTEL_SOORT: Record<string, string> = {
  ttk170: "bouwdroger",
  ttk350: "bouwdroger",
  ttk650: "bouwdroger",
  revolution: "bouwdroger",
  ttv4500: "ventilator",
  radiaal2250: "ventilator",
  teddh30: "kachel",
  teddh20: "kachel",
};

/** Het maat-segment (Nederlands) per sleutel. */
export const TOESTEL_SLUG: Record<string, string> = {
  ttk170: "50-liter",
  ttk350: "70-liter",
  ttk650: "110-liter",
  revolution: "adsorptie",
  ttv4500: "axiaal-4500-m3",
  radiaal2250: "radiaal-2250-m3",
  teddh30: "30-kw",
  teddh20: "20-kw",
};

/**
 * De slugs van vóór 12-2026, in elke taal. vercel.json verwijst ze door, maar
 * `vite dev` kent die redirects niet, en een oude link in een e-mail of een
 * bladwijzer hoort niet op het eerste toestel uit te komen.
 */
export const OUDE_TOESTEL_SLUG: Record<string, { nl: string; fr: string; en: string }> = {
  ttk170: { nl: "bouwdroger-50-liter", fr: "deshumidificateur-chantier-50-litres", en: "construction-dehumidifier-50-litre" },
  ttk350: { nl: "bouwdroger-70-liter", fr: "deshumidificateur-chantier-70-litres", en: "construction-dehumidifier-70-litre" },
  ttk650: { nl: "bouwdroger-110-liter", fr: "deshumidificateur-chantier-110-litres", en: "construction-dehumidifier-110-litre" },
  revolution: { nl: "adsorptiedroger", fr: "deshumidificateur-adsorption", en: "desiccant-dehumidifier" },
  ttv4500: { nl: "axiaalventilator-4500-m3", fr: "ventilateur-axial-4500-m3", en: "axial-fan-4500-m3" },
  radiaal2250: { nl: "radiaalventilator-2250-m3", fr: "ventilateur-radial-2250-m3", en: "radial-fan-2250-m3" },
  teddh30: { nl: "bouwkachel-30-kw", fr: "chauffage-de-chantier-30-kw", en: "site-heater-30-kw" },
  teddh20: { nl: "bouwkachel-20-kw", fr: "chauffage-de-chantier-20-kw", en: "site-heater-20-kw" },
};

/*
  De pagina krijgt alleen het laatste segment binnen, in eender welke taal:
  `70-liter`, `70-litres`, `70-litre`. Zonder deze regels viel elke vertaalde
  toestelpagina terug op het eerste toestel uit het gamma. De oude slugs staan
  er ook in.
*/
const SLEUTEL_PER_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(TOESTEL_SLUG).flatMap(([key, slug]) => [
    [slug, key],
    ...Object.values(TOESTEL_SLUG_VERTAALD[slug] ?? {}).map((vertaald) => [vertaald, key]),
    ...Object.values(OUDE_TOESTEL_SLUG[key] ?? {}).map((oud) => [oud, key]),
  ])
);

/** Het pad naar de detailpagina van een toestel. Typ dit nergens over. */
export function toestelPad(key: string): string {
  const soort = TOESTEL_SOORT[key];
  return soort ? `/verhuur/${soort}/${TOESTEL_SLUG[key]}` : `/verhuur/bouwdroger/${key}`;
}

/**
 * Van URL-segment naar sleutel in `PRODUCTS`.
 *
 * Aanvaardt de Nederlandse maat, de vertaalde maten uit `i18n/paden.ts`, de
 * oude slugs van vóór 12-2026 en ook nog de oude sleutel-URL.
 */
export function toestelKey(slug: string | undefined): string | undefined {
  if (!slug) return undefined;
  const key = SLEUTEL_PER_SLUG[slug] ?? slug;
  return PRODUCTS[key] ? key : undefined;
}

/** Wat er op een toestelpagina bijgeboekt kan worden — enkel wat te huur staat. */
export const PRODUCT_ADDONS: Record<string, string[]> = Object.fromEntries(
  Object.entries({
    ttk170: ["ttv4500"],
    ttk350: ["ttv4500", "radiaal2250"],
    ttk650: ["ttv4500", "teddh30"],
    revolution: ["ttv4500"],
    ttv4500: ["ttk350"],
    radiaal2250: ["ttk350"],
    teddh30: ["ttk650"],
    teddh20: ["ttk350"],
  }).map(([key, addons]) => [key, addons.filter((addon) => PRODUCTS[addon])])
);

export const SC_LABEL: Record<string, string> = {
  nieuwbouw: "nieuwbouw",
  waterschade: "waterschade",
  renovatie: "renovatie",
  kelder: "kelder of koude ruimte",
};
