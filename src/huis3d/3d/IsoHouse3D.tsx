import { createContext, Suspense, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  BoxGeometry,
  type BufferGeometry,
  Vector4,
  DirectionalLight,
  EdgesGeometry,
  type Group,
  LineDashedMaterial,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  type OrthographicCamera,
  PCFShadowMap,
  Plane,
  PMREMGenerator,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
  Vector3,
  Color,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BREEDTES, WONING, isZolder, kamerNaam, woningTekst, type Dak, type Kamer, type Opening, type Raam, type Trap, type Woning } from "../woning";
import type { Hoek, IsoHouseProps } from "../types";
import type { Materiaal } from "../materiaal";
import { Bouwer, type Gat, muurMinGaten, type UvFn, type V3 } from "./geo";
import { MAX_BRON, type NatUniforms, maakNat, natPatch } from "./nat";
import { richIn } from "./inrichting";
import Interieur, { laadInterieurVooraf, type Meubel } from "./interieur/Interieur";
import { INGERICHTE_KAMERS, vrijePlek } from "./interieur/plaatsing";
import type { Vak } from "../woning";
import { Druppels3D, FilmStart, FilmWacht, Luchtstroom3D, Toestel3D, ToestelVangnet, type Geplaatst } from "./onderdelen";
import { GEEN_PLAN, aankomst, aanVoortgang, droogStand, type Film } from "../film";
import { FH, H, HC, SLAB, T, TI, VENSTER_OP, dakVoet, muurHoogte, nokHoogte, zolderHoogte } from "../maten";
import { KELDER, kelderGaten, kelderKamer, kelderLuik, kelderMaat, kelderMaatIn, type KelderMaat } from "../kelder";
import KelderLuik from "./KelderLuik";
import Kelder3D from "./Kelder3D";
import { bouwOmgeving } from "./omgeving";
import { PERIODE_STIJL, periodeVan, type Periode } from "../periode";
import { useReducedMotion } from "../useReducedMotion";
import { useTaal } from "../taal";
import { STRAAT_VOOR, TEXTUUR, binnenStraat, budget3D, buurSnede, heeftStraat, hoekSleutel, straatHoekEcht, meld, naRust, straatBeelden, straatMaat, straatPeriodeVan, voorlaad, warm, type StraatWoning, GRAS_TEXTUUR } from "./bestanden";
import Straat3D, { StraatVangnet } from "./straat";
import StraatLive, { liveNaam, warmLive } from "./straatLive";

/*
  De droogsimulator-woning in echte 3D.

  Zelfde invoer, assen en maten als de SVG-tekening (IsoHouse.tsx): het plan uit
  droogSimulator.ts (kamers, openingen, trappen) wordt rechtstreeks in blokken
  omgezet, dus kamers die erbij komen of wegvallen veranderen de woning vanzelf.
  De materialen zijn naadloze tegels uit Blender (scripts/simulator-3d/texturen.py);
  de vormregels — neggekant, arduin dorpels, goten, boeiboorden — komen uit het
  Blender-huis (Vernast, scripts/simulator-textures/huis.py).

  Opengewerkt gaan de verdiepingen erboven en het dak er als een deksel af en
  wordt de actieve bouwlaag op 1,10 m doorgesneden, zoals een bouwplan. Dat
  snijden gebeurt met clipping-vlakken: de gevel blijft één stuk geometrie, met
  zijn ramen, en wordt in een vaste onderhelft en een vervagende bovenhelft
  getekend.
*/

/**
 * `?startbeeld=<f>`: het kader f keer ruimer, en het kader op window.__startKader. Alleen voor
 * scripts/simulator-3d/startbeeld.mjs, dat de openingsscène met marge fotografeert zodat de
 * pagina die foto met de regel van de camera kan schalen (droogsimulator.css). Begrensd op
 * 1–3: een gedeelde link met ?startbeeld=-1 spiegelde anders de hele scène.
 */
const STARTBEELD_RUIM = typeof window === "undefined" ? 1 : Math.min(3, Math.max(1, Number(new URLSearchParams(window.location.search).get("startbeeld")) || 1));

/**
 * How far the camera may turn off the street picture's corner before the picture is gone
 * (radians). The picture turns along about the house's vertical axis (straat.tsx: draai), so it
 * stays square to the view, but what stands away from that axis slips: ~0,65 m at 5 m out at
 * half of this. Before, the picture faded on the clock from the start of the turn, as a plane
 * fixed in the world that slid off sideways, and came back only after the turn: most of it
 * showed the live street (omgeving.ts), which looks much plainer.
 */
const STRAAT_DRAAI = Math.PI / 12;
/** The same with the live 3D street standing ready: it looks like the picture, so the swap is quick and nothing has time to slip. */
const STRAAT_DRAAI_LIVE = Math.PI / 52;

/**
 * Hoe lang de 3D, zodra er een straat staat (de kleine), nog op de scherpe wacht voor ze zich
 * klaar meldt (ms). Op een snelle lijn is de scherpe er ruim binnen die tijd; op een trage staat
 * de woning er zo eerder, op de kleine straat, die daarna enkel scherper wordt (zelfde beeld).
 * Was 4000 vanaf het tekenen van het huis: op Slow 4G de helft van de wachttijd na "Start"
 * (11-12-2026).
 */
const STRAAT_WACHT = 1500;
/** Hooguit zo lang (ms) na het tekenen van het huis, ook als er nog geen enkele straat staat. */
const STRAAT_WACHT_MAX = 4000;

const REV = 0.09; // hoe diep het schrijnwerk in de muur staat
const OV = 0.35; // dakoversteek
const DUUR = 900; // ms, zoals de SVG
/** A quarter turn of the camera to the next corner (ms). */
const DRAAI_DUUR = 1900;
/** Opening the house, and from storey to storey, camera included (ms): soft at both ends, so longer than DUUR. */
const OPEN_DUUR = 1250;
/** How far the camera steps back halfway a turn (share of the frame): the corners swing past without touching the edge. */
const DRAAI_AFSTAND = 0.07;

/**
 * One step of a critically damped spring (Unity's SmoothDamp) from `x` to `doel`: it leaves at rest,
 * arrives at rest, and a new target halfway bends the movement instead of restarting it. `s[i]`
 * keeps its speed.
 */
function veer(x: number, doel: number, s: number[], i: number, tijd: number, dt: number): number {
  const om = 2 / tijd, k = om * dt, demp = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
  const af = x - doel, t = (s[i] + om * af) * dt;
  s[i] = (s[i] - om * t) * demp;
  return doel + (af + t) * demp;
}
/** Blend of the street, and of the house's colours, when the type or the period changes (ms). */
const STRAAT_WISSEL = 450;

/* ─────────────────────────── materialen ─────────────────────────── */

const TEGELS = {
  baksteen: { url: TEXTUUR.baksteen, periode: [16 * 0.202, 32 * 0.062] },
  arduin: { url: TEXTUUR.arduin, periode: [1, 1] },
  pannen: { url: TEXTUUR.pannen, periode: [8 * 0.27, 6 * 0.36] },
  pleister: { url: TEXTUUR.pleister, periode: [1.5, 1.5] },
  chape: { url: TEXTUUR.chape, periode: [1, 1] },
  parket: { url: TEXTUUR.parket, periode: [8 * 0.18, 2.4] },
  grind: { url: TEXTUUR.grind, periode: [0.5, 0.5] },
  // Bouwfasen (stap 3): wat er op muur en vloer zit, van ruwbouw tot afgewerkt.
  pleisternat: { url: TEXTUUR.pleisternat, periode: [2, 2] },
  verf: { url: TEXTUUR.verf, periode: [1, 1] },
  vloerplaat: { url: TEXTUUR.vloerplaat, periode: [2, 2] },
  tegelvloer: { url: TEXTUUR.tegelvloer, periode: [2.4, 2.4] },
} as const;
type TegelNaam = keyof typeof TEGELS;
const TEGEL_NAMEN = Object.keys(TEGELS) as TegelNaam[];

type MatSet = Map<string, MeshStandardMaterial>;
/** The materials the building period colours (periode.ts). */
const KLEUR_DELEN = ["baksteen", "pannen", "nok", "kader", "deur"] as const;
type KleurDeel = (typeof KLEUR_DELEN)[number];

/*
  Gsm of tablet: minder pixels en een kleinere schaduwmap. Een gsm met een
  3×-scherm tekent op dpr 2 vier keer zoveel pixels als op dpr 1; op 1,5 is dat
  ruim de helft minder, en op een klein scherm zie je het verschil niet. De
  schaduw van 1024² is op die maat even scherp als 2048² op een laptop.
*/
const GSM = typeof window !== "undefined" && window.matchMedia("(max-width: 899px), (pointer: coarse)").matches;
const ANISO = GSM ? 4 : 8;

function maakMaterialen(tex: Record<TegelNaam, Texture>, m: Materiaal): MatSet {
  const t = (naam: TegelNaam) => {
    const c = tex[naam].clone();
    const [pw, ph] = TEGELS[naam].periode;
    c.wrapS = c.wrapT = RepeatWrapping;
    c.repeat.set(1 / pw, 1 / ph);
    c.colorSpace = SRGBColorSpace;
    c.anisotropy = ANISO;
    c.needsUpdate = true;
    return c;
  };
  const s = (color: string, o: Partial<MeshStandardMaterial> = {}) =>
    Object.assign(new MeshStandardMaterial({ color, roughness: 0.7 }), o);
  const baksteen = t("baksteen");
  const pannen = t("pannen");
  const set: MatSet = new Map([
    ["baksteen", s("#f3e2d8", { map: baksteen, bumpMap: baksteen, bumpScale: 1.2, roughness: 0.92 })],
    ["arduin", s("#ffffff", { map: t("arduin"), roughness: 0.55 })],
    ["plaat", s("#d9d2c6", { roughness: 0.9 })],
    ["snede", s("#2a2422", { roughness: 0.95 })],
    ["kader", s("#f4f1ec", { roughness: 0.32 })],
    ["glas", s("#33454f", { roughness: 0.05, metalness: 0.15, envMapIntensity: 2.4 })],
    ["deur", s("#3b2a22", { roughness: 0.45 })],
    ["deurblad", s("#8a7464", { roughness: 0.6 })],
    ["pannen", s("#c9c9cc", { map: pannen, bumpMap: pannen, bumpScale: 1.5, roughness: 0.5 })],
    ["zink", s("#a7adb1", { metalness: 0.75, roughness: 0.32 })],
    ["zinkdak", s("#3a3d40", { metalness: 0.55, roughness: 0.45 })],
    ["boei", s("#2c2e31", { roughness: 0.6 })],
    ["nok", s("#26282b", { roughness: 0.5 })],
    ["velux", s("#45484c", { metalness: 0.4, roughness: 0.4 })],
    ["pleister", s(m.muur, { map: t("pleister"), roughness: 0.95 })],
    ["vloer", s(m.parket ? "#ffffff" : m.vloer, { map: m.parket ? t("parket") : t("chape"), roughness: m.parket ? 0.55 : 0.9 })],
    ["trede", s("#c4a684", { roughness: 0.55 })],
    ["trapzij", s("#7d6352", { roughness: 0.65 })],
    ["leuning", s("#2a2422", { roughness: 0.5 })],
    ["grind", s("#ffffff", { map: t("grind"), roughness: 0.95 })],
    // The live street while the picture is away (omgeving.ts).
    ["gras", s("#6f8f45", { roughness: 0.97 })],
    ["asfalt", s("#46484b", { roughness: 0.9 })],
    ["fiets", s("#a0553f", { roughness: 0.9 })],
    ["markering", s("#ecebe6", { roughness: 0.8 })],
    ["haag", s("#3e5e30", { roughness: 0.95 })],
    // Inrichting (inrichting.ts)
    ["kast", s("#ece9e3", { roughness: 0.35 })],
    ["voeg", s("#9d978e", { roughness: 0.6 })],
    ["zwart", s("#232323", { roughness: 0.7 })],
    ["werkblad", s("#3d3835", { roughness: 0.28 })],
    ["inox", s("#c3c7cb", { metalness: 0.85, roughness: 0.28 })],
    ["donker", s("#2f3236", { metalness: 0.6, roughness: 0.3 })],
    ["zwartglas", s("#121416", { roughness: 0.08, metalness: 0.2 })],
    ["kookzone", s("#3a3c40", { roughness: 0.2 })],
    ["hout", s("#a57a51", { roughness: 0.55 })],
    ["metaal", s("#55595e", { metalness: 0.6, roughness: 0.4 })],
    ["sanitair", s("#f8f8f6", { roughness: 0.12 })],
    ["water", s("#9fc4d6", { roughness: 0.05, metalness: 0.1 })],
    ["spiegel", s("#cfd8dc", { roughness: 0.02, metalness: 0.9 })],
  ]);
  return set;
}

/** Een afgeleide set: zelfde texturen, eigen doorzichtigheid of snijvlak. */
function afgeleid(basis: MatSet, aanpas: (m: MeshStandardMaterial) => void): MatSet {
  const uit: MatSet = new Map();
  for (const [k, m] of basis) {
    const c = m.clone();
    aanpas(c);
    uit.set(k, c);
  }
  return uit;
}

/* ─────────────────────────── tween ─────────────────────────── */

interface Tween { van: number; naar: number; start: number; nu: number }
const tween = (v: number): Tween => ({ van: v, naar: v, start: 0, nu: v });
function stuur(tw: Tween, doel: number, direct: boolean) {
  if (direct) {
    tw.van = tw.naar = tw.nu = doel;
    return;
  }
  if (doel === tw.naar) return;
  tw.van = tw.nu;
  tw.naar = doel;
  tw.start = performance.now();
}
/**
 * Opnieuw van 0 naar 1 lopen (voor eenmalige bouw-animaties). De klok start pas
 * bij de eerste getekende frame: het opbouwen van de nieuwe geometrie mag geen
 * stuk van de animatie opeten.
 */
function herstart(tw: Tween, direct: boolean) {
  tw.van = direct ? 1 : 0;
  tw.nu = tw.van;
  tw.naar = 1;
  tw.start = -1;
}
function stap(tw: Tween, duur = DUUR, zacht = false) {
  if (tw.start < 0) tw.start = performance.now();
  const k = Math.min(1, (performance.now() - tw.start) / duur);
  const e = zacht ? k * k * k * (10 - 15 * k + 6 * k * k) : 1 - Math.pow(1 - k, 3);
  tw.nu = tw.van + (tw.naar - tw.van) * e;
  return tw.nu;
}

interface Anim { o: Tween; cam: Tween; act: Tween }

/* ─────────────────────────── de woning als blokken ─────────────────────────── */

type Gevel = "voor" | "zij" | "achter" | "links";

interface Bouwers {
  /** altijd zichtbaar en vast */
  vast: Bouwer;
  /** de bouwlagen boven de actieve: gaan omhoog en vervagen */
  boven: Bouwer;
  /** dak, goten en afvoeren: gaan nog iets hoger en vervagen */
  dak: Bouwer;
  /** voor- en zijgevel van de actieve laag: onder de snede vast, erboven vervagend */
  gevel: Bouwer;
  /** binnenwanden, in eenheden van de volle hoogte (worden geschaald) */
  binnen: Bouwer;
  /** deurbladen, idem */
  bladen: Bouwer;
}

interface Woningplan {
  woning: Woning; w: number; lagen: number; act: number; dak: Dak;
  kamers: Kamer[]; openingen: Opening[]; trappen: Trap[]; ramen: Raam[];
  hoek: Hoek; periode: Periode;
  /** The hatch to the cellar in the ground floor, if the house has one. */
  luik: Vak | null;
}

export type { Hoek };
export const VOOR_RECHTS: Hoek = { kant: "voor", zij: "rechts" };
const HOEKEN: Hoek[] = [{ kant: "voor", zij: "links" }, { kant: "achter", zij: "rechts" }, { kant: "achter", zij: "links" }];
export const isVoorRechts = (h: Hoek): boolean => h.kant === "voor" && h.zij === "rechts";

/** The two facades nearest the camera: cut open at HC on the active storey. */
function nabijeGevels(h: Hoek): Gevel[] {
  return [h.kant === "voor" ? "voor" : "achter", h.zij === "rechts" ? "zij" : "links"];
}
const ALLE_GEVELS: Gevel[] = ["voor", "zij", "achter", "links"];

/**
 * Where each facade runs, along its own axis, so the four meet at the corners without
 * overlap: the front and back take the corners on the right and left respectively.
 */
function gevelSpan(g: Gevel, w: number, l: number): [number, number] {
  return g === "voor" ? [-T, w + T] : g === "zij" ? [-T, l] : g === "achter" ? [-T, w] : [0, l];
}

function bouw(p: Woningplan) {
  const { woning, w, lagen, act, dak, kamers, openingen, trappen, ramen, hoek, periode, luik } = p;
  const nabij = nabijeGevels(hoek);
  const ver = ALLE_GEVELS.filter((g) => !nabij.includes(g));
  const { l, buren } = WONING[woning];
  const B: Bouwers = { vast: new Bouwer(), boven: new Bouwer(), dak: new Bouwer(), gevel: new Bouwer(), binnen: new Bouwer(), bladen: new Bouwer() };

  // Een punt op een gevel: `a` langs de gevel, `n` naar buiten vanaf het buitenvlak.
  const punt = (g: Gevel, a: number, n: number, y: number): V3 =>
    g === "voor" ? [a, y, l + T + n] : g === "zij" ? [w + T + n, y, a] : g === "achter" ? [a, y, -T - n] : [-T - n, y, a];
  const gblok = (b: Bouwer, mat: string, g: Gevel, a0: number, a1: number, n0: number, n1: number, y0: number, y1: number, opt: { boven?: string | null } = {}) => {
    const p0 = punt(g, a0, n0, y0), p1 = punt(g, a1, n1, y1);
    b.blok(mat, Math.min(p0[0], p1[0]), Math.max(p0[0], p1[0]), Math.min(p0[1], p1[1]), Math.max(p0[1], p1[1]), Math.min(p0[2], p1[2]), Math.max(p0[2], p1[2]), opt);
  };

  /** Raam in een gevelopening: wit kader in de neggekant, glas, middenstijl en kalf, arduin dorpel. */
  const raam = (b: Bouwer, g: Gevel, a0: number, a1: number, y0: number, y1: number, kalf: number, stijl: boolean) => {
    const fr = 0.065, n1 = -REV, n0 = -REV - 0.06;
    gblok(b, "glas", g, a0, a1, n0 + 0.02, n0 + 0.03, y0, y1);
    gblok(b, "kader", g, a0, a0 + fr, n0, n1, y0, y1);
    gblok(b, "kader", g, a1 - fr, a1, n0, n1, y0, y1);
    gblok(b, "kader", g, a0, a1, n0, n1, y0, y0 + fr);
    gblok(b, "kader", g, a0, a1, n0, n1, y1 - fr, y1);
    if (stijl) gblok(b, "kader", g, (a0 + a1) / 2 - 0.035, (a0 + a1) / 2 + 0.035, n0 - 0.005, n1, y0, y1 - (kalf || 0));
    if (kalf) gblok(b, "kader", g, a0, a1, n0 - 0.005, n1, y1 - kalf - 0.035, y1 - kalf + 0.035);
    // Dorpel: steekt 5 cm uit en loopt 5 cm voorbij de neggekant. Hij ligt 12 mm óp de onderkant
    // van het gat: met zijn bovenvlak precies op dat vlak vochten ze om dezelfde pixels, en
    // flikkerde de dorpel tijdens elke camerabeweging (Brent, 24-11-2026: "ramen clippen").
    gblok(b, "arduin", g, a0 - 0.05, a1 + 0.05, -REV, 0.05, y0 - 0.07, y0 + VENSTER_OP);
  };

  const voordeur = openingen.find((o) => o.soort === "voordeur" && o.verdieping === 0);

  /**
   * De openingen in een gevel van bouwlaag v (vloer op yf): de ramen uit het
   * plan (droogSimulator.ts beslist ze, per kamer) en op het gelijkvloers de voordeur.
   */
  const gevelGaten = (g: Gevel, v: number, yf: number) => {
    const gaten: (Gat & { soort: "raam" | "deur"; kalf: number; stijl: boolean })[] = [];
    for (const r of ramen) {
      if (r.verdieping !== v || r.gevel !== g) continue;
      const breed = r.tot - r.van, hoog = r.boven - r.onder;
      // Top light (kalf) and mullion follow the period: before 1950 every upright window has
      // a top light, after 1990 they are large panes without one and at most one mullion.
      const kalf = periode === "na1990" ? 0 : r.soort === "raam" && hoog > 1.2 ? (periode === "voor1950" ? 0.42 : g === "voor" ? 0.5 : 0.45) : 0;
      const stijl = periode === "na1990" ? breed > 1.9 : breed > 0.9;
      gaten.push({ a0: r.van, a1: r.tot, b0: yf + r.onder, b1: yf + r.boven, soort: "raam", kalf, stijl });
    }
    // Een appartement heeft zijn voordeur in de linkerwand (as z), niet in de gevel.
    if (g === "voor" && v === 0 && voordeur && voordeur.as === "x") {
      gaten.push({ a0: voordeur.van - 0.06, a1: voordeur.tot + 0.06, b0: yf, b1: yf + 2.3, soort: "deur", kalf: 0, stijl: false });
    }
    return gaten;
  };

  /** Front door: a dark wooden leaf with a strip of glass, frame, bluestone sill and step. */
  const deur = (b: Bouwer, stoep: Bouwer, g: Gevel, gat: Gat) => {
    const fr = 0.06;
    gblok(b, "kader", g, gat.a0, gat.a0 + fr, -REV - 0.07, -REV, gat.b0, gat.b1);
    gblok(b, "kader", g, gat.a1 - fr, gat.a1, -REV - 0.07, -REV, gat.b0, gat.b1);
    gblok(b, "kader", g, gat.a0, gat.a1, -REV - 0.07, -REV, gat.b1 - fr, gat.b1);
    gblok(b, "deur", g, gat.a0 + fr, gat.a1 - fr, -REV - 0.05, -REV - 0.01, gat.b0, gat.b1 - fr);
    gblok(b, "glas", g, gat.a0 + 0.22, gat.a1 - 0.22, -REV - 0.012, -REV - 0.005, gat.b0 + 1.3, gat.b0 + 2.0);
    gblok(b, "arduin", g, gat.a0 - 0.04, gat.a1 + 0.04, -REV, 0.04, gat.b0 - 0.03, gat.b0);
    gblok(stoep, "arduin", g, gat.a0 - 0.15, gat.a1 + 0.15, 0, 0.4, gat.b0 - SLAB, gat.b0 - SLAB + 0.16);
  };

  /**
   * The four facades of a closed storey, each with its windows, and the front door.
   * All four: the drying simulator only ever saw the front and right one, the damp
   * simulator walks round the house.
   */
  const gevels = (b: Bouwer, v: number, yf: number) => {
    const mh = muurHoogte(v, lagen, dak);
    for (const g of ALLE_GEVELS) {
      const gaten = gevelGaten(g, v, yf);
      const [a0, a1] = gevelSpan(g, w, l);
      for (const r of muurMinGaten(a0, a1, yf, yf + mh, gaten)) gblok(b, "baksteen", g, r.a0, r.a1, -T, 0, r.b0, r.b1);
      for (const gat of gaten) {
        if (gat.soort === "raam") raam(b, g, gat.a0, gat.a1, gat.b0, gat.b1, gat.kalf, gat.stijl);
        else deur(b, b, g, gat);
      }
    }
    // De gevels van de actieve laag hebben ook een snede bovenop nodig; zie `snede`.
  };

  /** De vloerplaat van bouwlaag v: arduin plint op het gelijkvloers, baksteen erboven. */
  const plaat = (b: Bouwer, v: number, yb: number, gaten: Gat[] = []) => {
    const mat = v === 0 ? "arduin" : "baksteen";
    for (const r of muurMinGaten(-T, w + T, -T, l + T, gaten)) b.blok(mat, r.a0, r.a1, yb, yb + SLAB, r.b0, r.b1, { boven: "plaat" });
  };

  const geslotenLaag = (b: Bouwer, v: number) => {
    const yb = v * FH;
    plaat(b, v, yb);
    gevels(b, v, yb + SLAB);
  };

  /** The corner square at the end of a far facade where the near, cut facade meets it, along the facade. */
  const nabijEinde = (g: Gevel): [number, number] => {
    if (g === "voor" || g === "achter") return hoek.zij === "rechts" ? [w, w + T] : [-T, 0];
    return hoek.kant === "voor" ? [l, l + T] : [-T, 0];
  };

  /* ── de opengewerkte, actieve bouwlaag ── */
  const actieveLaag = (v: number) => {
    const yb = v * FH, yf = yb + SLAB;
    // Op een zolder zijn de gevels knieschoten: lager dan de snijhoogte, dus de snede ligt erop.
    const mh = muurHoogte(v, lagen, dak), sh = Math.min(HC, mh);
    const laagKamers = kamers.filter((k) => k.verdieping === v);
    const laagOpeningen = openingen.filter((o) => o.verdieping === v);
    const laagTrappen = trappen.filter((t) => t.verdieping === v);
    const trapgat = laagTrappen.find((t) => !t.op);
    const gaten: Gat[] = trapgat ? [{ a0: trapgat.x, a1: trapgat.x + trapgat.w, b0: trapgat.z, b1: trapgat.z + trapgat.l }] : [];
    if (luik && v === 0) gaten.push({ a0: luik.x0, a1: luik.x1, b0: luik.z0, b1: luik.z1 });

    plaat(B.vast, v, yb, gaten);
    // Vloeren per kamer, met het trapgat eruit.
    for (const k of laagKamers) {
      for (const r of muurMinGaten(k.x, k.x + k.w, k.z, k.z + k.l, gaten)) {
        B.vast.quad("vloer", [r.a0, yf + 0.003, r.b0], [r.a1, yf + 0.003, r.b0], [r.a1, yf + 0.003, r.b1], [r.a0, yf + 0.003, r.b1], [0, 100, 0]);
      }
    }
    // The far facades at full height, plastered inside, with the windows you see
    // from inside: per room one window in the middle of its stretch of wall.
    for (const g of ver) {
      const gaten = gevelGaten(g, v, yf);
      // Its end at the cut-open near wall. That corner can belong to the near wall (gevelSpan), and
      // above the cut the far wall then stopped 24 cm short: a strip of brick on its end, beside a
      // neighbour whose wall runs on (Brent, 17-12-2026). It runs to the outside, plastered inside.
      const [e0, e1] = nabijEinde(g);
      if (mh > sh) {
        const [s0, s1] = gevelSpan(g, w, l);
        if (e0 < s0 - 1e-6 || e1 > s1 + 1e-6) gblok(B.vast, "baksteen", g, e0, e1, -T, 0, yf + sh, yf + mh, { boven: "snede" });
        gblok(B.vast, "pleister", g, e0, e1, -T - 0.002, -T, yf + sh, yf + mh);
        // Against a neighbour that end is inside the shared wall: plaster, or slivers of brick showed
        // along the joint with the neighbour's wall in the street picture.
        if ((g === "voor" || g === "achter") && (e0 < 0 ? buren >= 1 : buren === 2)) {
          const x = e0 < 0 ? e0 - 0.002 : e1;
          // Below the cut the two walls' heads meet: dark, as the cut itself.
          gblok(B.vast, "snede", g, x, x + 0.002, -T, 0, yf, yf + sh + 0.12);
          gblok(B.vast, "pleister", g, x, x + 0.002, -T, 0, yf + sh + 0.12, yf + mh);
        }
      }
      // Appartement: de voordeur in de linkerwand, naar de overloop van de trappenhal.
      const zijDeur = g === "links" ? laagOpeningen.find((o) => o.soort === "voordeur" && o.as === "z" && Math.abs(o.vast) < 1e-6) : undefined;
      const deurGat = zijDeur ? { a0: zijDeur.van, a1: zijDeur.tot, b0: yf, b1: yf + 2.15, kalf: 0, stijl: false } : undefined;
      const open = deurGat ? [...gaten, deurGat] : gaten;
      const [a0, a1] = gevelSpan(g, w, l);
      for (const r of muurMinGaten(a0, a1, yf, yf + mh, open)) {
        // Bovenop een stuk onder een raam ligt de vensterbank, niet de snede.
        gblok(B.vast, "baksteen", g, r.a0, r.a1, -T, 0, r.b0, r.b1, { boven: r.b1 > yf + mh - 1e-4 ? "snede" : "arduin" });
      }
      for (const gt of gaten) {
        // Seen from the garden the front door is in a far wall: a door, not a window.
        if (gt.soort === "deur") deur(B.vast, B.vast, g, gt);
        else raam(B.vast, g, gt.a0, gt.a1, gt.b0, gt.b1, gt.kalf, gt.stijl);
      }
      // Pleister op de binnenkant, en in de neggekanten tot aan het kader.
      const lijn = (a: number, b: number, y0: number, y1: number, n0: number, n1: number) => gblok(B.vast, "pleister", g, a, b, n0, n1, y0, y1);
      const ib = 0.002, kd = -REV - 0.06; // binnenvlak en achterkant van het kader, gemeten vanaf het buitenvlak
      // Plaster only between the inner corners: the corner pieces belong to the walls either side.
      const binnenEind = g === "voor" || g === "achter" ? w : l;
      for (const r of muurMinGaten(0, binnenEind, yf, yf + mh, open)) lijn(r.a0, r.a1, r.b0, r.b1, -T - ib, -T);
      if (deurGat) {
        // Deurblad in de muur, met een wit kader aan de binnenkant.
        const fr = 0.06, n0 = -T - 0.012, n1 = -T + 0.04;
        gblok(B.vast, "deur", g, deurGat.a0 + fr, deurGat.a1 - fr, -T + 0.04, -T + 0.08, deurGat.b0, deurGat.b1 - fr);
        gblok(B.vast, "kader", g, deurGat.a0, deurGat.a0 + fr, n0, n1, deurGat.b0, deurGat.b1);
        gblok(B.vast, "kader", g, deurGat.a1 - fr, deurGat.a1, n0, n1, deurGat.b0, deurGat.b1);
        gblok(B.vast, "kader", g, deurGat.a0, deurGat.a1, n0, n1, deurGat.b1 - fr, deurGat.b1);
      }
      for (const gt of gaten) {
        lijn(gt.a0, gt.a0 + 0.004, gt.b0, gt.b1, -T, kd);
        lijn(gt.a1 - 0.004, gt.a1, gt.b0, gt.b1, -T, kd);
        lijn(gt.a0, gt.a1, gt.b1 - 0.004, gt.b1, -T, kd);
      }
    }

    // The near facades: one whole, drawn in two halves around the cut.
    for (const g of nabij) {
      const gaten = gevelGaten(g, v, yf);
      const [a0, a1] = gevelSpan(g, w, l);
      for (const r of muurMinGaten(a0, a1, yf, yf + mh, gaten)) gblok(B.gevel, "baksteen", g, r.a0, r.a1, -T, 0, r.b0, r.b1);
      for (const gt of gaten) {
        if (gt.soort === "raam") raam(B.gevel, g, gt.a0, gt.a1, gt.b0, gt.b1, gt.kalf, gt.stijl);
      }
      // De snede bovenop het onderste deel: donker, zoals op een bouwplan. Waar een
      // opening door de snijhoogte loopt, is er geen muur om door te snijden.
      const doorSnede = gaten.filter((gt) => gt.b0 < yf + sh && gt.b1 > yf + sh).map((gt) => ({ a0: gt.a0, a1: gt.a1, b0: 0, b1: 1 }));
      // In the corner with a far wall that wall stands on (nabijEinde): its cut stuck out there as a point.
      if (mh > sh) doorSnede.push(g === "voor" || g === "achter"
        ? (hoek.zij === "rechts" ? { a0: -T, a1: 0, b0: 0, b1: 1 } : { a0: w, a1: w + T, b0: 0, b1: 1 })
        : (hoek.kant === "voor" ? { a0: -T, a1: 0, b0: 0, b1: 1 } : { a0: l, a1: l + T, b0: 0, b1: 1 }));
      for (const r of muurMinGaten(a0, a1, 0, 1, doorSnede)) gblok(B.vast, "snede", g, r.a0, r.a1, -T, 0, yf + sh - 0.004, yf + sh);
      // Voordeur, trede en dorpel: onder de snede, dus vast; de trede op de vaste laag.
      for (const gt of gaten.filter((x) => x.soort === "deur")) deur(B.gevel, B.vast, g, gt);
    }

    // Binnenwanden langs de voor- en rechterrand van elke kamer, met de openingen
    // uit het plan. Gebouwd op volle hoogte (0..H) en daarna geschaald.
    const wand = (as: "x" | "z", vast: number, a0: number, a1: number) => {
      const gaten = laagOpeningen
        .filter((o) => o.as === as && Math.abs(o.vast - vast) < 1e-6 && o.tot > a0 && o.van < a1)
        .map((o) => ({ a0: o.van, a1: o.tot, b0: 0, b1: H }));
      for (const r of muurMinGaten(a0, a1, 0, H, gaten)) {
        if (as === "x") B.binnen.blok("pleister", r.a0, r.a1, r.b0, r.b1, vast - TI / 2, vast + TI / 2, { boven: "snede" });
        else B.binnen.blok("pleister", vast - TI / 2, vast + TI / 2, r.b0, r.b1, r.a0, r.a1, { boven: "snede" });
      }
      // Deurblad: open, haaks op de wand, scharnier aan het begin van het gat.
      laagOpeningen
        .filter((o) => o.soort === "deur" && o.as === as && Math.abs(o.vast - vast) < 1e-6 && o.tot > a0 && o.van < a1)
        .forEach((o) => {
          const blad = Math.min(0.85, o.tot - o.van);
          const z0 = o.kant > 0 ? vast : vast - blad, z1 = o.kant > 0 ? vast + blad : vast;
          // Het blad hangt aan het scharnier en valt open tegen de dichtste hoek.
          const s0 = o.scharnier === "tot" ? o.tot - 0.04 : o.van;
          if (as === "x") B.bladen.blok("deurblad", s0, s0 + 0.04, 0, 2.05, z0, z1);
          else B.bladen.blok("deurblad", z0, z1, 0, 2.05, s0, s0 + 0.04);
        });
    };
    for (const k of laagKamers) {
      const front = k.z + k.l, rechts = k.x + k.w;
      if (front < l - 1e-6) wand("x", front, k.x, rechts);
      if (rechts < w - 1e-6) wand("z", rechts, k.z, front);
    }

    // Een echte trap: losse treden met een overstekende neus, donkere stootborden,
    // een trapboom aan de open kant en (naar boven) een meelopende leuning. Hij
    // loopt door tot de volgende vloer: in een opengewerkte laag zie je hem zo
    // omhoog lopen in plaats van als een plank op de snijhoogte te eindigen.
    const treden = 13;
    // Een trap die naar +x klimt (richting 1) of terug (richting -1, de tweede
    // trap van een halfslag). `pos(i)` is de neus van trede i, langs x.
    const echteTrap = (t: Trap, yb: number, leuning: boolean) => {
      const aan = t.w / treden, op = FH / treden, r = t.richting;
      const z0 = t.z, z1 = t.z + t.l, bd = 0.05;
      // Losse treden met een overstekende neus en een dun stootbord, tussen twee
      // trapbomen. Geen massief blok eronder, zo ziet hij er vanuit elke hoek
      // uit als een trap en niet als een wig.
      for (let i = 0; i < treden; i++) {
        const top = yb + op * (i + 1);
        const [x0, x1] = r > 0 ? [t.x + aan * i, t.x + aan * (i + 1)] : [t.x + t.w - aan * (i + 1), t.x + t.w - aan * i];
        const neusX = r > 0 ? x0 : x1;
        B.vast.blok("trede", r > 0 ? x0 - 0.025 : x0, r > 0 ? x1 : x1 + 0.025, top - 0.035, top, z0 + bd, z1 - bd);
        B.vast.blok("trapzij", r > 0 ? neusX : neusX - 0.018, r > 0 ? neusX + 0.018 : neusX, top - op, top - 0.035, z0 + bd, z1 - bd, { boven: null });
      }
      // Trapbomen: schuine planken langs de neuzen, aan beide kanten.
      const neus = (x: number) => yb + ((r > 0 ? x - t.x : t.x + t.w - x) / t.w) * FH;
      const xa = t.x, xb = t.x + t.w;
      for (const [zb0, zb1] of [[z0, z0 + bd], [z1 - bd, z1]]) {
        B.vast.hexa("trapzij", [
          [xa, neus(xa) - 0.24, zb0], [xb, neus(xb) - 0.24, zb0], [xb, neus(xb) - 0.24, zb1], [xa, neus(xa) - 0.24, zb1],
          [xa, neus(xa) + 0.06, zb0], [xb, neus(xb) + 0.06, zb0], [xb, neus(xb) + 0.06, zb1], [xa, neus(xa) + 0.06, zb1],
        ]);
      }
      if (!leuning) return;
      // Leuning aan de open kant (de loopstrook), op 90 cm boven de neuzen, met een spijl op elke tweede trede.
      const lh = 0.9;
      const [rz0, rz1] = r > 0 ? [z1 - 0.045, z1 - 0.005] : [z0 + 0.005, z0 + 0.045];
      B.vast.hexa("leuning", [
        [xa, neus(xa) + lh, rz0], [xb, neus(xb) + lh, rz0], [xb, neus(xb) + lh, rz1], [xa, neus(xa) + lh, rz1],
        [xa, neus(xa) + lh + 0.05, rz0], [xb, neus(xb) + lh + 0.05, rz0], [xb, neus(xb) + lh + 0.05, rz1], [xa, neus(xa) + lh + 0.05, rz1],
      ]);
      for (let i = 0; i < treden; i += 2) {
        const x = r > 0 ? t.x + aan * (i + 0.5) : t.x + t.w - aan * (i + 0.5);
        B.vast.blok("leuning", x - 0.015, x + 0.015, yb + op * (i + 1), neus(x) + lh, rz0 + 0.005, rz1 - 0.005);
      }
    };
    for (const t of laagTrappen) {
      if (t.op) {
        echteTrap(t, yf, true);
      } else {
        // Trapgat: de trap van de laag eronder loopt zichtbaar naar beneden. Een
        // borstwering langs de loopstrook en aan het lage eind; het hoge eind is
        // waar je aankomt en blijft open.
        echteTrap(t, yf - FH, false);
        const spijlen = Math.max(3, Math.round(t.w / 0.5));
        const [rz0, rz1] = t.richting > 0 ? [t.z + t.l - 0.05, t.z + t.l] : [t.z, t.z + 0.05];
        B.vast.blok("leuning", t.x, t.x + t.w, yf + 0.86, yf + 0.92, rz0, rz1);
        for (let i = 0; i <= spijlen; i++) {
          const x = Math.min(t.x + (t.w * i) / spijlen, t.x + t.w - 0.04);
          B.vast.blok("leuning", x, x + 0.04, yf, yf + 0.86, rz0, rz1);
        }
        const ex = t.richting > 0 ? t.x : t.x + t.w - 0.05;
        B.vast.blok("leuning", ex, ex + 0.05, yf, yf + 0.92, t.z, t.z + t.l);
      }
    }
  };

  const heeftKamers = (v: number) => kamers.some((k) => k.verdieping === v);
  for (let v = 0; v < lagen; v++) {
    if (v < act) geslotenLaag(B.vast, v);
    else if (v === act) {
      if (heeftKamers(v)) actieveLaag(v);
      else geslotenLaag(B.vast, v);
    } else geslotenLaag(B.boven, v);
  }

  dakBouw(B.dak, { dak, w, l, buren, lagen, periode });
  return B;
}

/** Het dak bovenop `lagen` bouwlagen, met goten, afvoeren, schoorsteen en dakramen. */
function dakBouw(b: Bouwer, { dak, w, l, buren, lagen, periode }: { dak: Dak; w: number; l: number; buren: number; lagen: number; periode: Periode }) {
  const y = dakVoet(lagen, dak);
  const nok = nokHoogte(dak, l, periode);
  // Geen oversteek aan een gemene muur (links bij halfopen, links en rechts bij een
  // rijwoning): daar stopt het dak op de as van de muur, net als het dak van de buur in
  // de straatrender. Met oversteek stak de dakrand in het dak van het huis ernaast.
  const x0 = buren >= 1 ? -T : -T - OV, x1 = buren === 2 ? w + T : w + T + OV;
  const zinkGoot = (zz: number, yy: number) => b.cilinder("zink", [x0, yy, zz], [x1, yy, zz], 0.07, 14);
  const afvoer = (x: number, z: number, yGoot: number, zGoot: number) => {
    b.cilinder("zink", [x, 0.05, z], [x, yGoot - 0.5, z], 0.045, 10);
    b.cilinder("zink", [x, yGoot - 0.5, z], [x, yGoot - 0.1, zGoot], 0.045, 10);
    for (const yy of [1.2, Math.max(1.3, (yGoot - 0.6) / 2), yGoot - 0.8]) b.blok("zink", x - 0.05, x + 0.05, yy, yy + 0.04, z - 0.07, z);
  };

  if (dak === "plat") {
    // Plat dak: dakrand in zink, grind tussen de opstanden.
    b.blok("zink", -T - 0.08, w + T + 0.08, y, y + 0.42, -T - 0.08, l + T + 0.08, { boven: null });
    b.blok("zink", -T - 0.08, w + T + 0.08, y + 0.3, y + 0.46, -T - 0.08, -T + 0.2, {});
    b.blok("zink", -T - 0.08, w + T + 0.08, y + 0.3, y + 0.46, l + T - 0.2, l + T + 0.08, {});
    b.blok("zink", -T - 0.08, -T + 0.2, y + 0.3, y + 0.46, -T + 0.2, l + T - 0.2, {});
    b.blok("zink", w + T - 0.2, w + T + 0.08, y + 0.3, y + 0.46, -T + 0.2, l + T - 0.2, {});
    b.quad("grind", [-T + 0.2, y + 0.36, -T + 0.2], [w + T - 0.2, y + 0.36, -T + 0.2], [w + T - 0.2, y + 0.36, l + T - 0.2], [-T + 0.2, y + 0.36, l + T - 0.2], [0, 100, 0]);
    afvoer(w + T + 0.06, l + T - 0.3, y + 0.3, l + T - 0.3);
    return;
  }

  if (dak === "lessenaar") {
    // Lessenaarsdak: hoog aan de tuinkant, laag aan de straat, in antraciet zink.
    const hb = nok, hf = 0.45;
    const zB = -T - OV, zF = l + T + OV;
    const yB = y + hb + 0.05, yF = y + hf - 0.05;
    const hoogte = (z: number) => yB + ((yF - yB) * (z - zB)) / (zF - zB);
    // Zijgevels als trapezium en de muren voor en achter tot onder het dak.
    for (const [a, c] of [[w, w + T], [-T, 0]]) {
      b.hexa("baksteen", [
        [a, y, -T], [c, y, -T], [c, y, l + T], [a, y, l + T],
        [a, hoogte(-T) - 0.16, -T], [c, hoogte(-T) - 0.16, -T], [c, hoogte(l + T) - 0.16, l + T], [a, hoogte(l + T) - 0.16, l + T],
      ], { onder: null, boven: null });
    }
    b.blok("baksteen", -T, w + T, y, hoogte(l + T) - 0.16, l, l + T, { boven: null });
    b.blok("baksteen", -T, w + T, y, hoogte(-T) - 0.16, -T, 0, { boven: null });
    const dik = 0.16;
    b.hexa("zinkdak", [
      [x0, yB - dik, zB], [x1, yB - dik, zB], [x1, yF - dik, zF], [x0, yF - dik, zF],
      [x0, yB, zB], [x1, yB, zB], [x1, yF, zF], [x0, yF, zF],
    ], { onder: "boei" });
    // Staande naden van het zinken dak.
    for (let x = x0 + 0.5; x < x1 - 0.2; x += 0.5) b.hexa("zink", [
      [x - 0.012, yB, zB], [x + 0.012, yB, zB], [x + 0.012, yF, zF], [x - 0.012, yF, zF],
      [x - 0.012, yB + 0.025, zB], [x + 0.012, yB + 0.025, zB], [x + 0.012, yF + 0.025, zF], [x - 0.012, yF + 0.025, zF],
    ], { onder: null });
    zinkGoot(zF + 0.07, yF - 0.12);
    afvoer(w + T - 0.12, l + T + 0.06, yF, zF + 0.07);
    if (buren < 1) afvoer(-T + 0.12, l + T + 0.06, yF, zF + 0.07);
    return;
  }

  // Zadeldak, nok evenwijdig met de straat.
  const mz = l / 2;
  const yE = y - 0.05;               // dakvlak aan de goot
  const yR = y + nok;                // dakvlak aan de nok
  const dik = 0.16;
  for (const kant of [1, -1]) {
    const zE = kant > 0 ? l + T + OV : -T - OV;
    // UV langs de helling: u = x, v = afstand vanaf de goot, zodat de rijen pannen evenwijdig met de goot lopen.
    const uvDak: UvFn = (pt) => [pt[0], Math.hypot(pt[2] - zE, pt[1] - yE)];
    b.hexa("pannen", [
      [x0, yE - dik, zE], [x1, yE - dik, zE], [x1, yR - dik, mz], [x0, yR - dik, mz],
      [x0, yE, zE], [x1, yE, zE], [x1, yR, mz], [x0, yR, mz],
    ], { onder: "boei", uvBoven: uvDak });
    // Boeiboord aan de goot en windveren langs de gevels.
    b.blok("boei", x0, x1, yE - 0.22, yE + 0.01, Math.min(zE, zE - kant * 0.03), Math.max(zE, zE - kant * 0.03));
    // Windveren alleen aan een vrije gevel.
    for (const xw of [...(buren >= 1 ? [] : [x0 - 0.03]), ...(buren === 2 ? [] : [x1])]) {
      b.hexa("boei", [
        [xw, yE - 0.2, zE], [xw + 0.03, yE - 0.2, zE], [xw + 0.03, yR - 0.2, mz], [xw, yR - 0.2, mz],
        [xw, yE + 0.03, zE], [xw + 0.03, yE + 0.03, zE], [xw + 0.03, yR + 0.03, mz], [xw, yR + 0.03, mz],
      ], { onder: null });
    }
    zinkGoot(zE + kant * 0.08, yE - 0.12);
  }
  // Puntgevels: van de muurkop tot onder de pannen.
  // Onderkant van de pannen boven een punt z: lineair van nok naar goot.
  const onderDak = (z: number) => yR - ((yR - yE) * Math.abs(z - mz)) / (l / 2 + T + OV) - dik - 0.01;
  for (const [a, c] of [[w, w + T], [-T, 0]]) {
    const zv = l + T, za = -T;
    const top = onderDak(zv);
    if (top > y) {
      b.blok("baksteen", a, c, y, top, za, zv, { boven: null });
    }
    const basis = Math.max(y, top);
    b.tri("baksteen", [c, basis, za], [c, basis, zv], [c, onderDak(mz), mz], [c + 10, 0, mz]);
    b.tri("baksteen", [a, basis, za], [a, basis, zv], [a, onderDak(mz), mz], [a - 10, 0, mz]);
    b.quad("baksteen", [a, basis, zv], [c, basis, zv], [c, onderDak(mz), mz], [a, onderDak(mz), mz], [a, basis + 10, zv + 10]);
    b.quad("baksteen", [a, basis, za], [c, basis, za], [c, onderDak(mz), mz], [a, onderDak(mz), mz], [a, basis + 10, za - 10]);
  }
  // Nokpannen.
  b.cilinder("nok", [x0, yR + 0.02, mz], [x1, yR + 0.02, mz], 0.11, 14);
  // Schoorsteen op het achterste dakvlak, de nok verbergt zijn voet.
  const sx = w * 0.68;
  b.blok("baksteen", sx, sx + 0.6, y + nok * 0.5, y + nok + 0.75, mz - 1.3, mz - 0.7, { boven: null });
  b.blok("arduin", sx - 0.06, sx + 0.66, y + nok + 0.75, y + nok + 0.85, mz - 1.36, mz - 0.64);
  b.blok("zinkdak", sx + 0.18, sx + 0.42, y + nok + 0.85, y + nok + 1.0, mz - 1.12, mz - 0.88);
  // Twee dakramen in het voorste dakvlak.
  const helling = Math.atan2(yR - yE, l + T + OV - mz);
  const opDak = (x: number, s: number, h: number): V3 => {
    const zE = l + T + OV;
    return [x, yE + s * Math.sin(helling) + h * Math.cos(helling), zE - s * Math.cos(helling) + h * Math.sin(helling)];
  };
  const lengte = Math.hypot(yR - yE, l + T + OV - mz);
  if (lengte > 3.2) {
    for (const xc of [w * 0.25, w * 0.75]) {
      const s0 = lengte * 0.38, s1 = s0 + 1.1;
      const kader: V3[] = [opDak(xc - 0.4, s0, 0), opDak(xc + 0.4, s0, 0), opDak(xc + 0.4, s1, 0), opDak(xc - 0.4, s1, 0),
        opDak(xc - 0.4, s0, 0.08), opDak(xc + 0.4, s0, 0.08), opDak(xc + 0.4, s1, 0.08), opDak(xc - 0.4, s1, 0.08)];
      b.hexa("velux", kader, { onder: null });
      const glas: V3[] = [opDak(xc - 0.33, s0 + 0.07, 0.08), opDak(xc + 0.33, s0 + 0.07, 0.08), opDak(xc + 0.33, s1 - 0.07, 0.08), opDak(xc - 0.33, s1 - 0.07, 0.08),
        opDak(xc - 0.33, s0 + 0.07, 0.09), opDak(xc + 0.33, s0 + 0.07, 0.09), opDak(xc + 0.33, s1 - 0.07, 0.09), opDak(xc - 0.33, s1 - 0.07, 0.09)];
      b.hexa("glas", glas, { onder: null });
    }
  }
  // Afvoerbuizen aan de voorhoeken (waar geen buur staat).
  afvoer(w + T - 0.12, l + T + 0.06, yE, l + T + OV + 0.08);
  if (buren < 1) afvoer(-T + 0.12, l + T + 0.06, yE, l + T + OV + 0.08);
}

/* ─────────────────────────── React ─────────────────────────── */

/** Werpen geen schaduw: glas, en de trap (zijn treden en spijlen tekenden een rooster op de vloer). */
const ZONDER_SCHADUW = new Set(["glas", "trede", "trapzij", "leuning"]);
/** The stairs' own materials: they fade together when the stairs make way (IsoHouseProps.wijk, group "trap"). */
const TRAP_MATERIAAL = ["trede", "trapzij", "leuning"] as const;
/** Seconds for the stairs to fade out or back in. */
const TRAP_VERVAAG = 0.6;

function Meshes({ geos, mats, schaduw = true }: { geos: Map<string, BufferGeometry>; mats: MatSet; schaduw?: boolean }) {
  return (
    <>
      {[...geos].map(([k, g]) => {
        const m = mats.get(k);
        if (!m) return null;
        return <mesh key={k} geometry={g} material={m} castShadow={schaduw && !ZONDER_SCHADUW.has(k)} receiveShadow />;
      })}
    </>
  );
}

const URLS = TEGEL_NAMEN.map((n) => TEGELS[n].url);

/** Projectierichtingen van de isometrische camera (kijker aan de +x/+y/+z-kant). */
/** Where a room label may go (fractions of the room), most preferred first. */
const LABEL_PLEKKEN = [[0.5, 0.5], [0.5, 0.26], [0.28, 0.3], [0.72, 0.3], [0.5, 0.76], [0.28, 0.72], [0.72, 0.72]] as const;

/**
 * The camera's axes for an azimuth `az` (radians, round the vertical): `kijk` points from
 * the house to the camera, `rechts` and `op` span the screen. At 45° (the front right
 * corner) they are exactly the drying simulator's fixed axes, which the street render
 * was made for: kijk (1, 1, 1), rechts (1, 0, -1), op (-1, 2, -1).
 */
interface Assen { rechts: Vector3; op: Vector3; kijk: Vector3 }
function zetAssen(uit: Assen, az: number): Assen {
  const s = Math.sin(az), c = Math.cos(az);
  uit.kijk.set(Math.SQRT2 * s, 1, Math.SQRT2 * c).normalize();
  uit.rechts.set(c, 0, -s).normalize();
  uit.op.crossVectors(uit.kijk, uit.rechts).normalize();
  return uit;
}
const nieuweAssen = (az: number): Assen => zetAssen({ rechts: new Vector3(), op: new Vector3(), kijk: new Vector3() }, az);

/** The azimuth of each corner: front right 45°, front left -45°, back right 135°, back left -135°. */
function hoekAz(h: Hoek): number {
  const voor = h.kant === "voor", rechts = h.zij === "rechts";
  return voor ? (rechts ? 1 : -1) * (Math.PI / 4) : (rechts ? 1 : -1) * ((3 * Math.PI) / 4);
}
/** The shortest way round from `van` to `naar`, so a turn never goes the long way. */
function naarAz(van: number, naar: number): number {
  let d = naar - van;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return van + d;
}

const VAST = nieuweAssen(Math.PI / 4);
const { rechts: RECHTS, op: OP } = VAST;

/* ─────────────────────────── natte muren en vloeren (nat.ts) ─────────────────────────── */

function natPatchSet(set: MatSet, u: NatUniforms) {
  natPatch(set.get("pleister")!, u, "muur");
  natPatch(set.get("vloer")!, u, "vloer");
}

/** Hoe lang (ms) de schuif van de vloeroppervlakte stil moet staan voor de straat volgt. */
const SCHUIF_RUST = 350;

interface Kader { cx: number; cy: number; ex: number; ey: number }
/** Eén straatbeeld in beeld; `weg` is wanneer het begon weg te vloeien (-1: blijft). */
interface StraatLaag { sleutel: string; woning: StraatWoning; w: number; l: number; lagen: number; periode: Periode; zicht: { current: number }; weg: number; geladen: boolean }
function kader(w: number, l: number, y0: number, y1: number, pad: number, voor = 0, links = 0, assen: Assen = VAST): Kader {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  const v = new Vector3();
  for (const x of [-T - links, w + T]) for (const y of [y0, y1]) for (const z of [-T, l + T + voor]) {
    v.set(x, y, z);
    const px = v.dot(assen.rechts), py = v.dot(assen.op);
    minX = Math.min(minX, px); maxX = Math.max(maxX, px); minY = Math.min(minY, py); maxY = Math.max(maxY, py);
  }
  return { cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, ex: (maxX - minX) / 2 + pad, ey: (maxY - minY) / 2 + pad };
}

/**
 * Springs the focus towards the spot (or back out to the whole storey). The centre springs
 * in world space, so it stays on its spot while the camera turns. Returns whether it moves.
 */
function volgFocus(f: Focus, bp: Brandpunt | null, k: Kader, assen: Assen, dt: number): boolean {
  // At most one 30 fps frame: a long frame (a rebuilt house) slows the move for a moment, it never jumps.
  const d = Math.min(dt, 1 / 30);
  if (!bp || bp.pts.length === 0) {
    f.t = veer(f.t, 0, f.v, 0, FOCUS_TIJD, d);
    if (f.t < 0.001 && Math.abs(f.v[0]) < 0.01) { f.t = 0; f.v.fill(0); }
    return f.t > 0;
  }
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const mid = new Vector3();
  for (const p of bp.pts) {
    const px = p.dot(assen.rechts), py = p.dot(assen.op);
    x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
    mid.add(p);
  }
  mid.divideScalar(bp.pts.length);
  let ex = k.ex * bp.schaal, ey = k.ey * bp.schaal;
  if (bp.passend) {
    ex = Math.min(k.ex, Math.max(ex, ((x1 - x0) / 2) * 1.12 + 0.5));
    ey = Math.min(k.ey, Math.max(ey, ((y1 - y0) / 2) * 1.12 + 0.5));
  }
  // From the whole storey, start the spring on the spot itself: only the zoom moves, not a pan from elsewhere.
  if (f.t === 0) { f.c.copy(mid); f.ex = ex; f.ey = ey; }
  f.c.set(veer(f.c.x, mid.x, f.v, 1, FOCUS_TIJD, d), veer(f.c.y, mid.y, f.v, 2, FOCUS_TIJD, d), veer(f.c.z, mid.z, f.v, 3, FOCUS_TIJD, d));
  f.ex = veer(f.ex, ex, f.v, 4, FOCUS_TIJD, d);
  f.ey = veer(f.ey, ey, f.v, 5, FOCUS_TIJD, d);
  f.t = veer(f.t, 1, f.v, 0, FOCUS_TIJD, d);
  if (f.t > 0.999 && Math.abs(f.v[0]) < 0.01) { f.t = 1; f.v[0] = 0; }
  const rust = f.c.distanceTo(mid) < 0.003 && Math.abs(f.ex - ex) < 0.003 && Math.abs(f.ey - ey) < 0.003 && f.t === 1;
  if (rust) { f.c.copy(mid); f.ex = ex; f.ey = ey; f.v.fill(0); }
  return !rust;
}

/** The storey's frame, moved in on the focus as far as it has sprung, kept inside the storey. */
function mengFocus(k: Kader, f: Focus, assen: Assen): Kader {
  if (f.t === 0) return k;
  const ex = Math.min(k.ex, f.ex), ey = Math.min(k.ey, f.ey);
  const klem = (x: number, m: number, e: number, h: number) => Math.min(m + e - h, Math.max(m - e + h, x));
  const cx = klem(f.c.dot(assen.rechts), k.cx, k.ex, ex), cy = klem(f.c.dot(assen.op), k.cy, k.ey, ey);
  const t = Math.min(1, Math.max(0, f.t));
  return { cx: k.cx + (cx - k.cx) * t, cy: k.cy + (cy - k.cy) * t, ex: k.ex + (ex - k.ex) * t, ey: k.ey + (ey - k.ey) * t };
}

/**
 * What a layer drawn on top of the house (the damp, the works) needs to know: the size,
 * the active storey and its floor height, the corner the walls are built for, how far the
 * house is opened up (0..1, read per frame) and the camera's axes (per frame, mid-turn too).
 */
export interface HuisInfo {
  woning: Woning; w: number; l: number; lagen: number; act: number; yf: number; hoek: Hoek;
  /** Height of the outside walls on the active storey: a knee wall on an attic (maten.muurHoogte). */
  muurH: number;
  open: { readonly current: number };
  /** Where the camera moves in on, set by a layer (the damp, the works); null = the whole storey. */
  brandpunt: { current: Brandpunt | null };
  /**
   * Where the lid splits, set by a layer (world x); null = the whole lid lifts. With a split only
   * the part on the camera's side of it (towards the near side facade) opens: there the roof
   * lifts and fades and the facades are cut, while beyond it the roof and the facades stay
   * standing, whole. The storeys above the active one go with the opening part only.
   */
  splijt: { current: number | null };
  assen: Assen;
  kamers: Kamer[]; openingen: Opening[]; ramen: Raam[]; trappen: Trap[];
  /** The furniture on the active storey (empty until the interior has loaded). */
  meubels: Meubel[];
  /** Custom size clamped to the house. Otherwise the room plan determines the cellar footprint. */
  kelderMaat?: KelderMaat;
}
export const HuisContext = createContext<HuisInfo | null>(null);

/**
 * A spot the camera moves in on, inside the opened storey's frame. `schaal` is the part of
 * that frame that stays in view (0,5 = twice as close). With `passend` the box of `pts` is
 * fitted with air around it instead, never closer than `schaal` and never further than the
 * whole storey. The camera stays inside the storey's frame: no empty paper beside the house.
 */
export interface Brandpunt { pts: Vector3[]; schaal: number; passend?: boolean }

/** The camera's spring towards a spot: its world centre and half sizes, and how far in (0..1). */
interface Focus { t: number; c: Vector3; ex: number; ey: number; /** Speeds of t, c.x, c.y, c.z, ex, ey. */ v: number[] }
/** The spring's time (s): about 1,3 s from storey to spot. */
const FOCUS_TIJD = 0.42;
export function useHuis(): HuisInfo {
  const h = useContext(HuisContext);
  if (!h) throw new Error("useHuis: only inside the 3D house");
  return h;
}

interface SceneProps extends IsoHouseProps {
  anim: MutableRefObject<Anim>; labels: MutableRefObject<(HTMLDivElement | null)[]>; reduced: boolean; onKlaar?: () => void;
  /** Het gekozen type en zijn breedte: de straat volgt die meteen, de woning pas na onStraat (zie useTypeNaStraat). */
  straatWoning?: Woning; straatBreedte?: number; /** basisBreedte of the chosen type. */ straatBasis?: number; onStraat?: (woning: string, periode: Periode) => void;
  /** The chosen period: like the type, the street follows it at once and the house after onStraat. */
  straatPeriodeKeuze?: Periode;
}

const LEEG: never[] = [];
/** The same array as last time while its items are the same: a filter makes a new one every render. */
function useZelfde<A>(nu: A[]): A[] {
  const vorig = useRef(nu);
  if (nu !== vorig.current && (nu.length !== vorig.current.length || nu.some((x, i) => x !== vorig.current[i]))) vorig.current = nu;
  return vorig.current;
}

function Scene(props: SceneProps) {
  const { woning, verdiepingen, dak, kamers: alleKamers, openingen: alleOpeningen = LEEG, trappen = LEEG, ramen: alleRamen = LEEG, open, actief, plaatsingen = [], werkend = false, filmPlan = GEEN_PLAN, filmRonde = 0, anim, labels, reduced, children } = props;
  // The corner the camera turns to, and the one the walls are built for: the house is
  // rebuilt for the new corner halfway through the turn, never before it, or a full wall
  // would flash up in front of the camera (damp simulator, camera rule 3).
  const doelHoek = props.hoek ?? VOOR_RECHTS;
  const doelSleutel = `${doelHoek.kant}-${doelHoek.zij}`;
  const [hoek, setHoek] = useState<Hoek>(doelHoek);
  const draai = useRef({ az: hoekAz(doelHoek), van: hoekAz(doelHoek), naar: hoekAz(doelHoek), t: 1, duur: DRAAI_DUUR, doel: doelHoek, gewisseld: true,
    /** Speed now and at the start of this turn (rad/s); the finger's own turn on top, with its speed; the total. */
    v: 0, v0: 0, sleep: 0, sv: [0], tot: hoekAz(doelHoek) });
  const assen = useMemo(() => nieuweAssen(hoekAz(doelHoek)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const straatHoek = useRef(1);
  /** How far the camera has turned off the corner of the street picture (radians), and which corner's picture is in. */
  const straatDraai = useRef(0);
  // The first picture is for the first corner; after a turn to a corner with a render of its
  // own, its picture loads first (straat.tsx sets this).
  const straatHoekStaat = useRef(hoekSleutel(doelHoek));
  const materiaal = props.materiaal ?? STANDAARD_MATERIAAL;
  const { l, buren } = WONING[woning];
  const w = props.breedte ?? WONING[woning].w;
  // The cellar apart from the house: another cellar size (the area slider) must not rebuild the house.
  const inHuis = (x: { verdieping: number }) => x.verdieping !== KELDER;
  const inKelder = (x: { verdieping: number }) => x.verdieping === KELDER;
  const huisKamers = useZelfde(alleKamers.filter(inHuis)), kelderKamers = useZelfde(alleKamers.filter(inKelder));
  const openingen = useZelfde(alleOpeningen.filter(inHuis)), kelderOpeningen = useZelfde(alleOpeningen.filter(inKelder));
  const ramen = useZelfde(alleRamen.filter(inHuis));
  const kamers = useMemo(() => [...huisKamers, ...kelderKamers], [huisKamers, kelderKamers]);
  // A custom cellar fills the unused footprint with soil. A room plan only cuts out its own pit.
  const { w: width, l: length, h: height = H, kamers: rooms, raam: hasWindow } = props.kelderMaat ?? {};
  const customCellar = useMemo(() => {
    if (!props.kelder || width === undefined || length === undefined) return undefined;
    return kelderMaatIn(w, l, { w: width, l: length, h: height, kamers: rooms, raam: hasWindow });
  }, [props.kelder, w, l, width, length, height, rooms, hasWindow]);
  const kelder = useMemo(() => customCellar ? { w, l } : kelderMaat(kelderKamers, w, l), [customCellar, kelderKamers, w, l]);
  const lagen = Math.max(1, verdiepingen);
  const act = Math.max(props.kelder ? KELDER : 0, Math.min(actief, lagen - 1));
  const luik = useMemo(() => (props.kelder && props.kelderLuik && !customCellar ? kelderLuik(huisKamers) : null), [props.kelder, props.kelderLuik, customCellar, huisKamers]);
  const yfAct = act * FH + SLAB;
  const daktop = dakVoet(lagen, dak);
  const periode = periodeVan(props.periode);
  const nok = nokHoogte(dak, l, periode);
  // On an attic the furniture must fit under the sloping roof.
  const dakHoogteAct = useMemo(() => (isZolder(act, lagen, dak) ? zolderHoogte(dak, l, periode) : undefined), [act, lagen, dak, l, periode]);
  const { gl, scene, camera, size } = useThree();

  const tex = useLoader(TextureLoader, URLS);
  const texturen = useMemo(() => Object.fromEntries(TEGEL_NAMEN.map((n, i) => [n, tex[i]])) as Record<TegelNaam, Texture>, [tex]);
  useEffect(() => meld("texturen", "binnen"), [tex]);

  // Filmklok: begint opnieuw bij elke verdieping (en elk nieuw pakket); zie onder.
  const film = useRef<Film>({ ...filmPlan, start: -1, vast: reduced });

  // Snijvlakken van de actieve laag: onderhelft houden, bovenhelft houden.
  const snij = useMemo(() => ({ onder: new Plane(new Vector3(0, -1, 0), 0), boven: new Plane(new Vector3(0, 1, 0), 0) }), []);
  useLayoutEffect(() => {
    snij.onder.constant = yfAct + HC;
    snij.boven.constant = -(yfAct + HC);
  }, [snij, yfAct]);

  // The split (HuisInfo.splijt): `weg` keeps the opening part, `blijf` the part that stays standing.
  // Without a split `weg` lies far away and keeps everything.
  const splijtVlak = useMemo(() => ({ weg: new Plane(new Vector3(1, 0, 0), 1e5), blijf: new Plane(new Vector3(-1, 0, 0), 0) }), []);

  // Vier materiaalsets: vast, vervagend, onder de snede, boven de snede.
  const nat = useMemo(maakNat, []);
  const sets = useMemo(() => {
    const vast = maakMaterialen(texturen, STANDAARD_MATERIAAL);
    const uit = {
      vast,
      vaag: afgeleid(vast, (m) => { m.clippingPlanes = [splijtVlak.weg]; m.clipShadows = true; m.transparent = true; }),
      onder: afgeleid(vast, (m) => { m.clippingPlanes = [snij.onder]; m.clipShadows = true; }),
      boven: afgeleid(vast, (m) => { m.clippingPlanes = [snij.boven, splijtVlak.weg]; m.clipShadows = true; m.transparent = true; }),
      // Beyond a split: the roof, and the facades above the cut, standing as they are.
      dakBlijf: afgeleid(vast, (m) => { m.clippingPlanes = [splijtVlak.blijf]; m.clipShadows = true; }),
      gevelBlijf: afgeleid(vast, (m) => { m.clippingPlanes = [snij.boven, splijtVlak.blijf]; m.clipShadows = true; }),
      // The live street: faded in only while the street picture is away (a turn, or not loaded yet).
      omgeving: afgeleid(vast, (m) => { m.transparent = true; m.opacity = 0; }),
    };
    for (const set of Object.values(uit)) natPatchSet(set, nat);
    return uit;
  }, [texturen, snij, splijtVlak, nat]);
  useEffect(() => () => {
    for (const s of Object.values(sets)) for (const m of s.values()) m.dispose();
  }, [sets]);

  // The build phase dresses the house: which tile on the inner walls and floors,
  // whether the windows have glass yet, and the colour on top.
  const muurTegel = materiaal.muurTegel ?? "pleister";
  const vloerTegel = materiaal.vloerTegel ?? (materiaal.parket ? "parket" : "chape");
  const glasIn = materiaal.glas ?? true;
  const inrichtingIn = materiaal.inrichting ?? true;
  // Afgewerkt of bewoond: meubels uit de kit en de afwerking per kamer (interieur/).
  // In de werffases blijft het huis leeg; daar toont de simulator een werf.
  // Only once the house has been opened: closed, the roof hides the furniture, and its model
  // (~650 kB) held up the first picture on a slow connection. On a fast one it is fetched in
  // the first idle moment after the house is drawn, so opening it never waits.
  const [ooitOpen, setOoitOpen] = useState(open);
  useEffect(() => { if (open) setOoitOpen(true); }, [open]);
  const meubelsIn = materiaal.meubels && inrichtingIn && ooitOpen;
  const [getekend, setGetekend] = useState(false);
  useEffect(() => {
    if (!getekend || !materiaal.meubels || ooitOpen || budget3D() !== "meteen") return undefined;
    return naRust(laadInterieurVooraf);
  }, [getekend, materiaal.meubels, ooitOpen]);
  useEffect(() => {
    const kopie = (naam: TegelNaam) => {
      const t = texturen[naam].clone();
      const [pw, ph] = TEGELS[naam].periode;
      t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(1 / pw, 1 / ph); t.colorSpace = SRGBColorSpace; t.anisotropy = ANISO; t.needsUpdate = true;
      return t;
    };
    const muurTex = kopie(muurTegel), vloerTex = kopie(vloerTegel);
    const baksteen = muurTegel === "baksteen";
    for (const s of Object.values(sets)) {
      const m = s.get("pleister")!;
      m.color.set(materiaal.muur);
      m.map = muurTex;
      m.bumpMap = baksteen ? muurTex : null;
      m.bumpScale = 1.2;
      m.roughness = baksteen ? 0.92 : muurTegel === "verf" ? 0.7 : 0.95;
      m.needsUpdate = true;
      const v = s.get("vloer")!;
      v.color.set(materiaal.vloer);
      v.map = vloerTex;
      v.bumpMap = vloerTegel === "tegelvloer" ? vloerTex : null;
      v.roughness = vloerTegel === "tegelvloer" ? 0.35 : vloerTegel === "parket" ? 0.55 : 0.9;
      v.needsUpdate = true;
      // Ruwbouw: no frames, no glass, the openings are holes.
      s.get("glas")!.visible = glasIn;
      s.get("kader")!.visible = glasIn;
      // Inner doors are hung with the finishing, together with kitchen and bathroom;
      // in a lived-in house the kit brings real doors with frame and handle.
      s.get("deurblad")!.visible = inrichtingIn && !meubelsIn;
    }
    return () => { muurTex.dispose(); vloerTex.dispose(); };
  }, [sets, texturen, materiaal.muur, materiaal.vloer, muurTegel, vloerTegel, glasIn, inrichtingIn, meubelsIn]);

  // The building period dresses the outside (periode.ts): brick or white render, the
  // tiles, the joinery and the front door. In place, as above: new materials made a
  // phone compile every shader again, a visible hitch on each click.
  // Another period blends the colours over STRAAT_WISSEL, together with its street; they jumped
  // in one frame before (Brent 04-12-2026). Brick and render swap their texture at once.
  const kleur = useRef<{ periode: Periode | null; van: Record<KleurDeel, Color> | null; naar: Record<KleurDeel, Color> | null; start: number }>({ periode: null, van: null, naar: null, start: 0 });
  useEffect(() => {
    const st = PERIODE_STIJL[periode];
    const naar: Record<KleurDeel, Color> = {
      baksteen: new Color(st.gevel), pannen: new Color(st.pannen).multiplyScalar(st.pannenLicht ?? 1), nok: new Color(st.nok), kader: new Color(st.kader), deur: new Color(st.deur),
    };
    const K = kleur.current, eerste = Object.values(sets)[0];
    const overvloei = !reduced && K.periode !== null && K.periode !== periode && !!eerste;
    K.van = overvloei ? Object.fromEntries(KLEUR_DELEN.map((d) => [d, eerste.get(d)!.color.clone()])) as Record<KleurDeel, Color> : null;
    K.naar = naar;
    K.periode = periode;
    K.start = -1;
    let crepi: Texture | null = null;
    if (st.crepi) {
      crepi = texturen.pleister.clone();
      // The brick UVs are in metres: one plaster tile per 1.5 m.
      crepi.wrapS = crepi.wrapT = RepeatWrapping; crepi.repeat.set(1 / 1.5, 1 / 1.5); crepi.colorSpace = SRGBColorSpace; crepi.anisotropy = ANISO; crepi.needsUpdate = true;
    }
    for (const s of Object.values(sets)) {
      const b = s.get("baksteen")!;
      if (!b.userData.steen) b.userData.steen = b.map;
      b.map = crepi ?? b.userData.steen;
      b.bumpMap = b.map;
      b.bumpScale = crepi ? 0.25 : 1.2;
      b.roughness = crepi ? 0.97 : 0.92;
      b.needsUpdate = true;
      if (!K.van) for (const d of KLEUR_DELEN) s.get(d)!.color.copy(naar[d]);
    }
    // A new frame follows by itself: the scene asks for one after every render (see `invalidate` below).
    return () => { crepi?.dispose(); };
  }, [sets, texturen, periode, reduced]);
  /** One step of the colour blend; true while it runs. */
  const kleurStap = () => {
    const K = kleur.current;
    if (!K.van || !K.naar) return false;
    if (K.start < 0) K.start = performance.now();
    const k = Math.min(1, (performance.now() - K.start) / STRAAT_WISSEL), e = k * k * (3 - 2 * k);
    for (const s of Object.values(sets)) for (const d of KLEUR_DELEN) s.get(d)!.color.copy(K.van[d]).lerp(K.naar[d], e);
    if (k >= 1) K.van = null;
    return true;
  };

  // Omgevingslicht voor glas en zink: een neutrale studio, één keer berekend.
  useEffect(() => {
    const pm = new PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.45;
    return () => { env.dispose(); pm.dispose(); scene.environment = null; };
  }, [gl, scene]);

  const geo = useMemo(() => {
    const B = bouw({ woning, w, lagen, act, dak, kamers: huisKamers, openingen, trappen, ramen, hoek, periode, luik });
    return {
      vast: B.vast.bouw(), boven: B.boven.bouw(), dak: B.dak.bouw(), gevel: B.gevel.bouw(), binnen: B.binnen.bouw(), bladen: B.bladen.bouw(),
    };
  }, [woning, w, lagen, act, dak, huisKamers, openingen, trappen, ramen, hoek, periode, luik]);
  useEffect(() => () => {
    for (const m of Object.values(geo)) for (const g of m.values()) g.dispose();
  }, [geo]);

  const omgeving = useMemo(() => (woning === "appartement" ? null : bouwOmgeving(woning, w, periode, dakBouw)), [woning, w, periode]);
  useEffect(() => () => {
    if (!omgeving) return;
    for (const g of omgeving.grond.values()) g.dispose();
    for (const g of omgeving.buur?.values() ?? []) g.dispose();
  }, [omgeving]);
  const omgevingRef = useRef<Group>(null);
  // The opened cellar's pit in the street's ground (straat.tsx: gaten).
  const gaten = useMemo(() => (props.kelder && act === KELDER ? kelderGaten(trappen, kelder.w, kelder.l, hoek, customCellar) : null), [props.kelder, act, trappen, kelder, hoek, customCellar]);
  // Only a house that turns (the damp simulator passes `hoek`) ever shows the live street: its
  // grass loads in the background, never in the drying simulator, which looks from one corner.
  const draaitOoit = props.hoek !== undefined;
  const tekenOmgeving = useThree((st) => st.invalidate);
  useEffect(() => {
    if (!draaitOoit || !omgeving) return undefined;
    let weg = false;
    let tex: Texture | null = null;
    new TextureLoader().load(GRAS_TEXTUUR, (t) => {
      if (weg) { t.dispose(); return; }
      tex = t;
      t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(1 / 1.2, 1 / 1.2); t.colorSpace = SRGBColorSpace; t.anisotropy = ANISO; t.needsUpdate = true;
      const m = sets.omgeving.get("gras")!;
      m.map = t; m.color.set("#c9d4b4"); m.needsUpdate = true;
      tekenOmgeving();
    });
    return () => { weg = true; tex?.dispose(); };
  }, [draaitOoit, omgeving, sets, tekenOmgeving]);
  /** How much of the street picture stands (0 while turning or loading): the live street fills the rest. */
  const straatVol = useRef(0);
  /** How much real ground there is, the picture's or the live street's: the cellar's plain grass fills the rest. */
  const grondVol = useRef(0);
  const zonAz = useRef(NaN);
  const liveKlaar = useRef(false);
  const zetLiveKlaar = useCallback((k: boolean) => { liveKlaar.current = k; }, []);
  const liveTik = useRef<(() => void) | null>(null);
  const liveZicht = useRef(0);
  /** The picture's two layers while the live street takes over: the back one stays under it until it stands, or the page would shine through both. */
  const beeldVoor = useRef(1), beeldAchter = useRef(1);

  // Vaste inrichting van de actieve laag (keuken, badkamer, toilet, wasplaats).
  const inrichting = useMemo(() => {
    const B = new Bouwer();
    const laag = kamers.filter((k) => k.verdieping === act);
    // The kit furnishes these rooms itself (the kitchen block among them).
    if (laag.length) richIn(B, laag, openingen, act * FH + SLAB, { w, l }, meubelsIn ? INGERICHTE_KAMERS : new Set());
    return B.bouw();
  }, [kamers, openingen, act, w, l, meubelsIn]);
  useEffect(() => () => { for (const g of inrichting.values()) g.dispose(); }, [inrichting]);

  // Buren en het gebouw onder een appartement: alleen een gestreepte contour.
  const spook = useMemo(() => {
    const blokken: [number, number, number, number, number, number][] = [];
    const y1 = Math.max(2, lagen) * FH + 0.4;
    // Bij een straat-render staan de echte buren erin; de contour zou er dwars door lopen.
    if (woning === "appartement") {
      if (buren >= 1) blokken.push([-6, -T, 0, y1, 0, l]);
      if (buren === 2) blokken.push([w + T, w + T + 6, 0, y1, 0, l]);
    }
    // Zonder render: het gebouw onder het appartement als contour. Met render staat het er echt.
    if (woning === "appartement" && !heeftStraat(woning)) blokken.push([-T, w + T, -2 * FH, 0, -T, l + T]);
    const vlak = new MeshBasicMaterial({ color: "#5a3a2a", transparent: true, opacity: 0.035, depthWrite: false });
    const lijn = new LineDashedMaterial({ color: "#8a7864", dashSize: 0.25, gapSize: 0.18, transparent: true, opacity: 0.6 });
    const delen = blokken.map(([x0, x1, y0, yy1, z0, z1]) => {
      const box = new BoxGeometry(x1 - x0, yy1 - y0, z1 - z0);
      box.translate((x0 + x1) / 2, (y0 + yy1) / 2, (z0 + z1) / 2);
      return { box, rand: new EdgesGeometry(box) };
    });
    return { delen, vlak, lijn };
  }, [buren, l, w, lagen, woning]);
  useEffect(() => () => {
    spook.vlak.dispose(); spook.lijn.dispose();
    for (const d of spook.delen) { d.box.dispose(); d.rand.dispose(); }
  }, [spook]);

  // Zon met schaduw, gericht op het midden van de woning.
  const zon = useMemo(() => {
    const d = new DirectionalLight("#fff3e2", 2.6);
    d.castShadow = true;
    d.shadow.mapSize.set(GSM ? 1024 : 2048, GSM ? 1024 : 2048);
    d.shadow.bias = -0.0004;
    d.shadow.normalBias = 0.02;
    return d;
  }, []);
  const zetZon = useCallback((az: number) => {
    const rot = az - Math.PI / 4, cr = Math.cos(rot), sn = Math.sin(rot);
    zon.position.set(w / 2 + 11 * cr + 6 * sn, 24, l / 2 - 11 * sn + 6 * cr);
    zon.target.position.set(w / 2, 0, l / 2);
    zon.target.updateMatrixWorld();
  }, [zon, w, l]);
  useLayoutEffect(() => {
    const r = Math.max(w, l) + 9;
    const c = zon.shadow.camera;
    c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 1; c.far = 80;
    c.updateProjectionMatrix();
    // Zon rechtsvoor en hoog: de binnenmuren die je in een opengewerkte laag ziet
    // (achter en links) staan in het licht, en de slagschaduw valt achter de woning.
    // It turns with the camera (the frame loop), so the far walls are always the lit ones: set
    // per corner, the light and every shadow jumped a quarter halfway through the turn.
    zetZon(draai.current.tot);
  }, [zon, w, l, zetZon]);

  useEffect(() => {
    const d = draai.current;
    // From where the finger left the house, at the speed it left it.
    d.az += d.sleep;
    d.v += d.sv[0];
    d.sleep = d.sv[0] = 0;
    const naar = naarAz(d.az, hoekAz(doelHoek));
    if (reduced) {
      Object.assign(d, { az: naar, van: naar, naar, t: 1, doel: doelHoek, gewisseld: true });
      setHoek(doelHoek);
      return;
    }
    // A longer way round takes longer, but less than in proportion: half a turn at a quarter's pace drags.
    const duur = DRAAI_DUUR * Math.sqrt(Math.max(0.5, Math.abs(naar - d.az) / (Math.PI / 2)));
    Object.assign(d, { van: d.az, naar, t: 0, duur, doel: doelHoek, gewisseld: false, v0: d.v });
  }, [doelSleutel, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  // Animatiedoelen.
  useEffect(() => {
    stuur(anim.current.o, open ? 1 : 0, reduced);
    stuur(anim.current.cam, open ? 1 : 0, reduced);
    stuur(anim.current.act, act, reduced);
  }, [anim, open, act, reduced]);

  const bovenRef = useRef<Group>(null);
  const zichtRef = useRef(1);
  const [meubelVakken, setMeubelVakken] = useState<Vak[] | null>(null);
  const [meubels, setMeubels] = useState<Meubel[]>([]);
  // The cellar has no interior (and its finish would lay parquet): forget the storey above's furniture.
  useEffect(() => { if (act === KELDER) { setMeubels([]); setMeubelVakken(null); } }, [act]);
  const laagKamersAct = useMemo(() => kamers.filter((k) => k.verdieping === act), [kamers, act]);
  // Toestellen landen naast de meubels, niet erop.
  const vrijePlaatsingen = useMemo(() => {
    if (!meubelsIn || !meubelVakken) return plaatsingen;
    return plaatsingen.map((p) => {
      const k = laagKamersAct.find((kk) => kk.id === p.kamer);
      if (!k) return p;
      const [x, z] = vrijePlek(k, k.x + p.x, k.z + p.z, meubelVakken);
      return { ...p, x: x - k.x, z: z - k.z };
    });
  }, [plaatsingen, meubelsIn, meubelVakken, laagKamersAct]);
  const dakRef = useRef<Group>(null);
  const dakBlijfRef = useRef<Group>(null);
  const gevelBlijfRef = useRef<Group>(null);
  const binnenRef = useRef<Group>(null);
  const bladenRef = useRef<Group>(null);
  const actKamers = laagKamersAct;
  const laagOpeningen = useMemo(() => openingen.filter((o) => o.verdieping === act), [openingen, act]);
  const laagRamen = useMemo(() => ramen.filter((r) => r.verdieping === act), [ramen, act]);
  const laagTrappen = useMemo(() => trappen.filter((t) => t.verdieping === act), [trappen, act]);
  // Room labels sit in the middle of the room, unless a device stands there:
  // then the free spot farthest from the devices, so a name never covers a dryer.
  const labelPos = useMemo(() => actKamers.map((k) => {
    const hier = vrijePlaatsingen.filter((p) => p.kamer === k.id);
    const vrij = ([fx, fz]: readonly [number, number]) =>
      hier.reduce((m, p) => Math.min(m, Math.hypot(k.w * fx - p.x, k.l * fz - p.z)), Infinity);
    let bx: number = LABEL_PLEKKEN[0][0], bz: number = LABEL_PLEKKEN[0][1];
    let best = vrij(LABEL_PLEKKEN[0]);
    for (const c of LABEL_PLEKKEN) {
      if (best >= 1.1) break;
      const d = vrij(c);
      if (d > best + 0.05) { best = d; [bx, bz] = c; }
    }
    return new Vector3(k.x + k.w * bx, yfAct + HC + 0.15, k.z + k.l * bz);
  }), [actKamers, yfAct, vrijePlaatsingen]);

  // Closed, the frame also takes in the front garden and the pavement (straat.tsx),
  // so the house stands in its street instead of filling the box edge to edge.
  // An apartment, closed: the whole building down to the street (two storeys under
  // the unit, straat.py: YU), the stair hall on its left and a strip of pavement.
  const app = woning === "appartement";
  const voorTuin = app ? 2.6 : 6;
  const dichtVoor = useCallback(
    (bw: number, a: Assen = VAST) => (app ? kader(bw, l, -2 * FH, daktop + nok + 0.3, 1.6, voorTuin, 3.4, a) : kader(bw, l, 0, daktop + nok + 0.3, 3.4, voorTuin, 0, a)),
    [app, l, daktop, nok, voorTuin],
  );
  // Gesloten kadert de camera altijd de breedste maat van dit type: zo zie je de
  // woning echt groeien of krimpen als de vloeroppervlakte verandert, in plaats
  // van een camera die meezoomt en de groei wegwerkt.
  const dicht = useMemo(() => dichtVoor(Math.max(w, ...BREEDTES[woning])), [dichtVoor, w, woning]);
  // De straat (Blender-render) per breedte. Bij een andere breedte blijft het oude
  // beeld staan tot het nieuwe geladen is, en vloeit het dan weg; ook bij een ander
  // woningtype, anders stond er even geen straat. Van de andere breedtes laden de mini's vooraf.
  // Altijd de render met één bouwlaag: een extra verdiep is er een van de unit zelf, niet van
  // het hele gebouw (anders sprong het gebouw rondom in één klap een laag hoger).
  // De straat volgt het gekozen type meteen; de woning zelf pas als die straat er staat.
  const sWoning = props.straatWoning ?? woning;
  const gekozenW = sWoning === woning ? w : props.straatBreedte ?? WONING[sWoning].w;
  // Een andere breedte (de schuif): de straat volgt pas als de schuif even stilstaat. Eerst
  // wisselde ze bij elke stap, met een overvloei en een download per stap; tijdens het
  // slepen groeit nu alleen de woning, daarna vloeit de straat één keer over. Een ander
  // type gaat meteen (zie useTypeNaStraat).
  const [rustW, setRustW] = useState({ woning: sWoning, w: gekozenW });
  const sW = rustW.woning === sWoning ? rustW.w : gekozenW;
  useEffect(() => {
    if (rustW.woning === sWoning && rustW.w === gekozenW) return;
    const t = window.setTimeout(() => setRustW({ woning: sWoning, w: gekozenW }), rustW.woning !== sWoning || reduced ? 0 : SCHUIF_RUST);
    return () => window.clearTimeout(t);
  }, [sWoning, gekozenW, rustW, reduced]);
  const sL = WONING[sWoning].l;
  const straatLagen = props.straatLagen ?? 1;
  // A width without sharp pictures stands in the live street, at rest too: the picture layer then
  // keeps the type's usual width, unseen (`zonderFoto`, the frame loop).
  const straatBasis = props.straatBasis;
  const fotoW = straatBasis !== undefined && sW !== straatBasis && heeftStraat(sWoning) && liveNaam(sWoning, sW, straatLagen, periodeVan(props.straatPeriodeKeuze ?? periode)) ? straatBasis : sW;
  // The street in real 3D for while the camera turns (straatLive.tsx); null where it was never exported.
  const liveW = sWoning === woning ? sW : w;
  const live = draaitOoit && heeftStraat(woning) ? liveNaam(woning, liveW, straatLagen, periode) : null;
  const liveSnede = open ? buurSnede(woning, hoek.zij, act, lagen) : 0;
  /** How wide the house stands right now, for the live street beside it. */
  const breedNu = useRef(w);
  // Another period has its own street (neighbours of that time): it cross-fades like another width.
  // An apartment has a brick block and a modern one (na1990); before 1950 it keeps the brick one.
  const straatPeriode: Periode = straatPeriodeVan(sWoning, periodeVan(props.straatPeriodeKeuze ?? periode));
  const straatSleutel = `${sWoning}-${fotoW}-${straatLagen}-${straatPeriode}`;
  const [straten, setStraten] = useState<StraatLaag[]>(() =>
    heeftStraat(sWoning) ? [{ sleutel: straatSleutel, woning: sWoning, w: fotoW, l: sL, lagen: straatLagen, periode: straatPeriode, zicht: { current: 1 }, weg: -1, geladen: false }] : [],
  );
  useEffect(() => {
    setStraten((oud) => {
      if (!heeftStraat(sWoning)) return [];
      if (oud[oud.length - 1]?.sleutel === straatSleutel) return oud;
      const terug = oud.find((s) => s.sleutel === straatSleutel);
      if (terug?.geladen && !reduced) {
        // Terug naar een beeld dat nog in beeld is (onder het nieuwste, of al aan het
        // wegvloeien): dat komt weer vol onderaan, en de rest vloeit eroverheen weg.
        // Eerst kwam er een nieuw item met dezelfde key: React hergebruikte het
        // gemounte beeld, onKlaar vuurde nooit meer, er vloeide niets weg, en bij snel
        // klikken bleven twee straten vol over elkaar staan.
        const nu = performance.now();
        terug.zicht.current = 1;
        const rest = oud.filter((s) => s !== terug && (s.geladen || s.weg >= 0)).map((s) => (s.weg >= 0 ? s : { ...s, weg: nu }));
        return [...rest, { ...terug, weg: -1 }];
      }
      if (terug) terug.zicht.current = 1;
      const nieuw: StraatLaag = terug ? { ...terug, weg: -1 } : { sleutel: straatSleutel, woning: sWoning, w: fotoW, l: sL, lagen: straatLagen, periode: straatPeriode, zicht: { current: 1 }, weg: -1, geladen: false };
      if (reduced || oud.some((s) => s.lagen !== straatLagen)) return [nieuw];
      // Blijven staan: wat al aan het wegvloeien is, en het laatste beeld dat er
      // echt staat. Sleep je snel over de schuif, dan vallen de tussenstanden die
      // nog laden weg; eerst hield dit het laatste beeld, ook als dat nog niet
      // geladen was, en verdween zo de zichtbare straat tot het nieuwe er was.
      const rest = oud.filter((s) => s.sleutel !== straatSleutel);
      return [...rest.filter((s) => s.weg >= 0), ...rest.filter((s) => s.weg < 0 && s.geladen).slice(-1), nieuw];
    });
  }, [straatSleutel, sWoning, fotoW, sL, straatLagen, straatPeriode, reduced]);
  // De mini's van de buurbreedtes, voor de oppervlakteschuif: alleen de twee naast de
  // huidige, en pas als de straat die je ziet er staat. Eerst kwamen alle negen breedtes
  // meteen mee (~650 kB op een gsm), vóór en naast de 3D en de straat zelf.
  const straatStaat = straten.some((s) => s.sleutel === straatSleutel && s.geladen);
  useEffect(() => {
    if (!straatStaat || !heeftStraat(sWoning) || budget3D() === "zuinig" || props.basisBreedte !== undefined) return;
    const rij = BREEDTES[sWoning], i = rij.indexOf(sW);
    const buren = [rij[i - 1], rij[i + 1]].filter((b): b is number => b !== undefined);
    voorlaad(buren.flatMap((b) => straatBeelden(sWoning, b, "mini", straatLagen, straatPeriode)), "image");
  }, [straatStaat, sWoning, sW, straatLagen, straatPeriode, props.basisBreedte]);
  // The next widths on the area slider, once the house stands at another width than usual or the
  // slider is on screen (`breedteVooraf`): their live streets wait in memory.
  const breedteVooraf = props.breedteVooraf;
  useEffect(() => {
    if (!live || !breedteVooraf || !heeftStraat(woning)) return;
    return naRust(() => {
      for (const b of breedteVooraf) { const n = liveNaam(woning, b, straatLagen, periode); if (n) warmLive(n, liveSnede, hoek.zij); }
    }, 400);
  }, [live, breedteVooraf, woning, straatLagen, periode, liveSnede, hoek.zij]);
  const straatTeken = useThree((st) => st.invalidate);
  const straatKlaar = useCallback((sleutel: string) => {
    setStraten((oud) => {
      const i = oud.findIndex((s) => s.sleutel === sleutel);
      if (i < 0) return oud;
      const nu = performance.now();
      // Pas als het nieuwste beeld er staat, vloeien de oudere weg.
      return oud.map((s, j) => (j === i ? { ...s, geladen: true } : i === oud.length - 1 && j < i && s.weg < 0 ? { ...s, weg: nu } : s));
    });
    straatTeken();
  }, [straatTeken]);
  // De eerste straat in haar eindmaat: pas dan mag de onderlaag (startbeeld of SVG) weg.
  // Eerst meldde de scène zich klaar zodra het huis getekend was, terwijl de straat apart
  // laadt (eigen Suspense): na het startbeeld met straat stond er dan even een kaal 3D-huis,
  // of een wazige mini-straat waar de foto scherp was.
  const [scherpe, setScherpe] = useState<string | null>(null);
  const klaarGemeld = useRef(false);
  const onKlaar = props.onKlaar;
  const meldKlaar = useCallback(() => {
    if (klaarGemeld.current) return;
    klaarGemeld.current = true;
    onKlaar?.();
  }, [onKlaar]);
  // Staat er al een straat (de kleine volstaat): dan wacht de woning nog even op de scherpe.
  // Zonder deze voorwaarde stond er op een trage lijn na STRAAT_WACHT een kaal huis op een lege
  // achtergrond, en kwam de straat er pas daarna bij.
  const eenStraatStaat = straten.some((s) => s.geladen);
  useEffect(() => {
    if (klaarGemeld.current || !getekend) return;
    if (!heeftStraat(sWoning) || scherpe === straatSleutel) return meldKlaar();
    if (!eenStraatStaat) return;
    const t = window.setTimeout(meldKlaar, STRAAT_WACHT);
    return () => window.clearTimeout(t);
  }, [getekend, scherpe, straatSleutel, sWoning, eenStraatStaat, meldKlaar]);
  // Hooguit zo lang na het tekenen: een trage of kapotte lijn houdt de 3D niet eindeloos tegen.
  useEffect(() => {
    if (klaarGemeld.current || !getekend) return;
    const t = window.setTimeout(meldKlaar, STRAAT_WACHT_MAX);
    return () => window.clearTimeout(t);
  }, [getekend, meldKlaar]);
  // Once the street in view is sharp, the ones the visitor may pick next are decoded in the
  // background: the other periods of this street, and the streets the caller names (other types).
  // Without them a switch waited ~0.4 s for its picture while the house had already changed.
  const straatVooraf = props.straatVooraf;
  const doelMaat = straatMaat(budget3D(), GSM);
  useEffect(() => {
    if (scherpe !== straatSleutel || doelMaat === "mini" || reduced) return;
    const t = window.setTimeout(() => {
      const periodes: Periode[] = props.periodesVooraf === false ? [] : (sWoning === "appartement" ? (["1950-1990", "na1990"] as const) : (["voor1950", "1950-1990", "na1990"] as const)).filter((p) => p !== straatPeriode);
      const urls = [
        ...periodes.flatMap((p) => [...straatBeelden(sWoning, fotoW, "mini", straatLagen, p), ...straatBeelden(sWoning, fotoW, doelMaat, straatLagen, p)]),
        ...(straatVooraf ?? []).filter((s) => heeftStraat(s.woning) && !(s.woning === sWoning && s.breedte === fotoW)).flatMap((s) => [
          ...straatBeelden(s.woning, s.breedte, "mini", straatLagen, straatPeriodeVan(s.woning, straatPeriode)),
          ...straatBeelden(s.woning, s.breedte, doelMaat, straatLagen, straatPeriodeVan(s.woning, straatPeriode)),
        ]),
      ];
      // A house that turns: the other corners' pictures of this street, so a turn finds its
      // picture in the cache (the ones without a render of their own are this same picture).
      if (draaitOoit) {
        for (const h of HOEKEN) urls.push(...straatBeelden(sWoning, fotoW, "mini", straatLagen, straatPeriode, 0, h), ...straatBeelden(sWoning, fotoW, doelMaat, straatLagen, straatPeriode, 0, h));
      }
      warm(urls);
    }, 600);
    return () => window.clearTimeout(t);
  }, [scherpe, straatSleutel, doelMaat, reduced, sWoning, fotoW, straatLagen, straatPeriode, straatVooraf, draaitOoit, props.periodesVooraf]);

  // Staat de nieuwste straat er, dan mag de woning van type wisselen (useTypeNaStraat).
  const onStraat = props.onStraat;
  const bovenste = straten[straten.length - 1];
  useEffect(() => {
    if (bovenste?.geladen) onStraat?.(bovenste.woning, bovenste.periode);
  }, [bovenste, onStraat]);
  /** Laat oude straatbeelden wegvloeien; true zolang er nog een bezig is. */
  const vervaagStraten = () => {
    let bezig = false, op = false;
    const top = straten[straten.length - 1];
    for (const s of straten) {
      if (s.weg < 0) continue;
      // Another type or period: the whole street changes and the house with it, in one move with
      // the camera, so a longer, softer blend (Brent 04-12-2026: "smoother"). Another width keeps
      // the short one: there the cars and the lamp post only move over (see below).
      const duur = top && (top.woning !== s.woning || top.periode !== s.periode) ? STRAAT_WISSEL : 250;
      // Kort, en zacht aan beide kanten (smoothstep): een uitloop alleen liet het oude beeld
      // eerst weg-flitsen. Eerst 700 ms, zo lang als de veer van de woning, maar elke breedte
      // heeft de auto en de lantaarnpaal op een andere plek: zo lang over elkaar las als een
      // botsing van auto's en palen (Brent 01-12-2026). 250 ms leest als één wissel.
      const k = Math.min(1, (performance.now() - s.weg) / duur);
      s.zicht.current = 1 - k * k * (3 - 2 * k);
      if (s.zicht.current > 0) bezig = true;
      else op = true;
    }
    if (op && !bezig) setStraten((oud) => oud.filter((s) => s.weg < 0));
    return bezig;
  };
  // Hoe ver de woning opengewerkt is (0..1), voor de voorgrond van de straat.
  const openStand = useMemo(() => ({ get current() { return anim.current.o.nu; } }), [anim]);
  const brandpunt = useRef<Brandpunt | null>(null);
  const splijt = useRef<number | null>(null);
  const focus = useRef<Focus>({ t: 0, c: new Vector3(), ex: 1, ey: 1, v: [0, 0, 0, 0, 0, 0] });
  const muurH = muurHoogte(act, lagen, dak);
  const huisInfo = useMemo<HuisInfo>(() => ({ woning, w, l, lagen, act, yf: yfAct, muurH, hoek, open: openStand, brandpunt, splijt, assen, kamers, openingen: alleOpeningen, ramen: alleRamen, trappen, meubels, kelderMaat: customCellar }),
    [woning, w, l, lagen, act, yfAct, muurH, hoek, openStand, assen, kamers, alleOpeningen, alleRamen, trappen, meubels, customCellar]);
  const v = useMemo(() => new Vector3(), []);

  // Bouw-animaties. Een ander dak of meer/minder bouwlagen: de lagen erboven
  // groeien (of krimpen) vanaf hun vloer, het dak rijdt mee naar zijn nieuwe
  // hoogte of valt er van boven op, en de camera glijdt mee. Andere kamers op de
  // actieve laag: de binnenwanden en de inrichting groeien uit de vloer.
  // Een ander woningtype: het gelijkvloers staat er meteen, de verdiepingen groeien
  // erop en het dak valt er van boven op, terwijl de straat overvloeit. Eerst
  // wisselde het type in één beeld, wat bij het vergelijken als een sprong las.
  //
  // Een andere breedte (de vloeroppervlakte, BREEDTES): de woning groeit of krimpt
  // vanaf haar linkergevel naar de nieuwe maat (een veer, zie useFrame), de camera
  // blijft staan, en de straat
  // vloeit over naar het beeld van die breedte (zie `straten`). Zonder die animatie
  // sprong het huis van maat en knipperde de straat terwijl het nieuwe beeld laadde.
  const groei = useRef({ bouw: tween(1), wand: tween(1), wNu: w, vW: 0, vanLagen: lagen, nieuwDak: false, typeWissel: false, vanKader: dicht, kaderNu: dicht });
  const breedRef = useRef<Group>(null);

  const vorige = useRef({ lagen, dak, woning, binnen: geo.binnen, w });
  useLayoutEffect(() => {
    const p = vorige.current, G = groei.current;
    vorige.current = { lagen, dak, woning, binnen: geo.binnen, w };
    const anderType = p.woning !== woning;
    if (p.w !== w) {
      // Een ander type springt meteen; anders loopt de veer verder vanaf waar ze is.
      if (reduced || anderType) { G.wNu = w; G.vW = 0; }
      // De nieuwe geometrie staat er al: meteen terugschalen naar de huidige breedte,
      // zodat er geen frame op de nieuwe maat tussen glipt.
      if (breedRef.current) breedRef.current.scale.x = G.wNu / w;
    }
    if (p.lagen !== lagen || p.dak !== dak || anderType) {
      G.vanLagen = anderType ? act + 1 : p.lagen;
      // Bij een ander type rijdt het dak mee op de groeiende verdiepingen, ook als het een
      // ander dak is: viel het er van boven op, dan keek je tussendoor op de lichte
      // vloerplaat van de verdieping (de witte flits bij een typewissel).
      G.nieuwDak = !anderType && p.dak !== dak;
      G.typeWissel = anderType;
      G.vanKader = G.kaderNu;
      herstart(G.bouw, reduced);
    }
    if (p.binnen !== geo.binnen) herstart(G.wand, reduced);
  }, [lagen, dak, woning, act, geo.binnen, reduced, w]);
  const inrichtingRef = useRef<Group>(null);
  const vaagMats = useMemo(() => [...sets.vaag.values(), ...sets.boven.values()], [sets]);
  const transparant = useRef(true);
  /**
   * The stairs' materials in every set, with whether they fade with the cut walls (vaag) and
   * their own transparency: the stairs make way for the works like the furniture (wijk group
   * "trap"), and the crew walked round them or worked behind them (Brent, 11-12-2026).
   */
  const trapMats = useMemo(() => Object.entries(sets).filter(([k]) => k !== "omgeving").flatMap(([, set]) => TRAP_MATERIAAL.flatMap((n) => {
    const m = set.get(n);
    return m ? [{ m, vaag: vaagMats.includes(m), eigen: m.transparent }] : [];
  })), [sets, vaagMats]);
  const trapStand = useRef(1);
  const frames = useRef(0);

  // Buiten het droogplan tekent het canvas alleen op vraag (frameloop "demand"):
  // na elke render van de scène één frame, zodat een nieuwe tween vertrekt, en
  // daarna zolang er nog iets beweegt. Zo draait een gsm geen 60 fps voor een
  // stilstaand huis.
  const invalidate = useThree((st) => st.invalidate);
  useEffect(() => {
    invalidate();
  });

  useFrame(({ invalidate: volgende }, delta) => {
    // Na twee getekende frames staan het huis, zijn texturen en de schaduw er (zie useKlaarMetStraat).
    if (frames.current < 3 && ++frames.current === 2) setGetekend(true);
    if (import.meta.env.DEV) (window as unknown as { __sim3d?: unknown }).__sim3d = { scene, camera, info: gl.info };
    const A = anim.current;
    const o = stap(A.o, OPEN_DUUR, true), camT = stap(A.cam, OPEN_DUUR, true), camA = stap(A.act, OPEN_DUUR, true);
    const zicht = 1 - o;
    zichtRef.current = zicht;
    const G = groei.current;
    const b = stap(G.bouw, DUUR * 1.2), wg = stap(G.wand, DUUR * 0.8);
    // Breedte: de nieuwe geometrie staat er al; tot de animatie rond is, wordt ze in x
    // geschaald zodat ze zo breed lijkt als de woning op dit moment.
    // Een kritisch gedempte veer (Unity's SmoothDamp) in plaats van een tween: sleep
    // je over vijf standen van de schuif, dan herstartte de tween vijf keer met een
    // ruk en kwam het huis stotterend aan. De veer houdt haar snelheid bij en loopt
    // vloeiend door naar de laatste stand, zonder doorschieten.
    if (G.wNu !== w) {
      const dt = Math.min(0.05, delta), om = 2 / 0.24, x = om * dt;
      const demp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
      const af = G.wNu - w, t = (G.vW + om * af) * dt;
      G.vW = (G.vW - om * t) * demp;
      G.wNu = w + (af + t) * demp;
      if (Math.abs(G.wNu - w) < 0.002 && Math.abs(G.vW) < 0.02) { G.wNu = w; G.vW = 0; }
    }
    const wNu = breedNu.current = G.wNu;
    if (breedRef.current) breedRef.current.scale.x = wNu / w;

    // Camera: van de hele woning naar de actieve laag, zoals de viewBox in de SVG.
    // Tijdens een bouw-animatie glijdt het kader van de oude naar de nieuwe woning.
    // The turn to another corner: an eased azimuth (a sine in and out, whose top speed is half the
    // old cubic's), rebuilt halfway. On a clock of its own: the rebuild costs a long frame, and on
    // the wall clock the house jumped ahead by that much right in the middle of the turn
    // (Brent, 17-12-2026).
    const d = draai.current;
    let draait = false;
    if (d.az !== d.naar) {
      const t = d.t = Math.min(1, d.t + Math.min(delta, 1 / 30) * 1000 / d.duur), s = d.duur / 1000;
      // Minimum jerk (a quintic): no sudden start or stop. A turn that begins while another runs
      // takes over its speed (the second term) instead of stopping dead first.
      const e = t * t * t * (10 - 15 * t + 6 * t * t), u = t - t * t * t * (6 - 8 * t + 3 * t * t);
      const de = 30 * t * t * (1 - t) * (1 - t), du = 1 - t * t * (18 - 32 * t + 15 * t * t);
      d.az = t >= 1 ? d.naar : d.van + (d.naar - d.van) * e + d.v0 * s * u;
      d.v = t >= 1 ? 0 : ((d.naar - d.van) * de) / s + d.v0 * du;
      if (t >= 0.5 && !d.gewisseld) { d.gewisseld = true; setHoek(d.doel); }
      draait = d.az !== d.naar;
    }
    // The finger turns the house along with it; let go, it springs back or goes on into the turn.
    const sleepDoel = reduced ? 0 : props.sleep?.current ?? 0;
    if (d.sleep !== sleepDoel) {
      d.sleep = veer(d.sleep, sleepDoel, d.sv, 0, sleepDoel === 0 ? 0.3 : 0.07, Math.min(delta, 1 / 30));
      if (Math.abs(d.sleep - sleepDoel) < 2e-4 && Math.abs(d.sv[0]) < 2e-3) { d.sleep = sleepDoel; d.sv[0] = 0; }
      else draait = true;
    }
    d.tot = d.az + d.sleep;
    if (zonAz.current !== d.tot) { zonAz.current = d.tot; zetZon(d.tot); }
    zetAssen(assen, d.tot);
    // The street is a picture for one corner: it turns along a little and fades out as the camera
    // leaves that corner, and the next corner's picture (swapped with the house, halfway) fades
    // in over the last stretch of the turn, once it is loaded.
    const azBeeld = hoekAz(hoek);
    straatDraai.current = naarAz(azBeeld, d.tot) - azBeeld;
    // A corner without a picture of its own shows the front right one mirrored, with the rest of an
    // apartment block on the wrong side: there the live street stays, or the block jumps across.
    const gespiegeld = live !== null && liveKlaar.current && !(hoek.kant === "voor" && hoek.zij === "rechts") && !straatHoekEcht(woning, w, periode, hoek);
    // No picture at this width (the area slider): there the live street stays too.
    const zonderFoto = live !== null && liveKlaar.current && sWoning === woning && fotoW !== w;
    const straatDoel = !gespiegeld && !zonderFoto && straatHoekStaat.current === hoekSleutel(hoek) ? Math.max(0, 1 - Math.abs(straatDraai.current) / (liveKlaar.current && live ? STRAAT_DRAAI_LIVE : STRAAT_DRAAI)) : 0;
    straatHoek.current += (straatDoel - straatHoek.current) * Math.min(1, delta * (draait ? 12 : 4));
    if (Math.abs(straatHoek.current - straatDoel) < 0.004) straatHoek.current = straatDoel;
    straatVol.current = straten.some((st) => st.geladen) ? straatHoek.current : 0;
    const metLive = live !== null && liveKlaar.current;
    grondVol.current = metLive ? 1 : straatVol.current;
    const uit = 1 - straatVol.current, lk = Math.min(1, uit / 0.7);
    liveZicht.current = metLive ? lk * lk * (3 - 2 * lk) : 0;
    beeldVoor.current = metLive ? 1 - liveZicht.current : straatHoek.current;
    beeldAchter.current = metLive ? (straatVol.current > 0 ? Math.min(1, (1 - uit) / 0.25) : 0) : straatHoek.current;
    liveTik.current?.();
    // In the opened cellar the plain ground would lie over it: there the picture alone.
    const omg = act === KELDER || metLive ? 0 : uit;
    if (omgevingRef.current) omgevingRef.current.visible = omg > 0.01;
    for (const m of sets.omgeving.values()) { m.opacity = omg; m.depthWrite = omg > 0.5; }
    const doelKader = d.tot === Math.PI / 4 ? dicht : dichtVoor(Math.max(w, ...BREEDTES[woning]), assen);
    const d0 = G.vanKader;
    const dk = b < 1 ? { cx: d0.cx + (doelKader.cx - d0.cx) * b, cy: d0.cy + (doelKader.cy - d0.cy) * b, ex: d0.ex + (doelKader.ex - d0.ex) * b, ey: d0.ey + (doelKader.ey - d0.ey) * b } : doelKader;
    G.kaderNu = dk;
    // In the cellar the frame reaches down to the soil under its floor.
    // With a usual width given, the frame follows the house only in part: following it whole, the house
    // filled the same box at every width and the area slider seemed to do nothing.
    const kw = props.basisBreedte === undefined ? wNu : props.basisBreedte + (wNu - props.basisBreedte) * 0.3;
    const opn = kader(kw, l, Math.min(0, camA * (FH + 0.6)), camA * FH + SLAB + H + 0.4, 1.3, 0, 0, assen);
    // A split house keeps its roof standing: the frame stays on the whole house.
    const camO = splijt.current === null ? camT : 0;
    const k0 = { cx: dk.cx + (opn.cx - dk.cx) * camO, cy: dk.cy + (opn.cy - dk.cy) * camO, ex: dk.ex + (opn.ex - dk.ex) * camO, ey: dk.ey + (opn.ey - dk.ey) * camO };
    const focusBeweegt = volgFocus(focus.current, brandpunt.current, k0, assen, delta);
    const k1 = mengFocus(k0, focus.current, assen);
    // A small step back while it turns.
    const terug = d.t < 1 ? 1 + DRAAI_AFSTAND * Math.sin(Math.PI * d.t) ** 2 * Math.min(1, Math.abs(d.naar - d.van) / (Math.PI / 2)) : 1;
    const k = terug === 1 ? k1 : { ...k1, ex: k1.ex * terug, ey: k1.ey * terug };

    // Walls and floor dry from the devices outward, on the film clock: a device
    // starts drying once it has landed, and at the end the patches cover all.
    // While the devices are being placed, everything is still wet; once drying
    // starts they all run, and a lower floor starts where its progress already is.
    const droogt = werkend && !reduced;
    const droog = droogt ? droogStand(film.current) : 1;
    const bronnen = natLaag;
    nat.n.value = Math.min(MAX_BRON, bronnen.length);
    for (let i = 0; i < nat.n.value; i++) {
      const b = bronnen[i];
      nat.bron.value[i].set(b.x, b.y, b.z, aanVoortgang(film.current, b.a));
    }
    // About a room's reach from one device by the end; the last corners fade out.
    // Snel zichtbaar in het begin (macht < 1): het drogen start op het moment dat de toestellen aanslaan.
    nat.r.value = Math.pow(droog, 0.75) * 6.5;
    const sterkte = (0.7 + 0.3 * Math.min(1, materiaal.vocht)) * (1 - Math.max(0, (droog - 0.93) / 0.07));
    nat.muur.value = droogt && materiaal.muurNat ? sterkte : 0;
    nat.vloer.value = droogt && materiaal.vloerNat ? sterkte : 0;
    const cam = camera as OrthographicCamera;
    const past = Math.min(size.width / (2 * k.ex), size.height / (2 * k.ey)) / STARTBEELD_RUIM;
    // The picture's centre on the up axis: the same for every corner, its front is always at the camera's side.
    const beeldY = (w / 2) * assen.op.x + (l / 2) * assen.op.z - STRAAT_VOOR / Math.sqrt(6);
    const beeld = heeftStraat(woning) && STARTBEELD_RUIM === 1 ? binnenStraat(k.cy, past, size.height, beeldY) : { cy: k.cy, zoom: past };
    const doel = v.copy(assen.rechts).multiplyScalar(k.cx).addScaledVector(assen.op, beeld.cy);
    cam.position.copy(doel).addScaledVector(assen.kijk, 60);
    cam.up.set(0, 1, 0);
    cam.lookAt(doel);
    cam.zoom = beeld.zoom;
    cam.updateProjectionMatrix();
    if (STARTBEELD_RUIM !== 1) (window as unknown as { __startKader?: unknown }).__startKader = { ex: k.ex, ey: k.ey, zoom: cam.zoom, w: size.width, h: size.height };

    // Deksel eraf: de lagen erboven en het dak tillen en vervagen.
    const lift = (H + 3) * o;
    // Lagen erboven: geschaald vanaf hun vloer, van de oude naar de nieuwe hoogte.
    const nNu = lagen - act - 1, nVan = Math.max(0, G.vanLagen - act - 1);
    const s0 = nNu > 0 ? Math.max(0.02, nVan / nNu) : 1;
    const s = s0 + (1 - s0) * b;
    const y0 = (act + 1) * FH;
    if (bovenRef.current) {
      bovenRef.current.scale.y = s;
      bovenRef.current.position.y = lift + y0 * (1 - s);
      bovenRef.current.visible = zicht > 0.01;
    }
    // Dak: rijdt van de oude dakhoogte naar de nieuwe met een sprongetje, of valt
    // er van boven op als het een ander dak is (bij een ander woningtype rijdt het mee).
    const rit = (dakVoet(G.vanLagen, dak) - dakVoet(lagen, dak)) * (1 - b);
    const sprong = G.nieuwDak ? 6 * Math.pow(1 - b, 2) : Math.sin(Math.PI * b) * 1.4 * (G.vanLagen !== lagen && !G.typeWissel ? 1 : 0);
    if (dakRef.current) { dakRef.current.position.y = lift * 1.3 + rit + sprong; dakRef.current.visible = zicht > 0.01; }
    // A split: the opening side is the one towards the near side facade.
    const xs = splijt.current;
    const naarRechts = hoek.zij === "rechts" ? 1 : -1;
    if (xs === null) { splijtVlak.weg.normal.set(1, 0, 0); splijtVlak.weg.constant = 1e5; }
    else {
      splijtVlak.weg.normal.set(naarRechts, 0, 0); splijtVlak.weg.constant = -naarRechts * xs;
      splijtVlak.blijf.normal.set(-naarRechts, 0, 0); splijtVlak.blijf.constant = naarRechts * xs;
    }
    if (dakBlijfRef.current) { dakBlijfRef.current.position.y = rit + sprong; dakBlijfRef.current.visible = xs !== null; }
    if (gevelBlijfRef.current) gevelBlijfRef.current.visible = xs !== null;
    const nuTransparant = zicht < 0.999;
    for (const m of vaagMats) {
      m.opacity = zicht;
      // A faded wall must stop writing depth: at opacity 0 it was still there for the depth test,
      // and hid the damp band and the smell in the rooms behind the cut front wall (Brent, 24-11-2026).
      m.depthWrite = zicht > 0.98;
      if (nuTransparant !== transparant.current) { m.transparent = nuTransparant; m.needsUpdate = true; }
    }
    transparant.current = nuTransparant;
    // The stairs make way (wijk "trap"): faded out over TRAP_VERVAAG, back the same way.
    const trapDoel = props.wijk?.zicht.current.trap ?? 1;
    const trapWas = trapStand.current;
    if (trapWas !== trapDoel || trapWas < 1) {
      const stap = Math.min(1, delta) / TRAP_VERVAAG;
      const trap = trapDoel > trapWas ? Math.min(trapDoel, trapWas + stap) : Math.max(trapDoel, trapWas - stap);
      trapStand.current = trap;
      for (const { m, vaag, eigen } of trapMats) {
        const basis = vaag ? zicht : 1;
        m.opacity = basis * trap;
        m.visible = trap > 0.01;
        const tr = trap < 0.999 || (vaag ? nuTransparant : eigen);
        if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; }
        if (trap < 0.999) m.depthWrite = false;
        else m.depthWrite = vaag ? zicht > 0.98 : true;
      }
      if (trap !== trapDoel) volgende();
    }
    spook.vlak.opacity = 0.035 * zicht;
    spook.lijn.opacity = 0.6 * zicht;

    // Binnenwanden zakken tot de snijhoogte; deurbladen en kozijnen worden er afgesneden (sets.onder).
    // Nieuwe kamers: wanden, deuren en inrichting groeien uit de vloer.
    const wandH = (HC + (H - HC) * zicht) * Math.max(0.001, wg);
    if (binnenRef.current) binnenRef.current.scale.y = wandH / H;
    if (inrichtingRef.current) {
      const si = Math.max(0.001, wg);
      inrichtingRef.current.scale.y = si;
      inrichtingRef.current.position.y = yfAct * (1 - si);
    }

    // Kamerlabels: HTML boven het canvas, op de geprojecteerde plek, en even groot
    // ten opzichte van de woning als in de SVG (daar schalen ze mee met de viewBox).
    const houder = labels.current[0]?.parentElement;
    if (houder) {
      const zl = cam.zoom.toFixed(1);
      if (houder.dataset.zl !== zl) { houder.dataset.zl = zl; houder.style.setProperty("--zl", zl); }
    }
    labelPos.forEach((p, i) => {
      const el = labels.current[i];
      if (!el) return;
      v.copy(p).project(cam);
      const x = ((v.x + 1) / 2) * size.width, y = ((1 - v.y) / 2) * size.height;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      // A room under the roof that stays standing at a split is out of sight: so is its name.
      const onder = xs !== null && naarRechts * (p.x - xs) < 0;
      el.style.opacity = onder ? "0" : String(o * wg);
    });

    const kleurt = kleurStap();
    const beweegt = focusBeweegt || vervaagStraten() || kleurt || draait || (straatHoek.current !== 0 && straatHoek.current !== 1) || G.wNu !== w || [A.o, A.cam, A.act, G.bouw, G.wand].some((tw) => tw.start < 0 || tw.nu !== tw.naar);
    if (beweegt || frames.current < 3) volgende();
  });

  const droogt = werkend && !reduced;
  // De toestellen van deze verdieping in de volgorde waarin ze neergezet worden:
  // van achter naar voor, zodat de film over de vloer naar de kijker toe loopt.
  const laagPlaatsingen = useMemo<Geplaatst[]>(() => {
    const plek = (p: (typeof vrijePlaatsingen)[number]) => {
      const k = actKamers.find((kk) => kk.id === p.kamer)!;
      return k.z + p.z + (k.x + p.x) * 0.3;
    };
    const volgorde = vrijePlaatsingen.filter((p) => actKamers.some((k) => k.id === p.kamer)).sort((a, b) => plek(a) - plek(b));
    return volgorde.map((p, i) => ({ ...p, a: aankomst(i, volgorde.length) }));
  }, [vrijePlaatsingen, actKamers]);
  // Where the drying starts: the devices on the open floor.
  const natLaag = useMemo(() => laagPlaatsingen.map((p) => {
    const k = actKamers.find((kk) => kk.id === p.kamer)!;
    return { x: k.x + p.x, y: yfAct, z: k.z + p.z, a: p.a };
  }), [laagPlaatsingen, actKamers, yfAct]);
  useLayoutEffect(() => {
    film.current = { ...filmPlan, start: -1, vast: reduced };
  }, [act, werkend, laagPlaatsingen, reduced, filmRonde, filmPlan.modus, filmPlan.van, filmPlan.tot, filmPlan.duur]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Bewoond: een warmere hemel en een warmere weerkaatsing van de vloer. Geen lichten per kamer:
          de lampen gloeien (emissive) en de meubels hebben een zachte contactschaduw. */}
      <hemisphereLight args={meubelsIn ? ["#fff3e0", "#c7ab8c", 1.18] : ["#fffaf2", "#c9bba8", 1.1]} />
      <primitive object={zon} />
      <primitive object={zon.target} />

      {/* Schaduw op het papier. Bij een appartement alleen op het dak eronder, dat
          even groot is als de unit: daarbuiten hangt y = 0 in de lucht boven de
          render, en een schaduw daar viel als een vlek over gevels en binnenplaats.
          Haar slagschaduw op de omgeving zit in de render zelf (straat.py: unit-schaduw). */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[w / 2, -0.002, l / 2]} receiveShadow visible={act >= 0}>
        <planeGeometry args={app ? [w + 2 * T, l + 2 * T] : [80, 80]} />
        {/* No depth: it lies 2 cm over the live street (omgeving.ts) and hid it, for all its transparency. */}
        <shadowMaterial opacity={heeftStraat(woning) ? 0.32 : 0.16} color="#3a2a1e" depthWrite={false} />
      </mesh>
      {/* De straat (Blender-render) laadt apart: de woning wacht er niet op. */}
      {straten.map((st, i) => (
        <StraatVangnet key={st.sleutel}>
          <Suspense fallback={null}>
            <Straat3D
              woning={st.woning} w={st.w} l={st.l} lagen={st.lagen} periode={st.periode} doel={straatMaat(budget3D(), GSM)}
              open={openStand} snede={yfAct + HC} plafond={Math.max(yfAct, SLAB) + H} vloer={yfAct} doorsnede={st.woning === "rijwoning" || straatHoekEcht(st.woning, st.w, st.periode, hoek) ? buurSnede(st.woning, hoek.zij, act, lagen) : 0} doorsnedeNodig={open} zicht={{ get current() { return st.zicht.current * beeldVoor.current; } }} zichtAchter={{ get current() { return st.zicht.current * beeldAchter.current; } }} orde={straten.length - 1 - i} onKlaar={() => straatKlaar(st.sleutel)} onScherp={() => setScherpe(st.sleutel)} hoek={hoek} draai={straatDraai} hoekStaat={straatHoekStaat} gaten={gaten}
            />
          </Suspense>
        </StraatVangnet>
      ))}

      {live !== null && heeftStraat(woning) && bovenste?.geladen && (
        <StraatLive
          naam={live} woning={woning} w={liveW} breedNu={breedNu} l={l} snede={liveSnede} zij={hoek.zij}
          zicht={liveZicht} open={openStand} vloer={yfAct} snijhoogte={yfAct + HC} plafond={Math.max(yfAct, SLAB) + H} nok={daktop + nok} gaten={gaten} tik={liveTik} assen={assen} zon={zon} onKlaar={zetLiveKlaar}
        />
      )}
      {omgeving && (
        <group ref={omgevingRef} visible={false}>
          <Meshes geos={omgeving.grond} mats={sets.omgeving} schaduw={false} />
          {omgeving.buur && omgeving.buren.map((dx) => (
            <group key={dx} position={[dx, 0, 0]}><Meshes geos={omgeving.buur!} mats={sets.omgeving} schaduw={false} /></group>
          ))}
        </group>
      )}
      {spook.delen.map((d, i) => (
        <group key={i}>
          <mesh geometry={d.box} material={spook.vlak} />
          <lineSegments geometry={d.rand} material={spook.lijn} onUpdate={(ls) => ls.computeLineDistances()} />
        </group>
      ))}

      <group ref={breedRef}>
      <HuisContext.Provider value={huisInfo}>{children}</HuisContext.Provider>
      {props.kelder && act === KELDER && (
        <Suspense fallback={null}>
          <Kelder3D w={kelder.w} l={kelder.l} huisW={w} huisL={l} hoek={hoek} trappen={trappen} kamers={kelderKamers} openingen={kelderOpeningen} straat={grondVol} luik={luik} maat={customCellar} />
        </Suspense>
      )}
      {luik && act === 0 && <KelderLuik luik={luik} yf={yfAct} zicht={props.wijk?.zicht} />}
      <Meshes geos={geo.vast} mats={sets.vast} />
      {/* voor- en zijgevel staan aan de zonkant: hun schaduw valt alleen naar binnen, als een band over de vloer */}
      <Meshes geos={geo.gevel} mats={sets.onder} schaduw={false} />
      <Meshes geos={geo.gevel} mats={sets.boven} schaduw={false} />
      <group ref={gevelBlijfRef} visible={false}>
        <Meshes geos={geo.gevel} mats={sets.gevelBlijf} schaduw={false} />
      </group>
      <group ref={binnenRef} position={[0, yfAct, 0]}>
        {/* binnenwanden en deuren werpen geen schaduw: in een opengewerkte laag lazen die als vlekken op de vloer */}
        <Meshes geos={geo.binnen} mats={sets.vast} schaduw={false} />
      </group>
      {/* Door leaves are cut at the cut height like the walls (sets.onder), not squashed with them. */}
      <group ref={bladenRef} position={[0, yfAct, 0]}>
        <Meshes geos={geo.bladen} mats={sets.onder} schaduw={false} />
      </group>
      <group ref={bovenRef}>
        <Meshes geos={geo.boven} mats={sets.vaag} />
      </group>
      <group ref={dakRef}>
        <Meshes geos={geo.dak} mats={sets.vaag} />
      </group>
      <group ref={dakBlijfRef} visible={false}>
        <Meshes geos={geo.dak} mats={sets.dakBlijf} />
      </group>

      {actKamers.length > 0 && (
        <>
          <group ref={inrichtingRef} visible={inrichtingIn}>
            <Meshes geos={inrichting} mats={sets.vast} />
          </group>
          {meubelsIn && act !== KELDER && (
            <Suspense fallback={null}>
              <Interieur
                laag={actKamers} kamers={kamers} openingen={laagOpeningen} ramen={laagRamen} trappen={laagTrappen}
                w={w} l={l} act={act} binnenRef={binnenRef} inrichtingRef={inrichtingRef}
                snij={snij} zicht={zichtRef} nat={nat} onVakken={setMeubelVakken} onMeubels={setMeubels} wijk={props.wijk}
                gevelHoogte={muurHoogte(act, lagen, dak)} dakHoogte={dakHoogteAct} luik={act === 0 ? luik : null}
              />
            </Suspense>
          )}
          {/* Zolang de modellen laden staat de film stil (FilmWacht); elk toestel heeft
              zijn eigen vangnet, zodat één kapot model alleen zichzelf meeneemt. */}
          <Suspense fallback={<FilmWacht />}>
          <FilmStart film={film} />
          {laagPlaatsingen.map((p, i) => {
            const k = actKamers.find((kk) => kk.id === p.kamer)!;
            return (
              <ToestelVangnet key={`${act}-${p.k}-${i}-${filmRonde}`}>
                <Toestel3D k={p.k} x={k.x + p.x} y={yfAct} z={k.z + p.z} aankomst={p.a} werkend={werkend} film={film} />
              </ToestelVangnet>
            );
          })}
          </Suspense>
          {droogt && <Luchtstroom3D kamers={actKamers} plaatsingen={laagPlaatsingen} yf={yfAct} film={film} />}
          {droogt && <Druppels3D kamers={actKamers} plaatsingen={laagPlaatsingen} yf={yfAct} vocht={materiaal.vocht} film={film} />}
        </>
      )}
      </group>
    </>
  );
}

const STANDAARD_MATERIAAL: Materiaal = {
  muur: "#ddd6cb", vloer: "#c9c2b6", vocht: 0, muurNat: false, vloerNat: false, parket: false, meubels: false,
};

/**
 * De 3D-woning. Zelfde props als IsoHouse; `onKlaar` meldt dat de eerste frame
 * getekend is (de SVG eronder mag dan weg) en `onFout` dat WebGL niet lukt.
 */
type IsoHouse3DProps = IsoHouseProps & { onKlaar?: () => void; onFout?: () => void };

/**
 * Een ander woningtype wordt pas getoond als de straat van dat type in de scène staat
 * (de Scene meldt dat via onStraat), en hooguit na WACHT_TYPE ms. Eerst begon de nieuwe
 * woning meteen op te bouwen in de straat van het vorige type: een half gelijkvloers met
 * zijn lichte bovenkant tussen de verkeerde buren, wat bij de eerste wissel als een witte
 * flits las. Wachten tot het bestand binnen is, volstaat niet: three.js laadt en decodeert
 * het daarna nog. Klik je snel door, dan vallen de tussenliggende types weg.
 */
const WACHT_TYPE = 2500;
function useTypeNaStraat(props: IsoHouse3DProps, reduced: boolean) {
  // The period waits for its street too: its neighbours wear that period, and the house took its
  // new colours ~0.4 s before them (Brent 04-12-2026). The key is the street's own period.
  const sleutelVan = (woning: string, p: Periode | undefined) => `${woning}|${straatPeriodeVan(woning, periodeVan(p))}`;
  const doel = sleutelVan(props.woning, props.periode);
  const [klaar, setKlaar] = useState(doel);
  const vast = useRef(props);
  if (doel === klaar) vast.current = props;
  useEffect(() => {
    if (doel === klaar) return;
    if (reduced || !heeftStraat(props.woning) || budget3D() === "geen") return setKlaar(doel);
    const t = window.setTimeout(() => setKlaar(doel), WACHT_TYPE);
    return () => window.clearTimeout(t);
  }, [doel, klaar, reduced, props.woning]);
  const onStraat = useCallback((w: string, p: Periode) => {
    if (sleutelVan(w, p) === doel) setKlaar(doel);
  }, [doel]);
  return { getoond: doel === klaar ? props : vast.current, onStraat };
}

export default function IsoHouse3D(alleProps: IsoHouse3DProps) {
  const reduced = useReducedMotion();
  const { getoond: props, onStraat } = useTypeNaStraat(alleProps, reduced);
  const { woning, verdiepingen, actief, className, onKlaar, onFout } = props;
  // The cellar is a room of its own, a storey down (kelder.ts), unless the caller planned one.
  const kamers = useMemo(() => {
    if (!props.kelder || props.kamers.some((k) => k.verdieping === KELDER)) return props.kamers;
    return [...props.kamers, kelderKamer(props.breedte ?? WONING[woning].w, WONING[woning].l)];
  }, [props.kelder, props.kamers, props.breedte, woning]);
  const taal = useTaal();
  const anim = useRef<Anim>({ o: tween(props.open ? 1 : 0), cam: tween(props.open ? 1 : 0), act: tween(actief) });
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const lagen = Math.max(1, verdiepingen);
  const act = Math.max(props.kelder ? KELDER : 0, Math.min(actief, lagen - 1));
  const actKamers = kamers.filter((k) => k.verdieping === act);

  return (
    <div
      className={`ds-iso ds-iso3d${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={
        taal === "fr"
          ? `Dessin 3D : ${woningTekst(woning, taal).label.toLowerCase()}, ${lagen} niveau${lagen === 1 ? "" : "x"}`
          : taal === "en"
          ? `3D drawing: ${woningTekst(woning, taal).label.toLowerCase()}, ${lagen} storey${lagen === 1 ? "" : "s"}`
          : `3D-tekening van een ${WONING[woning].label.toLowerCase()} met ${lagen} bouwla${lagen === 1 ? "ag" : "gen"}`
      }
    >
      <Canvas
        // het droogplan is een film (toestellen, ventilatoren, drogen): dan altijd tekenen
        frameloop={props.werkend || props.altijd ? "always" : "demand"}
        // Own layout size, not the size on screen: a parent may be scaled for a moment by an animation.
        resize={{ offsetSize: true }}
        orthographic
        shadows={{ type: PCFShadowMap }}
        dpr={[1, GSM ? 1.5 : 2]}
        camera={{ position: [60, 60, 60], near: 0.1, far: 300, zoom: 30 }}
        gl={{ antialias: true, alpha: true, toneMapping: NeutralToneMapping, preserveDrawingBuffer: false }}
        onCreated={({ gl, invalidate }) => {
          gl.localClippingEnabled = true;
          gl.setClearColor(0x000000, 0);
          // A phone drops the WebGL context when the tab goes to the background or
          // memory runs short, and hands it back shortly after. three.js calls
          // preventDefault on the loss and rebuilds everything on restore, so we
          // wait for that; only a context that stays gone means the flat drawing.
          // Falling back on the first loss turned the 3D off for good after one
          // app switch on iOS.
          let wacht = 0;
          gl.domElement.addEventListener("webglcontextlost", () => {
            meld("webgl-context", "weg, wacht op herstel");
            window.clearTimeout(wacht);
            wacht = window.setTimeout(() => {
              meld("webgl-context", "NIET hersteld");
              onFout?.();
            }, 6000);
          });
          gl.domElement.addEventListener("webglcontextrestored", () => {
            window.clearTimeout(wacht);
            meld("webgl-context", "hersteld");
            invalidate();
          });
        }}
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <Scene {...props} kamers={kamers} straatWoning={alleProps.woning} straatBreedte={alleProps.breedte} straatBasis={alleProps.basisBreedte} straatPeriodeKeuze={alleProps.periode} straatVooraf={alleProps.straatVooraf} periodesVooraf={alleProps.periodesVooraf} onStraat={onStraat} anim={anim} labels={labels} reduced={reduced} onKlaar={onKlaar} />
        </Suspense>
      </Canvas>
      <div className="ds-labels3d" aria-hidden="true">
        {(alleProps.kamerLabels ?? true) && actKamers.map((k, i) => (
          <div
            key={k.id}
            ref={(el) => { labels.current[i] = el; }}
            className={`ds-kamerlabel3d${k.soort === "circulatie" ? " ds-kamerlabel3d--gang" : ""}`}
            style={{ opacity: 0 }}
          >
            {kamerNaam(k.naam, taal).toUpperCase()}
          </div>
        ))}
      </div>
    </div>
  );
}

