#!/usr/bin/env node
/**
 * Haalt de prestaties uit Google Search Console en zet ze om in de lijst waar de
 * SEO-agent mee werkt: per zoekterm de pagina, de positie, de vertoningen en
 * de klikken, plus de "kansen", zoektermen die net buiten de eerste pagina staan.
 *
 * Waarom dit bestaat: tot 21-12-2026 lazen we Search Console via screenshots.
 * Daarop zie je alleen het gemiddelde (positie 35,7), en dat verbergt het
 * verschil tussen één zoekterm op 5 en veertig op 60. De agent moet per
 * zoekterm kunnen kiezen.
 *
 * Twee bronnen, in deze volgorde:
 *  1. De API, met `GOOGLE_SERVICE_ACCOUNT_KEY` (dezelfde JSON-sleutel als
 *     sentCopy.ts). Het serviceaccount moet in Search Console als gebruiker
 *     ("Beperkt" volstaat) toegevoegd zijn: Instellingen → Gebruikers en rechten.
 *     Domeinbrede delegatie is hier níet nodig, in tegenstelling tot sentCopy.
 *  2. Een CSV-export uit Search Console (Prestaties → Exporteren → CSV, het
 *     bestand "Zoekopdrachten.csv"), via `--csv <pad>`. Zo werkt de agent ook
 *     zolang de API-toegang er nog niet is.
 *
 * Gebruik:
 *   node scripts/seo/search-console.mjs                   # laatste 28 dagen via de API
 *   node scripts/seo/search-console.mjs --dagen 90
 *   node scripts/seo/search-console.mjs --csv ~/Downloads/Zoekopdrachten.csv
 *   node scripts/seo/search-console.mjs --json            # machineleesbaar
 *
 * Env: GOOGLE_SERVICE_ACCOUNT_KEY, en optioneel GSC_SITE (standaard
 * "sc-domain:vernast-bouwdrogers.be"; gebruik "https://vernast-bouwdrogers.be/"
 * als de property een URL-prefix is).
 */
import { createSign } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";

const args = process.argv.slice(2);
const arg = (naam, standaard) => {
  const i = args.indexOf(naam);
  return i >= 0 ? args[i + 1] : standaard;
};
const DAGEN = Number(arg("--dagen", "28"));
const CSV = arg("--csv");
const ALS_JSON = args.includes("--json");
const SITE = process.env.GSC_SITE?.trim() || "sc-domain:vernast-bouwdrogers.be";

// .env.local laden zonder dependency, zoals `npm run dev:api` dat met de shell doet.
if (!process.env.GOOGLE_SERVICE_ACCOUNT_KEY && existsSync(".env.local")) {
  for (const regel of readFileSync(".env.local", "utf8").split("\n")) {
    const m = regel.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

/*
  De drempels voor een "kans". Positie 4–30: op 1–3 valt weinig te winnen, en
  voorbij 30 is één pagina aanpassen zelden genoeg. Minstens 30 vertoningen in
  de periode, anders is de positie toeval (bij 4 klikken per dag schommelt
  alles).
*/
const KANS_POSITIE = [4, 30];
const KANS_VERTONINGEN = 30;

async function token() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_KEY?.trim();
  if (!raw) return null;
  const sa = JSON.parse(raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8"));
  const nu = Math.floor(Date.now() / 1000);
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const kop = b64({ alg: "RS256", typ: "JWT" });
  const claim = b64({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/webmasters.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: nu,
    exp: nu + 3600,
  });
  const signer = createSign("RSA-SHA256");
  signer.update(`${kop}.${claim}`);
  const jwt = `${kop}.${claim}.${signer.sign(sa.private_key).toString("base64url")}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
  });
  if (!res.ok) throw new Error(`token: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

const datum = (d) => d.toISOString().slice(0, 10);

async function viaApi(tok) {
  // Search Console loopt 2–3 dagen achter; die dagen tellen anders als een daling.
  const eind = new Date(Date.now() - 3 * 86400e3);
  const start = new Date(eind.getTime() - (DAGEN - 1) * 86400e3);
  const res = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
    {
      method: "POST",
      headers: { authorization: `Bearer ${tok}`, "content-type": "application/json" },
      body: JSON.stringify({
        startDate: datum(start),
        endDate: datum(eind),
        dimensions: ["query", "page"],
        rowLimit: 5000,
        type: "web",
      }),
    },
  );
  if (res.status === 403) {
    throw new Error(
      `403 op ${SITE}: het serviceaccount staat nog niet als gebruiker in Search Console ` +
        `(Instellingen → Gebruikers en rechten), of GSC_SITE klopt niet.`,
    );
  }
  if (!res.ok) throw new Error(`searchAnalytics: ${res.status} ${await res.text()}`);
  const { rows = [] } = await res.json();
  return {
    periode: `${datum(start)} t/m ${datum(eind)}`,
    rijen: rows.map((r) => ({
      zoekterm: r.keys[0],
      pagina: r.keys[1].replace(/^https?:\/\/[^/]+/, "") || "/",
      klikken: r.clicks,
      vertoningen: r.impressions,
      positie: Math.round(r.position * 10) / 10,
    })),
  };
}

/** Search Console exporteert "Zoekopdrachten.csv": term, klikken, vertoningen, CTR, positie. Geen pagina. */
function viaCsv(pad) {
  const regels = readFileSync(pad.replace(/^~/, process.env.HOME), "utf8").trim().split(/\r?\n/);
  const getal = (s) => Number(String(s).replace(/"/g, "").replace("%", "").replace(",", "."));
  const splits = (r) => r.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, ""));
  return {
    periode: `CSV ${pad}`,
    rijen: regels.slice(1).map((r) => {
      const [zoekterm, klikken, vertoningen, , positie] = splits(r);
      return { zoekterm, pagina: null, klikken: getal(klikken), vertoningen: getal(vertoningen), positie: getal(positie) };
    }),
  };
}

const data = CSV ? viaCsv(CSV) : await (async () => {
  const tok = await token();
  if (!tok) {
    console.error(
      "Geen GOOGLE_SERVICE_ACCOUNT_KEY. Zet hem in .env.local, of gebruik een export: --csv <Zoekopdrachten.csv>",
    );
    process.exit(2);
  }
  return viaApi(tok);
})();

/*
  Per zoekterm één regel: de pagina met de meeste vertoningen. Staan er twee
  pagina's op dezelfde zoekterm, dan is dat kannibalisatie, en die melden we
  apart: Google kiest dan zelf, en meestal haalt geen van beide pagina 1.
*/
const perTerm = new Map();
for (const r of data.rijen) {
  const lijst = perTerm.get(r.zoekterm) ?? [];
  lijst.push(r);
  perTerm.set(r.zoekterm, lijst);
}
const termen = [...perTerm.entries()].map(([zoekterm, lijst]) => {
  lijst.sort((a, b) => b.vertoningen - a.vertoningen);
  const vertoningen = lijst.reduce((s, r) => s + r.vertoningen, 0);
  const klikken = lijst.reduce((s, r) => s + r.klikken, 0);
  const positie = lijst.reduce((s, r) => s + r.positie * r.vertoningen, 0) / (vertoningen || 1);
  const paginas = lijst.filter((r) => r.pagina && r.vertoningen >= vertoningen * 0.2).map((r) => r.pagina);
  return { zoekterm, pagina: lijst[0].pagina, paginas, klikken, vertoningen, positie: Math.round(positie * 10) / 10 };
});
termen.sort((a, b) => b.vertoningen - a.vertoningen);

const kansen = termen
  .filter((t) => t.positie >= KANS_POSITIE[0] && t.positie <= KANS_POSITIE[1] && t.vertoningen >= KANS_VERTONINGEN)
  // Wat een stijging oplevert: veel vertoningen, en hoe dichter bij pagina 1 hoe makkelijker.
  .map((t) => ({ ...t, score: Math.round(t.vertoningen / Math.max(1, t.positie - 3)) }))
  .sort((a, b) => b.score - a.score);
const kannibalisatie = termen.filter((t) => t.paginas.length > 1 && t.vertoningen >= KANS_VERTONINGEN);

if (ALS_JSON) {
  console.log(JSON.stringify({ site: SITE, periode: data.periode, kansen, kannibalisatie, termen }, null, 2));
} else {
  const tabel = (rijen) =>
    ["| zoekterm | pagina | pos | vert. | klik |", "|---|---|---|---|---|"]
      .concat(rijen.map((t) => `| ${t.zoekterm} | ${t.pagina ?? "?"} | ${t.positie} | ${t.vertoningen} | ${t.klikken} |`))
      .join("\n");
  console.log(`# Search Console — ${SITE}\nPeriode: ${data.periode}\n`);
  console.log(`## Kansen (positie ${KANS_POSITIE.join("–")}, ≥ ${KANS_VERTONINGEN} vertoningen)\n`);
  console.log(tabel(kansen.slice(0, 25)) + "\n");
  if (kannibalisatie.length) {
    console.log("## Kannibalisatie (twee of meer pagina's op één zoekterm)\n");
    for (const t of kannibalisatie.slice(0, 15)) console.log(`- **${t.zoekterm}** (${t.vertoningen}): ${t.paginas.join(", ")}`);
    console.log();
  }
  console.log("## Meeste vertoningen\n");
  console.log(tabel(termen.slice(0, 25)));
}
