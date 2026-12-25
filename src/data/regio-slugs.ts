/**
 * De zes regiopagina's, zonder hun inhoud.
 *
 * Ook de plaatsnamen en de speld op de kaart staan hier, niet in `regios.ts`:
 * de homepage-kaart (`V3Regio`) heeft ze nodig, en een import van `regios.ts`
 * sleepte via `REALISATIES` ~200 kB tekst mee naar de homepage (02-11-2026).
 *
 * Dit bestandje wordt door de router (App.tsx) en de footer gelezen, en die
 * zitten in de entry-chunk die élke bezoeker op élke pagina laadt. De prose
 * van de regio's staat daarom apart in `regios.ts`, dat alleen de regiopagina
 * zelf importeert — anders reisde 30 kB Antwerpen-tekst mee naar de checkout.
 *
 * De slugs volgen de zoekopdracht ("bouwdroger huren antwerpen"), niet de
 * bestuurlijke naam: iemand zoekt "limburg", niet "provincie limburg".
 *
 * Brussel staat hier sinds 13-11-2026 bij. Het gewest hoort niet bij een
 * provincie, maar het hoort wel bij het werkgebied, en tot die datum stond het
 * op de homepage en op /sitemap als dode tekst tussen vijf links -- precies de
 * indruk dat we er niet komen. De negentien gemeenten zijn tweetalig; de
 * pagina is Nederlandstalig en noemt de Franse naam erbij waar die anders is,
 * want iemand die "Ixelles" intikt zoekt dezelfde droger als iemand die
 * "Elsene" intikt.
 */
import { registreerPaden } from "../i18n/paden.js";
import type { Taal } from "../i18n/taal.js";

export interface RegioRoute {
  slug: string;
  /** Zoals de provincie in een zin staat: "in Antwerpen", "in Limburg". */
  name: string;
  /** Het pad van de pagina, zonder trailing slash — zoals de hele site. */
  path: string;
  /**
   * De Franse naam, zoals hij in een Franse zin staat: "Anvers", "Flandre
   * orientale", "Liège". Alleen bij de Belgische provincies: de Nederlandse
   * hebben geen Franse pagina (een Waal die in Breda bouwt, is er geen
   * doelgroep voor).
   */
  nameFr?: string;
  /**
   * Het laatste stuk van het Franse pad: `/fr/location-deshumidificateur-<slugFr>`.
   * Bevroren zoals elke slug. Staat hij er, dan bestaat de Franse pagina.
   */
  slugFr?: string;
  /**
   * De Engelse naam: "Antwerp", "East Flanders", "Brussels-Capital Region".
   * Net als `nameFr` alleen bij de Belgische provincies.
   */
  nameEn?: string;
  /**
   * Hoe de provincie in een Engelse zin staat, als de naam alleen niet volstaat:
   * "the province of Antwerp" naast de stad Antwerp, "the Brussels-Capital
   * Region" met lidwoord. Zonder waarde is het de kale `nameEn`.
   */
  zinEn?: string;
  /**
   * Het laatste stuk van het Engelse pad: `/en/dehumidifier-hire-<slugEn>`.
   * Bevroren zoals elke slug.
   */
  slugEn?: string;
  /** Een greep uit de gemeenten — op de regiopagina én op de homepage-kaart. */
  towns: string[];
  /**
   * Positie van de speld op de kaart van **heel Belgie** (homepage).
   *
   * De achtergrond is `belgie-kaart-rood.webp`, het hele land. De percentages
   * stonden hier nog voor een kaart van alleen Vlaanderen, waardoor alle zes
   * de spelden linksboven samendrongen -- Brussel belandde zelfs boven
   * Henegouwen. Ze zijn nu uit de landsgrenzen gerekend (2,54-6,41 OL en
   * 49,50-51,51 NB), met een kleine verschuiving waar twee spelden elkaar
   * anders overlappen.
   */
  pin: { left: string; top: string };
  /**
   * Levering op afspraak in plaats van "binnen 24 uur". Staat aan voor de
   * Nederlandse provincies (over de grens, met andere btw-regels) en sinds
   * 15-11-2026 ook voor de Waalse: daar halen we die termijn niet, en de
   * sitemap zei al dat het "op aanvraag" is. Het sjabloon
   * mag dan geen termijn beloven die de rest van de site tegenspreekt.
   */
  opAanvraag?: boolean;
  /**
   * Toon de kaart van België mét Zeeland, Noord-Brabant en Nederlands
   * Limburg. Op de kaart van alleen België viel de speld van een Nederlandse
   * provincie op de bovenrand, in het niets (15-11-2026).
   */
  metNederland?: boolean;
}

/**
 * De kaart achter de speld. Beide kaarten delen de lengtegraden (2,54-6,41 OL)
 * en de projectie; de grote loopt verder naar het noorden (tot 52,02 NB in
 * plaats van 51,51). `pin.left` blijft dus gelijk en `pin.top` wordt
 * herrekend, zodat de speld op dezelfde plek op de aardbol blijft staan.
 */
export function kaartVoor(route: Pick<RegioRoute, "pin" | "metNederland">) {
  if (!route.metNederland) {
    return { src: "/vernast/belgie-kaart-rood.webp", width: 1200, height: 980, pin: route.pin };
  }
  const top = (0.51 + (parseFloat(route.pin.top) / 100) * 2.01) / 2.52;
  return {
    src: "/vernast/kaart-belgie-nederland-v2.svg",
    width: 1200,
    height: 1228,
    pin: { left: route.pin.left, top: `${(top * 100).toFixed(1)}%` },
  };
}


export const REGIO_ROUTES: RegioRoute[] = [
  {
    slug: "antwerpen",
    name: "Antwerpen",
    nameFr: "Anvers",
    slugFr: "anvers",
    nameEn: "Antwerp",
    zinEn: "the province of Antwerp",
    slugEn: "antwerp",
    path: "/bouwdroger-huren-antwerpen",
    towns: [
      "Antwerpen", "Aartselaar", "Mechelen", "Turnhout", "Lier", "Boom", "Kontich", "Geel", "Mol",
      "Herentals", "Heist-op-den-Berg", "Brasschaat", "Schoten", "Wilrijk", "Edegem", "Duffel",
      "Mortsel",
    ],
    pin: { left: "57%", top: "12%" },
  },
  {
    slug: "oost-vlaanderen",
    name: "Oost-Vlaanderen",
    nameFr: "Flandre orientale",
    slugFr: "flandre-orientale",
    nameEn: "East Flanders",
    slugEn: "east-flanders",
    path: "/bouwdroger-huren-oost-vlaanderen",
    towns: [
      "Gent", "Aalst", "Sint-Niklaas", "Dendermonde", "Lokeren", "Wetteren", "Deinze", "Eeklo",
      "Ninove", "Geraardsbergen", "Oudenaarde", "Ronse", "Zottegem", "Temse", "Beveren", "Zelzate",
    ],
    pin: { left: "34%", top: "20%" },
  },
  {
    slug: "vlaams-brabant",
    name: "Vlaams-Brabant",
    nameFr: "Brabant flamand",
    slugFr: "brabant-flamand",
    nameEn: "Flemish Brabant",
    slugEn: "flemish-brabant",
    path: "/bouwdroger-huren-vlaams-brabant",
    towns: [
      "Leuven", "Vilvoorde", "Halle", "Aarschot", "Tienen", "Zaventem", "Dilbeek", "Grimbergen",
      "Diest", "Asse", "Overijse", "Tervuren", "Machelen", "Beersel", "Sint-Pieters-Leeuw", "Haacht",
    ],
    pin: { left: "58%", top: "32%" },
  },
  {
    slug: "brussel",
    name: "Brussel",
    nameFr: "Bruxelles",
    slugFr: "bruxelles",
    nameEn: "Brussels-Capital Region",
    zinEn: "the Brussels-Capital Region",
    slugEn: "brussels",
    path: "/bouwdroger-huren-brussel",
    towns: [
      "Brussel", "Schaarbeek", "Elsene", "Anderlecht", "Sint-Gillis", "Sint-Jans-Molenbeek",
      "Etterbeek", "Jette", "Vorst", "Ukkel", "Evere", "Oudergem", "Sint-Lambrechts-Woluwe",
      "Sint-Pieters-Woluwe", "Watermaal-Bosvoorde", "Ganshoren", "Koekelberg",
      "Sint-Agatha-Berchem", "Sint-Joost-ten-Node",
    ],
    /*
      Brussel ligt midden in Vlaams-Brabant, dus de twee spelden kunnen niet
      allebei exact staan zonder over elkaar te vallen. Deze staat net ten
      zuidwesten van die van de provincie, in de richting van Halle. Stond
      eerder hardgecodeerd in `V3Regio`; nu de gewestpagina bestaat hoort hij
      hier, bij de vijf andere.
    */
    pin: { left: "43%", top: "41%" },
  },
  {
    slug: "west-vlaanderen",
    name: "West-Vlaanderen",
    nameFr: "Flandre occidentale",
    slugFr: "flandre-occidentale",
    nameEn: "West Flanders",
    slugEn: "west-flanders",
    path: "/bouwdroger-huren-west-vlaanderen",
    towns: [
      "Brugge", "Kortrijk", "Oostende", "Roeselare", "Ieper", "Waregem", "Knokke-Heist", "Veurne",
      "Torhout", "Menen", "Izegem", "Diksmuide", "Blankenberge", "Poperinge", "Tielt", "Harelbeke",
    ],
    pin: { left: "15%", top: "30%" },
  },
  {
    slug: "limburg",
    name: "Limburg",
    nameFr: "Limbourg",
    slugFr: "limbourg",
    nameEn: "Limburg",
    slugEn: "limburg",
    path: "/bouwdroger-huren-limburg",
    towns: [
      "Hasselt", "Genk", "Sint-Truiden", "Tongeren", "Beringen", "Lommel", "Bilzen", "Maasmechelen",
      "Houthalen", "Heusden-Zolder", "Diepenbeek", "Bree", "Peer", "Maaseik", "Lanaken",
      "Leopoldsburg",
    ],
    pin: { left: "76%", top: "23%" },
  },
  /*
    De eerste Waalse provincie, sinds 15-11-2026. Ze ligt dichter bij ons
    magazijn dan het Maasland: Waterloo en Waver zitten op een klein uur over
    de ring. De namen staan hier in het Nederlands, zoals de rest van de site;
    de Franse naam hangt via `ookVoor` aan elke gemeentepagina.

    De speld staat ten zuidoosten van die van Brussel, op Ottignies, het
    midden van de provincie (4,57 OL, 50,67 NB in de grenzen hierboven).
  */
  {
    slug: "waals-brabant",
    name: "Waals-Brabant",
    nameFr: "Brabant wallon",
    slugFr: "brabant-wallon",
    nameEn: "Walloon Brabant",
    slugEn: "walloon-brabant",
    path: "/bouwdroger-huren-waals-brabant",
    opAanvraag: true,
    towns: [
      "Waver", "Nijvel", "Eigenbrakel", "Waterloo", "Ottignies-Louvain-la-Neuve", "Tubeke",
      "Rixensart", "Lasne", "Terhulpen", "Genepiën", "Geldenaken", "Perwijs",
      "Court-Saint-Étienne", "Villers-la-Ville", "Graven", "Chaumont-Gistoux",
    ],
    pin: { left: "53%", top: "44%" },
  },
  /*
    Henegouwen, sinds 15-11-2026. De speld staat tussen Bergen en Charleroi
    (4,0 OL, 50,45 NB), het zwaartepunt van de provincie.
  */
  {
    slug: "henegouwen",
    name: "Henegouwen",
    nameFr: "Hainaut",
    slugFr: "hainaut",
    nameEn: "Hainaut",
    slugEn: "hainaut",
    path: "/bouwdroger-huren-henegouwen",
    opAanvraag: true,
    towns: [
      "Charleroi", "Bergen", "Doornik", "La Louvière", "Moeskroen", "Aat", "Edingen", "Zinnik",
      "'s-Gravenbrakel", "Binche", "Lessen", "Komen-Waasten", "Fleurus", "Châtelet", "Thuin",
      "Saint-Ghislain",
    ],
    pin: { left: "38%", top: "54%" },
  },
  /*
    Namen, sinds 15-11-2026. De speld staat tussen Namen en Dinant
    (4,8 OL, 50,25 NB).
  */
  {
    slug: "namen",
    name: "Namen",
    nameFr: "Namur",
    slugFr: "namur",
    nameEn: "Namur",
    zinEn: "the province of Namur",
    slugEn: "namur",
    path: "/bouwdroger-huren-namen",
    opAanvraag: true,
    towns: ["Namen", "Gembloers", "Dinant", "Andenne", "Sambreville", "Ciney", "Éghezée", "Jemeppe-sur-Sambre", "Rochefort", "Walcourt", "Philippeville", "Couvin", "Fosses-la-Ville", "Profondeville", "Florennes", "Yvoir"],
    pin: { left: "58%", top: "63%" },
  },
  /*
    De Belgische provincie Luxemburg, sinds 15-11-2026: onze verste ritten. De
    speld staat bij Libramont (5,0 OL, 49,9 NB).
  */
  {
    slug: "luxemburg",
    name: "Luxemburg",
    nameFr: "Luxembourg",
    slugFr: "luxembourg",
    nameEn: "Luxembourg",
    zinEn: "the province of Luxembourg",
    slugEn: "luxembourg",
    path: "/bouwdroger-huren-luxemburg",
    opAanvraag: true,
    towns: ["Aarlen", "Bastenaken", "Marche-en-Famenne", "Libramont-Chevigny", "Virton", "Durbuy", "Bouillon", "Neufchâteau", "Saint-Hubert", "Vielsalm", "Houffalize", "La Roche-en-Ardenne", "Bertrix", "Aubange", "Florenville", "Habay"],
    pin: { left: "62%", top: "80%" },
  },
  /*
    Luik, sinds 15-11-2026. De speld staat op Luik (5,6 OL, 50,5 NB).
  */
  {
    slug: "luik",
    name: "Luik",
    nameFr: "Liège",
    slugFr: "liege",
    nameEn: "Liège",
    zinEn: "the province of Liège",
    slugEn: "liege",
    path: "/bouwdroger-huren-luik",
    opAanvraag: true,
    towns: ["Luik", "Verviers", "Seraing", "Herstal", "Hoei", "Eupen", "Borgworm", "Hannuit", "Wezet", "Spa", "Malmedy", "Ans", "Flémalle", "Sankt Vith", "Aywaille", "Chaudfontaine"],
    pin: { left: "80%", top: "52%" },
  },
  /*
    Noord-Brabant, de eerste Nederlandse provincie met een pagina (15-11-2026).
    De speld valt net boven de Belgische grens, tussen Breda en Tilburg.
  */
  {
    slug: "noord-brabant",
    name: "Noord-Brabant",
    path: "/bouwdroger-huren-noord-brabant",
    opAanvraag: true,
    metNederland: true,
    towns: ["Breda", "Eindhoven", "Tilburg", "'s-Hertogenbosch", "Bergen op Zoom", "Roosendaal", "Helmond", "Oss", "Oosterhout", "Etten-Leur", "Waalwijk", "Veldhoven", "Woensdrecht", "Zundert", "Valkenswaard", "Meierijstad"],
    pin: { left: "57%", top: "4%" },
  },
  /*
    Zeeland, sinds 15-11-2026. De speld staat boven Zeeuws-Vlaanderen.
  */
  {
    slug: "zeeland",
    name: "Zeeland",
    path: "/bouwdroger-huren-zeeland",
    opAanvraag: true,
    metNederland: true,
    towns: ["Middelburg", "Vlissingen", "Goes", "Terneuzen", "Hulst", "Sluis", "Tholen", "Schouwen-Duiveland", "Veere", "Reimerswaal", "Borsele", "Kapelle", "Noord-Beveland"],
    pin: { left: "33%", top: "4%" },
  },
  /*
    Nederlands Limburg, sinds 15-11-2026. De speld staat op de Maas tussen
    Roermond en Maastricht, oostelijk van die van het Belgische Limburg.
  */
  {
    slug: "nederlands-limburg",
    name: "Nederlands Limburg",
    path: "/bouwdroger-huren-nederlands-limburg",
    opAanvraag: true,
    metNederland: true,
    towns: ["Maastricht", "Venlo", "Roermond", "Heerlen", "Sittard-Geleen", "Weert", "Kerkrade", "Venray", "Valkenburg aan de Geul", "Echt-Susteren", "Landgraaf", "Brunssum", "Eijsden-Margraten", "Gulpen-Wittem", "Vaals", "Meerssen"],
    pin: { left: "86%", top: "30%" },
  },
];

/**
 * Het Franse pad van een provincie, zonder taalprefix, of `null` zonder Franse
 * pagina.
 *
 * "location-deshumidificateur" en niet een vertaling van "bouwdroger huren"
 * woord voor woord: dat is wat een Franstalige intikt. Dezelfde stam als
 * /fr/location-deshumidificateur in `i18n/paden.ts`. De botsing tussen
 * provincie en stad (Antwerpen, Namen, Luik) lost het Frans op zoals het
 * Nederlands: de stad krijgt `-ville`, zie `gemeente-slugs.ts`.
 */
export function regioPadFr(route: Pick<RegioRoute, "slugFr">): string | null {
  return route.slugFr ? `/location-deshumidificateur-${route.slugFr}` : null;
}

/**
 * Het Engelse pad van een provincie, zonder taalprefix, of `null` zonder
 * Engelse pagina.
 *
 * "dehumidifier-hire", dezelfde stam als /en/dehumidifier-hire in
 * `i18n/paden.ts`: wie in het Engels zoekt, tikt "dehumidifier hire Ghent",
 * niet "construction dryer rental". De botsing tussen provincie en stad lost
 * het Engels op zoals het Frans: de stad krijgt `-city`, zie
 * `gemeente-slugs.ts`.
 */
export function regioPadEn(route: Pick<RegioRoute, "slugEn">): string | null {
  return route.slugEn ? `/dehumidifier-hire-${route.slugEn}` : null;
}

/** De naam van een provincie in de taal van de pagina; zonder vertaling de Nederlandse. */
export function regioNaamIn(route: RegioRoute, taal: Taal): string {
  if (taal === "fr") return route.nameFr ?? route.name;
  if (taal === "en") return route.nameEn ?? route.name;
  return route.name;
}

/**
 * "in the province of Antwerp", "in East Flanders", "in the Brussels-Capital
 * Region": een provincie na een voorzetsel in een Engelse zin. Bij Antwerpen,
 * Namen, Luik en Luxemburg staat "the province of" erbij (`zinEn`), anders
 * leest "in Antwerp" als de stad en "in Luxembourg" als het groothertogdom.
 */
export function regioInEn(route: Pick<RegioRoute, "name" | "nameEn" | "zinEn">): string {
  return `in ${route.zinEn ?? route.nameEn ?? route.name}`;
}

/*
  De Franse en Engelse provinciepaden in de padentabel. Hier en niet in
  `i18n/paden.ts`, zodat die module niets van provincies hoeft te weten;
  App.tsx importeert dit bestand al, dus de registratie is gebeurd voor de
  routes opgebouwd worden. Een leeg pad betekent: in die taal geen pagina.
*/
registreerPaden(
  Object.fromEntries(
    REGIO_ROUTES.flatMap((r) => {
      const fr = regioPadFr(r) ?? "";
      const en = regioPadEn(r) ?? "";
      return fr || en ? [[r.path, { fr, en }]] : [];
    }),
  ),
);

/**
 * De provinciepagina's die Google in het Nederlands mag indexeren: de vijf
 * Vlaamse provincies en Brussel, het werkgebied waar de klikken vandaan komen.
 *
 * Dezelfde ingreep als `GEMEENTEN_IN_INDEX` in `gemeente-slugs.ts` (14-12-2026).
 * Een Nederlandstalige pagina over Henegouwen of Zeeland trekt geen zoeker en
 * telt wel mee in de crawltijd. De Franse en Engelse provinciepagina's blijven
 * zoals ze zijn: daar is "location déshumidificateur Liège" wél de zoekopdracht.
 */
export const REGIOS_IN_INDEX: ReadonlySet<string> = new Set([
  "antwerpen", "oost-vlaanderen", "vlaams-brabant", "west-vlaanderen", "limburg", "brussel",
]);

/** Of deze provinciepagina in deze taal geïndexeerd mag worden. */
export function regioInIndex(slug: string, taal: Taal): boolean {
  return taal !== "nl" || REGIOS_IN_INDEX.has(slug);
}

export const REGIO_BY_PATH: Record<string, RegioRoute> = Object.fromEntries(
  REGIO_ROUTES.map((r) => [r.path, r])
);
