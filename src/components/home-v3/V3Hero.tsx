import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { REVIEWS } from "@/lib/site";
import { PICKUP_DAYS } from "@/data/afhalen";
import { useDagprijsBouwdroger } from "@/hooks/useDagprijsBouwdroger";
import { useCopy, useLokaalPad, type Copy } from "@/i18n/useTaal";
import { ArrowRightIcon, GoogleIcon } from "./icons";

/**
 * De drie zwevende trust-kaartjes over de team-banner. In het design staan ze
 * absoluut gepositioneerd in de hoeken van de hero (`.hn`), elk met een
 * icoonvakje (`.hni`) en een titel + ondertitel (`.hnt`). Elk kaartje is een
 * link naar de pagina die zijn belofte waarmaakt (`pad` in `ICONS`). Op
 * mobiel blijven de garantie en voorwaarden in de hoofdtekst zichtbaar.
 *
 * Twee lagen per kaartje: `.hn` zweeft, `.hn-glas` is de glasplaat die op de
 * muis reageert. Beide bewegingen zijn een `transform`, en op één element wint
 * de doorlopende animatie altijd van de hover-regel — dan gebeurde er bij het
 * aanwijzen letterlijk niets.
 */
const ICONS = [
  {
    pad: "/verhuur/simulator",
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
  dienst: string;
  belofte: string;
  voorwaarden: string;
  losseHuur: (prijs: string) => string;
  cta: string;
  afhalen: string;
  alt: string;
};

const minimum = Math.min(...PICKUP_DAYS);
const COPY = {
  nl: {
    notes: [
      { title: "Online berekenen & boeken", sub: "Betalen en plannen inbegrepen" },
      { title: "Prijs vooraf bekend", sub: "Transport volgens postcode" },
      { title: "Vochtmetingen inbegrepen", sub: "Bij de start en de oplevering" },
    ],
    reviews: "Google reviews",
    dienst: "Bouwdroger huren in Vlaanderen",
    h1: "100% drooggarantie*",
    belofte: "Wij berekenen, leveren en plaatsen uw droogpakket. Nog niet droog bij de eindmeting? Dan huurt u kosteloos verder.",
    voorwaarden: "Bekijk de voorwaarden",
    losseHuur: (prijs) => `Losse bouwdroger vanaf ${prijs} per dag bij afhaling in Aartselaar (minimaal ${minimum} dagen).`,
    cta: "Droogpakket berekenen",
    afhalen: "Los toestel huren",
    alt: "Het Vernast-team met het volledige toestellengamma",
  },
  fr: {
    notes: [
      { title: "Calculez et réservez en ligne", sub: "Paiement et planification inclus" },
      { title: "Prix connu à l’avance", sub: "Transport selon le code postal" },
      { title: "Mesures d’humidité incluses", sub: "Au début et à la fin du séchage" },
    ],
    reviews: "avis Google",
    dienst: "Location de déshumidificateurs de chantier",
    h1: "Séchage garanti à 100 %*",
    belofte: "Nous calculons, livrons et installons votre pack. Si le taux d’humidité prévu n’est pas atteint à la mesure finale, la location est prolongée sans frais.",
    voorwaarden: "Voir les conditions",
    losseHuur: (prijs) => `Déshumidificateur seul dès ${prijs} par jour avec retrait à Aartselaar (${minimum} jours minimum).`,
    cta: "Calculez votre séchage",
    afhalen: "Enlever des déshumidificateurs",
    alt: "L'équipe Vernast avec toute la gamme d'appareils",
  },
  en: {
    notes: [
      { title: "Calculate & book online", sub: "Payment and scheduling included" },
      { title: "Price agreed up front", sub: "Transport by postcode" },
      { title: "Moisture readings included", sub: "At installation and collection" },
    ],
    reviews: "Google reviews",
    dienst: "Construction dehumidifier hire",
    h1: "100% drying guarantee*",
    belofte: "We size, deliver and install your drying package. If the final reading is still above the target, you keep the equipment at no extra hire cost.",
    voorwaarden: "View the conditions",
    losseHuur: (prijs) => `Dehumidifier only from ${prijs} per day for collection in Aartselaar (minimum ${minimum} days).`,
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
  const prijs = useDagprijsBouwdroger();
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
        <h1>
          <span className="hero-dienst">{t.dienst}</span>{" "}
          {t.h1}
        </h1>
        <p className="hero-belofte">
          {t.belofte}{" "}
          <Link to={`${lp("/drooggarantie")}#voorwaarden`}>{t.voorwaarden}</Link>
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
          <Link className="btn btn-dark" to={lp("/verhuur/machines")}>
            {t.afhalen}
          </Link>
        </div>
        <p className="hero-los">{t.losseHuur(prijs)}</p>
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
