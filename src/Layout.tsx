import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";
import { captureClickIds } from "@/hooks/useFunnelMeting";
import { meldPagina, volgContactKliks, volgToestemming } from "@/lib/gtm";
import { useVoorkeur } from "@/i18n/useTaal";
import { HEROPEN_EVENT, isBeantwoord } from "@/lib/toestemming";

/*
  De keuzepopup (taal, particulier/bedrijf, land) laadt lui: zijn code en zijn
  foto's horen niet in de entry-chunk van wie hem al ooit beantwoordde.
*/
const KeuzePopup = lazy(() => import("@/components/KeuzePopup"));

/*
  De cookiebanner laadt om dezelfde reden lui, en staat hier en niet in een
  schil: hij hoort op élke route te verschijnen, ook op de verhuurfunnel die
  geen header en geen footer heeft. Wie uit een advertentie rechtstreeks op
  /verhuur/boeking of /verhuur/machines landt, is precies degene met een
  klik-ID in zijn adresbalk en kreeg de vraag tot 15-12-2026 nooit.
*/
const CookieBanner = lazy(() => import("@/components/CookieBanner"));

/*
  Pagina's waar de popup niet mag verschijnen: de QR-betaling bij de
  installatie, de verlenglink uit de mail en de bevestigingen na betaling.
  Wie daar komt, heeft al geboekt — en een technieker staat ernaast te wachten.
  Ook niet in de droogsimulator: daar schoof hij over het 3D-huis heen voor de
  eerste vraag; de taal volgt er de URL, de prijzen tonen incl. btw.

  Sinds 04-12-2026 geldt dat voor de hele verhuurfunnel — calculator,
  simulator, pakket, afhalen en boeking. Wie daar binnenkomt is bezig met een
  prijs, en een venster dat eerst om taal, klanttype en land vraagt zet zich
  dwars voor precies die handeling. De taal volgt er de URL. Het klanttype
  valt dan terug op particulier (`useKlant`), dus incl. btw — wat voor een
  consument hoort; een bedrijf ziet zijn excl.-prijs in de boeking, waar het
  btw-nummer gevraagd wordt.
*/
const ZONDER_POPUP =
  /\/(saldo|solde|balance|verlengen|prolonger|extend|success|confirmation|simulator|simulateur|waterschade-simulator|simulateur-degats-des-eaux|water-damage-simulator|calculator|calculateur|pakket|pack|package|afhalen|enlevement|collection|boeking|reservation|booking)(\/|$)/;

/**
 * Applicatieschil rond elke route. Staat los van de router zelf omdat de
 * pagina's bij de build geprerenderd worden (vite-react-ssg): die maakt de
 * router aan, deze component levert alleen de providers en de chrome.
 *
 * De overgang tussen routes was een framer-motion `AnimatePresence` met
 * `initial={{ opacity: 0 }}`. Die `initial` werd méé geprerenderd, dus in
 * dist/<route>/index.html stond letterlijk `<div style="opacity:0">` om de
 * volledige pagina heen. Alles wat we met vite-react-ssg vooruit renderen was
 * daardoor onzichtbaar tot React binnen was, gehydrateerd had en de fade had
 * afgespeeld: 2475 ms render delay, 80% van de LCP, en op desktop mat
 * Lighthouse zelfs helemaal geen LCP meer.
 *
 * Nu draait de overgang op CSS en pas ná mount. Bij de eerste render — de
 * geprerenderde HTML en de hydratie daarvan — staat er geen klasse op, dus de
 * pagina is meteen zichtbaar. Wisselt de bezoeker daarna van route, dan zorgt
 * de `key` voor een nieuwe node en speelt `page-enter` alsnog de fade af.
 *
 * Dat haalt tegelijk framer-motion uit de gedeelde bundle: het stond hier, dus
 * élke route betaalde ervoor — ook de homepage, die volledig op eigen CSS
 * draait. Pagina's die het echt gebruiken importeren het nog gewoon zelf.
 */
const Layout = () => {
  const location = useLocation();

  /*
    Het pad waarmee dit document geopend werd. Dát is de pagina die niet mag
    faden: hij staat al volledig in de geprerenderde HTML.

    Een simpele `mounted`-vlag volstond niet. Die springt na de hydratie om,
    waarna `page-enter` alsnog op de eerste pagina belandde en de fade zich
    gewoon iets later afspeelde — de titel stond op het scherm en werd dan
    opnieuw doorzichtig. Lighthouse legde de LCP daardoor op het einde van die
    animatie in plaats van op de eerste tekening.

    Met een ref op het beginpad blijft de eerste pagina onaangeroerd en
    animeert alleen wat de bezoeker daarna zelf aanklikt.
  */
  const initialPath = useRef(location.pathname);

  /*
    Eén keer, bij het eerste bezoek: pas ná mount (zodat hij nooit in de
    geprerenderde HTML belandt) en alleen zolang er nog geen voorkeur bewaard is.
  */
  const voorkeur = useVoorkeur();
  const [gemount, setGemount] = useState(false);
  const [popupDicht, setPopupDicht] = useState(false);
  useEffect(() => setGemount(true), []);
  /*
    Klik-ID van een advertentie vastleggen op de pagina waar het bezoek
    binnenkomt. `captureClickIds` doet zelf niets zonder toestemming voor
    marketing; de banner roept hem opnieuw aan zodra die er wel is, want dan
    staat de gclid nog altijd in de adresbalk van deze pagina.
  */
  useEffect(() => captureClickIds(), []);

  /*
    Elke route een `pagina_bekeken` in de dataLayer, ook de eerste.

    De router wisselt van pagina zonder dat de browser iets herlaadt, dus
    `gtm.js` in de schil vuurt maar één keer: zonder dit telde Google Ads van
    een bezoeker die van /machines naar /verhuur/boeking klikt één pagina.
    GTM heeft daar een eigen trigger voor ("Geschiedeniswijziging"), maar die
    gaat ook af op de `replace`-navigaties waarmee de boeking haar eigen
    querystring opruimt (`session_id`, `betaling`, `bc`, `?d=`) — en dan staat
    er een tweede paginaweergave op dezelfde pagina. Dit event vuurt op het
    pad, niet op de querystring, en is daarmee de enige trigger die GTM nodig
    heeft.

    `document.title` staat op dat moment al goed: PageMeta rendert met de
    pagina mee, en de titel van de geprerenderde HTML klopt sowieso al.
  */
  useEffect(() => {
    meldPagina(location.pathname, document.title);
  }, [location.pathname]);

  /* Elke wijziging van de cookiekeuze meteen naar Google. Zie `src/lib/gtm.ts`. */
  useEffect(() => volgToestemming(), []);

  /*
    Bellen, mailen en WhatsApp: één luisteraar hier in plaats van een handler
    op elke link. Zie `volgContactKliks` voor waarom.
  */
  useEffect(() => volgContactKliks(), []);

  /*
    De banner zolang er nog geen antwoord staat — en opnieuw wanneer de
    footerlink "Cookie-instellingen" het event stuurt. Nooit vóór mount: anders
    belandt de overlay in de geprerenderde HTML en leest een antwoordmachine
    zonder JavaScript hem over de pagina heen.
  */
  const [toonCookies, setToonCookies] = useState(false);
  useEffect(() => {
    if (!isBeantwoord()) setToonCookies(true);
    const heropen = () => setToonCookies(true);
    window.addEventListener(HEROPEN_EVENT, heropen);
    return () => window.removeEventListener(HEROPEN_EVENT, heropen);
  }, []);
  /*
    `?taalkeuze` in de URL toont de popup opnieuw, ook als er al een keuze
    bewaard is — om hem na te kijken, of voor een klant die zijn keuze wil
    overdoen zonder zijn browsergegevens te wissen.
  */
  const opnieuw = gemount && new URLSearchParams(location.search).has("taalkeuze");
  /*
    Nooit tegelijk met de cookiebanner: twee vensters over elkaar, en de vraag
    die er juridisch toe doet staat dan onder die naar taal en klanttype. De
    keuzepopup wacht tot er geantwoord is — op de funnelpagina's verschijnt hij
    sowieso niet, dus daar blijft het bij die ene balk.
  */
  const toonPopup =
    gemount &&
    !toonCookies &&
    (!voorkeur || opnieuw) &&
    !popupDicht &&
    !ZONDER_POPUP.test(location.pathname);
  const navigated = useRef(false);
  if (!navigated.current && location.pathname !== initialPath.current) {
    // Eén keer wegklikken is genoeg: vanaf dan animeert elke pagina, ook als de
    // bezoeker later op het beginpad terugkomt.
    navigated.current = true;
  }

  /*
    Hier stonden ook een QueryClientProvider, een TooltipProvider en de twee
    toast-systemen. Geen enkele pagina roept `useQuery` aan en er staat nergens
    een `<Tooltip>`, dus die twee providers waren puur gewicht: react-query en
    radix-tooltip met floating-ui erachter, samen ~47 kB in de gedeelde bundle
    die élke bezoeker op élke pagina ophaalt.

    De toasts wél in gebruik, maar op vier pagina's — die renderen hun eigen
    <Toaster/> nu zelf, zodat sonner en radix-toast in hun route-chunk zitten
    in plaats van in de entry.
  */
  return (
    <>
      <ScrollToTop />
      {gemount && toonCookies && (
        <Suspense fallback={null}>
          <CookieBanner
            onKlaar={() => {
              setToonCookies(false);
              captureClickIds();
            }}
          />
        </Suspense>
      )}
      {toonPopup && (
        <Suspense fallback={null}>
          <KeuzePopup onKlaar={() => setPopupDicht(true)} />
        </Suspense>
      )}
      <FloatingWhatsApp />
      {/*
        `page-shell` is de vaste haak waaraan src/styles/site-footer.css de
        footer naar de onderkant van het scherm duwt: die stylesheet moet de
        paginawortel kunnen aanspreken, en dat kan alleen via dit vaste
        tussenniveau. De naam is bewust lelijk-specifiek — met `route` pakte
        `.route > *` ook de `.wrap` in de <section class="route"> van /contact,
        die daardoor 100dvh hoog werd.
      */}
      <div
        key={location.pathname}
        className={navigated.current ? "page-shell page-enter" : "page-shell"}
      >
        {/*
          Vangnet voor pagina's die tijdens de render op een taalbestand
          wachten (zoals `realisatieInTaal` in het Frans). Zonder grens hier
          gooide React bij een navigatie naar zo'n pagina een fout in plaats
          van even te wachten. Bij het prerenderen is de data er al.
        */}
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </div>
    </>
  );
};

export default Layout;
