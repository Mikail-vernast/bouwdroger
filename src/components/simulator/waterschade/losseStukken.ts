/*
  Water that stood long enough makes the floor work (Brent 11-12-2026: "show that the planks and
  the floor start to go crooked"): solid planks swell and push up — one end lifts, or two planks
  meet in a ridge (tenting) — and tiles come loose and sit crooked. This picks which ones, on the
  floor's own layout, so a lifted plank is exactly a plank of the texture underneath.
*/
import type { Kamer, Vak } from "@/huis3d/woning";
import type { WaterKaart } from "./plaatsing";

export type Vloersoort = "tegelwarm" | "tegelklein" | "visgraat" | "planken";

/** The planks texture (planken.webp, 1.2 × 2.0 m per tile): six planks of 20 cm side by side, 2 m
 *  long along z, staggered — per plank column where its end joint lies in the tile (z, m). Measured
 *  from the texture (with three's flipY: z = 2 − the image row). */
export const PLANK_BREED = 0.2;
export const PLANK_LANG = 2.0;
const PLANK_EIND = [0.455, 1.926, 0.254, 1.41, 0.172, 0.496];
/** Tile sizes; the grid starts at the world origin, as the floor's world UV lays it. */
const TEGEL: Partial<Record<Vloersoort, number>> = { tegelwarm: 0.6, tegelklein: 0.3 };

export interface LosStuk {
  soort: "plank" | "tegel";
  vloer: Vloersoort;
  /** Footprint on the floor (world x/z). */
  x0: number; x1: number; z0: number; z1: number;
  /** How it comes up: one end/edge lifts (hinging on the opposite one), or a ridge with its neighbour. */
  hoe: "eind" | "nok";
  /** The edge it hinges on: -x, +x, -z, +z. */
  scharnier: "x0" | "x1" | "z0" | "z1";
  /** How far the lifted edge comes up (m). */
  hoog: number;
}

function hash(a: number, b: number): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

/**
 * The pieces that come loose: only where the water stood well inside (not at its edge), on wood
 * planks and tiles (herringbone stays flat, it has no long boards to lift), away from furniture
 * and the stairwell. A few per room, more on a bigger wet floor.
 */
export function losseStukken(o: {
  kaart: WaterKaart; bereik: number; kamers: readonly Kamer[]; vloerVan: (k: Kamer) => Vloersoort;
  bezet: readonly Vak[]; zaad?: number;
}): LosStuk[] {
  const { kaart, bereik } = o;
  const zaad = o.zaad ?? 0;
  const natIn = (x: number, z: number) => {
    const i = Math.floor(x / kaart.cel), j = Math.floor(z / kaart.cel);
    if (i < 0 || j < 0 || i >= kaart.nx || j >= kaart.nz) return false;
    const c = j * kaart.nx + i;
    return kaart.afstand[c] <= bereik - 0.35 && kaart.rand[c] > 0.25;
  };
  const vrij = (x0: number, x1: number, z0: number, z1: number) =>
    !o.bezet.some((v) => x0 < v.x1 + 0.08 && x1 > v.x0 - 0.08 && z0 < v.z1 + 0.08 && z1 > v.z0 - 0.08);
  const helemaalNat = (x0: number, x1: number, z0: number, z1: number) => {
    for (let x = x0 + 0.05; x <= x1 - 0.04; x += 0.1) for (let z = z0 + 0.05; z <= z1 - 0.04; z += 0.1) if (!natIn(x, z)) return false;
    return natIn(x1 - 0.05, z1 - 0.05);
  };
  const uit: LosStuk[] = [];
  for (const k of o.kamers) {
    const vloer = o.vloerVan(k);
    const binnen = (x0: number, x1: number, z0: number, z1: number) => x0 >= k.x + 0.06 && x1 <= k.x + k.w - 0.06 && z0 >= k.z + 0.06 && z1 <= k.z + k.l - 0.06;
    const kandidaten: (LosStuk & { score: number; kol?: number })[] = [];
    if (vloer === "planken") {
      for (let c = Math.ceil(k.x / PLANK_BREED); (c + 1) * PLANK_BREED <= k.x + k.w; c++) {
        const e = PLANK_EIND[mod(c, 6)];
        const x0 = c * PLANK_BREED, x1 = x0 + PLANK_BREED;
        for (let n = Math.floor((k.z - e) / PLANK_LANG); e + n * PLANK_LANG < k.z + k.l; n++) {
          const z0 = e + n * PLANK_LANG, z1 = z0 + PLANK_LANG;
          if (!binnen(x0, x1, z0, z1) || !vrij(x0, x1, z0, z1) || !helemaalNat(x0, x1, z0, z1)) continue;
          const h = hash(c + zaad, n);
          kandidaten.push({ soort: "plank", vloer, x0, x1, z0, z1, hoe: "eind", scharnier: h < 0.5 ? "z0" : "z1", hoog: 0.06 + 0.04 * hash(n, c), score: h, kol: c });
        }
      }
    } else if (TEGEL[vloer]) {
      const t = TEGEL[vloer]!;
      for (let i = Math.ceil(k.x / t); (i + 1) * t <= k.x + k.w; i++) for (let j = Math.ceil(k.z / t); (j + 1) * t <= k.z + k.l; j++) {
        const x0 = i * t, x1 = x0 + t, z0 = j * t, z1 = z0 + t;
        if (!binnen(x0, x1, z0, z1) || !vrij(x0, x1, z0, z1) || !helemaalNat(x0, x1, z0, z1)) continue;
        const h = hash(i + zaad, j + 7);
        const kant = (["x0", "x1", "z0", "z1"] as const)[Math.floor(hash(j, i) * 4) % 4];
        kandidaten.push({ soort: "tegel", vloer, x0, x1, z0, z1, hoe: "eind", scharnier: kant, hoog: t * (0.05 + 0.04 * hash(i, j + 3)), score: h });
      }
    }
    if (!kandidaten.length) continue;
    // About one piece per 2.5 m² of the wet floor this room has, 2 to 6.
    const opp = kandidaten.reduce((s, c) => s + (c.x1 - c.x0) * (c.z1 - c.z0), 0);
    const n = Math.max(2, Math.min(6, Math.round(opp / 2.5)));
    kandidaten.sort((a, b) => a.score - b.score);
    const gekozen: typeof kandidaten = [];
    for (const c of kandidaten) {
      if (gekozen.length >= n) break;
      // Spread out: not right next to one already chosen (except the ridge partner below).
      if (gekozen.some((g) => c.x0 < g.x1 + 0.25 && c.x1 > g.x0 - 0.25 && c.z0 < g.z1 + 0.25 && c.z1 > g.z0 - 0.25)) continue;
      gekozen.push(c);
    }
    // The first plank forms a ridge with its neighbour, if that one is free too: the two push
    // against each other and rise along their shared edge.
    const eerste = gekozen.find((g) => g.soort === "plank");
    if (eerste) {
      const buur = kandidaten.find((c) => c.kol === (eerste.kol ?? 0) + 1 && c.z0 < eerste.z1 - 0.8 && c.z1 > eerste.z0 + 0.8 && !gekozen.includes(c));
      if (buur) {
        eerste.hoe = "nok"; eerste.scharnier = "x0"; eerste.hoog = 0.045;
        gekozen.push({ ...buur, hoe: "nok", scharnier: "x1", hoog: 0.045 });
      }
    }
    for (const { score: _s, kol: _k, ...stuk } of gekozen) uit.push(stuk);
  }
  return uit;
}
