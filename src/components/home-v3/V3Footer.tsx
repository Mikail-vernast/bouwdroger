import { Link } from "react-router-dom";
import { navigatie, regioNaam } from "@/data/navigation";
import { REGIO_ROUTES, kaartVoor } from "@/data/regio-slugs";
import { CONTACT, HEADQUARTERS, MAPS_URL, SITE_NAME } from "@/lib/site";
import { useCopy, useLokaalPad, useTaal, type Copy } from "@/i18n/useTaal";
import { HEROPEN_EVENT, toestemmingActief } from "@/lib/toestemming";
import "@/styles/site-footer.css";

const COPY = {
  nl: {
    /*
      Stond op "Wij staan er. In heel Vlaanderen." — terwijl we sinds de
      transportzones tot in Wallonië en Nederland leveren. De zin zegt nu
      waarvoor we er staan in plaats van waar: geen gebied dat bij elke nieuwe
      zone verouderd is.
    */
    say: "Wij drogen vandaag.",
    sayEm: "Voor de bouw van morgen.",
    claim: "Drooggarantie inbegrepen. Levering op de datum die u kiest.",
    diensten: "Diensten",
    groep: "Vernast Groep",
    sitemap: "Sitemap",
    werkgebied: "Werkgebied",
    bereikbaar: "Bereikbaar",
    magazijn: "Magazijn en afhaalpunt",
    open: "Open",
    uren: "Ma–Vr 08:00–17:00",
    zetel: "Zetel:",
    credit: "Ontwerp en realisatie door",
    voorwaarden: "Algemene voorwaarden",
    privacy: "Privacy",
    cookies: "Cookie-instellingen",
  },
  fr: {
    say: "Nous séchons aujourd'hui.",
    sayEm: "Pour la construction de demain.",
    claim: "Garantie de séchage comprise. Livraison à la date de votre choix.",
    diensten: "Services",
    groep: "Groupe Vernast",
    sitemap: "Plan du site",
    werkgebied: "Zone d'intervention",
    bereikbaar: "Joignable",
    magazijn: "Dépôt et point d'enlèvement",
    open: "Ouvert",
    uren: "Lu–Ve 8 h–17 h",
    zetel: "Siège :",
    credit: "Conception et réalisation par",
    voorwaarden: "Conditions générales",
    privacy: "Confidentialité",
    cookies: "Paramètres des cookies",
  },
  en: {
    say: "We dry today.",
    sayEm: "For tomorrow's construction.",
    claim: "Drying guarantee included. Delivery on the date you choose.",
    diensten: "Services",
    groep: "Vernast Group",
    sitemap: "Sitemap",
    werkgebied: "Service area",
    bereikbaar: "Get in touch",
    magazijn: "Depot and collection point",
    open: "Open",
    uren: "Mon–Fri 08:00–17:00",
    zetel: "Registered office:",
    credit: "Design and build by",
    voorwaarden: "Terms and conditions",
    privacy: "Privacy",
    cookies: "Cookie settings",
  },
} satisfies Copy<Record<string, string>>;

/**
 * De voet van de hele site.
 *
 * Grond, letter en maatvoering volgen de Vernast-groep — opgemeten op
 * vernast-vochtbestrijding.be: #0a0a0c, Urbanist, kolomkoppen van 11 px met
 * 0,24 em spatiëring op 48 % wit, links van 14 px op 70 %, rijafstand 15 px.
 * Wie van vernast.be naar deze site klikt hoort dezelfde voet te zien.
 *
 * Wat deze site er bovenop doet, is de kaart: de vijf regiopagina's waren
 * overal een rij links onderaan, en dat is precies de plek waar ze het minst
 * uit halen. Nu staan ze als spelden op dezelfde kaart die /#regio gebruikt,
 * én als gewone links in de feitenbalk — die lijst is wat telt, want een
 * achtergrondafbeelding leest geen enkele zoekmachine.
 *
 * De footer droeg 36 links, waarvan dertien in één kolom "Service & info" —
 * zes daarvan naar een gids. Dat is teruggebracht; zie de toelichting bij
 * FOOTER_SITEMAP in src/data/navigation.ts voor wat eruit ging en waarom geen
 * van die pagina's daardoor een wees wordt.
 */
const V3Footer = () => {
  const t = useCopy(COPY);
  const lp = useLokaalPad();
  const taal = useTaal();
  const { FOOTER_SITEMAP, TOEPASSINGEN, VERNAST_GROEP } = navigatie(taal);
  return (
  <footer className="site">
    <div className="wrap">
      <div className="fg">
        <div className="lc">
          <img
            src="/vernast/logo-horizontal-white.webp"
            alt={SITE_NAME}
            width={399}
            height={66}
            loading="lazy"
            decoding="async"
          />
          {/*
            Het accent stond eerst op een opgelichte rode (#E8384F) die naast
            het logo als roze las in plaats van als merkkleur. Omgedraaid: de
            aanloop fijn en gedempt, de belofte vet wit. Rood blijft daarmee
            van het logo en de spelden.
          */}
          <p className="say">
            {t.say} <em>{t.sayEm}</em>
          </p>
          <a className="tel" href={`tel:${CONTACT.phoneE164}`}>
            {CONTACT.phoneLocal}
          </a>
          <a className="mail" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <p className="claim">
            {t.claim}
          </p>
        </div>

        <div>
          <nav aria-labelledby="ft-diensten">
            <h2 id="ft-diensten">{t.diensten}</h2>
            <ul>
              {TOEPASSINGEN.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="ft-groep">
            <h2 id="ft-groep" className="later">
              {t.groep}
            </h2>
            {/*
              Alleen de zusterdomeinen. Deze site stond hier even bij als
              grijze regel met "u bent hier" eronder; dat las als een kapotte
              link en zei niets wat de bezoeker niet al wist — hij is er.
              `VERNAST_GROEP` houdt die entry wel, want het mobiele menu voert
              dezelfde lijst en gebruikt hem als weg terug naar de homepage.
            */}
            <ul>
              {VERNAST_GROEP.filter((entiteit) => entiteit.href).map((entiteit) => (
                <li key={entiteit.label}>
                  <a href={entiteit.href} target="_blank" rel="noopener noreferrer">
                    {entiteit.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-labelledby="ft-sitemap">
          <h2 id="ft-sitemap">{t.sitemap}</h2>
          <ul>
            {FOOTER_SITEMAP.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/*
          De kaart is versiering met snelkoppelingen erop, niet de navigatie
          zelf: `aria-hidden` en de spelden buiten de tabvolgorde. De echte
          links staan in de feitenbalk hieronder.

          De spelden droegen eerst hun provincienaam in een pil. Op deze maat
          vielen er vijf van de vijf over elkaar; nu een punt dat zijn naam
          toont zodra je hem aanwijst.
        */}
        <div className="ft-kaartkolom">
          <div className="ft-kaart" aria-hidden="true">
            {REGIO_ROUTES.map((regio) => (
              <Link
                key={regio.slug}
                className="ft-pin"
                to={lp(regio.path)}
                tabIndex={-1}
                style={kaartVoor({ pin: regio.pin, metNederland: true }).pin}
              >
                <span>{regioNaam(regio, taal)}</span>
              </Link>
            ))}
          </div>

          {/*
            Deze lijst stond onder de sitemapkolom, en daardoor liep de voet aan
            de linkerkant door tot ver onder de kaart terwijl de kaartkolom zo'n
            300 px leeg bleef staan. Onder de kaart vult ze die ruimte én staat
            ze waar ze hoort: de spelden tonen dezelfde vijf regio's, maar de
            kaart is aria-hidden sierwerk — niet bereikbaar met het toetsenbord
            en zonder zoekwoord in de ankertekst. Dit is het echte signaal, voor
            een bezoeker met een schermlezer én voor een crawler.
          */}
          {/*
            Eén lijst, alleen de namen (16-11-2026). Er stonden er twee: hier
            "Bouwdroger huren in Antwerpen" en in de feitenbalk nog eens
            "Werkgebied" met dezelfde provincies. Het zoekwoord staat al op de
            pagina waar de link naartoe gaat.
          */}
          <nav className="ft-regios" aria-labelledby="ft-regios">
            <h2 id="ft-regios">{t.werkgebied}</h2>
            <ul>
              {REGIO_ROUTES.map((regio) => (
                <li key={regio.slug}>
                  <Link to={lp(regio.path)}>{regioNaam(regio, taal)}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/*
        Vier afleesbare gegevens in plaats van één alinea waarin het adres
        wegvalt tussen de rest. Elk gegeven met zijn eigen label — dat is ook
        wat een AI-antwoordmachine eruit moet kunnen halen.
      */}
      <dl className="ft-feiten">
        <div>
          <dt>{t.bereikbaar}</dt>
          <dd>
            <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneLocal}</a>
            <br />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </dd>
        </div>
        <div>
          <dt>{t.magazijn}</dt>
          {/*
            Het adres is een route, niet een gegeven om te onthouden: wie het
            hier leest wil erheen rijden. Hetzelfde doel als de knop op
            /afhalen en /contact, dus dezelfde `MAPS_URL`.
          */}
          <dd>
            <a className="ft-adres" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              {CONTACT.street}
              <br />
              {CONTACT.postalCode} {CONTACT.city}
            </a>
          </dd>
        </div>
        <div>
          <dt>{t.open}</dt>
          {/*
            Alleen wat `CONTACT.openingHours` dekt. Hier stond even "Zaterdag
            en zondag gesloten", en dat spreekt de algemene voorwaarden tegen:
            die rekenen zaterdagochtend wél als werkdag.
          */}
          <dd>{t.uren}</dd>
        </div>
      </dl>

      <div className="fb">
        {/*
          Hier stond "BTW BE 0123.456.789" — een voorbeeldnummer uit een
          formulier-placeholder, gepubliceerd op elke pagina van de
          verhuurfunnel. Een verzonnen ondernemingsnummer is erger dan geen:
          het is onjuiste bedrijfsinformatie op een handelssite, en zowel
          Google als een AI-assistent neemt het over als feit. Zodra het
          echte nummer bekend is, hoort het hier terug.

          De zetel staat hier en niet in de feitenbalk: hij is wat de drie
          zustersites en de JSON-LD voeren, maar niet waar een klant naartoe
          rijdt. Zonder deze regel stond hij wél in de schema en nergens
          zichtbaar op de pagina.
        */}
        <div>
          © {new Date().getFullYear()} {SITE_NAME} · {t.zetel} {HEADQUARTERS.street},{" "}
          {HEADQUARTERS.postalCode} {HEADQUARTERS.city}
        </div>
        {/*
          De site is in huis gebouwd, en dat hoort er te staan waar een credit
          hoort: bij het bouwjaar, niet in de sitemapkolom. De link gaat naar de
          hoofdsite, die ook al in `SAME_AS` staat — vier domeinen die naar
          elkaar wijzen is precies het signaal dat ze één bedrijf zijn.
        */}
        <div className="ft-credit">
          {t.credit}{" "}
          <a href={HEADQUARTERS.url} target="_blank" rel="noopener noreferrer">
            {HEADQUARTERS.name}
          </a>
        </div>
        <div className="ft-legal">
          <Link to={lp("/algemene-voorwaarden")}>{t.voorwaarden}</Link>
          <Link to={lp("/privacy")}>{t.privacy}</Link>
          {/* Een knop en geen link: er is geen pagina achter, de banner in de Layout komt terug. */}
          {toestemmingActief() && (
            <button
              type="button"
              className="ft-cookies"
              onClick={() => window.dispatchEvent(new Event(HEROPEN_EVENT))}
            >
              {t.cookies}
            </button>
          )}
          {/*
            De zichtbare sitemap (/sitemap), niet sitemap.xml. Dat XML-bestand
            is voor crawlers; wie hier klikt is een mens en kreeg een scherm
            vol ongeopmaakte XML. De crawler vindt zijn versie via robots.txt.
          */}
          <Link to={lp("/sitemap")}>{t.sitemap}</Link>
        </div>
      </div>
    </div>
  </footer>
  );
};

export default V3Footer;
