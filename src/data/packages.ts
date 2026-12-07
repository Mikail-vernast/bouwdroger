import { TARIEVEN } from "./tarieven.js";
import { CALC_PAKKETTEN } from "./calcPakketten.data.js";
import type { ImageRule } from "./verhuur.js";

export type BuildingSize = "100" | "140" | "180" | "220" | "260" | "300";
export type DryingType = "pleisterwerk" | "chape" | "beide" | "waterschade";
export type PlasterThickness = "1" | "2" | "3";
export type ScreedThickness = "5" | "6" | "7";
export type HeatingOption = "ja" | "nee";

export interface EquipmentItem {
  name: string;
  type: string;
  count: number;
  specs: Record<string, string>;
  /**
   * Een toestel dat pas meegaat als de klant erom vraagt, en dus niet in het
   * pakkettarief zit.
   *
   * Gebeurt met de kachels: stap 4 van de calculator vraagt of de klant zelf
   * verwarmt, en pas bij "Nee, voeg kachels toe" horen ze erbij — tegen
   * meerprijs, zoals elk toestel dat iemand bovenop een pakket zet. Ontbreekt de
   * vlag, dan hoort het toestel gewoon bij het pakket.
   */
  optional?: boolean;
}

export interface Package {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  equipment: EquipmentItem[];
  pricePerTwoWeeks: number;
  pricePerDay: number;
  category: string;
  sizeLabel: string;
  includes: string[];
  /**
   * De fotogalerij, beheerd in het Vernast-portaal. Leeg zolang er nog geen
   * tarieven mét galerij gepubliceerd zijn; de pakketpagina valt dan terug op
   * haar eigen lijst per categorie.
   */
  images: string[];
  /**
   * Een andere hoofdfoto zodra de samenstelling afwijkt: de eerste passende
   * regel wint. Bestaat omdat de banners hun tellingen ín het beeld dragen —
   * komen er kachels bij, dan klopt de standaardfoto niet meer.
   */
  imgRules: ImageRule[];
  /**
   * De sleutels waarop de calculator een pakket opzoekt: oppervlakte, werksoort
   * en materiaaldikte. Optioneel in het type omdat een oudere momentopname ze
   * kan missen; de calculator draait er volledig op, dus zonder deze velden
   * valt er niets te kiezen.
   */
  sqm?: number;
  workType?: WorkType;
  /** null bij "beide" en waterschade: die kennen geen dikte. */
  thicknessCm?: number | null;
  /**
   * De huurtermijn in weken. Volgt uit de materiaaldikte — chape 5/6/7 cm loopt
   * 2/3/4 weken — en is dus geen keuze van de klant.
   */
  rentalWeeks?: number;
  /**
   * Waar het pakket vandaan komt. "vast" = de 64 pakketten van de shop
   * (bouwdroger_fixed_packages); "calc" = uitgerekend door Calculator 2.0
   * (bouwdroger_calc_packages), met een huurtermijn in dagen. Ontbreekt bij
   * de vaste pakketten.
   */
  source?: "vast" | "calc";
  /** Calculator-pakket: de huurtermijn in dagen (exacte droogtijd, naar boven afgerond). */
  rentalDays?: number;
  /** Calculator-pakket: de pakketprijs excl. btw, zoals de calculator hem gaf. */
  totalPrice?: number;
  /** Calculator-pakket: verwarmt de woning zelf (20 °C)? */
  heated?: boolean;
  /** Calculator-pakket: beide diktes, ook bij "beide". */
  chapeCm?: number | null;
  pleisterCm?: number | null;
  /** Calculator-pakket: wat de pakketbouwer uitrekende, voor de pakketpagina. */
  calc?: {
    exactDays: number;
    rhStart: number;
    powerKw: number;
    waterL: number;
    energyKwh: number;
    heaterTemp: number | null;
  };
}

/** Werksoorten zoals het portaal ze kent. `pleister`, niet `pleisterwerk`. */
export type WorkType = "chape" | "pleister" | "beide" | "waterschade";

/**
 * Het stuk van de titel dat deze variant onderscheidt van de pakketten voor
 * dezelfde woninggrootte — meestal de laagdikte. Pakketten die als enige voor
 * hun oppervlakte bestaan hebben zo'n onderscheid niet nodig.
 */
function variantLabel(pkg: Package): string | null {
  const parts = pkg.title.split("–").map((part) => part.trim());
  return parts.length > 2 ? parts[parts.length - 1] : null;
}

/**
 * De paginatitel van een pakket. Moet de variant benoemen: drie pakketten voor
 * dezelfde woning verschillen enkel in laagdikte, en zonder dat onderscheid
 * mikken drie pagina's op precies dezelfde zoekopdracht.
 */
export function packageMetaTitle(pkg: Package): string {
  /* Calculator-pakket: "Gebouw tot 140 m², chape 6 cm en pleisterwerk 2 cm, verwarmd" — alles na de maat is de variant. */
  if (pkg.source === "calc") {
    const variant = pkg.title.split(", ").slice(1).join(", ");
    return `${pkg.shortTitle} · ${variant}, droogpakket huren`;
  }
  const variant = variantLabel(pkg);
  return variant
    ? `${pkg.shortTitle} · ${variant.toLowerCase()}, droogpakket huren`
    : `${pkg.shortTitle}, droogpakket huren`;
}

/**
 * "2× small droger, 1× axiaal ventilator" — kort genoeg om samen met prijs en
 * leveringsvoorwaarden binnen een meta description van 160 tekens te blijven.
 */
export function equipmentSummary(pkg: Package): string {
  return pkg.equipment
    .map((item) => `${item.count}× ${item.name.toLowerCase().replace("bouwdroger", "droger")}`)
    .join(", ");
}

// Equipment templates
const smallDroger: (count: number) => EquipmentItem = (count) => ({
  name: "Small Bouwdroger",
  type: "bouwdroger",
  count,
  specs: {
    "Capaciteit": "26L/dag",
    "Vermogen": "560W",
    "Bereik": "tot 50m²",
    "Gewicht": "32 kg",
    "Geluidsniveau": "52 dB",
  },
});

const largeDroger: (count: number) => EquipmentItem = (count) => ({
  name: "Large Bouwdroger",
  type: "bouwdroger",
  count,
  specs: {
    "Capaciteit": "50L/dag",
    "Vermogen": "900W",
    "Bereik": "tot 100m²",
    "Gewicht": "52 kg",
    "Geluidsniveau": "56 dB",
  },
});

const axiaalVentilator: (count: number) => EquipmentItem = (count) => ({
  name: "Axiaal Ventilator",
  type: "ventilator",
  count,
  specs: {
    "Luchtdebiet": "3.900 m³/uur",
    "Vermogen": "245W",
    "Diameter": "400mm",
    "Gewicht": "15 kg",
  },
});

const kachel: (count: number) => EquipmentItem = (count) => ({
  name: "Elektrische Kachel",
  type: "kachel",
  count,
  specs: {
    "Vermogen": "3kW",
    "Thermostaat": "Ja",
    "Bereik": "tot 40m²",
    "Gewicht": "10 kg",
  },
});

/** Leest een optioneel veld uit de momentopname; oudere versies missen ze. */
function optioneel<T>(p: unknown, key: string): T | undefined {
  const waarde = (p as Record<string, unknown>)[key];
  return waarde === undefined || waarde === null ? undefined : (waarde as T);
}

/**
 * De kant-en-klare pakketten komen sinds 2026-08-07 uit het portaal (tab
 * Pakketten). Ze stonden hier als letterlijke lijst; elke prijswijziging vroeg
 * toen een codewijziging en een deploy.
 *
 * De toestellijst komt mee uit de momentopname, inclusief de specs die de
 * pakketpagina toont.
 */
interface VastPakketBron {
  readonly id: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly description: string;
  readonly category: string;
  readonly sizeLabel: string;
  readonly pricePerTwoWeeks: number | string;
  readonly pricePerDay: number | string;
  readonly equipment: readonly {
    readonly name: string;
    readonly type: string;
    readonly count: number | string;
    readonly specs: Readonly<Record<string, string>>;
    readonly optional?: boolean;
  }[];
  readonly includes: readonly string[];
}

/*
  Expliciet getypt: zijn alle vaste pakketten uit, dan schrijft fetch-tarieven
  `"fixed": []` met `as const`, en dat leest TypeScript als een lijst die
  nooit iets bevat — elk veld hieronder werd dan een typefout.
*/
const VASTE_BRON: readonly VastPakketBron[] = TARIEVEN.fixed as readonly VastPakketBron[];

const allPackages: Package[] = VASTE_BRON.map((p) => ({
  id: p.id,
  title: p.title,
  shortTitle: p.shortTitle,
  description: p.description,
  category: p.category,
  sizeLabel: p.sizeLabel,
  pricePerTwoWeeks: Number(p.pricePerTwoWeeks),
  pricePerDay: Number(p.pricePerDay),
  equipment: p.equipment.map((e) => ({
    name: e.name,
    type: e.type,
    count: Number(e.count),
    specs: { ...e.specs },
    optional: e.optional === true,
  })),
  includes: [...p.includes],
  images: [...(((p as { images?: readonly string[] }).images) ?? [])],
  imgRules: [...(((p as { imgRules?: readonly ImageRule[] }).imgRules) ?? [])],
  sqm: optioneel<number>(p, "sqm"),
  workType: optioneel<WorkType>(p, "workType"),
  thicknessCm: optioneel<number>(p, "thicknessCm") ?? null,
  rentalWeeks: optioneel<number>(p, "rentalWeeks"),
}));

/**
 * De kolommen van src/data/calcPakketten.data.ts, in volgorde. Dezelfde lijst
 * staat in scripts/fetch-tarieven.mjs — hou ze gelijk.
 */
export const CALC_KOLOMMEN = [
  "id", "title", "workType", "sqm", "chapeCm", "pleisterCm", "heated",
  "boost", "performance", "fans", "heaters", "heaterTemp", "rentalDays", "exactDays",
  "rhStart", "pricePerDay", "totalPrice", "powerKw", "waterL", "energyKwh", "image",
] as const;
type CalcKolom = (typeof CALC_KOLOMMEN)[number];
export type CalcRij = readonly (string | number | boolean | null)[];

/** De specs van een toestel zoals de vaste pakketten ze tonen, zodat beide er hetzelfde uitzien. */
function specsVan(type: string, model: string, terugval: Record<string, string>): Record<string, string> {
  for (const p of allPackages)
    for (const e of p.equipment)
      if (e.type === type && e.specs.Model === model) return { ...e.specs };
  return terugval;
}
const CATEGORIE: Record<string, string> = {
  chape: "Chape drogen", pleister: "Pleisterwerk drogen", beide: "Pleisterwerk + chape drogen",
};
const BESCHRIJVING: Record<string, string> = {
  chape: "Chape drogen tot een veilige restvochtigheid, klaar voor vloerafwerking.",
  pleister: "Pleisterwerk drogen zodat schilderwerk en afwerking veilig kunnen starten.",
  beide: "Muren en vloer in één keer drogen, pleisterwerk en chape samen.",
};

/** Eén rij uit calcPakketten.data.ts als pakket, in dezelfde vorm als de vaste. */
export function calcPakketUitRij(rij: CalcRij): Package {
  const v = (k: CalcKolom) => rij[CALC_KOLOMMEN.indexOf(k)];
  const n = (k: CalcKolom) => Number(v(k));
  const nul = (k: CalcKolom) => (v(k) === null || v(k) === undefined ? null : Number(v(k)));
  const workType = String(v("workType")) as WorkType;
  const sqm = n("sqm"), boost = n("boost"), performance = n("performance"), fans = n("fans"), heaters = n("heaters");
  const chapeCm = nul("chapeCm"), pleisterCm = nul("pleisterCm");
  const equipment: EquipmentItem[] = [];
  if (boost) equipment.push({ name: "Boost", type: "bouwdroger", count: boost,
    specs: specsVan("bouwdroger", "TTK-170", { Model: "TTK-170", Bereik: "tot 250 m³", Capaciteit: "50L/dag" }) });
  if (performance) equipment.push({ name: "Performance", type: "bouwdroger", count: performance,
    specs: specsVan("bouwdroger", "TTK-350", { Model: "TTK-350", Bereik: "tot 450 m³", Capaciteit: "80L/dag" }) });
  if (fans) equipment.push({ name: "Highflow", type: "ventilator", count: fans,
    specs: specsVan("ventilator", "TTV-4500", { Model: "TTV-4500", Standen: "3", Luchtdebiet: "5.300 m³/uur" }) });
  /* De pakketbouwer kiest de kachels zelf omdat ze tijd winnen: ze zitten in het pakket, niet als optie. */
  if (heaters) equipment.push({ name: "Elektrische kachel", type: "kachel", count: heaters,
    specs: { Vermogen: "3,30 kW", Thermostaat: "ingebouwd" } });
  /*
    De pakketfoto komt uit het portaal (image_path, in Storage onder
    bouwdroger-fotos/calc/), net als bij de vaste pakketten. Zonder foto valt
    beeldbron() terug op een neutraal beeld zonder aantallen.
  */
  const foto = typeof v("image") === "string" && v("image") !== "" ? String(v("image")) : null;
  const rentalDays = n("rentalDays");
  return {
    id: String(v("id")),
    title: String(v("title")),
    shortTitle: `${CATEGORIE[workType]?.replace(" drogen", "") ?? "Droogpakket"} ${sqm} m²`,
    description: BESCHRIJVING[workType] ?? "",
    category: CATEGORIE[workType] ?? "Droogpakket",
    sizeLabel: `Gebouw tot ${sqm} m²`,
    pricePerDay: n("pricePerDay"),
    pricePerTwoWeeks: Math.round(n("pricePerDay") * 14 * 100) / 100,
    equipment,
    includes: [
      "Levering en installatie binnen 24 uur",
      "Plaatsing op de juiste posities door onze techniekers",
      "Voor- en nameting van de restvochtigheid",
      "Ophaling na afloop van de huurperiode",
    ],
    images: foto ? [foto] : [],
    imgRules: [],
    sqm,
    workType,
    thicknessCm: workType === "chape" ? chapeCm : workType === "pleister" ? pleisterCm : null,
    rentalWeeks: Math.ceil(rentalDays / 7),
    source: "calc",
    rentalDays,
    totalPrice: n("totalPrice"),
    heated: v("heated") === true,
    chapeCm,
    pleisterCm,
    calc: {
      exactDays: n("exactDays"), rhStart: n("rhStart"), powerKw: n("powerKw"),
      waterL: n("waterL"), energyKwh: n("energyKwh"), heaterTemp: nul("heaterTemp"),
    },
  };
}

/**
 * De calculator-pakketten die in het portaal actief staan. Ze staan bewust
 * apart van `allPackages`: de vaste catalogus bepaalt welke maten en diktes de
 * calculator en de simulator aanbieden (`packageSizes`, `packageThicknesses`),
 * en `findPackage` mag nooit een calculator-pakket teruggeven in plaats van het
 * vaste pakket dat een klant al jaren krijgt.
 */
const calcPackages: Package[] = CALC_PAKKETTEN.map(calcPakketUitRij);
const calcPerId = new Map(calcPackages.map((p) => [p.id, p]));

export function getPackageById(id: string): Package | undefined {
  return allPackages.find((p) => p.id === id) ?? calcPerId.get(id);
}

/** Alleen de calculator-pakketten. Leeg zolang er in het portaal geen enkel actief staat. */
export function getCalcPackages(): Package[] {
  return calcPackages;
}

/**
 * Het calculator-pakket voor een woning, of `undefined`. Exact, zonder
 * dichtstbijzijnde: dezelfde reden als bij `findPackage`.
 */
export function findCalcPackage(
  sqm: number,
  workType: WorkType,
  chapeCm: number | null,
  pleisterCm: number | null,
  heated: boolean,
): Package | undefined {
  return calcPackages.find(
    (p) =>
      p.sqm === sqm &&
      p.workType === workType &&
      p.heated === heated &&
      (p.chapeCm ?? null) === (workType === "pleister" ? null : chapeCm) &&
      (p.pleisterCm ?? null) === (workType === "chape" ? null : pleisterCm),
  );
}

/**
 * Het calculator-pakket voor een woning, of naar boven afgerond op de laagdikte
 * als die exacte dikte geen pakket heeft.
 *
 * Chape + pleister bestaat alleen voor hele centimeters (chape 4–8 × pleister
 * 1–3), terwijl de calculator per halve centimeter vraagt: zonder afronding had
 * maar 15 van de 88 combinaties een pakket. Naar boven is veilig — een dikkere
 * laag geeft meer toestellen of meer dagen, nooit te weinig capaciteit. Naar
 * beneden afronden doen we nooit (zie `findPackage`). Bestaat er niets dikker,
 * dan `undefined`: dat is maatwerk.
 */
export function findCalcPackageNaarBoven(
  sqm: number,
  workType: WorkType,
  chapeCm: number | null,
  pleisterCm: number | null,
  heated: boolean,
): Package | undefined {
  const exact = findCalcPackage(sqm, workType, chapeCm, pleisterCm, heated);
  if (exact) return exact;
  const c = workType === "pleister" ? null : chapeCm;
  const pl = workType === "chape" ? null : pleisterCm;
  return calcPackages
    .filter(
      (p) =>
        p.sqm === sqm &&
        p.workType === workType &&
        p.heated === heated &&
        (c === null || (p.chapeCm ?? -1) >= c) &&
        (pl === null || (p.pleisterCm ?? -1) >= pl),
    )
    .sort((a, b) => (a.chapeCm ?? 0) - (b.chapeCm ?? 0) || (a.pleisterCm ?? 0) - (b.pleisterCm ?? 0))[0];
}

/**
 * De catalogus, gegroepeerd zoals de calculator ze bevraagt.
 *
 * Alles hieronder wordt uit de pakketten zelf afgeleid in plaats van uit een
 * lijst constanten. Dat is het hele punt: de shop bepaalt welke maten en diktes
 * er bestaan, dus mag de calculator er geen enkele aanbieden die er niet is.
 * Stond hier een vaste lijst, dan liep die weer uiteen — zo verkocht de shop
 * chape tot 7 cm terwijl de liniaal 8 cm aanbood, en bestond er voor die vraag
 * dus geen pakket.
 */
const metSleutels = allPackages.filter(
  (p) => p.sqm !== undefined && p.workType !== undefined,
);

/**
 * Staat er in het portaal geen enkel vast pakket aan, dan zijn de
 * calculator-pakketten de catalogus (keuze Brent 07-12-2026: alle 64 vaste
 * pakketten uit). Maten, diktes en droogtijden komen dan uit die pakketten.
 * Zolang er wél vaste pakketten zijn, blijft alles bij de vaste catalogus —
 * precies zoals vóór de calculator-pakketten.
 */
export function alleenCalculatorPakketten(): boolean {
  return allPackages.length === 0 && calcPackages.length > 0;
}

const oplopend = (xs: number[]) => [...new Set(xs)].sort((a, b) => a - b);

/** De oppervlaktes waarvoor pakketten bestaan, oplopend. */
export function packageSizes(): number[] {
  const bron = alleenCalculatorPakketten() ? calcPackages : metSleutels;
  return oplopend(bron.map((p) => p.sqm as number));
}

/**
 * De diktes die voor deze werksoort bestaan, oplopend. Leeg bij "beide" en
 * waterschade — daar hangt het pakket alleen aan de oppervlakte.
 */
export function packageThicknesses(workType: WorkType): number[] {
  if (alleenCalculatorPakketten()) {
    const laag = workType === "chape" ? "chapeCm" : workType === "pleister" ? "pleisterCm" : null;
    if (!laag) return [];
    return oplopend(
      calcPackages
        .filter((p) => p.workType === workType && typeof p[laag] === "number")
        .map((p) => p[laag] as number),
    );
  }
  const uit = metSleutels
    .filter((p) => p.workType === workType && typeof p.thicknessCm === "number")
    .map((p) => p.thicknessCm as number);
  return oplopend(uit);
}

/**
 * Het pakket voor een antwoordcombinatie, of `undefined` als het niet bestaat.
 *
 * Geeft bewust niets terug in plaats van het dichtstbijzijnde pakket: een klant
 * die 7 cm chape opgeeft en stilzwijgend het pakket van 5 cm krijgt, huurt te
 * weinig capaciteit voor te kort. De oproeper hoort met een lege uitkomst om te
 * gaan, niet wij met een gok.
 */
export function findPackage(
  sqm: number,
  workType: WorkType,
  thicknessCm: number | null,
): Package | undefined {
  return metSleutels.find(
    (p) =>
      p.sqm === sqm &&
      p.workType === workType &&
      (thicknessCm === null
        ? p.thicknessCm === null
        : p.thicknessCm === thicknessCm),
  );
}

/** De oude vragenreeks van `/levering`, nu op dezelfde catalogus. */
export function getPackageByAnswers(
  size: BuildingSize,
  dryingType: DryingType,
  plasterThickness: PlasterThickness | null,
  screedThickness: ScreedThickness | null,
  // Verwarming bepaalt het pakket niet meer: de shop kent geen enkel
  // verwarmingspakket, kachels zijn daar een los toestel.
  _heating: HeatingOption,
): Package | undefined {
  const sqm = Number(size);
  if (dryingType === "waterschade") return findPackage(sqm, "waterschade", null);
  if (dryingType === "beide") return findPackage(sqm, "beide", null);
  if (dryingType === "pleisterwerk") {
    return findPackage(sqm, "pleister", Number(plasterThickness || "2"));
  }
  if (dryingType === "chape") {
    return findPackage(sqm, "chape", Number(screedThickness || "6"));
  }
  return undefined;
}

/** De vaste pakketten van de shop. */
export function getFixedPackages(): Package[] {
  return allPackages;
}

/** Alle pakketten met een eigen pagina: de vaste én de actieve calculator-pakketten. */
export function getAllPackages(): Package[] {
  return [...allPackages, ...calcPackages];
}
