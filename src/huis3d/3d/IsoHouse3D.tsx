import { createContext, Suspense, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  BoxGeometry,
  type BufferGeometry,
  Vector4,
  DirectionalLight,
  EdgesGeometry,
  type Group,
  type Mesh,
  LineDashedMaterial,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  type OrthographicCamera,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PMREMGenerator,
  RepeatWrapping,
  SRGBColorSpace,
  type Texture,
  TextureLoader,
  Vector3,
  MathUtils,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { BREEDTES, WONING, kamerNaam, woningTekst, type Dak, type Kamer, type Opening, type Raam, type Trap, type Woning } from "../woning";
import type { Hoek, IsoHouseProps } from "../types";
import type { Materiaal } from "../materiaal";
import { Bouwer, type Gat, muurMinGaten, type UvFn, type V3 } from "./geo";
import { MAX_BRON, type NatUniforms, luikPatch, maakNat, natPatch, openPatch, snedePatch, snedeSchaduw, snedeZijden, zetSchade } from "./nat";
import { richIn } from "./inrichting";
import Interieur, { laadInterieurVooraf, type Meubel } from "./interieur/Interieur";
import { INGERICHTE_KAMERS, vrijePlek } from "./interieur/plaatsing";
import type { Vak } from "../woning";
import { Druppels3D, FilmStart, FilmWacht, Luchtstroom3D, Toestel3D, ToestelVangnet, type Geplaatst } from "./onderdelen";
import { GEEN_PLAN, aankomst, aanVoortgang, droogStand, type Film } from "../film";
import { FH, H, HC, SLAB, T, TI, VENSTER_OP, nokHoogte } from "../maten";
import { KELDER, kelderGaten, kelderKamer } from "../kelder";
import Kelder3D from "./Kelder3D";
import { bouwOmgeving } from "./omgeving";
import { PERIODE_STIJL, periodeVan, type Periode } from "../periode";
import { useReducedMotion } from "../useReducedMotion";
import { useTaal } from "../taal";
import { TEXTUUR, budget3D, heeftStraat, meld, naRust, straatBeelden, voorlaad, type StraatWoning, GRAS_TEXTUUR } from "./bestanden";
import Straat3D, { StraatVangnet } from "./straat";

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

const REV = 0.09; // hoe diep het schrijnwerk in de muur staat
const OV = 0.35; // dakoversteek
const DUUR = 900; // ms, zoals de SVG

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
    // De onderkant van een schuin dak, gezien vanuit de kamer eronder (een doorsnede): een gepleisterde helling.
    ["dakbinnen", s("#e6e0d6", { roughness: 0.92 })],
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
function stap(tw: Tween, duur = DUUR) {
  if (tw.start < 0) tw.start = performance.now();
  const k = Math.min(1, (performance.now() - tw.start) / duur);
  const e = 1 - Math.pow(1 - k, 3);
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
}

export type { Hoek };
export const VOOR_RECHTS: Hoek = { kant: "voor", zij: "rechts" };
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
  const { woning, w, lagen, act, dak, kamers, openingen, trappen, ramen, hoek, periode } = p;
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
    for (const g of ALLE_GEVELS) {
      const gaten = gevelGaten(g, v, yf);
      const [a0, a1] = gevelSpan(g, w, l);
      for (const r of muurMinGaten(a0, a1, yf, yf + H, gaten)) gblok(b, "baksteen", g, r.a0, r.a1, -T, 0, r.b0, r.b1);
      for (const gat of gaten) {
        if (gat.soort === "raam") raam(b, g, gat.a0, gat.a1, gat.b0, gat.b1, gat.kalf, gat.stijl);
        else deur(b, b, g, gat);
      }
    }
    // De gevels van de actieve laag hebben ook een snede bovenop nodig; zie `snede`.
  };

  /** De vloerplaat van bouwlaag v: arduin plint op het gelijkvloers, baksteen erboven. */
  const plaat = (b: Bouwer, v: number, yb: number, gat?: Gat) => {
    const mat = v === 0 ? "arduin" : "baksteen";
    const stukken = gat ? muurMinGaten(-T, w + T, -T, l + T, [gat]) : [{ a0: -T, a1: w + T, b0: -T, b1: l + T }];
    for (const r of stukken) b.blok(mat, r.a0, r.a1, yb, yb + SLAB, r.b0, r.b1, { boven: "plaat" });
  };

  const geslotenLaag = (b: Bouwer, v: number) => {
    const yb = v * FH;
    plaat(b, v, yb);
    gevels(b, v, yb + SLAB);
  };

  /* ── de opengewerkte, actieve bouwlaag ── */
  const actieveLaag = (v: number) => {
    const yb = v * FH, yf = yb + SLAB;
    const laagKamers = kamers.filter((k) => k.verdieping === v);
    const laagOpeningen = openingen.filter((o) => o.verdieping === v);
    const laagTrappen = trappen.filter((t) => t.verdieping === v);
    const trapgat = laagTrappen.find((t) => !t.op);
    const gat: Gat | undefined = trapgat ? { a0: trapgat.x, a1: trapgat.x + trapgat.w, b0: trapgat.z, b1: trapgat.z + trapgat.l } : undefined;

    plaat(B.vast, v, yb, gat);
    // Vloeren per kamer, met het trapgat eruit.
    for (const k of laagKamers) {
      for (const r of muurMinGaten(k.x, k.x + k.w, k.z, k.z + k.l, gat ? [gat] : [])) {
        B.vast.quad("vloer", [r.a0, yf + 0.003, r.b0], [r.a1, yf + 0.003, r.b0], [r.a1, yf + 0.003, r.b1], [r.a0, yf + 0.003, r.b1], [0, 100, 0]);
      }
    }
    // The far facades at full height, plastered inside, with the windows you see
    // from inside: per room one window in the middle of its stretch of wall.
    for (const g of ver) {
      const gaten = gevelGaten(g, v, yf);
      // Appartement: de voordeur in de linkerwand, naar de overloop van de trappenhal.
      const zijDeur = g === "links" ? laagOpeningen.find((o) => o.soort === "voordeur" && o.as === "z" && Math.abs(o.vast) < 1e-6) : undefined;
      const deurGat = zijDeur ? { a0: zijDeur.van, a1: zijDeur.tot, b0: yf, b1: yf + 2.15, kalf: 0, stijl: false } : undefined;
      const open = deurGat ? [...gaten, deurGat] : gaten;
      const [a0, a1] = gevelSpan(g, w, l);
      for (const r of muurMinGaten(a0, a1, yf, yf + H, open)) {
        // Bovenop een stuk onder een raam ligt de vensterbank, niet de snede.
        gblok(B.vast, "baksteen", g, r.a0, r.a1, -T, 0, r.b0, r.b1, { boven: r.b1 > yf + H - 1e-4 ? "snede" : "arduin" });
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
      for (const r of muurMinGaten(0, binnenEind, yf, yf + H, open)) lijn(r.a0, r.a1, r.b0, r.b1, -T - ib, -T);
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
      for (const r of muurMinGaten(a0, a1, yf, yf + H, gaten)) gblok(B.gevel, "baksteen", g, r.a0, r.a1, -T, 0, r.b0, r.b1);
      for (const gt of gaten) {
        if (gt.soort === "raam") raam(B.gevel, g, gt.a0, gt.a1, gt.b0, gt.b1, gt.kalf, gt.stijl);
      }
      // De snede bovenop het onderste deel: donker, zoals op een bouwplan. Waar een
      // opening door de snijhoogte loopt, is er geen muur om door te snijden.
      const doorSnede = gaten.filter((gt) => gt.b0 < yf + HC && gt.b1 > yf + HC).map((gt) => ({ a0: gt.a0, a1: gt.a1, b0: 0, b1: 1 }));
      for (const r of muurMinGaten(a0, a1, 0, 1, doorSnede)) gblok(B.vast, "snede", g, r.a0, r.a1, -T, 0, yf + HC - 0.004, yf + HC);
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
  const y = lagen * FH;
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
    ], { onder: "dakbinnen", uvBoven: uvDak });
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
  // Zijn voet volgt de helling, net onder de pannen: in een doorsnede mag hij niet in de kamer hangen.
  const voet = (z: number) => yR - ((yR - yE) * Math.abs(z - mz)) / (l / 2 + T + OV) - dik + 0.02;
  const [cz0, cz1, ct] = [mz - 1.3, mz - 0.7, y + nok + 0.75];
  b.hexa("baksteen", [
    [sx, voet(cz0), cz0], [sx + 0.6, voet(cz0), cz0], [sx + 0.6, voet(cz1), cz1], [sx, voet(cz1), cz1],
    [sx, ct, cz0], [sx + 0.6, ct, cz0], [sx + 0.6, ct, cz1], [sx, ct, cz1],
  ], { onder: null, boven: null });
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
  luikPatch(set.get("plaat")!, u);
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
  const d = Math.min(dt, 0.1);
  if (!bp || bp.pts.length === 0) {
    f.t = MathUtils.damp(f.t, 0, FOCUS_SNELHEID, d);
    if (f.t < 0.002) f.t = 0;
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
  f.c.set(MathUtils.damp(f.c.x, mid.x, FOCUS_SNELHEID, d), MathUtils.damp(f.c.y, mid.y, FOCUS_SNELHEID, d), MathUtils.damp(f.c.z, mid.z, FOCUS_SNELHEID, d));
  f.ex = MathUtils.damp(f.ex, ex, FOCUS_SNELHEID, d);
  f.ey = MathUtils.damp(f.ey, ey, FOCUS_SNELHEID, d);
  f.t = MathUtils.damp(f.t, 1, FOCUS_SNELHEID, d);
  if (f.t > 0.998) f.t = 1;
  const rust = f.c.distanceTo(mid) < 0.003 && Math.abs(f.ex - ex) < 0.003 && Math.abs(f.ey - ey) < 0.003 && f.t === 1;
  if (rust) { f.c.copy(mid); f.ex = ex; f.ey = ey; }
  return !rust;
}

/** The storey's frame, moved in on the focus as far as it has sprung, kept inside the storey. */
function mengFocus(k: Kader, f: Focus, assen: Assen): Kader {
  if (f.t === 0) return k;
  const ex = Math.min(k.ex, f.ex), ey = Math.min(k.ey, f.ey);
  const klem = (x: number, m: number, e: number, h: number) => Math.min(m + e - h, Math.max(m - e + h, x));
  const cx = klem(f.c.dot(assen.rechts), k.cx, k.ex, ex), cy = klem(f.c.dot(assen.op), k.cy, k.ey, ey);
  const t = f.t * f.t * (3 - 2 * f.t);
  return { cx: k.cx + (cx - k.cx) * t, cy: k.cy + (cy - k.cy) * t, ex: k.ex + (ex - k.ex) * t, ey: k.ey + (ey - k.ey) * t };
}

/**
 * What a layer drawn on top of the house (the damp, the works) needs to know: the size,
 * the active storey and its floor height, the corner the walls are built for, how far the
 * house is opened up (0..1, read per frame) and the camera's axes (per frame, mid-turn too).
 */
export interface HuisInfo {
  woning: Woning; w: number; l: number; lagen: number; act: number; yf: number; hoek: Hoek;
  open: { readonly current: number };
  /** Where the camera moves in on, set by a layer (the damp, the works); null = the whole storey. */
  brandpunt: { current: Brandpunt | null };
  assen: Assen;
  kamers: Kamer[]; openingen: Opening[]; ramen: Raam[]; trappen: Trap[];
  /** The furniture on the active storey (empty until the interior has loaded). */
  meubels: Meubel[];
  /**
   * Een laag die zelf de camera stuurt (een shot door een gat in het dak): zijn midden in de
   * wereld en zijn halve hoogte in meter. Zolang het gezet is, glijdt het huis ernaartoe; weer op
   * null, glijdt het terug naar zijn eigen kader. De laag beweegt het vloeiend, het huis mengt alleen.
   */
  regie: { current: Regie | null };
  /**
   * Met openVanuit: hoe ver het dak opengesneden is (meter; null = volgt `open`), en de pannen die
   * ontbreken op de voorste helling van een zadeldak: (kolom, rij, aan, 0), rijen geteld vanaf de goot.
   * `vlak` is die helling (alleen lezen): z en y van de goot, sinus en cosinus van de helling.
   * `midden` verschuift het midden van de snede (null = openVanuit); `onderDak` snijdt alleen wat onder
   * de voorste helling ligt (een gat in het plafond onder het gat in het dak; de pannen blijven).
   */
  dakSnede: { straal: number | null; pannen: Vector4; vlak: Vector4; midden: { x: number; z: number } | null; onderDak: boolean;
    /**
     * Een doorsnede, zoals een poppenhuis zonder voorkant: alles voor z en boven yMin valt weg,
     * zodat het dak met zijn gat en de kamer eronder in één beeld staan. De binnenmuren staan
     * intussen op volle hoogte.
     */
    doorsnede: { z: number; yMin: number } | null };
  /** De eigen materialen van het huis (de dakpannen van deze periode, voor een pan die wegwaait). */
  materiaal: (naam: string) => MeshStandardMaterial | undefined;
  /** Laat het materiaal van een laag mee opensnijden met het dak (wat onder de pannen ligt) en met de doorsnede, zie openPatch en snedePatch. */
  snijMee: (m: MeshStandardMaterial) => void;
}
export interface Regie {
  c: Vector3; e: number;
  /**
   * Beeldhoek in graden voor een filmshot: de camera staat op dezelfde kijklijn (vanaf de
   * voorhoek) op de afstand waar `e` de halve hoogte bij `c` is. Onder 0,3° (of weggelaten) tekent
   * de eigen orthografische camera van het huis, en de twee vallen samen: bij die hoek staat de
   * perspectiefcamera een kilometer terug en is ze zo goed als parallel. Zo kan een shot vanuit het
   * isobeeld openen tot een echte vlucht erdoor, en terug versmallen zonder snede.
   */
  fov?: number;
  /** Voor een filmshot: de richting van `c` naar de camera (eenheid); weggelaten = de kijklijn van de hoek. */
  kijk?: Vector3;
  /** Gezet door het huis: het heeft helemaal overgegeven aan dit shot (pas dan een lens wijder dan parallel). */
  klaar?: boolean;
  /**
   * Meteen overnemen, zonder te mengen: voor een shot dat precies begint waar de camera al
   * staat. Mengen liet daar het eigen kader van het huis (een focus die nog bijstelt) het beeld
   * een halve seconde in en uit trekken.
   */
  meteen?: boolean;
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
interface Focus { t: number; c: Vector3; ex: number; ey: number }
const FOCUS_SNELHEID = 3.2;
export function useHuis(): HuisInfo {
  const h = useContext(HuisContext);
  if (!h) throw new Error("useHuis: only inside the 3D house");
  return h;
}

interface SceneProps extends IsoHouseProps {
  anim: MutableRefObject<Anim>; labels: MutableRefObject<(HTMLDivElement | null)[]>; reduced: boolean; onKlaar?: () => void;
  /** Het gekozen type en zijn breedte: de straat volgt die meteen, de woning pas na onStraat (zie useTypeNaStraat). */
  straatWoning?: Woning; straatBreedte?: number; onStraat?: (woning: string) => void;
}

function Scene(props: SceneProps) {
  const { woning, verdiepingen, dak, kamers, openingen = [], trappen = [], ramen = [], open, actief, plaatsingen = [], werkend = false, filmPlan = GEEN_PLAN, filmRonde = 0, anim, labels, reduced, children } = props;
  // The corner the camera turns to, and the one the walls are built for: the house is
  // rebuilt for the new corner halfway through the turn, never before it, or a full wall
  // would flash up in front of the camera (damp simulator, camera rule 3).
  const doelHoek = props.hoek ?? VOOR_RECHTS;
  const doelSleutel = `${doelHoek.kant}-${doelHoek.zij}`;
  const [hoek, setHoek] = useState<Hoek>(doelHoek);
  const draai = useRef({ az: hoekAz(doelHoek), van: hoekAz(doelHoek), naar: hoekAz(doelHoek), start: 0, doel: doelHoek, gewisseld: true });
  const assen = useMemo(() => nieuweAssen(hoekAz(doelHoek)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const straatHoek = useRef(1);
  const materiaal = props.materiaal ?? STANDAARD_MATERIAAL;
  const { l, buren } = WONING[woning];
  const w = props.breedte ?? WONING[woning].w;
  const lagen = Math.max(1, verdiepingen);
  const act = Math.max(props.kelder ? KELDER : 0, Math.min(actief, lagen - 1));
  const yfAct = act * FH + SLAB;
  const daktop = lagen * FH;
  const periode = periodeVan(props.periode);
  const nok = nokHoogte(dak, l, periode);
  const { gl, scene, camera, size } = useThree();
  const zetCamera = useThree((st) => st.set);
  // De eigen camera van het huis, bewaard ook terwijl een filmshot met de perspectiefcamera tekent.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const ortho = useMemo(() => camera as OrthographicCamera, []);
  const persp = useMemo(() => new PerspectiveCamera(30, 1, 0.05, 2000), []);
  const filmCam = useRef(false);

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

  // Vier materiaalsets: vast, vervagend, onder de snede, boven de snede.
  const nat = useMemo(maakNat, []);
  const sets = useMemo(() => {
    const vast = maakMaterialen(texturen, STANDAARD_MATERIAAL);
    const uit = {
      vast,
      vaag: afgeleid(vast, (m) => { m.transparent = true; }),
      onder: afgeleid(vast, (m) => { m.clippingPlanes = [snij.onder]; m.clipShadows = true; }),
      boven: afgeleid(vast, (m) => { m.clippingPlanes = [snij.boven]; m.clipShadows = true; m.transparent = true; }),
      // The live street: faded in only while the street picture is away (a turn, or not loaded yet).
      omgeving: afgeleid(vast, (m) => { m.transparent = true; m.opacity = 0; }),
    };
    for (const set of Object.values(uit)) natPatchSet(set, nat);
    // Wat opgetild wordt als de verdieping opengaat, kan ook vanuit één punt opengesneden worden (openVanuit).
    for (const m of [...uit.vaag.values(), ...uit.boven.values()]) openPatch(m, nat);
    // En alles van het huis kan door een doorsnede gesneden worden (dakSnede.doorsnede); de levende straat niet.
    for (const set of [uit.vast, uit.vaag, uit.onder, uit.boven]) for (const m of set.values()) snedePatch(m, nat);
    return uit;
  }, [texturen, snij, nat]);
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
  useEffect(() => {
    const st = PERIODE_STIJL[periode];
    let crepi: Texture | null = null;
    if (st.crepi) {
      crepi = texturen.pleister.clone();
      // The brick UVs are in metres: one plaster tile per 1.5 m.
      crepi.wrapS = crepi.wrapT = RepeatWrapping; crepi.repeat.set(1 / 1.5, 1 / 1.5); crepi.colorSpace = SRGBColorSpace; crepi.anisotropy = ANISO; crepi.needsUpdate = true;
    }
    for (const s of Object.values(sets)) {
      const b = s.get("baksteen")!;
      if (!b.userData.steen) b.userData.steen = b.map;
      b.color.set(st.gevel);
      b.map = crepi ?? b.userData.steen;
      b.bumpMap = b.map;
      b.bumpScale = crepi ? 0.25 : 1.2;
      b.roughness = crepi ? 0.97 : 0.92;
      b.needsUpdate = true;
      s.get("pannen")!.color.set(st.pannen).multiplyScalar(st.pannenLicht ?? 1);
      s.get("nok")!.color.set(st.nok);
      s.get("kader")!.color.set(st.kader);
      s.get("deur")!.color.set(st.deur);
    }
    // A new frame follows by itself: the scene asks for one after every render (see `invalidate` below).
    return () => { crepi?.dispose(); };
  }, [sets, texturen, periode]);

  // Omgevingslicht voor glas en zink: een neutrale studio, één keer berekend.
  useEffect(() => {
    const pm = new PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.45;
    return () => { env.dispose(); pm.dispose(); scene.environment = null; };
  }, [gl, scene]);

  const geo = useMemo(() => {
    const B = bouw({ woning, w, lagen, act, dak, kamers, openingen, trappen, ramen, hoek, periode });
    return {
      vast: B.vast.bouw(), boven: B.boven.bouw(), dak: B.dak.bouw(), gevel: B.gevel.bouw(), binnen: B.binnen.bouw(), bladen: B.bladen.bouw(),
    };
  }, [woning, w, lagen, act, dak, kamers, openingen, trappen, ramen, hoek, periode]);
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
  const gaten = useMemo(() => (props.kelder && act === KELDER ? kelderGaten(trappen, w, l, hoek) : null), [props.kelder, act, trappen, w, l, hoek]);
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
  useLayoutEffect(() => {
    const r = Math.max(w, l) + 9;
    const c = zon.shadow.camera;
    c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 1; c.far = 80;
    c.updateProjectionMatrix();
    // Zon rechtsvoor en hoog: de binnenmuren die je in een opengewerkte laag ziet
    // (achter en links) staan in het licht, en de slagschaduw valt achter de woning.
    // Rotated with the corner, so the far walls are always the lit ones.
    const rot = hoekAz(hoek) - Math.PI / 4, cr = Math.cos(rot), sn = Math.sin(rot);
    zon.position.set(w / 2 + 11 * cr + 6 * sn, 24, l / 2 - 11 * sn + 6 * cr);
    zon.target.position.set(w / 2, 0, l / 2);
    zon.target.updateMatrixWorld();
  }, [zon, w, l, hoek]);

  useEffect(() => {
    const d = draai.current;
    const naar = naarAz(d.az, hoekAz(doelHoek));
    if (reduced) {
      Object.assign(d, { az: naar, van: naar, naar, start: 0, doel: doelHoek, gewisseld: true });
      setHoek(doelHoek);
      return;
    }
    Object.assign(d, { van: d.az, naar, start: -1, doel: doelHoek, gewisseld: false });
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
  const dekSchaduwUit = useRef(false);
  const snedeSchaduwAan = useRef(false);
  const schaduwTel = useRef(0);
  // Achterkanten tekenen (voor de doorsnede) alleen als een laag het huis vanuit een punt opent.
  useEffect(() => { snedeZijden(nat, !!props.openVanuit); }, [nat, props.openVanuit]);
  const snijdt = useRef(false);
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
  const straatLagen = 1;
  // Another period has its own street (neighbours of that time): it cross-fades like another width.
  const straatPeriode: Periode = sWoning === "appartement" ? "1950-1990" : periode;
  const straatSleutel = `${sWoning}-${sW}-${straatLagen}-${straatPeriode}`;
  const [straten, setStraten] = useState<StraatLaag[]>(() =>
    heeftStraat(sWoning) ? [{ sleutel: straatSleutel, woning: sWoning, w: sW, l: sL, lagen: straatLagen, periode: straatPeriode, zicht: { current: 1 }, weg: -1, geladen: false }] : [],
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
      const nieuw: StraatLaag = terug ? { ...terug, weg: -1 } : { sleutel: straatSleutel, woning: sWoning, w: sW, l: sL, lagen: straatLagen, periode: straatPeriode, zicht: { current: 1 }, weg: -1, geladen: false };
      if (reduced || oud.some((s) => s.lagen !== straatLagen)) return [nieuw];
      // Blijven staan: wat al aan het wegvloeien is, en het laatste beeld dat er
      // echt staat. Sleep je snel over de schuif, dan vallen de tussenstanden die
      // nog laden weg; eerst hield dit het laatste beeld, ook als dat nog niet
      // geladen was, en verdween zo de zichtbare straat tot het nieuwe er was.
      const rest = oud.filter((s) => s.sleutel !== straatSleutel);
      return [...rest.filter((s) => s.weg >= 0), ...rest.filter((s) => s.weg < 0 && s.geladen).slice(-1), nieuw];
    });
  }, [straatSleutel, sWoning, sW, sL, straatLagen, straatPeriode, reduced]);
  // De mini's van de buurbreedtes, voor de oppervlakteschuif: alleen de twee naast de
  // huidige, en pas als de straat die je ziet er staat. Eerst kwamen alle negen breedtes
  // meteen mee (~650 kB op een gsm), vóór en naast de 3D en de straat zelf.
  const straatStaat = straten.some((s) => s.sleutel === straatSleutel && s.geladen);
  useEffect(() => {
    if (!straatStaat || !heeftStraat(sWoning) || budget3D() === "zuinig") return;
    const rij = BREEDTES[sWoning], i = rij.indexOf(sW);
    const buren = [rij[i - 1], rij[i + 1]].filter((b): b is number => b !== undefined);
    voorlaad(buren.flatMap((b) => straatBeelden(sWoning, b, "mini", straatLagen, straatPeriode)), "image");
  }, [straatStaat, sWoning, sW, straatLagen, straatPeriode]);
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
  // Staat de nieuwste straat er, dan mag de woning van type wisselen (useTypeNaStraat).
  const onStraat = props.onStraat;
  const bovenste = straten[straten.length - 1];
  useEffect(() => {
    if (bovenste?.geladen) onStraat?.(bovenste.woning);
  }, [bovenste, onStraat]);
  /** Laat oude straatbeelden wegvloeien; true zolang er nog een bezig is. */
  const vervaagStraten = () => {
    let bezig = false, op = false;
    for (const s of straten) {
      if (s.weg < 0) continue;
      // Ongeveer zo lang als de veer van de woning, en zacht aan beide kanten
      // (smoothstep): een uitloop alleen liet het oude beeld eerst weg-flitsen.
      const k = Math.min(1, (performance.now() - s.weg) / 700);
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
  const focus = useRef<Focus>({ t: 0, c: new Vector3(), ex: 1, ey: 1 });
  const regie = useRef<Regie | null>(null);
  /** Hoe ver de camera overgegeven heeft aan de regie van de laag (0..1), en het laatste shot om van terug te glijden. */
  const regieT = useRef(0);
  const regieLaatst = useMemo(() => ({ c: new Vector3(), e: 1 }), []);
  const dakSnede = useMemo(() => ({ straal: null as number | null, pannen: nat.pan.value, vlak: nat.vlak.value, midden: null as { x: number; z: number } | null, onderDak: false, doorsnede: null as { z: number; yMin: number } | null }), [nat]);
  // Het voorste dakvlak van een zadeldak (dakBouw): waar de goot ligt en hoe steil het is.
  useMemo(() => {
    const run = l / 2 + T + OV, h = Math.atan(nok / run);
    nat.vlak.value.set(l + T + OV, lagen * FH - 0.05, Math.sin(h), Math.cos(h));
  }, [nat, l, lagen, nok]);
  const materiaalVan = useCallback((naam: string) => sets.vast.get(naam), [sets]);
  const snijMee = useCallback((m: MeshStandardMaterial) => { openPatch(m, nat); snedePatch(m, nat); }, [nat]);
  const huisInfo = useMemo<HuisInfo>(() => ({ woning, w, l, lagen, act, yf: yfAct, hoek, open: openStand, brandpunt, assen, kamers, openingen, ramen, trappen, meubels, regie, dakSnede, materiaal: materiaalVan, snijMee }),
    [woning, w, l, lagen, act, yfAct, hoek, openStand, assen, kamers, openingen, ramen, trappen, meubels, dakSnede, materiaalVan, snijMee]);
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
    // Na twee getekende frames staat alles (texturen, schaduw) er: de SVG mag weg.
    if (frames.current < 3 && ++frames.current === 2) { props.onKlaar?.(); setGetekend(true); }
    if (import.meta.env.DEV) (window as unknown as { __sim3d?: unknown }).__sim3d = { scene, camera, info: gl.info };
    const A = anim.current;
    const o = stap(A.o), camT = stap(A.cam), camA = stap(A.act);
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
    const wNu = G.wNu;
    if (breedRef.current) breedRef.current.scale.x = wNu / w;

    // Camera: van de hele woning naar de actieve laag, zoals de viewBox in de SVG.
    // Tijdens een bouw-animatie glijdt het kader van de oude naar de nieuwe woning.
    // The turn to another corner: an eased azimuth (cubic in-out), rebuilt halfway.
    const d = draai.current;
    if (d.start < 0) d.start = performance.now();
    let draait = false;
    if (d.az !== d.naar) {
      const t = Math.min(1, (performance.now() - d.start) / (DUUR * 1.4));
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      d.az = t >= 1 ? d.naar : d.van + (d.naar - d.van) * e;
      if (t >= 0.5 && !d.gewisseld) { d.gewisseld = true; setHoek(d.doel); }
      draait = d.az !== d.naar;
    }
    zetAssen(assen, d.az);
    // The street is a picture for one corner: it fades out while the camera turns and back in
    // once it stands on the new corner (the picture swaps with the house, halfway through).
    // Ook een wijd filmshot: het beeld klopt alleen met een parallelle camera; dan de levende straat.
    const straatDoel = draait || (regie.current?.fov ?? 0) > 1.5 ? 0 : 1;
    straatHoek.current += (straatDoel - straatHoek.current) * Math.min(1, delta * 4);
    if (Math.abs(straatHoek.current - straatDoel) < 0.004) straatHoek.current = straatDoel;
    straatVol.current = straten.some((st) => st.geladen) ? straatHoek.current : 0;
    // In the opened cellar the live ground would lie over it: there the picture alone.
    const omg = act === KELDER ? 0 : 1 - straatVol.current;
    if (omgevingRef.current) omgevingRef.current.visible = omg > 0.01;
    for (const m of sets.omgeving.values()) { m.opacity = omg; m.depthWrite = omg > 0.5; }
    const doelKader = d.az === Math.PI / 4 ? dicht : dichtVoor(Math.max(w, ...BREEDTES[woning]), assen);
    const d0 = G.vanKader;
    const dk = b < 1 ? { cx: d0.cx + (doelKader.cx - d0.cx) * b, cy: d0.cy + (doelKader.cy - d0.cy) * b, ex: d0.ex + (doelKader.ex - d0.ex) * b, ey: d0.ey + (doelKader.ey - d0.ey) * b } : doelKader;
    G.kaderNu = dk;
    // In the cellar the frame reaches down to the soil under its floor.
    const opn = kader(wNu, l, Math.min(0, camA * (FH + 0.6)), camA * FH + SLAB + H + 0.4, 1.3, 0, 0, assen);
    const k0 = { cx: dk.cx + (opn.cx - dk.cx) * camT, cy: dk.cy + (opn.cy - dk.cy) * camT, ex: dk.ex + (opn.ex - dk.ex) * camT, ey: dk.ey + (opn.ey - dk.ey) * camT };
    const focusBeweegt = volgFocus(focus.current, brandpunt.current, k0, assen, delta);
    let k = mengFocus(k0, focus.current, assen);
    // Een laag die de camera stuurt: meng naar zijn shot (en terug), de zoom meetkundig zodat hij nooit schokt.
    const rg = regie.current;
    if (rg) { regieLaatst.c.copy(rg.c); regieLaatst.e = rg.e; }
    regieT.current = reduced || rg?.meteen ? (rg ? 1 : 0) : MathUtils.damp(regieT.current, rg ? 1 : 0, 5.5, Math.min(delta, 0.1));
    // Het laatste stukje meteen (de smoothstep hieronder maakt er 0,1 % van de weg van): een
    // filmshot mag zijn lens pas openen als het huis overgegeven heeft, dus dit mag geen seconden duren.
    if (Math.abs(regieT.current - (rg ? 1 : 0)) < 0.015) regieT.current = rg ? 1 : 0;
    if (rg) rg.klaar = regieT.current === 1;
    if (regieT.current > 0) {
      const s = regieT.current * regieT.current * (3 - 2 * regieT.current);
      const ry = regieLaatst.e, rx = ry * (size.width / Math.max(1, size.height));
      const rcx = regieLaatst.c.dot(assen.rechts), rcy = regieLaatst.c.dot(assen.op);
      k = { cx: k.cx + (rcx - k.cx) * s, cy: k.cy + (rcy - k.cy) * s, ex: k.ex * Math.pow(rx / k.ex, s), ey: k.ey * Math.pow(ry / k.ey, s) };
    }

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
    // Waterschade (optioneel): droogt mee met de toestellen en vloeit op het einde weg zoals hierboven.
    zetSchade(nat, props.schade?.current, droogt ? droog : 0);
    const cam = ortho;
    const doel = v.copy(assen.rechts).multiplyScalar(k.cx).addScaledVector(assen.op, k.cy);
    cam.position.copy(doel).addScaledVector(assen.kijk, 60);
    cam.up.set(0, 1, 0);
    cam.lookAt(doel);
    cam.zoom = Math.min(size.width / (2 * k.ex), size.height / (2 * k.ey));
    // Zoals R3F het bij een nieuwe maat doet, maar zelf: tijdens een filmshot is de perspectiefcamera
    // de actieve, en R3F past dan alleen die aan. Zonder dit stond het huis na een draai van de
    // telefoon midden in de dakfilm uitgerekt of samengedrukt.
    cam.left = -size.width / 2; cam.right = size.width / 2; cam.top = size.height / 2; cam.bottom = -size.height / 2;
    cam.updateProjectionMatrix();
    // Een filmshot: de perspectiefcamera op dezelfde kijklijn, op de afstand waar de halve hoogte
    // van het shot in zijn beeldhoek past. Pas als het huis helemaal overgegeven heeft.
    const shot = regieT.current === 1 && rg && (rg.fov ?? 0) >= 0.3 ? rg : null;
    if (shot) {
      const half = MathUtils.degToRad(shot.fov!) / 2, afstand = shot.e / Math.tan(half);
      persp.position.copy(shot.c).addScaledVector(shot.kijk ?? assen.kijk, afstand);
      persp.up.set(0, 1, 0);
      persp.lookAt(shot.c);
      persp.fov = shot.fov!;
      persp.aspect = size.width / Math.max(1, size.height);
      // Near en far rond het huis: een kilometer terug zou de diepte anders uitsmeren.
      persp.near = afstand > 80 ? afstand - 60 : 0.02;
      persp.far = afstand + 120;
      persp.updateProjectionMatrix();
    }
    if (!!shot !== filmCam.current) {
      filmCam.current = !!shot;
      zetCamera({ camera: shot ? persp : ortho });
    }

    // Deksel eraf: de lagen erboven en het dak tillen en vervagen. Of, met openVanuit, ze blijven
    // liggen en worden vanuit dat punt in een groeiende cirkel weggesneden (de waterschade door het dak).
    // Alleen een opening die zo begon, snijdt: sluit het huis na een andere opening, dan tilt het gewoon terug.
    // Zonder openVanuit snijdt het nooit, ook niet als het terugkomt terwijl het huis nog dichtgaat:
    // een vergrendeling die van een eerdere snede bleef staan, scheurde het sluitende dak open met een witte rand (lek → dak).
    if (o <= 0.001 || !props.openVanuit) snijdt.current = o <= 0.001 && !!props.openVanuit;
    const vanuit = snijdt.current ? props.openVanuit : null;
    const lift = vanuit ? 0 : (H + 3) * o;
    if (vanuit && o > 0.001 && (o < 0.999 || (dakSnede.straal !== null && dakSnede.straal < 50))) {
      const rMax = Math.hypot(Math.max(vanuit.x, wNu - vanuit.x), Math.max(vanuit.z, l - vanuit.z)) + 2.5;
      // Eerst snel open rond het gat, dan rustig uitlopend naar de randen.
      const r = 0.25 + rMax * Math.pow(o, 1.25);
      // De laag mag de snede tegenhouden (ze opent als de camera door het gat gaat); nooit wijder dan `open` toelaat.
      const m = dakSnede.midden ?? vanuit;
      nat.gat.value.set(m.x, m.z, dakSnede.straal === null ? r : Math.min(r, dakSnede.straal), dakSnede.onderDak ? -1 : 1e4);
    } else nat.gat.value.w = 0;
    const ds = vanuit ? dakSnede.doorsnede : null;
    if (ds) nat.snede.value.set(ds.z, ds.yMin, 1, 0); else nat.snede.value.z = 0;
    const dekZicht = vanuit ? (o < 0.999 || (dakSnede.straal !== null && dakSnede.straal < 50) || ds ? 1 : 0) : zicht;
    // Het opengesneden dak werpt geen schaduw meer: anders lag de kamer eronder in het donker tot het weg was.
    // Zolang het uit staat, om de halve seconde opnieuw: wat intussen bijkomt (een nieuw dakdeel)
    // moet ook uit. Wie zo uitging, krijgt zijn schaduw terug; de rest blijft zoals het was.
    const schaduwUit = !!vanuit && o > 0.001;
    schaduwTel.current++;
    if (schaduwUit !== dekSchaduwUit.current || (schaduwUit && schaduwTel.current % 30 === 0)) {
      dekSchaduwUit.current = schaduwUit;
      for (const g of [bovenRef.current, dakRef.current]) g?.traverse((x) => {
        const me = x as Mesh;
        if (!me.isMesh) return;
        if (schaduwUit) {
          if (me.userData.schaduw === undefined) { me.userData.schaduw = me.castShadow; me.castShadow = false; }
        } else if (me.userData.schaduw !== undefined) { me.castShadow = me.userData.schaduw; delete me.userData.schaduw; }
      });
    }
    // In de doorsnede werpt ook wat weggesneden is geen schaduw meer (nat.ts, snedeSchaduw); ook
    // dat om de halve seconde opnieuw, voor meubels die later inladen.
    const snedeAan = !!ds;
    if (snedeAan !== snedeSchaduwAan.current || (snedeAan && schaduwTel.current % 30 === 0)) {
      snedeSchaduwAan.current = snedeAan;
      snedeSchaduw(breedRef.current, nat, snedeAan);
    }
    // Lagen erboven: geschaald vanaf hun vloer, van de oude naar de nieuwe hoogte.
    const nNu = lagen - act - 1, nVan = Math.max(0, G.vanLagen - act - 1);
    const s0 = nNu > 0 ? Math.max(0.02, nVan / nNu) : 1;
    const s = s0 + (1 - s0) * b;
    const y0 = (act + 1) * FH;
    if (bovenRef.current) {
      bovenRef.current.scale.y = s;
      bovenRef.current.position.y = lift + y0 * (1 - s);
      bovenRef.current.visible = dekZicht > 0.01;
    }
    // Dak: rijdt van de oude dakhoogte naar de nieuwe met een sprongetje, of valt
    // er van boven op als het een ander dak is (bij een ander woningtype rijdt het mee).
    const rit = (G.vanLagen - lagen) * FH * (1 - b);
    const sprong = G.nieuwDak ? 6 * Math.pow(1 - b, 2) : Math.sin(Math.PI * b) * 1.4 * (G.vanLagen !== lagen && !G.typeWissel ? 1 : 0);
    if (dakRef.current) { dakRef.current.position.y = lift * 1.3 + rit + sprong; dakRef.current.visible = dekZicht > 0.01; }
    const nuTransparant = dekZicht < 0.999;
    for (const m of vaagMats) {
      m.opacity = dekZicht;
      // A faded wall must stop writing depth: at opacity 0 it was still there for the depth test,
      // and hid the damp band and the smell in the rooms behind the cut front wall (Brent, 24-11-2026).
      m.depthWrite = dekZicht > 0.98;
      if (nuTransparant !== transparant.current) { m.transparent = nuTransparant; m.needsUpdate = true; }
    }
    transparant.current = nuTransparant;
    spook.vlak.opacity = 0.035 * zicht;
    spook.lijn.opacity = 0.6 * zicht;

    // Binnenwanden zakken tot de snijhoogte, deurbladen met hen mee.
    // Nieuwe kamers: wanden, deuren en inrichting groeien uit de vloer.
    // In een doorsnede staan ze op volle hoogte: daar ligt het dak erop, en kijk je van opzij de kamer in.
    const wandZicht = ds ? 1 : zicht;
    zichtRef.current = wandZicht;
    const wandH = (HC + (H - HC) * wandZicht) * Math.max(0.001, wg);
    if (binnenRef.current) binnenRef.current.scale.y = wandH / H;
    if (bladenRef.current) bladenRef.current.scale.y = Math.min(2.05, wandH) / 2.05;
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
      v.copy(p).project(filmCam.current ? persp : cam);
      const x = ((v.x + 1) / 2) * size.width, y = ((1 - v.y) / 2) * size.height;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      // Onder een dak dat er nog op ligt (vanuit een punt opengesneden), wachten de kamernamen.
      el.style.opacity = String(o * wg * (vanuit && dekZicht > 0 ? 0 : 1));
    });

    const beweegt = focusBeweegt || vervaagStraten() || draait || (straatHoek.current !== 0 && straatHoek.current !== 1) || G.wNu !== w || [A.o, A.cam, A.act, G.bouw, G.wand].some((tw) => tw.start < 0 || tw.nu !== tw.naar);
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
              woning={st.woning} w={st.w} l={st.l} lagen={st.lagen} periode={st.periode} doel={budget3D() === "zuinig" ? "mini" : GSM ? "klein" : "groot"}
              open={openStand} snede={yfAct + HC} zicht={{ get current() { return st.zicht.current * straatHoek.current; } }} orde={straten.length - 1 - i} onKlaar={() => straatKlaar(st.sleutel)} hoek={hoek} gaten={gaten}
            />
          </Suspense>
        </StraatVangnet>
      ))}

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
          <Kelder3D w={w} l={l} hoek={hoek} trappen={trappen} straat={straatVol} />
        </Suspense>
      )}
      <Meshes geos={geo.vast} mats={sets.vast} />
      {/* voor- en zijgevel staan aan de zonkant: hun schaduw valt alleen naar binnen, als een band over de vloer */}
      <Meshes geos={geo.gevel} mats={sets.onder} schaduw={false} />
      <Meshes geos={geo.gevel} mats={sets.boven} schaduw={false} />
      <group ref={binnenRef} position={[0, yfAct, 0]}>
        {/* binnenwanden en deuren werpen geen schaduw: in een opengewerkte laag lazen die als vlekken op de vloer */}
        <Meshes geos={geo.binnen} mats={sets.vast} schaduw={false} />
      </group>
      <group ref={bladenRef} position={[0, yfAct, 0]}>
        <Meshes geos={geo.bladen} mats={sets.vast} schaduw={false} />
      </group>
      <group ref={bovenRef}>
        <Meshes geos={geo.boven} mats={sets.vaag} />
      </group>
      <group ref={dakRef}>
        <Meshes geos={geo.dak} mats={sets.vaag} />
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
  const [klaarType, setKlaarType] = useState(props.woning);
  const vast = useRef(props);
  if (props.woning === klaarType) vast.current = props;
  const doel = props.woning;
  useEffect(() => {
    if (doel === klaarType) return;
    if (reduced || !heeftStraat(doel) || budget3D() === "geen") return setKlaarType(doel);
    const t = window.setTimeout(() => setKlaarType(doel), WACHT_TYPE);
    return () => window.clearTimeout(t);
  }, [doel, klaarType, reduced]);
  const onStraat = useCallback((w: string) => {
    if (w === doel) setKlaarType(doel);
  }, [doel]);
  return { getoond: props.woning === klaarType ? props : vast.current, onStraat };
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
          <Scene {...props} kamers={kamers} straatWoning={alleProps.woning} straatBreedte={alleProps.breedte} onStraat={onStraat} anim={anim} labels={labels} reduced={reduced} onKlaar={onKlaar} />
        </Suspense>
      </Canvas>
      <div className="ds-labels3d" aria-hidden="true">
        {actKamers.map((k, i) => (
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

