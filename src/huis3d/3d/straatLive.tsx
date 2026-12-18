import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useThree } from "@react-three/fiber";
import {
  BufferAttribute, BufferGeometry, ClampToEdgeWrapping, Color, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh, LinearFilter, Matrix4, Mesh, NoBlending, NoColorSpace,
  OrthographicCamera, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, type Texture, TextureLoader, Vector2, Vector3, Vector4, WebGLRenderTarget, type WebGLRenderer,
} from "three";
import { FH } from "../maten";
import type { Periode } from "../periode";
import type { Vak } from "../woning";
import { straatPeriodeVan, warm, type StraatWoning } from "./bestanden";

/*
  The street in real 3D, for while the camera turns. The street picture (straat.tsx) is made for one
  corner, so it goes as soon as the house turns; what stood in for it was bare grass and a road, and
  the whole garden and street seemed to vanish (Brent, 17-12-2026). This is the same street, from the
  same script (scripts/simulator-3d/straat-live.py): every house, hedge, tree, fence and car where the
  picture has it, in the colours measured in that picture.

  Nothing here is lit by the scene. The picture's light is baked in, with a sun that stands at the same
  side of the camera in every corner, so the shaders work in display colours with that sun. Trees and
  shrubs are sprites: the camera only ever goes round, never up or down, so one picture of each is right
  from everywhere.
*/

export interface Data {
  mat: string[];
  verf: [number, number, number][];
  /** Material, then x0 x1 y0 y1 z0 z1 in mm. */
  blok: number[][];
  /** Material, then the corners of a flat face, in mm. */
  vlak: number[][];
  /** cm: x0 x1 z0 z1 height. */
  haag: number[][];
  /** cm: x z radius height, and the height it stands at. */
  struik: number[][];
  /** Which tree, then x z height in cm. */
  boom: number[][];
  /** cm: x, the nose's z, its direction (±1 along z, ±2 along x), the paint. */
  auto: number[][];
  tuinset: number[][];
}
interface Auto { mat: string[]; tri: number[][] }
interface Plant { breed: number; onder: number; boven: number }

const MAP = "/simulator/straat-live";
/** The ground picture's size (straat-live.py: 2 x R_LIVE). */
const GROND_M = 72;
/**
 * The widths exported per type, in decimetres: the first is the one with sharp pictures, the others
 * are the house grown or shrunk by the area slider.
 */
const LIVE_BREEDTES: Record<StraatWoning, readonly number[]> = {
  rijwoning: [75, 65, 70, 80, 85, 90], halfopen: [80, 70, 75, 85, 90, 95], open: [100, 95, 105, 110, 115, 120], appartement: [90, 75, 80, 85, 95, 100, 105],
};

/** The live street's name, or null when this street has none. */
export function liveNaam(woning: StraatWoning, w: number, lagen: number, periode: Periode): string | null {
  const p = straatPeriodeVan(woning, periode);
  const b = Math.round(w * 10), i = LIVE_BREEDTES[woning].indexOf(b), n = Math.min(2, Math.max(1, Math.round(lagen)));
  if (i < 0 || p === "voor1950") return null;
  return `${woning}-b${b}${woning === "appartement" ? `-l${n}` : ""}${p === "1950-1990" ? "" : `-${p}`}`;
}

const grondVan = (naam: string) => `${MAP}/${naam.replace("-na1990", "").replace("-l2", "-l1")}-grond.webp`;
const snedeVan = (naam: string, snede: number, zij: "links" | "rechts") => (snede ? `${naam}-snede${snede}-${zij === "rechts" ? "r" : "l"}` : naam);

/** Fetch a live street ahead (the next width on the area slider), so the house never waits for it. */
export function warmLive(naam: string, snede: number, zij: "links" | "rechts"): void {
  haal(`${MAP}/${snedeVan(naam, snede, zij)}.json`).catch(() => undefined);
  warm([grondVan(naam)]);
}

/* ─────────────────────────── geometry ─────────────────────────── */

/** Mean display colour of the simulator's own tiles (straat-live-pak.py prints them): the tile only adds its pattern. */
const TEGEL = { steen: [153, 117, 100], pannen: [66, 67, 69], haag: [23, 43, 13] } as const;
type Soort = "effen" | keyof typeof TEGEL;
/** A modern street is rendered white, but for one kind of house: steen3 (straat.py). */
const soortVan = (m: string, modern: boolean): Soort => (m === "pannen" ? "pannen" : (modern ? m === "steen3" : /^steen(\d|app)/.test(m)) ? "steen" : "effen");

class Bak {
  pos: number[] = []; nrm: number[] = []; uv: number[] = []; kl: number[] = [];
  /** A triangle fan; the normal from the corners, or `n`. */
  waaier(p: number[][], n: number[], uv: (q: number[]) => [number, number], k: readonly number[], glans: number) {
    for (let i = 1; i + 1 < p.length; i++) for (const q of [p[0], p[i], p[i + 1]]) {
      this.pos.push(q[0], q[1], q[2]);
      this.nrm.push(n[0], n[1], n[2]);
      const [a, b] = uv(q);
      this.uv.push(a, b);
      this.kl.push(k[0] / 255, k[1] / 255, k[2] / 255, glans);
    }
  }
  geo(): BufferGeometry {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute("normal", new BufferAttribute(new Float32Array(this.nrm), 3));
    g.setAttribute("uv", new BufferAttribute(new Float32Array(this.uv), 2));
    g.setAttribute("verf", new BufferAttribute(new Float32Array(this.kl), 4));
    return g;
  }
}

/** The vertex colour's fourth number: a window, the bright inside of a house cut open, or neither. */
const glansVan = (m: string) => (m === "glas" ? 1 : /^(binnen$|accent|vloer-|trede)/.test(m) ? 0.5 : 0);
const maat: Record<Soort, [number, number]> = { effen: [1, 1], steen: [3.232, 1.984], pannen: [2.16, 2.16], haag: [1.5, 1.5] };
/** World UV: facades along their own way and up, the roof along its slope. */
function uvVoor(n: number[], s: Soort): (q: number[]) => [number, number] {
  const [a, b] = maat[s];
  if (s === "pannen") { const c = Math.hypot(n[1], n[2]) || 1; return (q) => [q[0] / a, (q[1] * Math.abs(n[2]) / c - q[2] * Math.sign(n[2] || 1) * Math.abs(n[1]) / c) / b]; }
  if (Math.abs(n[1]) > 0.7) return (q) => [q[0] / a, q[2] / b];
  return Math.abs(n[0]) > Math.abs(n[2]) ? (q) => [q[2] / a, q[1] / b] : (q) => [q[0] / a, q[1] / b];
}

const HAAG_KLEUR = [66, 88, 20] as const;

/**
 * The street's scripts cut the two neighbours beside the house open and leave the rest of the row whole.
 * In the picture those stand out of frame, but as the camera turns the next roof swung in over the open
 * rooms and out again (Brent, 18-12-2026). So the rest of the row on that side opens as well: each
 * further pair of houses becomes a copy of the cut pair, fitted to the width of the houses it replaces.
 */
export function openRij(d: Data, zij: "links" | "rechts", w: number, l: number): Data {
  const k = zij === "rechts" ? 1 : -1, huis = k > 0 ? w * 1000 : 0, diep = l * 1000;
  const uiterst = (v: number[], as: number, blok: boolean): [number, number] => {
    if (blok) return [v[1 + as * 2], v[2 + as * 2]];
    let a = Infinity, b = -Infinity;
    for (let i = 1 + as; i < v.length; i += 3) { a = Math.min(a, v[i]); b = Math.max(b, v[i]); }
    return [a, b];
  };
  /** In the row itself, so not across the street nor in the gardens. */
  const inRij = (v: number[], blok: boolean) => { const [a, b] = uiterst(v, 2, blok), m = (a + b) / 2; return m > -800 && m < diep + 800; };
  // Measured away from the house: where each whole roof in the row begins and ends.
  const daken = new Map<number, number>();
  for (const v of d.vlak) {
    if (d.mat[v[0]] !== "pannen" || !inRij(v, false)) continue;
    const [a, b] = uiterst(v, 0, false).map((x) => (x - huis) * k).sort((p, q) => p - q);
    if (a > 0) daken.set(a, Math.max(b, daken.get(a) ?? 0));
  }
  const rij = [...daken].sort((p, q) => p[0] - q[0]);
  // The cut pair fills the space up to the first whole roof; without one there is nothing to open.
  const van = 240, tot = rij[0]?.[0] ?? 0;
  if (tot - van < 4000) return d;
  const plek = (v: number[], blok: boolean) => { const [a, b] = uiterst(v, 0, blok); return ((a + b) / 2 - huis) * k; };
  const uit: Pick<Data, "blok" | "vlak"> = { blok: [], vlak: [] };
  for (const soort of ["blok", "vlak"] as const) {
    const blok = soort === "blok";
    const paar = d[soort].filter((v) => { const x = plek(v, blok); return x > van && x < tot && inRij(v, blok); });
    uit[soort] = d[soort].filter((v) => plek(v, blok) < tot || !inRij(v, blok));
    for (let i = 0; i < rij.length; i += 2) {
      // An odd last house gets a whole pair: what runs on past it is out of sight.
      const begin = rij[i][0], s = rij[i + 1] ? (rij[i + 1][1] - begin) / (tot - van) : 1;
      const x = (q: number) => Math.round(huis + k * (begin + ((q - huis) * k - van) * s));
      for (const v of paar) uit[soort].push(v.map((q, j) => (j > 0 && (blok ? j < 3 : j % 3 === 1) ? x(q) : q)));
    }
  }
  return { ...d, ...uit };
}

function bouwStraat(d: Data, modern: boolean, y0: number): { soorten: Map<Soort, BufferGeometry>; schaduw: BufferGeometry } {
  const bakken = new Map<Soort, Bak>();
  const bak = (s: Soort) => { let b = bakken.get(s); if (!b) bakken.set(s, (b = new Bak())); return b; };
  const doos = (s: Soort, k: readonly number[], glans: number, x0: number, x1: number, ya: number, yb: number, z0: number, z1: number) => {
    const zijden: [number[], number[][]][] = [
      [[0, 1, 0], [[x0, yb, z0], [x0, yb, z1], [x1, yb, z1], [x1, yb, z0]]],
      [[1, 0, 0], [[x1, ya, z1], [x1, ya, z0], [x1, yb, z0], [x1, yb, z1]]],
      [[-1, 0, 0], [[x0, ya, z0], [x0, ya, z1], [x0, yb, z1], [x0, yb, z0]]],
      [[0, 0, 1], [[x0, ya, z1], [x1, ya, z1], [x1, yb, z1], [x0, yb, z1]]],
      [[0, 0, -1], [[x1, ya, z0], [x0, ya, z0], [x0, yb, z0], [x1, yb, z0]]],
    ];
    for (const [n, p] of zijden) bak(s).waaier(p, n, uvVoor(n, s), k, glans);
  };
  for (const [m, ...v] of d.blok) {
    const [x0, x1, ya, yb, z0, z1] = v.map((q) => q / 1000);
    doos(soortVan(d.mat[m], modern), d.verf[m], glansVan(d.mat[m]), x0, x1, ya, yb, z0, z1);
  }
  for (const [m, ...v] of d.vlak) {
    const p: number[][] = [];
    for (let i = 0; i < v.length; i += 3) p.push([v[i] / 1000, v[i + 1] / 1000, v[i + 2] / 1000]);
    // Newell: the first three corners of a cut face can lie on one line.
    const n = [0, 0, 0];
    p.forEach((a, i) => { const b = p[(i + 1) % p.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); });
    const l = Math.hypot(n[0], n[1], n[2]);
    if (l < 1e-9) continue;
    const s = soortVan(d.mat[m], modern), e = n.map((q) => q / l);
    bak(s).waaier(p, e, uvVoor(e, s), d.verf[m], glansVan(d.mat[m]));
  }
  for (const h of d.haag) { const [x0, x1, z0, z1, hg] = h.map((q) => q / 100); doos("haag", HAAG_KLEUR, 0, x0, x1, y0, y0 + hg, z0, z1); }
  const soorten = new Map([...bakken].map(([s, b]) => [s, b.geo()]));
  // The shadows: every face once more, laid on the ground by the shader.
  const alle = [...bakken.values()].flatMap((b) => b.pos);
  const schaduw = new BufferGeometry();
  schaduw.setAttribute("position", new BufferAttribute(new Float32Array(alle), 3));
  return { soorten, schaduw };
}

/** The car, its paint apart (that differs per car), in shared instanced meshes. */
function bouwAutos(a: Auto, plekken: number[][], y0: number): { lak: BufferGeometry; rest: BufferGeometry; standen: Matrix4[]; lakken: Color[] } {
  const KLEUR: Record<string, number[]> = {
    lak: [255, 255, 255], kunststof: [34, 35, 37], ruit: [30, 38, 44], chroom: [196, 200, 204], band: [26, 27, 28], flank: [38, 39, 41], velgdonker: [62, 65, 68],
    velg: [188, 192, 196], koplamp: [232, 236, 240], achterlicht: [150, 22, 20], plaat: [232, 232, 228], plaattekst: [150, 40, 40],
  };
  const LAK = ["#787e85", "#1b1d20", "#e4e6e6", "#1e2b47"];
  const lak = new Bak(), rest = new Bak();
  for (const [m, ...v] of a.tri) {
    const naam = a.mat[m], b = naam === "lak" ? lak : rest, k = KLEUR[naam] ?? [90, 90, 90];
    for (let i = 0; i < 18; i += 6) {
      b.pos.push(v[i] / 1000, v[i + 1] / 1000, v[i + 2] / 1000);
      b.nrm.push(v[i + 3] / 100, v[i + 4] / 100, v[i + 5] / 100);
      b.uv.push(0, 0);
      b.kl.push(k[0] / 255, k[1] / 255, k[2] / 255, 0);
    }
  }
  const standen = plekken.map(([x, z, r]) => new Matrix4().makeRotationY(r === 1 ? 0 : r === -1 ? Math.PI : r > 0 ? Math.PI / 2 : -Math.PI / 2).setPosition(x / 100, y0, z / 100));
  // Display colours, like everything here.
  const lakken = plekken.map((p) => new Color().setStyle(LAK[p[3] % LAK.length], "srgb-linear"));
  return { lak: lak.geo(), rest: rest.geo(), standen, lakken };
}

/** One quad per plant: its foot, its corner (right, up) in metres, where it is in the atlas, and its height. */
function bouwPlanten(d: Data, maten: Plant[], y0: number): BufferGeometry {
  const voet: number[] = [], hoek: number[] = [], uv: number[] = [], hoog: number[] = [];
  const plant = (i: number, x: number, y: number, z: number, h: number, spiegel: boolean, schaal = 1) => {
    const m = maten[i], b = (m.breed * h * schaal) / 2, v0 = m.onder * h, v1 = m.boven * h;
    const u0 = (i % 4) / 4, t1 = 1 - Math.floor(i / 4) / 2, t0 = t1 - 0.5, e = 0.002;
    const c = [[-b, v0, 0, 0], [b, v0, 1, 0], [b, v1, 1, 1], [-b, v0, 0, 0], [b, v1, 1, 1], [-b, v1, 0, 1]];
    for (const [r, o, s, t] of c) {
      voet.push(x, y, z);
      hoek.push(r, o);
      uv.push(u0 + e + (spiegel ? 1 - s : s) * (0.25 - 2 * e), t0 + e + t * (0.5 - 2 * e));
      hoog.push(h);
    }
  };
  d.boom.forEach(([i, x, z, h], n) => plant(i, x / 100, y0, z / 100, h / 100, n % 2 === 1));
  d.struik.forEach(([x, z, r, h, y = 0], n) => plant(4, x / 100, y0 + y / 100, z / 100, h / 100, n % 2 === 1, (2 * r) / h / 1.3));
  d.tuinset.forEach(([x, z], n) => plant(5, x / 100, y0, z / 100, 0.95, n % 2 === 1));
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(voet), 3));
  g.setAttribute("hoek", new BufferAttribute(new Float32Array(hoek), 2));
  g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setAttribute("hoog", new BufferAttribute(new Float32Array(hoog), 1));
  return g;
}

/* ─────────────────────────── shaders ─────────────────────────── */

/**
 * What lies in `uDoos` (the live house, or its opened storey) seen from here along the view: a ray
 * away from the camera against that box. Returns how long it runs through it, so edges can be soft.
 */
const DOOS_GLSL = `
uniform vec3 uDoos0, uDoos1, uKijk;
float achter(vec3 p, float marge) {
  vec3 d = -uKijk;
  vec3 a = (uDoos0 - marge - p) / d, b = (uDoos1 + marge - p) / d;
  vec3 n = min(a, b), v = max(a, b);
  float in_ = max(max(n.x, n.y), n.z), uit = min(min(v.x, v.y), v.z);
  return in_ > -0.02 ? uit - in_ : -1.0;
}`;

/** The house grows or shrinks to its right (the area slider): what stands right of its middle moves along. x: that middle, y: how far. */
const SCHUIF_GLSL = "uniform vec2 uSchuif; float schuif(float x) { return x > uSchuif.x ? uSchuif.y : 0.0; }";

const VASTE_VERTEX = `
${SCHUIF_GLSL}
attribute vec4 verf;
varying vec3 vP, vN; varying vec2 vUv; varying vec4 vVerf;
void main() {
  vec4 p = vec4(position, 1.0); vec3 n = normal; vVerf = verf;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vVerf.rgb *= instanceColor;
  #endif
  p = modelMatrix * p;
  #ifdef USE_INSTANCING
    p.x += schuif(instanceMatrix[3].x);
  #else
    p.x += schuif(p.x);
  #endif
  vP = p.xyz; vN = n; vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * p;
}`;

/** schijn() as in straat-live-pak.py: how much of its full colour a face keeps, in display values. */
const VASTE_FRAGMENT = `
uniform vec3 uZon; uniform float uZicht, uOpen; uniform sampler2D uTegel; uniform vec3 uGem;
varying vec3 vP, vN; varying vec2 vUv; varying vec4 vVerf;
${DOOS_GLSL}
void main() {
  // A car stays whole: too low to hide a room, and half a car reads as a mistake.
  #ifndef HEEL
    if (uOpen > 0.02 && achter(vP, 0.0) > 0.05) discard;
  #endif
  vec3 n = normalize(vN);
  if (dot(n, uKijk) < 0.0) n = -n;
  float nl = max(dot(n, uZon), 0.0);
  vec3 k = vVerf.rgb;
  #ifdef TEGEL
    k *= mix(vec3(1.0), texture2D(uTegel, vUv).rgb / uGem, TEGEL);
  #endif
  // A window mirrors the sky on the bright side and is dark on the other.
  vec3 glas = mix(vec3(0.10, 0.15, 0.18), vec3(0.30, 0.33, 0.34), smoothstep(0.30, 0.75, nl));
  k = vVerf.a > 0.75 ? glas : k * (vVerf.a > 0.25 ? 0.78 + 0.25 * nl : 0.42 + 0.66 * nl);
  k = min(k, (vVerf.a > 0.25 ? 0.85 : 0.76) + 0.06 * k);
  gl_FragColor = vec4(k, uZicht);
}`;

const PLANT_VERTEX = `
attribute vec2 hoek; attribute float hoog;
uniform vec3 uRechts, uOp;
varying vec2 vUv; varying float vWeg;
${SCHUIF_GLSL}
${DOOS_GLSL}
void main() {
  vec3 plek = position + vec3(schuif(position.x), 0.0, 0.0);
  // A plant between the camera and the house would hide it: it fades as it gets there.
  vec3 kern = plek + vec3(0.0, hoog * 0.6, 0.0);
  vWeg = hoog > 1.6 ? smoothstep(-0.2, 1.2, achter(kern, hoog * 0.28)) : smoothstep(0.0, 0.3, achter(kern, 0.0));
  // Seen from the garden side every tree before the house goes, as in those pictures (straat.py: sorteer_voor).
  vec3 d = kern - 0.5 * (uDoos0 + uDoos1);
  if (hoog > 2.5) vWeg = max(vWeg, smoothstep(0.1, -0.3, uKijk.z) * smoothstep(4.0, 7.0, dot(d.xz, normalize(uKijk.xz))) * (1.0 - smoothstep(11.0, 17.0, abs(dot(d, uRechts)))));
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * vec4(plek + uRechts * hoek.x + uOp * hoek.y, 1.0);
  // Leaning with the picture plane, its foot would sink into the ground and its crown into a wall behind: take the depth of the foot.
  vec4 voet = projectionMatrix * viewMatrix * vec4(plek + (hoek.y > 0.0 ? vec3(0.0, hoek.y, 0.0)
    // What hangs below the foot point lies on the ground in front of it.
    : vec3(uKijk.x, 0.0, uKijk.z) / length(uKijk.xz) * (-hoek.y / uKijk.y + 0.05)), 1.0);
  gl_Position.z = voet.z / voet.w * gl_Position.w;
}`;
const PLANT_FRAGMENT = `
uniform sampler2D uTegel; uniform float uZicht;
varying vec2 vUv; varying float vWeg;
void main() {
  vec4 k = texture2D(uTegel, vUv);
  if (k.a < 0.35) discard;
  // Faded by a fixed grain instead of blending: no sorting.
  if (vWeg > fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715)))) * 0.98 + 0.01) discard;
  gl_FragColor = vec4(k.rgb, uZicht);
}`;

const GROND_VERTEX = "varying vec3 vP; void main() { vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }";
const GROND_FRAGMENT = `
uniform sampler2D uTegel, uSchaduw; uniform vec2 uMidden; uniform float uZicht; uniform vec4 uPut, uKoker;
${SCHUIF_GLSL}
varying vec3 vP;
bool in_(vec4 g) { return vP.x > g.x && vP.x < g.y && vP.z > g.z && vP.z < g.w; }
void main() {
  if (in_(uPut) || in_(uKoker)) discard;
  vec2 t = (vP.xz - vec2(schuif(vP.x), 0.0) - uMidden) / ${GROND_M.toFixed(1)};
  vec2 u = vec2(t.x, -t.y) + 0.5;
  // Beyond the picture the street runs on: the same stretch again along x, the last grass along z.
  u.x = abs(mod(u.x - 1.0, 2.0) - 1.0);
  float s = texture2D(uSchaduw, clamp(u, 0.0, 1.0)).r;
  gl_FragColor = vec4(texture2D(uTegel, clamp(u, 0.004, 0.996)).rgb * (1.0 - 0.52 * s), uZicht);
}`;

/** Lays everything on the ground along the sun, seen straight from above: the ground's shadow mask. */
const SCHADUW_VERTEX = `
uniform vec3 uZon; uniform float uGrond;
void main() {
  vec4 p = vec4(position, 1.0);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
  #endif
  float h = max(0.0, p.y - uGrond);
  gl_Position = projectionMatrix * viewMatrix * vec4(p.x - uZon.x / uZon.y * h, 0.0, p.z - uZon.z / uZon.y * h, 1.0);
}`;
const PLANT_SCHADUW_VERTEX = `
attribute vec2 hoek; attribute float hoog;
uniform vec3 uZon, uOp;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec2 d = -uZon.xz / uZon.y, n = normalize(vec2(-d.y, d.x));
  vec2 q = position.xz + n * hoek.x + d * max(0.0, hoek.y / uOp.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(q.x, 0.0, q.y, 1.0);
}`;

const SCHADUW_PX = 1024;

/* ─────────────────────────── the component ─────────────────────────── */

const gehaald = new Map<string, Promise<unknown>>();
function haal<A>(url: string): Promise<A> {
  let p = gehaald.get(url);
  if (!p) {
    p = fetch(url).then((r) => { if (!r.ok) throw new Error(`${r.status} ${url}`); return r.json(); });
    p.catch(() => gehaald.delete(url));
    gehaald.set(url, p);
  }
  return p as Promise<A>;
}
const laadTex = (url: string) => new TextureLoader().loadAsync(url).then((t) => { t.colorSpace = NoColorSpace; return t; });

interface Gedeeld { planten: Texture; haag: Texture; steen: Texture; pannen: Texture; maten: Plant[]; auto: Auto }

export interface StraatLiveProps {
  naam: string;
  woning: StraatWoning;
  /** The width of the house this street was made for (`naam`), and how wide the house stands right now. */
  w: number;
  breedNu: { readonly current: number };
  l: number;
  /** The street cut open on this storey (1, 2) or whole (0), and the side the cut houses stand on. */
  snede: number;
  zij: "links" | "rechts";
  /** How much of the live street shows (0: the picture stands). */
  zicht: { current: number };
  /** How far the house is open, and the storey's floor and ceiling. */
  open: { readonly current: number };
  vloer: number;
  /** Where the house's own walls are cut: what a cut neighbour has below that hides nothing more than they do. */
  snijhoogte: number;
  plafond: number;
  /** The house's height when closed. */
  nok: number;
  /** The opened cellar's pit and light well (kelderGaten): no ground over them. */
  gaten: readonly Vak[] | null;
  /** Called by the house's frame loop once it has set all of the above, so nothing here lags a frame. */
  tik: { current: (() => void) | null };
  /** The camera's axes and the sun's place, per frame. */
  assen: { kijk: Vector3; rechts: Vector3; op: Vector3 };
  zon: { readonly position: Vector3; readonly target: { position: Vector3 } };
  /** Everything is on the GPU. */
  onKlaar: (klaar: boolean) => void;
}

export default function StraatLive({ naam, woning, w, breedNu, l, snede, zij, zicht, open, vloer, snijhoogte, plafond, nok, gaten, tik, assen, zon, onKlaar }: StraatLiveProps) {
  const gl = useThree((s) => s.gl), invalidate = useThree((s) => s.invalidate);
  const app = woning === "appartement", y0 = app ? -2 * FH : 0;
  const modern = naam.includes("na1990");
  const [gedeeld, setGedeeld] = useState<Gedeeld | null>(null);
  const [data, setData] = useState<{ naam: string; d: Data } | null>(null);
  const sleutel = snedeVan(naam, snede, zij);
  const grondUrl = grondVan(naam);
  const [grond, setGrond] = useState<{ url: string; tex: Texture } | null>(null);

  useEffect(() => {
    let weg = false;
    const tex: Texture[] = [];
    const t = (u: string) => laadTex(u).then((x) => { tex.push(x); return x; });
    Promise.all([
      t(`${MAP}/planten.webp`), t(`${MAP}/haag.webp`), t("/simulator/3d/baksteen.webp"), t("/simulator/3d/dakpannen.webp"),
      haal<Plant[]>(`${MAP}/planten.json`), haal<Auto>(`${MAP}/auto.json`),
    ]).then(([planten, haag, steen, pannen, maten, auto]) => {
      if (weg) return tex.forEach((x) => x.dispose());
      for (const x of [haag, steen, pannen]) { x.wrapS = x.wrapT = RepeatWrapping; x.anisotropy = 4; }
      for (const x of tex) { x.needsUpdate = true; gl.initTexture(x); }
      setGedeeld({ planten, haag, steen, pannen, maten, auto });
    }).catch((e) => console.warn("[simulator] live street not loaded:", e));
    return () => { weg = true; setGedeeld(null); tex.forEach((x) => x.dispose()); };
  }, [gl]);
  const gronden = useRef(new Map<string, Texture>());
  useEffect(() => {
    const al = gronden.current.get(grondUrl);
    if (al) { setGrond({ url: grondUrl, tex: al }); return; }
    let weg = false;
    laadTex(grondUrl).then((tex) => {
      if (weg) return tex.dispose();
      tex.wrapS = tex.wrapT = ClampToEdgeWrapping;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      gl.initTexture(tex);
      gronden.current.set(grondUrl, tex);
      setGrond({ url: grondUrl, tex });
    }).catch((e) => console.warn("[simulator] live street not loaded:", e));
    return () => { weg = true; };
  }, [grondUrl, gl]);
  useEffect(() => {
    const g = gronden.current;
    return () => { for (const x of g.values()) x.dispose(); g.clear(); };
  }, []);
  // The other side's cut and the whole street along with it: the corner changes halfway the turn.
  useEffect(() => {
    let weg = false;
    haal<Data>(`${MAP}/${sleutel}.json`).then((d) => { if (!weg) setData({ naam: sleutel, d }); }, (e) => console.warn("[simulator] live street not loaded:", e));
    // A semi-detached house has a cut neighbour on the left only.
    if (snede) for (const k of woning === "rijwoning" ? ["r", "l"] : []) haal(`${MAP}/${naam}-snede${snede}-${k}.json`).catch(() => undefined);
    return () => { weg = true; };
  }, [sleutel, naam, snede, woning]);

  const u = useMemo(() => ({
    uZon: { value: new Vector3(0.4, 0.88, 0.22) }, uKijk: { value: new Vector3(1, 1, 1).normalize() }, uRechts: { value: new Vector3(1, 0, 0) }, uOp: { value: new Vector3(0, 1, 0) },
    uZicht: { value: 0 }, uOpen: { value: 0 }, uDoos0: { value: new Vector3() }, uDoos1: { value: new Vector3() }, uPut: { value: new Vector4(1, 0, 1, 0) }, uKoker: { value: new Vector4(1, 0, 1, 0) },
    uGrond: { value: 0 }, uSchuif: { value: new Vector2() }, uMidden: { value: [0, 0] },
  }), []);
  const rt = useMemo(() => {
    const r = new WebGLRenderTarget(SCHADUW_PX, SCHADUW_PX, { depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter });
    r.texture.colorSpace = NoColorSpace;
    return r;
  }, []);
  useEffect(() => () => rt.dispose(), [rt]);

  // Built once per street: cut and whole streets are kept apart, so turning back costs nothing. The
  // same street at another width (the area slider) replaces it once it is loaded; until then the
  // last one stays, or the whole street would blink at every step of the slider.
  const soort = `${woning}${modern ? "-na1990" : ""}`;
  const cache = useRef(new Map<string, Bouwsel>());
  const vorig = useRef<Bouwsel | null>(null);
  useEffect(() => {
    const c = cache.current;
    return () => { for (const b of c.values()) b.weg(); c.clear(); vorig.current = null; };
  }, [gedeeld, soort]);
  const bouwsel = useMemo(() => {
    const nieuw = data !== null && (data.naam === naam || data.naam.startsWith(`${naam}-snede`));
    if (!gedeeld || !nieuw || grond?.url !== grondUrl) return vorig.current?.soort === soort ? vorig.current : null;
    const c = cache.current;
    let b = c.get(data.naam);
    if (b) c.delete(data.naam);
    else b = maak(data.naam === naam || woning !== "rijwoning" ? data.d : openRij(data.d, data.naam.endsWith("-r") ? "rechts" : "links", w, l), gedeeld, grond.tex, modern, y0, w, l, u, rt.texture, soort);
    c.set(data.naam, b);
    // The oldest go: a few widths are enough to slide back and forth.
    for (const [k, x] of c) { if (c.size <= STRATEN_BEWAARD) break; if (x !== b && x !== vorig.current) { x.weg(); c.delete(k); } }
    vorig.current = b;
    return b;
  }, [gedeeld, data, grond, grondUrl, naam, woning, soort, modern, y0, w, l, u, rt]);
  useEffect(() => { onKlaar(bouwsel !== null); invalidate(); }, [bouwsel, onKlaar, invalidate]);

  const groep = useRef<Group>(null);
  const laatst = useRef({ zx: 0, zz: 0, b: null as Bouwsel | null });
  const stel = () => {
    const g = groep.current, z = zicht.current;
    if (!g) return;
    g.visible = z > 0.004 && bouwsel !== null;
    if (!g.visible || !bouwsel) return;
    const zd = u.uZon.value.copy(zon.position).sub(zon.target.position).normalize();
    u.uKijk.value.copy(assen.kijk);
    u.uRechts.value.copy(assen.rechts);
    u.uOp.value.copy(assen.op);
    u.uZicht.value = z;
    // Over the opened cellar a cut neighbour keeps standing, as in the picture; a whole one makes way for the pit.
    u.uOpen.value = gaten && snede ? 0 : open.current;
    u.uGrond.value = y0;
    [u.uPut, u.uKoker].forEach((p, i) => { const g = gaten?.[i]; if (g) p.value.set(g.x0, g.x1, g.z0, g.z1); else p.value.set(1, 0, 1, 0); });
    u.uMidden.value = [bouwsel.w / 2, l / 2];
    u.uSchuif.value.set(bouwsel.w / 2, breedNu.current - bouwsel.w);
    const half = open.current > 0.5;
    u.uDoos0.value.set(0, half ? (snede && !gaten ? snijhoogte + 0.02 : vloer + 0.05) : y0, 0);
    u.uDoos1.value.set(breedNu.current, gaten ? y0 : half ? plafond : nok, l);
    // The shadows only when the sun moved.
    const s = laatst.current;
    if (s.b !== bouwsel || Math.abs(s.zx - zd.x) + Math.abs(s.zz - zd.z) > 1e-4) {
      Object.assign(s, { b: bouwsel, zx: zd.x, zz: zd.z });
      bouwsel.schaduw(gl, rt);
    }
  };
  useLayoutEffect(() => {
    tik.current = stel;
    return () => { tik.current = null; };
  });

  return <group ref={groep} visible={false}>{bouwsel && <primitive object={bouwsel.groep} />}</group>;
}

interface Bouwsel { soort: string; w: number; groep: Group; schaduw: (gl: WebGLRenderer, rt: WebGLRenderTarget) => void; weg: () => void }

/** How many built streets stay in memory. */
const STRATEN_BEWAARD = 5;

/** Behind the house's own see-through parts, over the picture's back layer (straat.tsx: -12 and up). */
const ORDE = -6;

function maak(d: Data, g: Gedeeld, grond: Texture, modern: boolean, y0: number, w: number, l: number, u: Record<string, { value: unknown }>, schaduwTex: Texture, soort: string): Bouwsel {
  const weg: { dispose: () => void }[] = [];
  const houd = <A extends { dispose: () => void }>(x: A): A => { weg.push(x); return x; };
  const groep = new Group();
  // Two passes: first only the depth, then the colour of what is in front. Half faded in over the
  // picture, the back of a house would otherwise show through its front.
  const teken = (geo: BufferGeometry, mat: ShaderMaterial, orde: number, n?: { standen: Matrix4[]; lakken?: Color[] }) => {
    // The uniforms are shared, not copied: clone() would copy every texture in them.
    const eigen = mat.uniforms;
    mat.uniforms = {};
    const diep = houd(mat.clone());
    diep.uniforms = mat.uniforms = eigen;
    diep.colorWrite = false;
    mat.depthWrite = false;
    for (const [m, o] of [[diep, ORDE], [mat, orde]] as const) {
      let x: Mesh;
      if (n) {
        const im = new InstancedMesh(geo, m, n.standen.length);
        n.standen.forEach((s, i) => im.setMatrixAt(i, s));
        if (n.lakken) im.instanceColor = new InstancedBufferAttribute(new Float32Array(n.lakken.flatMap((k) => [k.r, k.g, k.b])), 3);
        houd(im);
        x = im;
      } else x = new Mesh(geo, m);
      x.frustumCulled = false;
      x.renderOrder = o;
      x.raycast = () => undefined;
      groep.add(x);
    }
  };
  const mat = (vertexShader: string, fragmentShader: string, eigen: Record<string, unknown>, defines: Record<string, string> = {}) => houd(new ShaderMaterial({
    vertexShader, fragmentShader, defines, uniforms: { ...u, ...Object.fromEntries(Object.entries(eigen).map(([k, v]) => [k, { value: v }])) },
    transparent: true, side: DoubleSide, toneMapped: false,
  }));

  const vloer = houd(new PlaneGeometry(260, 200));
  vloer.rotateX(-Math.PI / 2);
  vloer.translate(w / 2, y0 - 0.02, l / 2);
  teken(vloer, mat(GROND_VERTEX, GROND_FRAGMENT, { uTegel: grond, uSchaduw: schaduwTex }), ORDE + 1);

  const straat = bouwStraat(d, modern, y0);
  houd(straat.schaduw);
  for (const [s, geo] of straat.soorten) {
    houd(geo);
    const eigen = s === "effen" ? {} : { uTegel: { steen: g.steen, pannen: g.pannen, haag: g.haag }[s], uGem: new Vector3(...TEGEL[s].map((q) => q / 255) as [number, number, number]) };
    teken(geo, mat(VASTE_VERTEX, VASTE_FRAGMENT, eigen, s === "effen" ? {} : { TEGEL: s === "haag" ? "0.8" : "0.7" }), ORDE + 1);
  }
  const autos = d.auto.length ? bouwAutos(g.auto, d.auto, y0) : null;
  if (autos) {
    teken(houd(autos.lak), mat(VASTE_VERTEX, VASTE_FRAGMENT, {}, { HEEL: "1" }), ORDE + 1, { standen: autos.standen, lakken: autos.lakken });
    teken(houd(autos.rest), mat(VASTE_VERTEX, VASTE_FRAGMENT, {}, { HEEL: "1" }), ORDE + 1, { standen: autos.standen });
  }
  const planten = houd(bouwPlanten(d, g.maten, y0));
  teken(planten, mat(PLANT_VERTEX, PLANT_FRAGMENT, { uTegel: g.planten }), ORDE + 1);

  // The shadow mask's own little scene, seen from above, laid out as the ground picture.
  const sc = new Scene(), cam = new OrthographicCamera(-GROND_M / 2, GROND_M / 2, GROND_M / 2, -GROND_M / 2, 1, 40);
  cam.position.set(w / 2, 20, l / 2);
  cam.up.set(0, 0, -1);
  cam.lookAt(w / 2, 0, l / 2);
  const wit = houd(new ShaderMaterial({ vertexShader: SCHADUW_VERTEX, fragmentShader: "void main() { gl_FragColor = vec4(1.0); }", uniforms: u, side: DoubleSide, depthTest: false, depthWrite: false, blending: NoBlending }));
  const blad = houd(new ShaderMaterial({ vertexShader: PLANT_SCHADUW_VERTEX, fragmentShader: "uniform sampler2D uTegel; varying vec2 vUv; void main() { if (texture2D(uTegel, vUv).a < 0.35) discard; gl_FragColor = vec4(0.8); }", uniforms: { ...u, uTegel: { value: g.planten } }, side: DoubleSide, depthTest: false, depthWrite: false, blending: NoBlending }));
  const bij = (x: Mesh) => { x.frustumCulled = false; sc.add(x); };
  bij(new Mesh(planten, blad));
  bij(new Mesh(straat.schaduw, wit));
  if (autos) { const im = houd(new InstancedMesh(autos.lak, wit, autos.standen.length)); autos.standen.forEach((s, i) => im.setMatrixAt(i, s)); bij(im); }
  const zwart = new Color(0, 0, 0), was = new Color();
  return {
    soort,
    w,
    groep,
    schaduw: (gl, rt) => {
      const oud = gl.getRenderTarget(), a = gl.getClearAlpha(), auto = gl.shadowMap.autoUpdate;
      gl.getClearColor(was);
      gl.setRenderTarget(rt);
      gl.setClearColor(zwart, 1);
      gl.shadowMap.autoUpdate = false;
      gl.clear();
      gl.render(sc, cam);
      gl.shadowMap.autoUpdate = auto;
      gl.setClearColor(was, a);
      gl.setRenderTarget(oud);
    },
    weg: () => weg.forEach((x) => x.dispose()),
  };
}
