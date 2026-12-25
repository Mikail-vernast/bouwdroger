#!/usr/bin/env node
/**
 * Legt per zoekterm onze pagina naast die van de concurrenten die erboven staan,
 * op de punten die Google op de pagina zelf ziet: titel, H1, de zoekterm in titel
 * en H1, hoeveel tekst, hoe vaak de zoekterm erin staat, tussenkoppen en
 * structured data.
 *
 * Waarom: op 21-12-2026 bleek uit zo'n vergelijking dat wij de meeste tekst en
 * de rijkste JSON-LD hadden, maar als enige de zoekterm niet in de H1 droegen.
 * Dat zag niemand aan de site zelf. Het patroon (wat hebben álle pagina's boven
 * ons gemeen, en wij niet?) is wat de agent hieruit moet halen. De tabel is het
 * bewijs, geen opdracht: meer woorden of meer herhalingen dan de concurrent is
 * geen doel op zich.
 *
 * Gebruik:
 *   node scripts/seo/concurrentie.mjs                         # alle termen uit zoektermen.json
 *   node scripts/seo/concurrentie.mjs "adsorptiedroger huren"
 *   node scripts/seo/concurrentie.mjs --lokaal                # onze pagina uit dist/ (na een build)
 *   node scripts/seo/concurrentie.mjs --json
 */
import { readFileSync, existsSync } from "node:fs";

const args = process.argv.slice(2);
const LOKAAL = args.includes("--lokaal");
const ALS_JSON = args.includes("--json");
const filter = args.find((a) => !a.startsWith("--"));
const SITE = "https://vernast-bouwdrogers.be";
const { termen } = JSON.parse(readFileSync(new URL("./zoektermen.json", import.meta.url), "utf8"));

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";

async function haal(url) {
  if (LOKAAL && url.startsWith(SITE)) {
    const pad = url.slice(SITE.length).replace(/\/$/, "") || "/index";
    const bestand = `dist${pad}.html`;
    if (existsSync(bestand)) return readFileSync(bestand, "utf8");
  }
  const res = await fetch(url, { headers: { "user-agent": UA }, redirect: "follow", signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.text();
}

const zonderTags = (s) =>
  s.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
/*
  De zoekterm telt ook met hoogstens twee woorden ertussen: "bouwdroger huren
  gent" staat er als "Bouwdroger huren in Gent", en zo leest Google het ook.
*/
const tel = (tekst, term) => {
  const woorden = term.toLowerCase().split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return (tekst.toLowerCase().match(new RegExp(woorden.join("(?:\\s+\\S+){0,2}?\\s+"), "g")) ?? []).length;
};

function meet(html, zoekterm) {
  const titel = zonderTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const h1 = zonderTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "");
  const lijf = zonderTags(
    html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<head[\s\S]*?<\/head>/i, " "),
  );
  // "bouwdroger huren" telt ook als "bouwdrogers huren"; het kernwoord apart.
  const kern = zoekterm.split(" ")[0];
  const schema = [...new Set([...html.matchAll(/"@type"\s*:\s*"([A-Za-z]+)"/g)].map((m) => m[1]))];
  return {
    titel,
    h1,
    term_in_titel: tel(titel, zoekterm) > 0,
    term_in_h1: tel(h1, zoekterm) > 0,
    woorden: lijf.split(" ").length,
    term: tel(lijf, zoekterm),
    kernwoord: tel(lijf, kern),
    h2: (html.match(/<h2[\s>]/gi) ?? []).length,
    afbeeldingen: (html.match(/<img[\s>]/gi) ?? []).length,
    faq: schema.includes("FAQPage"),
    reviews: schema.includes("AggregateRating") || schema.includes("Review"),
    product: schema.includes("Product"),
    lokaal: schema.some((s) => /LocalBusiness|HomeAndConstructionBusiness/.test(s)),
  };
}

const uitslag = [];
for (const t of termen.filter((t) => !filter || t.zoekterm === filter)) {
  const rijen = [];
  for (const [wie, url] of [["ONS", SITE + t.onze_pagina], ...t.concurrenten.map((u) => [new URL(u).hostname.replace(/^www\./, ""), u])]) {
    try {
      rijen.push({ wie, url, ...meet(await haal(url), t.zoekterm) });
    } catch (e) {
      rijen.push({ wie, url, fout: String(e.message ?? e) });
    }
  }
  /*
    Het patroon: wat minstens drie kwart van de concurrenten doet en wij niet.
    Dat is de enige conclusie die het script zelf trekt; de rest is aan de agent.
  */
  const ons = rijen[0];
  const hen = rijen.slice(1).filter((r) => !r.fout);
  const patronen = [];
  for (const k of ["term_in_titel", "term_in_h1", "faq", "reviews", "product", "lokaal"]) {
    const aandeel = hen.filter((r) => r[k]).length / (hen.length || 1);
    if (aandeel >= 0.75 && ons && !ons.fout && !ons[k]) patronen.push(`${Math.round(aandeel * 100)}% van de concurrenten heeft ${k}, wij niet`);
  }
  const mediaan = (k) => {
    const w = hen.map((r) => r[k]).sort((a, b) => a - b);
    return w.length ? w[Math.floor(w.length / 2)] : 0;
  };
  if (ons && !ons.fout && ons.term < mediaan("term") / 2) {
    patronen.push(`"${t.zoekterm}" staat ${ons.term}× in onze tekst, de mediaan bij de concurrenten is ${mediaan("term")}×`);
  }
  uitslag.push({ zoekterm: t.zoekterm, rijen, patronen });
}

if (ALS_JSON) {
  console.log(JSON.stringify(uitslag, null, 2));
} else {
  const ja = (b) => (b ? "✓" : "–");
  for (const u of uitslag) {
    console.log(`## ${u.zoekterm}\n`);
    console.log("| | H1 | term in titel / H1 | woorden | term | kernwoord | h2 | FAQ | reviews | product |");
    console.log("|---|---|---|---|---|---|---|---|---|---|");
    for (const r of u.rijen) {
      if (r.fout) {
        console.log(`| ${r.wie} | (niet op te halen: ${r.fout}) |||||||||`);
        continue;
      }
      console.log(
        `| ${r.wie} | ${r.h1.slice(0, 60)} | ${ja(r.term_in_titel)} / ${ja(r.term_in_h1)} | ${r.woorden} | ${r.term} | ${r.kernwoord} | ${r.h2} | ${ja(r.faq)} | ${ja(r.reviews)} | ${ja(r.product)} |`,
      );
    }
    console.log(u.patronen.length ? `\n**Patroon:**\n${u.patronen.map((p) => `- ${p}`).join("\n")}\n` : "\nGeen patroon dat wij missen.\n");
  }
}
