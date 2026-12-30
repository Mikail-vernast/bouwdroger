/**
 * Controleert de geprerenderde output op de dingen waar zoekmachines en
 * AI-antwoordmachines op afgaan. Draait tegen dist/, dus tegen wat er
 * werkelijk uitgeleverd wordt — niet tegen de broncode.
 *
 * Gebruik: npm run build && node scripts/audit-seo.mjs
 *
 * Met `--live` wordt bovendien nagegaan of het domein in de canonicals
 * werkelijk deze site uitlevert. Dat kost een handvol requests en hoort dus
 * niet in elke build, maar het is de enige controle die de ergste faalmodus
 * vangt: canonicals die naar een domein wijzen dat iets anders serveert.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const DIST = "dist";
const origin = (process.env.VITE_SITE_URL || "https://vernast-bouwdrogers.be").replace(/\/$/, "");
const taalLinks = new Map();
/** Aantal zichtbare tekens waaronder een pagina te dun is om te citeren. */
const MIN_TEXT = 300;
const LIVE = process.argv.includes("--live");

/**
 * Landingspagina's waar een bezoeker met een concrete vraag binnenkomt.
 *
 * Voor een AI-antwoordmachine is een pagina zonder vraag-antwoordparen bijna
 * niets waard: die citeert liever een expliciete vraag met een expliciet
 * antwoord dan lopende verkooptekst. /waterschade stond hier maandenlang
 * zonder, terwijl het de meest urgente zoekopdracht van de site is.
 */
const FAQ_EXPECTED = ["/nieuwbouw-drogen", "/waterschade", "/renovatie", "/prijzen"];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

function tag(html, re) {
  const m = html.match(re);
  return m ? m[1].trim() : null;
}

/** Zichtbare tekst: markup en scripts eruit, dan pas tellen. */
function visibleText(html) {
  const body = html.split(/<body[^>]*>/)[1] ?? "";
  return body
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Tekst die op een afgewerkte pagina niet hoort te staan.
 *
 * "€ XX" stond maandenlang op vier indexeerbare pagina's, waaronder /prijzen —
 * de pagina die in haar titel "Alle prijzen" belooft. Zo'n placeholder is niet
 * alleen leeg: hij maakt van de best gerichte pagina van de site een dood
 * zoekresultaat, en een AI-assistent citeert hem letterlijk. Daarom een harde
 * controle, geen aandachtspunt.
 */
const PLACEHOLDERS = [
  { re: /€\s*XX/i, why: "prijs-placeholder '€ XX'" },
  { re: /\bLorem ipsum\b/i, why: "lorem ipsum" },
  { re: /\bTODO\b/, why: "TODO in de zichtbare tekst" },
  { re: /\bFoto [A-Za-z0-9]+\b/, why: "placeholder voor een afbeelding" },
];

const rows = [];
const problems = [];
const titles = new Map();
// Slechts één voorbeeldpagina per doel bewaren, ook bij duizenden menulinks.
const internePaden = new Map();
const lokaleBeelden = new Map();
/*
  Ook de H1's, niet alleen de titels.
  Op 12-11-2026 kregen /bouwdroger-huren-antwerpen (de provincie) en
  /bouwdroger-huren-antwerpen-stad allebei de H1 "Bouwdroger huren in
  Antwerpen". Hun <title> verschilde net genoeg, dus de controle hieronder
  zweeg — terwijl twee pagina's wel degelijk om dezelfde zoekopdracht
  vochten. De H1 zegt waar een pagina over gaat; twee dezelfde is per
  definitie kannibalisatie.
*/
const h1s = new Map();
const descriptions = new Map();
/** Alle JSON-LD-knopen van de hele site, voor controles die pagina's kruisen. */
const ldNodes = [];

for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, "utf8");
  const route = "/" + relative(DIST, file).split(sep).join("/").replace(/\.html$/, "").replace(/^index$/, "");

  const title = tag(html, /<title[^>]*>([^<]*)<\/title>/i);
  const description = tag(html, /<meta[^>]+name="description"[^>]+content="([^"]*)"/i);
  const canonical = tag(html, /<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i);
  const robots = tag(html, /<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) ?? "";
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  const h1Text = tag(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i)?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  /* Kopniveaus in leesvolgorde — een sprong (h2 → h4) betekent dat er een
     tussenlaag ontbreekt, en dan valt de structuur van de pagina weg voor
     zowel een crawler als een schermlezer. */
  const levels = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
  const jsonLd = (html.match(/application\/ld\+json/gi) || []).length;
  const titleCount = (html.match(/<title[\s>]/gi) || []).length;
  const visible = visibleText(html);
  const text = visible.length;
  const noindex = robots.includes("noindex");

  /* JSON-LD: parseerbaar, en welke types de pagina aanbiedt. */
  const ldBlocks = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  const ldTypes = [];
  let ldBroken = false;
  for (const block of ldBlocks) {
    try {
      const parsed = JSON.parse(block[1]);
      for (const node of Array.isArray(parsed) ? parsed : [parsed]) {
        if (node?.["@type"]) {
          ldTypes.push(node["@type"]);
          ldNodes.push({ route, node });
        }
      }
    } catch {
      ldBroken = true;
    }
  }

  // Afmetingen in HTML helpen om de plaats van een afbeelding vrij te houden.
  const imgs = [...(html.split(/<body[^>]*>/)[1] ?? "").matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const unsized = imgs.filter((t) => !/\swidth="[1-9]\d*"/i.test(t) || !/\sheight="[1-9]\d*"/i.test(t)).length;
  if (!noindex) {
    for (const [, pad] of html.matchAll(/<a\b[^>]*\shref="(\/(?!\/)[^"?#]*)/gi)) {
      if (!internePaden.has(pad)) internePaden.set(pad, route);
    }
    for (const img of imgs) {
      const pad = tag(img, /\ssrc="(\/(?!\/)[^"?#]*)/i);
      if (pad && !lokaleBeelden.has(pad)) lokaleBeelden.set(pad, route);
    }
  }

  rows.push({ route, title, description, canonical, h1, jsonLd, text, noindex, imgs: imgs.length, unsized });

  const fail = (msg) => problems.push(`${route}: ${msg}`);

  if (!title) fail("geen <title>");
  if (titleCount > 1) fail(`${titleCount} <title>-tags`);
  if (title && (title.length < 25 || title.length > 65)) {
    fail(`titel is ${title.length} tekens (streef 50–60): "${title}"`);
  }
  if (!description) fail("geen meta description");
  // Lengte telt alleen op pagina's die in een zoekresultaat kunnen belanden;
  // op een bevestigings- of checkoutpagina leest niemand die tekst ooit.
  if (description && !noindex && (description.length < 90 || description.length > 175)) {
    fail(`description is ${description.length} tekens (streef 120–160)`);
  }
  if (!canonical) fail("geen canonical");
  if (!noindex) {
    if (canonical !== origin + route) fail(`canonical wijst naar ${canonical}`);
    const links = [...html.matchAll(/<link\b[^>]*\bhreflang="([^"]+)"[^>]*>/gi)].map(([link, taal]) =>
      [taal, tag(link, /\shref="([^"]+)"/i)]
    );
    const lang = tag(html, /<html\b[^>]*\slang="([^"]+)"/i);
    if (links.length && !links.some(([taal, url]) => taal === lang && url === canonical)) {
      fail("eigen taalversie ontbreekt in hreflang");
    }
    taalLinks.set(canonical, { lang, links });
  }
  if (h1 === 0 && !noindex) fail("geen <h1>");
  if (h1 > 1) fail(`${h1} <h1>-tags`);
  if (text < MIN_TEXT && !noindex) fail(`slechts ${text} tekens zichtbare tekst`);

  for (const { re, why } of PLACEHOLDERS) {
    if (re.test(visible)) fail(`${why} staat in de zichtbare tekst`);
  }

  // Zoals de andere structuurcontroles alleen op pagina's die in een
  // zoekresultaat kunnen belanden. De ECO-catalogus (/shop, /product/*) staat
  // bewust op noindex en wordt hier dus niet op afgerekend.
  for (let i = 1; !noindex && i < levels.length; i++) {
    if (levels[i] > levels[i - 1] + 1) {
      fail(`kopniveau springt van h${levels[i - 1]} naar h${levels[i]}`);
      break;
    }
  }

  if (ldBroken) fail("JSON-LD laat zich niet parsen");
  if (!ldTypes.length && !noindex) fail("geen JSON-LD");
  // Een kruimelpad vertelt de crawler waar de pagina in de site hangt. De
  // homepage is zelf de wortel en heeft er dus geen.
  if (!noindex && !["/", "/fr", "/en"].includes(route) && !ldTypes.includes("BreadcrumbList")) {
    fail("geen BreadcrumbList");
  }
  if (FAQ_EXPECTED.includes(route) && !ldTypes.includes("FAQPage")) {
    fail("landingspagina zonder FAQPage — niets voor een assistent om te citeren");
  }

  if (h1Text && !noindex) {
    // "Sitemap" is ook in het Engels de gewone naam. Controleer per taal.
    const sleutel = `${taalLinks.get(canonical).lang} ${h1Text}`;
    h1s.set(sleutel, [...(h1s.get(sleutel) ?? []), route]);
  }

  if (title && !noindex) {
    titles.set(title, [...(titles.get(title) ?? []), route]);
  }
  if (description && !noindex) {
    descriptions.set(description, [...(descriptions.get(description) ?? []), route]);
  }
}

// De XML-sitemap, de hoofdversie en de taalwissels moeten dezelfde URL's noemen.
// Volg alleen lokale sitemapbestanden uit de index.
const xml = readFileSync(join(DIST, "sitemap.xml"), "utf8");
const locaties = (inhoud) => [...inhoud.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = new Map();
const delen = xml.includes("<sitemapindex") ? locaties(xml).map((loc) => {
  const naam = loc.slice(origin.length + 1);
  if (!loc.startsWith(origin + "/") || !/^sitemap-[a-z-]+\.xml$/.test(naam)) {
    throw new Error(`Onverwachte deelsitemap: ${loc}`);
  }
  return [naam, readFileSync(join(DIST, naam), "utf8")];
}) : [["sitemap.xml", xml]];
for (const [naam, deel] of delen) {
  const paginaUrls = locaties(deel);
  console.log(`${naam}: ${paginaUrls.length} URL's`);
  for (const url of paginaUrls) {
    if (!taalLinks.has(url)) problems.push(`Geen indexeerbare pagina voor ${url} in sitemap`);
    if (urls.has(url)) problems.push(`Dubbele URL in sitemap: ${url}`);
    urls.set(url, naam);
  }
}
// Houd de belangrijkste verhuurpagina's en de regiopagina's apart meetbaar.
// Alleen de taalversies controleren die in deze build zijn opgenomen.
if (xml.includes("<sitemapindex")) {
  const steden = JSON.parse(readFileSync(new URL("../src/data/steden.json", import.meta.url), "utf8"));
  const stadUrls = new Set(steden.map((slug) => `${origin}/bouwdroger-huren-${slug}`));
  for (const url of stadUrls) {
    if (urls.get(url) !== "sitemap-steden.xml") problems.push(`${url}: ontbreekt in sitemap-steden.xml`);
  }
  for (const [url, naam] of urls) {
    if (naam === "sitemap-steden.xml" && !stadUrls.has(url)) problems.push(`Onverwachte stad: ${url}`);
  }
  for (const [pad, groep] of [
    ["/", "verhuur"], ["/prijzen", "verhuur"], ["/machines", "verhuur"],
    ["/verhuur/machines", "verhuur"], ["/verhuur/simulator", "verhuur"],
    ["/bouwdroger-huren-oost-vlaanderen", "regios"], ["/bouwdroger-huren-brussel", "regios"],
    ["/gids/stroomverbruik-bouwdroger", "gidsen"], ["/realisaties", "realisaties"],
    ["/verhuur/toebehoren/condenspomp", "toestellen"],
  ]) {
    const url = origin + pad;
    const varianten = taalLinks.get(url)?.links.map(([, href]) => href) ?? [];
    for (const doel of new Set([url, ...varianten])) {
      if (taalLinks.has(doel) && urls.get(doel) !== `sitemap-${groep}.xml`) {
        problems.push(`${doel}: verwacht in sitemap-${groep}.xml`);
      }
    }
  }
}
for (const [url, { lang, links }] of taalLinks) {
  if (!urls.has(url)) problems.push(`Ontbreekt in XML-sitemap: ${url}`);
  for (const [taal, doel] of links) {
    const ander = taalLinks.get(doel);
    if (!ander || (taal !== "x-default" && ander.lang !== taal)) {
      problems.push(`${url}: verkeerde taal of niet indexeerbaar: ${taal} → ${doel}`);
    } else if (!ander.links.some(([t, href]) => t === lang && href === url)) {
      problems.push(`${url}: geen hreflang terug vanaf ${doel}`);
    }
  }
}

for (const [h1Text, routes] of h1s) {
  if (routes.length > 1) {
    problems.push(`dubbele H1 op ${routes.length} pagina's: "${h1Text}" → ${routes.join(", ")}`);
  }
}

for (const [title, routes] of titles) {
  if (routes.length > 1) problems.push(`dubbele titel op ${routes.length} pagina's: "${title}" → ${routes.join(", ")}`);
}

for (const [, routes] of descriptions) {
  if (routes.length > 1) {
    problems.push(`dezelfde description op ${routes.length} pagina's: ${routes.join(", ")}`);
  }
}

/**
 * `priceRange` tegen de werkelijke tarieven.
 *
 * Stond als vaste tekst "€9–€34 per dag" in de schema terwijl het gamma van
 * € 8 tot € 25 liep — op dezelfde homepage waar de lopende tekst al "vanaf
 * € 8" zei. Dat is precies het soort tegenspraak waar een AI-antwoord op
 * struikelt, en niets in de build merkte het op: beide getallen waren op
 * zichzelf geldig.
 */
const catalogPrices = ldNodes
  .filter(({ node }) => node["@type"] === "OfferCatalog")
  .flatMap(({ node }) => (node.itemListElement ?? []).map((o) => Number(o.price)))
  .filter((n) => Number.isFinite(n));

if (catalogPrices.length) {
  const min = Math.min(...catalogPrices);
  const max = Math.max(...catalogPrices);
  for (const { route, node } of ldNodes) {
    if (!node.priceRange) continue;
    const [lo, hi] = [...String(node.priceRange).matchAll(/(\d+(?:[.,]\d+)?)/g)].map((m) =>
      Number(m[1].replace(",", "."))
    );
    if (lo !== min || hi !== max) {
      problems.push(
        `${route}: priceRange "${node.priceRange}" botst met de tarieflijst (€${min}–€${max} per dag)`
      );
    }
  }
}

/**
 * De canonicals moeten naar een domein wijzen dat déze site uitlevert.
 *
 * `VITE_SITE_URL` kan al op het toekomstige domein staan terwijl dat domein
 * nog ergens anders naartoe wijst. Dan verklaart elke pagina zichzelf tot
 * kopie van een URL die niet bestaat, en verdwijnt de hele site uit de index
 * zonder dat er ook maar iets rood kleurt.
 */
if (LIVE) {
  const sample = rows.filter((r) => !r.noindex && r.canonical).slice(0, 6);
  for (const { route, canonical } of sample) {
    try {
      const res = await fetch(canonical, { redirect: "follow" });
      if (!res.ok) problems.push(`${route}: canonical ${canonical} geeft HTTP ${res.status}`);
    } catch (err) {
      problems.push(`${route}: canonical ${canonical} is niet bereikbaar (${err.message})`);
    }
  }
}

const indexable = rows.filter((r) => !r.noindex);
console.log(`\nGecontroleerd: ${rows.length} pagina's (${indexable.length} indexeerbaar)`);
console.log(`Met JSON-LD:   ${rows.filter((r) => r.jsonLd > 0).length}`);
console.log(`Met canonical: ${rows.filter((r) => r.canonical).length}`);
console.log(
  `Zichtbare tekst: min ${Math.min(...indexable.map((r) => r.text))}, mediaan ${
    indexable.map((r) => r.text).sort((a, b) => a - b)[Math.floor(indexable.length / 2)]
  } tekens`
);

// CSS kan ook een vaste plek reserveren. Toon de pagina's voor visuele controle.
const unsizedTotal = indexable.reduce((n, r) => n + r.unsized, 0);
const imgTotal = indexable.reduce((n, r) => n + r.imgs, 0);
console.log(`Afbeeldingen:  ${unsizedTotal} van ${imgTotal} zonder geldige width/height`);
for (const r of indexable.filter(r => r.unsized > 0).slice(0, 10)) {
  console.warn(`  ${r.route} — ${r.unsized} zonder afmetingen`);
}

// Ook niet-geïndexeerde routes zoals de boekingspagina zijn geldige linkdoelen.
const gebouwdePaden = new Set(rows.map(r => r.route));
const lokaalBestand = (pad) => {
  const bestand = join(DIST, pad);
  return bestand.startsWith(DIST + sep) && existsSync(bestand) && statSync(bestand).isFile();
};
for (const [pad, bron] of internePaden) {
  if (!gebouwdePaden.has(pad) && !pad.startsWith("/api/") && !lokaalBestand(pad)) {
    problems.push(`${bron} linkt naar ${pad}, dat ontbreekt in de build`);
  }
}
for (const [pad, bron] of lokaleBeelden) {
  if (!lokaalBestand(pad)) problems.push(`${bron} verwijst naar de ontbrekende afbeelding ${pad}`);
}
console.log(`Lokale doelen gecontroleerd: ${internePaden.size} paden en ${lokaleBeelden.size} afbeeldingen`);

/**
 * Elke geïndexeerde pagina moet vanaf de sitemap van haar taal te bereiken zijn.
 *
 * De zichtbare sitemap wordt opgebouwd uit `src/data/navigation.ts` en de
 * datalijsten, dus hij loopt vanzelf mee. Vanzelf is niet hetzelfde als
 * gegarandeerd: een nieuwe route die wél geprerenderd wordt maar in geen enkele
 * navigatielijst staat, verschijnt in sitemap.xml en nergens anders. Dat is
 * precies de wees waar navigation.ts tegen bestaat, en hier wordt hij zichtbaar.
 *
 * Per taal: een Franse pagina hoort gelinkt te zijn vanaf /fr/plan-du-site, een
 * Engelse vanaf /en/sitemap, niet vanaf /sitemap. Elke zichtbare sitemap linkt
 * bewust alleen pagina's in haar eigen taal (zie `src/data/sitemap.ts`) — één
 * controle over alle talen samen zou een Franse of Engelse wees verbergen
 * achter een Nederlandse link.
 */
const SITEMAPS = [
  { taal: "nl", pad: "/sitemap", hoort: (route) => !/^\/(fr|en)(\/|$)/.test(route), thuis: "/" },
  { taal: "fr", pad: "/fr/plan-du-site", hoort: (route) => /^\/fr(\/|$)/.test(route), thuis: "/fr" },
  { taal: "en", pad: "/en/sitemap", hoort: (route) => /^\/en(\/|$)/.test(route), thuis: "/en" },
];

for (const sm of SITEMAPS) {
  const paginas = indexable.map((r) => r.route).filter(sm.hoort);
  // Een taal die (nog) niet gebouwd is, heeft niets om te controleren.
  if (paginas.length === 0) continue;
  /* vite-react-ssg schrijft een route zonder kinderen weg als `<route>.html`,
     niet als `<route>/index.html`. Allebei accepteren: welke vorm het wordt
     hangt af van de routeboom, niet van deze pagina. */
  const rel = sm.pad.slice(1);
  const sitemapFile = [join(DIST, `${rel}.html`), join(DIST, rel, "index.html")].find(existsSync);
  if (!sitemapFile) {
    problems.push(`dist/${rel}/index.html ontbreekt — de zichtbare sitemap (${sm.taal}) is niet geprerenderd`);
    continue;
  }
  const html = readFileSync(sitemapFile, "utf8");
  const gelinkt = new Set(
    [...html.matchAll(/href="([^"]+)"/g)]
      .map((m) => m[1].replace(/^https?:\/\/[^/]+/, "").replace(/[?#].*$/, ""))
      .map((h) => (h.length > 1 ? h.replace(/\/$/, "") : h))
  );
  const ontbreekt = paginas
    // De kruimel en de voettekst dekken de homepage al; de funnelstappen
    // (boeking, saldo, bevestigingen) staan op noindex en zitten hier dus niet.
    .filter((route) => route !== sm.thuis && !gelinkt.has(route))
    .sort();
  if (ontbreekt.length) {
    problems.push(
      `${sm.pad} linkt niet naar ${ontbreekt.length} geïndexeerde pagina('s): ${ontbreekt.join(", ")}`
    );
  } else {
    console.log(`Sitemappagina (${sm.taal}): alle ${paginas.length} indexeerbare pagina's gelinkt`);
  }
}

if (problems.length) {
  console.log(`\n${problems.length} punt(en):`);
  for (const p of problems) console.log("  •", p);
  process.exitCode = 1;
} else {
  console.log("\nGeen problemen gevonden.");
}
