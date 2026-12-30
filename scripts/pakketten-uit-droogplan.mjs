/**
 * Rekent de pakkettenlijst opnieuw uit met de droogplan-kern.
 *
 * De 64 gepubliceerde pakketten dragen hun toestellen en hun huurtermijn uit een
 * diktetabel: 5 cm → 2 weken, 6 → 3, 7 → 4, ongeacht de oppervlakte. Daardoor
 * beloven `chape-100-6` en `chape-300-6` allebei 21 dagen bij driemaal zoveel
 * water. Dit script vervangt die termijn en die toestellen door wat
 * `src/lib/droogplan` berekent, zodat wat de klant leest klopt met wat er moet
 * drogen.
 *
 * Draaien: `npm run pakketten`. Schrijft `pakketten-droogplan.json` naast de
 * tabel op het scherm. Dat bestand is bedoeld om in het portaal in te voeren
 * (tab Pakketten), niet om door de site gelezen te worden — de site haalt zijn
 * tarieven op bij de build via `fetch-tarieven.mjs`, en dat blijft zo.
 *
 * WAT HET SCRIPT AANNEEMT, en waarom
 *
 * Een catalogus­pakket wordt verkocht zonder te weten op wat voor werf het
 * terechtkomt. De gepubliceerde termijn moet dus gelden voor íédereen die het
 * koopt. Daarom rekent dit script per pakket het **ongunstigste geval** over
 * alle woningtypes en alle bouwlagen, niet een gemiddelde: een termijn die maar
 * voor de helft van de kopers klopt, is geen termijn.
 *
 * De vragen die de calculator niet stelt, staan hier als vaste aanname:
 *   - plafondhoogte 2,6 m — bij chape geeft 2,4 of 3,0 m dezelfde termijn
 *   - wandafwerking verf — verf, behang en tegels vragen alle drie < 1 CM-%
 *   - vloerafwerking tegels — parket zou de termijn met ~20% verlengen
 *   - geen vloerverwarming
 *   - de werf wordt verwarmd — kachels zijn in de catalogus een optie, en dat blijft zo
 *   - twee vrije kringen van 16 A
 *
 * Wijzigt een van die aannames, dan wijzigt de lijst. Ze staan daarom in
 * `AANNAMES` hieronder en niet verspreid door de code.
 */
import { build } from "esbuild";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";

const hier = dirname(fileURLToPath(import.meta.url));
const wortel = resolve(hier, "..");

/** De vaste aannames achter de lijst. Zie de kop van dit bestand. */
const AANNAMES = {
  height: 2.6,
  wallGoal: "verf",
  floorGoal: "tegel",
  under: "nee",
  heat: "ja",
  net: "two",
  feedStatus: "free",
  powerType: "stop",
  jobType: "new",
  surface: "both",
};

/** Over deze woningen en bouwlagen wordt het ongunstigste geval gezocht. */
const WONINGEN = ["rij", "half", "open", "app"];
const HUIS = { rij: "rijwoning", half: "halfopen", open: "open", app: "appartement" };

async function kern() {
  const map = mkdtempSync(join(tmpdir(), "droogplan-"));
  const uit = join(map, "kern.mjs");
  await build({
    entryPoints: [resolve(wortel, "src/lib/droogplan/index.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node20",
    outfile: uit,
    logLevel: "error",
  });
  const extra = join(map, "huis.mjs");
  await build({
    entryPoints: [resolve(wortel, "src/huis3d/woning.ts")],
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node20",
    outfile: extra,
    logLevel: "error",
  });
  return { dp: await import(pathToFileURL(uit).href), huis: await import(pathToFileURL(extra).href) };
}

/** De gepubliceerde pakketten, zoals `fetch-tarieven.mjs` ze achterlaat. */
function catalogus() {
  const bron = readFileSync(resolve(wortel, "src/data/tarieven.ts"), "utf8");
  const begin = bron.indexOf("{", bron.indexOf("export const TARIEVEN"));
  const eind = bron.lastIndexOf("}") + 1;
  return JSON.parse(bron.slice(begin, eind));
}

/** Welke werksoort en dikte een pakket-id beschrijft. */
function slot(id) {
  const delen = id.split("-");
  const soort = delen[0];
  const sqm = Number(delen[1]);
  const dikte = delen[2] === undefined ? null : Number(delen[2]);
  return { soort, sqm, dikte };
}

/** De bouwlagen met hun ruimtes, uit de plattegrond van de simulator. */
function niveaus(huis, type, lagen) {
  const kamers = huis.kamersVoor(HUIS[type], lagen, type === "app" ? "plat" : "zadeldak");
  const per = new Map();
  for (const k of kamers) per.set(k.verdieping, (per.get(k.verdieping) ?? 0) + 1);
  return [...per.keys()]
    .sort((a, b) => a - b)
    .map((v, i) => ({ name: i ? "+" + v : "Gelijkvloers", rooms: per.get(v) }));
}

/** Het ongunstigste geval voor dit pakket: de langste termijn die een koper kan treffen. */
function zwaarste(dp, huis, { soort, sqm, dikte }) {
  let slechtste = null;
  let vragen = 0;
  for (const type of WONINGEN) {
    const maxLagen = type === "app" ? 2 : 4;
    for (let lagen = 1; lagen <= maxLagen; lagen++) {
      const levels = niveaus(huis, type, lagen);
      const invoer = {
        ...AANNAMES,
        type,
        area: sqm,
        levels,
        work: soort === "beide" ? "both" : soort,
        cd: soort === "pleister" ? 6 : (dikte ?? 6),
        pd: soort === "chape" ? 1.5 : (dikte ?? 2),
      };
      const r = dp.droogplan(invoer);
      if (!r.voorstel) {
        vragen++;
        continue;
      }
      const kandidaat = { type, lagen, plan: r.voorstel, business: !!r.uitkomst.business };
      if (!slechtste || kandidaat.plan.huurdagen > slechtste.plan.huurdagen) slechtste = kandidaat;
    }
  }
  return { slechtste, vragen };
}

/** De toestellen als telling per model, in een vaste volgorde. */
function toestellen(voorstel) {
  const volgorde = ["Boost", "Performance", "Ultimate", "Highflow", "Turboflow"];
  const per = new Map();
  for (const t of voorstel.toestellen) {
    const naam = String(t.naam).split(" · ")[0];
    per.set(naam, (per.get(naam) ?? 0) + t.aantal);
  }
  return [...per]
    .sort((a, b) => volgorde.indexOf(a[0]) - volgorde.indexOf(b[0]))
    .map(([name, count]) => ({ name, count }));
}

const euro = (n) => (n == null ? "—" : "€ " + n.toLocaleString("nl-BE", { maximumFractionDigits: 2 }));

async function main() {
  const { dp, huis } = await kern();
  const tarieven = catalogus();
  const rijen = [];
  const overgeslagen = [];

  for (const pakket of tarieven.fixed) {
    const s = slot(pakket.id);
    if (s.soort === "waterschade") {
      // De kern kent geen werksoort "waterschade": daar ligt geen verse laag maar
      // opgenomen water, en de waterlast volgt uit de schade, niet uit een dikte.
      overgeslagen.push(pakket.id);
      continue;
    }
    const { slechtste, vragen } = zwaarste(dp, huis, s);
    const oud = {
      dagen: (pakket.rentalWeeks ?? 2) * 7,
      prijs: Math.round(pakket.pricePerDay * (pakket.rentalWeeks ?? 2) * 7 * 100) / 100,
      toestellen: pakket.equipment.filter((e) => !e.optional).map((e) => ({ name: e.name.split(",")[0], count: e.count })),
    };
    if (!slechtste) {
      rijen.push({ id: pakket.id, ...s, oud, nieuw: null, waarom: "geen voorstel voor " + vragen + " varianten" });
      continue;
    }
    const v = slechtste.plan;
    const dagprijs = Math.round((v.huur / v.huurdagen) * 100) / 100;
    rijen.push({
      id: pakket.id,
      ...s,
      oud,
      nieuw: {
        dagen: v.huurdagen,
        droogdagen: v.droogdagen,
        weken: Math.round((v.huurdagen / 7) * 100) / 100,
        prijs: v.huur,
        dagprijs,
        toestellen: toestellen(v),
        maatgevend: slechtste.type + " / " + slechtste.lagen + " lagen",
        standaard: slechtste.business,
      },
      waarom: "",
    });
  }

  // — tabel —
  const kolom = (s, n) => String(s).padEnd(n).slice(0, n);
  console.log("");
  console.log("pakket            |        huidige catalogus        |        droogplan 35.32");
  console.log("".padEnd(118, "-"));
  console.log(
    kolom("id", 17) + " | " + kolom("toestellen", 24) + kolom("termijn", 9) + kolom("prijs", 11) + "| " +
    kolom("toestellen", 26) + kolom("termijn", 9) + kolom("prijs", 11)
  );
  console.log("".padEnd(118, "-"));
  for (const r of rijen) {
    const oudT = r.oud.toestellen.map((e) => e.count + "× " + e.name).join(" ");
    const nieuwT = r.nieuw ? r.nieuw.toestellen.map((e) => e.count + "× " + e.name).join(" ") : r.waarom;
    console.log(
      kolom(r.id, 17) + " | " + kolom(oudT, 24) + kolom(r.oud.dagen + "d", 9) + kolom(euro(r.oud.prijs), 11) + "| " +
      kolom(nieuwT, 26) + kolom(r.nieuw ? (r.nieuw.standaard ? "" : "! ") + r.nieuw.dagen + "d" : "—", 9) +
      kolom(r.nieuw ? euro(r.nieuw.prijs) : "—", 11)
    );
  }
  console.log("".padEnd(118, "-"));
  console.log("! = voorbij de automatische grens van " + dp.MAX_OFFER_DAYS + " dagen");
  if (overgeslagen.length) console.log("overgeslagen (geen werksoort in de kern): " + overgeslagen.join(", "));

  const binnen = rijen.filter((r) => r.nieuw?.standaard).length;
  const buiten = rijen.filter((r) => r.nieuw && !r.nieuw.standaard).length;
  const zonder = rijen.filter((r) => !r.nieuw).length;
  console.log("");
  console.log("berekend: " + rijen.length + " pakketten · binnen de grens " + binnen + " · erbuiten " + buiten + " · zonder voorstel " + zonder);

  const doel = resolve(wortel, "pakketten-droogplan.json");
  writeFileSync(doel, JSON.stringify({ aannames: AANNAMES, gegenereerd: "npm run pakketten", pakketten: rijen }, null, 2) + "\n");
  console.log("geschreven: " + doel.replace(wortel + "/", ""));
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
