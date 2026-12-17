import { useTaal } from "@/i18n/useTaal";
import type { Taal } from "@/i18n/taal";
import { SEO_FR } from "./seo.fr";
import { SEO_EN } from "./seo.en";
/**
 * Titel en beschrijving per route, op één plek.
 *
 * Eén pagina = één zoekintentie. Door ze hier naast elkaar te zetten is meteen
 * zichtbaar wanneer twee pagina's op dezelfde zoekopdracht mikken; dat is de
 * enige manier om kannibalisatie voor te blijven.
 *
 * Richtlijn: titel 50–60 tekens met het belangrijkste begrip vooraan,
 * beschrijving 120–160 tekens die eerlijk zegt wat de pagina biedt.
 */
export interface SeoEntry {
  title: string;
  description: string;
  /** Pagina's zonder zoekwaarde: bevestigingen, checkout-stappen, 404. */
  noindex?: boolean;
}

export const SEO = {
  home: {
    title: "Bouwdroger huren in Vlaanderen - morgen geleverd | Vernast",
    /*
      "Binnen 24 uur in heel Vlaanderen" stond hier terwijl Brugge en Ieper op
      ruim honderd kilometer liggen en daar een transportvergoeding geldt. De
      belofte is nu wat ze altijd al was in de buurt van het magazijn, met de
      afstand er eerlijk naast.
    */
    description:
      "Bereken welke bouwdroger u nodig heeft en boek meteen online. Levering, installatie en ophaling inbegrepen binnen 50 km; daarbuiten een vaste vergoeding.",
  },

  /* ---------- Toepassingen: elk een eigen zoekintentie ---------- */
  nieuwbouw: {
    title: "Bouwdroger voor chape en pleisterwerk drogen | Vernast",
    description:
      "Chape gelegd of net gepleisterd? Droog tot vier keer sneller met een professionele bouwdroger. Levering aan huis, installatie en gratis vochtmeting inbegrepen.",
  },
  /* Twee eigen dienstpagina's sinds 12-11-2026. "Chape drogen" en
     "pleisterwerk drogen" zijn twee zoekvragen van twee verschillende mensen;
     /nieuwbouw-drogen blijft voor wie beide samen droogt. De gidsen leggen de
     materie uit, deze twee verkopen de dienst. */
  chapeDrogen: {
    title: "Chape drogen met een bouwdroger | Vernast",
    description:
      "Chape drogen met een droogpakket: huurtermijn per chapedikte, levering en installatie in heel Vlaanderen, vochtmeting voor en na en de drooggarantie.",
  },
  pleisterwerkDrogen: {
    title: "Pleisterwerk drogen met een bouwdroger | Vernast",
    description:
      "Pleisterwerk drogen met een droogpakket: huurtermijn per laagdikte, levering en installatie, meting voor en na, en een datum waarop de schilder kan starten.",
  },
  waterschade: {
    title: "Bouwdroger bij waterschade - vandaag nog geleverd | Vernast",
    description:
      "Waterlek of overstroming? Wij leveren uw bouwdroger en ventilatoren vandaag nog. De eerste 48 uur bepalen of u schimmel en structurele schade voorblijft.",
  },
  /* Stond eerst als losse tekst in de copy van de pagina, buiten deze lijst en
     dus buiten het zicht bij een controle op kannibalisatie. Mikt op
     "luchtkussen drogen" en "wand/vloer drogen onder folie": een techniek,
     geen dienst die /waterschade al verkoopt. */
  luchtkussenDrogen: {
    title: "Luchtkussen drogen: wand of vloer onder folie | Vernast",
    description:
      "Luchtkussen drogen na waterschade: droge lucht onder folie, gericht op een natte wand of vloer. Werking, wanneer het past en het verschil met ruimtedroging.",
  },
  renovatie: {
    title: "Vochtige kelder of schimmel drogen | Vernast",
    description:
      "Vochtige muren, muffe geur of schimmel in kelder of renovatie? Pak het aan met een professionele bouwdroger. Verhuur met levering en gratis vochtmeting.",
  },
  /* Ontschimmeling. Mikt bewust op "ozonbehandeling" en "schimmel verwijderen",
     niet op "schimmel drogen" — dat is /renovatie. Daar is de bouwdroger het
     antwoord, hier de behandeling ná het drogen. */
  ozonbehandeling: {
    title: "Ozonbehandeling tegen schimmel en geur | Vernast",
    description:
      "Schimmel of muffe geur die blijft terugkomen? Een ozonbehandeling doodt de achtergebleven sporen in de hele ruimte. Boek online, uitvoering door onze ploeg.",
  },
  /* Zusterpagina van /ozonbehandeling, en bewust een eigen pagina: "schimmel
     verwijderen" en "ozonbehandeling" zijn twee zoekvragen op twee momenten in
     hetzelfde traject. Deze mikt op het handwerk, die andere op de afronding. */
  ontschimmeling: {
    title: "Ontschimmeling: schimmel verwijderen aan de bron | Vernast",
    description:
      "Schimmel laten verwijderen? Wij pakken de oorzaak aan, halen het aangetaste materiaal weg en drogen tot de meting het bevestigt. Gratis plaatsbezoek.",
  },

  /* ---------- Aanbod ---------- */
  machines: {
    title: "Bouwdrogers, ventilatoren en bouwkachels huren | Vernast",
    description:
      "Bekijk alle toestellen die u bij ons huurt: condensontvochtigers van 50 tot 90 l per dag, axiaal- en radiaalventilatoren en elektrische bouwkachels.",
  },
  prijzen: {
    title: "Bouwdroger huren: prijzen en Drooggarantie | Vernast",
    description:
      "Bekijk de prijs van een bouwdroger per dag, week of droogpakket. Geen waarborg en 100% Drooggarantie op berekende pakketten met plaatsing.",
  },

  /* ---------- Service ---------- */
  levering: {
    title: "Bouwdroger laten leveren en installeren | Vernast",
    description:
      "Wij brengen uw droogpakket naar de werf op de dag die u kiest, plaatsen elk toestel, sluiten de condensafvoer aan en halen alles weer op zodra u droog bent.",
  },
  afhalen: {
    title: "Bouwdroger zelf afhalen in Aartselaar | Vernast",
    description:
      "Zo werkt een bouwdroger afhalen bij Vernast in Aartselaar: online reserveren, vervoer, tijdsloten, adres en route naar ons magazijn langs de A12.",
  },

  /* ---------- Rekenhulp ----------
     Er stonden hier twee calculators naast elkaar: /calculator rekende uit
     hoeveel capaciteit een ruimte nodig heeft, /verhuur/calculator stelt een
     compleet pakket samen. Die eerste is op 10-11-2026 verwijderd omdat de
     twee in de praktijk op dezelfde zoekintentie mikten — en omdat alleen de
     verhuurcalculator met de gepubliceerde tarieven rekent. /calculator en
     /calculator/detail staan nu als 308 in vercel.json.
     Op 08-12-2026 is ook /verhuur/calculator verdwenen: de simulator
     (/verhuur/simulator) is de enige ingang, en de calculator verwijst er in
     elke taal permanent naar door (vercel.json). */

  /* ---------- Bedrijf ---------- */
  overOns: {
    title: "Over Vernast - Belgisch familiebedrijf in bouwdroging",
    description:
      "Vernast Bouwdrogers is een Belgisch familiebedrijf uit Aartselaar met jarenlange ervaring in bouwdroging, vochtbestrijding en schilderwerken.",
  },
  contact: {
    title: "Contact - bel 03 689 90 65 of mail ons | Vernast",
    description:
      "Vragen over bouwdroging of een dringende levering nodig? Bel 03 689 90 65 op werkdagen tussen 08:00 en 17:00, of stuur ons een bericht.",
  },
  klantservice: {
    title: "Klantenservice: bestelling, levering en toestel | Vernast",
    description:
      "Onze klantenservice helpt u met bestellingen, levering, retour en het bedienen van uw bouwdroger. Bel, mail of vind meteen antwoord op de veelgestelde vragen.",
  },
  realisaties: {
    title: "Realisaties: 22 droogprojecten met werffoto's | Vernast",
    description:
      "Van pleisterwerk in een nieuwbouwvilla tot een ondergelopen kelder: 22 droogprojecten die wij uitvoerden, elk met de foto's van de werf zelf.",
  },

  /* ---------- Alles over drogen: content/SEO-pagina's ---------- */
  drooggarantie: {
    title: "Drooggarantie: 100% droog of kosteloos verlengen | Vernast",
    description:
      "De Vernast Drooggarantie: uw woning is 100% droog binnen de berekende periode, bevestigd door een vochtmeting. Niet droog? Dan huurt u kosteloos verder.",
  },
  hoeDrogenWerkt: {
    title: "Bouwdroging: hoe een bouwdroger uw woning droogt | Vernast",
    description:
      "Hoe werkt een bouwdroger? Over temperatuur, luchtvochtigheid en luchtcirculatie: de cyclus van nat pleisterwerk, chape of beton naar een droge constructie.",
  },
  waaromBouwdroging: {
    title: "Waarom bouwdroging? Sneller en veiliger drogen | Vernast",
    description:
      "Natuurlijke droging is traag en onvoorspelbaar. Gecontroleerde bouwdroging beschermt uw afwerking, versnelt uw planning en is gemeten droog, met garantie.",
  },

  /* ---------- Gidsen: informatieve vragen uit Search Console ----------
     Elk één vraag die mensen letterlijk intikken ("hoelang moet chape drogen",
     "bouwdroger verbruik", "adsorptiedroger huren") en waar deze site in
     september 2026 op plek 40-90 stond zonder één pagina die de vraag
     beantwoordde. Informatief, dus niet in concurrentie met /nieuwbouw-drogen of
     /prijzen: die verkopen, deze leggen uit en verwijzen door. */
  gids: {
    title: "Gidsen over bouwdroging: droogtijd en verbruik | Vernast",
    description:
      "Praktische gidsen over bouwdroging: hoe lang chape en pleisterwerk drogen, condens- of adsorptiedroger kiezen en wat een bouwdroger aan stroom verbruikt.",
  },
  gidsChapeDrogen: {
    title: "Hoe lang moet chape drogen? Droogtijd per cm | Vernast",
    description:
      "Hoe lang moet chape drogen? Droogtijd per dikte, natuurlijk en met bouwdroger, het verschil tussen cement- en anhydrietchape en wanneer u restvocht meet.",
  },
  /* Eigen pagina sinds november 2026. De vraag stond eerder als sectie op de
     chapegids, en die twee vochten om dezelfde zoekvraag: wie "hoe lang moet
     pleisterwerk drogen" zocht, kreeg een pagina met chape in de titel. */
  gidsPleisterDrogen: {
    title: "Hoe lang moet pleisterwerk drogen? | Vernast",
    description:
      "Hoe lang moet pleisterwerk drogen voor u schildert? Droogtijd per laagdikte, gipspleister of cementpleister, en waarom vocht in een dicht huis blijft hangen.",
  },
  gidsCondensAdsorptie: {
    title: "Condensdroger of adsorptiedroger? Het verschil | Vernast",
    description:
      "Condensdroger of adsorptiedroger huren? Zo werken ze, waarom een condensdroger onder ongeveer 15 °C rendement verliest en welk toestel bij uw situatie past.",
  },
  /* De vraag die vóór alle andere gidsen komt: moet ik hier eigenlijk iets voor
     huren? Mikt op "nieuwbouw laten drogen" en "natuurlijk drogen", woorden die
     nergens anders op de site in een titel staan. Niet in concurrentie met
     /nieuwbouw-drogen (dat verkoopt de dienst) of met de twee droogtijdgidsen
     (die rekenen per materiaal): deze vergelijkt de twee methodes. */
  gidsNatuurlijkDrogen: {
    title: "Nieuwbouw: natuurlijk drogen of bouwdroger? | Vernast",
    description:
      "Hoe lang duurt natuurlijk drogen van een nieuwbouw, en wat doet een bouwdroger anders? Het verschil per seizoen, per laag en in weken uitgelegd.",
  },
  gidsStroomverbruik: {
    title: "Stroomverbruik bouwdroger: wat kost het per dag? | Vernast",
    description:
      "Hoeveel stroom verbruikt een bouwdroger? Het vermogen van onze toestellen, een rekenvoorbeeld per dag en per week, en waarom hij 's nachts mag doordraaien.",
  },
  /* "Luchtontvochtiger" en "ontvochtiger huren" stonden nergens op de site
     behalve in de realisaties, terwijl de toestellen zelf condensontvochtigers
     zijn. Commercieel, maar een ander woord dan /prijzen ("bouwdroger"). */
  luchtontvochtigerHuren: {
    title: "Luchtontvochtiger huren voor kelder en bouw | Vernast",
    description:
      "Luchtontvochtiger huren voor een vochtige kelder, na waterschade of in nieuwbouw. Condensontvochtigers van 50 tot 110 liter per dag, met dagprijs en levering.",
  },

  /* ---------- Juridisch ---------- */
  algemeneVoorwaarden: {
    title: "Algemene voorwaarden | Vernast Bouwdrogers",
    description:
      "De algemene verhuurvoorwaarden van Vernast: huurperiode, levering en ophaling, prijzen, aansprakelijkheid, verzekeringen en privacybeleid.",
    noindex: true,
  },
  /*
    De zichtbare sitemap. Staat bewust op index: hij is de kortste weg naar elke
    pagina, ook voor een antwoordmachine die geen JavaScript draait.
  */
  sitemap: {
    title: "Sitemap: alle pagina's | Vernast Bouwdrogers",
    description:
      "Alle pagina's van Vernast Bouwdrogers op één rij: droogpakketten, toestellen met hun capaciteit, gidsen, realisaties en elke gemeente waar wij leveren.",
  },
  privacy: {
    title: "Privacybeleid | Vernast Bouwdrogers",
    description:
      "Het privacybeleid van Vernast: welke persoonsgegevens wij verwerken, waarvoor, hoe lang we ze bewaren en welke rechten u heeft onder de AVG.",
    noindex: true,
  },

  /* ---------- Verhuurfunnel ---------- */
  verhuurSimulator: {
    title: "Droogsimulator: zie uw bouwdrogers aan het werk | Vernast",
    description:
      "Kies uw woning, bouwlagen, chape of pleisterwerk en de bouwfase. Zie meteen welke bouwdrogers in welke kamer komen te staan en wat het droogpakket kost.",
  },
  verhuurDroogplan: {
    title: "Droogplan: hoe lang moet uw werf drogen | Vernast",
    description:
      "Berekent de droogduur, de bouwdrogers per bouwlaag en de huurprijs uit het water dat werkelijk in uw chape en pleisterwerk zit.",
    // Staat naast /verhuur/pakket, dat dezelfde zoekintentie bedient. Twee
    // pagina's op één intentie kannibaliseren elkaar; deze is er om te
    // vergelijken, niet om gevonden te worden.
    noindex: true,
  },
  verhuurWaterschadeSimulator: {
    title: "Waterschade droogsimulator: toon waar het nat is | Vernast",
    description:
      "Lek, overstroming of bluswater? Duid in de 3D-woning aan waar het nat is en vraag meteen hulp aan. Wij plannen de bouwdrogers en leveren binnen 24 uur.",
  },
  verhuurAfhalen: {
    title: "Machines huren: afhalen of laten leveren | Vernast",
    description:
      "Huur losse bouwdrogers, ventilatoren en kachels per dag, vanaf één week. Zelf afhalen in Aartselaar of laten leveren, transport volgens postcode.",
  },
  /* De stappen ná de productenpagina: persoonlijk, zonder eigen zoekintentie. */
  verhuurAfhalenWinkelwagen: {
    title: "Uw winkelwagen | Zelf afhalen | Vernast",
    description: "Uw gekozen toestellen, huurperiode en totaalprijs voor een afhaling in Aartselaar.",
    noindex: true,
  },
  verhuurAfhalenBoeking: {
    title: "Afhaalmoment en gegevens | Zelf afhalen | Vernast",
    description: "Kies uw afhaalmoment, vul uw gegevens in en reken uw afhaalreservatie af.",
    noindex: true,
  },
  verhuurAfhalenBevestiging: {
    title: "Uw afhaalreservatie | Vernast",
    description: "Bevestiging en afhaalinstructies van uw reservatie.",
    noindex: true,
  },
  /* De fiche van een toebehoren. Mikt op "condenspomp huren" en niet op
     "bouwdroger huren": dat laatste is de homepage, en wie een pomp zoekt
     heeft het toestel meestal al. */
  toebehorenCondenspomp: {
    title: "Condenspomp huren voor uw bouwdroger | Vernast",
    description:
      "Condenspomp huren zodat het condenswater automatisch wegloopt: 90 l/u, pompt tot 3,90 m hoog. Bij een geleverd pakket of mee met een afgehaald toestel.",
  },
  verhuurBoeking: {
    title: "Uw boeking afronden | Vernast",
    description: "Kies uw dekking, extra's en leverdatum en rond uw boeking af.",
    noindex: true,
  },

  /* ---------- Transactioneel ---------- */
  booking: {
    title: "Uw boeking aanvragen | Vernast Bouwdrogers",
    description: "Vul uw gegevens in; wij nemen binnen één werkdag contact op om de levering af te spreken.",
    noindex: true,
  },
  bookingSuccess: {
    title: "Bedankt voor uw reservatie | Vernast Bouwdrogers",
    description: "Uw reservatie is ontvangen. Wij bevestigen telefonisch binnen één werkdag.",
    noindex: true,
  },
  notFound: {
    title: "Pagina niet gevonden | Vernast Bouwdrogers",
    description: "Deze pagina bestaat niet of is verplaatst.",
    noindex: true,
  },
} satisfies Record<string, SeoEntry>;

/* ---------- Andere talen ---------- */

export type SeoSleutel = keyof typeof SEO;

/**
 * Titel en beschrijving in de taal van de pagina. Franse en Engelse teksten
 * staan in `seo.fr.ts` en `seo.en.ts`, met dezelfde sleutels en dezelfde
 * lengterichtlijn. Ontbreekt
 * een sleutel daar, dan valt hij terug op het Nederlands — `audit-seo.mjs`
 * vangt dat op als dubbele titel tussen twee talen.
 *
 * Gebruik in een pagina: `<PageMeta {...useSeo("home")} />`.
 */
export function useSeo(sleutel: SeoSleutel): SeoEntry {
  return seoVoor(sleutel, useTaal());
}

export function seoVoor(sleutel: SeoSleutel, taal: Taal): SeoEntry {
  const nl: SeoEntry = SEO[sleutel];
  if (taal === "fr") return SEO_FR[sleutel] ?? nl;
  if (taal === "en") return SEO_EN[sleutel] ?? nl;
  return nl;
}
