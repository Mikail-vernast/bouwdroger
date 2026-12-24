import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { Color, type Group, MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, type Texture, TextureLoader } from "three";
import { FH, H, HC, SLAB, T, TI } from "../maten";
import { KELDER, KOKER, kelderBinnenmuren, kelderLadder, kelderRaam, kelderTrap, trapRun, treden, type KelderBinnenmuur, type KelderMaat, type KelderTrap } from "../kelder";
import type { Hoek } from "../types";
import type { Kamer, Opening, Raam, Trap, Vak } from "../woning";
import { KELDER_TEXTUUR, TEXTUUR } from "./bestanden";
import { Bouwer, muurMinGaten } from "./geo";
import { kelderMeubels } from "./kelderMeubels";
import { bouwLadder } from "./ladder";

/*
  The cellar, open at the top: the house above it lifted away, all four walls up to the ground
  (kelder.ts: why there is no trench in front of the near ones). Built after the damp simulator's cellar render (Vernast: kelder_scene.py): red
  brick inside, a concrete floor on a layer of soil, light concrete wall heads, a massive
  concrete stair with a steel rail, and grass on the soil behind the far walls.

  Only drawn while the cellar is the open storey: below ground, a closed cellar would stand
  in front of the street picture, which has the garden there.

  With a size of its own (kelder.ts: KelderMaat) the cellar takes the back left corner of the
  footprint and the rest is bare soil where the house stood (Brent 11-12-2026: soil, not a
  lawn, which read as a raised garden against the drive), so the house keeps its size while
  the cellar grows and shrinks. Its stair then runs down the left wall, its top at the
  cellar's front wall, where the house would go on (no door or landing there: Brent found them
  too much). The contents follow the size: what no longer fits drops out, a big cellar gets more.
*/


/** Soil beyond the far walls, and under the floor slab, in metres. */
const MARGE = 1.0;
const ONDER = 0.6;
/** A massive stair: as many steps as the house's own stair, as high as one storey. */
const TREDEN = 12;

const ZONDER_SCHADUW = new Set(["leuning", "glas", "rooster"]);
/** The light well in front of the cellar window: how far it reaches out, and its wall. */
const KW = 0.08;

function tegel(t: Texture, pw: number, ph: number): Texture {
  const c = t.clone();
  c.wrapS = c.wrapT = RepeatWrapping;
  c.repeat.set(1 / pw, 1 / ph);
  c.colorSpace = SRGBColorSpace;
  c.anisotropy = 4;
  c.needsUpdate = true;
  return c;
}

/** An inner wall between two cellar rooms: the line it stands on and its stretch, with the openings in it. */
interface Wand { as: "x" | "z"; vast: number; a0: number; a1: number; gaten: { a0: number; a1: number }[] }

/** The walls between the cellar's rooms: along the front and right edge of each that is not an outer wall. */
function tussenwanden(kamers: readonly Kamer[], openingen: readonly Opening[], w: number, l: number): Wand[] {
  const uit: Wand[] = [];
  const wand = (as: "x" | "z", vast: number, a0: number, a1: number) => uit.push({
    as, vast, a0, a1,
    gaten: openingen.filter((o) => o.as === as && Math.abs(o.vast - vast) < 1e-6 && o.tot > a0 && o.van < a1).map((o) => ({ a0: o.van, a1: o.tot })),
  });
  for (const k of kamers) {
    if (k.z + k.l < l - 1e-6) wand("x", k.z + k.l, k.x, k.x + k.w);
    if (k.x + k.w < w - 1e-6) wand("z", k.x + k.w, k.z, k.z + k.l);
  }
  return uit;
}

/**
 * The house's ground floor where the cellar is smaller than the house: a concrete slab on the soil,
 * with the first bricks of the facades on it, so the cellar's share of the house reads at a glance.
 */
function bouwPlaat(w: number, l: number, huisW: number, huisL: number) {
  const B = new Bouwer();
  const put = { a0: -T, a1: w + T, b0: -T, b1: l + T }, y = 0.05, hoog = 0.3;
  for (const r of muurMinGaten(-T, huisW + T, -T, huisL + T, [put])) B.blok("beton", r.a0, r.a1, -0.2, y, r.b0, r.b1, { boven: "vloer" });
  const rand = (x0: number, x1: number, z0: number, z1: number) => {
    for (const r of muurMinGaten(x0, x1, z0, z1, [put])) B.blok("baksteen", r.a0, r.a1, y, hoog, r.b0, r.b1, { boven: "snede" });
  };
  rand(-T, huisW + T, huisL, huisL + T);
  rand(-T, huisW + T, -T, 0);
  rand(-T, 0, 0, huisL);
  rand(huisW, huisW + T, 0, huisL);
  return B.bouw();
}

function bouwKelder(W: number, L: number, hoek: Hoek, trap: KelderTrap, raam: Raam | null, wanden: readonly Wand[], ladder: boolean, maat?: KelderMaat) {
  const B = new Bouwer();
  // The floor: one storey down, or as far down as a cellar of its own height.
  const yf = maat ? -maat.h : KELDER * FH + SLAB, yb = yf - SLAB;
  const voorNabij = hoek.kant === "voor", rechtsNabij = hoek.zij === "rechts";
  // The cellar; the soil round it goes by the footprint (W × L).
  const w = maat?.w ?? W, l = maat?.l ?? L;

  // The soil: a layer under the slab, and full height beyond the far walls. On the near sides
  // the street's own ground (straat.tsx) runs up to the walls.
  const x0 = rechtsNabij ? -T - MARGE : -T, x1 = rechtsNabij ? W + T : W + T + MARGE;
  const z0 = voorNabij ? -T - MARGE : -T, z1 = voorNabij ? L + T : L + T + MARGE;
  B.blok("grond", x0, x1, yb - ONDER, yb, z0, z1);
  if (rechtsNabij) B.blok("grond", x0, -T, yb, 0, z0, z1, { boven: "gras" });
  else B.blok("grond", W + T, x1, yb, 0, z0, z1, { boven: "gras" });
  const ga = rechtsNabij ? -T : x0, gb = rechtsNabij ? x1 : W + T;
  // The footprint beyond a cellar of its own size: soil up to the ground, bare on top.
  if (maat) {
    if (w < W - 1e-3) B.blok("grond", w + T, W + T, yb, 0, -T, L + T, { boven: "aarde" });
    if (l < L - 1e-3) B.blok("grond", -T, w + T, yb, 0, l + T, L + T, { boven: "aarde" });
  }
  // Window and light well (in the back wall): the soil behind it leaves room for the well.
  // A cellar without a window (KelderMaat.raam false) has neither: the soil runs up to the wall.
  if (voorNabij && !raam) B.blok("grond", ga, gb, yb, 0, z0, -T, { boven: "gras" });
  else if (voorNabij && raam) {
    const ry0 = yf + raam.onder;
    const kok = { a0: raam.van - 0.12, a1: raam.tot + 0.12, b0: -T - KOKER, b1: -T };
    const kb = ry0 - 0.15;
    B.blok("grond", ga, gb, yb, kb, z0, -T);
    for (const r of muurMinGaten(ga, gb, z0, -T, [kok])) B.blok("grond", r.a0, r.a1, kb, 0, r.b0, r.b1, { boven: "gras" });
    // The well: concrete walls up to just above the grass, gravel at the bottom, a grate on top.
    B.blok("rand", kok.a0, kok.a1, kb, 0.04, kok.b0, kok.b0 + KW);
    B.blok("rand", kok.a0, kok.a0 + KW, kb, 0.04, kok.b0 + KW, kok.b1);
    B.blok("rand", kok.a1 - KW, kok.a1, kb, 0.04, kok.b0 + KW, kok.b1);
    B.blok("grind", kok.a0 + KW, kok.a1 - KW, kb, kb + 0.05, kok.b0 + KW, kok.b1);
    for (let x = kok.a0 + KW + 0.03; x < kok.a1 - KW; x += 0.06) B.blok("rooster", x, x + 0.015, 0.0, 0.035, kok.b0 + KW, kok.b1);
  }
  else B.blok("grond", ga, gb, yb, 0, L + T, z1, { boven: "gras" });

  // The floor slab, its cut ends showing on the near sides.
  B.blok("beton", -T, w + T, yb, yf, -T, l + T, { boven: "vloer" });

  // The walls, all up to the ground with a light concrete head: an open cellar in the ground
  // (kelder.ts), not a section. The near ones hide the floor just behind them, as in reality.
  const linksVer = rechtsNabij, rechtsVer = !rechtsNabij, achterVer = voorNabij, voorVer = !voorNabij;
  const top = (_ver: boolean) => 0;
  const kop = (_ver: boolean) => ({ boven: "rand" });
  for (const [ver, za, zb] of [[achterVer, -T, 0], [voorVer, l, l + T]] as const) {
    const xa = !ver && linksVer ? 0 : -T, xb = !ver && rechtsVer ? w : w + T;
    const gat = za < 0 && raam ? [{ a0: raam.van, a1: raam.tot, b0: yf + raam.onder, b1: yf + raam.boven }] : [];
    for (const r of muurMinGaten(xa, xb, yf, top(ver), gat)) {
      // Under the window its sill, in light concrete.
      const opt = r.b1 < top(ver) - 1e-4 ? { boven: "rand" } : kop(ver);
      B.blok("baksteen", r.a0, r.a1, r.b0, r.b1, za, zb, opt);
    }
  }
  // The window: a white frame with a mullion and glass, set in the outer half of the wall.
  if (achterVer && raam) {
    const ry0 = yf + raam.onder, ry1 = yf + raam.boven;
    const f = 0.05, n0 = -0.15, n1 = -0.09;
    B.blok("glas", raam.van, raam.tot, ry0, ry1, n0 + 0.02, n0 + 0.03);
    B.blok("kader", raam.van, raam.van + f, ry0, ry1, n0, n1);
    B.blok("kader", raam.tot - f, raam.tot, ry0, ry1, n0, n1);
    B.blok("kader", raam.van, raam.tot, ry0, ry0 + f, n0, n1);
    B.blok("kader", raam.van, raam.tot, ry1 - f, ry1, n0, n1);
    const m = (raam.van + raam.tot) / 2;
    B.blok("kader", m - 0.025, m + 0.025, ry0, ry1, n0, n1);
  }
  for (const [ver, xa, xb] of [[linksVer, -T, 0], [rechtsVer, w, w + T]] as const) {
    const za = ver && !achterVer ? -T : 0, zb = ver && !voorVer ? l + T : l;
    B.blok("baksteen", xa, xb, yf, top(ver), za, zb, kop(ver));
  }
  // Partitions (KelderMaat.kamers): brick up to the ground with the same light concrete head,
  // each with its door (a lintel over it in a tall cellar). A long wall runs along z, the cross
  // walls along x, butting against it and the outer wall.
  const binnen = maat ? kelderBinnenmuren(maat, trap) : [];
  for (const bm of binnen) {
    const deur = { a0: bm.deur.a0, a1: bm.deur.a1, b0: yf, b1: bm.deur.boven === null ? 0 : yf + bm.deur.boven };
    const n0 = bm.pos - bm.d / 2, n1 = bm.pos + bm.d / 2;
    for (const r of muurMinGaten(bm.van, bm.tot, yf, 0, [deur])) {
      if (bm.as === "z") B.blok("baksteen", n0, n1, r.b0, r.b1, r.a0, r.a1, { boven: "rand" });
      else B.blok("baksteen", r.a0, r.a1, r.b0, r.b1, n0, n1, { boven: "rand" });
    }
  }

  if (ladder) bouwLadder(B, trap, yf);
  else betonTrap(B, trap, yf, w, l);
  // The walls between the rooms, cut at the height of every other inner wall (HC), so each room's floor shows.
  for (const v of wanden) {
    for (const r of muurMinGaten(v.a0, v.a1, 0, HC, v.gaten.map((g) => ({ ...g, b0: 0, b1: H })))) {
      if (v.as === "x") B.blok("baksteen", r.a0, r.a1, yf, yf + HC, v.vast - TI / 2, v.vast + TI / 2, { boven: "snede" });
      else B.blok("baksteen", v.vast - TI / 2, v.vast + TI / 2, yf, yf + HC, r.a0, r.a1, { boven: "snede" });
    }
  }

  // Keep the furniture separate so the works film can clear it before the crew comes in.
  const M = new Bouwer();
  inrichten(M, w, l, hoek, trap, raam, yf, Boolean(maat), binnen, wanden);
  return { geos: B.bouw(), meubels: M.bouw() };
}

/** The concrete cellar stair, in a house without a hatch. */
function betonTrap(B: Bouwer, trap: KelderTrap, yf: number, w: number, l: number) {
  // The stair: concrete steps on a sloping slab (open underneath, as a cast stair is), against
  // a wall and climbing to the ground. Lighter treads with a dark steel nosing make each step
  // read; a steel rail on the open side, a handrail on brackets along the wall. Built along its
  // run (a) and across it (c), then laid along x or z (KelderTrap.as).
  const run = trapRun(trap), langsX = trap.as === "x";
  const nT = langsX ? TREDEN : treden(-yf);
  const op = -yf / nT, aan = run / nT, r = trap.richting;
  const c0 = langsX ? trap.z : trap.x, c1 = langsX ? trap.z + trap.l : trap.x + trap.w;
  const s0 = langsX ? trap.x : trap.z;
  // The foot is at the high end when the stair climbs towards the low one.
  const voetA = r > 0 ? s0 : s0 + run;
  const aOp = (d: number) => voetA + d * r;
  const P = (a: number, y: number, c: number): [number, number, number] => (langsX ? [a, y, c] : [c, y, a]);
  const blokA = (mat: string, a0: number, a1: number, y0: number, y1: number, n0: number, n1: number, opt?: { boven?: string }) => {
    const [lo, hi] = [Math.min(a0, a1), Math.max(a0, a1)];
    if (langsX) B.blok(mat, lo, hi, y0, y1, n0, n1, opt);
    else B.blok(mat, n0, n1, y0, y1, lo, hi, opt);
  };
  for (let i = 0; i < nT; i++) {
    const top = yf + op * (i + 1);
    blokA("stootbord", aOp(aan * i), aOp(aan * (i + 1)), top - op, top, c0, c1, { boven: "trede" });
    // The nosing: a dark steel strip along the front edge of the tread.
    blokA("neus", aOp(aan * i), aOp(aan * i + 0.045), top - 0.012, top + 0.006, c0, c1);
  }
  // The slab under the steps: its top runs through the inner corners of the steps, 16 cm thick
  // square to the pitch, from where its underside leaves the floor up to the top.
  const helling = op / aan, dik = 0.16 * Math.sqrt(1 + helling * helling);
  const hoek0 = (d: number) => yf + d * helling;
  const dS = dik / helling, dT = run;
  const p = (d: number, y: number, c: number) => P(aOp(d), y, c);
  // Laid along z the stair is mirrored: the corners go round the other way.
  const [eersteD, laatsteD] = (r > 0) === langsX ? [dS, dT] : [dT, dS];
  B.hexa("stootbord", [
    p(eersteD, hoek0(eersteD) - dik, c0), p(laatsteD, hoek0(laatsteD) - dik, c0), p(laatsteD, hoek0(laatsteD) - dik, c1), p(eersteD, hoek0(eersteD) - dik, c1),
    p(eersteD, hoek0(eersteD), c0), p(laatsteD, hoek0(laatsteD), c0), p(laatsteD, hoek0(laatsteD), c1), p(eersteD, hoek0(eersteD), c1),
  ].map(([x, y, z]) => [x, Math.max(y, yf), z] as [number, number, number]), { boven: "stootbord", onder: "stootbord" });

  // The rail, 90 cm over the nosings. Into the ground it ends where it would rise above it (a
  // newel post there); into the hall it runs on to the top. Balusters on every other step.
  const breedte = langsX ? l : w;
  const tegenWand = c0 < breedte - c1;
  const cR = tegenWand ? c1 - 0.05 : c0 + 0.05, cW = tegenWand ? c0 + 0.07 : c1 - 0.07;
  const lh = 0.9, neusY = (d: number) => yf + d * helling;
  const naarGang = !langsX;
  const dEind = naarGang ? dT - aan * 0.5 : Math.min(dT - aan * 0.5, (-lh - 0.03 - yf) / helling);
  const dBegin = aan * 0.5;
  B.cilinder("leuning", p(dBegin, neusY(dBegin) + lh, cR), p(dEind, neusY(dEind) + lh, cR), 0.024, 12);
  B.cilinder("leuning", p(dBegin, neusY(dBegin) + lh * 0.5, cR), p(dEind, neusY(dEind) + lh * 0.5, cR), 0.013, 10);
  for (let i = 0; i < nT; i += 2) {
    const d = aan * (i + 0.5);
    if (d > dEind + 1e-3) break;
    const dik2 = i === 0 ? 0.03 : 0.013;
    B.cilinder("leuning", p(d, yf + op * (i + 1), cR), p(d, neusY(d) + lh, cR), dik2, 10);
  }
  B.cilinder("leuning", p(dEind, neusY(dEind) + op, cR), p(dEind, neusY(dEind) + lh + 0.04, cR), 0.03, 12);
  // The handrail along the wall, on three brackets.
  const dWEind = naarGang ? dT - aan : Math.min(dT - aan, (-lh - yf) / helling);
  B.cilinder("leuning", p(aan, neusY(aan) + lh, cW), p(dWEind, neusY(dWEind) + lh, cW), 0.02, 10);
  for (const f of [0.15, 0.5, 0.85]) {
    const d = aan + (dWEind - aan) * f, y = neusY(d) + lh - 0.02;
    blokA("leuning", aOp(d) - 0.012, aOp(d) + 0.012, y - 0.03, y, Math.min(cW, c0 + 0.001), Math.max(cW, c0 + 0.001));
  }
}

/** One step of a critically damped spring (0,18 s) from `x` to `doel` with speed `v`: the new place and speed. */
function veer(x: number, doel: number, v: number, dt: number): [number, number] {
  const om = 2 / 0.18, k = om * dt, demp = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
  const af = x - doel, t = (v + om * af) * dt, v1 = (v - om * t) * demp, x1 = doel + (af + t) * demp;
  return Math.abs(x1 - doel) < 0.002 && Math.abs(v1) < 0.02 ? [doel, 0] : [x1, v1];
}

/** A tiny deterministic random, so the boxes stand the same way every time. */
function toeval(zaad: number): () => number {
  let x = zaad;
  return () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
}

interface Muur { as: "x" | "z"; vast: number; binnen: 1 | -1; lengte: number; ver: boolean }
interface Rechthoek { x0: number; x1: number; z0: number; z1: number }
type Rnd = () => number;
/** Builds a piece against wall `m`, from `u0` along it, `n` metres into the room. */
type Bouw = (blok: (mat: string, u0: number, u1: number, n0: number, n1: number, y0: number, y1: number) => void,
  cil: (mat: string, u: number, n: number, y0: number, y1: number, r: number) => void, rnd: Rnd) => void;
/**
 * A piece: its length along the wall, its depth into the room, and how tall it stands; `onder`
 * is where its body starts, for a piece hung on the wall (nothing under it hides the wall).
 */
interface Stuk { L: number; D: number; hoog: number; onder?: number; ver: boolean; bouw: Bouw;
  /** Room kept free on either side along the wall (the boiler's pipes run down beside it). */
  ruimte?: number }

/** A steel rack with four shelves of storage: boxes taped shut, paint tins, a blue crate. */
const REK: Stuk = { L: 1.6, D: 0.45, hoog: 1.9, ver: true, bouw: (blok, cil, rnd) => {
  const { L, D } = REK;
  for (const u of [0, L - 0.03]) for (const n of [0.02, D - 0.03]) blok("rek", u, u + 0.03, n, n + 0.03, 0, 1.85);
  // Cross braces at the back, as a bolted rack has.
  for (const y of [0.4, 1.3]) blok("rek", 0.03, L - 0.03, 0.02, 0.03, y, y + 0.02);
  for (const [i, h] of [0.12, 0.6, 1.08, 1.56].entries()) {
    blok("plank", 0, L, 0.02, D, h, h + 0.025);
    blok("rek", 0, L, D - 0.02, D, h - 0.03, h + 0.025);
    if (i === 3 && rnd() < 0.4) continue;
    let u = 0.05;
    while (u < L - 0.3) {
      const soort = rnd();
      if (soort < 0.18 && i > 0) {
        // Two or three paint tins, white with a grey lid.
        const n = 2 + Math.floor(rnd() * 2);
        for (let k = 0; k < n && u + 0.2 < L - 0.04; k++) {
          cil("verf", u + 0.09, D - 0.14, h + 0.025, h + 0.21, 0.08);
          cil("metaal", u + 0.09, D - 0.14, h + 0.21, h + 0.22, 0.082);
          u += 0.19;
        }
        u += 0.04;
        continue;
      }
      if (soort < 0.3) {
        // A blue plastic crate with a darker rim.
        const bu = 0.42;
        if (u + bu > L - 0.04) break;
        blok("bak", u, u + bu, 0.05, D - 0.04, h + 0.025, h + 0.25);
        blok("bakrand", u - 0.01, u + bu + 0.01, 0.04, D - 0.03, h + 0.25, h + 0.27);
        u += bu + 0.06;
        continue;
      }
      const bu = 0.26 + rnd() * 0.22, bh = 0.18 + rnd() * 0.2, bd = 0.28 + rnd() * 0.12;
      if (u + bu > L - 0.04) break;
      const n0 = 0.04 + rnd() * (D - bd - 0.06), top = h + 0.025 + bh;
      blok(rnd() < 0.5 ? "doos" : "doos2", u, u + bu, n0, n0 + bd, h + 0.025, top);
      // The tape over the top and down the front, and now and then a label.
      blok("tape", u + bu / 2 - 0.025, u + bu / 2 + 0.025, n0, n0 + bd + 0.002, top, top + 0.003);
      blok("tape", u + bu / 2 - 0.025, u + bu / 2 + 0.025, n0 + bd, n0 + bd + 0.003, top - 0.06, top);
      if (rnd() < 0.5) blok("etiket", u + 0.04, u + 0.04 + Math.min(0.14, bu * 0.4), n0 + bd, n0 + bd + 0.003, h + 0.06, h + 0.12);
      u += bu + 0.04 + rnd() * 0.1;
    }
  }
} };

/** A workbench: drawers, a shelf under it with a toolbox, a pegboard of tools and a vice. */
const WERKBANK: Stuk = { L: 1.6, D: 0.62, hoog: 1.75, ver: true, bouw: (blok, cil) => {
  const { L, D } = WERKBANK;
  for (const u of [0.04, L - 0.09]) for (const n of [0.06, D - 0.1]) blok("rek", u, u + 0.05, n, n + 0.05, 0, 0.86);
  blok("hout", 0, L, 0.02, D, 0.86, 0.92);
  blok("donker", 0, L, D - 0.005, D + 0.005, 0.86, 0.92);
  blok("hout", 0.04, L - 0.04, 0.06, D - 0.06, 0.18, 0.21);
  // A drawer block under the top on the right, two drawers with their handles.
  blok("hout", L - 0.55, L - 0.1, 0.06, D - 0.04, 0.56, 0.86);
  for (const y of [0.6, 0.73]) {
    blok("voeg", L - 0.54, L - 0.11, D - 0.04, D - 0.035, y + 0.11, y + 0.115);
    blok("metaal", L - 0.38, L - 0.27, D - 0.04, D - 0.02, y + 0.05, y + 0.07);
  }
  // A red toolbox on the shelf below, and a box of screws.
  blok("rood", 0.18, 0.62, 0.12, 0.42, 0.21, 0.42);
  blok("zwart", 0.33, 0.47, 0.25, 0.29, 0.42, 0.47);
  blok("doos2", 0.8, 1.1, 0.12, 0.4, 0.21, 0.33);
  blok("paneel", 0.05, L - 0.05, 0, 0.02, 1.0, 1.75);
  // Tools on the pegboard: a saw, two hammers, a square, spanners, screwdrivers.
  blok("metaal", 0.15, 0.55, 0.02, 0.03, 1.38, 1.52);
  blok("hout", 0.55, 0.66, 0.02, 0.045, 1.37, 1.53);
  for (const u of [0.74, 0.86]) {
    blok("hout", u, u + 0.03, 0.02, 0.05, 1.2, 1.52);
    blok("donker", u - 0.04, u + 0.07, 0.02, 0.06, 1.52, 1.57);
  }
  blok("metaal", 0.98, 1.3, 0.02, 0.03, 1.6, 1.63);
  blok("metaal", 0.98, 1.01, 0.02, 0.03, 1.32, 1.63);
  for (const [i, u] of [1.1, 1.17, 1.24, 1.31].entries()) blok("metaal", u, u + 0.025, 0.02, 0.035, 1.12 + i * 0.03, 1.32);
  for (const [i, u] of [1.4, 1.45, 1.5].entries()) {
    blok(i === 1 ? "blauw" : "rood", u, u + 0.03, 0.02, 0.05, 1.42, 1.5);
    blok("metaal", u + 0.01, u + 0.02, 0.03, 0.04, 1.3, 1.42);
  }
  // The vice at the front corner, and a clamp lamp above the bench.
  blok("donker", L - 0.35, L - 0.15, D - 0.2, D - 0.02, 0.92, 1.0);
  blok("donker", L - 0.31, L - 0.19, D - 0.02, D + 0.04, 0.95, 0.99);
  blok("metaal", L - 0.27, L - 0.24, D + 0.04, D + 0.12, 0.96, 0.98);
  cil("rood", 0.35, D - 0.2, 0.92, 1.1, 0.07);
  blok("zwart", 0.05, 0.1, 0.02, 0.3, 1.7, 1.73);
  cil("lamp", 0.08, 0.3, 1.6, 1.7, 0.06);
} };

/**
 * A wall-hung condensing boiler: a white casing with its display, the pipes out of the bottom
 * with their taps, the grey condensate drain, the flue on top and the red expansion vessel.
 */
const KETEL: Stuk = { L: 0.75, D: 0.4, hoog: 2.05, onder: 1.3, ver: true, ruimte: 0.5, bouw: (blok, cil) => {
  blok("kast", 0.08, 0.52, 0.02, 0.37, 1.32, 2.0);
  blok("kast", 0.09, 0.51, 0.03, 0.36, 1.3, 1.32);
  blok("voeg", 0.08, 0.52, 0.37, 0.372, 1.5, 1.505);
  // The control panel: a screen, two buttons and the pressure gauge.
  blok("zwart", 0.2, 0.4, 0.37, 0.376, 1.36, 1.46);
  blok("scherm", 0.23, 0.31, 0.376, 0.378, 1.4, 1.44);
  for (const u of [0.34, 0.37]) blok("metaal", u, u + 0.02, 0.376, 0.382, 1.41, 1.43);
  cil("kast", 0.45, 0.3, 1.38, 1.42, 0.035);
  blok("zwart", 0.44, 0.46, 0.33, 0.34, 1.385, 1.415);
  // The flue up out of the top.
  cil("pvc", 0.3, 0.2, 2.0, 2.12, 0.05);
  // Gas, flow, return, cold and hot down out of the bottom, each with its tap.
  for (const [i, u] of [0.14, 0.22, 0.3, 0.38, 0.46].entries()) {
    cil("koper", u, 0.12, 0.35, 1.3, 0.011);
    blok(i === 0 ? "geel" : i < 3 ? "rood" : "blauw", u - 0.02, u + 0.02, 0.12, 0.16, 1.12, 1.15);
  }
  cil("pvc", 0.5, 0.18, 0.05, 1.3, 0.014);
  // The expansion vessel on its bracket.
  blok("metaal", 0.56, 0.6, 0.02, 0.1, 1.62, 1.65);
  cil("rood", 0.64, 0.14, 1.45, 1.85, 0.1);
  cil("metaal", 0.64, 0.14, 1.85, 1.88, 0.03);
} };

/** A chest freezer: white, a lid with a seam and a handle, a vent and a green light. */
const DIEPVRIES: Stuk = { L: 1.1, D: 0.66, hoog: 0.86, ver: false, bouw: (blok) => {
  const { L, D } = DIEPVRIES;
  blok("kast", 0, L, 0.02, D, 0.04, 0.82);
  blok("voeg", 0.01, L - 0.01, 0.03, D - 0.01, 0.72, 0.725);
  blok("kast", 0, L, 0.02, D, 0.82, 0.86);
  blok("metaal", L / 2 - 0.15, L / 2 + 0.15, D, D + 0.03, 0.76, 0.79);
  // The vent low on the front, the light and the thermostat knob.
  for (let i = 0; i < 6; i++) blok("donker", L - 0.32 + i * 0.045, L - 0.3 + i * 0.045, D, D + 0.004, 0.1, 0.22);
  blok("led", 0.08, 0.1, D, D + 0.004, 0.66, 0.68);
  blok("metaal", 0.13, 0.17, D, D + 0.01, 0.65, 0.69);
  for (const u of [0.03, L - 0.07]) for (const n of [0.05, D - 0.07]) blok("zwart", u, u + 0.04, n, n + 0.04, 0, 0.04);
} };

/** A wooden wine rack with the bottles lying in it, necks out, a cork at each. */
const WIJNREK: Stuk = { L: 0.84, D: 0.32, hoog: 1.0, ver: false, bouw: (blok) => {
  const { L, D } = WIJNREK;
  for (const u of [0, L - 0.03]) blok("hout", u, u + 0.03, 0.02, D, 0, 1.0);
  const rijen = 5, kolommen = 6;
  for (let r = 0; r <= rijen; r++) blok("hout", 0, L, 0.02, D, r * 0.19, r * 0.19 + 0.02);
  for (let r = 0; r < rijen; r++) for (let k = 0; k < kolommen; k++) {
    if ((r * 7 + k * 3) % 5 === 0) continue;
    const u = 0.08 + k * ((L - 0.16) / (kolommen - 1)), y = r * 0.19 + 0.1;
    // A bottle on its side, pointing into the room: its body, the neck and the cork.
    blok("fles", u - 0.035, u + 0.035, D - 0.2, D - 0.04, y - 0.035, y + 0.035);
    blok("fles", u - 0.014, u + 0.014, D - 0.04, D + 0.03, y - 0.014, y + 0.014);
    blok((r + k) % 3 ? "kurk" : "rood", u - 0.016, u + 0.016, D + 0.03, D + 0.045, y - 0.016, y + 0.016);
  }
} };

/** Two stacked boxes, taped and labelled, and a blue bucket with its handle. */
const DOZEN: Stuk = { L: 1.0, D: 0.55, hoog: 0.66, ver: false, bouw: (blok, cil) => {
  blok("doos", 0, 0.5, 0.04, 0.48, 0, 0.38);
  blok("tape", 0.22, 0.28, 0.04, 0.483, 0.38, 0.383);
  blok("tape", 0.22, 0.28, 0.48, 0.483, 0.3, 0.38);
  blok("etiket", 0.06, 0.2, 0.48, 0.483, 0.12, 0.2);
  blok("doos2", 0.04, 0.42, 0.08, 0.44, 0.38, 0.66);
  blok("tape", 0.2, 0.26, 0.08, 0.443, 0.66, 0.663);
  cil("emmer", 0.75, 0.25, 0, 0.3, 0.15);
  cil("emmerbinnen", 0.75, 0.25, 0.29, 0.301, 0.13);
  blok("metaal", 0.6, 0.9, 0.245, 0.255, 0.33, 0.34);
} };

/** A washing machine with a dryer on top: round doors with glass, drawer, knobs, feet, the hose. */
const WAS: Stuk = { L: 0.64, D: 0.62, hoog: 1.7, ver: false, bouw: (blok, cil) => {
  const { L, D } = WAS;
  blok("kast", 0.02, L - 0.02, 0.02, D, 0.04, 0.86);
  blok("kast", 0.02, L - 0.02, 0.02, D, 0.88, 1.7);
  for (const u of [0.04, L - 0.08]) for (const n of [0.05, D - 0.06]) blok("zwart", u, u + 0.04, n, n + 0.04, 0, 0.04);
  for (const [y, top] of [[0.42, 0.86], [1.27, 1.7]]) {
    // The door: a grey ring, the dark glass, the handle beside it.
    blok("metaal", L / 2 - 0.18, L / 2 + 0.18, D, D + 0.012, y - 0.18, y + 0.18);
    blok("glas", L / 2 - 0.13, L / 2 + 0.13, D + 0.012, D + 0.02, y - 0.13, y + 0.13);
    blok("donker", L / 2 + 0.15, L / 2 + 0.18, D + 0.012, D + 0.03, y - 0.04, y + 0.04);
    // The control strip along the top: a drawer, a screen and the programme knob.
    blok("voeg", 0.03, L - 0.03, D, D + 0.004, top - 0.12, top - 0.115);
    blok("kast", 0.05, 0.22, D, D + 0.012, top - 0.1, top - 0.03);
    blok("zwart", 0.3, 0.44, D, D + 0.006, top - 0.09, top - 0.04);
    blok("scherm", 0.32, 0.38, D + 0.006, D + 0.008, top - 0.08, top - 0.05);
    blok("metaal", 0.5, 0.58, D, D + 0.025, top - 0.1, top - 0.03);
  }
  // The drain hose up the back to the wall.
  cil("pvc", L - 0.08, 0.06, 0.4, 0.95, 0.016);
} };

const STUKKEN = [REK, WERKBANK, KETEL, DIEPVRIES, WIJNREK, DOZEN];
/** A cellar of its own size gets more, as far as there is room: a big cellar is a full one. */
const STUKKEN_MAAT = [KETEL, REK, WERKBANK, WAS, DIEPVRIES, WIJNREK, REK, DOZEN];

/**
 * The cellar's contents, along its walls: the tall pieces on the far walls (on a near wall
 * the cut would slice them), clear of the stair and its foot, and out of the far corners,
 * where the mould shows. Each piece takes the first free spot from its wall's far end, so it
 * stays put when the cellar changes size.
 */
function plaatsStukken(w: number, l: number, hoek: Hoek, trap: KelderTrap, raam: Raam | null, meer = false, h = Infinity,
  binnen: readonly KelderBinnenmuur[] = [], wanden: readonly Wand[] = []) {
  const voorNabij = hoek.kant === "voor", rechtsNabij = hoek.zij === "rechts";
  const muren: Muur[] = [
    { as: "x", vast: 0, binnen: 1, lengte: w, ver: voorNabij },
    { as: "z", vast: 0, binnen: 1, lengte: l, ver: rechtsNabij },
    { as: "x", vast: l, binnen: -1, lengte: w, ver: !voorNabij },
    { as: "z", vast: w, binnen: -1, lengte: l, ver: !rechtsNabij },
  ].sort((a, b) => Number(b.ver) - Number(a.ver)) as Muur[];
  const plek = (m: Muur, u: number, n: number): [number, number] => (m.as === "x" ? [u, m.vast + m.binnen * n] : [m.vast + m.binnen * n, u]);
  const vak = (m: Muur, u0: number, u1: number, n0: number, n1: number): Rechthoek => {
    const [xa, za] = plek(m, u0, n0), [xb, zb] = plek(m, u1, n1);
    return { x0: Math.min(xa, xb), x1: Math.max(xa, xb), z0: Math.min(za, zb), z1: Math.max(za, zb) };
  };
  const raakt = (a: Rechthoek, b: Rechthoek) => a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1;
  // The stair, with room to walk round it, and a metre free at its foot.
  const voet = trap.as === "x"
    ? (trap.richting > 0 ? { x0: trap.x - 1, x1: trap.x, z0: trap.z, z1: trap.z + trap.l } : { x0: trap.x + trap.w, x1: trap.x + trap.w + 1, z0: trap.z, z1: trap.z + trap.l })
    : (trap.richting > 0 ? { x0: trap.x, x1: trap.x + trap.w, z0: trap.z - 1, z1: trap.z } : { x0: trap.x, x1: trap.x + trap.w, z0: trap.z + trap.l, z1: trap.z + trap.l + 1 });
  const bezet: Rechthoek[] = [{ x0: trap.x - 0.25, x1: trap.x + trap.w + 0.25, z0: trap.z - 0.25, z1: trap.z + trap.l + 0.25 }, voet];
  // The window stays free: nothing tall in front of it, and the flood pours in there.
  if (raam) bezet.push({ x0: raam.van - 0.25, x1: raam.tot + 0.25, z0: -1, z1: 0.9 });
  // The partitions, and room to walk through each door on both sides.
  // Each laid out along its run (a) and across it (n), then turned to x/z.
  for (const bm of binnen) {
    const r = (a0: number, a1: number, n0: number, n1: number): Rechthoek => (bm.as === "z"
      ? { x0: n0, x1: n1, z0: a0, z1: a1 } : { x0: a0, x1: a1, z0: n0, z1: n1 });
    const n = bm.pos - bm.d / 2, m = bm.pos + bm.d / 2;
    bezet.push(r(bm.van - 0.1, bm.tot + 0.1, n - 0.1, m + 0.1));
    bezet.push(r(bm.deur.a0, bm.deur.a1, n - 0.8, m + 0.8));
  }
  for (const v of wanden) {
    const d = TI / 2 + 0.06;
    bezet.push(v.as === "x" ? { x0: v.a0, x1: v.a1, z0: v.vast - d, z1: v.vast + d } : { x0: v.vast - d, x1: v.vast + d, z0: v.a0, z1: v.a1 });
    // And a step free on either side of each opening.
    for (const g of v.gaten) bezet.push(v.as === "x" ? { x0: g.a0, x1: g.a1, z0: v.vast - 0.8, z1: v.vast + 0.8 } : { x0: v.vast - 0.8, x1: v.vast + 0.8, z0: g.a0, z1: g.a1 });
  }
  const gekozen: { stuk: Stuk; m: Muur; u: number; vak: Rechthoek }[] = [];
  // What stands taller than the cellar stays out: nothing sticks up out of the ground.
  for (const stuk of (meer ? STUKKEN_MAAT : STUKKEN).filter((st) => st.hoog < h - 0.1)) {
    let keus: { m: Muur; u: number } | null = null;
    for (const m of muren) {
      if (stuk.ver && !m.ver) continue;
      const rand = m.ver ? 0.95 : 0.35;
      const vrij: number[] = [];
      for (let u = rand; u <= m.lengte - rand - stuk.L + 1e-6; u += 0.05) {
        if (!bezet.some((b) => raakt(b, vak(m, u, u + stuk.L, 0, stuk.D)))) vrij.push(u);
      }
      if (!vrij.length) continue;
      // Each wall fills from its far end (the end at the far corner), so what stands there keeps
      // its spot when the cellar grows or shrinks; nearest the middle, every piece moved with
      // each size (Brent 24-12-2026).
      const vanaf0 = m.as === "x" ? rechtsNabij : voorNabij;
      keus = { m, u: vanaf0 ? vrij[0] : vrij[vrij.length - 1] };
      break;
    }
    if (!keus) continue;
    const { m, u } = keus;
    const r = stuk.ruimte ?? 0.12;
    bezet.push(vak(m, u - r, u + stuk.L + r, 0, stuk.D + 0.1));
    gekozen.push({ stuk, m, u, vak: vak(m, u, u + stuk.L, 0, stuk.D) });
  }
  return { gekozen, plek, vak };
}

/**
 * The floor the cellar's contents stand on (x/z rectangles), for effects that must keep clear
 * of them, like the water damage simulator's burst pipe. With each, the height its body spans
 * (`onder` to `hoog`, above the floor), for what must know what it hides from the camera.
 */
export function kelderBezet(w: number, l: number, hoek: Hoek, trappen: readonly Trap[], maat?: KelderMaat): { vak: Rechthoek; onder: number; hoog: number }[] {
  const trap = kelderTrap(trappen, w, maat);
  const binnen = maat ? kelderBinnenmuren(maat, trap) : [];
  return plaatsStukken(maat?.w ?? w, maat?.l ?? l, hoek, trap, kelderRaam(trappen, w, maat), Boolean(maat), maat?.h, binnen).gekozen.map((g) => ({ vak: g.vak, onder: g.stuk.onder ?? 0, hoog: g.stuk.hoog }));
}

function inrichten(B: Bouwer, w: number, l: number, hoek: Hoek, trap: KelderTrap, raam: Raam | null, yf: number, meer: boolean,
  binnen: readonly KelderBinnenmuur[], wanden: readonly Wand[]) {
  const { gekozen, plek, vak } = plaatsStukken(w, l, hoek, trap, raam, meer, -yf, binnen, wanden);
  const rnd = toeval(7);
  for (const { stuk, m, u } of gekozen) {
    const blok = (mat: string, u0: number, u1: number, n0: number, n1: number, y0: number, y1: number) => {
      const r = vak(m, u + u0, u + u1, n0, n1);
      B.blok(mat, r.x0, r.x1, yf + y0, yf + y1, r.z0, r.z1);
    };
    const cil = (mat: string, uu: number, n: number, y0: number, y1: number, r: number) => {
      const [x, z] = plek(m, u + uu, n);
      B.cilinder(mat, [x, yf + y0, z], [x, yf + y1, z], r, 18);
    };
    stuk.bouw(blok, cil, rnd);
  }
}

interface Props {
  /** The cellar's own size, and the house's over it. */
  w: number;
  l: number;
  huisW?: number;
  huisL?: number;
  hoek: Hoek;
  kamers?: readonly Kamer[];
  openingen?: readonly Opening[];
  /** The house's stairs: the cellar stair goes under the ground floor's. */
  trappen: readonly Trap[];
  /** How much of the street picture stands: its garden replaces the grass on the soil. */
  straat?: { readonly current: number };
  /** A cellar of its own size (kelder.ts), already kept inside the footprint (kelderMaatIn). */
  maat?: KelderMaat;
  /** The hatch in the ground floor: a ladder comes up in it instead of the concrete stair. */
  luik?: Vak | null;
}

const GEEN: never[] = [];

export default function Kelder3D({ w, l, huisW = w, huisL = l, hoek, trappen, kamers = GEEN, openingen = GEEN, straat, maat, luik = null }: Props) {
  const [grondTex, betonTex, steenTex] = useLoader(TextureLoader, [KELDER_TEXTUUR.grond, KELDER_TEXTUUR.beton, TEXTUUR.baksteen]);
  const mats = useMemo(() => {
    const grond = tegel(grondTex, 1, 3.4), beton = tegel(betonTex, 1, 1), steen = tegel(steenTex, 16 * 0.202, 32 * 0.062);
    // The soil texture is a section through its layers (for the cut faces): seen from above it
    // reads as stripes. The top of the soil takes the concrete's fine speckle, in earth colours.
    const aarde = tegel(betonTex, 1.4, 1.4);
    const s = (color: string, o: Partial<MeshStandardMaterial> = {}) => Object.assign(new MeshStandardMaterial({ color, roughness: 0.9 }), o);
    return new Map<string, MeshStandardMaterial>([
      ["grond", s("#ffffff", { map: grond, roughness: 0.97 })],
      ["gras", s("#6a8a43", { roughness: 0.95, transparent: true })],
      // Bare soil where the house stands beyond a smaller cellar: inside the pit, so it stays.
      ["aarde", s("#8f7356", { map: aarde, roughness: 1 })],
      ["beton", s("#d2cfc8", { map: beton })],
      ["vloer", s("#bdb9b1", { map: beton, roughness: 0.85 })],
      ["rand", s("#e6e3dc", { map: beton })],
      ["trede", s("#d8d5ce", { map: beton, roughness: 0.8 })],
      ["stootbord", s("#b4b0a8", { map: beton, roughness: 0.9 })],
      ["neus", s("#4a4e53", { metalness: 0.6, roughness: 0.45 })],
      ["baksteen", s("#f3e2d8", { map: steen, bumpMap: steen, bumpScale: 1.2, roughness: 0.92 })],
      ["leuning", s("#55595e", { metalness: 0.6, roughness: 0.4 })],
      ["kader", s("#f4f1ec", { roughness: 0.32 })],
      ["glas", s("#33454f", { roughness: 0.05, metalness: 0.15, envMapIntensity: 2.4 })],
      ["grind", s("#9b958b", { roughness: 1 })],
      ["rooster", s("#8d949a", { metalness: 0.7, roughness: 0.35 })],
      ["rek", s("#7d858b", { metalness: 0.5, roughness: 0.45 })],
      ["plank", s("#c7aa80", { roughness: 0.8 })],
      ["doos", s("#b98a57", { roughness: 0.95 })],
      ["doos2", s("#a3794c", { roughness: 0.95 })],
      ["emmer", s("#2f6fb3", { roughness: 0.4 })],
      ["hout", s("#a57a51", { roughness: 0.6 })],
      ["paneel", s("#c9b08a", { roughness: 0.85 })],
      ["kast", s("#ecebe7", { roughness: 0.35 })],
      ["voeg", s("#9d978e", { roughness: 0.6 })],
      ["metaal", s("#8a9095", { metalness: 0.7, roughness: 0.35 })],
      ["donker", s("#2f3236", { metalness: 0.5, roughness: 0.4 })],
      ["zwart", s("#26272a", { roughness: 0.6 })],
      ["koper", s("#b87333", { metalness: 0.8, roughness: 0.3 })],
      ["rood", s("#b83a2e", { roughness: 0.45 })],
      ["ladder", s("#b98a5a", { roughness: 0.7 })],
      ["ladderTrede", s("#d3ab78", { roughness: 0.65 })],
      ["ladderStaal", s("#3b3e42", { metalness: 0.6, roughness: 0.4 })],
      ["snede", s("#33241d", { roughness: 1 })],
      ["fles", s("#25402a", { roughness: 0.15, metalness: 0.2 })],
      ["tape", s("#d8c08e", { roughness: 0.5 })],
      ["etiket", s("#f2efe7", { roughness: 0.8 })],
      ["verf", s("#e9e6df", { roughness: 0.5, metalness: 0.2 })],
      ["bak", s("#3b6f93", { roughness: 0.55 })],
      ["bakrand", s("#2c5876", { roughness: 0.55 })],
      ["blauw", s("#2f5fa8", { roughness: 0.45 })],
      ["geel", s("#e0b429", { roughness: 0.45 })],
      ["pvc", s("#c8cbcd", { roughness: 0.5 })],
      ["kurk", s("#b48a5e", { roughness: 0.9 })],
      ["emmerbinnen", s("#24578e", { roughness: 0.5 })],
      ["lamp", s("#2f3236", { roughness: 0.4, metalness: 0.4 })],
      ["scherm", s("#7fe3d0", { emissive: new Color("#3fc7ad"), emissiveIntensity: 0.6, roughness: 0.3 })],
      ["led", s("#5ee36a", { emissive: new Color("#3fd14d"), emissiveIntensity: 0.9 })],
    ]);
  }, [grondTex, betonTex, steenTex]);
  useEffect(() => () => {
    for (const m of mats.values()) { m.map?.dispose(); m.dispose(); }
  }, [mats]);

  // The stair climbs away from the camera, whichever way the house's own stair runs: from the
  // other side you saw its tall blank end and none of the steps.
  // The grass on top of the soil gives way to the street picture's own garden, which runs on
  // round the house: the cellar then lies under the real garden, not under a green slab.
  useFrame(() => {
    const g = mats.get("gras")!;
    const o = 1 - (straat?.current ?? 0);
    if (Math.abs(g.opacity - o) > 0.001) { g.opacity = o; g.depthWrite = o > 0.5; }
  });

  const trap = useMemo<KelderTrap>(() => luik ? { ...kelderLadder(luik), as: "x" } : kelderTrap(trappen, w, maat), [luik, trappen, w, maat]);
  const raam = useMemo(() => kelderRaam(trappen, w, maat), [trappen, w, maat]);
  const wanden = useMemo(() => maat ? [] : tussenwanden(kamers, openingen, w, l), [maat, kamers, openingen, w, l]);
  const { geos, meubels } = useMemo(() => bouwKelder(w, l, hoek, trap, raam, wanden, luik !== null, maat), [w, l, hoek, trap, raam, wanden, luik, maat]);
  const plaat = useMemo(() => (w < huisW - 0.02 || l < huisL - 0.02 ? bouwPlaat(w, l, huisW, huisL) : null), [w, l, huisW, huisL]);
  useEffect(() => () => { for (const g of plaat?.values() ?? []) g.dispose(); }, [plaat]);

  // Another size grows or shrinks from the old one, on the same critically damped spring as the
  // house's width (IsoHouse3D): dragging the slider moves the walls instead of jumping them.
  const groep = useRef<Group>(null);
  const nu = useRef({ w, l, vw: 0, vl: 0 });
  const invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => {
    groep.current?.scale.set(nu.current.w / w, 1, nu.current.l / l);
    invalidate();
  }, [w, l, invalidate]);
  useFrame((_, delta) => {
    const n = nu.current;
    if (n.w === w && n.l === l) return;
    const dt = Math.min(0.05, delta);
    [n.w, n.vw] = veer(n.w, w, n.vw, dt);
    [n.l, n.vl] = veer(n.l, l, n.vl, dt);
    groep.current?.scale.set(n.w / w, 1, n.l / l);
    invalidate();
  });
  useEffect(() => () => { for (const g of geos.values()) g.dispose(); for (const g of meubels.values()) g.dispose(); }, [geos, meubels]);
  // The furniture's own materials: they fade as it is cleared out, the stair's and walls' do not.
  const meubelMats = useMemo(() => new Map([...meubels.keys()].map((k) => [k, mats.get(k)!.clone()])), [meubels, mats]);
  useEffect(() => () => { for (const m of meubelMats.values()) m.dispose(); }, [meubelMats]);
  const meubelGroep = useRef<Group>(null);
  useFrame(() => {
    const g = meubelGroep.current;
    if (!g) return;
    const o = maat ? 1 - kelderMeubels.weg : 1;
    g.visible = o > 0.01;
    for (const mt of meubelMats.values()) {
      const door = o < 0.999;
      if (mt.transparent !== door) { mt.transparent = door; mt.needsUpdate = true; }
      mt.opacity = o;
      mt.depthWrite = o > 0.5;
    }
  });

  return (
    <>
      <group ref={groep}>
        {[...geos].map(([k, g]) => (
          <mesh key={k} geometry={g} material={mats.get(k)} castShadow={!ZONDER_SCHADUW.has(k)} receiveShadow />
        ))}
        <group ref={meubelGroep}>
          {[...meubels].map(([k, g]) => (
            <mesh key={k} geometry={g} material={meubelMats.get(k)} castShadow={!ZONDER_SCHADUW.has(k)} receiveShadow />
          ))}
        </group>
      </group>
      {plaat && [...plaat].map(([k, g]) => <mesh key={k} geometry={g} material={mats.get(k)} castShadow receiveShadow />)}
    </>
  );
}
