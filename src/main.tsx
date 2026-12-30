import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";
import { captureEntry } from "./lib/herkomstBrowser";
import { meldToestemming } from "./lib/gtm";
import "./index.css";

/**
 * Entry voor zowel de browser als de prerender-stap bij de build.
 * ViteReactSSG maakt de router aan: in de browser een BrowserRouter die de
 * geprerenderde HTML hydrateert, bij de build een statische router die elke
 * route naar dist/<route>/index.html schrijft.
 *
 * De callback draait in de browser één keer per volledige paginalading, vóór
 * de eerste render — het moment waarop `location` en `document.referrer` nog
 * die van de binnenkomst zijn. Zie `src/lib/herkomstBrowser.ts`.
 *
 * Hier staat ook de toestemmingsupdate voor Google Tag Manager, en niet in de
 * Layout: `index.html` zet Consent Mode op geweigerd met `wait_for_update`, dus
 * hoe eerder de echte keuze aankomt, hoe minder tags op die klok wachten. Dit
 * is het vroegste punt waarop de bundel aan het woord is. Zie `src/lib/gtm.ts`.
 */
export const createRoot = ViteReactSSG({ routes }, ({ isClient }) => {
  if (isClient) {
    captureEntry();
    meldToestemming();
  }
});
