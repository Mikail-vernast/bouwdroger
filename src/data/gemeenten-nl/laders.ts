/**
 * De Nederlandse gemeenteteksten per provincie, lui geladen: elke provincie
 * wordt een eigen chunk. App.tsx importeert dit bestand, zodat het in de entry
 * staat: zie de gemeenteroutes daar.
 */
import type { Gemeente } from "../gemeenten.js";

type Laad = () => Promise<Record<string, Gemeente>>;

export const LAAD_GEMEENTEN: Record<string, Laad> = {
  "antwerpen": async () => (await import("./antwerpen.js")).GEMEENTEN,
  "oost-vlaanderen": async () => (await import("./oost-vlaanderen.js")).GEMEENTEN,
  "vlaams-brabant": async () => (await import("./vlaams-brabant.js")).GEMEENTEN,
  "west-vlaanderen": async () => (await import("./west-vlaanderen.js")).GEMEENTEN,
  "limburg": async () => (await import("./limburg.js")).GEMEENTEN,
  "brussel": async () => (await import("./brussel.js")).GEMEENTEN,
  "waals-brabant": async () => (await import("./waals-brabant.js")).GEMEENTEN,
  "henegouwen": async () => (await import("./henegouwen.js")).GEMEENTEN,
  "namen": async () => (await import("./namen.js")).GEMEENTEN,
  "luxemburg": async () => (await import("./luxemburg.js")).GEMEENTEN,
  "luik": async () => (await import("./luik.js")).GEMEENTEN,
  "noord-brabant": async () => (await import("./noord-brabant.js")).GEMEENTEN,
  "zeeland": async () => (await import("./zeeland.js")).GEMEENTEN,
  "nederlands-limburg": async () => (await import("./nederlands-limburg.js")).GEMEENTEN,
};
