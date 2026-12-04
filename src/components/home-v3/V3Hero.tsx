import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { REVIEWS } from "@/lib/site";
import { useCopy, useLokaalPad, type Copy } from "@/i18n/useTaal";
import { ArrowRightIcon, GoogleIcon } from "./icons";

/**
 * De drie zwevende trust-kaartjes over de team-banner. In het design staan ze
 * absoluut gepositioneerd in de hoeken van de hero (`.hn`), elk met een
 * icoonvakje (`.hni`) en een titel + ondertitel (`.hnt`). Elk kaartje is een
 * link naar de pagina die zijn belofte waarmaakt (`pad` in `ICONS`): de
 * drooggarantie verloor zijn knop in de hero en hangt nu aan het derde kaartje. Onder 1080px
 * verbergt het design ze — vandaar dat de HTML géén begintoestand mag dragen
 * die de prerender onzichtbaar maakt; deze markup is altijd zichtbaar.
 *
 * Twee lagen per kaartje: `.hn` zweeft, `.hn-glas` is de glasplaat die op de
 * muis reageert. Beide bewegingen zijn een `transform`, en op één element wint
 * de doorlopende animatie altijd van de hover-regel — dan gebeurde er bij het
 * aanwijzen letterlijk niets.
 */
const ICONS = [
  {
    pad: "/verhuur/calculator",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8" />
        <path d="M8 11h8" />
        <path d="M8 15h5" />
      </>
    ),
  },
  { pad: "/prijzen", icon: <path d="M20 6 9 17l-5-5" /> },
  { pad: "/drooggarantie", icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /> },
];

type HeroCopy = {
  notes: { title: string; sub: string }[];
  reviews: string;
  h1: string;
  intro: string;
  /** Kortere versie voor gsm: daar duwt de lange intro de knop onder de vouw. */
  introKort: string;
  cta: string;
  afhalen: string;
  alt: string;
};

const COPY = {
  nl: {
    notes: [
      { title: "Online berekenen & boeken", sub: "Betalen en plannen inbegrepen" },
      { title: "Één all-in prijs", sub: "Geen verborgen kosten" },
      { title: "100% droog-garantie*", sub: "Of kosteloos verlengen" },
    ],
    reviews: "Google reviews",
    h1: "100% droog. Of kosteloos verder huren.",
    intro:
      "Bouwdroger huren als compleet pakket: wij berekenen wat uw woning nodig heeft, installeren het op de werf en halen het weer op. Eén vaste all-in prijs, zonder meerkosten achteraf.",
    introKort: "Bouwdroger huren als compleet pakket, berekend op uw woning. Eén vaste all-in prijs.",
    cta: "Bereken uw bouwdroging",
    afhalen: "Bouwdrogers afhalen",
    alt: "Het Vernast-team met het volledige toestellengamma",
  },
  fr: {
    notes: [
      { title: "Calculez et réservez en ligne", sub: "Paiement et planification inclus" },
      { title: "Un prix tout compris", sub: "Aucun frais caché" },
      { title: "Garantie de séchage 100 %*", sub: "Ou prolongation sans frais" },
    ],
    reviews: "avis Google",
    h1: "100 % sec. Ou continuer à louer sans frais.",
    intro:
      "Louez un déshumidificateur de chantier en pack complet : nous calculons ce dont votre habitation a besoin, nous l'installons sur le chantier et venons le reprendre. Un prix fixe tout compris, sans supplément après coup.",
    introKort:
      "Déshumidificateur de chantier en pack complet, calculé pour votre habitation. Un prix fixe tout compris.",
    cta: "Calculez votre séchage",
    afhalen: "Enlever des déshumidificateurs",
    alt: "L'équipe Vernast avec toute la gamme d'appareils",
  },
  en: {
    notes: [
      { title: "Calculate & book online", sub: "Payment and scheduling included" },
      { title: "One all-in price", sub: "No hidden costs" },
      { title: "100% drying guarantee*", sub: "Or extended at no cost" },
    ],
    reviews: "Google reviews",
    h1: "100% dry. Or keep renting at no cost.",
    intro:
      "Hire a construction dehumidifier as a complete package: we work out what your home needs, install it on site and collect it again. One fixed all-in price, with nothing added afterwards.",
    introKort:
      "Dehumidifier hire as a complete package, sized for your home. One fixed all-in price.",
    cta: "Calculate your building drying",
    afhalen: "Collect dehumidifiers",
    alt: "The Vernast team with the full range of units",
  },
} satisfies Copy<HeroCopy>;

/**
 * De achtergrond van de hero is het LCP-element van de homepage, maar hij staat
 * als `background` in home-v3.css. De browser ontdekt hem dus pas nadat die CSS
 * binnen is: op een trage gsm-lijn 2,3 s "load delay" voor een bestand van 6 kB
 * (Lighthouse, 28-09-2026). De preload laat hem meteen met de HTML meekomen.
 */
const HERO_BG = "/vernast/bg-red-wide-2.webp";

const V3Hero = () => {
  const t = useCopy(COPY);
  const lp = useLokaalPad();
  return (
  <section className="hero">
    <Head>
      <link rel="preload" href={HERO_BG} as="image" type="image/webp" fetchPriority="high" />
    </Head>
    <div className="wrap">
      <div className="hero-inner">
        {/*
          Verdwijnt zolang er geen te verantwoorden cijfer is; zie `REVIEWS` in
          src/lib/site.ts. De badge is bewust niet vervangen door een andere
          claim — de drie kaartjes over de banner dragen het vertrouwen al.
        */}
        {REVIEWS && (
          <div className="gsb">
            <GoogleIcon />
            <span className="stars">★★★★★</span>
            <span className="gt">
              <b>
                {REVIEWS.display}/{REVIEWS.best}
              </b>{" "}
              · {REVIEWS.reviewCount} {t.reviews}
            </span>
          </div>
        )}
        {/* "Bouwdroger huren" is de zoekvraag waarop deze pagina moet landen (Search
            Console, sep 2026: pos. 45-68) — en sinds de H1 de belofte doet in
            plaats van het product te noemen, staat die zoekvraag vooraan in de
            intro, in beide versies. Beide staan in de HTML, want wat
            geprerenderd wordt moet zichtbaar zijn; de CSS kiest per
            schermbreedte (.intro-lang/.intro-kort). */}
        <h1>{t.h1}</h1>
        <p>
          <span className="intro-lang">{t.intro}</span>
          <span className="intro-kort">{t.introKort}</span>
        </p>
        <div className="h-ctas">
          <Link className="btn btn-white" to={lp("/verhuur/simulator")}>
            {t.cta}
            <ArrowRightIcon />
          </Link>
          {/*
            Zwart, niet doorschijnend wit. De glazen variant hing met 14 % wit
            op een donkerrode grond: op een helder scherm las ze nog als een
            knop, op een getemperd scherm als een kader met tekst erin. Zwart
            staat los van de achtergrond en blijft de tweede knop, want de
            witte ernaast blijft de eerste. `btn-dark` bestaat al in
            home-v3.css, inclusief hover naar puur zwart.
          */}
          <Link className="btn btn-dark" to={lp("/verhuur/afhalen")}>
            {t.afhalen}
          </Link>
        </div>
      </div>
    </div>
    {/*
      Dit is het LCP-element van de homepage: de grootste afbeelding boven de
      vouw, en dus wat Google klokt als "de pagina is geladen". `fetchpriority`
      haalt hem uit de rij achter de scripts vandaan, `width`/`height` laten de
      browser de ruimte al reserveren voordat de bytes binnen zijn — zonder die
      twee getallen springt alles eronder omlaag zodra de afbeelding landt.
      De CSS bepaalt de werkelijke weergavegrootte; deze waarden dienen enkel
      als beeldverhouding.
    */}
    {/*
      team-cutout-2 heeft een transparante achtergrond (enkel het team, de
      toestellen en de grijze vloer). hero-banner.webp had een dichte zwarte
      studio-achtergrond die als een zwarte band over het rood viel — vooral
      op mobiel. Met de cutout loopt het rood van de hero gewoon door.
    */}
    {/*
      De vloer in de foto is aan beide kanten 280 px doorgetrokken (zie
      scripts/ — de strook zuivere vloer naast de rand, gespiegeld uitgerekt en
      naar buiten toe donkerder). Daardoor is het bestand 2000 px breed terwijl
      het team 1440 px blijft. Dat is de hele truc: schermbreed uitgeleverd
      blijft de vloer van rand tot rand lopen, maar neemt het team nog 72% van
      de breedte in. Hem gewoon smaller maken kon niet -- dan wordt de grijze
      studiovloer een losse plaat in het rood. In v2 zijn de twee overgangen
      in de vloer lokaal vervaagd, zonder het team of de toestellen te wijzigen.

      Op gsm staat de foto op 139% breed (zie home-v3.css) om de aangroei weer
      buiten beeld te duwen -- vandaar die breedte ook in `sizes`.
    */}
    <img
      className="hero-art"
      src="/vernast/team-hero-wide-v2.webp"
      srcSet="/vernast/team-hero-wide-v2-1100.webp 1100w, /vernast/team-hero-wide-v2.webp 2000w"
      sizes="(max-width: 767px) 139vw, 100vw"
      alt={t.alt}
      width={2000}
      height={617}
      fetchPriority="high"
      decoding="async"
    />
    {/* De drie zwevende kaartjes over de banner — zie ICONS/COPY en .h-note in home-v3.css. */}
    <div className="h-note">
      {t.notes.map((note, i) => (
        <Link className="hn" key={note.title} to={lp(ICONS[i].pad)}>
          <span className="hn-glas">
            <i className="hni">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {ICONS[i].icon}
              </svg>
            </i>
            <span className="hnt">
              <b>{note.title}</b>
              <small>{note.sub}</small>
            </span>
          </span>
        </Link>
      ))}
    </div>
  </section>
  );
};

export default V3Hero;
