/**
 * De vaste rekenregels van het droogplan: materialen, woningprofielen en de
 * instelbare factoren.
 *
 * Overgenomen uit "Vernast · Droogplan" 35.32. Elke factor draagt zijn bron of
 * de motivering waarom Vernast hem zo plant — dat is geen sierwerk: wie een
 * getal hier aanpast, verandert de droogduur en dus de huurprijs van elke
 * aanvraag, en moet kunnen tonen waarop die wijziging steunt.
 */

export interface Materiaal {
  name: string;
  /** verdampbaar water in liter per m² per cm */
  water: number;
  /** de dikte in cm waarbij `days` geldt */
  ref: number;
  /** referentieduur in dagen bij 20 °C en 50% RV */
  days: number;
  /** waarmee de dikte de duur schaalt */
  exponent: number;
}

export const MATERIALS: Record<string, Materiaal> = {
  cement: { name: "Traditionele cementchape", water: 1, ref: 5, days: 27, exponent: 2 },
  gips: { name: "Gipspleister", water: 3.5, ref: 1, days: 10, exponent: 1 },
};

/** Historische hypothesen. Uitsluitend voor het interne bronnenoverzicht. */
export const UNFINISHED: Record<string, { name: string; former: number }> = {
  anhydriet: { name: "Anhydrietchape", former: 0.8 },
  snel: { name: "Sneldrogende chape", former: 0.6 },
  kalk: { name: "Kalkcementpleister", former: 2.4 },
};

/** De gevelfactor per woningtype: hoeveel buitenmuur er per m² vloer aan hangt. */
export const FACTORS: Record<string, number> = { rij: 0.76, half: 0.88, open: 1, app: 0.72 };

/**
 * Vermogen per aansluiting in kW, als terugval voor een werf zonder opgemeten
 * kringen. Staat los van de kringberekening in `stroom.ts`, die in ampère rekent.
 */
export const PRESETS: Record<string, { phases: number[]; three: boolean } | null> = {
  single: { phases: [2.944], three: false },
  single20: { phases: [3.68], three: false },
  two: { phases: [2.944, 2.944], three: false },
  tri16: { phases: [2.944, 2.944, 2.944], three: true },
  tri25: { phases: [4.6, 4.6, 4.6], three: true },
  tri32: { phases: [5.888, 5.888, 5.888], three: true },
  tri63: { phases: [11.592, 11.592, 11.592], three: true },
  unknown: null,
  none: null,
};

/** De bronnen achter de grenswaarden en de wachttijden, zoals het gereedschap ze toont. */
export const SOURCES = {
  ibfMix: "https://www.ibf-troisdorf.de/files/Ausgleichsfeuchte_Zementestriche.pdf#page=3",
  tkbMix:
    "https://www.klebstoffe.com/wp-content/uploads/2026/03/TKB-B07-Zus-Ausw-Messdaten-IBF-2020-09-21-Layout-2023.pdf#page=6",
  multiGips: "https://www.multigips.de/wp-content/uploads/2016/10/2021-10_p020_gipsputz.pdf#page=74",
  gypsumWater: "https://www.buildwise.be/media/df5lf0ya/contact_nl_04_2010.pdf#page=14",
  tkbDrying:
    "https://www.klebstoffe.com/wp-content/uploads/2024/03/2.-Trocknungsverhalten-von-Zementestrichen-Aktueller-Kenntnisstand-Dr.-Arnold-Uzin.pdf#page=11",
  tkbB10:
    "https://www.klebstoffe.com/wp-content/uploads/2025/02/TKB-B10-Trocknung-neuart-Zementestriche-2022-12-19-Layout-2023.pdf#page=3",
  atg: "https://knauf.com/api/download-center/v1/assets/8ca8dafa-0097-4c22-9620-8f0e03a04dc4?country=be&download=true&locale=nl-BE#page=11",
  tkb: "https://www.klebstoffe.com/wp-content/uploads/2024/12/TKB-MB-16-CM-Messung-Veroeffentl.pdf#page=9",
  bostik:
    "https://www.bostik.com/files/live/sites/shared_bostik/files/documents-brochures/Belgium/Documents/TDS/ardaflex-s2-premium-nl.pdf#page=2",
  schluter:
    "https://eu.schluter.com/statics/www_schlueter_nl_nl_2x/downloads/cumulus/schlueter_db_6_2_ditra_drain_nl.pdf#page=3",
  moduleo: "https://pro.moduleo.com/-/media/ee7f3ffff58858cc957a966ebd4b2993.ashx#page=4",
  bwResin: "https://www.buildwise.be/media/zlmpzubs/contact_nl_03_2017.pdf#page=21",
  laminaatTijd:
    "https://www.quick-step.be/nl-be/veelgestelde-vragen/laminaat/voorbereiding-en-plaatsing/hoe-lang-moet-ik-wachten-voor-ik-quick-step-laminaat-op-een-verse-beton-of-chapevloer-mag-plaatsen",
  parketTijd:
    "https://www.quick-step.be/nl-be/veelgestelde-vragen/parket/voorbereiding-en-plaatsing/hoe-lang-moet-ik-wachten-voor-ik-quick-step-parket-op-een-verse-beton-of-chapevloer-mag-plaatsen",
  arturo: "https://be.arturoflooring.com/fileadmin/MAM/102216/Arturo_PU2030_BE-NL.pdf#page=2",
  primer: "https://bel.sika.com/content/dam/dms/be01/3/sikafloor_-151.pdf#page=4",
  cfa: "https://cfa.org.uk/userfiles/Downloads/210816140200_6733-CFA-Guide-to-Contract-Flooring/CFA-Guide-to-Contract-Flooring.pdf#page=87",
  mp75: "https://s7g10.scene7.com/is/content/knauf/13388pdf#page=2",
  ttvOld: "https://it.trotec.com/fileadmin/downloads/Broschueren/TRT-MAKAT-WM-IT.pdf#page=95",
  daylightVL: "https://codex.vlaanderen.be/PrintDocument.ashx?id=1038765",
  daylightAnt:
    "https://www.antwerpen.be/docs/Stad/Stadsvernieuwing/Bestemmingsplannen/SVO_11002_233_10007_00005/SVO_11002_233_10007_00005_0016Daglichttoetr_sv.html",
  airStudy: "https://doi.org/10.1007/s10853-014-8807-x",
  heatStudy: "https://repositum.tuwien.at/handle/20.500.12708/136035",
  vapourTable: "https://www.fao.org/4/X0490e/x0490e0j.htm",
  ttvShop: "https://nl.trotec.com/shop/ventilator-ttv-4500.html",
  ttv008: "https://www.baushop-express.com/amfile/file/download/file/2906/product/33433/#page=9",
  ttvNew:
    "https://se.trotec.com/fileadmin/downloads/Ventilation/TTV4500_4500HP_7000/TRT-BA-TTV4500-TTV4500HP-TTV7000-TC-010-NL.pdf#page=9",
  pciFloor: "https://www.pci-afbouw.nl/nl/producten/pci-flexmoertel-s1-flott",
  systemHeat: "https://www.buildwise.be/nl/help-center/faq/opstartprotocol-voor-het-betegelen-bij-verwarmde-vloeren/",
  trotec: "https://danthermpublicfiles.blob.core.windows.net/en-trotec-guides/DG-TTK-S-series-Product-Guide-EN.pdf",
  vinyl:
    "https://www.quick-step.be/-/media/imported%20assets/flooring/0/6/5/qsinstallationlvtalphavinyl4mm%20and%205mmnlpdf225027.ashx#page=5",
  hout: "https://www.quick-step.be/nl-be/veelgestelde-vragen/parket/voorbereiding-en-plaatsing/voordat-je-begint-met-het-leggen-van-je-houten-vloer",
  laminaat:
    "https://www.quick-step.be/-/media/imported%20assets/flooring/2/8/qsinstallationlmphydrosealnlpdf221902.ashx",
  gips: "https://www.buildwise.be/media/dquawfnv/contact_nl_02_2011.pdf#page=16",
  pci: "https://www.pci-afbouw.nl/nl/producten/pci-flexmoertel-s1",
  tegel: "https://www.buildwise.be/media/10pjebo3/contact_nl_04_2011.pdf#page=16",
  hars: "https://bel.sika.com/content/dam/dms/be01/y/sikafloor-3000.pdf",
};

/** [naam, eenheid, standaard, ondergrens, bovengrens, motivering] */
export type Driver = [string, string, number, number, number, string];

/** Sleutels en standaarden voor de gedeelde rekentabellen. */
export const DRIVERS: Record<string, Driver> = {
  heatAreaOne: [
    "Richtlijn voor één elektrische huurkachel tot en met",
    "m² vloer",
    80,
    1,
    2999,
    "Interne planningsgrens per verbonden droogzone. Bij 2,6 m hoogte, 1,5 W/m³/K warmteverlies en 12 vollasturen per dag geeft 2,5 kW op 80 m² ongeveer 4 °C berekende stijging vóór thermostaatbegrenzing.",
  ],
  heatAreaTwo: [
    "Richtlijn voor twee elektrische huurkachels tot en met",
    "m² vloer",
    160,
    2,
    3000,
    "Boven deze zonevloer geldt het absolute maximum van drie. Binnen de twee lagere banden mag bij onverwarmde start één extra kachel mee als het hele pakket op dezelfde voeding goedkoper én sneller is dan de beste gewone opstelling.",
  ],
  cementWater: [
    "Waterlast cementchape",
    "L/m²/cm",
    MATERIALS.cement.water,
    0.01,
    15,
    "Raming tot 2,0 CM-% voor vloeichape maxit plan 425 met 2,53 L aanmaakwater per m²/cm. Het aardvochtige 1:6-proefmengsel in TKB-bericht 10 bevatte circa 1,8 L aanmaakwater per m²/cm. De verdampbare waterlast hangt af van het recept en het gekozen eindvocht.",
  ],
  gipsWater: [
    "Waterlast gipspleister",
    "L/m²/cm",
    MATERIALS.gips.water,
    0.01,
    15,
    "Buildwise, 500 L aanmaakwater waarvan 350 L verdampt per 100 m² bij 1 cm.",
  ],
  cementDays: [
    "Referentieduur cementchape bij 5 cm",
    "dagen",
    MATERIALS.cement.days,
    0.1,
    365,
    "Interne referentie bij 20 °C en 50% RV. IJking op uitgevoerde werven ontbreekt. In de IBF-proef duurde droging tot 2 CM-% circa 5, 30 en 105 dagen voor cement en zand in de verhoudingen 1:8, 1:6 en 1:4.",
  ],
  cementEquilibrium: [
    "Evenwichtsvocht cementchape",
    "CM-%",
    1,
    0.3,
    1.4,
    "Modelwaarde voor de eindfase onder 2 CM-%. TKB rapporteert circa 1,0 CM-% voor de 1:6-proef bij 23 °C en 50% RV. De referentieduur volgt een aangenomen logaritmische curve.",
  ],
  gipsDays: [
    "Referentieduur gips bij 1 cm",
    "dagen",
    MATERIALS.gips.days,
    0.1,
    365,
    "Interne modelwaarde bij 20 °C / 50% RV. Niet geijkt tot een afwerkcriterium.",
  ],
  cementExponent: [
    "Dikte-exponent cementchape",
    "",
    MATERIALS.cement.exponent,
    0.1,
    4,
    "Modelaanname. De CFA-vuistregel voor traditionele cementchape tot 50 mm is lineair.",
  ],
  gipsExponent: [
    "Dikte-exponent gipspleister",
    "",
    MATERIALS.gips.exponent,
    0.1,
    4,
    "Modelaanname. Knauf publiceert een tijd bij 10 mm. Dat punt bepaalt geen exponent.",
  ],
  wallOpening: [
    "Aftrek ramen, deuren en doorgangen",
    "%",
    17,
    0,
    100,
    "Zonder eigen waarde volgt de aftrek de raam- en deurraming van het woningtype, voor de volledige woning en voor geselecteerde ruimtes. Een expliciet ingesteld percentage vervangt die raming.",
  ],
  roomShape: [
    "Omtrekfactor ruimte zonder maten",
    "",
    1.06,
    1,
    1.5,
    "Voor een ruimte waarvan alleen de m² vloer bekend is. Een vierkant heeft de kleinste omtrek van alle rechthoeken. 1,06 hoort bij een rechthoek 2 op 1 en laat een kamer voor kamer ingevoerde woning aansluiten op de geijkte raming voor de volledige woning.",
  ],
  rowGlazing: [
    "Ramen bij onbekende raammaat in een rijwoning",
    "% van netto vloer",
    13,
    0,
    100,
    "Planningswaarde voor de volledige woning. Vergelijking met maatstaten staat onder Stresstest.",
  ],
  insideDoor: [
    "Binnenopening per bepleisterde zijde",
    "m²",
    1.785,
    0,
    12,
    "Referentiemaat 0,85 × 2,10 m. Elke geraamde binnendeur telt aan twee zijden.",
  ],
  entranceArea: [
    "Buitendeur van de woning",
    "m²",
    1.9,
    0,
    20,
    "Eén inkom per woning als raming. Een gekende totale deuroppervlakte krijgt voorrang.",
  ],
  ceilingOpening: [
    "Netto plafondaftrek woning",
    "%",
    0,
    0,
    100,
    "Bij netto vloer over alle betrokken niveaus valt een gemeenschappelijk trapgat in beide totalen weg. Controleer plafonds aan de grens van de droogzone.",
  ],
  apartmentOpening: [
    "Netto plafondaftrek appartement op één niveau",
    "%",
    0,
    0,
    100,
    "Uitgangspunt zonder interne trap.",
  ],
  tempStep: [
    "Temperatuurdaling voor verdubbeling van materiaaltijd",
    "°C",
    7,
    1,
    25,
    "Vernast-scenario. Factor begrensd tussen 0,45 en 2,50.",
  ],
  fanArea: [
    "Vloeroppervlakte per referentieventilator",
    "m²",
    50,
    1,
    500,
    "Interne plaatsingsregel. Oppervlakte, kamers en niveaus worden apart getoetst.",
  ],
  fanRooms: [
    "Ruimtes per referentieventilator",
    "",
    1.5,
    0.1,
    20,
    "Interne plaatsingsregel. De indeling en open verbindingen bepalen de werkelijke verdeling.",
  ],
  fanRoomsLimited: [
    "Ruimtes per ventilator bij weinig bruikbare doorgangen",
    "",
    1.25,
    1,
    20,
    "Interne scenariovergelijking bij vaste plaatsing. Alleen na beoordeling van de luchtweg op het plan.",
  ],
  fanRoomsOpen: [
    "Ruimtes per ventilator bij veel bruikbare doorgangen",
    "",
    2,
    1,
    20,
    "Interne scenariovergelijking bij vaste plaatsing. Enkel voor open, bruikbare heen- en retourwegen tussen kamers.",
  ],
  fanFlow: [
    "Luchtdebiet per referentieventilator",
    "m³/u",
    5300,
    1,
    50000,
    "Automatisch het maximale fichedebiet van de Highflow. Een eigen ingestelde norm heeft voorrang. Deze eenheid beschrijft plaatsing.",
  ],
};

export interface Oppervlakteprofiel {
  glazing: string;
  shape: number;
  slope: number;
  window: number;
  exponent: number;
  doors: number;
}

/** Geijkt op uitgevoerde droogplannen. Nieuwe werven blijven controlemateriaal. */
export const SURFACE_PROFILES: Record<string, Oppervlakteprofiel> = {
  rij: { glazing: "rowGlazing", shape: 1, slope: 0, window: 13, exponent: 1, doors: 1 },
  half: { glazing: "halfGlazing", shape: 1.02, slope: 0.04, window: 18, exponent: 0.5, doors: 1.05 },
  open: { glazing: "openGlazing", shape: 1, slope: 0.04, window: 22, exponent: 0.75, doors: 1.1 },
  app: { glazing: "appGlazing", shape: 1, slope: 0.02, window: 14, exponent: 0.5, doors: 1.1 },
};

// Elk woningtype krijgt zijn eigen vier factoren in dezelfde tabel, zodat de
// onderhoudspagina van het gereedschap ze op één plek toont.
for (const [type, p] of Object.entries(SURFACE_PROFILES)) {
  DRIVERS[p.glazing] = [
    "Raamaandeel bij 80 m² per niveau",
    "% van vloer",
    p.window,
    0,
    100,
    "Raamopening inclusief kader. De grootte van het niveau bepaalt de schaalcorrectie.",
  ];
  DRIVERS[type + "Shape"] = ["Basisfactor bruto muur", "", p.shape, 0.7, 1.5, "Factor bij gemiddeld 14 m² per ruimte."];
  DRIVERS[type + "Slope"] = [
    "Correctie voor gemiddelde kamergrootte",
    "",
    p.slope,
    0,
    0.2,
    "Toevoeging per verdubbeling ten opzichte van 14 m². Begrensd op één stap naar boven of beneden.",
  ];
  DRIVERS[type + "Exponent"] = [
    "Exponent voor raamoppervlakte",
    "",
    p.exponent,
    0.5,
    1,
    "0,5 schaalt met de gevelmaat. 1 schaalt evenredig met de vloer.",
  ];
  DRIVERS[type + "Doors"] = [
    "Factor voor binnendeuren",
    "",
    p.doors,
    0.5,
    1.5,
    "Vermenigvuldigt het geraamde aantal binnenopeningen. Eén inkom telt apart.",
  ];
}

/** De waarde van een factor voor dit project: een eigen instelling, anders de standaard. */
export function driver(s: { factorOverrides?: Record<string, number> }, k: string): number {
  return s.factorOverrides?.[k] ?? DRIVERS[k][2];
}

/**
 * Het warmteverlies per m³ en per kelvin, als planningsscenario per projecttype.
 *
 * Dit is geen meting van de isolatie: het is wat Vernast veronderstelt zolang de
 * schil niet opgemeten is. Een bewaarde volumefactor blijft daarom expliciet
 * staan, ook de 1,5 uit oudere werkkopieën.
 */
export const HEAT_VOLUME: Record<string, { factor: number; label: string }> = {
  new: { factor: 1.39, label: "nieuwbouw · goede isolatie verondersteld" },
  renov: { factor: 2.55, label: "renovatie · gemiddelde isolatie verondersteld" },
  existing: { factor: 3.48, label: "bestaande woning · zwakke isolatie als voorzichtig scenario" },
  unknown: { factor: 1.5, label: "projecttype onbekend · algemene Vernast-raming" },
};

/** Buitenklimaat per seizoen, als terugval wanneer de werf geen meting aanlevert. */
export const SEASONS: Record<string, { name: string; t: number; rh: number; months: string; report: number }> = {
  winter: { name: "Winter", t: 4.1, rh: 84, months: "dec–feb", report: 1 },
  lente: { name: "Lente", t: 10.5, rh: 71, months: "mrt–mei", report: 2 },
  zomer: { name: "Zomer", t: 17.9, rh: 72, months: "jun–aug", report: 3 },
  herfst: { name: "Herfst", t: 11.2, rh: 81, months: "sep–nov", report: 4 },
};

/** De daglichtreferenties waartegen een openingenstaat gelegd kan worden. */
export const LIGHT_RULES: Record<string, string> = {
  vl: "Vlaanderen · woningkwaliteitsreferentie",
  ant: "Stad Antwerpen · Bouwcode 2024, art. 10",
};
