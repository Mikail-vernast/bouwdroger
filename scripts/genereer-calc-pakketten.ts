/// <reference types="node" />
/*
  Schrijft de calculator-pakketten als SQL-seed voor het Vernast-portaal.

    npx vite-node scripts/genereer-calc-pakketten.ts -- <uitvoer.sql>

  De prijzen en de vloot komen uit src/data/tarieven.ts (de laatst
  gepubliceerde tarieven), net zoals Calculator 2.0 ze leest. Elke rij
  gaat erin met active = false: een pakket komt pas op de site als het
  in het portaal aangezet en de tarieven opnieuw gepubliceerd worden.

  De seed is idempotent: on conflict (id) werkt hij de berekende
  velden bij, maar laat hij `active` en `sort_order` met rust — een
  pakket dat al aanstaat, blijft aan.
*/
import { writeFileSync } from "node:fs";
import { TARIEVEN } from "../src/data/tarieven";
import { maakCalcPakketten, RASTER, type CalcPakket } from "../src/lib/calcPakketten";
import type { Catalogus } from "../src/lib/pakketbouwer";

const uit = process.argv.slice(2).filter((a: string) => a !== "--")[0];
if (!uit) { console.error("Gebruik: vite-node scripts/genereer-calc-pakketten.ts -- <uitvoer.sql>"); process.exit(1); }

const cat: Catalogus = {
  w2: {
    small: Number(TARIEVEN.devices.small.w2), medium: Number(TARIEVEN.devices.medium.w2),
    axiaal: Number(TARIEVEN.devices.axiaal.w2), kachel: Number(TARIEVEN.devices.kachel.w2),
  },
  stock: {
    ttk170: Number(TARIEVEN.products.ttk170.stock), ttk350: Number(TARIEVEN.products.ttk350.stock),
    ttv4500: Number(TARIEVEN.products.ttv4500.stock),
  },
};

const { pakketten, zonder } = maakCalcPakketten(cat);
if (zonder.length) console.warn(`${zonder.length} rasterpunten zonder passende opstelling — overgeslagen`);

const q = (v: string | number | boolean | null) =>
  v === null ? "null" : typeof v === "string" ? `'${v.replace(/'/g, "''")}'` : String(v);

const KOLOMMEN: [string, (p: CalcPakket) => string | number | boolean | null][] = [
  ["id", (p) => p.id], ["work_type", (p) => p.workType], ["sqm", (p) => p.sqm],
  ["chape_cm", (p) => p.chapeCm], ["pleister_cm", (p) => p.pleisterCm], ["heated", (p) => p.heated],
  ["connection", (p) => p.connection], ["title", (p) => p.title],
  ["boost", (p) => p.boost], ["performance", (p) => p.performance], ["fans", (p) => p.fans],
  ["heaters", (p) => p.heaters], ["heater_temp", (p) => p.heaterTemp],
  ["rental_days", (p) => p.rentalDays], ["exact_days", (p) => p.exactDays], ["rh_start", (p) => p.rhStart],
  ["price_per_day", (p) => p.pricePerDay], ["total_price", (p) => p.totalPrice],
  ["power_kw", (p) => p.powerKw], ["water_l", (p) => p.waterL], ["energy_kwh", (p) => p.energyKwh],
  ["engine_version", (p) => p.engineVersion],
];
const bijwerken = KOLOMMEN.map(([k]) => k).filter((k) => k !== "id");

const blokken: string[] = [];
for (let i = 0; i < pakketten.length; i += 200) {
  const rijen = pakketten.slice(i, i + 200).map((p, j) =>
    `  (${KOLOMMEN.map(([, f]) => q(f(p))).join(", ")}, false, ${i + j + 1})`);
  blokken.push(
    `insert into public.bouwdroger_calc_packages (${KOLOMMEN.map(([k]) => k).join(", ")}, active, sort_order) values\n` +
    rijen.join(",\n") +
    `\non conflict (id) do update set ${bijwerken.map((k) => `${k} = excluded.${k}`).join(", ")}, updated_at = now();`);
}

const kop = `-- GEGENEREERD door bouwdroger/scripts/genereer-calc-pakketten.ts — niet met de hand aanpassen.
-- ${pakketten.length} calculator-pakketten, allemaal active = false.
-- Raster: ${RASTER.sqm.length} maten (${RASTER.sqm[0]}–${RASTER.sqm.at(-1)} m²), chape ${RASTER.chape.join("/")} cm,
--         pleister ${RASTER.pleister.join("/")} cm, beide chape ${RASTER.beideChape.join("/")} × pleister ${RASTER.beidePleister.join("/")} cm,
--         met en zonder verwarming, aansluiting 40 A, ventilatoren 1 per 50 m² (min. 1 per verdieping).
-- Catalogus: tarieven v${TARIEVEN.version} — w2 ${JSON.stringify(cat.w2)}, vloot ${JSON.stringify(cat.stock)}.
`;
writeFileSync(uit, kop + "\n" + blokken.join("\n\n") + "\n");
console.log(`${pakketten.length} pakketten → ${uit}`);
