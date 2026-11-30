/**
 * Fotografeert de openingsscène van de droogsimulator (halfopen, standaardmaat, dicht) voor
 * de foto die de pagina toont tot de 3D getekend is (IsoHouseAuto: StartBeeld).
 *
 * Waarom een foto: de pagina is geprerenderd, en de plaatshouder was de SVG-tekening, een
 * kaal huis op papier. Elke bezoeker zag eerst dat, en pas daarna de straat eromheen.
 *
 * De 3D-camera past haar kader in het canvas (contain): op een andere maat schaalt de scène
 * met min(breedte / kaderbreedte, hoogte / kaderhoogte). De foto moet dezelfde regel volgen,
 * anders springt ze als de 3D erover vloeit. Daarom wordt de scène met RUIM keer het kader
 * gefotografeerd (?startbeeld=RUIM, IsoHouse3D), en schrijft dit script de twee factoren die
 * van de toneelmaat de fotomaat maken in droogsimulator.css, tussen de startbeeld-markers:
 * breedte = min(a × toneelbreedte, b × toneelhoogte).
 *
 * De bestandsnamen krijgen een hash van de inhoud, en de paden komen in
 * src/components/simulator/startbeeld.gen.ts: /simulator/* staat een jaar immutable in de
 * cache, dus een vaste naam gaf terugkerende bezoekers de oude foto met de nieuwe factoren.
 *
 *   npm run build && npx vite preview --port 4173 &
 *   PLAYWRIGHT=<pad naar een playwright-pakket> node scripts/simulator-3d/startbeeld.mjs http://localhost:4173
 *
 * Opnieuw draaien als het huis, de straatrender of het camerakader verandert.
 * Nodig: Chrome en ImageMagick (met AVIF).
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BASIS = process.argv[2] ?? "http://localhost:4173";
const RUIM = 1.6;
const UIT = "public/simulator/start";
const CSS = "src/styles/droogsimulator.css";
const TS = "src/components/simulator/startbeeld.gen.ts";
const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright");

/** breed: het toneel op een laptop; smal: het toneel op een gsm (max-width 899px). */
const VARIANTEN = [
  { naam: "breed", viewport: { width: 1440, height: 900 }, dpr: 2, gsm: false, breedte: 1600, q: 42 },
  { naam: "smal", viewport: { width: 390, height: 844 }, dpr: 3, gsm: true, breedte: 1000, q: 46 },
];

const tmp = mkdtempSync(join(tmpdir(), "startbeeld-"));
const browser = await chromium.launch({ channel: "chrome", args: ["--enable-gpu", "--ignore-gpu-blocklist"] });
const uitkomst = {};
const nieuw = new Set();

/** Schrijft `bron` naar UIT onder een naam met de hash van de inhoud; geeft het URL-pad. */
function metHash(bron, naam, ext) {
  const hash = createHash("sha256").update(readFileSync(bron)).digest("hex").slice(0, 10);
  const bestand = `${naam}-${hash}.${ext}`;
  renameSync(bron, join(UIT, bestand));
  nieuw.add(bestand);
  return `/simulator/start/${bestand}`;
}

for (const v of VARIANTEN) {
  const ctx = await browser.newContext({ viewport: v.viewport, deviceScaleFactor: v.dpr, isMobile: v.gsm, hasTouch: v.gsm });
  // Titel, legende en welkomstpopup zweven boven het toneel; ze horen niet bij de scène.
  // De diag-meldingen (bestanden.ts: meld) vertellen wanneer de scherpe straat er staat.
  await ctx.addInitScript(() => {
    window.addEventListener("ds-diag", (e) => (window.__diag = e.detail));
    document.addEventListener("DOMContentLoaded", () => {
      const s = document.createElement("style");
      s.textContent = ".kp-overlay,.ds-shead,.ds-sfoot,.ds-diag{visibility:hidden!important}";
      document.head.appendChild(s);
    });
  });
  const page = await ctx.newPage();
  await page.goto(`${BASIS}/verhuur/simulator?startbeeld=${RUIM}&diag`, { waitUntil: "load" });
  await page.waitForFunction(() => "__startKader" in window, null, { timeout: 30000 });
  // Wachten op de scherpe straat (groot of klein), niet op een vaste tijd: anders kon een
  // trage preview stil de wazige mini-straat in de foto bakken.
  await page.waitForFunction(() => /^(groot|klein) /.test(window.__diag?.straat ?? ""), null, { timeout: 60000 });
  await page.waitForTimeout(1000);
  const k = await page.evaluate(() => window.__startKader);
  const png = join(tmp, `${v.naam}.png`);
  // Het diag-label staat los in de pagina; verberg alles wat geen scène is.
  await page.addStyleTag({ content: "pre{display:none!important}" });
  await page.locator(".ds-canvas").first().screenshot({ path: png });
  await ctx.close();

  // Fotobreedte in toneelpixels = (toneelbreedte / zoom) wereldeenheden × de zoom op de pagina,
  // en die zoom is min(B / 2ex, H / 2ey): a en b zijn de factoren op B en H.
  const a = k.w / (k.zoom * 2 * k.ex), b = k.w / (k.zoom * 2 * k.ey);
  const avif = join(tmp, `${v.naam}.avif`), webp = join(tmp, `${v.naam}.webp`), waas = join(tmp, `waas-${v.naam}.webp`);
  execFileSync("magick", [png, "-resize", `${v.breedte}x`, "-quality", String(v.q), avif]);
  execFileSync("magick", [png, "-resize", `${v.breedte}x`, "-quality", "68", webp]);
  execFileSync("magick", [png, "-resize", "40x", "-quality", "45", waas]);
  uitkomst[v.naam] = {
    a: a.toFixed(4), b: b.toFixed(4), r: (k.w / k.h).toFixed(4),
    waas: `data:image/webp;base64,${readFileSync(waas).toString("base64")}`,
    avif: metHash(avif, `start-${v.naam}`, "avif"),
    webp: metHash(webp, `start-${v.naam}`, "webp"),
  };
  console.log(`startbeeld ${v.naam}: toneel ${k.w}×${k.h}, a=${uitkomst[v.naam].a} b=${uitkomst[v.naam].b}`);
}
await browser.close();

// Oude foto's weg: ze horen bij oude factoren.
for (const f of readdirSync(UIT)) if (!nieuw.has(f)) unlinkSync(join(UIT, f));

const { breed, smal } = uitkomst;
const blok = [
  "/* startbeeld:begin — geschreven door scripts/simulator-3d/startbeeld.mjs, niet met de hand aanpassen */",
  `.ds-startbeeld{--sb-a:${breed.a};--sb-b:${breed.b};--sb-r:${breed.r}}`,
  `.ds-startbeeld-waas{background-image:url(${breed.waas})}`,
  `@media (max-width:899px){.ds-startbeeld{--sb-a:${smal.a};--sb-b:${smal.b};--sb-r:${smal.r}}.ds-startbeeld-waas{background-image:url(${smal.waas})}}`,
  "/* startbeeld:end */",
].join("\n");
const css = readFileSync(CSS, "utf8");
const patroon = /\/\* startbeeld:begin[\s\S]*?startbeeld:end \*\//;
if (!patroon.test(css)) throw new Error(`startbeeld: geen startbeeld-markers in ${CSS}`);
writeFileSync(CSS, css.replace(patroon, blok));
writeFileSync(
  TS,
  `// Geschreven door scripts/simulator-3d/startbeeld.mjs, niet met de hand aanpassen.\n` +
    `// De foto's van de openingsscène, met een hash in de naam (ze staan een jaar in de cache).\n` +
    `export const START_BEELD = ${JSON.stringify({ breed: { avif: breed.avif, webp: breed.webp }, smal: { avif: smal.avif, webp: smal.webp } }, null, 2)} as const;\n`,
);
console.log(`startbeeld: ${[...nieuw].join(", ")} + ${CSS} + ${TS} bijgewerkt`);
