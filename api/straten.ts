/**
 * Straatvoorstellen voor het adresveld van de boeking (07-12-2026, op vraag:
 * "zorg dat mensen sneller hun adres kunnen invullen").
 *
 * Bronnen, in volgorde:
 * - België: de Geopunt-suggestiedienst van de Vlaamse overheid (adresregister,
 *   ook Brussel) — gratis, zonder sleutel, betrouwbaar.
 * - Nederland: de PDOK Locatieserver van de Nederlandse overheid (BAG).
 * - Terugval voor wat die niet kennen (Wallonië, deelgemeenten): Photon, een
 *   zoekmachine op OpenStreetMap. Die publieke server weigert soms; daarom is
 *   hij alleen de reserve.
 *
 * De vraag loopt via deze route en niet rechtstreeks uit de browser, zodat geen
 * van die diensten het IP van de bezoeker ziet: er gaat alleen het getypte
 * stuk straatnaam en de gemeente/postcode naartoe.
 *
 * Alleen straten van dezelfde gemeente of postcode komen terug — een straat van
 * het buurdorp is een verkeerd leveradres. Faalt alles, dan een lege lijst: het
 * veld blijft gewoon een tekstveld.
 */
import { clientIp, gate, tooManyRequests } from "../src/lib/rateLimit.js";

const PHOTON = "https://photon.komoot.io/api/";
const TIMEOUT_MS = 2500;
const middelpunten = new Map<string, [number, number] | null>();

const json = (data: unknown, status = 200, cache = "public, max-age=86400") =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": cache },
  });

interface PhotonFeature {
  geometry?: { coordinates?: [number, number] };
  properties?: { name?: string; postcode?: string; countrycode?: string };
}

async function photon(params: Record<string, string>): Promise<PhotonFeature[]> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(`${PHOTON}?${new URLSearchParams(params)}`, {
      headers: { "user-agent": "vernast-bouwdrogers.be adreshulp" },
      signal: ctrl.signal,
    });
    if (!r.ok) return [];
    const d = (await r.json()) as { features?: PhotonFeature[] };
    return Array.isArray(d.features) ? d.features : [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

/** Hoofdletters en accenten weg, om "Bruxelles" en "bruxelles" gelijk te zien. */
const plat = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

async function haalJson(url: string): Promise<unknown> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const r = await fetch(url, { headers: { accept: "application/json" }, signal: ctrl.signal });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/*
  De Brusselse gemeenten heten in het adresregister vaak Frans, in onze
  plaatsenlijst Nederlands. Beide namen tellen als dezelfde gemeente.
*/
const TWEETALIG: Record<string, string> = {
  brussel: "bruxelles", elsene: "ixelles", "sint-gillis": "saint-gilles", schaarbeek: "schaerbeek",
  ukkel: "uccle", vorst: "forest", "sint-joost-ten-node": "saint-josse-ten-noode", oudergem: "auderghem",
  "watermaal-bosvoorde": "watermael-boitsfort", "sint-pieters-woluwe": "woluwe-saint-pierre",
  "sint-lambrechts-woluwe": "woluwe-saint-lambert", "sint-jans-molenbeek": "molenbeek-saint-jean",
  "sint-agatha-berchem": "berchem-sainte-agathe", laken: "bruxelles", haren: "bruxelles",
  "neder-over-heembeek": "bruxelles",
};

/** "Kerkstraat, Hasselt" → straten waarvan de gemeente de gevraagde is. */
function vanGemeente(regels: unknown[], gemeente: string): string[] {
  const naam = plat(gemeente);
  const goed = new Set([naam, TWEETALIG[naam]].filter(Boolean));
  const uit: string[] = [];
  for (const r of regels) {
    if (typeof r !== "string") continue;
    const komma = r.lastIndexOf(",");
    if (komma < 1) continue;
    const straat = r.slice(0, komma).trim();
    if (goed.has(plat(r.slice(komma + 1))) && !uit.includes(straat)) uit.push(straat);
  }
  return uit.slice(0, 6);
}

async function geopunt(q: string, gemeente: string): Promise<string[]> {
  if (!gemeente) return [];
  const d = (await haalJson(
    `https://geo.api.vlaanderen.be/geolocation/v4/Suggestion?${new URLSearchParams({ q: `${TWEETALIG[plat(gemeente)] ?? gemeente} ${q}`, c: "25" })}`,
  )) as { SuggestionResult?: unknown[] } | null;
  return vanGemeente(d?.SuggestionResult ?? [], gemeente);
}

async function pdok(q: string, gemeente: string): Promise<string[]> {
  if (!gemeente) return [];
  const qs = new URLSearchParams({ q: `${q} ${gemeente}`, rows: "25" });
  qs.append("fq", "type:weg");
  const d = (await haalJson(`https://api.pdok.nl/bzk/locatieserver/search/v3_1/suggest?${qs}`)) as {
    response?: { docs?: { weergavenaam?: unknown }[] };
  } | null;
  return vanGemeente((d?.response?.docs ?? []).map((x) => x.weergavenaam), gemeente);
}

async function middelpunt(pc: string, gemeente: string, land: string): Promise<[number, number] | null> {
  const sleutel = `${land}:${pc}`;
  if (middelpunten.has(sleutel)) return middelpunten.get(sleutel) ?? null;
  const treffers = await photon({ q: `${pc} ${gemeente}`.trim(), layer: "city", limit: "5" });
  const goed = treffers.find((f) => f.properties?.countrycode === land) ?? treffers[0];
  const c = goed?.geometry?.coordinates;
  const punt: [number, number] | null = c ? [c[1], c[0]] : null;
  if (punt) middelpunten.set(sleutel, punt);
  return punt;
}

export async function GET(request: Request): Promise<Response> {
  const limit = gate(clientIp(request), 120, 240);
  const attempt = limit.attempt();
  if (!attempt.allowed) return tooManyRequests(attempt.retryAfter);

  const url = new URL(request.url);
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 60);
  const pc = (url.searchParams.get("pc") ?? "").trim();
  const gemeente = (url.searchParams.get("gem") ?? "").trim().slice(0, 60);
  const land = url.searchParams.get("land") === "NL" ? "NL" : "BE";

  // Alleen letters, spaties, koppeltekens en apostrofs: een straatnaam, geen vrije zoekvraag.
  if (q.length < 3 || !/^[\p{L}\s'’.-]+$/u.test(q) || !/^\d{4}$/.test(pc)) return json({ straten: [] });
  if (!/^[\p{L}\s'’.-]*$/u.test(gemeente)) return json({ straten: [] });

  const accepted = limit.accept();
  if (!accepted.allowed) return json({ straten: [] }, 200, "no-store");

  const officieel = land === "NL" ? await pdok(q, gemeente) : await geopunt(q, gemeente);
  if (officieel.length) return json({ straten: officieel });

  const punt = await middelpunt(pc, gemeente, land);
  const params: Record<string, string> = { q, layer: "street", limit: "25" };
  if (punt) {
    params.lat = String(punt[0]);
    params.lon = String(punt[1]);
  }
  const treffers = await photon(params);
  const straten: string[] = [];
  for (const f of treffers) {
    const naam = f.properties?.name;
    const post = (f.properties?.postcode ?? "").replace(/\s+/g, "");
    if (!naam || f.properties?.countrycode !== land || !post.startsWith(pc)) continue;
    if (!straten.includes(naam)) straten.push(naam);
    if (straten.length >= 6) break;
  }
  return json({ straten });
}
