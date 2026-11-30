import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./App";
import { captureEntry } from "./lib/herkomst";
import "./index.css";

/**
 * Entry voor zowel de browser als de prerender-stap bij de build.
 * ViteReactSSG maakt de router aan: in de browser een BrowserRouter die de
 * geprerenderde HTML hydrateert, bij de build een statische router die elke
 * route naar dist/<route>/index.html schrijft.
 *
 * De callback draait in de browser één keer per volledige paginalading, vóór
 * de eerste render — het enige moment waarop `location` en `document.referrer`
 * nog die van de landingspagina zijn. Zie `src/lib/herkomst.ts`.
 */
export const createRoot = ViteReactSSG({ routes }, ({ isClient }) => {
  if (isClient) captureEntry();
});
