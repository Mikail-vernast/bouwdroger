/**
 * Haalt de rekenkern uit het gereedschap "Vernast · Droogplan" en schrijft hem
 * naar `src/lib/droogplan/engine.js`.
 *
 * Waarom overnemen in plaats van naschrijven: een port met de hand veroudert
 * stilletjes. Op 17-12-2026 is 35.32 met de hand overgezet; een dag later bleek
 * 35.51 te bestaan met 144 nieuwe functies en 63 gewijzigde — waaronder `solve`,
 * `layers`, `capacity` en `selectCustomerPackage`. De site rekende toen met
 * regels die het gereedschap al niet meer gebruikte, zonder dat iets dat meldde.
 *
 * Met deze kopie is een nieuwe versie een kopieerslag:
 *
 *   node scripts/droogplan-sync.mjs ~/Downloads/Vernast_Droogplan_35.51.html
 *   node scripts/droogplan-sync.mjs --check
 *
 * `--check` vergelijkt de kopie met de vingerafdruk in `engine-versie.json` en
 * faalt wanneer iemand `engine.js` met de hand heeft aangepast. Een rekenregel
 * wijzigen hoort in het gereedschap te gebeuren, niet hier.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const hier = dirname(fileURLToPath(import.meta.url));
const wortel = resolve(hier, "..");
const DOEL = resolve(wortel, "src/lib/droogplan/engine.js");
const STEMPEL = resolve(wortel, "src/lib/droogplan/engine-versie.json");

const vingerafdruk = (tekst) => createHash("sha256").update(tekst).digest("hex").slice(0, 16);

/** De `worker-engine` uit het HTML-bestand, zonder de worker-ingang. */
function kernUit(html) {
  const blok = /<script[^>]*id="worker-engine"[^>]*>([\s\S]*?)<\/script>/.exec(html);
  if (!blok) throw new Error("Geen script met id=\"worker-engine\" gevonden. Is dit het droogplan-gereedschap?");
  const code = blok[1];
  // `self.onmessage` hoort bij de worker, niet bij de berekening. De site roept
  // `solve` rechtstreeks aan.
  const kern = code.replace(/self\.onmessage[\s\S]*$/, "").trimEnd();
  if (!/function solve\(/.test(kern)) throw new Error("De kern bevat geen solve(). Controleer het bestand.");
  return kern;
}

/** Welke versie het gereedschap zelf zegt te zijn. */
function versieUit(html) {
  const m = /versie\s*([0-9]+\.[0-9]+)/i.exec(html);
  return m ? m[1] : "onbekend";
}

/** Welke namen de kern op het hoogste niveau definieert — voor de gevel. */
function definities(kern) {
  const namen = new Set();
  for (const pat of [/^function ([A-Za-z_$][\w$]*)\s*\(/gm, /^const ([A-Za-z_$][\w$]*)\s*=/gm]) {
    for (const m of kern.matchAll(pat)) namen.add(m[1]);
  }
  return [...namen].sort();
}

function schrijf(bron) {
  const html = readFileSync(bron, "utf8");
  const kern = kernUit(html);
  const versie = versieUit(html);
  const namen = definities(kern);
  const kop = `/**
 * GEGENEREERD BESTAND — niet met de hand aanpassen.
 *
 * De rekenkern van "Vernast · Droogplan" versie ${versie}, overgenomen door
 * \`scripts/droogplan-sync.mjs\`. Het gereedschap is de bron; een rekenregel
 * wijzigen doe je daar en haal je hier binnen met:
 *
 *   node scripts/droogplan-sync.mjs <pad naar het HTML-bestand>
 *
 * \`node scripts/droogplan-sync.mjs --check\` faalt wanneer dit bestand afwijkt
 * van de vingerafdruk in \`engine-versie.json\`.
 */
/* eslint-disable */
`;
  const staart = `\nexport { ${namen.join(", ")} };\n`;
  writeFileSync(DOEL, kop + kern + staart);
  writeFileSync(
    STEMPEL,
    JSON.stringify({ versie, bron: bron.replace(process.env.HOME ?? "", "~"), hash: vingerafdruk(kern), definities: namen.length }, null, 2) + "\n"
  );
  console.log(`droogplan-sync: versie ${versie} · ${namen.length} definities · ${(kern.length / 1024).toFixed(0)} kB → src/lib/droogplan/engine.js`);
}

function controleer() {
  if (!existsSync(DOEL) || !existsSync(STEMPEL)) {
    console.error("droogplan-sync: engine.js of engine-versie.json ontbreekt. Draai het script met een HTML-bestand.");
    process.exitCode = 1;
    return;
  }
  const stempel = JSON.parse(readFileSync(STEMPEL, "utf8"));
  const bestand = readFileSync(DOEL, "utf8");
  const kern = bestand.slice(bestand.indexOf("/* eslint-disable */\n") + "/* eslint-disable */\n".length, bestand.lastIndexOf("\nexport {"));
  const nu = vingerafdruk(kern);
  if (nu !== stempel.hash) {
    console.error(`droogplan-sync: engine.js wijkt af van versie ${stempel.versie} (${nu} ≠ ${stempel.hash}).`);
    console.error("Een rekenregel wijzigen hoort in het gereedschap te gebeuren, niet in dit bestand.");
    process.exitCode = 1;
    return;
  }
  console.log(`droogplan-sync: engine.js komt overeen met versie ${stempel.versie} (${stempel.definities} definities).`);
}

const arg = process.argv[2];
if (!arg) {
  console.error("Gebruik: node scripts/droogplan-sync.mjs <pad-naar-droogplan.html>  |  --check");
  process.exitCode = 1;
} else if (arg === "--check") {
  controleer();
} else {
  schrijf(resolve(arg));
}
