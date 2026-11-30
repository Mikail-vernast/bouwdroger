/**
 * Photographs the opening scene of the drying simulator (halfopen, standard size, closed)
 * for the photo the page shows until the 3D is drawn (IsoHouseAuto: StartBeeld).
 *
 * Why a photo: the page is prerendered, and before this the placeholder was the SVG house,
 * a bare house on paper. Every visitor first saw that, then the street round it.
 *
 * The 3D camera fits its frame inside the canvas (contain), so at another stage size the
 * scene scales by min(width / frame width, height / frame height). The photo has to follow
 * the same rule or it jumps when the 3D fades in. So the scene is photographed with RUIM
 * times the frame (?startbeeld=RUIM, IsoHouse3D), and this script writes the two factors
 * that turn the stage size into the photo size into droogsimulator.css, between the
 * startbeeld markers: width = min(a × stage width, b × stage height).
 *
 *   npm run build && npx vite preview --port 4173 &
 *   PLAYWRIGHT=<path to a playwright package> node scripts/simulator-3d/startbeeld.mjs http://localhost:4173
 *
 * Run it again whenever the house, the street render or the camera frame changes.
 * Needs Chrome and ImageMagick (with AVIF).
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASIS = process.argv[2] ?? "http://localhost:4173";
const RUIM = 1.6;
const UIT = "public/simulator/start";
const CSS = "src/styles/droogsimulator.css";
const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright");

/** breed: the stage on a laptop; smal: the stage on a phone (max-width 899px). */
const VARIANTEN = [
  { naam: "breed", viewport: { width: 1440, height: 900 }, dpr: 2, gsm: false, breedte: 1600, q: 42 },
  { naam: "smal", viewport: { width: 390, height: 844 }, dpr: 3, gsm: true, breedte: 1000, q: 46 },
];

const tmp = mkdtempSync(join(tmpdir(), "startbeeld-"));
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
const uitkomst = {};
for (const v of VARIANTEN) {
  const ctx = await browser.newContext({ viewport: v.viewport, deviceScaleFactor: v.dpr, isMobile: v.gsm, hasTouch: v.gsm });
  // Title, legend and welcome popup float over the stage; they are not part of the scene.
  await ctx.addInitScript(() =>
    document.addEventListener("DOMContentLoaded", () => {
      const s = document.createElement("style");
      s.textContent = ".kp-overlay,.ds-shead,.ds-sfoot{visibility:hidden!important}";
      document.head.appendChild(s);
    }),
  );
  const page = await ctx.newPage();
  await page.goto(`${BASIS}/verhuur/simulator?startbeeld=${RUIM}`, { waitUntil: "load" });
  await page.waitForFunction(() => "__startKader" in window, null, { timeout: 30000 });
  // The sharp street replaces the mini one in the background; give it time to come in.
  await page.waitForTimeout(8000);
  const k = await page.evaluate(() => window.__startKader);
  const png = join(tmp, `${v.naam}.png`);
  await page.locator(".ds-canvas").first().screenshot({ path: png });
  await ctx.close();

  // Photo width in stage pixels = (stage width / zoom) world units × zoom on the page,
  // and the page's zoom is min(W / 2ex, H / 2ey): a and b are the factors on W and H.
  const a = k.w / (k.zoom * 2 * k.ex), b = k.w / (k.zoom * 2 * k.ey);
  const avif = join(UIT, `start-${v.naam}.avif`), webp = join(UIT, `start-${v.naam}.webp`), waas = join(tmp, `waas-${v.naam}.webp`);
  execFileSync("magick", [png, "-resize", `${v.breedte}x`, "-quality", String(v.q), avif]);
  execFileSync("magick", [png, "-resize", `${v.breedte}x`, "-quality", "68", webp]);
  execFileSync("magick", [png, "-resize", "40x", "-quality", "45", waas]);
  uitkomst[v.naam] = {
    a: a.toFixed(4), b: b.toFixed(4), r: (k.w / k.h).toFixed(4),
    waas: `data:image/webp;base64,${readFileSync(waas).toString("base64")}`,
  };
  console.log(`startbeeld ${v.naam}: stage ${k.w}×${k.h}, a=${uitkomst[v.naam].a} b=${uitkomst[v.naam].b}`);
}
await browser.close();

const { breed, smal } = uitkomst;
const blok = [
  "/* startbeeld:begin — written by scripts/simulator-3d/startbeeld.mjs, do not edit by hand */",
  `.ds-startbeeld{--sb-a:${breed.a};--sb-b:${breed.b};--sb-r:${breed.r}}`,
  `.ds-startbeeld-waas{background-image:url(${breed.waas})}`,
  `@media (max-width:899px){.ds-startbeeld{--sb-a:${smal.a};--sb-b:${smal.b};--sb-r:${smal.r}}.ds-startbeeld-waas{background-image:url(${smal.waas})}}`,
  "/* startbeeld:end */",
].join("\n");
const css = readFileSync(CSS, "utf8");
const patroon = /\/\* startbeeld:begin[\s\S]*?startbeeld:end \*\//;
if (!patroon.test(css)) throw new Error(`startbeeld: no startbeeld markers in ${CSS}`);
writeFileSync(CSS, css.replace(patroon, blok));
console.log(`startbeeld: ${UIT}/start-{breed,smal}.{avif,webp} and ${CSS} updated`);
