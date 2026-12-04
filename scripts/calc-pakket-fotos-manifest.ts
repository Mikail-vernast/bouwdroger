/// <reference types="node" />
/*
  Manifest voor de foto's van de calculator-pakketten.

    npx vite-node scripts/calc-pakket-fotos-manifest.ts

  Eén foto per toestelcombinatie (Boost, Performance, ventilatoren, kachels):
  oppervlakte, dikte en verwarming zie je op de foto niet. Schrijft
  docs/calc-pakket-fotos/manifest.json met per foto de exacte teksten in het
  sjabloon "Alles in één Droogservice" (portaalfoto's pakketen-extra-*).
*/
import { writeFileSync } from "node:fs";
import { TARIEVEN } from "../src/data/tarieven";
import { maakCalcPakketten } from "../src/lib/calcPakketten";

const cat = {
  w2: { small: Number(TARIEVEN.devices.small.w2), medium: Number(TARIEVEN.devices.medium.w2), axiaal: Number(TARIEVEN.devices.axiaal.w2), kachel: Number(TARIEVEN.devices.kachel.w2) },
  stock: { ttk170: Number(TARIEVEN.products.ttk170.stock), ttk350: Number(TARIEVEN.products.ttk350.stock), ttv4500: Number(TARIEVEN.products.ttv4500.stock) },
};
/* Zoals op de bestaande sjabloonfoto's: Small 50 L, Medium 80 L, axiaal 5300 m³/u, kachel 600 m³/u. */
const CAP_SMALL = Number(TARIEVEN.devices.small.cap), CAP_MEDIUM = Number(TARIEVEN.devices.medium.cap);
const LUCHT_AXIAAL = 5300, LUCHT_KACHEL = 600;

const { pakketten } = maakCalcPakketten(cat);
const fotos = new Map<string, { bestand: string; boost: number; performance: number; ventilatoren: number; kachels: number; layout: string; teksten: Record<string, string>; pakketIds: string[] }>();
for (const p of pakketten) {
  const sleutel = `b${p.boost}-p${p.performance}-v${p.fans}-k${p.heaters}`;
  let f = fotos.get(sleutel);
  if (!f) {
    const drogers = p.boost + p.performance;
    const typeDrogers = [p.boost ? `${p.boost} Small` : null, p.performance ? `${p.performance} Medium` : null].filter(Boolean).join(" / ");
    const teksten: Record<string, string> = {
      ventilatorenGetal: String(p.fans),
      ventilatorenLucht: `${p.fans * LUCHT_AXIAAL} m³/u`,
      ventilatorenTitel: p.fans === 1 ? "Ventilator" : "Ventilatoren",
      ventilatorenType: `${p.fans} Axiaal`,
      bouwdrogersGetal: String(drogers),
      bouwdrogersCapaciteit: `${p.boost * CAP_SMALL + p.performance * CAP_MEDIUM}L/24 uur`,
      bouwdrogersTitel: drogers === 1 ? "Bouwdroger" : "Bouwdrogers",
      bouwdrogersType: typeDrogers,
    };
    if (p.heaters) Object.assign(teksten, {
      kachelsGetal: String(p.heaters),
      kachelsLucht: `${p.heaters * LUCHT_KACHEL} m³/u`,
      kachelsTitel: p.heaters === 1 ? "Kachel" : "Kachels",
      kachelsType: `${p.heaters} Elektrische`,
    });
    f = {
      bestand: `calc-${sleutel}.jpg`, boost: p.boost, performance: p.performance, ventilatoren: p.fans, kachels: p.heaters,
      layout: p.heaters ? "met-kachel: ventilatoren links, kachels midden, bouwdrogers rechts, badges rechtsboven" : "zonder-kachel: ventilatoren links, badges midden-onder, bouwdrogers rechts",
      teksten, pakketIds: [],
    };
    fotos.set(sleutel, f);
  }
  f.pakketIds.push(p.id);
}
const lijst = [...fotos.values()].sort((a, b) => a.bestand.localeCompare(b.bestand));
writeFileSync("docs/calc-pakket-fotos/manifest.json", JSON.stringify({ aantalFotos: lijst.length, aantalPakketten: pakketten.length, fotos: lijst }, null, 1) + "\n");
console.log(`${lijst.length} foto's voor ${pakketten.length} pakketten`);
const max = (k: "boost" | "performance" | "ventilatoren" | "kachels") => Math.max(...lijst.map((f) => f[k]));
console.log("max per foto:", { boost: max("boost"), performance: max("performance"), ventilatoren: max("ventilatoren"), kachels: max("kachels"), drogers: Math.max(...lijst.map((f) => f.boost + f.performance)) });
