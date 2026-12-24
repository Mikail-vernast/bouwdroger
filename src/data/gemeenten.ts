/**
 * Lokale verhuurpagina’s: werkgebied, praktische voorbereiding en huuradvies.
 * Titels, routes, toestelsleutels en projectverwijzingen blijven lokaal beheerd.
 * Technisch advies en huurvoorwaarden mogen tussen plaatsen overeenkomen.
 * Voeg alleen lokale bijzonderheden toe die controleerbaar en nuttig zijn;
 * leid droogtijden of toestelcapaciteit niet af uit een plaatsnaam of bodemtype.
 *
 * Hier staat alleen de vorm. De Nederlandse teksten staan per provincie in
 * `gemeenten-nl/`, zodat een gemeentepagina enkel haar eigen provincie laadt.
 */

export interface GemeenteFaq {
  q: string;
  a: string;
}

export interface Gemeente {
  slug: string;
  /** 50–60 tekens; zie de richtlijn bovenaan `seo.ts`. */
  title: string;
  /** 120–160 tekens. */
  description: string;
  h1: string;
  kicker: string;
  /**
   * Afstand en rijtijd vanaf ons magazijn in Aartselaar (Boomsesteenweg 12).
   *
   * Bewust afgerond en in spreektaal: dit zijn richtcijfers voor een bezoeker,
   * geen routeplanner. Ze staan ook in de `description` van sommige pagina's,
   * dus wijzig ze op één plek. **Te verifiëren tegen de echte ritgegevens
   * voor de pagina's live gaan.**
   */
  rit: { afstand: string; tijd: string };
  /** Korte introductie onder de H1. */
  intro: string[];
  /** Praktische aandachtspunten voor een project in deze gemeente. */
  bouw: { kop: string; alineas: string[] };
  /** Toestelselectie met gebruiksadvies; naam, foto en prijs volgen PRODUCTS. */
  toestellen: { key: string; waarom: string }[];
  /** Het leverpaneel: waarom leveren hier de logische keuze is. */
  levering: { kop: string; alinea: string };
  /** Het afhaalpaneel: wat afhalen vanuit déze gemeente betekent. */
  afhalen: { kop: string; alinea: string };
  /** Slugs van aangrenzende gemeenten met een eigen pagina; voor de links. */
  buren: string[];
  faq: GemeenteFaq[];
  /** Realisaties die in deze gemeente liggen; leeg is toegestaan. */
  realisaties: string[];
}
