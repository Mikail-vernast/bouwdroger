import { overlapt, type Kamer, type Vak } from "@/huis3d/woning";

/*
  What lies about on an attic: piles of moving boxes, a plastic crate, a suitcase, a rolled-up
  rug, an old chair. An empty attic floor read as a bare deck; with stuff on it you see straight
  away what a roof leak costs (Brent 01-12-2026). Pure placement, no three.js: ZolderRommel.tsx
  draws it and lets each piece soak once the water reaches it.

  The groups are laid out around where the water comes in (`bron`): one pile close by, which the
  water reaches early; the rug a bit further; the rest further off, so a small leak leaves them
  dry and a bigger m² takes them too. All of it stays clear of the stream, the stairwell and the
  low eaves, and, when the house splits, on the open side, where you can see it.
*/

export type RommelSoort = "doos" | "opendoos" | "bak" | "koffer" | "tapijt" | "stoel" | "matras" | "rek" | "kast" | "lamp";

/** One piece, in the world: (x, z) the centre of its footprint, y its underside above the floor. */
export interface RommelStuk {
  soort: RommelSoort;
  x: number; z: number; y: number;
  /** Around the vertical axis. */
  rot: number;
  /** Width (local x), depth (local z), height. */
  b: number; d: number; h: number;
  kleur: string;
  /** How far the wet climbs up it once soaked, m (cardboard wicks, plastic hardly). */
  lijn: number;
}

export interface RommelGroep {
  naam: string;
  vak: Vak;
  stukken: RommelStuk[];
}

interface Sjabloon {
  naam: string;
  /** Footprint along the group's own axes. */
  b: number; d: number; h: number;
  /** How far from where the water comes in, m. */
  afstand: number;
  /** The pieces, relative to the footprint's centre (u along b, v along d). */
  stukken: (Omit<RommelStuk, "x" | "z" | "rot"> & { u: number; v: number; rot?: number })[];
}

const KARTON = ["#b98a58", "#c69c68", "#a87d4e", "#bf9461"];

const SJABLONEN: Sjabloon[] = [
  {
    naam: "stapel", b: 1.25, d: 0.6, h: 1.1, afstand: 1.35,
    stukken: [
      { soort: "doos", u: -0.3, v: 0, y: 0, b: 0.6, d: 0.46, h: 0.4, kleur: KARTON[0], lijn: 0.17 },
      { soort: "doos", u: 0.32, v: 0.02, y: 0, b: 0.54, d: 0.5, h: 0.38, kleur: KARTON[1], lijn: 0.16, rot: 0.05 },
      { soort: "doos", u: -0.05, v: 0, y: 0.4, b: 0.66, d: 0.44, h: 0.36, kleur: KARTON[2], lijn: 0, rot: -0.06 },
      { soort: "doos", u: -0.1, v: 0.02, y: 0.76, b: 0.42, d: 0.32, h: 0.28, kleur: KARTON[3], lijn: 0, rot: 0.14 },
    ],
  },
  {
    naam: "tapijt", b: 1.75, d: 0.75, h: 0.42, afstand: 2.1,
    stukken: [
      { soort: "tapijt", u: 0, v: -0.18, y: 0, b: 1.7, d: 0.26, h: 0.26, kleur: "#8f3f2f", lijn: 0.3 },
      { soort: "opendoos", u: 0.45, v: 0.18, y: 0, b: 0.5, d: 0.4, h: 0.34, kleur: KARTON[1], lijn: 0.15, rot: -0.12 },
    ],
  },
  {
    naam: "stoel", b: 1.2, d: 0.6, h: 0.9, afstand: 2.7,
    stukken: [
      { soort: "stoel", u: -0.32, v: 0, y: 0, b: 0.44, d: 0.44, h: 0.86, kleur: "#7a5233", lijn: 0.07, rot: 0.25 },
      { soort: "bak", u: 0.3, v: 0, y: 0, b: 0.58, d: 0.4, h: 0.32, kleur: "#c9ced2", lijn: 0.02 },
    ],
  },
  {
    naam: "hoek", b: 1.4, d: 0.62, h: 0.62, afstand: 3.4,
    stukken: [
      { soort: "koffer", u: -0.34, v: 0, y: 0, b: 0.68, d: 0.48, h: 0.22, kleur: "#33506a", lijn: 0.04 },
      { soort: "doos", u: -0.34, v: 0.02, y: 0.22, b: 0.5, d: 0.38, h: 0.32, kleur: KARTON[3], lijn: 0, rot: 0.08 },
      { soort: "doos", u: 0.38, v: 0, y: 0, b: 0.56, d: 0.5, h: 0.42, kleur: KARTON[0], lijn: 0.17, rot: -0.04 },
    ],
  },
  {
    naam: "kratten", b: 1.1, d: 0.42, h: 0.62, afstand: 1.9,
    stukken: [
      { soort: "bak", u: -0.27, v: 0, y: 0, b: 0.52, d: 0.38, h: 0.3, kleur: "#d4d8db", lijn: 0.02 },
      { soort: "bak", u: -0.27, v: 0, y: 0.3, b: 0.52, d: 0.38, h: 0.3, kleur: "#c6cdd2", lijn: 0, rot: 0.04 },
      { soort: "bak", u: 0.28, v: 0, y: 0, b: 0.52, d: 0.38, h: 0.3, kleur: "#d4d8db", lijn: 0.02, rot: -0.05 },
    ],
  },
  {
    naam: "matras", b: 1.95, d: 0.95, h: 0.3, afstand: 2.5,
    stukken: [
      { soort: "matras", u: 0, v: 0, y: 0, b: 1.9, d: 0.9, h: 0.17, kleur: "#e7e1d3", lijn: 0.25 },
      { soort: "doos", u: 0.55, v: 0.05, y: 0.17, b: 0.4, d: 0.3, h: 0.12, kleur: "#2f6f7a", lijn: 0, rot: 0.2 },
    ],
  },
  {
    naam: "kerst", b: 1.3, d: 0.5, h: 0.5, afstand: 3.0,
    stukken: [
      { soort: "doos", u: 0, v: 0, y: 0, b: 1.25, d: 0.42, h: 0.2, kleur: "#9d4a3c", lijn: 0.14 },
      { soort: "doos", u: -0.3, v: 0, y: 0.2, b: 0.42, d: 0.34, h: 0.26, kleur: KARTON[2], lijn: 0, rot: -0.1 },
      { soort: "doos", u: 0.28, v: 0.02, y: 0.2, b: 0.36, d: 0.3, h: 0.2, kleur: KARTON[1], lijn: 0, rot: 0.12 },
    ],
  },
  {
    naam: "rek", b: 1.05, d: 0.45, h: 1.6, afstand: 4.0,
    stukken: [
      { soort: "rek", u: 0, v: 0, y: 0, b: 1.0, d: 0.4, h: 1.55, kleur: "#7d8288", lijn: 0.05 },
      { soort: "doos", u: -0.22, v: 0, y: 0.06, b: 0.44, d: 0.34, h: 0.34, kleur: KARTON[0], lijn: 0.12 },
      { soort: "doos", u: 0.24, v: 0, y: 0.06, b: 0.4, d: 0.32, h: 0.3, kleur: KARTON[3], lijn: 0.12, rot: 0.06 },
      { soort: "bak", u: -0.2, v: 0, y: 0.56, b: 0.5, d: 0.34, h: 0.28, kleur: "#c9ced2", lijn: 0 },
      { soort: "doos", u: 0.26, v: 0, y: 0.56, b: 0.36, d: 0.3, h: 0.3, kleur: KARTON[1], lijn: 0, rot: -0.05 },
      { soort: "doos", u: 0, v: 0, y: 1.06, b: 0.6, d: 0.34, h: 0.3, kleur: KARTON[2], lijn: 0 },
    ],
  },
  {
    naam: "kast", b: 1.4, d: 0.5, h: 1.6, afstand: 4.6,
    stukken: [
      { soort: "kast", u: -0.2, v: 0, y: 0, b: 0.9, d: 0.45, h: 0.82, kleur: "#6e4a2e", lijn: 0.1 },
      { soort: "lamp", u: 0.48, v: 0, y: 0, b: 0.36, d: 0.36, h: 1.5, kleur: "#3b3b3b", lijn: 0 },
    ],
  },
  {
    naam: "stapel2", b: 1.0, d: 0.5, h: 0.75, afstand: 5.2,
    stukken: [
      { soort: "doos", u: -0.22, v: 0, y: 0, b: 0.5, d: 0.42, h: 0.36, kleur: KARTON[2], lijn: 0.16 },
      { soort: "doos", u: 0.26, v: 0, y: 0, b: 0.44, d: 0.4, h: 0.4, kleur: KARTON[0], lijn: 0.17, rot: 0.07 },
      { soort: "doos", u: 0, v: 0, y: 0.38, b: 0.48, d: 0.36, h: 0.32, kleur: KARTON[3], lijn: 0, rot: -0.1 },
    ],
  },
];

export interface ZolderOpties {
  /** Where the water comes in (x, z). */
  bron: [number, number];
  /** Free height under the roof above the attic floor at depth z, m. */
  vrijeHoogte: (z: number) => number;
  /** Where nothing may stand: the stairwell, other things. */
  vermijd: Vak[];
  /** The house splits at this x and only the side towards `rechts` lies open. */
  open?: { splijt: number; rechts: boolean } | null;
  /** The camera looks in from this side: groups along it would stand in front of the water. */
  kant: "voor" | "achter";
  zij: "links" | "rechts";
}

export function zolderRommel(k: Kamer, o: ZolderOpties): RommelGroep[] {
  const MUUR = 0.1;
  const [bx, bz] = o.bron;
  // The stream lands here: nothing in it.
  const bezet: Vak[] = [...o.vermijd, { x0: bx - 0.6, x1: bx + 0.6, z0: bz - 0.6, z1: bz + 0.6 }];
  let x0 = k.x + MUUR, x1 = k.x + k.w - MUUR;
  if (o.open) {
    if (o.open.rechts) x0 = Math.max(x0, o.open.splijt + 0.25);
    else x1 = Math.min(x1, o.open.splijt - 0.25);
  }
  // Along the two facades on the camera's side the cut walls stand in front: keep clear of them.
  const VOOR = 0.75;
  if (o.zij === "rechts") x1 = Math.min(x1, k.x + k.w - VOOR); else x0 = Math.max(x0, k.x + VOOR);
  const z0 = k.z + (o.kant === "achter" ? VOOR : MUUR), z1 = k.z + k.l - (o.kant === "voor" ? VOOR : MUUR);
  // On a big attic the groups spread out with it: the same distances bunched them in one corner.
  const spreid = Math.min(2, Math.max(1, Math.sqrt(Math.max(0, x1 - x0) * Math.max(0, z1 - z0)) / 4.5));
  const uit: RommelGroep[] = [];
  for (const s of SJABLONEN) {
    let beste: { score: number; vak: Vak; dwars: boolean; cx: number; cz: number } | null = null;
    for (const dwars of [false, true]) {
      // Along x by default; "dwars" turns the group a quarter, along z.
      const hx = (dwars ? s.d : s.b) / 2, hz = (dwars ? s.b : s.d) / 2;
      for (let cx = x0 + hx; cx <= x1 - hx + 1e-6; cx += 0.1) {
        for (let cz = z0 + hz; cz <= z1 - hz + 1e-6; cz += 0.1) {
          const vak = { x0: cx - hx, x1: cx + hx, z0: cz - hz, z1: cz + hz };
          if (bezet.some((b) => overlapt(vak, b))) continue;
          if (Math.min(o.vrijeHoogte(vak.z0), o.vrijeHoogte(vak.z1)) < s.h + 0.12) continue;
          const d = Math.hypot(cx - bx, cz - bz);
          // Far from the camera's side, so a pile doesn't hide the water behind it.
          const voor = o.kant === "voor" ? (cz - k.z) / k.l : (k.z + k.l - cz) / k.l;
          const score = Math.abs(d - s.afstand * spreid) + 0.8 * voor + (dwars ? 0.15 : 0);
          if (!beste || score < beste.score) beste = { score, vak, dwars, cx, cz };
        }
      }
    }
    if (!beste) continue;
    const { vak, dwars, cx, cz } = beste;
    // Keep a passage between the groups.
    bezet.push({ x0: vak.x0 - 0.3, x1: vak.x1 + 0.3, z0: vak.z0 - 0.3, z1: vak.z1 + 0.3 });
    const draai = dwars ? Math.PI / 2 : 0;
    const c = Math.cos(draai), sn = Math.sin(draai);
    uit.push({
      naam: s.naam, vak,
      stukken: s.stukken.map(({ u, v, rot = 0, ...p }) => ({ ...p, x: cx + u * c + v * sn, z: cz - u * sn + v * c, rot: draai + rot })),
    });
  }
  return uit;
}

/** Free height under a pitched roof: the roof's underside above the floor at depth z. */
export function vrijeHoogteOnder(o: { dak: "zadeldak" | "lessenaar" | "plat"; zE: number; yE: number; hoek: number; l: number; yf: number }): (z: number) => number {
  const tan = Math.tan(o.hoek);
  // Rafters, battens and tiles: the underside lies about this far below the plane DakVlak gives.
  const dikte = 0.28;
  return (z) => {
    if (o.dak === "plat") return 2.4;
    const zz = o.dak === "zadeldak" && z < o.l / 2 ? o.l - z : z;
    return o.yE + (o.zE - zz) * tan - dikte - o.yf;
  };
}
