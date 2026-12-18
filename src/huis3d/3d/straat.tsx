import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Box2, BufferGeometry, DoubleSide, Float32BufferAttribute, type Group, type Mesh, type MeshBasicMaterial, Matrix4, Quaternion, SRGBColorSpace, Texture, TextureLoader, Vector2, Vector3, type WebGLRenderer } from "three";
import type { Periode } from "../periode";
import { HD_BREED, HD_HOOG, HD_OMHOOG, hoekSleutel, meld, straatBeelden, straatHd, straatHoekEcht, STRAAT_BREED, STRAAT_HOOG, STRAAT_VOOR, type StraatMaat, type StraatWoning } from "./bestanden";
import type { Hoek } from "../types";
import { WONING, type Vak } from "../woning";
import { muurMinGaten } from "./geo";

/*
  The street around the house: a Blender render (scripts/simulator-3d/straat.py),
  not live geometry. Grass, a trimmed beech hedge and real trees only look real
  with scanned textures and path-traced light, which a phone cannot run live.

  It still lines up with the live house because the simulator camera is
  orthographic and looks from a fixed corner (KIJK, or one of the damp simulator's other
  three: `hoek`). Blender rendered from exactly that direction, so the picture is a flat plane
  perpendicular to the view:
  under an orthographic camera such a plane maps pixel for pixel onto the screen,
  wherever the camera pans or zooms. Two layers:

  - achter: everything, drawn first, far behind the house along the view axis.
  - voor:   only what stands in front of the house and can overlap it (car on the
            driveway, side hedge, street lamp, the right-hand neighbour of a
            terraced house); the rest of that render is transparent. Drawn last,
            without depth test, and faded out while the house is opened up, so it
            never hides the cut-open floor.
*/

// Same axes as IsoHouse3D.
const RECHTS = new Vector3(1, 0, -1).normalize();
const OP = new Vector3(-1, 2, -1).normalize();
const KIJK = new Vector3(1, 1, 1).normalize();

const BREED = STRAAT_BREED;
const HOOG = STRAAT_HOOG;

interface Props {
  woning: StraatWoning;
  w: number;
  l: number;
  /** Storeys of an apartment: the building around it has its roof edge at the unit's. */
  lagen: number;
  periode?: Periode;
  /** The sharpest size this device gets; the mini size always comes first. */
  doel: StraatMaat;
  /** 0 closed .. 1 opened up: the front layer fades with the upper floors, over the open floor only. */
  open: { current: number };
  /** Height of the cut through the open floor (yf + HC): where the visitor looks into the house. */
  snede?: number;
  /** Ceiling of the open storey (at least the ground floor's): its far walls stand up to here. */
  plafond?: number;
  /** Floor of the open storey. */
  vloer?: number;
  /**
   * The cut street for the open storey (1 = ground floor, 2 = first floor, 0 = none): the
   * two neighbours on the camera side cut level with the house's own walls, blended in as it
   * opens. Loaded once the house opens (`doorsnedeNodig`); without the picture the whole street stays.
   */
  doorsnede?: number;
  doorsnedeNodig?: boolean;
  /** 1 .. 0 while an older street picture fades out over its successor (another width). */
  zicht?: { current: number };
  /** The same for the layer behind the house, when it must stay longer: under the live street as that fades in. */
  zichtAchter?: { readonly current: number };
  /** 0 = the newest street; an older one is drawn over it while it fades. */
  orde?: number;
  /** The mini pictures are on screen: an older street may start to fade. */
  onKlaar?: () => void;
  /** De straat staat er in haar eindmaat (of de scherpe lukte niet en de mini blijft). */
  onScherp?: () => void;
  /**
   * The corner the camera looks from. A street rendered from that corner (STRAAT_HOEKEN in
   * bestanden.ts) stands as it is; otherwise the front-right picture stands in mirrored: front
   * left mirrors x about the house, back right mirrors z, back left both (a half turn, no
   * mirror). Mirrored, a semi-detached house's neighbour stood on the wrong side.
   */
  hoek?: Hoek;
  /**
   * While the camera turns to another corner: how far it has turned off `hoek` (radians round
   * the vertical). The picture turns along about its centre, so it stays square to the view and
   * lies on screen where it was, instead of sliding off sideways as a slanted plane.
   */
  draai?: { current: number };
  /** Set to `hoek`'s key (hoekSleutel) once this corner's picture is on screen. */
  hoekStaat?: { current: string };
  /**
   * Holes in the ground (the opened cellar's pit, kelder.ts). Then the picture is also laid on
   * the ground itself, at street level and writing depth, so the front garden covers the
   * cellar where it lies in front of it; without it the cellar hung over the street.
   */
  gaten?: Vak[] | null;
}

/** How far the ground with the picture on it reaches round the house. */
const GROND = 30;

/**
 * The ground at street level round `gaten`, with the picture on it: each point gets the UV of
 * where the orthographic view projects it onto the picture plane, so it shows exactly the
 * pixels behind it, and only adds depth.
 */
function grondMetBeeld(gaten: Vak[], w: number, l: number, vlak: Matrix4): BufferGeometry {
  const naarBeeld = vlak.clone().invert();
  const p = new Vector3();
  const pos: number[] = [], uv: number[] = [];
  const hoek = (x: number, z: number) => {
    p.set(x, 0.004, z);
    pos.push(p.x, p.y, p.z);
    p.applyMatrix4(naarBeeld);
    uv.push(p.x / BREED + 0.5, p.y / HOOG + 0.5);
  };
  const gat = gaten.map((g) => ({ a0: g.x0, a1: g.x1, b0: g.z0, b1: g.z1 }));
  for (const r of muurMinGaten(w / 2 - GROND, w / 2 + GROND, l / 2 - GROND, l / 2 + GROND, gat)) {
    // Two triangles facing up.
    hoek(r.a0, r.b0); hoek(r.a0, r.b1); hoek(r.a1, r.b1);
    hoek(r.a0, r.b0); hoek(r.a1, r.b1); hoek(r.a1, r.b0);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  return g;
}

/** The sharp crop (bestanden.ts: straatHd) of one street, mixed into its two layers in the shader. */
interface HdUniforms {
  uHdAchter: { value: Texture | null };
  uHdVoor: { value: Texture | null };
  /** 0 until the crop is in, then 1 over a few frames. */
  uHd: { value: number };
}
const hdUniforms = (): HdUniforms => ({ uHdAchter: { value: LEEG_TEX }, uHdVoor: { value: LEEG_TEX }, uHd: { value: 0 } });
const LEEG_TEX = new Texture();

/*
  The crop replaces the picture where its mask (the alpha of its back layer) stands: full round the
  house, soft at its edges, and none on the cars, which stay the full picture's. The front layer has an
  alpha of its own, so the two are mixed premultiplied. No sRGB step here: the textures decode
  themselves (SRGBColorSpace). The slopes are taken outside the test: inside it they are undefined on
  its edge, and the smallest mip showed there as a thin line. The crop is a bitmap, so upside down, as laadScherp explains.
*/
const HD_GLSL = `
{
  vec2 hp = (vHdUv - 0.5) * vec2(${STRAAT_BREED.toFixed(1)}, ${STRAAT_HOOG.toFixed(1)}) - vec2(0.0, ${HD_OMHOOG.toFixed(1)});
  vec2 hu = hp / vec2(${HD_BREED.toFixed(1)}, ${HD_HOOG.toFixed(1)}) + 0.5;
  vec2 hb = vec2(hu.x, 1.0 - hu.y);
  vec2 hdx = dFdx(hb), hdy = dFdy(hb);
  if (uHd > 0.0 && hu.x > 0.0 && hu.x < 1.0 && hu.y > 0.0 && hu.y < 1.0) {
    vec4 ha = textureGrad(uHdAchter, hb, hdx, hdy);
    float hm = ha.a * uHd;
    #ifdef HD_VOOR
      vec4 hv = textureGrad(uHdVoor, hb, hdx, hdy);
    #else
      vec4 hv = vec4(ha.rgb, 1.0);
    #endif
    float al = mix(sampledDiffuseColor.a, hv.a, hm);
    vec3 kl = mix(sampledDiffuseColor.rgb * sampledDiffuseColor.a, hv.rgb * hv.a, hm) / max(al, 1e-4);
    diffuseColor = vec4(diffuse * kl, opacity * al);
  }
}`;

type Shader = { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string };
/** Adds the crop to a street material's shader, right after its own picture. */
function metHd(shader: Shader, u: HdUniforms, voor: boolean) {
  Object.assign(shader.uniforms, u);
  // `uv`, not vMapUv: that one is already turned over for a bitmap.
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", "#include <common>\nvarying vec2 vHdUv;")
    .replace("#include <uv_vertex>", "#include <uv_vertex>\nvHdUv = uv;");
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>\n${voor ? "#define HD_VOOR" : ""}\nvarying vec2 vHdUv;\nuniform sampler2D uHdAchter;\nuniform sampler2D uHdVoor;\nuniform float uHd;`)
    .replace("#include <map_fragment>", `#include <map_fragment>${HD_GLSL}`);
}

const HEEL = { current: 1 };
const GEEN_BUUR: [number, number] = [0, 0];

/** Must match T in maten.ts: the outer walls stand outside 0..w and 0..l. */
const MUUR = 0.24;

/**
 * The front layer fades only where the visitor looks into the opened house. Per pixel it
 * follows the view ray (parallel to KIJK: the camera is orthographic) down to the height of
 * the cut; inside the house's outline there, the pixel shows the open floor. Elsewhere,
 * over the facade, the plinth and the street, the layer stays: a car parked beside the house
 * is closer to the camera than its side wall, and fading it left the copy in the back layer,
 * which the house then covered, as if the house stood on the car.
 */
interface VoorUniforms {
  uVaag: { value: number };
  uSnede: { value: number };
  uPlafond: { value: number };
  uVloer: { value: number };
  /** 0 over the opened cellar: there the cut test stays off (see useFrame). */
  uSnedeAan: { value: number };
  uHuis: { value: [number, number, number, number] };
  /** A neighbour against the left (x) and the right (y) side wall: 1 or 0 (woning.ts). */
  uBuur: { value: [number, number] };
  /** The view axis for this corner: KIJK mirrored like the street picture (spiegel). */
  uKijk: { value: Vector3 };
}

function voorShader(u: VoorUniforms, hd: HdUniforms) {
  return (shader: Shader) => {
    metHd(shader, hd, true);
    Object.assign(shader.uniforms, u);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWereld;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvWereld = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
varying vec3 vWereld;
uniform float uVaag;
uniform float uSnede;
uniform float uPlafond;
uniform float uVloer;
uniform float uSnedeAan;
uniform vec4 uHuis;
uniform vec2 uBuur;
uniform vec3 uKijk;`)
      .replace(HD_GLSL, `${HD_GLSL}
{
  vec3 p = vWereld - uKijk * ((vWereld.y - uSnede) / uKijk.y);
  float binnen = step(uHuis.x, p.x) * step(p.x, uHuis.y) * step(uHuis.z, p.z) * step(p.z, uHuis.w);
  binnen *= uSnedeAan;
  // The far walls of the open storey stand to its ceiling, above the cut: zoomed in on mould in a
  // top corner, or on the cellar window, the ray crosses the cut outside the house, so the test
  // above missed it and a neighbour's roof or side hid the room (Brent 04-12-2026). Two more:
  // (a) at the ceiling the ray is over the house: whatever rises above it there fades;
  // (b) at the ceiling the ray is inside a neighbour, and on its way down to the floor it passes
  //     through the house: that neighbour stands between the visitor and the room.
  // Going up a ray comes towards the camera, so a car or a hedge in front of or beside the house
  // (an open side wall: no neighbour there) is further out at the ceiling and stays.
  vec3 q = vWereld - uKijk * ((vWereld.y - uPlafond) / uKijk.y);
  float boven = step(uHuis.x, q.x) * step(q.x, uHuis.y) * step(uHuis.z, q.z) * step(q.z, uHuis.w);
  float zIn = step(uHuis.z, q.z) * step(q.z, uHuis.w);
  float buur = zIn * max(uBuur.x * step(uHuis.x - 12.0, q.x) * step(q.x, uHuis.x), uBuur.y * step(uHuis.y, q.x) * step(q.x, uHuis.y + 12.0));
  vec3 v = vWereld - uKijk * ((vWereld.y - uVloer) / uKijk.y);
  vec2 d = v.xz - q.xz;
  d = mix(d, vec2(1e-5), step(abs(d), vec2(1e-5)));
  vec2 tA = (uHuis.xz - q.xz) / d, tB = (uHuis.yw - q.xz) / d;
  vec2 lo = min(tA, tB), hi = max(tA, tB);
  float door = step(max(max(lo.x, lo.y), 0.0), min(min(hi.x, hi.y), 1.0));
  binnen = max(binnen, max(boven, buur * door));
  diffuseColor.a *= 1.0 - uVaag * binnen;
}`);
  };
}

/**
 * A sharp street picture as an ImageBitmap: decoded off the main thread, so the upload to the
 * GPU is a plain copy. Through an <img> the browser decoded the AVIF during that upload, ~110 ms
 * for the 2800 px pair in the very frame the new street appeared: the hitch in every type or period
 * switch (measured 04-12-2026). WebGL does not flip a bitmap, so the UVs do (repeat −1): unlike the
 * createImageBitmap flip option, that works in every browser that has createImageBitmap at all.
 */
async function laadScherp(url: string): Promise<Texture> {
  if (typeof createImageBitmap === "undefined") return new TextureLoader().loadAsync(url);
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  // Straight alpha, as the shaders expect: premultiplied, the soft edge of the sharp crop showed as a dark band (17-12-2026).
  const bmp = await createImageBitmap(await r.blob(), { premultiplyAlpha: "none" });
  const t = new Texture(bmp);
  t.flipY = false;
  t.repeat.set(1, -1);
  t.offset.set(0, 1);
  t.addEventListener("dispose", () => bmp.close());
  return t;
}

function zetKleur(t: Texture) {
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
}

/** Pixels to the GPU per frame: about 4 ms on a laptop. */
const STROOK_PX = 350_000;
/** One picture at a time, whoever asks: two uploads side by side would be two strips a frame. */
let rij: Promise<unknown> = Promise.resolve();
const frame = () => new Promise<void>((ok) => requestAnimationFrame(() => ok()));

/**
 * Textures to the GPU in strips, one per frame. A 2800 x 2000 picture in one go is a 60 ms frame, and
 * a corner's picture comes in right in the fastest part of the turn: that was the jerk halfway
 * (Brent, 17-12-2026). `weg` stops it; resolves to whether everything is in.
 */
function naarGpuInStroken(gl: WebGLRenderer, texs: Texture[], weg: () => boolean): Promise<boolean> {
  const werk = async () => {
    for (const t of texs) {
      await frame();
      if (weg()) return false;
      const { width: b, height: h } = t.image as { width: number; height: number };
      const strook = Math.max(16, Math.floor(STROOK_PX / b));
      if (typeof ImageBitmap === "undefined" || !(t.image instanceof ImageBitmap) || strook >= h) { gl.initTexture(t); continue; }
      // Room only, no pixels yet. The bitmap stays its source: after a lost context three uploads it whole.
      t.source.dataReady = false;
      gl.initTexture(t);
      t.source.dataReady = true;
      const bron = new Texture(t.image);
      for (let y = 0; y < h; y += strook) {
        await frame();
        if (weg()) return false;
        const eind = Math.min(h, y + strook);
        // The small sizes once, from the whole picture.
        t.generateMipmaps = eind === h;
        gl.copyTextureToTexture(bron, t, new Box2(new Vector2(0, y), new Vector2(b, eind)), new Vector2(0, y));
      }
    }
    return !weg();
  };
  const klaar = rij.then(werk);
  rij = klaar.catch(() => undefined);
  return klaar;
}

/*
  Progressive: the mini pictures (~25–90 kB per pair) come first (colour space set before the
  street mounts, so it is never drawn once washed out), so it is
  on screen within seconds on any line. The sharp ones load in the background and
  replace them when they are in; if they fail, the mini street simply stays.
*/
/**
 * Where a plane of the street picture goes for a corner: the front-right plane mirrored about
 * the house. That is also exactly where straat.py puts the camera for that corner (HOEK), so a
 * picture rendered from the corner itself (`echt`) takes the same place and orientation, only
 * without the mirror.
 */
function spiegel(p: Vector3, hoek: Hoek | undefined, w: number, l: number, echt = false): { pos: Vector3; stand: Quaternion; gespiegeld: boolean } {
  const sx = hoek?.zij === "links" ? -1 : 1, sz = hoek?.kant === "achter" ? -1 : 1;
  const m = (v: Vector3) => new Vector3(v.x * sx, v.y, v.z * sz);
  const pos = new Vector3(w / 2 + (p.x - w / 2) * sx, p.y, l / 2 + (p.z - l / 2) * sz);
  const gespiegeld = !echt && sx * sz < 0;
  // One mirror makes the basis left-handed: flip the right axis back (that is the corner's own
  // right axis, IsoHouse3D zetAssen) and let scale.x = -1 mirror the picture, if it is mirrored.
  const rechts = m(RECHTS).multiplyScalar(sx * sz);
  const stand = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(rechts, m(OP), m(KIJK)));
  return { pos, stand, gespiegeld };
}

const SLEUTEL_ACHTER = () => "straat-achter";

/**
 * The sharp crop for `urls`, loaded once the street itself is sharp: its textures and how far it
 * has blended in, as uniforms the materials share. null frees it.
 */
function useHd(urls: [string, string] | null): HdUniforms {
  const u = useMemo(hdUniforms, []);
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const sleutel = urls?.join("|") ?? "";
  useEffect(() => {
    if (!sleutel) return undefined;
    let weg = false, tex: Texture[] = [];
    Promise.allSettled(sleutel.split("|").map(laadScherp)).then((r) => {
      const t = r.flatMap((x) => (x.status === "fulfilled" ? [x.value] : []));
      if (weg || t.length < 2) return t.forEach((x) => x.dispose());
      tex = t;
      t.forEach(zetKleur);
      void naarGpuInStroken(gl, t, () => weg).then((in_) => {
        if (!in_ || weg) return;
        u.uHdAchter.value = t[0];
        u.uHdVoor.value = t[1];
        invalidate();
      });
    });
    return () => {
      weg = true;
      u.uHd.value = 0;
      u.uHdAchter.value = u.uHdVoor.value = LEEG_TEX;
      tex.forEach((t) => t.dispose());
    };
  }, [sleutel, u, gl, invalidate]);
  useFrame((_, delta) => {
    if (u.uHdAchter.value === LEEG_TEX || u.uHd.value >= 1) return;
    u.uHd.value = Math.min(1, u.uHd.value + Math.min(delta, 1 / 30) / 0.35);
    invalidate();
  });
  return u;
}

/**
 * The street, once its mini pair is in. Loaded here, not with useLoader: that suspends, and React
 * shows content that replaces a Suspense fallback no sooner than ~300 ms after it: every type or
 * period switch waited that long for a picture already in the cache (measured 04-12-2026). A
 * failed picture still throws to StraatVangnet.
 */
export default function Straat3D(props: Props) {
  const urls = straatBeelden(props.woning, props.w, "mini", props.lagen, props.periode, 0, props.hoek);
  const sleutel = urls.join("|");
  const [mini, setMini] = useState<{ sleutel: string; tex: [Texture, Texture] } | null>(null);
  const [fout, setFout] = useState<unknown>(null);
  useEffect(() => {
    let weg = false;
    Promise.all(sleutel.split("|").map(laadScherp)).then(
      (t) => {
        if (weg) return t.forEach((x) => x.dispose());
        t.forEach(zetKleur);
        setMini({ sleutel, tex: [t[0], t[1]] });
      },
      (e) => { if (!weg) setFout(e); },
    );
    return () => { weg = true; };
  }, [sleutel]);
  useEffect(() => () => mini?.tex.forEach((t) => t.dispose()), [mini]);
  if (fout) throw fout;
  if (!mini || mini.sleutel !== sleutel) return null;
  // Another corner with a render of its own is another picture: StraatBeeld mounts afresh for
  // it (null above while it loads), so its sharp pair and cut street start over.
  return <StraatBeeld {...props} mini={mini.tex} />;
}

function StraatBeeld({ woning, w, l, lagen, periode, doel, open, snede = 0, plafond = snede + 1.5, vloer = snede - 1.1, zicht = HEEL, zichtAchter = zicht, orde = 0, onKlaar, onScherp, hoek, draai, hoekStaat, gaten, mini, doorsnede: doorsnedeVraag = 0, doorsnedeNodig = false }: Props & { mini: [Texture, Texture] }) {
  const echt = straatHoekEcht(woning, w, periode, hoek);
  // A corner with a render of its own has its own cut street too (straatBeelden): the camera turns
  // to front left for damp on the right party wall, and there the left neighbour is in front.
  const doorsnede = doorsnedeVraag;
  const [scherp, setScherp] = useState<[Texture, Texture] | null>(null);
  const klaar = useRef(onKlaar);
  klaar.current = onKlaar;
  const scherpKlaar = useRef(onScherp);
  scherpKlaar.current = onScherp;
  const invalidate = useThree((s) => s.invalidate);
  const gl = useThree((s) => s.gl);

  useEffect(() => {
    meld("straat", doel === "mini" ? "mini (eind)" : "mini, scherp laden");
    invalidate();
    klaar.current?.();
    if (doel === "mini") return void scherpKlaar.current?.();
    let weg = false;
    // allSettled, geen all: lukt er maar één van de twee, dan moet die ene toch vrijgegeven
    // worden (achter op 2800 px is ~22 MB GPU-geheugen); met Promise.all bleef ze hangen.
    Promise.allSettled(straatBeelden(woning, w, doel, lagen, periode, 0, hoek).map(laadScherp)).then((r) => {
      const t = r.flatMap((x) => (x.status === "fulfilled" ? [x.value] : []));
      if (weg || t.length < 2) {
        t.forEach((x) => x.dispose());
        if (weg) return;
        const fout = r.find((x): x is PromiseRejectedResult => x.status === "rejected");
        meld("straat", `mini (scherp FOUT: ${String(fout?.reason).slice(0, 60)})`);
        return void scherpKlaar.current?.();
      }
      t.forEach(zetKleur);
      void naarGpuInStroken(gl, t, () => weg).then((in_) => {
        if (in_ && !weg) setScherp([t[0], t[1]]);
        else t.forEach((x) => x.dispose());
      });
      meld("straat", doel);
    });
    return () => {
      weg = true;
    };
  }, [mini, woning, w, lagen, periode, doel, invalidate, gl]); // eslint-disable-line react-hooks/exhaustive-deps -- hoek: a corner that changes the picture remounts this (Straat3D)

  // Free the sharp pair when the width changes or the street unmounts.
  useEffect(() => () => scherp?.forEach((t) => t.dispose()), [scherp]);
  useEffect(() => {
    if (!scherp) return;
    invalidate();
    scherpKlaar.current?.();
  }, [scherp, invalidate]);

  const [achterTex, voorTex] = scherp ?? mini;

  // The cut street (see `doorsnede`): fetched the first time the house opens on that storey, kept
  // while the street stays. A missing picture (not rendered yet for this street) just leaves it out.
  const [cut, setCut] = useState<{ n: number; tex: [Texture, Texture] } | null>(null);
  /** The storey whose cut street could not be fetched: then the whole one will have to do. */
  const [cutMist, setCutMist] = useState(0);
  const cutWil = doorsnede > 0 && doorsnedeNodig && woning !== "appartement";
  useEffect(() => {
    if (!cutWil || cut?.n === doorsnede) return;
    let weg = false;
    const maat = doel === "mini" ? "klein" : doel;
    Promise.all(straatBeelden(woning, w, maat, lagen, periode, doorsnede, hoek).map(laadScherp)).then(
      (t) => {
        if (weg) return t.forEach((x) => x.dispose());
        t.forEach(zetKleur);
        void naarGpuInStroken(gl, t, () => weg).then((in_) => {
          if (in_ && !weg) setCut({ n: doorsnede, tex: [t[0], t[1]] });
          else t.forEach((x) => x.dispose());
        });
      },
      () => { if (!weg) setCutMist(doorsnede); meld("straat", `doorsnede ${doorsnede} ontbreekt`); },
    );
    return () => { weg = true; };
  }, [cutWil, cut, doorsnede, woning, w, lagen, periode, doel, gl]); // eslint-disable-line react-hooks/exhaustive-deps -- hoek: a corner that changes the picture remounts this (Straat3D)
  useEffect(() => () => cut?.tex.forEach((t) => t.dispose()), [cut]);
  // After a turn this picture may show only once its cut street is in as well: the whole one came
  // first, and the neighbour had its roof back for a moment (Brent, 18-12-2026). Until then the
  // live street stands there, cut open already (IsoHouse3D: straatHoekStaat).
  const cutWacht = cutWil && cut?.n !== doorsnede && cutMist !== doorsnede;
  useEffect(() => {
    if (hoekStaat && !cutWacht) hoekStaat.current = hoekSleutel(hoek);
    invalidate();
  }, [hoekStaat, hoek, cutWacht, invalidate]);
  const cutRef = useRef<{ achter: Mesh | null; voor: Mesh | null }>({ achter: null, voor: null });

  // The render is centred on this ground point (straat.py: DOEL).
  const midden = useMemo(() => new Vector3(w / 2, 0, l / 2 + STRAAT_VOOR), [w, l]);
  const achter = useMemo(() => spiegel(midden.clone().addScaledVector(KIJK, -40), hoek, w, l, echt), [midden, hoek, w, l, echt]);
  const voor = useMemo(() => spiegel(midden.clone().addScaledVector(KIJK, 40), hoek, w, l, echt), [midden, hoek, w, l, echt]);
  // The pivot for `draai`: the house's vertical axis, the one the camera turns round. Everything
  // on it stays where it belongs on the picture; the rest slips with the distance from it.
  const spil = useMemo(() => new Vector3(w / 2, 0, l / 2), [w, l]);
  const draaiRef = useRef<Group>(null);
  const draaiVoorRef = useRef<Group>(null);
  const voorRef = useRef<Mesh>(null);
  const achterRef = useRef<Mesh>(null);
  const grondRef = useRef<Mesh>(null);
  const grond = useMemo(() => {
    if (!gaten?.length) return null;
    const m = new Matrix4().compose(achter.pos, achter.stand, new Vector3(achter.gespiegeld ? -1 : 1, 1, 1));
    return grondMetBeeld(gaten, w, l, m);
  }, [gaten, w, l, achter]);
  useEffect(() => () => grond?.dispose(), [grond]);

  const voorU = useMemo<VoorUniforms>(() => ({
    uVaag: { value: 0 }, uSnede: { value: 0 }, uPlafond: { value: 0 }, uVloer: { value: 0 }, uSnedeAan: { value: 1 }, uHuis: { value: [0, 0, 0, 0] }, uBuur: { value: [0, 0] }, uKijk: { value: KIJK.clone() },
  }), []);
  // The sharp crops: one for the whole street, one for the cut one. Only on a large screen with a
  // fast line (`doel` groot), and only the one that shows: each pair is ~80 MB on the GPU.
  const hdHeel = useHd(doel === "groot" && scherp !== null && !(cut && cut.n === doorsnede && doorsnedeNodig) ? straatHd(woning, w, lagen, periode, 0, hoek) : null);
  const hdCut = useHd(doel === "groot" && cut !== null && cut.n === doorsnede && doorsnedeNodig ? straatHd(woning, w, lagen, periode, doorsnede, hoek) : null);
  const voorCompile = useMemo(() => voorShader(voorU, hdHeel), [voorU, hdHeel]);
  const achterCompile = useMemo(() => (s: Shader) => metHd(s, hdHeel, false), [hdHeel]);
  const cutAchterCompile = useMemo(() => (s: Shader) => metHd(s, hdCut, false), [hdCut]);
  // The cut street shares them all but the neighbour test: its neighbour stands no higher than the
  // live house's own cut walls, so it hides nothing, and that test faded the metre of its floor
  // along the shared wall. Only over the opened cellar, below that floor, does it stay on.
  const cutU = useMemo<VoorUniforms>(() => ({ ...voorU, uBuur: { value: [0, 0] }, uHuis: { value: [0, 0, 0, 0] } }), [voorU]);
  const cutCompile = useMemo(() => voorShader(cutU, hdCut), [cutU, hdCut]);
  useEffect(() => {
    voorU.uSnede.value = snede;
    voorU.uPlafond.value = plafond;
    voorU.uVloer.value = vloer;
    voorU.uHuis.value = [-MUUR, w + MUUR, -MUUR, l + MUUR];
    // The house's own neighbours: against its left side wall (one), or both (two).
    const n = WONING[woning]?.buren ?? 0;
    voorU.uBuur.value = [n >= 1 ? 1 : 0, n === 2 ? 1 : 0];
    // The cut neighbour stays up to the shared wall's inside: faded over that wall too, the house's
    // own end of it showed as a sliver in the joint (Brent, 17-12-2026).
    cutU.uHuis.value = [n >= 1 ? 0 : -MUUR, n === 2 ? w : w + MUUR, -MUUR, l + MUUR];
    voorU.uKijk.value.set(hoek?.zij === "links" ? -1 : 1, 1, hoek?.kant === "achter" ? -1 : 1).normalize();
    invalidate();
  }, [voorU, cutU, snede, plafond, vloer, woning, w, l, hoek, invalidate]);

  useFrame(() => {
    for (const g of [draaiRef.current, draaiVoorRef.current]) if (g) g.rotation.y = draai?.current ?? 0;
    // How far the cut street is blended in: with the house's lid, so the neighbours lose their
    // upper floors and roofs together with it. Only for the storey it was cut for.
    const k = cut && cut.n === doorsnede ? open.current : 0;
    const m = voorRef.current?.material as MeshBasicMaterial | undefined;
    if (m) m.opacity = zicht.current * (1 - k);
    const ca = cutRef.current.achter, cv = cutRef.current.voor;
    if (ca) { (ca.material as MeshBasicMaterial).opacity = zichtAchter.current * k; ca.visible = k > 0.002; }
    if (cv) { (cv.material as MeshBasicMaterial).opacity = zicht.current * k; cv.visible = k > 0.002; }
    const gm = grondRef.current?.material as MeshBasicMaterial | undefined;
    if (gm) { const t = k > 0.5 && cut ? cut.tex[0] : achterTex; if (gm.map !== t) { gm.map = t; gm.needsUpdate = true; } }
    // Over the opened cellar the cut test stays off: the pit is the cellar itself, so all it
    // holds (the car, the shrubs, the lamp post) stands in front of it. The ceiling tests stay on:
    // they fade only what rises above the ground floor's ceiling, or a neighbour in the way.
    voorU.uVaag.value = 0.92 * open.current;
    voorU.uSnedeAan.value = gaten?.length ? 0 : 1;
    cutU.uBuur.value = gaten?.length ? voorU.uBuur.value : GEEN_BUUR;
    const a = achterRef.current?.material as MeshBasicMaterial | undefined;
    // Fully cut open, the cut street covers this one: gone then, or the neighbours' roofs shimmer
    // through it whenever the picture fades (every turn).
    if (a) { a.opacity = k > 0.998 ? 0 : zichtAchter.current; achterRef.current!.visible = a.opacity > 0; }
    // Only while the picture stands in full: half faded, the ground would show as a plate.
    if (grondRef.current) grondRef.current.visible = zicht.current > 0.99;
  });

  // The planes stand in a group round `spil`, which turns with the camera (`draai`).
  const pa = useMemo(() => achter.pos.clone().sub(spil), [achter, spil]);
  const pv = useMemo(() => voor.pos.clone().sub(spil), [voor, spil]);

  return (
    <>
      <group ref={draaiRef} position={spil}>
      {/* Behind everything along the view axis: the house always covers it. */}
      <mesh ref={achterRef} position={pa} quaternion={achter.stand} scale={[achter.gespiegeld ? -1 : 1, 1, 1]} renderOrder={-12 + orde}>
        <planeGeometry args={[BREED, HOOG]} />
        <meshBasicMaterial map={achterTex} transparent depthWrite={false} toneMapped={false} side={DoubleSide} onBeforeCompile={achterCompile} customProgramCacheKey={SLEUTEL_ACHTER} />
      </mesh>
      {cut && (
        <mesh ref={(o) => { cutRef.current.achter = o; }} position={pa} quaternion={achter.stand} scale={[achter.gespiegeld ? -1 : 1, 1, 1]} renderOrder={-11 + orde} visible={false}>
          <planeGeometry args={[BREED, HOOG]} />
          <meshBasicMaterial map={cut.tex[0]} transparent opacity={0} depthWrite={false} toneMapped={false} side={DoubleSide} onBeforeCompile={cutAchterCompile} customProgramCacheKey={SLEUTEL_ACHTER} />
        </mesh>
      )}
      </group>
      {grond && (
        // It casts the sun's shadow into the pit: the edge of the ground over the cellar is what makes it read as below ground.
        <mesh ref={grondRef} geometry={grond} visible={false} castShadow>
          <meshBasicMaterial map={achterTex} toneMapped={false} />
        </mesh>
      )}
      <group ref={draaiVoorRef} position={spil}>
      {/* In front of the house: no depth test, drawn last. */}
      <mesh ref={voorRef} position={pv} quaternion={voor.stand} scale={[voor.gespiegeld ? -1 : 1, 1, 1]} renderOrder={8 + orde}>
        <planeGeometry args={[BREED, HOOG]} />
        <meshBasicMaterial map={voorTex} transparent depthTest={false} depthWrite={false} toneMapped={false} side={DoubleSide} onBeforeCompile={voorCompile} />
      </mesh>
      {cut && (
        <mesh ref={(o) => { cutRef.current.voor = o; }} position={pv} quaternion={voor.stand} scale={[voor.gespiegeld ? -1 : 1, 1, 1]} renderOrder={9 + orde} visible={false}>
          <planeGeometry args={[BREED, HOOG]} />
          <meshBasicMaterial map={cut.tex[1]} transparent opacity={0} depthTest={false} depthWrite={false} toneMapped={false} side={DoubleSide} onBeforeCompile={cutCompile} />
        </mesh>
      )}
      </group>
    </>
  );
}

/**
 * A missing street picture (a width that was never rendered, a failed download) must
 * cost only the street: without this boundary the loader's error reaches the 3D
 * view's own boundary, and that falls back to the flat drawing for the whole house.
 */
export class StraatVangnet extends Component<{ children: ReactNode }, { fout: boolean }> {
  state = { fout: false };
  static getDerivedStateFromError() {
    return { fout: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("[droogsimulator] straatbeeld niet geladen:", err);
  }
  render() {
    return this.state.fout ? null : this.props.children;
  }
}
