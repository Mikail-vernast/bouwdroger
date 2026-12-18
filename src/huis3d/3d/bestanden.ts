/*
  De bestanden die de 3D-woning laadt, op één plek: de pagina haalt ze vooraf
  op (texturen samen met de 3D-chunk, de toestellen vanaf vraag 3), zodat ze er
  al zijn als de 3D ze nodig heeft (de toestellen staan in modellen.ts). Dit bestand importeert niets van three.js,
  zodat de pagina het kan gebruiken zonder de 3D-chunk binnen te halen.
*/
import type { Periode } from "../periode";
import type { Hoek } from "../types";
export const TEXTUUR = {
  baksteen: "/simulator/3d/baksteen.webp",
  arduin: "/simulator/3d/arduin.webp",
  pannen: "/simulator/3d/dakpannen.webp",
  pleister: "/simulator/3d/pleister.webp",
  chape: "/simulator/3d/chape.webp",
  parket: "/simulator/3d/parket.webp",
  grind: "/simulator/3d/grind.webp",
  // Bouwfasen (stap 3): wat er op muur en vloer zit, van ruwbouw tot afgewerkt.
  pleisternat: "/simulator/3d/pleisternat.webp",
  verf: "/simulator/3d/verf.webp",
  vloerplaat: "/simulator/3d/vloerplaat.webp",
  tegelvloer: "/simulator/3d/tegelvloer.webp",
} as const;

/**
 * The cellar (kelder.ts): only loaded when a simulator asks for one, so the drying simulator
 * never fetches them. Soil in section (1 × 3,4 m a tile) and poured concrete (1 × 1 m), the
 * tiles of the damp simulator's cellar render (Vernast: scripts/simulator-textures).
 */
export const KELDER_TEXTUUR = {
  grond: "/simulator/3d/grond.webp",
  beton: "/simulator/3d/beton.webp",
} as const;

/** Grass for the live street (omgeving.ts), 0,6 m a tile: only fetched by a house that turns. */
export const GRAS_TEXTUUR = "/simulator/3d/gras.webp";

/*
  De interieurkit (scripts/simulator-3d/interieur.py en texturen.py): meubels als
  één GLB met een manifest, en de vloer- en wandtegels per kamersoort. Alleen
  geladen als de woning afgewerkt (bewoond) getoond wordt. De GLB komt als gzip-kopie
  (183 kB i.p.v. 670 kB, zie glb.ts): Cloudflare comprimeert .glb zelf niet. Los van de droogsimulator, zodat andere simulators hem
  kunnen hergebruiken.
*/
export const INTERIEUR = {
  glb: "/simulator/3d/interieur/interieur.glb",
  manifest: "/simulator/3d/interieur/interieur.json",
  tex: {
    visgraat: "/simulator/3d/interieur/visgraat.webp",
    planken: "/simulator/3d/interieur/planken.webp",
    tegelwarm: "/simulator/3d/interieur/tegelwarm.webp",
    tegelklein: "/simulator/3d/interieur/tegelklein.webp",
    kalkverf: "/simulator/3d/interieur/kalkverf.webp",
    wandtegel: "/simulator/3d/interieur/wandtegel.webp",
  },
} as const;

/*
  De straat rond de woning: een Blender-render per woningtype (scripts/simulator-3d/straat.py),
  in een achter- en een voorlaag, in drie maten:
    mini   875 × 625, ~25–90 kB per paar: komt altijd eerst, zodat de straat er op
           elke lijn binnen een paar seconden staat.
    klein  1750 × 1250 (AVIF): daarna op een gsm, en op een groot scherm met 3G.
    groot  2800 × 2000 (AVIF): daarna op een groot scherm met een snelle lijn.
  Op een zuinige verbinding (databesparing, 2G) blijft het bij mini.
*/
export type StraatWoning = "rijwoning" | "halfopen" | "open" | "appartement";
export type StraatMaat = "mini" | "klein" | "groot";

export function heeftStraat(woning: string): woning is StraatWoning {
  return woning === "rijwoning" || woning === "halfopen" || woning === "open" || woning === "appartement";
}

/**
 * The widths with a modern apartment block around the unit (straat.py MODERN, PERIODE=na1990):
 * the drying simulator draws a new-build apartment at 9 m (VerhuurSimulatorPage:
 * NIEUWBOUW_BREEDTES). At any other width, and before 1950 (no render), an apartment keeps the
 * brick block: a street that is not there costs the whole picture (StraatVangnet).
 */
const APPARTEMENT_NA1990: ReadonlySet<number> = new Set([90]);

/** The period of the street a house of this type, period and width stands in. */
export function straatPeriodeVan(woning: string, periode: Periode, breedte?: number): Periode {
  if (woning !== "appartement" || periode === "1950-1990") return periode;
  if (periode === "voor1950") return "1950-1990";
  return breedte === undefined || APPARTEMENT_NA1990.has(Math.round(breedte * 10)) ? periode : "1950-1990";
}

/**
 * One render per facade width (BREEDTES), named by decimetres: halfopen-b80-achter.webp.
 * An apartment also has one per number of storeys (1 or 2): the roof edge of the
 * building around it follows the top of the unit, appartement-b90-l2-achter.webp.
 */
/** A building period other than 1950–1990 has its own street, with neighbours of that time: -voor1950, -na1990.
 * An apartment has a brick block (1950–1990) and a modern one (-na1990, see straatPeriodeVan). */
/** `doorsnede` 1|2: the same street with the neighbours on the camera side cut open at that storey (straat.py SNEDE). */
/**
 * `hoek`: the corner the camera looks from. Front right is the street every simulator has; a
 * corner in STRAAT_HOEKEN has its own render (-vl, -ar, -al), the others get front right and
 * straat.tsx mirrors it (straatHoekEcht). A cut street follows the same corner (-snede1-vl);
 * one that is not rendered yet leaves the whole street standing (straat.tsx).
 */
export function straatBeelden(woning: StraatWoning, breedte: number, maat: StraatMaat, lagen = 1, periode: Periode = "1950-1990", doorsnede = 0, hoek?: Hoek): [string, string] {
  const s = maat === "groot" ? "" : `-${maat}`;
  const l = woning === "appartement" ? `-l${Math.min(2, Math.max(1, Math.round(lagen)))}` : "";
  const sp = straatPeriodeVan(woning, periode, breedte);
  const p = sp === "1950-1990" ? "" : `-${sp}`;
  const h = straatHoekEcht(woning, breedte, periode, hoek) ? `-${hoekCode(hoek!)}` : "";
  const b = `${woning}-b${Math.round(breedte * 10)}${l}${p}${doorsnede ? `-snede${doorsnede}` : ""}${h}`;
  // De scherpe maten zijn AVIF: de helft van de bytes van WebP voor dit gras en deze hagen.
  // De mini blijft WebP, die elke browser leest: een browser zonder AVIF (Safari < 16.4)
  // houdt zo de mini-straat, want Straat3D valt erop terug als het scherpe paar mislukt.
  const ext = maat === "mini" ? "webp" : "avif";
  return [`/simulator/straat/${b}-achter${s}.${ext}`, `/simulator/straat/${b}-voor${s}.${ext}`];
}

/**
 * The streets rendered from a corner other than front right (straat.py HOEK), by file name
 * without the layer: a fixed list, so the simulator never asks for a picture that is not there
 * (a 404 cost the whole street, StraatVangnet). `render-straat.sh hoeken` adds each render it
 * finishes on the line under STRAAT_HOEKEN_LIJST.
 */
const STRAAT_HOEKEN: ReadonlySet<string> = new Set([
  // STRAAT_HOEKEN_LIJST
  "open-b100-na1990-al",
  "halfopen-b80-na1990-al",
  "rijwoning-b75-na1990-al",
  "open-b100-voor1950-al",
  "halfopen-b80-voor1950-al",
  "rijwoning-b75-voor1950-al",
  "open-b100-al",
  "halfopen-b80-al",
  "rijwoning-b75-al",
  "open-b100-na1990-ar",
  "halfopen-b80-na1990-ar",
  "rijwoning-b75-na1990-ar",
  "open-b100-voor1950-ar",
  "halfopen-b80-voor1950-ar",
  "rijwoning-b75-voor1950-ar",
  "open-b100-ar",
  "halfopen-b80-ar",
  "rijwoning-b75-ar",
  "open-b100-na1990-vl",
  "rijwoning-b75-na1990-vl",
  "open-b100-voor1950-vl",
  "halfopen-b80-voor1950-vl",
  "rijwoning-b75-voor1950-vl",
  "open-b100-vl",
  "halfopen-b80-vl",
  "rijwoning-b75-vl",
  "halfopen-b80-na1990-vl",
]);

/**
 * A sharp crop round the house (24 x 20 m at 125 px/m, against 50 px/m for the whole picture), laid over it on a
 * large screen: with the house open the picture is enlarged two to three times, and it blurred
 * (Brent, 17-12-2026). Same names with -hd; a fixed list, so one that is not rendered is never asked for.
 */
export const HD_BREED = 24;
export const HD_HOOG = 20;
/** The crop's centre above the picture's, along the up axis: the opened house stands there. */
export const HD_OMHOOG = 3;
const STRAAT_HD: ReadonlySet<string> = new Set([
  // STRAAT_HD_LIJST
  "halfopen-b80-snede1-al",
  "halfopen-b80-snede1-vl",
  "halfopen-b80-snede2-al",
  "halfopen-b80-snede2-vl",
  "halfopen-b80-na1990-snede1-al",
  "halfopen-b80-na1990-snede1-vl",
  "halfopen-b80-na1990-snede2-al",
  "halfopen-b80-na1990-snede2-vl",
  "appartement-b90-l1",
  "appartement-b90-l1-na1990",
  "appartement-b90-l2",
  "appartement-b90-l2-na1990",
  "halfopen-b80",
  "halfopen-b80-al",
  "halfopen-b80-ar",
  "halfopen-b80-na1990",
  "halfopen-b80-na1990-al",
  "halfopen-b80-na1990-ar",
  "halfopen-b80-na1990-vl",
  "halfopen-b80-vl",
  "open-b100",
  "open-b100-al",
  "open-b100-ar",
  "open-b100-na1990",
  "open-b100-na1990-al",
  "open-b100-na1990-ar",
  "open-b100-na1990-vl",
  "open-b100-vl",
  "rijwoning-b75",
  "rijwoning-b75-al",
  "rijwoning-b75-ar",
  "rijwoning-b75-na1990",
  "rijwoning-b75-na1990-al",
  "rijwoning-b75-na1990-ar",
  "rijwoning-b75-na1990-snede1",
  "rijwoning-b75-na1990-snede1-al",
  "rijwoning-b75-na1990-snede1-ar",
  "rijwoning-b75-na1990-snede1-vl",
  "rijwoning-b75-na1990-snede2",
  "rijwoning-b75-na1990-snede2-al",
  "rijwoning-b75-na1990-snede2-ar",
  "rijwoning-b75-na1990-snede2-vl",
  "rijwoning-b75-na1990-vl",
  "rijwoning-b75-snede1",
  "rijwoning-b75-snede1-al",
  "rijwoning-b75-snede1-ar",
  "rijwoning-b75-snede1-vl",
  "rijwoning-b75-snede2",
  "rijwoning-b75-snede2-al",
  "rijwoning-b75-snede2-ar",
  "rijwoning-b75-snede2-vl",
  "rijwoning-b75-vl",
]);

/** The sharp crop [back, front] for a street, or null when there is none. */
export function straatHd(woning: StraatWoning, breedte: number, lagen = 1, periode: Periode = "1950-1990", doorsnede = 0, hoek?: Hoek): [string, string] | null {
  const [achter] = straatBeelden(woning, breedte, "groot", lagen, periode, doorsnede, hoek);
  const naam = achter.slice(achter.lastIndexOf("/") + 1).replace("-achter.avif", "");
  return STRAAT_HD.has(naam) ? [`/simulator/straat/${naam}-hd-achter.avif`, `/simulator/straat/${naam}-hd-voor.avif`] : null;
}

/** A corner as a key, for comparing two of them: front right when there is none. */
export const hoekSleutel = (h: Hoek | undefined) => `${h?.kant ?? "voor"}-${h?.zij ?? "rechts"}`;

const hoekCode = (h: Hoek) => `${h.kant === "voor" ? "v" : "a"}${h.zij === "links" ? "l" : "r"}`;

/** Whether `hoek` has a render of its own for this street; if not, straat.tsx mirrors front right. */
export function straatHoekEcht(woning: StraatWoning, breedte: number, periode: Periode = "1950-1990", hoek?: Hoek): boolean {
  if (!hoek || woning === "appartement") return false;
  const c = hoekCode(hoek);
  if (c === "vr") return false;
  const p = periode === "1950-1990" ? "" : `-${periode}`;
  return STRAAT_HOEKEN.has(`${woning}-b${Math.round(breedte * 10)}${p}-${c}`);
}

/**
 * The storey at which the neighbours in front of the opened house stand cut open with it (1 ground
 * floor, 2 first floor), or 0: whole. A terraced house has them at both sides, a semi-detached one
 * only its attached half, on the left; from there its roof hid the rooms and the party wall stuck
 * through it (Brent, 18-12-2026).
 */
export function buurSnede(woning: string, zij: Hoek["zij"], act: number, lagen: number): 0 | 1 | 2 {
  if (woning !== "rijwoning" && !(woning === "halfopen" && zij === "links")) return 0;
  return act <= 0 ? 1 : act === 1 && act < lagen ? 2 : 0;
}

type Verbinding = { saveData?: boolean; effectiveType?: string };
export type Budget3D = "geen" | "zuinig" | "later" | "meteen";

/**
 * How much the 3D may cost on this device.
 * "geen":   ≤ 1 GB memory: the SVG house stays, the 3D chunk (~260 kB gz) is never fetched.
 * "zuinig": data saver or 2G: the 3D still comes, but only after the page has
 *           loaded and with the smallest street picture.
 * "later":  3G, where the chunk would compete with the question photos, so it
 *           waits for the page load.
 * "meteen": everything else.
 * Before, data saver, 2G and 2 GB phones never got the 3D at all; a 2 GB phone
 * runs this scene fine, and the house is the point of the page.
 */
export function budget3D(): Budget3D {
  const n = navigator as Navigator & { connection?: Verbinding; deviceMemory?: number };
  const c = n.connection;
  if (n.deviceMemory !== undefined && n.deviceMemory <= 1) return "geen";
  if (c?.saveData || c?.effectiveType === "2g" || c?.effectiveType === "slow-2g") return "zuinig";
  return c?.effectiveType === "3g" ? "later" : "meteen";
}

/**
 * Which street picture replaces the mini one. A large screen gets the 2800 px pair
 * (~370 kB AVIF) only on a fast line; on 3G it gets the 1750 px pair (~165 kB), the same
 * one a phone gets, which is still sharp at the size the street is drawn.
 */
export function straatMaat(budget: Budget3D, gsm: boolean): StraatMaat {
  if (budget === "zuinig") return "mini";
  return gsm || budget === "later" ? "klein" : "groot";
}

/*
  Diagnose: met ?diag=1 in de URL toont de simulator wat hij beslist en laadt
  (WebGL, budget, 3D, straat). Zo zie je op een gsm zonder ontwikkelaarstools
  waarom er iets niet verschijnt.
*/
export const DIAG = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("diag");
const diagStand: Record<string, string> = {};
export function meld(sleutel: string, waarde: string): void {
  if (!DIAG) return;
  diagStand[sleutel] = `${waarde} @${(performance.now() / 1000).toFixed(1)}s`;
  window.dispatchEvent(new CustomEvent("ds-diag", { detail: { ...diagStand } }));
}
export function diagNu(): Record<string, string> {
  return { ...diagStand };
}


const gevraagd = new Set<string>();
/** Haalt bestanden op de achtergrond binnen (lage prioriteit), elk hooguit één keer. */
/**
 * Runs `fn` once the page has settled: `wacht` ms after now, then in the browser's next idle
 * moment. For files a later step needs: they must not compete with what is on screen now.
 * Returns a cancel function, for an effect's cleanup.
 */
export function naRust(fn: () => void, wacht = 1200): () => void {
  let idle = 0;
  const t = window.setTimeout(() => {
    idle = typeof window.requestIdleCallback === "function"
      ? window.requestIdleCallback(fn, { timeout: 3000 })
      : window.setTimeout(fn, 0);
  }, wacht);
  return () => {
    window.clearTimeout(t);
    if (idle && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
  };
}

const gewarmd = new Set<string>();
/**
 * Fetch pictures into the HTTP cache in the background, at low priority and without a preload
 * link (Chrome warns about a preload left unused for a while). The street decodes them itself,
 * off the main thread (straat.tsx, laadScherp).
 */
export function warm(urls: readonly string[]): void {
  for (const src of urls) {
    if (gewarmd.has(src)) continue;
    gewarmd.add(src);
    fetch(src, { priority: "low" } as RequestInit).catch(() => gewarmd.delete(src));
  }
}

export function voorlaad(urls: readonly string[], als: "image" | "fetch" = "fetch"): void {
  for (const href of urls) {
    if (gevraagd.has(href)) continue;
    gevraagd.add(href);
    const l = document.createElement("link");
    l.rel = "preload";
    l.as = als;
    l.href = href;
    // three.js laadt met crossOrigin "anonymous"; zonder hetzelfde attribuut matcht de
    // preload niet en haalt de browser alles twee keer op.
    l.crossOrigin = "anonymous";
    l.setAttribute("fetchpriority", "low");
    document.head.appendChild(l);
  }
}

/** Size of the street picture in metres. Must match SCHAAL and RESX/RESY in straat.py. */
export const STRAAT_BREED = 56;
export const STRAAT_HOOG = (STRAAT_BREED * 2500) / 3500;
/** The picture is centred this far in front of the middle of the house. */
export const STRAAT_VOOR = 3;

/**
 * Keeps the view inside the street picture from top to bottom. In a tall, narrow panel the frame
 * round the house was higher than the picture, and a strip of bare paper showed above the street
 * (Brent, 17-12-2026). It moves the centre first and zooms in only when the view is taller than
 * the picture. `midden` is the picture's centre on the same axis as `cy`; `hoogte` is in pixels.
 */
export function binnenStraat(cy: number, zoom: number, hoogte: number, midden: number): { cy: number; zoom: number } {
  // A hair inside the edge, so rounding never shows a line of paper.
  const halfBeeld = STRAAT_HOOG / 2 - 0.1;
  const z = Math.max(zoom, hoogte / (2 * halfBeeld));
  const speling = Math.max(0, halfBeeld - hoogte / (2 * z));
  return { cy: Math.min(midden + speling, Math.max(midden - speling, cy)), zoom: z };
}
