/**
 * Schrijft sitemap.xml en robots.txt na de build.
 *
 * De sitemap wordt niet met de hand bijgehouden maar afgeleid uit wat er
 * werkelijk geprerenderd is: elk HTML-bestand in dist/ is een echte pagina.
 * Pagina's die zichzelf op `noindex` zetten (bevestigingen, checkout-stappen,
 * 404) vallen er automatisch uit. Zo kan de sitemap niet uit de pas lopen met
 * de site.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const DIST = "dist";
const STEDEN = new Set(
  JSON.parse(readFileSync(new URL("../src/data/steden.json", import.meta.url), "utf8"))
    .map((slug) => `/bouwdroger-huren-${slug}`),
);
const SITE_URL = (process.env.VITE_SITE_URL || "https://vernast-bouwdrogers.be").replace(/\/$/, "");

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return htmlFiles(full);
    return name.endsWith(".html") ? [full] : [];
  });
}

/** dist/verhuur/pakket.html → /verhuur/pakket, dist/index.html → / */
function toRoute(file) {
  const rel = relative(DIST, file).split(sep).join("/");
  const withoutExt = rel.replace(/\.html$/, "");
  if (withoutExt === "index") return "/";
  return `/${withoutExt.replace(/\/index$/, "")}`;
}

function isIndexable(file) {
  const html = readFileSync(file, "utf8");
  const head = html.split("</head>", 1)[0];
  const attr = (tag, key) => tag.match(new RegExp(`\\s${key}=["']([^"']*)["']`, "i"))?.[1];
  for (const [tag] of head.matchAll(/<meta\b[^>]*>/gi)) {
    if (/^(robots|googlebot)$/i.test(attr(tag, "name")) && /\b(noindex|none)\b/i.test(attr(tag, "content"))) return false;
  }
  if (toRoute(file).includes("*") || toRoute(file) === "/404") return false;
  const canonical = [...head.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag).filter((tag) => attr(tag, "rel")?.toLowerCase() === "canonical");
  if (canonical.length !== 1 || attr(canonical[0], "href") !== SITE_URL + toRoute(file)) {
    throw new Error(`[seo] ${file} mist een unieke, eigen canonical. Controleer de route vóór publicatie.`);
  }
  return true;
}

/**
 * `<meta charset>` vooraan in de head zetten.
 *
 * vite-react-ssg schrijft titel, description en JSON-LD bovenaan de head, vóór
 * de markup uit index.html. Daardoor zakt de charset-declaratie naar ~6,5 kB —
 * ver voorbij de eerste 1024 bytes waarbinnen een browser ze moet vinden. Wie
 * ze daar niet vindt, gokt de encoding en herstart het parsen zodra de echte
 * declaratie alsnog opduikt. Verplaatsen kan alleen na de build, want tijdens
 * de render bepaalt vite-react-ssg de volgorde.
 */
const CHARSET_TAG = '<meta charset="UTF-8">';

function hoistCharset(file) {
  const html = readFileSync(file, "utf8");
  const stripped = html.replace(/\s*<meta[^>]+charset=[^>]*>/i, "");
  writeFileSync(file, stripped.replace(/<head([^>]*)>/i, `<head$1>${CHARSET_TAG}`));
}

const htmlPages = htmlFiles(DIST);
htmlPages.forEach(hoistCharset);

/**
 * De taalversies van een pagina, zoals `<PageMeta>` ze als
 * `<link rel="alternate" hreflang>` in de geprerenderde HTML zet.
 *
 * De sitemap neemt ze over in plaats van ze zelf uit te rekenen: zo kan de
 * sitemap niets anders beweren dan de pagina, en hoeft dit script niets te
 * weten van de padentabel in `src/i18n/paden.ts` (TypeScript, dus hier niet te
 * importeren). Google leest de koppeling uit allebei; staan ze niet gelijk, dan
 * negeert hij ze.
 *
 * Attributen worden los gelezen: react-helmet zet er `data-rh` tussen en de
 * volgorde ligt niet vast — dezelfde valkuil als bij de canonical hieronder.
 */
function alternates(file) {
  const html = readFileSync(file, "utf8");
  const uit = [];
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    const attr = (naam) => tag.match(new RegExp(`\\s${naam}="([^"]*)"`, "i"))?.[1];
    if (attr("rel")?.toLowerCase() !== "alternate") continue;
    const hreflang = attr("hreflang");
    const href = attr("href");
    if (hreflang && href) uit.push({ hreflang, href });
  }
  return uit;
}

/** Het pad van een absolute URL op deze site: `https://…/fr/prix` → `/fr/prix`. */
function padVan(url) {
  try {
    const p = new URL(url).pathname.replace(/\/$/, "");
    return p === "" ? "/" : p;
  } catch {
    return null;
  }
}

/** Route → zijn alternates, één keer gelezen voor sitemap én lastmod. */
const ALTERNATES = new Map(htmlPages.map((file) => [toRoute(file), alternates(file)]));

/**
 * De Nederlandse route achter een vertaalde pagina: de `nl-BE`-alternate.
 *
 * Een Franse pagina komt uit hetzelfde sjabloon en dezelfde data als de
 * Nederlandse — op het Franse copybestand na — dus we gebruiken het Nederlandse pad
 * voor de sitemapindeling en om de bronbestanden te bepalen. Zonder deze stap kwamen alle Franse routes
 * in `unmappedRoutes` en pingde IndexNow ze bij elke deploy.
 */
function nlRoute(route) {
  if (!route.startsWith("/fr/") && route !== "/fr" && !route.startsWith("/en/") && route !== "/en") return route;
  const nl = ALTERNATES.get(route)?.find((a) => a.hreflang.toLowerCase().startsWith("nl"));
  return (nl && padVan(nl.href)) || route;
}

const indexeerbarePaginas = htmlPages.filter(isIndexable);
const routes = indexeerbarePaginas
  .map(toRoute)
  // De catch-all van de router levert een 404-pagina op; die hoort er niet in.
  .filter((route) => !route.includes("*") && route !== "/404")
  .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)));

const today = new Date().toISOString().slice(0, 10);

/**
 * `lastmod` uit de git-historie in plaats van de builddatum.
 *
 * Stond hier eerder voor élke URL de dag van de build. Dat betekent dat de
 * hele sitemap bij elke deploy beweert dat alle 21 pagina's veranderd zijn —
 * ook de contactpagina die al maanden stilstaat. Google leert daaruit dat het
 * veld niets zegt en negeert het, precies op het moment dat je het nodig hebt
 * omdat er écht iets is aangepast.
 *
 * De datum komt van de laatste commit die het bronbestand van de route raakte.
 * Onbekend of buiten git? Dan valt hij terug op vandaag.
 */
const ROUTE_SOURCES = {
  "/waterschade-luchtkussen-techniek": "src/pages/LuchtkussenDrogenPage.tsx",
  "/": ["src/data/steden.json", "src/pages/Index.tsx", "src/components/home-v3", "src/data/tarieflijst.ts", "src/data/afhalen.ts", "src/data/tarieven.ts", "src/data/levering.ts"],
  "/afhalen": ["src/pages/AfhalenPage.tsx", "src/pages/AfhalenPage.copy.tsx"],
  "/contact": "src/pages/ContactPage.tsx",
  "/drooggarantie": "src/pages/DrooggarantiePage.tsx",
  "/hoe-drogen-werkt": "src/pages/HoeDrogenWerktPage.tsx",
  "/klantservice": "src/pages/KlantservicePage.tsx",
  "/levering": "src/pages/LeveringPage.tsx",
  "/machines": [
    "src/pages/MachinesPage.tsx", "src/pages/MachinesPage.copy.tsx",
    "src/data/tarieflijst.ts", "src/data/afhalen.ts", "src/data/verhuur.ts", "src/data/tarieven.ts",
  ],
  "/nieuwbouw-drogen": [
    "src/pages/NieuwbouwPage.tsx", "src/pages/NieuwbouwPage.copy.tsx",
    "src/lib/droogtijden.ts", "src/data/tarieven.ts",
  ],
  "/over-ons": "src/pages/OverOnsPage.tsx",
  "/prijzen": [
    "src/pages/PrijzenPage.tsx", "src/pages/PrijzenPage.copy.tsx",
    "src/data/tarieflijst.ts", "src/data/afhalen.ts", "src/data/tarieven.ts", "src/data/levering.ts",
  ],
  "/realisaties": "src/pages/RealisatiesPage.tsx",
  "/renovatie": "src/pages/RenovatiePage.tsx",
  "/ozonbehandeling": "src/pages/OzonbehandelingPage.tsx",
  "/ontschimmeling": "src/pages/OntschimmelingPage.tsx",
  "/waterschade": "src/pages/WaterschadePage.tsx",
  "/waarom-bouwdroging": "src/pages/WaaromBouwdrogingPage.tsx",
  "/verhuur/machines": ["src/pages/verhuur/VerhuurAfhalenPage.tsx", "src/data/afhalen.ts"],
  "/verhuur/pakket": "src/pages/verhuur/VerhuurPakketPage.tsx",
  "/verhuur/simulator": "src/pages/verhuur/VerhuurSimulatorPage.tsx",
  "/verhuur/waterschade-simulator": ["src/pages/verhuur/VerhuurSimulatorPage.tsx", "src/components/simulator/WaterschadeAanvraag.copy.ts"],
  "/luchtontvochtiger-huren": [
    "src/pages/LuchtontvochtigerHurenPage.tsx", "src/pages/LuchtontvochtigerHurenPage.copy.tsx",
    "src/data/tarieflijst.ts", "src/data/afhalen.ts", "src/data/verhuur.ts", "src/data/tarieven.ts",
  ],
  "/chape-drogen": "src/pages/ChapeDrogenPage.tsx",
  "/pleisterwerk-drogen": "src/pages/PleisterwerkDrogenPage.tsx",
  "/gids": "src/pages/gids/GidsIndexPage.tsx",
  "/gids/hoe-lang-moet-pleisterwerk-drogen": "src/pages/gids/PleisterwerkDroogtijdPage.tsx",
  "/gids/hoe-lang-moet-chape-drogen": "src/pages/gids/ChapeDroogtijdPage.tsx",
  "/gids/condensdroger-of-adsorptiedroger": "src/pages/gids/CondensAdsorptiePage.tsx",
  "/gids/natuurlijk-drogen-of-bouwdroger": "src/pages/gids/NatuurlijkDrogenPage.tsx",
  "/gids/stroomverbruik-bouwdroger": [
    "src/pages/gids/StroomverbruikPage.tsx", "src/pages/gids/StroomverbruikPage.copy.tsx",
    "src/components/gids/Stroomkosten.tsx",
  ],
};

/** Toestelpagina's komen alle vijf uit hetzelfde sjabloon en dezelfde data. */
const TOESTEL_SOURCES = ["src/pages/verhuur/VerhuurToestelPage.tsx", "src/data/verhuur.ts", "src/data/afhalen.ts"];
/**
 * Toebehoren-fiches. Hun teksten en cijfers staan in `data/toebehoren.ts`, dus
 * een wijziging daar hoort de lastmod te verzetten — net als bij de toestellen.
 */
const TOEBEHOREN_SOURCES = [
  "src/pages/verhuur/ToebehorenCondenspompPage.tsx",
  "src/data/toebehoren.ts",
];
/** Realisatiepagina's ook: één sjabloon, één datalijst. */
const REALISATIE_SOURCES = ["src/pages/RealisatieDetailPage.tsx", "src/data/realisaties.ts"];
const PLAATS_SOURCES = [
  "src/pages/plaats/plaats.copy.tsx", "src/pages/plaats/Transportkosten.tsx",
  "src/data/levering.ts", "src/data/leverzones.ts", "src/data/steden.json",
];
const REGIO_SOURCES = [...PLAATS_SOURCES, "src/pages/plaats/RegioSjabloon.tsx", "src/pages/RegioPage.tsx"];
/**
 * De gemeentepagina's, apart van de provincies.
 *
 * Beide liggen onder `/bouwdroger-huren-…`, dus zonder dit onderscheid kreeg
 * een gemeentepagina de datum van `regios.ts` — en claimde ze een wijziging
 * telkens als er aan een provincietekst gesleuteld werd, terwijl een echte
 * wijziging aan `gemeenten.ts` juist onzichtbaar bleef. Dat is precies de fout
 * waartegen `unmappedRoutes` hieronder bestaat.
 */
const GEMEENTE_SOURCES = [...PLAATS_SOURCES, "src/pages/plaats/GemeenteSjabloon.tsx", "src/pages/GemeentePage.tsx"];
/**
 * De zichtbare sitemap verandert mee met de navigatie waaruit hij opgebouwd
 * wordt, niet alleen met zijn eigen sjabloon. Zou hier enkel de pagina staan,
 * dan claimde hij "ongewijzigd" op de dag dat er een pagina bij kwam.
 */
const SITEMAP_SOURCES = ["src/pages/SitemapPage.tsx", "src/data/sitemap.ts", "src/data/navigation.ts"];
/** De slugs van de provinciepagina's; al de rest onder dat voorvoegsel is een gemeente. */
const REGIO_SLUGS = [
  "antwerpen",
  "oost-vlaanderen",
  "vlaams-brabant",
  "west-vlaanderen",
  "limburg", "brussel", "waals-brabant", "henegouwen", "namen", "luxemburg", "luik",
  "noord-brabant", "zeeland", "nederlands-limburg",
].map((slug) => `/bouwdroger-huren-${slug}`);

/**
 * Routes zonder bekende bron krijgen `vandaag` — en dat is precies wat we niet
 * willen, want dan claimt de sitemap elke deploy een wijziging én pingt
 * indexnow-ping.mjs die URL's elke keer opnieuw. Op 03-09-2026 waren dat er
 * stil 26 van de 50. Daarom wordt elke onbekende route nu luid gemeld.
 */
const unmappedRoutes = new Set();

// Dezelfde bronnen komen duizenden keren terug in de sitemap en JSON-LD.
const datums = new Map();
function lastCommitDate(paths) {
  const key = paths.join("\n");
  if (!datums.has(key)) datums.set(key, gitDatum(paths));
  return datums.get(key);
}

function gitDatum(paths) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], {
      encoding: "utf8",
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : today;
  } catch {
    return today;
  }
}

function lastmodFor(vertaaldeRoute) {
  const route = nlRoute(vertaaldeRoute);
  if (route === "/sitemap") return lastCommitDate(SITEMAP_SOURCES);
  if (/^\/verhuur\/(bouwdroger|ventilator|kachel)\//.test(route)) return lastCommitDate(TOESTEL_SOURCES);
  if (route.startsWith("/verhuur/toebehoren/")) return lastCommitDate(TOEBEHOREN_SOURCES);
  if (route.startsWith("/realisaties/")) return lastCommitDate(REALISATIE_SOURCES);
  const taal = vertaaldeRoute.match(/^\/(fr|en)\//)?.[1];
  if (REGIO_SLUGS.includes(route)) {
    const data = taal ? `src/data/regios-${taal}/${route.slice("/bouwdroger-huren-".length)}.ts` : "src/data/regios.ts";
    return lastCommitDate([...REGIO_SOURCES, data]);
  }
  if (route.startsWith("/bouwdroger-huren-")) {
    const bron = taal ? `src/data/gemeenten-${taal}` : "src/data/gemeenten.ts";
    const voorbeeld = taal ? [] : ["src/pages/plaats/Huurvoorbeeld.tsx", "src/data/afhalen.ts", "src/lib/afhalen.ts"];
    const advies = STEDEN.has(vertaaldeRoute) ? ["src/pages/plaats/stadsadvies.ts"] : [];
    return lastCommitDate([...GEMEENTE_SOURCES, bron, ...voorbeeld, ...advies]);
  }
  if (route.startsWith("/levering/pakket/")) {
    return lastCommitDate(["src/pages/PackageDetailPage.tsx", "src/data/packages.ts", "src/data/tarieven.ts"]);
  }
  const source = ROUTE_SOURCES[route];
  if (source) return lastCommitDate(Array.isArray(source) ? source : [source]);
  unmappedRoutes.add(route);
  return today;
}

const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/*
  Elke URL krijgt zijn taalversies als `<xhtml:link>`, ook naar zichzelf: zo
  wil Google het, en zo staat het ook in de `<head>` van de pagina. Een
  alternate naar een pagina die zelf niet in de sitemap staat (noindex) laten
  we weg — die zou op een URL wijzen die we tegelijk uit de index houden.
*/
const inSitemap = new Set(routes);
const alternateRegels = (route) =>
  (ALTERNATES.get(route) ?? [])
    .filter((a) => {
      const p = padVan(a.href);
      return p && inSitemap.has(p);
    })
    .map((a) => `    <xhtml:link rel="alternate" hreflang="${escapeXml(a.hreflang)}" href="${escapeXml(a.href)}"/>`);

const urlBlok = (route) => [
  "  <url>",
  `    <loc>${escapeXml(SITE_URL + route)}</loc>`,
  ...alternateRegels(route),
  `    <lastmod>${lastmodFor(route)}</lastmod>`,
  "  </url>",
].join("\n");

// Search Console kan de indexering per onderdeel tonen. Gebruik één indeling
// voor alle talen, ook als het vertaalde pad een andere vorm heeft.
const VERHUUR = new Set([
  "/", "/prijzen", "/machines", "/verhuur/machines", "/verhuur/pakket",
  "/verhuur/simulator", "/levering", "/afhalen", "/drooggarantie", "/luchtontvochtiger-huren",
]);

function sitemapVoor(route) {
  const nl = nlRoute(route);
  if (STEDEN.has(route)) return "steden";
  if (VERHUUR.has(nl)) return "verhuur";
  if (REGIO_SLUGS.includes(nl)) return "regios";
  if (nl.startsWith("/bouwdroger-huren-")) {
    const taal = route.match(/^\/(fr|en)\//)?.[1] ?? "nl";
    return `gemeenten-${taal}`;
  }
  if (/^\/gids(\/|$)/.test(nl)) return "gidsen";
  if (/^\/realisaties(\/|$)/.test(nl)) return "realisaties";
  if (/^\/verhuur\/(bouwdroger|ventilator|kachel|toebehoren)\//.test(nl)) return "toestellen";
  return "paginas";
}

const xmlVan = (lijst) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    lijst.join("\n"),
    "</urlset>",
    "",
  ].join("\n");

const perDeel = new Map();
for (const route of routes) {
  const naam = sitemapVoor(route);
  if (!perDeel.has(naam)) perDeel.set(naam, []);
  perDeel.get(naam).push(urlBlok(route));
}

const geschreven = [];
for (const [naam, lijst] of perDeel) {
  if (!lijst.length) continue;
  writeFileSync(join(DIST, `sitemap-${naam}.xml`), xmlVan(lijst));
  geschreven.push([naam, lijst.length]);
}

/*
  `sitemap.xml` blijft het adres dat in robots.txt en bij Search Console staat,
  maar is nu een index. Zo hoeft er aan de ingediende sitemap niets te
  veranderen en verschijnen de delen er vanzelf onder.
*/
const index = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...geschreven.map(([naam]) =>
    [
      "  <sitemap>",
      `    <loc>${SITE_URL}/sitemap-${naam}.xml</loc>`,
      "  </sitemap>",
    ].join("\n"),
  ),
  "</sitemapindex>",
  "",
].join("\n");

writeFileSync(join(DIST, "sitemap.xml"), index);

/**
 * `dateModified` per pagina, uit dezelfde git-datum als de `lastmod` hierboven.
 *
 * De sitemap vertelde wanneer een pagina voor het laatst veranderde, de pagina
 * zelf niet. Voor een AI-antwoordmachine is dat het verschil tussen een prijs
 * citeren en durven zeggen van wanneer die prijs is: zonder datum is elke
 * bewering even oud. Klassieke zoekmachines doen er voor een dienstpagina
 * weinig mee, antwoordmachines wel.
 *
 * Het gebeurt hier en niet in `<PageMeta>` omdat de datum uit de git-historie
 * komt, en die is er tijdens het renderen niet. Dezelfde reden waarom de
 * charset hierboven pas na de build op zijn plaats gezet wordt.
 */
function injectDateModified(file, route) {
  const html = readFileSync(file, "utf8");
  /*
    Niet `<link rel="canonical"`: vite-react-ssg zet er een `data-rh="true"`
    tussen, zodat die vorm nergens matchte en het hele blok stil oversloeg.
  */
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i)?.[1];
  if (!canonical) return false;
  /*
    Bewust zonder `isPartOf` en `publisher`. Die zouden met een `@id` naar de
    WebSite en de organisatie wijzen, en die knopen staan niet op elke pagina —
    dan verwijst dit blok naar iets dat er niet is, precies het probleem dat
    `withOrganization()` in src/lib/schema.ts oplost. Een WebPage met een datum
    is op zichzelf compleet.
  */
  // De taal uit `<html lang>`, die PageMeta per pagina zet: een Franse pagina
  // met `inLanguage: "nl-BE"` spreekt haar eigen hreflang tegen.
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/i)?.[1] ?? "nl-BE";
  const node = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": canonical,
    url: canonical,
    inLanguage: lang,
    dateModified: lastmodFor(route),
  };
  // Ook bij opnieuw draaien op dezelfde build maar één datum per pagina.
  const tag = `<script data-seo-date type="application/ld+json">${JSON.stringify(node)}</script>`;
  const schoon = html.replace(/<script data-seo-date type="application\/ld\+json">[^<]*<\/script>/g, "");
  writeFileSync(file, schoon.replace("</head>", `${tag}</head>`));
  return true;
}

/*
  Alleen op wat geïndexeerd wordt. Een bevestigingspagina een wijzigingsdatum
  geven zegt niets — die pagina hoort sowieso nergens in een antwoord.
*/
let dated = 0;
for (const file of indexeerbarePaginas) {
  const route = toRoute(file);
  if (route.includes("*") || route === "/404") continue;
  // Tel wat er écht geschreven is, niet wat we geprobeerd hebben: de vorige
  // versie meldde 25 pagina's terwijl er nul een datum kregen.
  if (injectDateModified(file, route)) dated++;
}
if (dated !== routes.length) {
  throw new Error(`[seo] dateModified op ${dated} van ${routes.length} pagina's — canonical niet gevonden?`);
}

const robots = `# Vernast Bouwdrogers — robots.txt (gegenereerd door scripts/generate-seo-files.mjs)
#
# Alles staat open. Voor een lokale dienstverlener is gevonden worden het hele
# punt: zowel in klassieke zoekresultaten als in de antwoorden van AI-assistenten.
#
# De AI-crawlers staan hieronder in twee groepen. Wil je ooit stoppen met het
# voeden van modeltraining maar wél geciteerd blijven worden in AI-antwoorden,
# zet dan enkel de eerste groep op Disallow.

# --- Klassieke zoekmachines ---
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Applebot
Allow: /

# --- AI-crawlers die trainingsdata verzamelen ---
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

User-agent: meta-externalagent
Allow: /

# --- AI-crawlers die live antwoorden ophalen en bronnen citeren ---
# Deze bepalen of Vernast als bron verschijnt wanneer iemand een assistent
# vraagt waar hij een bouwdroger huurt.
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

# --- Sociale previews ---
User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

User-agent: LinkedInBot
Allow: /

# --- Alle overige ---
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

writeFileSync(join(DIST, "robots.txt"), robots);

/**
 * llms.txt — het equivalent van robots.txt voor AI-antwoordmachines.
 *
 * Een assistent die "waar huur ik een bouwdroger in Antwerpen" beantwoordt,
 * heeft geen tijd om 71 pagina's te lezen. Dit bestand zet de feiten die hij
 * nodig heeft bovenaan: wat we doen, waar, tegen welke voorwaarden, en welke
 * pagina's het diepere antwoord bevatten. Alles hier moet ook op de site zelf
 * staan — dit is een index, geen aparte waarheid.
 */
const title = (route) => {
  const html = readFileSync(join(DIST, route === "/" ? "index.html" : `${route.slice(1)}.html`), "utf8");
  return html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.replace(/\s*\|.*$/, "").trim() ?? route;
};

/**
 * De tarieflijst, gelezen uit de geprerenderde /prijzen.
 *
 * Niet overgetypt maar uit de `OfferCatalog` van die pagina gehaald, zodat
 * llms.txt onmogelijk een ander bedrag kan noemen dan de site zelf. Wie hier
 * iets zou verzinnen, geeft een AI-assistent een prijs mee die de klant nooit
 * te zien krijgt.
 */
function priceLines() {
  const file = join(DIST, "prijzen.html");
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(
    /<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi
  )) {
    let parsed;
    try {
      parsed = JSON.parse(match[1]);
    } catch {
      continue;
    }
    /*
      De catalogus zit sinds de `@graph`-omslag niet meer bovenaan het blok maar
      ernaast, samen met de organisatie waar `seller` naar verwijst. Zoek daarom
      op beide plaatsen; bleef dit op de top-level kijken, dan viel de volledige
      prijslijst stil uit llms.txt weg en had geen enkele AI-assistent nog een
      tarief om te citeren.
    */
    const blocks = Array.isArray(parsed) ? parsed : [parsed, ...(parsed["@graph"] ?? [])];
    const block = blocks.find((b) => b?.["@type"] === "OfferCatalog");
    if (!block) continue;
    return block.itemListElement.map(
      (offer) => `- ${offer.name}: € ${offer.price} per dag (excl. btw) — ${offer.url}`
    );
  }
  return [];
}

/** De pagina's waar een AI-antwoord daadwerkelijk iets aan heeft. */
const KEY_PAGES = [
  "/prijzen",
  "/machines",
  "/nieuwbouw-drogen",
  "/waterschade",
  "/renovatie",
  "/levering",
  "/afhalen",
  // De informatiepagina legt de logistiek uit; deze route toont het actuele
  // gamma, de beschikbaarheid en de reservatieflow.
  "/verhuur/machines",
  "/luchtontvochtiger-huren",
  "/gids",
  "/gids/hoe-lang-moet-chape-drogen",
  "/gids/condensdroger-of-adsorptiedroger",
  "/gids/stroomverbruik-bouwdroger",
  "/bouwdroger-huren-antwerpen",
  "/bouwdroger-huren-oost-vlaanderen",
  ...STEDEN,
  "/bouwdroger-huren-vlaams-brabant",
  "/bouwdroger-huren-west-vlaanderen",
  "/bouwdroger-huren-limburg",
  "/realisaties",
  "/over-ons",
  "/contact",
];

const llms = `# Vernast Bouwdrogers

> Belgisch familiebedrijf uit Aartselaar dat professionele bouwdrogers,
> ventilatoren en bouwkachels verhuurt. U kunt losse toestellen huren of een
> droogpakket met plaatsing en vochtmetingen laten berekenen.

## Kerngegevens

- Magazijn en afhaalpunt: Boomsesteenweg 12, Unit 11, 2630 Aartselaar, België
- Maatschappelijke zetel: Vernast, Ballaarstraat 99, 2018 Antwerpen, België
- Telefoon: +32 3 689 90 65
- E-mail: info@vernast-bouwdrogers.be
- Openingsuren: maandag t/m vrijdag, 08:00–17:00
- [Levering en ophaling](${SITE_URL}/levering) op afspraak. De transportkosten hangen af van de postcode en van de keuze tussen losse toestellen en een droogpakket.
- [Zelf afhalen in Aartselaar](${SITE_URL}/afhalen) op afspraak, zonder transportkosten.

## Huurprijzen per toestel

${priceLines().join("\n")}

Het huurtarief hangt af van de huurperiode. Bekijk de
[huurprijzen en voorwaarden](${SITE_URL}/prijzen) voor uw gewenste duur.

## Belangrijkste pagina's

${KEY_PAGES.filter((p) => routes.includes(p))
  .map((p) => `- [${title(p)}](${SITE_URL}${p})`)
  .join("\n")}

## Volledige index

- [Sitemap](${SITE_URL}/sitemap.xml)
`;

writeFileSync(join(DIST, "llms.txt"), llms);

console.log(
  `[seo] sitemap.xml met ${routes.length} URL's, robots.txt en llms.txt geschreven voor ${SITE_URL}` +
    ` — dateModified op ${dated} pagina's`
);

if (unmappedRoutes.size > 0) {
  console.warn(
    `[seo] ${unmappedRoutes.size} route(s) zonder bron in ROUTE_SOURCES — lastmod staat op vandaag ` +
      `en IndexNow pingt ze elke deploy: ${[...unmappedRoutes].sort().join(", ")}`
  );
}
