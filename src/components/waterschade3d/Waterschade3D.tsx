import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  type Camera,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Path,
  PlaneGeometry,
  Raycaster,
  CatmullRomCurve3,
  CylinderGeometry,
  Color,
  type Group,
  type InstancedMesh,
  type Material,
  type Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  MathUtils,
  type OrthographicCamera,
  type PerspectiveCamera,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  Shape,
  ShapeGeometry,
  type Sprite,
  SpriteMaterial,
  type Texture,
  TextureLoader,
  TubeGeometry,
  Vector2,
  Vector3,
  Vector4,
} from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { stuit } from "@/huis3d/film";
import { FH, H, HC, nokHoogte } from "@/huis3d/maten";
import { WONING } from "@/huis3d/woning";
import type { Brandpunt } from "@/huis3d/3d/IsoHouse3D";
import type { Schade } from "@/huis3d/types";
import { useReducedMotion } from "@/huis3d/useReducedMotion";
import { POMP_DUUR, type WsBeeld } from "@/components/simulator/waterschadeBeeld";

/*
  Waterschade in het 3D-huis: een laag bovenop de woning (children van IsoHouse3D), in de
  coördinaten van het huis. De pagina zegt wat er te zien is (WsBeeld, waterschadeBeeld.ts);
  deze laag speelt het af en schrijft elke frame de schade in `schade`, die het huis in zijn
  muren en vloeren tekent (nat.ts).

  Wat erin zit, in de volgorde van het verhaal:
    regen       strepen over de hele straat en spatjes voor de woning (dak of regen)
    vloed       bruin water dat in de voortuin en op de straat stijgt (overstroming)
    brand       rook boven het dak en een straal bluswater naar een raam (bluswater)
    druppels    water dat van het plafond druppelt en in een plas spat (lek, plafond)
    plas        het wateroppervlak op de open vloer: een plas of een laag staand water
    pomp        bij staand water eerst een dompelpomp met slang naar buiten, het peil zakt
  De toestellen en het drogen zelf zijn die van het huis (plaatsingen en film).

  Het wateroppervlak is een vlak met een normal map uit Blender (scripts/simulator-3d/
  waterschade.py), twee keer bemonsterd met een andere schaal en richting, zodat de
  rimpels niet als één tegel over de vloer schuiven. Het weerkaatst de omgeving van het
  huis (RoomEnvironment) en de zon.
*/

const NORMAAL = "/simulator/3d/water-normaal.webp";
const POMP = "/simulator/3d/pomp.glb";
const LEIDING = "/simulator/3d/leiding.glb";
/** Moet overeenkomen met de dakregels in IsoHouse3D (dakBouw): buitenmuur en oversteek. */
const T = 0.24, OV = 0.35;

/** Hoe snel de schade groeit: het water loopt uit, het vocht trekt traag op. */
const UITLOOP = 1.6; // m/s
const OPTREK = 0.22; // m/s

const dummy = new Object3D();
/** Deterministisch "willekeurig": dezelfde regen bij elke render, geen Math.random. */
const vast = (i: number, z: number) => {
  const s = Math.sin(i * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
const klem = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const zacht = (u: number) => { const x = klem(u); return x * x * x * (x * (x * 6 - 15) + 10); };
const naar = (nu: number, doel: number, max: number) => (Math.abs(doel - nu) <= max ? doel : nu + Math.sign(doel - nu) * max);

/* ─────────────────────────── wateroppervlak ─────────────────────────── */

interface WaterUniforms {
  uTijd: { value: number };
  /** zichtbaar binnen een rafelige cirkel (x, z, straal) en een rechthoek met zachte rand (x0, z0, x1, z1) */
  uCirkel: { value: Vector4 };
  uVak: { value: Vector4 };
  /** x: hoe sterk de schuimrand aan het front is; y: hoe diep het water is (0..1; negatief = niet tinten) */
  uSchuim: { value: Vector2 };
  /** Een tweede rechthoek (x0, z0, x1, z1), opgeteld bij uVak; leeg = x0 > x1. */
  uVak2: { value: Vector4 };
  /** Een vloedgolf: water alleen waar z groter is dan dit, met schuim aan die rand. */
  uFront: { value: number };
  /** Een derde rechthoek, zoals uVak2. */
  uVak3: { value: Vector4 };
  /** Stroming (m/s in x, z): de rimpels drijven mee, en slib tekent troebele wolken. */
  uStroom: { value: Vector2 };
  /**
   * Hoe ver de regen de grond heeft doen vollopen (0..1; negatief = overal water): eerst plassen
   * in de laagste plekken van de straat, die groeien en samenvloeien; de tuinen liggen hoger.
   */
  uPlas: { value: number };
  /** Schuim aan de rand van de cirkel (uCirkel), terwijl het water uitloopt (0..1). */
  uRandSchuim: { value: number };
}

function waterMateriaal(normaal: Texture, kleur: string, dekking: number) {
  const m = new MeshStandardMaterial({
    color: new Color(kleur), transparent: true, opacity: dekking, roughness: 0.05, metalness: 0.05,
    normalMap: normaal, normalScale: new Vector2(1.1, 1.1), depthWrite: false, envMapIntensity: 2.2,
  });
  const u: WaterUniforms = { uTijd: { value: 0 }, uCirkel: { value: new Vector4(0, 0, 1e3, 0) }, uVak: { value: new Vector4(-1e3, -1e3, 1e3, 1e3) }, uSchuim: { value: new Vector2(0, -1) }, uVak2: { value: new Vector4(1, 0, -1, 0) }, uFront: { value: -1e3 }, uVak3: { value: new Vector4(1, 0, -1, 0) }, uStroom: { value: new Vector2(0, 0) }, uPlas: { value: -1 }, uRandSchuim: { value: 0 } };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = "varying vec3 vWaterPos;\n" + sh.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n  vWaterPos = (modelMatrix * vec4(transformed, 1.0)).xyz;",
    );
    sh.fragmentShader = /* glsl */ `
uniform float uTijd;
uniform vec4 uCirkel;
uniform vec4 uVak;
uniform vec2 uSchuim;
uniform vec4 uVak2;
uniform float uFront;
uniform vec4 uVak3;
uniform vec2 uStroom;
uniform float uPlas;
uniform float uRandSchuim;
varying vec3 vWaterPos;
float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x), mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
` + sh.fragmentShader
      .replace(
        "#include <normal_fragment_maps>",
        // Twee bemonsteringen in wereldcoördinaten (de vloer is meters breed, de uv's niet),
        // samengeteld als twee golfvelden. Het vlak ligt plat: tangent x = wereld x, y = -z.
        `vec3 w1 = texture2D(normalMap, (vWaterPos.xz + uStroom * uTijd) / 1.5 + vec2(uTijd * 0.045, uTijd * 0.028)).xyz * 2.0 - 1.0;
  vec3 w2 = texture2D(normalMap, (vWaterPos.xz + uStroom * uTijd * 1.3) / 0.8 + vec2(-uTijd * 0.035, uTijd * 0.05)).xyz * 2.0 - 1.0;
  vec2 wxy = (w1.xy + w2.xy) * normalScale;
  vec3 wn = normalize(vec3(wxy.x, 1.0, -wxy.y));
  normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`,
      )
      .replace(
        "#include <alphamap_fragment>",
        `#include <alphamap_fragment>
  float wRand = (wNoise(vWaterPos.xz * 1.6) - 0.5) * 0.5 + (wNoise(vWaterPos.xz * 5.0) - 0.5) * 0.18;
  float wC = 1.0 - smoothstep(uCirkel.z - 0.2, uCirkel.z + 0.05, length(vWaterPos.xz - uCirkel.xy) + wRand);
  vec2 wIn = min(vWaterPos.xz - uVak.xy, uVak.zw - vWaterPos.xz) + wRand * 1.5;
  float wV = smoothstep(0.0, 1.4, min(wIn.x, wIn.y));
  float wStraat = 0.0;
  if (uVak2.x < uVak2.z) {
    vec2 wIn2 = min(vWaterPos.xz - uVak2.xy, uVak2.zw - vWaterPos.xz) + wRand * 1.5;
    wStraat = smoothstep(0.0, 1.4, min(wIn2.x, wIn2.y));
    wV = max(wV, wStraat);
  }
  if (uVak3.x < uVak3.z) {
    vec2 wIn3 = min(vWaterPos.xz - uVak3.xy, uVak3.zw - vWaterPos.xz) + wRand * 1.5;
    wV = max(wV, smoothstep(0.0, 1.4, min(wIn3.x, wIn3.y)));
  }
  float wRect = wV;
  if (uPlas >= 0.0) {
    // Laagtes in de grond: waar de ruis laag is, staat het eerst water. De straat ligt lager
    // dan de tuinen en loopt dus eerst vol.
    float wGrond = wNoise(vWaterPos.xz * 0.45) * 0.65 + wNoise(vWaterPos.xz * 1.4 + 7.0) * 0.35 + (1.0 - wStraat) * 0.22;
    wV *= 1.0 - smoothstep(uPlas * 1.3 - 0.07, uPlas * 1.3 + 0.02, wGrond);
  }
  float wRandZ = vWaterPos.z - uFront + wRand * 1.5;
  wV *= smoothstep(0.0, 1.4, wRandZ);
  // Aan de rand van een plas is het water dun: doorzichtiger.
  diffuseColor.a *= wC * wV * mix(0.55, 1.0, smoothstep(0.0, 0.5, uCirkel.z - length(vWaterPos.xz - uCirkel.xy)));
  // Ondiep water is doorzichtig en lichter, diep water troebel en donker.
  if (uSchuim.y >= 0.0) {
    diffuseColor.rgb *= mix(1.3, 0.8, uSchuim.y);
    // Slib: grote, trage wolken lichter en okerkleuriger water die met de stroom meedrijven.
    vec2 wSp = (vWaterPos.xz + uStroom * uTijd * 0.6) * 0.22;
    float wSed = wNoise(wSp) * 0.65 + wNoise(wSp * 2.7 + 3.1) * 0.35;
    diffuseColor.rgb *= mix(vec3(0.86, 0.88, 0.9), vec3(1.14, 1.06, 0.88), smoothstep(0.25, 0.8, wSed));
  }
  // Een vloedgolf: aan het front een rafelige band schuim die met het water meeschuift.
  float wBand = smoothstep(0.05, 0.35, wRandZ) * (1.0 - smoothstep(0.45, 1.0, wRandZ));
  float wVlok = smoothstep(0.35, 0.7, wNoise(vWaterPos.xz * 6.0 + vec2(0.0, uTijd * 0.8)) * 0.7 + wNoise(vWaterPos.xz * 17.0) * 0.5);
  float wS = uSchuim.x * wBand * wVlok * wRect * wC;
  // Een plas die uitloopt: een dunne, rafelige lijn schuim en vuil aan de voorste rand.
  if (uRandSchuim > 0.0) {
    float wD = uCirkel.z - (length(vWaterPos.xz - uCirkel.xy) + wRand);
    float wRb = smoothstep(0.0, 0.08, wD) * (1.0 - smoothstep(0.1, 0.32, wD));
    wS = max(wS, uRandSchuim * wRb * (0.45 + 0.55 * wVlok));
  }
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.9, 0.82), wS);
  diffuseColor.a = max(diffuseColor.a, wS * 0.9 * smoothstep(0.0, 0.2, wRandZ) * wRect);`,
      )
      .replace(
        "#include <opaque_fragment>",
        // Water leest als water door wat het weerkaatst: onder een schuine blik meer lucht dan
        // bodem (fresnel), en waar een rimpeltje de zon naar de camera kaatst een glinstering.
        // De camera is orthografisch: de kijkrichting is overal (0, 0, 1) in view space.
        `// Wereldruimte: de camera kijkt langs -(1, 1, 1). De weerkaatste straal raakt een lucht die
  // naar boven lichter wordt; elk rimpeltje kantelt hem, en dat contrast maakt het water.
  vec3 wK = normalize(vec3(1.0));
  vec3 wR = reflect(-wK, wn);
  vec3 wLucht = mix(vec3(0.55, 0.62, 0.68), vec3(0.95, 0.97, 0.99), smoothstep(0.45, 0.85, wR.y));
  // Weinig weerkaatsing waar het water vlak ligt (daar zie je de bodem, donker), veel waar
  // een rimpel naar de lucht kantelt: lichte, bewegende vegen.
  float wF = 0.06 + 0.8 * smoothstep(0.66, 0.8, wR.y);
  outgoingLight = outgoingLight * (1.0 - wF) + wLucht * wF;
  // Glinsteringen: een zon schuin achter de woning, zodat alleen gekantelde rimpels hem naar
  // de camera kaatsen (een vlakke plas zou in zijn geheel oplichten).
  float wGlans = pow(max(0.0, dot(wR, normalize(vec3(-0.55, 1.0, -0.85)))), 140.0);
  outgoingLight += vec3(1.0, 0.97, 0.9) * wGlans * 3.0;
  diffuseColor.a = clamp(diffuseColor.a + wF * 0.45 + wGlans, 0.0, 1.0);
  #include <opaque_fragment>`,
      );
  };
  m.customProgramCacheKey = () => "ws-water9";
  return { m, u };
}

function useNormaal(): Texture {
  const tex = useLoader(TextureLoader, NORMAAL);
  return useMemo(() => {
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [tex]);
}

/** Het water op de open vloer: een plas rond de bron, of een laag staand water over de hele vloer. */
/** Waar het water op de vloer staat: een cirkel (midden en straal); een grote straal = de hele vloer. */
interface PlasVorm { x: number; z: number; r: number }

function Plas({ beeld, peil, vorm }: { beeld: WsBeeld; peil: MutableRefObject<number>; vorm: MutableRefObject<PlasVorm> }) {
  const huis = useHuis();
  const normaal = useNormaal();
  // Bluswater is grauw van het roet en de as, en ligt dik genoeg op de zwarte vloer om te glanzen.
  const vuil = beeld.oorzaak === "overstroming" ? "#6b5636" : beeld.oorzaak === "bluswater" ? "#3b4146" : "#163242";
  const basis = beeld.oorzaak === "overstroming" ? 0.74 : beeld.oorzaak === "bluswater" ? 0.6 : 0.34;
  const { m, u } = useMemo(() => waterMateriaal(normaal, vuil, basis), [normaal, vuil, basis]);
  const vorigeR = useRef(0);
  const randSchuim = useRef(0);
  useEffect(() => () => m.dispose(), [m]);
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }, dt) => {
    const mesh = ref.current;
    if (!mesh) return;
    // Bluswater staat stil: het vuur is uit, er komt niets meer bij. Alleen een trage rimpeling.
    u.uTijd.value = clock.elapsedTime * (beeld.oorzaak === "bluswater" ? 0.25 : 1);
    const v = vorm.current;
    // Loopt de plas uit (de straal groeit), dan schuimt de rand; ligt ze stil, dan niet.
    const groei = dt > 0 ? (v.r - vorigeR.current) / dt : 0;
    vorigeR.current = v.r;
    randSchuim.current = naar(randSchuim.current, groei > 0.15 && v.r < 15 ? 0.9 : 0, dt * 2.5);
    u.uRandSchuim.value = randSchuim.current;
    // Staand water (een laag over de vloer) glanst meer dan een natte plek.
    m.opacity = basis + 0.25 * klem(peil.current / 0.03);
    mesh.visible = v.r > 0.05 && huis.act === beeld.open;
    mesh.position.y = huis.yf + Math.max(0.006, peil.current);
    u.uCirkel.value.set(v.x, v.z, v.r, 0);
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[huis.w / 2, huis.yf, huis.l / 2]} material={m} renderOrder={2} visible={false}>
      <planeGeometry args={[huis.w, huis.l]} />
    </mesh>
  );
}

/** Hoe hoog het water op straat komt (m): 20 cm boven de vloer van het gelijkvloers (0,30 m). */
const VLOED_TOP = 0.5;

/** Een rafelige band schuim, wit op doorzichtig; herhaalt in de lengte. */
function schuimTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 32;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 90; i++) {
    const x = vast(i, 41) * 256, y = 16 + (vast(i, 42) - 0.5) * 14, r = 3 + vast(i, 43) * 9;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.35 + vast(i, 44) * 0.5;
    gr.addColorStop(0, `rgba(255,255,255,${a})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    for (const dx of [-256, 0, 256]) { g.save(); g.translate(dx, 0); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
  }
  const t = new CanvasTexture(c);
  t.wrapS = RepeatWrapping;
  return t;
}

/** Een verticale overgang: onderaan vol, bovenaan zacht weg (de natte band op de gevel). */
function bandTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 4; c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 64, 0, 0);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.7, "rgba(255,255,255,0.85)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 4, 64);
  return new CanvasTexture(c);
}

const DRIJF_KLEUREN = ["#4d5a2c", "#6b5a37", "#8a7a52", "#3f4a26"];

/** straat.py: de strook naast een halfopen of open woning (ZIJ), en de hoogte van een buurhuis. */
const ZIJ = 3.6;

interface Rondom {
  /** Rechthoek rond de woning waar het water komt (x0, z0, x1, z1): zijstrook en achtertuin. */
  vak: Vector4;
  /** Wat niet onder water staat langs x: de woning en de huizen ertegen (z van -T tot l + T). */
  gat: [number, number];
  /** Dozen die alleen diepte schrijven (x0, x1, y0, y1, z0, z1), zodat het water erachter verdwijnt. */
  blokken: [number, number, number, number, number, number][];
  /** Het zadeldak van het buurhuis rechts: x0, x1, z0, z1 (met oversteek), goot- en nokhoogte. */
  dak: [number, number, number, number, number, number] | null;
}

/**
 * Wat er rond de woning staat (scripts/simulator-3d/straat.py: omgeving, rij, kavel): het
 * buurhuis rechts, de tuinschermen en de poorten naast het huis. Die staan in het straatbeeld,
 * een plat beeld zonder diepte, dichter bij de camera dan de zijstrook en de achtertuin. Zonder
 * hun diepte schilderde het water over hun gevel en planken. Alleen de standaardbreedte van de
 * buren telt (W0): zo staan ze bij elke breedte van de live woning op dezelfde plek.
 */
function rondom(woning: string, w: number, l: number): Rondom | null {
  const W0 = WONING[woning as keyof typeof WONING].w;
  const buren = WONING[woning as keyof typeof WONING].buren;
  if (woning === "appartement") return null;
  const F = l + T, poort = 1 - T, achter = -T - 5;
  const h = 2 * FH, nok = nokHoogte("zadeldak", l);
  const scherm = { x: (x0: number, x1: number, z: number) => [x0, x1, 0, 1.85, z - 0.05, z + 0.05] as Rondom["blokken"][number],
    z: (x: number, z0: number, z1: number) => [x - 0.05, x + 0.05, 0, 1.85, z0, z1] as Rondom["blokken"][number] };
  const huisDak = (hx0: number, hx1: number, ovL: number, ovR: number): Rondom["dak"] => [hx0 - ovL, hx1 + ovR, -T - OV, F + OV, h - 0.05, h + nok];
  if (buren === 1) {
    const lot1 = w + T + ZIJ, hx0 = lot1 + ZIJ, hx1 = hx0 + W0 + 0.5 + 2 * T;
    return {
      vak: new Vector4(-T - 1.2, -T - 5.5, lot1 + ZIJ - 0.2, F + 1),
      gat: [-T - (W0 + 2 * T), w + T],
      blokken: [[hx0, hx1, 0, h, -T, F], scherm.z(lot1, achter, poort), scherm.x(w + T, lot1, poort), scherm.x(lot1, hx0, poort), scherm.z(-T, achter, -T)],
      dak: huisDak(hx0, hx1, 0.15, 0),
    };
  }
  if (buren === 0) {
    const lo = -T - 3, hi = w + T + ZIJ, hx0 = hi + 3, hx1 = hx0 + W0 + 0.5 + 2 * T;
    return {
      vak: new Vector4(lo - 1.2, -T - 5.5, hx0 - 0.2, F + 1),
      gat: [-T, w + T],
      blokken: [[hx0, hx1, 0, h, -T, F], scherm.z(hi, achter, poort), scherm.z(lo, achter, poort), scherm.x(lo, -T, poort), scherm.x(w + T, hi, poort), scherm.x(hi, hx0, poort)],
      dak: huisDak(hx0, hx1, 0.15, 0.15),
    };
  }
  // Een rijwoning: alleen de achtertuin, tussen de schermen naar de buren.
  const hx0 = w + T, hx1 = hx0 + W0 + 0.5 + 2 * T;
  return {
    vak: new Vector4(-T - 1.2, -T - 5.5, w + T, -T + 0.6),
    gat: [-T - (W0 - 0.5 + 2 * T), hx1],
    blokken: [[hx0, hx1, 0, h, -T, F], scherm.z(w + T, achter, -T), scherm.z(-T, achter, -T)],
    dak: huisDak(hx0, hx1, 0, 0),
  };
}

/** Een zadeldak als prisma: twee dakvlakken en twee puntgevels (alleen voor de diepte). */
function dakPrisma([x0, x1, z0, z1, yE, yR]: NonNullable<Rondom["dak"]>): BufferGeometry {
  const zm = (z0 + z1) / 2;
  const p = [
    [x0, yE, z0], [x1, yE, z0], [x1, yR, zm], [x0, yR, zm],
    [x0, yE, z1], [x1, yE, z1],
  ];
  const tri = [0, 1, 2, 0, 2, 3, 4, 3, 2, 4, 2, 5, 0, 3, 4, 1, 5, 2, 0, 4, 5, 0, 5, 1];
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(tri.flatMap((i) => p[i])), 3));
  return g;
}

/**
 * Overstroming: na de wolkbreuk rolt bruin water van de straat naar de woning, met een
 * schuimrand voorop, loopt langs de zijkant naar de achtertuin tot het huis er middenin staat,
 * en stijgt dan tot tegen de gevels. Een vlak water lees je in dit bovenaanzicht niet stijgen;
 * daarom kruipt er een lijn schuim tegen de gevels omhoog, met een natte band erboven, worden
 * de struiken in de voortuin opgeslokt en drijven er blaadjes en takjes mee met de stroom.
 * `buiten` is het peil op straat, voor de regen en de deur.
 */
function Vloed({ aan, reduced, start, buiten }: { aan: boolean; reduced: boolean; start: MutableRefObject<number>; buiten: MutableRefObject<number> }) {
  const huis = useHuis();
  const normaal = useNormaal();
  const { m, u } = useMemo(() => waterMateriaal(normaal, "#6f6146", 0.9), [normaal]);
  // De straat is een vlak beeld zonder diepte (straat.tsx): water schildert over alles wat
  // erin staat. Dus alleen waar er niets voor staat, of waar we die diepte zelf geven (rondom):
  // vóór de woning, rond de woning, en de straat in haar hele breedte tot net over de rijweg
  // (straat.py: het profiel vanaf de voorgevel). De huizen, hagen en boompjes aan de overkant
  // staan dichter bij de camera en vallen over de verre fietsstrook; de voortuinen van de buren
  // hebben boompjes die over hun eigen tuin vallen.
  const zGevel = huis.l + T;
  const app = huis.woning === "appartement";
  const pad0 = zGevel + (WONING[huis.woning].buren === 2 ? 5.6 : 4.2);
  const weg1 = pad0 + 1.6 + 0.15 + 1.3 + 5.6;
  const rond = useMemo(() => rondom(huis.woning, huis.w, huis.l), [huis.woning, huis.w, huis.l]);
  const z0 = zGevel + 0.005, z1 = app ? huis.l + 13 : weg1 + 1.2;
  /** Waar het water het verst komt: de achtertuin, of de gevel bij een appartement. */
  const zAchter = rond ? rond.vak.y : z0;
  const x0 = app ? -7 : -45, x1 = huis.w + (app ? 8 : 45);
  useLayoutEffect(() => {
    const leeg = (v: Vector4) => v.set(1, 0, -1, 0);
    // De stroming: van de straat naar de woning (-z), een beetje schuin met de wind.
    u.uStroom.value.set(0.06, 0.32);
    if (app) { u.uVak.value.set(-7, z0 - 2, huis.w + 8, z1); leeg(u.uVak2.value); leeg(u.uVak3.value); return; }
    // De eigen voortuin en die van de buurman tot aan de opritten, de straat over de hele
    // breedte, en de zijstrook en achtertuin.
    u.uVak.value.set(-7, z0 - 2, huis.w + 8, pad0 + 2);
    u.uVak2.value.set(x0, pad0 - 0.8, x1, z1);
    if (rond) u.uVak3.value.copy(rond.vak); else leeg(u.uVak3.value);
  }, [u, app, rond, z0, z1, x0, x1, pad0, huis.w]);
  // Het water ligt rond de woning, niet erin: een vlak met een gat waar het huis (en wat ertegen
  // staat) staat. Anders stond het bij de opengewerkte vloer ook binnen, al voor de deur.
  const geo = useMemo(() => {
    const vorm = new Shape();
    const zA = rond ? zAchter - 1.5 : z0;
    // Vormcoördinaten (x, -z): het vlak ligt daarna plat met een kwartslag om x.
    vorm.moveTo(x0, -zA); vorm.lineTo(x1, -zA); vorm.lineTo(x1, -z1); vorm.lineTo(x0, -z1); vorm.closePath();
    if (rond) {
      const [g0, g1] = rond.gat;
      const gat = new Path();
      gat.moveTo(g0, T); gat.lineTo(g0, -zGevel); gat.lineTo(g1, -zGevel); gat.lineTo(g1, T); gat.closePath();
      vorm.holes.push(gat);
    }
    return new ShapeGeometry(vorm);
  }, [rond, zAchter, z0, z1, x0, x1, zGevel]);
  const dekking = useMemo(() => {
    if (!rond) return null;
    const g = new BoxGeometry(1, 1, 1);
    return { box: g, dak: rond.dak ? dakPrisma(rond.dak) : null };
  }, [rond]);
  // Alleen diepte: wat erachter ligt (het water) valt weg, het straatbeeld blijft gewoon staan.
  const dieptMat = useMemo(() => new MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true, side: DoubleSide }), []);
  const lengte = huis.l + 2 * T;
  const schuimTex = useMemo(() => { const t = schuimTextuur(); t.repeat.set((huis.w + 2 * T) / 1.6, 1); return t; }, [huis.w]);
  const zijTex = useMemo(() => { const t = schuimTextuur(); t.repeat.set(lengte / 1.6, 1); return t; }, [lengte]);
  const schuimMat = useMemo(() => new MeshBasicMaterial({ color: "#efe9dc", alphaMap: schuimTex, transparent: true, opacity: 0, depthWrite: false }), [schuimTex]);
  const zijMat = useMemo(() => new MeshBasicMaterial({ color: "#efe9dc", alphaMap: zijTex, transparent: true, opacity: 0, depthWrite: false }), [zijTex]);
  const bandTex = useMemo(bandTextuur, []);
  const bandMat = useMemo(() => new MeshBasicMaterial({ color: "#1d1710", alphaMap: bandTex, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), [bandTex]);
  const drijfMat = useMemo(() => new MeshStandardMaterial({ roughness: 0.9 }), []);
  useEffect(() => () => {
    m.dispose(); geo.dispose(); dieptMat.dispose(); schuimTex.dispose(); zijTex.dispose(); schuimMat.dispose(); zijMat.dispose(); bandTex.dispose(); bandMat.dispose(); drijfMat.dispose();
    dekking?.box.dispose(); dekking?.dak?.dispose();
  }, [m, geo, dieptMat, schuimTex, zijTex, schuimMat, zijMat, bandTex, bandMat, drijfMat, dekking]);
  const ref = useRef<Mesh>(null);
  const kraag = useRef<Mesh>(null);
  const zijKraag = useRef<Mesh>(null);
  const band = useRef<Mesh>(null);
  const zijBand = useRef<Mesh>(null);
  const diepte = useRef<Group>(null);
  const drijf = useRef<InstancedMesh>(null);
  const N = budget3D() === "zuinig" ? 16 : 36;
  /** Hoe ver het water van de straat rond de woning gerold is (0..1), en het hoogste peil (de natte band blijft). */
  const front = useRef(0);
  const hoogste = useRef(0);
  useLayoutEffect(() => {
    const d = drijf.current;
    if (!d) return;
    const k = new Color();
    for (let i = 0; i < N; i++) d.setColorAt(i, k.set(DRIJF_KLEUREN[i % DRIJF_KLEUREN.length]));
    if (d.instanceColor) d.instanceColor.needsUpdate = true;
  }, [N]);
  /** Een zijgevel rechts: halfopen en open (een rijwoning heeft er een buur tegen). */
  const zijVrij = WONING[huis.woning].buren < 2 && !app;
  useFrame(({ clock }, dtRuw) => {
    const dt = Math.min(0.05, dtRuw);
    const tijd = clock.elapsedTime;
    u.uTijd.value = tijd;
    const t = (performance.now() - start.current) / 1000;
    if (aan) {
      // Het water komt van de regen zelf, niet als golf (die stond er "ineens"): de straat loopt
      // vol, plas na plas (3,2 s), dan de tuinen en rond het huis, en intussen stijgt het
      // (van 1,2 s tot 5 s). Daarna staat het even stil tegen de dorpel.
      const f = reduced ? 1 : zacht(klem((t - 0.2) / 3.2));
      const h = reduced ? VLOED_TOP : 0.02 + (VLOED_TOP - 0.02) * zacht(klem((t - 1.2) / 3.8));
      front.current = Math.max(front.current, f);
      buiten.current = reduced ? h : naar(buiten.current, h, dt * 0.6);
    } else {
      buiten.current = reduced ? 0 : naar(buiten.current, 0, dt * 0.3);
      if (buiten.current < 0.004) { front.current = 0; hoogste.current = 0; }
    }
    const h = buiten.current;
    hoogste.current = Math.max(hoogste.current, h);
    const diep = klem(h / VLOED_TOP);
    // Geen front meer: het water staat overal waar de plassen het al bereikt hebben.
    const zFront = front.current > 0.75 ? zAchter - 1.6 : z1 + 1.6;
    u.uFront.value = -1e3;
    u.uPlas.value = front.current;
    u.uSchuim.value.set(0, diep);
    // Een dun laagje regenwater is doorzichtig; pas als het stijgt, wordt het troebel.
    m.opacity = 0.42 + 0.5 * diep;
    const zichtbaar = h > 0.004 && front.current > 0;
    if (ref.current) { ref.current.visible = zichtbaar; ref.current.position.y = h; }
    if (diepte.current) diepte.current.visible = zichtbaar;
    // Tegen de gevels: zodra het water er is, een lijn schuim die met het peil omhoog kruipt.
    // Tegen de gevel pas als de voortuin vol staat (de tuinen lopen na de straat vol).
    const tegen = klem((front.current - 0.7) / 0.2) * klem((h - 0.03) / 0.05);
    const zij = zijVrij ? klem((front.current - 0.8) / 0.2) * klem((h - 0.03) / 0.05) : 0;
    schuimTex.offset.x = tijd * 0.05;
    zijTex.offset.x = -tijd * 0.05;
    const nat = klem(h / 0.06);
    schuimMat.opacity = 0.7 * tegen * nat;
    zijMat.opacity = 0.7 * zij * nat;
    if (kraag.current) { kraag.current.visible = schuimMat.opacity > 0.01; kraag.current.position.y = h + 0.004; }
    if (zijKraag.current) { zijKraag.current.visible = zijMat.opacity > 0.01; zijKraag.current.position.y = h + 0.004; }
    // Erboven trekt het water in de baksteen: een donkere band tot iets boven het hoogste peil.
    bandMat.opacity = 0.42 * Math.max(tegen, zij) * klem(hoogste.current / 0.08);
    const top = hoogste.current + 0.12;
    for (const b of [band.current, zijBand.current]) {
      if (!b) continue;
      b.visible = bandMat.opacity > 0.01;
      b.scale.y = top;
      b.position.y = top / 2;
    }
    // Drijfgoed: blaadjes en takjes die met de stroom naar de woning drijven en dobberen.
    const d = drijf.current;
    if (d) {
      d.visible = h > 0.02;
      const L = z1 - z0 - 0.6;
      for (let i = 0; i < N; i++) {
        const p = (tijd * (0.16 + vast(i, 51) * 0.1) + vast(i, 52)) % 1;
        const z = z0 + 0.35 + (1 - p) * L;
        // Over de straat drijven ze dwars de rijweg over; in de voortuin naar de deur.
        const x = (z > pad0 || app ? -12 + vast(i, 53) * (huis.w + 26) : -3 + vast(i, 53) * (huis.w + 8)) + Math.sin(tijd * 0.7 + i) * 0.15;
        const ziet = z > zFront + 0.5 && h > 0.08 && p > 0.04 && p < 0.96;
        dummy.position.set(x, h + 0.008 + Math.sin(tijd * 2.3 + i * 1.7) * 0.006, z);
        dummy.rotation.set(Math.sin(tijd * 1.9 + i) * 0.15, vast(i, 54) * 6.28 + tijd * (vast(i, 55) - 0.5) * 0.6, 0);
        const s = ziet ? 1 : 0;
        const lang = i % 3 === 0 ? 0.34 : 0.13;
        dummy.scale.set(lang * s, 0.012 * s, (i % 3 === 0 ? 0.035 : 0.09) * s);
        dummy.updateMatrix();
        d.setMatrixAt(i, dummy.matrix);
      }
      d.instanceMatrix.needsUpdate = true;
    }
  });
  const breed = huis.w + 2 * T;
  return (
    <>
      <mesh ref={ref} geometry={geo} rotation={[-Math.PI / 2, 0, 0]} material={m} renderOrder={2} visible={false} frustumCulled={false} />
      {rond && dekking && (
        <group ref={diepte} visible={false}>
          {rond.blokken.map(([a, b, c, d2, e, f], i) => (
            <mesh key={i} geometry={dekking.box} material={dieptMat} renderOrder={1.5} position={[(a + b) / 2, (c + d2) / 2, (e + f) / 2]} scale={[b - a, d2 - c, f - e]} />
          ))}
          {dekking.dak && <mesh geometry={dekking.dak} material={dieptMat} renderOrder={1.5} />}
        </group>
      )}
      <mesh ref={kraag} rotation={[-Math.PI / 2, 0, 0]} position={[huis.w / 2, 0, zGevel + 0.09]} material={schuimMat} renderOrder={3} visible={false}>
        <planeGeometry args={[breed + 0.1, 0.2]} />
      </mesh>
      <mesh ref={band} position={[huis.w / 2, 0, zGevel + 0.004]} material={bandMat} renderOrder={1} visible={false}>
        <planeGeometry args={[breed, 1]} />
      </mesh>
      {zijVrij && (
        <>
          <mesh ref={zijKraag} rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[huis.w + T + 0.09, 0, huis.l / 2]} material={zijMat} renderOrder={3} visible={false}>
            <planeGeometry args={[lengte + 0.1, 0.2]} />
          </mesh>
          <mesh ref={zijBand} rotation={[0, Math.PI / 2, 0]} position={[huis.w + T + 0.004, 0, huis.l / 2]} material={bandMat} renderOrder={1} visible={false}>
            <planeGeometry args={[lengte, 1]} />
          </mesh>
        </>
      )}
      <instancedMesh ref={drijf} args={[undefined, drijfMat, N]} frustumCulled={false} renderOrder={3} visible={false}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
    </>
  );
}

/* ─────────────────────────── regen ─────────────────────────── */

const WIND = new Vector3(0.18, -1, 0.08).normalize();

/** Een natte straat en voortuin: bijna doorzichtig, maar ze weerkaatst de lucht en de zon. */
function NatteStraat({ sterkte, peil }: { sterkte: MutableRefObject<number>; peil?: MutableRefObject<number> }) {
  const huis = useHuis();
  const normaal = useNormaal();
  const { m, u } = useMemo(() => waterMateriaal(normaal, "#9fb2bf", 0.2), [normaal]);
  useEffect(() => () => m.dispose(), [m]);
  const z0 = huis.l + 0.25, z1 = huis.l + 13, x0 = -7, x1 = huis.w + 8;
  useLayoutEffect(() => { u.uVak.value.set(x0, z0 - 2, x1, z1); }, [u, x0, z0, x1, z1]);
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    u.uTijd.value = clock.elapsedTime * 0.4;
    // Staat de straat onder, dan ligt de vloed erover: geen tweede laag water eronder.
    m.opacity = 0.22 * sterkte.current * (1 - klem((peil?.current ?? 0) / 0.05));
    if (ref.current) ref.current.visible = sterkte.current > 0.01;
  });
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, 0.012, (z0 + z1) / 2]} material={m} renderOrder={1} visible={false}>
      <planeGeometry args={[x1 - x0, z1 - z0]} />
    </mesh>
  );
}

/** Een wolkbreuk (overstroming) valt schuiner en sneller dan een gewone bui. */
const STORM = new Vector3(0.34, -1, 0.15).normalize();

function Regen({ aan, binnen, hevig = false, peil }: { aan: boolean; binnen: MutableRefObject<boolean>; hevig?: boolean; peil?: MutableRefObject<number> }) {
  const huis = useHuis();
  const zuinig = budget3D() === "zuinig";
  // Genoeg strepen voor een wolkbreuk; een gewone bui toont er een deel van.
  const N = zuinig ? 640 : 1500;
  const SPATTEN = zuinig ? 70 : 160;
  const deel = hevig ? 1 : 0.6, spatDeel = hevig ? 1 : 0.44;
  const wind = hevig ? STORM : WIND;
  const druppel = useRef<InstancedMesh>(null);
  const spat = useRef<InstancedMesh>(null);
  // Fijn en ingetogen: dikke witte strepen lazen als stokjes en trokken het oog weg van het huis.
  // Een wolkbreuk: iets grijzer en dichter, niet witter (dan lezen de strepen als stokjes).
  const druppelMat = useMemo(() => new MeshBasicMaterial({ color: hevig ? "#d3dde5" : "#dfe8ee", transparent: true, opacity: hevig ? 0.3 : 0.34, depthWrite: false }), [hevig]);
  const spatMat = useMemo(() => new MeshBasicMaterial({ color: "#e7eef3", transparent: true, opacity: 0.4, depthWrite: false }), []);
  const vlak = huis.dakSnede.vlak;
  useEffect(() => () => { druppelMat.dispose(); spatMat.dispose(); }, [druppelMat, spatMat]);
  const sterkte = useRef(0);
  const TOP = 17, V = hevig ? 15 : 11;
  useFrame(({ clock, camera }, dt) => {
    const cam = camera.position, dichtbij = (camera as { isPerspectiveCamera?: boolean }).isPerspectiveCamera === true;
    // Opent het huis, dan regent het zachter: het verhaal gaat binnen verder.
    const doel = aan ? (binnen.current ? 0.45 : 1) : 0;
    // Het onweer barst in één keer los, zonder aanloop; zachter worden of stoppen gaat geleidelijk.
    sterkte.current = aan && sterkte.current < 0.05 ? doel : naar(sterkte.current, doel, dt * (aan ? 3 : 0.8));
    const s = sterkte.current;
    const t = clock.elapsedTime;
    const d = druppel.current;
    // Hoeveel meter één schermpixel is (de isocamera); met de lens blijft het bij de vaste maat.
    const breedPx = dichtbij ? 0 : 1 / Math.max(1, (camera as OrthographicCamera).zoom);
    if (d) {
      d.visible = s > 0.01;
      for (let i = 0; i < N; i++) {
        const zichtbaar = vast(i, 9) < s * deel;
        const x = -14 + vast(i, 1) * (huis.w + 28), z = -14 + vast(i, 2) * (huis.l + 32);
        const y = TOP - ((t * V + vast(i, 3) * TOP) % TOP);
        dummy.position.set(x + wind.x * (TOP - y) * 0.2, y, z + wind.z * (TOP - y) * 0.2);
        dummy.lookAt(dummy.position.x + wind.x, dummy.position.y + wind.y, dummy.position.z + wind.z);
        // In een film met de perspectiefcamera: geen streep vlak voor de lens. En niet in het huis:
        // onder het dak regent het niet, ook niet waar de doorsnede het weggesneden heeft (het
        // water dat binnenkomt, valt door het gat; zie Giet).
        const p = dummy.position;
        const inHuis = p.x > -0.4 && p.x < huis.w + 0.4 && p.z > -0.4 && p.z < huis.l + 0.4 && p.y < (vlak.w > 0 ? dakHoogte(vlak, Math.max(p.z, huis.l - p.z)) : huis.lagen * FH + 0.5) + 0.2;
        const weg = inHuis || (dichtbij && p.distanceToSquared(cam) < 9);
        // Overal ongeveer anderhalve pixel breed: in het brede straatbeeld verdween een vaste 12 mm.
        const dik = Math.max(0.012, breedPx * 1.5), lang = (binnen.current ? 0.6 : hevig ? 0.95 : 0.75) * Math.max(1, breedPx * 60);
        dummy.scale.set(zichtbaar && !weg ? dik : 0, zichtbaar && !weg ? dik : 0, zichtbaar && !weg ? lang : 0);
        dummy.updateMatrix();
        d.setMatrixAt(i, dummy.matrix);
      }
      d.instanceMatrix.needsUpdate = true;
    }
    const sp = spat.current;
    if (sp) {
      sp.visible = s > 0.01;
      for (let i = 0; i < SPATTEN; i++) {
        const p = ((t / 0.45) + vast(i, 5)) % 1;
        const ronde = Math.floor(t / 0.45 + vast(i, 5));
        const bx = hevig ? 26 : 10, bz = hevig ? 16 : 10;
        const x = -(bx / 2 - 1) + vast(i + ronde * 31, 6) * (huis.w + bx), z = huis.l + 0.6 + vast(i + ronde * 17, 7) * bz;
        const k = vast(i, 9) < s * spatDeel ? 1 : 0;
        // Op het water als de straat onder staat.
        dummy.position.set(x, Math.max(0.02, (peil?.current ?? 0) + 0.006), z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.setScalar((0.04 + p * 0.16) * k * (1 - p) + 1e-4);
        dummy.updateMatrix();
        sp.setMatrixAt(i, dummy.matrix);
      }
      sp.instanceMatrix.needsUpdate = true;
    }
  });
  const ring = useMemo(() => new RingGeometry(0.7, 1, 16), []);
  useEffect(() => () => ring.dispose(), [ring]);
  return (
    <>
      <instancedMesh ref={druppel} args={[undefined, druppelMat, N]} frustumCulled={false} renderOrder={3}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh ref={spat} args={[ring, spatMat, SPATTEN]} frustumCulled={false} renderOrder={3} />
      <Suspense fallback={null}><NatteStraat sterkte={sterkte} peil={peil} /></Suspense>
    </>
  );
}

/* ─────────────────────────── druppels van het plafond ─────────────────────────── */

const G = 9.81;

function Druppels({ beeld, aan, peil }: { beeld: WsBeeld; aan: boolean; peil: MutableRefObject<number> }) {
  const huis = useHuis();
  const plekken = useMemo(() => {
    // Een paar druppelpunten rond de bron, op een gulden spiraal; meer bij een nat plafond.
    const n = beeld.strepen > 0.6 ? 9 : 5;
    const r = Math.min(1.6, beeld.r * 0.35);
    return Array.from({ length: n }, (_, i) => {
      const a = i * 2.39996, d = r * Math.sqrt((i + 0.5) / n);
      return {
        x: klem(beeld.bron.x + Math.cos(a) * d, 0.2, huis.w - 0.2),
        z: klem(beeld.bron.z + Math.sin(a) * d, 0.2, huis.l - 0.2),
        periode: 0.9 + vast(i, 4) * 0.9,
        fase: vast(i, 8),
      };
    });
  }, [beeld.bron.x, beeld.bron.z, beeld.r, beeld.strepen, huis.w, huis.l]);
  const druppel = useRef<InstancedMesh>(null);
  const ring = useRef<InstancedMesh>(null);
  const druppelMat = useMemo(() => new MeshStandardMaterial({ color: "#cfe6f5", emissive: "#5d8db0", emissiveIntensity: 0.35, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.92, envMapIntensity: 2 }), []);
  const ringMat = useMemo(() => new MeshBasicMaterial({ color: "#dfeaf1", transparent: true, opacity: 0.7, depthWrite: false }), []);
  const ringGeo = useMemo(() => new RingGeometry(0.82, 1, 24), []);
  useEffect(() => () => { druppelMat.dispose(); ringMat.dispose(); ringGeo.dispose(); }, [druppelMat, ringMat, ringGeo]);
  const sterkte = useRef(0);
  useFrame(({ clock, camera }, dt) => {
    const lens = (camera as { isPerspectiveCamera?: boolean }).isPerspectiveCamera === true ? camera.position : null;
    sterkte.current = naar(sterkte.current, aan && huis.act === beeld.open ? 1 : 0, dt * 1.5);
    const s = sterkte.current;
    const d = druppel.current, rg = ring.current;
    if (!d || !rg) return;
    d.visible = rg.visible = s > 0.01;
    const top = huis.yf + H - 0.04, bodem = huis.yf + Math.max(0.006, peil.current);
    const val = Math.sqrt((2 * (top - bodem)) / G);
    plekken.forEach((p, i) => {
      const t = (clock.elapsedTime / p.periode + p.fase) % 1 * p.periode;
      // Eerst zwelt de druppel aan het plafond, dan valt hij, dan spat hij in de plas.
      const zwel = 0.35;
      let y = top, sk = 0, rek = 1;
      if (t < zwel) { sk = t / zwel; }
      else if (t < zwel + val) { const tv = t - zwel; y = top - 0.5 * G * tv * tv; sk = 1; rek = 1 + Math.min(1.6, tv * 3.5); }
      else sk = 0;
      dummy.position.set(p.x, y, p.z);
      dummy.rotation.set(0, 0, 0);
      const weg = lens && dummy.position.distanceToSquared(lens) < 1.2 ? 0 : 1;
      dummy.scale.set(0.034 * sk * s * weg, 0.034 * sk * s * rek * weg, 0.034 * sk * s * weg);
      dummy.updateMatrix();
      d.setMatrixAt(i, dummy.matrix);
      const tr = t - zwel - val;
      const pr = tr > 0 ? tr / 0.6 : -1;
      dummy.position.set(p.x, bodem + 0.004, p.z);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.setScalar(pr >= 0 && pr < 1 ? (0.04 + pr * 0.3) * (1 - pr * 0.4) * s : 1e-4);
      dummy.updateMatrix();
      rg.setMatrixAt(i, dummy.matrix);
    });
    d.instanceMatrix.needsUpdate = true;
    rg.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={druppel} args={[undefined, druppelMat, plekken.length]} frustumCulled={false} renderOrder={3}>
        <sphereGeometry args={[1, 10, 8]} />
      </instancedMesh>
      <instancedMesh ref={ring} args={[ringGeo, ringMat, plekken.length]} frustumCulled={false} renderOrder={3} />
    </>
  );
}

/* ─────────────────────────── na een brand ─────────────────────────── */

function rookTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,0.9)");
  gr.addColorStop(0.45, "rgba(255,255,255,0.45)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

/** Roet boven een raam: donker aan het raam, in een pluim naar boven toe uitwaaierend. */
function roetTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 192;
  const g = c.getContext("2d")!;
  // Een paar overlappende pluimen, zoals rook die langs de gevel omhoog likte.
  for (let i = 0; i < 9; i++) {
    const x = 64 + (vast(i, 11) - 0.5) * 50, y = 150 - i * 13, r = 30 + i * 7;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.62 - i * 0.05;
    gr.addColorStop(0, `rgba(18,16,15,${a})`);
    gr.addColorStop(1, "rgba(18,16,15,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 192);
  }
  return new CanvasTexture(c);
}

/** Een langgerekte, vlekkerige streep voor de waterstraal; schuift langs de boog. */
function straalTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 16;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 70; i++) {
    const x = vast(i, 21) * 256, w = 6 + vast(i, 22) * 30, a = 0.35 + vast(i, 23) * 0.65;
    g.fillStyle = `rgba(255,255,255,${a})`;
    g.fillRect(x, 3 + vast(i, 24) * 4, w, 6 + vast(i, 25) * 4);
  }
  const t = new CanvasTexture(c);
  t.wrapS = RepeatWrapping;
  return t;
}

/** Een vlam: een druppelvorm, wit-geel in de kern en zacht naar de rand; de kleur komt uit het materiaal. */
function vlamTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 128;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 86, 2, 32, 76, 46);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.35, "rgba(255,255,255,0.75)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  // Smal naar boven: een tong, geen bol.
  g.beginPath();
  g.moveTo(32, 2);
  g.bezierCurveTo(54, 50, 62, 92, 32, 126);
  g.bezierCurveTo(2, 92, 10, 50, 32, 2);
  g.fill();
  return new CanvasTexture(c);
}

/** Een zachte gloed: rond, licht in het midden. */
function gloedTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.4, "rgba(255,255,255,0.35)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

/** Een rookwolk: een handvol bollen over elkaar, zodat ze bolt en rafelt in plaats van een egale bal te zijn. */
function wolkTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 16; i++) {
    const hoek = vast(i, 91) * Math.PI * 2, af = Math.sqrt(vast(i, 92)) * 30;
    const x = 64 + Math.cos(hoek) * af, y = 64 + Math.sin(hoek) * af, r = 18 + vast(i, 93) * 20;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.45 + vast(i, 94) * 0.3;
    gr.addColorStop(0, `rgba(255,255,255,${a})`);
    gr.addColorStop(0.6, `rgba(255,255,255,${a * 0.45})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(c);
}

/** Wanneer wat gebeurt bij een brand (seconden na de keuze). */
const BRAND = {
  /** De brandweerwagen rijdt de straat in en staat stil voor de woning. */
  rijden: 1.3,
  /** De straal schiet uit en bereikt het onderste raam. */
  straal: 1.4, raak: 1.8,
  /** Van het raken tot dat vuur uit is. */
  blussen: 1.4,
  /** Dan zwenkt de straal naar het raam erboven, bereikt het, en dooft ook dat vuur. */
  wissel: 2.7, raak2: 3.0, blussen2: 1.3,
};

/** Waar de brandweerwagen stopt: op de rijweg voor de woning (straat.py: het profiel), en zijn spuitkanon. */
function brandweerPlek(woning: string, l: number, raamX: number) {
  const F = l + T;
  const buren = WONING[woning as keyof typeof WONING].buren;
  const pad0 = F + (woning === "appartement" ? 1.6 : buren === 2 ? 5.6 : 4.2);
  const weg0 = pad0 + (woning === "appartement" ? 2.2 + 0.15 + 2.1 : 1.6 + 0.15) + 1.3;
  // De rechterrijstrook (aan de kant van de woning), de cabine net voorbij het raam.
  const z = weg0 + 1.45, x = raamX + 1.2;
  return { x, z, kanon: new Vector3(x + 2.6, 3.25, z - 0.2) };
}

/* De wagen in meter: langs x, de cabine naar -x (hij rijdt naar links), z dwars. */
const WAGEN = {
  /** opbouw en cabine: x van..tot, y van..tot */
  bak: [-1.6, 3.6, 0.72, 2.78] as const,
  cab: [-3.75, -1.55, 0.72, 2.6] as const,
  breed: 2.46,
  wielen: [-2.65, 1.35, 2.7],
};

/** Canvas in meter: `px` pixels per meter, oorsprong linksboven = (x0, y1) van het vlak. */
function doek(b: number, h: number, px = 200) {
  const c = document.createElement("canvas");
  c.width = Math.round(b * px); c.height = Math.round(h * px);
  return { c, g: c.getContext("2d")!, px };
}

function rolluik(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const gr = g.createLinearGradient(x, y, x + w * 0.3, y + h);
  gr.addColorStop(0, "#d9dde0"); gr.addColorStop(0.5, "#aeb4b9"); gr.addColorStop(1, "#c8cdd1");
  g.fillStyle = gr;
  g.fillRect(x, y, w, h);
  // Lamellen: een donkere voeg en een lichte rand, om de 6 cm.
  for (let yy = y + 6; yy < y + h - 10; yy += 12) {
    g.fillStyle = "rgba(40,44,48,0.45)"; g.fillRect(x, yy, w, 2);
    g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x, yy + 2, w, 1);
  }
  // De greepbalk onderaan.
  g.fillStyle = "#5c6267"; g.fillRect(x, y + h - 12, w, 10);
  g.fillStyle = "#e9ecee"; g.fillRect(x + w * 0.42, y + h - 10, w * 0.16, 4);
}

/** Een reflecterende band van gele en rode blokken (zoals op Europese brandweerwagens). */
function blokband(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const blok = h * 1.6;
  for (let i = 0; x + i * blok < x + w; i++) {
    g.fillStyle = i % 2 ? "#c4161c" : "#f3d21a";
    g.fillRect(x + i * blok, y, Math.min(blok, x + w - (x + i * blok)), h);
  }
  g.fillStyle = "rgba(255,255,255,0.85)";
  g.fillRect(x, y - 3, w, 3); g.fillRect(x, y + h, w, 3);
}

/** Lak: rood met een zacht verloop, iets lichter bovenaan, zoals een gelakte plaat in de zon. */
function lak(g: CanvasRenderingContext2D, w: number, h: number) {
  const gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, "#d42a2f"); gr.addColorStop(0.55, "#bd141b"); gr.addColorStop(1, "#9c0f15");
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);
}

/** Een donkere wielkast in de onderrand van een zijvlak. */
function wielkast(g: CanvasRenderingContext2D, cx: number, onder: number, r: number) {
  g.fillStyle = "#151517";
  g.beginPath(); g.arc(cx, onder + r * 0.45, r, Math.PI, 0); g.fill();
}

function opbouwTextuur(): CanvasTexture {
  const [x0, x1, y0, y1] = WAGEN.bak;
  const { c, g, px } = doek(x1 - x0, y1 - y0);
  const X = (x: number) => (x - x0) * px, Y = (y: number) => (y1 - y) * px;
  lak(g, c.width, c.height);
  for (const [a, b] of [[-1.25, 0.15], [0.3, 1.7], [1.85, 3.3]]) rolluik(g, X(a), Y(2.62), X(b) - X(a), Y(1.32) - Y(2.62));
  // Naden tussen de vakken en een sierlijst bovenaan.
  g.fillStyle = "rgba(0,0,0,0.25)";
  g.fillRect(0, Y(2.7), c.width, 3);
  blokband(g, 0, Y(1.2), c.width, Y(0.98) - Y(1.2));
  for (const x of WAGEN.wielen) if (x > x0) wielkast(g, X(x), c.height, 0.6 * px);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function cabineTextuur(): CanvasTexture {
  const [x0, x1, y0, y1] = WAGEN.cab;
  const { c, g, px } = doek(x1 - x0, y1 - y0);
  const X = (x: number) => (x - x0) * px, Y = (y: number) => (y1 - y) * px;
  lak(g, c.width, c.height);
  // Zijruit: donker getint glas met een schuine weerspiegeling van de lucht.
  const rx = X(-3.35), ry = Y(2.38), rw = X(-1.85) - rx, rh = Y(1.68) - ry;
  const gl = g.createLinearGradient(rx, ry, rx + rw, ry + rh);
  gl.addColorStop(0, "#3a4a56"); gl.addColorStop(0.45, "#1a242c"); gl.addColorStop(1, "#0e1418");
  g.fillStyle = "#111"; g.fillRect(rx - 6, ry - 6, rw + 12, rh + 12);
  g.fillStyle = gl; g.fillRect(rx, ry, rw, rh);
  g.fillStyle = "rgba(255,255,255,0.14)";
  g.beginPath(); g.moveTo(rx + rw * 0.15, ry); g.lineTo(rx + rw * 0.4, ry); g.lineTo(rx + rw * 0.1, ry + rh); g.lineTo(rx - rw * 0.15, ry + rh); g.fill();
  // Deurnaden, de greep en de opstap.
  g.strokeStyle = "rgba(0,0,0,0.45)"; g.lineWidth = 3;
  g.strokeRect(X(-3.45), Y(2.45), X(-2.0) - X(-3.45), Y(0.78) - Y(2.45));
  g.fillStyle = "#2b2b2e"; g.fillRect(X(-2.2), Y(1.55), 0.18 * px, 0.04 * px);
  blokband(g, 0, Y(1.2), c.width, Y(0.98) - Y(1.2));
  // Opschrift op de deur.
  g.fillStyle = "#ffffff";
  g.font = `bold ${Math.round(0.2 * px)}px "Helvetica Neue", Arial, sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("BRANDWEER", X(-2.72), Y(1.42));
  wielkast(g, X(WAGEN.wielen[0]), c.height, 0.6 * px);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function achterTextuur(): CanvasTexture {
  const [, , y0, y1] = WAGEN.bak;
  const b = WAGEN.breed;
  const { c, g, px } = doek(b, y1 - y0);
  const Y = (y: number) => (y1 - y) * px;
  lak(g, c.width, c.height);
  rolluik(g, 0.18 * px, Y(2.62), (b - 0.36) * px, Y(1.32) - Y(2.62));
  // Achteraan schuine rood-gele strepen, en de achterlichten in de hoeken.
  g.save();
  g.beginPath(); g.rect(0, Y(1.22), c.width, Y(0.72) - Y(1.22)); g.clip();
  for (let i = -6; i < 20; i++) {
    g.fillStyle = i % 2 ? "#c4161c" : "#f3d21a";
    g.beginPath();
    const x = i * 0.25 * px;
    g.moveTo(x, Y(1.22)); g.lineTo(x + 0.25 * px, Y(1.22)); g.lineTo(x + 0.25 * px + 0.5 * px, Y(0.72)); g.lineTo(x + 0.5 * px, Y(0.72));
    g.fill();
  }
  g.restore();
  for (const x of [0.06, b - 0.24]) {
    g.fillStyle = "#3a0a0a"; g.fillRect(x * px, Y(1.32), 0.18 * px, 0.28 * px);
    g.fillStyle = "#ff3a2a"; g.fillRect(x * px + 3, Y(1.32) + 3, 0.18 * px - 6, 0.12 * px);
    g.fillStyle = "#ffb000"; g.fillRect(x * px + 3, Y(1.32) + 0.14 * px, 0.18 * px - 6, 0.1 * px);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/**
 * Een brandweerwagen: gelakt rood met reflecterende blokbanden, aluminium rolluiken, een cabine
 * met getint glas en het opschrift op de deur, een ladder op het dak, zwaailichten en een
 * spuitkanon achteraan. Hij rijdt de straat in, remt af voor de woning en blijft er staan met
 * zijn zwaailichten aan; het water van de straal komt uit zijn kanon (Brand). De zijde naar de
 * straat en de achterkant zie je; de andere zijde krijgt dezelfde lak.
 */
function Brandweer({ raamX, aan, start, reduced }: { raamX: number; aan: boolean; start: MutableRefObject<number>; reduced: boolean }) {
  const huis = useHuis();
  const plek = useMemo(() => brandweerPlek(huis.woning, huis.l, raamX), [huis.woning, huis.l, raamX]);
  const tex = useMemo(() => ({ bak: opbouwTextuur(), cab: cabineTextuur(), achter: achterTextuur() }), []);
  const mats = useMemo(() => {
    const verf = (map?: Texture) => new MeshPhysicalMaterial({ color: map ? "#ffffff" : "#bd141b", map: map ?? null, roughness: 0.38, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 1.2 });
    return {
      rood: verf(), bak: verf(tex.bak), cab: verf(tex.cab), achter: verf(tex.achter),
      glas: new MeshPhysicalMaterial({ color: "#16202a", roughness: 0.05, metalness: 0.2, clearcoat: 1, envMapIntensity: 1.6 }),
      rubber: new MeshStandardMaterial({ color: "#161618", roughness: 0.9 }),
      chassis: new MeshStandardMaterial({ color: "#232326", roughness: 0.7, metalness: 0.3 }),
      velg: new MeshStandardMaterial({ color: "#c9ced3", roughness: 0.28, metalness: 0.85 }),
      alu: new MeshStandardMaterial({ color: "#c4c9cd", roughness: 0.35, metalness: 0.8 }),
      lamp: new MeshStandardMaterial({ color: "#fff6dd", emissive: "#fff1c8", emissiveIntensity: 1.2, roughness: 0.2 }),
      blauw: new MeshPhysicalMaterial({ color: "#2a55ff", emissive: "#2a5bff", emissiveIntensity: 0, roughness: 0.15, transmission: 0, clearcoat: 1 }),
      blauw2: new MeshPhysicalMaterial({ color: "#2a55ff", emissive: "#2a5bff", emissiveIntensity: 0, roughness: 0.15, clearcoat: 1 }),
    };
  }, [tex]);
  const geo = useMemo(() => {
    const [bx0, bx1, by0, by1] = WAGEN.bak, [cx0, cx1, cy0, cy1] = WAGEN.cab, B = WAGEN.breed;
    return {
      bak: new RoundedBoxGeometry(bx1 - bx0, by1 - by0, B, 3, 0.07),
      cab: new RoundedBoxGeometry(cx1 - cx0, cy1 - cy0, B, 4, 0.16),
      band: new CylinderGeometry(0.5, 0.5, 0.34, 28),
      velg: new CylinderGeometry(0.31, 0.31, 0.36, 24),
      naaf: new CylinderGeometry(0.1, 0.12, 0.38, 12),
    };
  }, []);
  const gloedTex = useMemo(gloedTextuur, []);
  const gloedA = useMemo(() => new SpriteMaterial({ map: gloedTex, color: "#3d6bff", transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending }), [gloedTex]);
  const gloedB = useMemo(() => new SpriteMaterial({ map: gloedTex, color: "#3d6bff", transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending }), [gloedTex]);
  useEffect(() => () => {
    for (const m of Object.values(mats)) m.dispose();
    for (const t of Object.values(tex)) t.dispose();
    for (const g of Object.values(geo)) g.dispose();
    gloedTex.dispose(); gloedA.dispose(); gloedB.dispose();
  }, [mats, tex, geo, gloedTex, gloedA, gloedB]);
  const groep = useRef<Group>(null);
  const wielen = useRef<(Group | null)[]>([]);
  const zicht = useRef(0);
  useFrame(({ clock }, dt) => {
    const g = groep.current;
    if (!g) return;
    zicht.current = aan ? 1 : naar(zicht.current, 0, dt * 0.6);
    g.visible = zicht.current > 0.01;
    const t = reduced ? 99 : (performance.now() - start.current) / 1000;
    // Van rechts de straat in (buiten beeld), en remmend tot stilstand voor de woning; bij het
    // remmen duikt de neus een tikje.
    const p = klem(t / BRAND.rijden);
    const weg = 30 * (1 - p) * (1 - p);
    g.position.set(plek.x + weg, 0, plek.z);
    g.rotation.z = p < 1 ? -0.012 * Math.sin(Math.PI * p) : 0;
    for (const w of wielen.current) if (w) w.rotation.z = weg / 0.5;
    // Zwaailichten: om de beurt, twee flitsen per keer.
    const fl = (k: number) => { const f = (clock.elapsedTime * 2.2 + k) % 1; return f < 0.12 || (f > 0.22 && f < 0.34) ? 1 : 0; };
    const a = fl(0), b = fl(0.5);
    mats.blauw.emissiveIntensity = 0.3 + 4 * a;
    mats.blauw2.emissiveIntensity = 0.3 + 4 * b;
    gloedA.opacity = 0.8 * a;
    gloedB.opacity = 0.8 * b;
  });
  const [bx0, bx1, by0, by1] = WAGEN.bak, [cx0, cx1, cy0, cy1] = WAGEN.cab, B = WAGEN.breed, hB = B / 2;
  const blok = (m: Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, key: string) => (
    <mesh key={key} material={m} position={[(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]} castShadow receiveShadow>
      <boxGeometry args={[x1 - x0, y1 - y0, z1 - z0]} />
    </mesh>
  );
  // Een getekend zijvlak net buiten de lak, aan beide kanten (rotatie, geen spiegeling: de letters blijven leesbaar).
  const zijvlak = (m: Material, x0: number, x1: number, y0: number, y1: number, key: string) => [1, -1].map((k) => (
    <mesh key={`${key}${k}`} material={m} position={[(x0 + x1) / 2, (y0 + y1) / 2, k * (hB + 0.004)]} rotation={[0, k > 0 ? 0 : Math.PI, 0]} receiveShadow>
      <planeGeometry args={[x1 - x0 - 0.08, y1 - y0 - 0.06]} />
    </mesh>
  ));
  return (
    <group ref={groep} visible={false}>
      {/* Chassis en bumpers. */}
      {blok(mats.chassis, -3.5, 3.55, 0.42, 0.74, -1.0, 1.0, "chassis")}
      {blok(mats.rubber, -3.85, -3.62, 0.45, 0.82, -hB + 0.04, hB - 0.04, "bumper")}
      {blok(mats.rubber, 3.55, 3.75, 0.45, 0.72, -hB + 0.1, hB - 0.1, "achterbumper")}
      {/* Opbouw en cabine: afgeronde, gelakte kasten met hun getekende zijvlakken. */}
      <mesh geometry={geo.bak} material={mats.rood} position={[(bx0 + bx1) / 2, (by0 + by1) / 2, 0]} castShadow receiveShadow />
      <mesh geometry={geo.cab} material={mats.rood} position={[(cx0 + cx1) / 2, (cy0 + cy1) / 2, 0]} castShadow receiveShadow />
      {zijvlak(mats.bak, bx0, bx1, by0, by1, "bak")}
      {zijvlak(mats.cab, cx0, cx1, cy0, cy1, "cab")}
      <mesh material={mats.achter} position={[bx1 + 0.004, (by0 + by1) / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[B - 0.1, by1 - by0 - 0.06]} />
      </mesh>
      {/* Voorruit, koplampen en spiegels. */}
      <mesh material={mats.glas} position={[cx0 - 0.004, 2.05, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[B - 0.3, 0.75]} />
      </mesh>
      {blok(mats.lamp, cx0 - 0.02, cx0, 0.95, 1.12, -hB + 0.15, -hB + 0.5, "lampL")}
      {blok(mats.lamp, cx0 - 0.02, cx0, 0.95, 1.12, hB - 0.5, hB - 0.15, "lampR")}
      {[1, -1].map((k) => (
        <group key={`spiegel${k}`}>
          {blok(mats.rubber, cx0 + 0.25, cx0 + 0.3, 2.0, 2.05, k * hB, k * (hB + 0.32), `arm${k}`)}
          {blok(mats.rubber, cx0 + 0.2, cx0 + 0.32, 1.65, 2.1, k * (hB + 0.28), k * (hB + 0.36), `glas${k}`)}
        </group>
      ))}
      {/* Ladder en dakbak, en het spuitkanon achteraan. */}
      {blok(mats.alu, -1.4, 3.4, by1, by1 + 0.04, -0.85, 0.85, "dakplaat")}
      {blok(mats.alu, -3.2, 3.3, by1 + 0.12, by1 + 0.2, -0.62, -0.54, "ladder1")}
      {blok(mats.alu, -3.2, 3.3, by1 + 0.12, by1 + 0.2, 0.54, 0.62, "ladder2")}
      {Array.from({ length: 16 }, (_, i) => blok(mats.alu, -3.1 + i * 0.4, -3.06 + i * 0.4, by1 + 0.13, by1 + 0.18, -0.56, 0.56, `sport${i}`))}
      {blok(mats.chassis, 2.4, 2.8, by1 + 0.04, by1 + 0.3, -0.45, 0.05, "kanonvoet")}
      <mesh material={mats.alu} position={[2.6, by1 + 0.45, -0.2]} rotation={[0.9, 0, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.1, 0.62, 12]} />
      </mesh>
      {/* Zwaailichtbalk op de cabine, en twee lichten achteraan. */}
      {blok(mats.chassis, cx0 + 0.35, cx0 + 0.75, cy1, cy1 + 0.06, -0.95, 0.95, "balk")}
      {blok(mats.blauw, cx0 + 0.4, cx0 + 0.7, cy1 + 0.06, cy1 + 0.2, -0.9, -0.15, "zwaai1")}
      {blok(mats.blauw2, cx0 + 0.4, cx0 + 0.7, cy1 + 0.06, cy1 + 0.2, 0.15, 0.9, "zwaai2")}
      {blok(mats.blauw2, bx1 - 0.2, bx1 - 0.02, by1 - 0.02, by1 + 0.12, -hB + 0.05, -hB + 0.3, "zwaai3")}
      {blok(mats.blauw, bx1 - 0.2, bx1 - 0.02, by1 - 0.02, by1 + 0.12, hB - 0.3, hB - 0.05, "zwaai4")}
      <sprite material={gloedA} position={[cx0 + 0.55, cy1 + 0.15, -0.5]} scale={[2.4, 2.4, 1]} renderOrder={5} />
      <sprite material={gloedB} position={[cx0 + 0.55, cy1 + 0.15, 0.5]} scale={[2.4, 2.4, 1]} renderOrder={5} />
      {/* Wielen: band, velg en naaf; de voorste enkel, achteraan een tandemas. */}
      {WAGEN.wielen.flatMap((x) => [1, -1].map((k) => [x, k] as const)).map(([x, k], i) => (
        <group key={`wiel${i}`} ref={(el) => { wielen.current[i] = el; }} position={[x, 0.5, k * (hB - 0.1)]}>
          <mesh geometry={geo.band} material={mats.rubber} rotation={[Math.PI / 2, 0, 0]} castShadow />
          <mesh geometry={geo.velg} material={mats.velg} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={geo.naaf} material={mats.chassis} rotation={[Math.PI / 2, 0, 0]} />
        </group>
      ))}
    </group>
  );
}

/** Hoe één raam er op dit moment bij staat, per frame gezet door Brand. */
interface VuurStand { vuur: number; stoom: number; roet: number; dicht: number }
type RaamMaat = NonNullable<WsBeeld["brandRaam"]>;

/**
 * Het vuur in één raam: vlammen in twee lagen (een gele kern laag in het raam, oranje tongen die
 * eruit slaan en langs de gevel likken), een gloeiende ruit, een oranje gloed op de gevel,
 * vonken, rook die van zwart naar witte stoom gaat, en het roet dat boven het raam blijft.
 */
function Vuur({ raam, zGevel, stand }: { raam: RaamMaat; zGevel: number; stand: MutableRefObject<VuurStand> }) {
  const zuinig = budget3D() === "zuinig";
  const N = zuinig ? 16 : 30;
  const KERN = zuinig ? 8 : 16;
  const TONG = zuinig ? 14 : 28;
  const VONK = zuinig ? 16 : 36;
  const rookTex = useMemo(wolkTextuur, []);
  const roetTex = useMemo(roetTextuur, []);
  const vlamTex = useMemo(vlamTextuur, []);
  const gloedTex = useMemo(gloedTextuur, []);
  const rookMats = useMemo(() => Array.from({ length: N }, () => new SpriteMaterial({ map: rookTex, color: "#3a3532", transparent: true, opacity: 0, depthWrite: false })), [N, rookTex]);
  const vlamMats = useMemo(() => Array.from({ length: KERN + TONG }, () => new SpriteMaterial({ map: vlamTex, color: "#ff8a2a", transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending })), [KERN, TONG, vlamTex]);
  const gloedMat = useMemo(() => new SpriteMaterial({ map: gloedTex, color: "#ff7a1f", transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending }), [gloedTex]);
  const vonkMat = useMemo(() => new MeshBasicMaterial({ color: "#ffb347", transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending }), []);
  const roetMat = useMemo(() => new MeshBasicMaterial({ map: roetTex, transparent: true, opacity: 0, depthWrite: false }), [roetTex]);
  const ruitMat = useMemo(() => new MeshBasicMaterial({ color: "#141110", transparent: true, opacity: 0, depthWrite: false }), []);
  useEffect(() => () => {
    for (const x of [rookTex, roetTex, vlamTex, gloedTex, gloedMat, vonkMat, roetMat, ruitMat, ...rookMats, ...vlamMats]) x.dispose();
  }, [rookTex, roetTex, vlamTex, gloedTex, gloedMat, vonkMat, roetMat, ruitMat, rookMats, vlamMats]);
  const rook = useRef<(Sprite | null)[]>([]);
  const vlam = useRef<(Sprite | null)[]>([]);
  const gloed = useRef<Sprite>(null);
  const vonken = useRef<InstancedMesh>(null);
  const hoog = raam.y1 - raam.y0;
  useFrame(({ clock }) => {
    const { vuur, stoom, roet, dicht } = stand.current;
    const t = clock.elapsedTime;
    const flakker = 0.8 + 0.2 * Math.sin(t * 17 + raam.x) * Math.sin(t * 6.3 + 1.2);
    roetMat.opacity = roet * 0.95 * dicht;
    ruitMat.color.setRGB(0.08 + 0.92 * vuur * flakker, 0.07 + 0.42 * vuur * flakker, 0.06 + 0.08 * vuur);
    ruitMat.opacity = Math.max(roet * 0.85, vuur) * dicht;
    if (gloed.current) {
      gloedMat.opacity = 0.6 * vuur * flakker;
      gloed.current.visible = gloedMat.opacity > 0.01;
      gloed.current.scale.setScalar(raam.b * 2.8 * (0.9 + 0.1 * flakker));
    }
    vlam.current.forEach((vl, i) => {
      if (!vl) return;
      const kern = i < KERN;
      const leven = (kern ? 0.45 : 0.75) + vast(i, 61) * 0.45;
      const f = ((t / leven) + vast(i, 62)) % 1;
      const kant = (vast(i, 63) - 0.5) * raam.b * (kern ? 0.75 : 0.95);
      // De kern brandt laag in het raam; de tongen slaan uit de bovenkant naar buiten en
      // likken langs de gevel omhoog (de latei buigt ze naar buiten), met de wind naar rechts.
      const y = kern
        ? raam.y0 + hoog * (0.25 + 0.5 * f)
        : raam.y0 + hoog * 0.55 + f * hoog * 0.45 + f * f * 1.9;
      vl.position.set(raam.x + kant * (1 - f * 0.5) + f * (kern ? 0.05 : 0.35), y, zGevel + (kern ? 0.03 : 0.1 + Math.min(f, 0.4) * 0.6));
      const golf = 1 + 0.18 * Math.sin(t * 9 + i * 2.3);
      const groot = (kern ? 0.4 + vast(i, 64) * 0.25 : 0.6 + vast(i, 64) * 0.55) * (1 - f * 0.45) * (0.35 + 0.65 * vuur) * golf;
      vl.scale.set(groot * 0.7, groot * 1.55, 1);
      vlamMats[i].rotation = (vast(i, 65) - 0.5) * 0.4 + Math.sin(t * 5 + i) * 0.08;
      if (kern) vlamMats[i].color.setRGB(1, 0.85 - f * 0.25, 0.45 - f * 0.3);
      else vlamMats[i].color.setRGB(1, 0.5 - f * 0.32, 0.14 - f * 0.12);
      vlamMats[i].opacity = vuur * Math.min(1, f / 0.1) * (1 - f) * (kern ? 1 : 0.85);
    });
    const vk = vonken.current;
    if (vk) {
      vonkMat.opacity = vuur;
      vk.visible = vuur > 0.01;
      for (let i = 0; i < VONK; i++) {
        const leven = 1.3 + vast(i, 71) * 1.2;
        const f = ((t / leven) + vast(i, 72)) % 1;
        dummy.position.set(raam.x + (vast(i, 73) - 0.5) * raam.b + f * 1.3 + Math.sin(t * 3 + i) * 0.12, raam.y1 + f * 3.4, zGevel + 0.2 + f * 0.8);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(0.022 * (1 - f) + 1e-4);
        dummy.updateMatrix();
        vk.setMatrixAt(i, dummy.matrix);
      }
      vk.instanceMatrix.needsUpdate = true;
    }
    // Rook: dik en zwart zolang het brandt, witte stoom zodra het water erop valt.
    const zwart = vuur / Math.max(0.001, vuur + stoom);
    rook.current.forEach((sp, i) => {
      if (!sp) return;
      const leven = 6.5;
      const f = ((t + (i / N) * leven + raam.x) % leven) / leven;
      sp.position.set(raam.x + (vast(i, 2) - 0.5) * raam.b * 0.6 + f * 2.6, raam.y1 + 0.1 + f * (6.5 + 1.5 * (1 - zwart)), zGevel + 0.3 + f * 1.4);
      sp.scale.setScalar((0.9 + f * 4.4) * (0.75 + 0.35 * (vuur + stoom)));
      rookMats[i].rotation = vast(i, 3) * 6.28 + t * (vast(i, 4) - 0.5) * 0.5;
      const grijs = 0.09 + 0.7 * (1 - zwart);
      rookMats[i].color.setRGB(grijs, grijs * 0.97, grijs * 0.95);
      rookMats[i].opacity = Math.max(vuur, stoom * 0.3) * Math.min(1, f / 0.1) * Math.pow(1 - f, 1.2);
    });
  });
  return (
    <>
      <mesh position={[raam.x, (raam.y0 + raam.y1) / 2, zGevel - 0.005]} material={ruitMat} renderOrder={3}>
        <planeGeometry args={[raam.b * 0.92, hoog * 0.92]} />
      </mesh>
      <mesh position={[raam.x, raam.y1 + 0.75, zGevel]} material={roetMat} renderOrder={3}>
        <planeGeometry args={[raam.b + 1.4, 2.4]} />
      </mesh>
      <sprite ref={gloed} material={gloedMat} position={[raam.x, (raam.y0 + raam.y1) / 2 + 0.3, zGevel + 0.2]} renderOrder={4} />
      {vlamMats.map((m, i) => (
        <sprite key={`v${i}`} ref={(el) => { vlam.current[i] = el; }} material={m} renderOrder={5} />
      ))}
      <instancedMesh ref={vonken} args={[undefined, vonkMat, VONK]} frustumCulled={false} renderOrder={5}>
        <sphereGeometry args={[1, 5, 4]} />
      </instancedMesh>
      {rookMats.map((m, i) => (
        <sprite key={i} ref={(el) => { rook.current[i] = el; }} material={m} renderOrder={4} />
      ))}
    </>
  );
}

/** Een straal van het kanon naar een raam: de boog, zijn nevel en de druppels die eraf vallen. */
function straalBoog(van: Vector3, doel: Vector3) {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const f = i / 23;
    return new Vector3().lerpVectors(van, doel, f).setY(van.y + (doel.y - van.y) * f + Math.sin(Math.PI * f) * 2.2);
  });
  return new CatmullRomCurve3(pts);
}

/**
 * Na een brand: het vuur slaat uit het raam en is al overgeslagen naar het raam erboven
 * (vlammen, gloed, vonken en dikke zwarte rook). De brandweer spuit eerst het onderste raam
 * uit, dan zwenkt de straal naar boven; elk vuur zakt onder het water, de rook wordt witte
 * stoom, het roet blijft op de gevel. Het water dat de brand doofde, staat daarna binnen.
 */
function Brand({ raam: r, boven, aan, roet, start, reduced }: { raam: WsBeeld["brandRaam"]; boven: WsBeeld["brandBoven"]; aan: boolean; roet: boolean; start: MutableRefObject<number>; reduced: boolean }) {
  const huis = useHuis();
  const zuinig = budget3D() === "zuinig";
  const DRUP = zuinig ? 20 : 44;
  const raam = useMemo(() => r ?? { x: huis.w / 2, b: 1.2, y0: 0.3 + 0.9, y1: 0.3 + 2.2 }, [r, huis.w]);
  const zGevel = huis.l + 0.24 + 0.015;
  const straalTex = useMemo(straalTextuur, []);
  const straalMat = useMemo(() => new MeshBasicMaterial({ color: "#e4f0f7", alphaMap: straalTex, transparent: true, opacity: 0, depthWrite: false }), [straalTex]);
  const nevelMat = useMemo(() => new MeshBasicMaterial({ color: "#f2f7fa", alphaMap: straalTex, transparent: true, opacity: 0, depthWrite: false }), [straalTex]);
  const spatMat = useMemo(() => new MeshBasicMaterial({ color: "#eaf3f8", transparent: true, opacity: 0.75, depthWrite: false }), []);
  const dropMat = useMemo(() => new MeshBasicMaterial({ color: "#e6f0f6", transparent: true, opacity: 0.7, depthWrite: false }), []);
  useEffect(() => () => { for (const x of [straalTex, straalMat, nevelMat, spatMat, dropMat]) x.dispose(); }, [straalTex, straalMat, nevelMat, spatMat, dropMat]);
  // De stralen: van het kanon van de brandweerwagen naar het onderste raam, en daarna naar boven.
  const van = useMemo(() => brandweerPlek(huis.woning, huis.l, raam.x).kanon, [huis.woning, huis.l, raam.x]);
  const doelen = useMemo(() => [raam, ...(boven ? [boven] : [])].map((rr) => new Vector3(rr.x, (rr.y0 + rr.y1) / 2, zGevel)), [raam, boven, zGevel]);
  const SEG = 90;
  const stralen = useMemo(() => doelen.map((d) => {
    const boog = straalBoog(van, d);
    return { boog, kern: new TubeGeometry(boog, SEG, 0.075, 8, false), nevel: new TubeGeometry(boog, SEG, 0.22, 8, false) };
  }), [van, doelen]);
  useEffect(() => () => { for (const st of stralen) { st.kern.dispose(); st.nevel.dispose(); } }, [stralen]);
  const standen = useRef<VuurStand[]>([{ vuur: 0, stoom: 0, roet: 0, dicht: 1 }, { vuur: 0, stoom: 0, roet: 0, dicht: 1 }]);
  const standRef = useMemo(() => [0, 1].map((i) => ({ get current() { return standen.current[i]; }, set current(v) { standen.current[i] = v; } })), []);
  const spat = useRef<InstancedMesh>(null);
  const drup = useRef<InstancedMesh>(null);
  const kernRef = useRef<(Mesh | null)[]>([]);
  const nevelRef = useRef<(Mesh | null)[]>([]);
  const SPAT = 26;
  const sterkte = useRef(0);
  const roetSterkte = useRef(0);
  const groep = useRef<Group>(null);
  const p = useMemo(() => new Vector3(), []);
  useFrame(({ clock }, dt) => {
    // Het brandt al als je kijkt: geen aanloop. Doven gaat geleidelijk.
    sterkte.current = aan && sterkte.current < 0.05 ? 1 : naar(sterkte.current, aan ? 1 : 0, dt * 0.8);
    roetSterkte.current = naar(roetSterkte.current, roet ? 1 : 0, dt * 0.8);
    const s = sterkte.current, rt = roetSterkte.current;
    const t = clock.elapsedTime;
    const tb = reduced ? 99 : (performance.now() - start.current) / 1000;
    if (groep.current) groep.current.visible = s > 0.01 || rt > 0.01;
    const dicht = 1 - Math.min(1, huis.open.current * 4);
    // Per raam: wanneer de straal het raakt, en hoe het vuur dan zakt.
    const twee = doelen.length > 1;
    const raak = [BRAND.raak, BRAND.raak2];
    const blus = [BRAND.blussen, BRAND.blussen2];
    for (let i = 0; i < doelen.length; i++) {
      const geraakt = klem((tb - raak[i]) / 0.3);
      const vuur = s * (1 - zacht(klem((tb - raak[i]) / blus[i])));
      standen.current[i] = {
        vuur,
        stoom: s * geraakt * (1 - 0.6 * zacht(klem((tb - raak[i] - blus[i]) / 2))),
        roet: rt * (0.35 + 0.65 * klem(tb / 1.8)),
        dicht,
      };
    }
    // Welke straal spuit: eerst naar onder, vanaf `wissel` naar boven (hij groeit opnieuw uit).
    const naarBoven = twee && tb >= BRAND.wissel;
    const actief = naarBoven ? 1 : 0;
    const reik = naarBoven
      ? zacht(klem((tb - BRAND.wissel) / (BRAND.raak2 - BRAND.wissel)))
      : zacht(klem((tb - BRAND.straal) / (BRAND.raak - BRAND.straal)));
    straalMat.opacity = s * 0.85;
    nevelMat.opacity = s * 0.2;
    straalTex.offset.x = -t * 1.8;
    stralen.forEach((st, i) => {
      const tot = i === actief ? Math.floor(reik * SEG) * 8 * 6 : 0;
      st.kern.setDrawRange(0, tot);
      st.nevel.setDrawRange(0, tot);
      if (kernRef.current[i]) kernRef.current[i]!.visible = tot > 0;
      if (nevelRef.current[i]) nevelRef.current[i]!.visible = tot > 0;
    });
    const doel = doelen[actief];
    const geraaktNu = reik >= 1 ? 1 : 0;
    const sp = spat.current;
    if (sp) {
      sp.visible = geraaktNu > 0;
      for (let i = 0; i < SPAT; i++) {
        const f = (t * 1.8 + vast(i, 31)) % 1;
        const a = vast(i, 32) * Math.PI * 2;
        dummy.position.set(doel.x + Math.cos(a) * f * 0.9, doel.y + Math.sin(a) * f * 0.7 - f * f * 0.8, zGevel + 0.05 + f * 0.5);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(0.035 * (1 - f) * s + 1e-4);
        dummy.updateMatrix();
        sp.setMatrixAt(i, dummy.matrix);
      }
      sp.instanceMatrix.needsUpdate = true;
    }
    // Druppels die van de straal loskomen en naar beneden vallen: zo leest hij als water.
    const dr = drup.current;
    if (dr) {
      dr.visible = reik > 0.05 && tb > BRAND.straal;
      const boog = stralen[actief].boog;
      for (let i = 0; i < DRUP; i++) {
        const per = 0.9 + vast(i, 81) * 0.5;
        const f = ((t / per) + vast(i, 82)) % 1;
        const u0 = 0.25 + vast(i, 83) * 0.7;
        const zicht = u0 <= reik ? 1 : 0;
        boog.getPointAt(Math.min(u0, 1), p);
        const val = f * per;
        dummy.position.set(p.x + (vast(i, 84) - 0.5) * 0.25 * f, p.y - 0.5 * G * val * val * 0.35, p.z + (vast(i, 85) - 0.5) * 0.25 * f);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(0.03 * (1 - f) * zicht * s + 1e-4);
        dummy.updateMatrix();
        dr.setMatrixAt(i, dummy.matrix);
      }
      dr.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <group ref={groep} visible={false}>
      <Vuur raam={raam} zGevel={zGevel} stand={standRef[0]} />
      {boven && <Vuur raam={boven} zGevel={zGevel} stand={standRef[1]} />}
      {stralen.map((st, i) => (
        <group key={i}>
          <mesh ref={(el) => { kernRef.current[i] = el; }} geometry={st.kern} material={straalMat} renderOrder={4} frustumCulled={false} />
          <mesh ref={(el) => { nevelRef.current[i] = el; }} geometry={st.nevel} material={nevelMat} renderOrder={4} frustumCulled={false} />
        </group>
      ))}
      <instancedMesh ref={drup} args={[undefined, dropMat, DRUP]} frustumCulled={false} renderOrder={4}>
        <sphereGeometry args={[1, 5, 4]} />
      </instancedMesh>
      <instancedMesh ref={spat} args={[undefined, spatMat, SPAT]} frustumCulled={false} renderOrder={4}>
        <sphereGeometry args={[1, 6, 5]} />
      </instancedMesh>
    </group>
  );
}

/* ─────────────────────────── pomp ─────────────────────────── */

/** De dompelpomp: valt in het water, de slang loopt naar buiten, het peil zakt. */
function Pomp({ beeld, start, peil }: { beeld: WsBeeld; start: MutableRefObject<number>; peil: MutableRefObject<number> }) {
  const huis = useHuis();
  const gltf = useLoader(GLTFLoader, POMP);
  const model = useMemo(() => {
    const obj = gltf.scene.clone(true);
    obj.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return obj;
  }, [gltf]);
  const plek = beeld.pomp;
  // De slang: van de uitlaat over de vloer naar het voorraam, over de vensterbank naar buiten
  // en langs de gevel naar de straat. In de kelder recht omhoog naar het maaiveld.
  const slang = useMemo(() => {
    const y = huis.yf;
    const uit = new Vector3(plek.x + 0.06 * 1.8, y + 0.37 * 1.8, plek.z);
    const pts = beeld.slang
      ? (() => {
          const sx = beeld.slang.x, bank = y + beeld.slang.onder + 0.06;
          return [
            uit,
            new Vector3(uit.x + 0.15, uit.y + 0.15, plek.z + 0.2),
            new Vector3(uit.x + (sx - uit.x) * 0.3, y + 0.05, plek.z + (huis.l - plek.z) * 0.45),
            new Vector3(sx, y + 0.05, huis.l - 0.45),
            new Vector3(sx, bank + 0.1, huis.l - 0.12),
            new Vector3(sx, bank + 0.12, huis.l + 0.35),
            new Vector3(sx + 0.1, Math.max(0.05, bank - 1.2), huis.l + 0.55),
            ...(y > 0.5 ? [new Vector3(sx + 0.25, 0.05, huis.l + 1.1)] : []),
            new Vector3(sx + 0.8, 0.04, huis.l + 3.6),
          ];
        })()
      : [uit, new Vector3(uit.x, uit.y + 0.4, plek.z), new Vector3(uit.x, 0.3, plek.z), new Vector3(uit.x + 0.3, 0.05, huis.l + 0.6), new Vector3(uit.x + 0.8, 0.04, huis.l + 3.6)];
    return new TubeGeometry(new CatmullRomCurve3(pts, false, "catmullrom", 0.35), 160, 0.035, 10, false);
  }, [plek, beeld.slang, huis.yf, huis.l]);
  useEffect(() => () => slang.dispose(), [slang]);
  const slangMat = useMemo(() => new MeshStandardMaterial({ color: "#2b5fae", roughness: 0.45 }), []);
  useEffect(() => () => slangMat.dispose(), [slangMat]);
  const groep = useRef<Group>(null);
  const slangRef = useRef<Mesh>(null);
  const rimpel = useRef<Mesh>(null);
  const rimpelMat = useMemo(() => new MeshBasicMaterial({ color: "#eef4f7", transparent: true, opacity: 0.6, depthWrite: false }), []);
  useEffect(() => () => rimpelMat.dispose(), [rimpelMat]);
  useFrame(({ clock }) => {
    const t = (performance.now() - start.current) / 1000;
    const g = groep.current;
    if (g) {
      const p = klem((t - 0.2) / 0.6);
      g.visible = t > 0.2;
      g.position.set(plek.x, huis.yf + (1 - stuit(p)) * 1.6, plek.z);
      // Draait hij, dan trilt hij een beetje.
      g.rotation.z = t > 1 ? Math.sin(clock.elapsedTime * 60) * 0.006 : 0;
      g.scale.setScalar(1.8);
    }
    // De slang rolt uit nadat de pomp staat.
    const s = slangRef.current;
    if (s) {
      const k = klem((t - 0.8) / 0.9);
      s.visible = k > 0;
      s.geometry.setDrawRange(0, Math.floor(slang.index!.count * k / 6) * 6);
    }
    const r = rimpel.current;
    if (r) {
      const f = (clock.elapsedTime * 1.4) % 1;
      r.visible = t > 1.2 && peil.current > 0.01;
      r.position.set(plek.x, huis.yf + peil.current + 0.003, plek.z);
      r.scale.setScalar(0.2 + f * 0.6);
      rimpelMat.opacity = 0.55 * (1 - f);
    }
  });
  return (
    <>
      <group ref={groep} visible={false}><primitive object={model} /></group>
      <mesh ref={slangRef} geometry={slang} material={slangMat} castShadow visible={false} />
      <mesh ref={rimpel} rotation={[-Math.PI / 2, 0, 0]} material={rimpelMat} visible={false} renderOrder={3}>
        <ringGeometry args={[0.8, 1, 32]} />
      </mesh>
    </>
  );
}


/* ─────────────────────────── spuitend water (gedeeld) ─────────────────────────── */

const g3 = new Vector3(0, -9.81, 0);

/**
 * Een bundel water die uit één punt spuit: elk druppeltje vliegt in een boog (zwaartekracht) tot
 * het de vloer of het water raakt, en laat daar een spatkringetje. Uitgerekt langs zijn snelheid,
 * zodat de bundel als een straal leest en niet als losse bolletjes.
 */
function Spuit({ van, richting, snelheid, spreiding, n, bodem, aan, dik = 1 }: {
  van: Vector3; richting: Vector3; snelheid: number; spreiding: number; n: number;
  bodem: MutableRefObject<number>; aan: MutableRefObject<number>; dik?: number;
}) {
  const druppel = useRef<InstancedMesh>(null);
  const ring = useRef<InstancedMesh>(null);
  const RINGEN = Math.min(30, n);
  const druppelMat = useMemo(() => new MeshStandardMaterial({ color: "#d9ecf7", emissive: "#6d9cbf", emissiveIntensity: 0.4, roughness: 0.05, transparent: true, opacity: 0.88, envMapIntensity: 2 }), []);
  const ringMat = useMemo(() => new MeshBasicMaterial({ color: "#eef5f9", transparent: true, opacity: 0.75, depthWrite: false }), []);
  const ringGeo = useMemo(() => new RingGeometry(0.8, 1, 20), []);
  useEffect(() => () => { druppelMat.dispose(); ringMat.dispose(); ringGeo.dispose(); }, [druppelMat, ringMat, ringGeo]);
  // Per druppeltje een vaste beginsnelheid: een waaier rond de richting.
  const banen = useMemo(() => {
    const r = richting.clone().normalize();
    const zij = new Vector3(0, 1, 0).cross(r).normalize();
    const op = r.clone().cross(zij).normalize();
    return Array.from({ length: n }, (_, i) => {
      const a = (vast(i, 41) - 0.5) * 2 * spreiding, b = (vast(i, 42) - 0.5) * 2 * spreiding * 0.6;
      const v = r.clone().addScaledVector(zij, a).addScaledVector(op, b).normalize().multiplyScalar(snelheid * (0.75 + vast(i, 43) * 0.45));
      return { v, fase: vast(i, 44) };
    });
  }, [richting, snelheid, spreiding, n]);
  const p = useMemo(() => new Vector3(), []);
  const q = useMemo(() => new Vector3(), []);
  useFrame(({ clock, camera }) => {
    const d = druppel.current, rg = ring.current;
    if (!d || !rg) return;
    // In een film met de perspectiefcamera: geen druppel vlak voor de lens (die wordt een ballon).
    const lens = (camera as { isPerspectiveCamera?: boolean }).isPerspectiveCamera === true ? camera.position : null;
    const s = aan.current;
    d.visible = rg.visible = s > 0.01;
    if (s <= 0.01) return;
    const t0 = clock.elapsedTime;
    let ri = 0;
    banen.forEach((b, i) => {
      // Vliegtijd tot de bodem: y(t) = y0 + vy t - g t²/2 = bodem.
      const h = van.y - bodem.current, vy = b.v.y;
      const vlucht = (vy + Math.sqrt(vy * vy + 2 * 9.81 * Math.max(0.01, h))) / 9.81;
      const t = ((t0 * 0.9 + b.fase) % 1) * vlucht;
      p.copy(van).addScaledVector(b.v, t).addScaledVector(g3, 0.5 * t * t);
      q.copy(b.v).addScaledVector(g3, t);
      dummy.position.copy(p);
      dummy.lookAt(p.x + q.x, p.y + q.y, p.z + q.z);
      const k = s * (vast(i, 45) < s ? 1 : 0) * (lens && p.distanceToSquared(lens) < 1.2 ? 0 : 1);
      dummy.scale.set(0.014 * dik * k, 0.014 * dik * k, (0.05 + q.length() * 0.02) * k + 1e-4);
      dummy.updateMatrix();
      d.setMatrixAt(i, dummy.matrix);
      // Spatten: de eerste RINGEN druppels laten waar ze neerkomen een kringetje.
      if (ri < RINGEN && i % Math.max(1, Math.floor(n / RINGEN)) === 0) {
        const tl = vlucht;
        p.copy(van).addScaledVector(b.v, tl).addScaledVector(g3, 0.5 * tl * tl);
        const f = ((t0 * 0.9 + b.fase) % 1);
        const pr = f < 0.25 ? f / 0.25 : -1;
        dummy.position.set(p.x, bodem.current + 0.004, p.z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.setScalar(pr >= 0 ? (0.05 + pr * 0.25) * (1 - pr * 0.5) * k : 1e-4);
        dummy.updateMatrix();
        rg.setMatrixAt(ri++, dummy.matrix);
      }
    });
    d.instanceMatrix.needsUpdate = true;
    rg.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <instancedMesh ref={druppel} args={[undefined, druppelMat, n]} frustumCulled={false} renderOrder={4}>
        <sphereGeometry args={[1, 8, 6]} />
      </instancedMesh>
      <instancedMesh ref={ring} args={[ringGeo, ringMat, RINGEN]} frustumCulled={false} renderOrder={3} />
    </>
  );
}

/** Zachte nevel rond een punt: een paar lichte wolkjes die opwaaien en vervliegen. */
function Nevel({ bij, aan, kleur = "#eef4f8", grootte = 0.5, richting = new Vector3(0, 0.4, 0.6) }: {
  bij: Vector3; aan: MutableRefObject<number>; kleur?: string; grootte?: number; richting?: Vector3;
}) {
  const N = 8;
  const tex = useMemo(rookTextuur, []);
  const mats = useMemo(() => Array.from({ length: N }, () => new SpriteMaterial({ map: tex, color: kleur, transparent: true, opacity: 0, depthWrite: false })), [tex, kleur]);
  useEffect(() => () => { tex.dispose(); for (const m of mats) m.dispose(); }, [tex, mats]);
  const sprites = useRef<(Sprite | null)[]>([]);
  useFrame(({ clock }) => {
    sprites.current.forEach((sp, i) => {
      if (!sp) return;
      const f = ((clock.elapsedTime / 1.6 + i / N) % 1);
      sp.position.copy(bij).addScaledVector(richting, f);
      sp.scale.setScalar(grootte * (0.4 + f));
      mats[i].opacity = aan.current * 0.4 * Math.sin(Math.PI * f);
      sp.visible = aan.current > 0.01;
    });
  });
  return <>{mats.map((m, i) => <sprite key={i} ref={(el) => { sprites.current[i] = el; }} material={m} renderOrder={5} />)}</>;
}

/* ─────────────────────────── lek: de gesprongen leiding ─────────────────────────── */

/**
 * De koperen leiding tegen de achtermuur, opengescheurd op 1,45 m: daar spuit een waaier water
 * de kamer in, er loopt een straaltje langs de buis naar beneden en op de vloer groeit de plas.
 * De leiding schuift langs de muur tot er geen kast of keukenblok voor staat.
 */
function Leiding({ beeld, peil, bronNu }: { beeld: WsBeeld; peil: MutableRefObject<number>; bronNu: MutableRefObject<{ x: number; z: number } | null> }) {
  const huis = useHuis();
  const gltf = useLoader(GLTFLoader, LEIDING);
  const l0 = beeld.leiding!;
  // Een vrije plek langs de muur: geen meubel tussen de leiding en de kamer.
  const x = useMemo(() => {
    const k = huis.kamers.find((kk) => kk.verdieping === huis.act && l0.x >= kk.x && l0.x <= kk.x + kk.w && Math.abs(l0.z - kk.z) < 0.15);
    const vrij = (xx: number) => !huis.meubels.some((m) => m.vak.x0 < xx + 0.35 && m.vak.x1 > xx - 0.35 && m.vak.z0 < l0.z + 0.9 && m.vak.z1 > l0.z);
    for (const d of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6]) {
      const xx = l0.x + d;
      if (k && (xx < k.x + 0.35 || xx > k.x + k.w - 0.35)) continue;
      if (vrij(xx)) return xx;
    }
    return l0.x;
  }, [huis.kamers, huis.meubels, huis.act, l0.x, l0.z]);
  const model = useMemo(() => {
    const obj = gltf.scene.clone(true);
    obj.traverse((o) => { const m = o as Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return obj;
  }, [gltf]);
  // De leiding is op ware grootte een dun buisje: in de tekening wat dikker, zoals de toestellen.
  const DIK = 1.7;
  const lek = useMemo(() => {
    const e = gltf.scene.getObjectByName("lek");
    return new Vector3(x + (e?.position.x ?? 0), huis.yf + (e?.position.y ?? 1.45), l0.z + (e?.position.z ?? 0.08) * DIK);
  }, [gltf, x, huis.yf, l0.z]);
  const bodem = useRef(huis.yf);
  const aan = useRef(0);
  const richting = useMemo(() => new Vector3(0, 0.25, 1), []);
  useLayoutEffect(() => {
    bronNu.current = { x, z: l0.z + 1.0 };
    return () => { bronNu.current = null; };
  }, [x, l0.z, bronNu]);
  // Het straaltje langs de buis: een doorzichtige mantel met bewegende vegen naar beneden.
  const tex = useMemo(() => { const t = straalTextuur(); t.repeat.set(2, 1); return t; }, []);
  const mantelMat = useMemo(() => new MeshBasicMaterial({ color: "#e6f1f8", alphaMap: tex, transparent: true, opacity: 0, depthWrite: false }), [tex]);
  useEffect(() => () => { tex.dispose(); mantelMat.dispose(); }, [tex, mantelMat]);
  const mantel = useMemo(() => {
    const c = new CatmullRomCurve3([new Vector3(lek.x, lek.y, lek.z - 0.01), new Vector3(lek.x, lek.y - 0.6, l0.z + 0.07), new Vector3(lek.x, huis.yf + 0.02, l0.z + 0.07)]);
    return new TubeGeometry(c, 30, 0.05, 8, false);
  }, [lek, l0.z, huis.yf]);
  useEffect(() => () => mantel.dispose(), [mantel]);
  useFrame(({ clock }, dt) => {
    aan.current = naar(aan.current, l0.spuit && huis.act === beeld.open ? 1 : 0, dt * 1.2);
    bodem.current = huis.yf + Math.max(0.006, peil.current);
    tex.offset.x = clock.elapsedTime * 1.4;
    mantelMat.opacity = aan.current * 0.6;
  });
  return (
    <>
      <group position={[x, huis.yf, l0.z]} scale={[DIK, 1, DIK]}><primitive object={model} /></group>
      <mesh geometry={mantel} material={mantelMat} renderOrder={4} />
      <Spuit van={lek} richting={richting} snelheid={3.1} spreiding={0.42} n={budget3D() === "zuinig" ? 60 : 120} bodem={bodem} aan={aan} />
      {/* De kern van de straal: smal en dik, zodat je ziet waar het water vandaan komt. */}
      <Spuit van={lek} richting={richting} snelheid={3.3} spreiding={0.1} n={budget3D() === "zuinig" ? 30 : 60} bodem={bodem} aan={aan} dik={1.8} />
      <Nevel bij={lek} aan={aan} grootte={0.45} />
    </>
  );
}

/* ─────────────────────────── dak: het gat en het water erdoor ─────────────────────────── */

/** Een dakpan, zoals de textuur van het dak ze tekent (TEGELS.pannen in IsoHouse3D). */
const PAN_B = 0.27, PAN_L = 0.36;
/** De pannen die de storm meeneemt, (kolom, rij) rond de pan boven het lek; rij 1 ligt hogerop. Zoals panWeg in nat.ts. */
const WEG: [number, number][] = [[-1, 0], [0, 0], [1, 0], [0, 1], [1, 1], [0, -1], [1, -1]];
const isWeg = (c: number, r: number) => WEG.some(([a, b]) => a === c && b === r);

/** Zo hoog ligt het dakvlak boven punt z (voorste helling van een zadeldak; dakBouw). */
function dakHoogte(vlak: Vector4, z: number): number {
  return vlak.y + (vlak.x - z) * (vlak.z / vlak.w);
}

/**
 * Onderdakfolie met een scheur: een vorm met een rafelig gat (geen alpha, die tekent hier niet
 * betrouwbaar), en een lichtere, opgekrulde rand rond de scheur. In de vlakke coördinaten van de
 * folie; y wordt -z (naar de nok) als het vlak plat in het dak ligt.
 */
function folieVormen(): { folie: ShapeGeometry; rand: ShapeGeometry; wol: ShapeGeometry } {
  const scheur = (schaal: number) => Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2, r = (0.2 + vast(i, 71) * 0.16) * schaal;
    return new Vector2(Math.cos(a) * r * 1.15, -0.12 + Math.sin(a) * r * 0.85);
  });
  const vlak = new Shape([new Vector2(-0.95, -1), new Vector2(0.95, -1), new Vector2(0.95, 1), new Vector2(-0.95, 1)]);
  vlak.holes.push(new Path(scheur(1).reverse()));
  const rand = new Shape(scheur(1.12));
  rand.holes.push(new Path(scheur(1).reverse()));
  // De isolatie eronder is doorweekt en ingezakt: ook daar een (kleiner) gat, naar de zolder.
  const wol = new Shape([new Vector2(-0.95, -1), new Vector2(0.95, -1), new Vector2(0.95, 1), new Vector2(-0.95, 1)]);
  wol.holes.push(new Path(scheur(0.7).reverse()));
  return { folie: new ShapeGeometry(vlak), rand: new ShapeGeometry(rand), wol: new ShapeGeometry(wol) };
}

/** Isolatie tussen de kepers: gele glaswol, donker en plat waar het water erop valt. */
function wolTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#d9b45c";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = vast(i, 81) * 256, y = vast(i, 82) * 256, l = 6 + vast(i, 83) * 18;
    g.strokeStyle = vast(i, 84) > 0.5 ? "rgba(255,226,150,0.5)" : "rgba(150,110,40,0.35)";
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * (vast(i, 85) - 0.5), y + l * (vast(i, 86) - 0.5)); g.stroke();
  }
  // De natte plek onder de scheur.
  const r = g.createRadialGradient(128, 150, 10, 128, 150, 110);
  r.addColorStop(0, "rgba(96,66,24,0.75)");
  r.addColorStop(0.55, "rgba(116,84,34,0.4)");
  r.addColorStop(1, "rgba(90,64,26,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** Een wit kaartje met tekst, als sprite boven een plek in de scène (altijd leesbaar, nooit achter iets). */
function labelTextuur(tekst: string): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 900; c.height = 170;
  const g = c.getContext("2d")!;
  g.font = "700 50px 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif";
  // Breedte uit de tekst, met marge: het lettertype kan nog niet geladen zijn als we meten.
  const b = Math.min(880, g.measureText(tekst).width * 1.08 + 120), x0 = (900 - b) / 2;
  g.shadowColor = "rgba(0,0,0,0.25)"; g.shadowBlur = 16; g.shadowOffsetY = 4;
  g.fillStyle = "rgba(255,255,255,0.97)";
  g.beginPath(); g.roundRect(x0, 14, b, 104, 52); g.fill();
  // Een puntje naar beneden, naar het gat.
  g.beginPath(); g.moveTo(450 - 18, 116); g.lineTo(450, 150); g.lineTo(450 + 18, 116); g.fill();
  g.shadowColor = "transparent";
  g.fillStyle = "#c8102e";
  g.beginPath(); g.arc(x0 + 48, 66, 12, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#1d1d1f";
  g.textBaseline = "middle";
  g.fillText(tekst, x0 + 76, 68);
  const t = new CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

/**
 * Wat de dakscène over een herstart heen moet onthouden: wanneer het huis openging, of de doorsnede
 * er is, en het beeld waar de zoom vandaan kwam. Dat laatste stond eerst in DakGat zelf; laadde er
 * iets bij (het water in de kamer) en herstartte de scène, dan nam ze midden in de zoom een nieuw
 * beginbeeld en sprong de zoom heen en weer.
 */
interface DakFilm { door: number; snede: boolean; begin: { c: Vector3; e: number; klaar: boolean } }

/** Hoe ver de dakscène is (s): de wind grijpt de pannen terwijl de camera naar het dak zoomt. */
const PANNEN_WEG = 1.35, GAT_OPEN = 1.8, WATER_IN = 2.0;
/**
 * Het shot, in seconden vanaf de keuze. Het onweer barst meteen los; tot DAK staat het gewone beeld
 * stil in de stortregen. Dan zoomt de camera in ZOOM seconden naar het dak (halve beeldhoogte
 * DAK_E), en onderweg rukt de wind de pannen los (PANNEN_WEG). Tot SNEDE duwt ze nog rustig een
 * klein stuk naar het gat (DUW_E). Vanaf SNEDE schuift een
 * snijvlak in OPENEN seconden van voor de goot tot door het gat door het huis, zoals een
 * poppenhuis waarvan de voorkant opengaat, en glijdt de camera mee terug tot dak en kamer samen in
 * beeld staan (KAMER_E). Tot RUST trekt ze nog iets terug. De pagina opent de woning al op 1 s:
 * onder het dak, dus van buiten zie je dat niet, en de zware ombouw valt in het stilstaande beeld.
 */
const DAK = 0.6, ZOOM = 1.5, SNEDE = 3.7, OPENEN = 2.0, RUST = 8.5;
const DAK_E = 4.2, DUW_E = 3.8, KAMER_E = 3.3;
/**
 * De kamer door een echte lens, lager dan het isobeeld: je kijkt de opengesneden kamer in, met het
 * gat in het dak erboven en het water ertussen. De lens begint plat (0,3°, zo goed als het isobeeld)
 * en gaat tijdens het openen open, terwijl de blik zakt (KAMER_KIJK, van de kamer naar de camera).
 */
const KAMER_FOV = 26;
const KAMER_KIJK = new Vector3(0.44, 0.41, 0.8).normalize();
/** Waar het snijvlak ligt tegenover het gat (m): net door het gat, zodat het een inkeping in de dakrand is waar je het water door ziet vallen. */
const VOOR_GAT = -0.05;
const logLerp = (a: number, b: number, u: number) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * u);

/**
 * Dak of regen, als één shot. In het onweer rukt de wind zes pannen los: vijf vliegen weg, één
 * schuift van het dak. Het gat volgt het raster van de pannen (het huis knipt ze weg, nat.ts), en
 * eronder ligt wat er echt onder pannen ligt: panlatten, tengellatten, een gescheurde folie en
 * natte isolatie tussen de kepers. Het regenwater loopt over de pannen naar het gat en valt erin.
 *
 * Daarna gaat de voorkant van het huis open als een poppenhuis (dakSnede.doorsnede): een snijvlak
 * schuift tot door het gat, terwijl de camera (huis.regie) meeglijdt tot het dak met het gat en de
 * kamer eronder samen in beeld staan, en je het water door het dak de kamer in ziet vallen.
 */
function DakGat({ beeld, start, label, reduced, film }: { beeld: WsBeeld; start: MutableRefObject<number>; label: string; reduced: boolean; film: MutableRefObject<DakFilm> }) {
  const huis = useHuis();
  const vlak = huis.dakSnede.vlak;
  const gat = beeld.dakGat!;
  // De pan boven het lek: kolom en rij (vanaf de goot), en waar haar midden ligt.
  const plek = useMemo(() => {
    const sin = vlak.z, cos = vlak.w, h = Math.atan2(sin, cos);
    const c0 = Math.floor(gat.x / PAN_B), r0 = Math.floor((vlak.x - gat.z) / cos / PAN_L);
    const langs = (r0 + 0.5) * PAN_L;
    const midden = new Vector3((c0 + 0.5) * PAN_B, vlak.y + langs * sin, vlak.x - langs * cos);
    // Zwaartekracht in de assen van het dakvlak (x, normaal, naar de goot).
    const zw = new Vector3(0, -9.81 * cos, 9.81 * sin);
    return { c0, r0, h, midden, langs, zw };
  }, [gat.x, gat.z, vlak]);
  const { materiaal } = huis;
  const panMat = useMemo(() => materiaal("pannen") ?? new MeshStandardMaterial({ color: "#3b3e42", roughness: 0.6 }), [materiaal]);
  // Eén pan: de uv's in meters, zoals het dak, zodat de textuur er precies één pan op tekent.
  const panGeo = useMemo(() => {
    const g = new BoxGeometry(PAN_B - 0.006, 0.03, PAN_L - 0.006);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.003 + uv.getX(i) * (PAN_B - 0.006), 0.003 + uv.getY(i) * (PAN_L - 0.006));
    return g;
  }, []);
  useEffect(() => () => panGeo.dispose(), [panGeo]);
  const pannen = useRef<(Mesh | null)[]>([]);
  // Per pan: wanneer de wind ze grijpt, hun vlucht (in de assen van het dakvlak) en draaiing.
  const vlieg = useMemo(() => WEG.map(([c, r], i) => ({
    c, r,
    t: PANNEN_WEG + [0.05, 0, 0.16, 0.1, 0.22, 0.12, 0.19][i],
    schuift: c === 0 && r === -1,
    v: new Vector3(1.6 + vast(i, 91) * 1.6, 2.2 + vast(i, 92) * 1.6, -0.6 + vast(i, 93) * 1.6),
    spin: new Vector3((vast(i, 94) - 0.5) * 14, (vast(i, 95) - 0.5) * 8, (vast(i, 96) - 0.5) * 12),
  })), []);

  // Wat onder de pannen ligt.
  const hout = useMemo(() => new MeshStandardMaterial({ color: "#7a5f44", roughness: 0.9 }), []);
  const keperHout = useMemo(() => new MeshStandardMaterial({ color: "#7a5f43", roughness: 0.9 }), []);
  const rand = useMemo(() => new MeshStandardMaterial({ color: "#45484c", roughness: 0.8 }), []);
  const vormen = useMemo(folieVormen, []);
  // De vorm heeft uv's in meters (-0,95..0,95 bij -1..1): rek de textuur over het hele vlak.
  const wolTex = useMemo(() => { const tx = wolTextuur(); tx.repeat.set(1 / 1.9, 1 / 2); tx.offset.set(0.5, 0.5); return tx; }, []);
  const folie = useMemo(() => new MeshStandardMaterial({ color: "#2a2d31", roughness: 0.3, side: DoubleSide }), []);
  const folieRand = useMemo(() => new MeshStandardMaterial({ color: "#555a60", roughness: 0.4, side: DoubleSide }), []);
  // Licht van zichzelf: onder het dak ligt ze in de schaduw en zou ze zwart lezen.
  const wol = useMemo(() => new MeshStandardMaterial({ map: wolTex, emissiveMap: wolTex, emissive: "#ffffff", emissiveIntensity: 0.12, roughness: 0.95, color: "#9c8a62" }), [wolTex]);
  const binnenMats = useMemo(() => [hout, keperHout, rand, folie, folieRand, wol], [hout, keperHout, rand, folie, folieRand, wol]);
  // Wat onder de pannen ligt, scheurt mee open met het dak: precies dezelfde rand.
  // (De randen niet: die liggen in de pannen, waar het huis het gat al knipt.)
  const { snijMee } = huis;
  useLayoutEffect(() => { for (const m of [hout, keperHout, folie, folieRand, wol]) snijMee(m); }, [hout, keperHout, folie, folieRand, wol, snijMee]);
  const randRef = useRef<Group>(null);
  useEffect(() => () => { for (const m of binnenMats) m.dispose(); wolTex.dispose(); vormen.folie.dispose(); vormen.rand.dispose(); vormen.wol.dispose(); }, [binnenMats, wolTex, vormen]);
  // De gebroken randen van de pannen rond het gat: een donkere strook waar een pan ophoudt.
  const randen = useMemo(() => {
    const uit: { x: number; z: number; sx: number; sz: number }[] = [];
    for (const [c, r] of WEG) {
      const x = c * PAN_B, z = -r * PAN_L;
      if (!isWeg(c - 1, r)) uit.push({ x: x - PAN_B / 2, z, sx: 0.012, sz: PAN_L });
      if (!isWeg(c + 1, r)) uit.push({ x: x + PAN_B / 2, z, sx: 0.012, sz: PAN_L });
      if (!isWeg(c, r + 1)) uit.push({ x, z: z - PAN_L / 2, sx: PAN_B, sz: 0.012 });
      if (!isWeg(c, r - 1)) uit.push({ x, z: z + PAN_L / 2, sx: PAN_B, sz: 0.012 });
    }
    return uit;
  }, []);
  const binnen = useRef<Group>(null);

  // Nat glimmende pannen boven het gat, waar het water naartoe loopt.
  const normaal = useNormaal();
  const { m: natMat, u: natU } = useMemo(() => {
    const w = waterMateriaal(normaal, "#30363c", 0.35);
    w.m.polygonOffset = true; w.m.polygonOffsetFactor = -4; w.m.polygonOffsetUnits = -4;
    return w;
  }, [normaal]);
  useEffect(() => () => natMat.dispose(), [natMat]);
  const natRef = useRef<Mesh>(null);
  // Regenwater: glijdt over de pannen naar het gat, valt over de rand op de folie en loopt de scheur in.
  const N = 32;
  const loop = useRef<InstancedMesh>(null);
  const loopMat = useMemo(() => new MeshStandardMaterial({ color: "#cfe2ee", emissive: "#4f7c9c", emissiveIntensity: 0.25, roughness: 0.05, transparent: true, opacity: 0.6 }), []);
  useEffect(() => () => loopMat.dispose(), [loopMat]);

  const labelTex = useMemo(() => labelTextuur(label), [label]);
  const labelMat = useMemo(() => new SpriteMaterial({ map: labelTex, transparent: true, opacity: 0, depthTest: false, depthWrite: false }), [labelTex]);
  useEffect(() => () => { labelTex.dispose(); labelMat.dispose(); }, [labelTex, labelMat]);
  const labelRef = useRef<Sprite>(null);

  // Het shot: één pad door de tijd (huis.regie), zie HOU, DUW, SNEDE en RUST.
  const shot = useMemo(() => ({ c: new Vector3(), e: 4, fov: 0, kijk: new Vector3(), meteen: true }), []);
  const begin = film.current.begin;
  const boven = useMemo(() => new Vector3(), []);
  const duw = useMemo(() => new Vector3(), []);
  const kamer = useMemo(() => new Vector3(), []);
  // Alleen bij het weggaan opruimen: `huis` zelf verandert als de woning opengaat (een andere
  // actieve laag), en dan mag het shot niet even wegvallen; regie en dakSnede blijven dezelfde.
  const { regie, dakSnede } = huis;
  useEffect(() => () => {
    regie.current = null;
    dakSnede.straal = null;
    dakSnede.midden = null;
    dakSnede.onderDak = false;
    dakSnede.doorsnede = null;
    dakSnede.pannen.z = 0;
  }, [regie, dakSnede]);

  useFrame(({ clock, camera, size }) => {
    const o = huis.open.current;
    const nu = performance.now();
    const t = reduced ? 9 : (nu - start.current) / 1000;
    const er = beeld.fase === "klaar" ? 0 : 1;
    const { c0, r0, midden, zw } = plek;

    // Het gat in het dak: het huis knipt de pannen weg zodra de wind ze grijpt.
    huis.dakSnede.pannen.set(c0, r0, er && t >= PANNEN_WEG ? 1 : 0, 0);

    // De camera: drie beelden met een snede ertussen (zie DAK, SNEDE).
    const speelt = !reduced && beeld.fase === "oorzaak";
    if (speelt) {
      // Het beeld waar we vandaan komen: het eerste beeld staat stil, zonder sprong.
      if (!begin.klaar) {
        const cam = camera as OrthographicCamera;
        begin.e = size.height / (2 * Math.max(1e-3, cam.zoom));
        begin.c.copy(cam.position).addScaledVector(huis.assen.kijk, -60);
        begin.klaar = true;
      }
      shot.fov = 0;
      if (t < DAK) {
        shot.c.copy(begin.c);
        shot.e = begin.e;
      } else if (t < SNEDE) {
        // Eén zoom van het straatbeeld naar het dak (de pannen vliegen onderweg), het gat iets
        // onder het midden (het kaartje erboven); daarna een rustige duw. Eén vloeiende lijn.
        const z = zacht(klem((t - DAK) / ZOOM));
        const u = zacht(klem((t - DAK - ZOOM) / (SNEDE - DAK - ZOOM)));
        boven.copy(midden).y += 0.55;
        duw.copy(midden).y += 0.3;
        shot.c.copy(begin.c).lerp(boven, z).lerp(duw, u);
        shot.e = logLerp(begin.e, DAK_E, z) * Math.pow(DUW_E / DAK_E, u);
      } else {
        // Het huis gaat open als een poppenhuis; de camera glijdt mee terug tot het dak met het
        // gat en de kamer eronder samen in beeld staan, en trekt daarna nog rustig iets terug.
        const u = zacht(klem((t - SNEDE) / OPENEN));
        const lens = zacht(klem((t - SNEDE - 0.15) / (OPENEN + 0.4)));
        const rust = zacht(klem((t - SNEDE - OPENEN) / (RUST - SNEDE - OPENEN)));
        duw.copy(midden).y += 0.3;
        kamer.set(gat.x - 0.1, huis.yf + 2.05, gat.z - 0.6);
        shot.c.copy(duw).lerp(kamer, u);
        // Daarna drijft het beeld nog heel licht opzij, zonder te zoomen.
        shot.c.x += 0.25 * rust;
        shot.e = logLerp(DUW_E, KAMER_E, u);
        shot.fov = 0.3 + (KAMER_FOV - 0.3) * lens;
        shot.kijk.copy(huis.assen.kijk).lerp(KAMER_KIJK, lens).normalize();
      }
      huis.regie.current = shot;
    } else {
      if (huis.regie.current === shot) huis.regie.current = null;
      begin.klaar = false;
    }
    if (t < 0.05) begin.klaar = false;

    // De woning staat al open onder het dak (de pagina opent ze vroeg, je ziet het niet). Op SNEDE
    // gaat de voorkant eraf als bij een poppenhuis: een snijvlak schuift van voor de goot tot vlak
    // voor het gat. Zolang het verhaal over de oorzaak gaat, blijft het zo: dak, gat en kamer samen.
    const open = beeld.open !== null && o > 0.001;
    if (open && film.current.door < 0 && o > 0.5 && (t >= SNEDE || !speelt)) film.current.door = nu;
    if (!open) film.current.door = -1;
    const snede = open && film.current.door >= 0 && (beeld.fase === "oorzaak" || beeld.fase === "schade");
    film.current.snede = snede;
    if (snede) {
      const u = speelt ? zacht(klem((nu - film.current.door) / 1000 / OPENEN)) : 1;
      const zVoor = huis.l + 0.7, zGat = gat.z + VOOR_GAT;
      huis.dakSnede.doorsnede = { z: zVoor + (zGat - zVoor) * u, yMin: huis.yf + 0.03 };
      huis.dakSnede.straal = null; huis.dakSnede.onderDak = false; huis.dakSnede.midden = null;
    } else if (beeld.open !== null) {
      // Onder het dak, voor de snede: door het gat zie je al in de kamer. Al vóór het huis begint
      // open te gaan: in het eerste frame waarin het opengaat, sneed het anders het dak zelf open.
      huis.dakSnede.midden = { x: midden.x, z: midden.z };
      huis.dakSnede.straal = 0.95;
      huis.dakSnede.onderDak = true;
      huis.dakSnede.doorsnede = null;
    } else { huis.dakSnede.straal = null; huis.dakSnede.onderDak = false; huis.dakSnede.midden = null; huis.dakSnede.doorsnede = null; }
    // Het dak blijft (open of dicht) zolang het verhaal over de oorzaak gaat; daarna weg met de woning.
    const dicht = film.current.door < 0 ? 1 : 0;
    const blijft = dicht > 0 || snede ? 1 : 0;
    const onder = er * klem((t - PANNEN_WEG) / 0.05) * blijft;
    if (binnen.current) binnen.current.visible = onder > 0.01;
    if (randRef.current) randRef.current.visible = blijft > 0;

    // De pannen die wegwaaien, in de assen van het dakvlak.
    pannen.current.forEach((m, i) => {
      if (!m) return;
      const p = vlieg[i];
      const tv = t - p.t;
      m.visible = !reduced && er > 0 && tv < 1.6 && blijft > 0;
      const x = p.c * PAN_B, z = -p.r * PAN_L;
      if (tv <= 0) { m.position.set(x, -0.012, z); m.rotation.set(0, 0, 0); return; }
      if (p.schuift) {
        // Deze schuift over de pannen naar de goot en valt eraf.
        const naarGoot = plek.langs - 0.18 + z;
        const a = zw.z * 0.55, tg = Math.sqrt((2 * Math.max(0.01, naarGoot - z)) / a);
        if (tv < tg) { m.position.set(x, 0.02, z + 0.5 * a * tv * tv); m.rotation.set(0, tv * 0.6, 0); return; }
        const tf = tv - tg, vz = a * tg;
        m.position.set(x, 0.02 + 0.5 * zw.y * tf * tf, naarGoot + vz * tf + 0.5 * zw.z * tf * tf);
        m.rotation.set(tf * 3, tg * 0.6, tf * 1.5);
        return;
      }
      // Eerst kantelt de wind de pan op aan haar onderrand, dan vliegt ze.
      const kantel = klem(tv / 0.12);
      const tf = Math.max(0, tv - 0.12);
      m.position.set(
        x + p.v.x * tf,
        -0.012 + kantel * 0.08 + p.v.y * tf + 0.5 * zw.y * tf * tf,
        z + p.v.z * tf + 0.5 * zw.z * tf * tf,
      );
      m.rotation.set(-kantel * 0.7 + p.spin.x * tf, p.spin.y * tf, p.spin.z * tf);
    });

    if (labelRef.current) {
      labelRef.current.position.set(midden.x, midden.y + 1.15, midden.z);
      // Weg zodra het huis opengaat: dan neemt het kaartje bij het water het over.
      labelMat.opacity = er * klem((t - GAT_OPEN) / 0.3) * (speelt ? 1 - klem((t - SNEDE) / 0.5) : dicht);
    }
    // Het natte vlak en het lopende water liggen op de pannen.
    const nat = er * klem((t - PANNEN_WEG) / (GAT_OPEN - PANNEN_WEG)) * blijft;
    natMat.opacity = 0.35 * nat;
    if (natRef.current) natRef.current.visible = nat > 0.01;
    natU.uTijd.value = clock.elapsedTime * 0.6;
    natU.uCirkel.value.set(midden.x, midden.z - 0.5, 1e3, 0);

    const m = loop.current;
    if (!m) return;
    const loopt = klem((t - WATER_IN) / 0.4) * er * blijft;
    m.visible = loopt > 0.01;
    for (let i = 0; i < N; i++) {
      const f = (clock.elapsedTime * 0.5 + vast(i, 61)) % 1;
      // Vijf smalle stroompjes langs de helling naar beneden, elk in zijn eigen baan.
      const zij = [-0.26, -0.11, 0.03, 0.16, 0.29][i % 5] + (vast(i, 62) - 0.5) * 0.03;
      // Hoe ver de pannen boven het gat doorlopen, tot net onder de nok.
      const top = Math.max(0.3, Math.min(2.0, (midden.z - huis.l / 2) / vlak.w - 0.4 - 1.5 * PAN_L));
      let x: number, y: number, z: number, lang: number;
      if (f < 0.62) {
        // Over de pannen naar het gat, in een smaller wordende trechter.
        const u = f / 0.62;
        x = zij * (1 - u * 0.35); y = 0.03; z = -1.5 * PAN_L - top * (1 - u); lang = 0.22;
      } else if (f < 0.72) {
        // Over de rand, op de folie.
        const u = (f - 0.62) / 0.1;
        x = zij * 0.4; y = 0.03 - 0.25 * u * u; z = -1.5 * PAN_L + 0.12 * u; lang = 0.1;
      } else {
        // Over de folie de scheur in.
        const u = (f - 0.72) / 0.28;
        x = zij * 0.4 * (1 - u); y = -0.218; z = -1.5 * PAN_L + 0.12 + u * 0.55; lang = 0.12 * (1 - u * 0.7);
      }
      dummy.position.set(x, y, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.006 * loopt, 0.003 * loopt, lang * 0.5 * loopt + 1e-4);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  const { midden, h } = plek;
  return (
    <>
      <sprite ref={labelRef} material={labelMat} scale={[3.7, 0.7, 1]} renderOrder={10} />
      <group position={midden} rotation={[h, 0, 0]}>
        {vlieg.map((_, i) => (
          <mesh key={i} ref={(el) => { pannen.current[i] = el; }} geometry={panGeo} material={panMat} castShadow visible={false} />
        ))}
        <mesh ref={natRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, -1.35]} material={natMat} renderOrder={2} visible={false}>
          <planeGeometry args={[0.9, 1.5]} />
        </mesh>
        <instancedMesh ref={loop} args={[undefined, loopMat, N]} frustumCulled={false} renderOrder={4}>
          <sphereGeometry args={[1, 8, 6]} />
        </instancedMesh>
        <group ref={binnen} visible={false}>
          {/* Gebroken randen van de pannen rondom. */}
          <group ref={randRef}>
            {randen.map((r, i) => (
              <mesh key={`r${i}`} position={[r.x, -0.016, r.z]} material={rand}>
                <boxGeometry args={[r.sx * 0.6, 0.03, r.sz]} />
              </mesh>
            ))}
            {/* Twee pannen die niet wegvlogen maar scheef op de rand van het gat bleven liggen. */}
            <mesh position={[PAN_B * 1.05, 0.03, -0.3]} rotation={[0.12, 0.25, -0.08]} geometry={panGeo} material={panMat} castShadow />
            <mesh position={[-PAN_B * 1.2, 0.025, 0.12]} rotation={[-0.06, -0.35, 0.1]} scale={[0.75, 1, 0.6]} geometry={panGeo} material={panMat} castShadow />
          </group>
          {/* Panlatten, dwars op de helling, onder de bovenrand van elke rij pannen. */}
          {[-2, -1, 0, 1, 2].map((r) => (
            <mesh key={`l${r}`} position={[0, -0.19, -r * PAN_L - 0.12]} material={hout} receiveShadow castShadow>
              <boxGeometry args={[1.7, 0.026, 0.05]} />
            </mesh>
          ))}
          {/* Tengellatten en kepers, langs de helling. */}
          {/* Twee kepers, naast het gat: de camera vliegt ertussen door. */}
          {[-0.78, 0.8].map((x) => (
            <group key={`k${x}`}>
              <mesh position={[x, -0.214, 0]} material={hout} receiveShadow>
                <boxGeometry args={[0.035, 0.022, 2.4]} />
              </mesh>
              <mesh position={[x, -0.335, 0]} material={keperHout} receiveShadow>
                <boxGeometry args={[0.07, 0.18, 2.4]} />
              </mesh>
            </group>
          ))}
          {/* Onderdakfolie, gescheurd waar het water erdoor ging, en natte isolatie eronder. */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.226, 0]} geometry={vormen.folie} material={folie} receiveShadow />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.224, 0]} geometry={vormen.rand} material={folieRand} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.285, 0]} geometry={vormen.wol} material={wol} receiveShadow />
        </group>
      </group>
    </>
  );
}

/** Een smal, onderbroken lint water: lange en korte vegen met gaten ertussen; schuift naar beneden. */
function lintTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 32; c.height = 256;
  const g = c.getContext("2d")!;
  let y = 0, i = 0;
  while (y < 256) {
    const l = 10 + vast(i, 31) * 60, gat = 4 + vast(i, 32) * 26;
    const w = 10 + vast(i, 33) * 14, x = (32 - w) / 2 + (vast(i, 34) - 0.5) * 6;
    const r = g.createLinearGradient(x, 0, x + w, 0);
    r.addColorStop(0, "rgba(255,255,255,0)"); r.addColorStop(0.5, `rgba(255,255,255,${0.55 + vast(i, 35) * 0.45})`); r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r;
    g.fillRect(x, y, w, l);
    y += l + gat; i++;
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  return t;
}

/**
 * Het water dat door het gat en het plafond binnenkomt. Geen dikke straal: zoals een echt lek
 * een paar smalle, onderbroken linten en losse druppels, die spatten waar ze neerkomen. Dat is niet
 * altijd de vloer: elk straaltje kijkt (een straal naar beneden door de scène) wat eronder staat.
 * Eerst viel het water dwars door het voeteneinde van het bed tot op de vloer (Brent, 27-11-2026).
 * Op een meubel groeit een natte vlek; de plas op de vloer groeit ernaast, waar het eraf loopt.
 * Het kaartje verschijnt als het huis open is.
 */
const LEKKEN: [number, number, number][] = [[0, 0, 1], [0.3, -0.14, 0.7], [-0.2, 0.24, 0.55]];
/** Zachte, iets rafelige natte vlek: donker in het midden, uitlopend naar de rand. */
function vlekTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2, r = 18 + vast(i, 71) * 14;
    const x = 64 + Math.cos(a) * 16 * vast(i, 72), y = 64 + Math.sin(a) * 16 * vast(i, 73);
    const gr = g.createRadialGradient(x, y, 0, x, y, r + 26);
    gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(0.6, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(c);
}
/** Liggen deze en al haar ouders in beeld? Een straal raakt ook wat onzichtbaar is. */
const zichtbaar = (o: Object3D | null): boolean => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
function Giet({ x, z, peil, aan, label, film }: { x: number; z: number; peil: MutableRefObject<number>; aan: MutableRefObject<number>; label: string; film: MutableRefObject<DakFilm> }) {
  const huis = useHuis();
  const { scene } = useThree();
  const plafond = huis.yf + H - 0.04;
  const dakY = useMemo(() => dakHoogte(huis.dakSnede.vlak, z), [huis.dakSnede.vlak, z]);
  const bronnen = useMemo(() => LEKKEN.map(([dx, dz]) => new Vector3(x + dx, plafond, z + dz)), [x, z, plafond]);
  /** Per straaltje: waar het neerkomt (hoogte), en of dat een meubel is. Plus elk zijn eigen bodem voor de druppels. */
  const raak = useMemo(() => LEKKEN.map(() => ({ y: huis.yf, meubel: false, normaal: new Vector3(0, 1, 0) })), [huis.yf]);
  const bodems = useMemo(() => LEKKEN.map(() => ({ current: huis.yf })), [huis.yf]);
  const straal = useMemo(() => new Raycaster(), []);
  const volgende = useRef(0);
  const tex = useMemo(lintTextuur, []);
  const mat = useMemo(() => new MeshStandardMaterial({ color: "#cfe4f2", emissive: "#3d6a8c", emissiveIntensity: 0.25, roughness: 0.05, envMapIntensity: 2, alphaMap: tex, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide }), [tex]);
  useEffect(() => () => { tex.dispose(); mat.dispose(); }, [tex, mat]);
  // Een eenheidsvlak (hoogte 1, onderaan op 0), per lint gekruist zodat het van elke kant leest.
  const geo = useMemo(() => { const g = new PlaneGeometry(1, 1); g.translate(0, 0.5, 0); return g; }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  const linten = useRef<(Mesh | null)[]>([]);
  const neer = useMemo(() => new Vector3(0, -1, 0), []);
  // De natte vlek op een meubel (een donkere, zachte schijf op het geraakte vlak).
  const vlekTex = useMemo(vlekTextuur, []);
  const vlekMat = useMemo(() => new MeshBasicMaterial({ color: "#56636e", alphaMap: vlekTex, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), [vlekTex]);
  useEffect(() => () => { vlekTex.dispose(); vlekMat.dispose(); }, [vlekTex, vlekMat]);
  const vlek = useRef<Mesh>(null);
  const vlekSinds = useRef(-1);
  const voet = useMemo(() => new Vector3(x, huis.yf + 0.08, z), [x, z, huis.yf]);
  const o = useMemo(() => new Vector3(), []);
  useFrame(({ clock, camera }) => {
    const vloer = huis.yf + Math.max(0.006, peil.current);
    tex.offset.y = clock.elapsedTime * 1.6;
    mat.opacity = aan.current * 0.75;
    // In de doorsnede komt het van het gat in het dak; anders van het plafond.
    const top = film.current.snede ? dakY - 0.18 : plafond;
    const nu = performance.now();
    // Wat staat er onder elk straaltje? Een paar keer per seconde: meubels laden later in.
    if (nu > volgende.current) {
      volgende.current = nu + 400;
      straal.camera = camera;
      const sn = huis.dakSnede.doorsnede;
      LEKKEN.forEach(([dx, dz], i) => {
        // Onder het dakbeschot en de kepers vertrekken, die liggen erboven.
        o.set(x + dx, Math.min(top - 0.5, huis.yf + 2.4), z + dz);
        straal.set(o, neer);
        straal.far = o.y - huis.yf + 0.1;
        const r = raak[i];
        r.y = huis.yf; r.meubel = false; r.normaal.set(0, 1, 0);
        for (const h of straal.intersectObjects(scene.children, true)) {
          const ob = h.object as Mesh;
          if ((ob as unknown as { isInstancedMesh?: boolean }).isInstancedMesh || (ob as unknown as { isSprite?: boolean }).isSprite || ob.userData.water || !zichtbaar(ob)) continue;
          const m = ob.material as { transparent?: boolean; opacity?: number } | undefined;
          if (m && !Array.isArray(m) && m.transparent && (m.opacity ?? 1) < 0.5) continue;
          // Wat de doorsnede wegsnijdt, staat er voor het oog niet meer.
          if (sn && h.point.z > sn.z && h.point.y > sn.yMin) continue;
          if (h.point.y < huis.yf + 0.05) break;
          r.y = h.point.y; r.meubel = true;
          if (h.face) r.normaal.copy(h.face.normal).transformDirection(ob.matrixWorld);
          break;
        }
      });
    }
    LEKKEN.forEach((_, i) => { bodems[i].current = raak[i].meubel ? raak[i].y + 0.004 : vloer; bronnen[i].y = top; });
    linten.current.forEach((m, i) => {
      if (!m) return;
      const [dx, dz, sterk] = LEKKEN[i >> 1];
      const bodem = bodems[i >> 1].current;
      // Breder onderaan waar het lint openvalt; elk lint een eigen, iets wiebelende breedte.
      const b = (0.08 + 0.06 * sterk) * (1 + 0.15 * Math.sin(clock.elapsedTime * 3 + i));
      m.position.set(x + dx, bodem, z + dz);
      m.scale.set(b, Math.max(0.01, top - bodem), 1);
      m.rotation.y = (i & 1) * (Math.PI / 2) + i * 0.4;
    });
    // De nevel waar het hoofdstraaltje neerkomt.
    voet.set(x, bodems[0].current + 0.06, z);
    // De natte vlek waar het eerste straaltje een meubel raakt: groeit zolang het erop valt.
    const vi = raak.findIndex((r) => r.meubel);
    if (vlek.current) {
      const op = vi >= 0 && aan.current > 0.01;
      if (op && vlekSinds.current < 0) vlekSinds.current = nu;
      if (!op) vlekSinds.current = -1;
      const sec = vlekSinds.current < 0 ? 0 : (nu - vlekSinds.current) / 1000;
      vlek.current.visible = op;
      // Klein en op het raakpunt zelf: naar het midden van het meubel geschoven zweefde ze boven een
      // lager vlak (het dekbed naast het bankje) en las ze als een donker sikkeltje.
      const straalV = Math.min(0.2, 0.08 + sec * 0.03);
      if (op) {
        const r0 = raak[vi], vx = x + LEKKEN[vi][0], vz = z + LEKKEN[vi][1];
        vlek.current.position.set(vx, r0.y + 0.003, vz);
        vlek.current.lookAt(vx + r0.normaal.x, r0.y + r0.normaal.y, vz + r0.normaal.z);
      }
      vlek.current.scale.setScalar(straalV);
      vlekMat.opacity = aan.current * Math.min(0.32, 0.12 + sec * 0.035);
    }
    const sindsDoor = film.current.door < 0 ? -1 : (nu - film.current.door) / 1000;
    // Naast het vallende water, als het huis open is.
    if (bord.current) {
      bord.current.position.set(x + 0.5, huis.yf + 1.7, z + 0.5);
      // Door de lens even groot op het scherm als in het isobeeld: ongeveer 1/15 van de beeldhoogte.
      const pc = camera as PerspectiveCamera;
      const h = pc.isPerspectiveCamera ? 2 * pc.position.distanceTo(bord.current.position) * Math.tan(MathUtils.degToRad(pc.fov) / 2) / 15 : 0.7;
      bord.current.scale.set(h * (3.7 / 0.7), h, 1);
    }
    bordMat.opacity = aan.current * klem((sindsDoor - OPENEN + 0.2) / 0.4);
  });
  const bordTex = useMemo(() => labelTextuur(label), [label]);
  const bordMat = useMemo(() => new SpriteMaterial({ map: bordTex, transparent: true, opacity: 0, depthTest: false, depthWrite: false }), [bordTex]);
  useEffect(() => () => { bordTex.dispose(); bordMat.dispose(); }, [bordTex, bordMat]);
  const bord = useRef<Sprite>(null);
  return (
    <>
      {/* Twee linten (elk gekruist), het derde lek druppelt alleen. */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} ref={(el) => { linten.current[i] = el; }} geometry={geo} material={mat} renderOrder={4} userData={{ water: true }} />
      ))}
      <mesh ref={vlek} material={vlekMat} renderOrder={3} visible={false} userData={{ water: true }}>
        <circleGeometry args={[1, 24]} />
      </mesh>
      <sprite ref={bord} material={bordMat} scale={[3.7, 0.7, 1]} renderOrder={10} />
      {bronnen.map((b, i) => (
        <Spuit key={i} van={b} richting={neer} snelheid={0.3} spreiding={0.08} n={i === 0 ? 14 : 8} bodem={bodems[i]} aan={aan} dik={0.7} />
      ))}
      <Nevel bij={voet} aan={aan} grootte={0.5} richting={new Vector3(0, 0.4, 0.15)} />
    </>
  );
}

/* ─────────────────────────── overstroming: het water komt binnen ─────────────────────────── */

/**
 * Het water komt onder de voordeur door: een laag zo breed als de deur die van het peil op straat
 * over de dorpel naar binnen valt, met kolkend schuim aan de voet, waar ze in het water binnen
 * uitloopt. Zo zie je eerst waar het binnenkomt, en dan pas de vloer onderlopen.
 */
function Instroom({ beeld, peil, aan, buiten }: { beeld: WsBeeld; peil: MutableRefObject<number>; aan: MutableRefObject<number>; buiten: MutableRefObject<number> }) {
  const huis = useHuis();
  const d = beeld.instroom!;
  const tex = useMemo(() => { const t = straalTextuur(); t.repeat.set(2.5, 1); return t; }, []);
  const mat = useMemo(() => new MeshBasicMaterial({ color: "#ddd2b8", alphaMap: tex, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, side: DoubleSide }), [tex]);
  const schuimMat = useMemo(() => new MeshBasicMaterial({ color: "#efe8d8", transparent: true, opacity: 0.75, depthWrite: false }), []);
  useEffect(() => () => { tex.dispose(); mat.dispose(); schuimMat.dispose(); }, [tex, mat, schuimMat]);
  // In de assen van de deur: u langs de deur, v van buiten (-) naar binnen (+).
  const binnenKant = d.as === "x" ? (d.z > huis.l / 2 ? -1 : 1) : (d.x > huis.w / 2 ? -1 : 1);
  const b = Math.max(0.7, d.b - 0.08);
  const SEG = 14;
  // Langs de stroom SEG stukken: de textuur (strepen in u) schuift zo de kamer in. Een alfa per
  // hoekpunt laat de laag aan haar uiteinde zacht in het water binnen opgaan.
  const geo = useMemo(() => {
    const g = new PlaneGeometry(1, 1, SEG, 1);
    const kl = new Float32Array((SEG + 1) * 2 * 4);
    for (let r = 0; r < 2; r++) for (let j = 0; j <= SEG; j++) {
      const f = j / SEG, i = (r * (SEG + 1) + j) * 4;
      kl[i] = kl[i + 1] = kl[i + 2] = 1;
      kl[i + 3] = klem(f / 0.08) * (1 - zacht(klem((f - 0.45) / 0.55)));
    }
    g.setAttribute("color", new BufferAttribute(kl, 4));
    return g;
  }, []);
  useEffect(() => () => geo.dispose(), [geo]);
  /** Van de buitenkant van de gevel (onder de deur door) tot 2,6 m de kamer in. */
  const V0 = -T - 0.04, V1 = 2.6;
  const ref = useRef<Mesh>(null);
  const schuim = useRef<InstancedMesh>(null);
  const N = 26;
  useFrame(({ clock }) => {
    const tijd = clock.elapsedTime;
    // Stroomt alleen zolang het water buiten hoger staat dan binnen.
    const binnenY = huis.yf + Math.max(0.006, peil.current);
    const valt = klem((buiten.current - binnenY) / 0.05);
    const sterk = aan.current * valt;
    tex.offset.x = -tijd * 1.4;
    mat.opacity = 0.7 * sterk;
    const pos = geo.attributes.position;
    const dorpel = huis.yf + 0.025;
    for (let j = 0; j <= SEG; j++) {
      const v = V0 + (V1 - V0) * (j / SEG);
      // Over de dorpel (onder de deur door), en dan in een zachte bocht het water binnen in;
      // binnen waaiert de laag uit.
      // Binnen ligt ze bovenop het water dat er al staat (anders verdwijnt ze erin zodra het stijgt).
      const vlak = Math.max(dorpel, binnenY + 0.006);
      const y = v <= 0 ? Math.max(vlak, buiten.current - 0.01 + (vlak - buiten.current + 0.01) * klem((v - V0) / -V0)) : vlak;
      const breed = b * (1 + 1.4 * zacht(klem(v / V1)));
      for (let k = 0; k < 2; k++) {
        const u = (k === 0 ? -0.5 : 0.5) * breed;
        const idx = k * (SEG + 1) + j;
        if (d.as === "x") pos.setXYZ(idx, d.x + u, y, d.z + binnenKant * v);
        else pos.setXYZ(idx, d.x + binnenKant * v, y, d.z + u);
      }
    }
    pos.needsUpdate = true;
    geo.computeBoundingSphere();
    if (ref.current) ref.current.visible = sterk > 0.01;
    // Schuim waar de laag in het water binnen uitloopt: vlokjes die uitwaaieren en vergaan.
    const m = schuim.current;
    if (!m) return;
    m.visible = sterk > 0.01;
    for (let i = 0; i < N; i++) {
      const f = (tijd * 0.6 + vast(i, 71)) % 1;
      const u = (vast(i, 72) - 0.5) * b * (1 + f * 1.4);
      const v = 0.5 + f * 2.2;
      if (d.as === "x") dummy.position.set(d.x + u, binnenY + 0.006, d.z + binnenKant * v);
      else dummy.position.set(d.x + binnenKant * v, binnenY + 0.006, d.z + u);
      dummy.rotation.set(-Math.PI / 2, 0, 0);
      dummy.scale.setScalar((0.03 + 0.05 * vast(i, 73)) * (1 - f) * sterk + 1e-4);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <>
      <mesh ref={ref} geometry={geo} material={mat} renderOrder={4} frustumCulled={false} visible={false} />
      <instancedMesh ref={schuim} args={[undefined, schuimMat, N]} frustumCulled={false} renderOrder={4}>
        <circleGeometry args={[1, 10]} />
      </instancedMesh>
    </>
  );
}

/* ─────────────────────────── bluswater: de uitgebrande kamer ─────────────────────────── */

function verkoolTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  // Een verkoolde kern (pikzwart, waar het het hardst brandde) en een bruine, rafelige rand van
  // geschroeid hout die naar buiten toe uitloopt.
  for (let i = 0; i < 22; i++) {
    const kern = i < 8;
    const af = kern ? 14 : 26, x = 64 + (vast(i, 81) - 0.5) * af * 2, y = 64 + (vast(i, 82) - 0.5) * af * 2;
    const r = kern ? 22 + vast(i, 83) * 18 : 16 + vast(i, 83) * 30;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, kern ? "rgba(10,8,7,0.95)" : "rgba(52,34,20,0.6)");
    gr.addColorStop(0.6, kern ? "rgba(18,13,10,0.6)" : "rgba(60,40,24,0.25)");
    gr.addColorStop(1, "rgba(40,28,18,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(c);
}

/** Roet op een muur: dicht en zwart bovenaan, met een golvende, zachte onderrand en wat vlekken. */
function roetMuurTextuur(): CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 64;
  const g = c.getContext("2d")!;
  g.filter = "blur(6px)";
  for (let x = 0; x < 256; x += 2) {
    const rand = 30 + Math.sin(x * 0.045 + 1.3) * 8 + Math.sin(x * 0.13) * 4 + (vast(x, 111) - 0.5) * 5;
    const gr = g.createLinearGradient(0, 0, 0, rand);
    gr.addColorStop(0, "rgba(255,255,255,0.9)");
    gr.addColorStop(0.5, "rgba(255,255,255,0.5)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(x, 0, 2, rand);
  }
  // Vlekken: wolken roet die lager doorzakten.
  for (let i = 0; i < 10; i++) {
    const x = vast(i, 112) * 256, y = 30 + vast(i, 113) * 14, r = 8 + vast(i, 114) * 12;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(255,255,255,0.45)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const t = new CanvasTexture(c);
  t.wrapS = RepeatWrapping;
  return t;
}

/**
 * Binnen na de brand: het vuur is uit, en dus ook het water. Wat je ziet, is wat het achterliet:
 * een verkoolde vloer bij het raam, roet op de muren, en een stille plas grauw bluswater die al
 * over de vloer ligt (Plas; die groeit bij bluswater niet meer aan). Een laatste sliert stoom
 * trekt nog op en verdwijnt. Stromend water hier las alsof de brand nog geblust werd.
 */
function Uitgebrand({ beeld, aan }: { beeld: WsBeeld; aan: MutableRefObject<number> }) {
  const huis = useHuis();
  const tex = useMemo(verkoolTextuur, []);
  const mat = useMemo(() => new MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }), [tex]);
  useEffect(() => () => { tex.dispose(); mat.dispose(); }, [tex, mat]);
  const raam = beeld.brandRaam;
  const begin = useRef(performance.now());
  /** De laatste stoom: trekt op en is na een paar seconden weg. */
  const stoom = useRef(0);
  const rook = useMemo(() => new Vector3(beeld.bron.x, huis.yf + 0.6, beeld.bron.z), [beeld.bron.x, beeld.bron.z, huis.yf]);
  // Roet op de binnenmuren van de kamer die brandde: de achtermuur en de linkermuur (die keren
  // naar de camera). Tot de snijhoogte, waar de opengewerkte muur stopt.
  const roetTex = useMemo(roetMuurTextuur, []);
  const roetMat = useMemo(() => new MeshBasicMaterial({ color: "#2a211b", alphaMap: roetTex, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), [roetTex]);
  useEffect(() => () => { roetTex.dispose(); roetMat.dispose(); }, [roetTex, roetMat]);
  const kamer = raam ? huis.kamers.find((k) => k.id === raam.kamer) : undefined;
  const roetH = HC - 0.04, roetY = huis.yf + HC - 0.02 - roetH / 2;
  useFrame(() => {
    mat.opacity = aan.current;
    roetMat.opacity = 0.6 * aan.current;
    const t = (performance.now() - begin.current) / 1000;
    stoom.current = aan.current * (1 - zacht(klem(t / 4.5)));
  });
  return (
    <>
      {/* Vóór de plas getekend (renderOrder): anders lag het roet over het water en zag je het niet. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[beeld.bron.x, huis.yf + 0.008, beeld.bron.z - 0.1]} material={mat} renderOrder={1}>
        <planeGeometry args={[4.2, 3.6]} />
      </mesh>
      {kamer && (
        <>
          <mesh position={[kamer.x + kamer.w / 2, roetY, kamer.z + 0.07]} material={roetMat} renderOrder={2}>
            <planeGeometry args={[kamer.w - 0.1, roetH]} />
          </mesh>
          <mesh rotation={[0, Math.PI / 2, 0]} position={[kamer.x + 0.07, roetY, kamer.z + kamer.l / 2]} material={roetMat} renderOrder={2}>
            <planeGeometry args={[kamer.l - 0.1, roetH]} />
          </mesh>
        </>
      )}
      <Nevel bij={rook} aan={stoom} kleur="#e2dfdb" grootte={1.0} richting={new Vector3(0.3, 2.4, -0.5)} />
    </>
  );
}

/* ─────────────────────────── camera ─────────────────────────── */

/** De camera zoomt in op waar het gebeurt: de leiding, het gat in het dak, de deur, de verbrande kamer. */
function useFocus(beeld: WsBeeld, bronNu: MutableRefObject<{ x: number; z: number } | null>) {
  const huis = useHuis();
  const hier = beeld.open !== null && huis.act === beeld.open;
  const sleutel = [beeld.fase, beeld.oorzaak, beeld.open, hier, huis.act, beeld.bron.x.toFixed(2), beeld.bron.z.toFixed(2)].join("|");
  useEffect(() => {
    const zet = (bp: Brandpunt | null) => { huis.brandpunt.current = bp; };
    if (beeld.fase !== "oorzaak") { zet(null); return undefined; }
    const yf = huis.yf;
    const V = (x: number, y: number, z: number) => new Vector3(x, y, z);
    let bp: Brandpunt | null = null;
    if (beeld.leiding && hier) {
      const b = bronNu.current ?? beeld.bron;
      bp = { pts: [V(b.x - 0.6, yf, beeld.leiding.z), V(b.x + 0.6, yf + H, beeld.leiding.z), V(b.x, yf, b.z + 1.2)], schaal: 0.5, passend: true };
    } else if (beeld.dakGat && beeld.open === null) {
      const y = dakHoogte(huis.dakSnede.vlak, beeld.dakGat.z);
      bp = { pts: [V(beeld.dakGat.x - 1.6, y - 1.4, beeld.dakGat.z), V(beeld.dakGat.x + 1.6, y + 1.6, beeld.dakGat.z + 0.6)], schaal: 0.45, passend: true };
    } else if (hier && beeld.dakGat) {
      // Van het dak mee naar beneden: het plafond waar het water doorkomt en de plas eronder.
      const b = beeld.bron;
      bp = { pts: [V(b.x - 1.4, yf, b.z - 1.2), V(b.x + 1.4, yf + H, b.z + 1.2)], schaal: 0.55, passend: true };
    } else if (hier && (beeld.instroom || beeld.brandRaam)) {
      const b = beeld.bron;
      bp = { pts: [V(b.x - 1.6, yf, b.z - 1.4), V(b.x + 1.6, yf + H * 0.7, b.z + 1.4)], schaal: 0.6, passend: true };
    }
    zet(bp);
    return () => zet(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sleutel]);
}

/* ─────────────────────────── de laag ─────────────────────────── */

/* ---------- Onder de vloer: een luik met de vloerverwarming in het water ---------- */

/** Het luik: 1,5 op 1 m, tot op de isolatie (tegel en chape eruit). Veel dieper getekend dan echt, zoals de leiding: anders zie je de lagen niet. */
const LUIK = { hb: 0.75, hd: 0.5, diep: 0.34 };
/** De uitgehaalde vloerstukken (50 cm, wat dikker getekend) en hoe ver de stapel naast de put ligt. */
const LUIK_TEGEL = { b: 0.5, dik: 0.028, n: 5, af: 0.45 };

/** De wand van de put: de lagen van de vloer in doorsnede, de chape onderaan donker van het water. */
function lagenTextuur(): CanvasTexture {
  const W = 256, Hh = 128;
  const c = document.createElement("canvas"); c.width = W; c.height = Hh;
  const g = c.getContext("2d")!;
  // Bovenaan de tegel met zijn lijmlaag (15%), dan de chape.
  g.fillStyle = "#c9c4bb"; g.fillRect(0, 0, W, Hh);
  g.fillStyle = "#6f7276"; g.fillRect(0, 0, W, Hh * 0.08);
  g.fillStyle = "#e8e2d6"; g.fillRect(0, Hh * 0.08, W, Hh * 0.03);
  // Korrels in de chape.
  for (let i = 0; i < 900; i++) {
    const v = 150 + Math.floor(vast(i, 3) * 70);
    g.fillStyle = `rgba(${v},${v - 6},${v - 14},0.55)`;
    g.fillRect(vast(i, 5) * W, Hh * 0.11 + vast(i, 7) * Hh * 0.89, 1.5, 1.5);
  }
  // Het water trekt op in de chape: onderaan donker, met een rafelige rand.
  const nat = g.createLinearGradient(0, Hh * 0.35, 0, Hh);
  nat.addColorStop(0, "rgba(40,48,58,0)");
  nat.addColorStop(0.25, "rgba(40,48,58,0.45)");
  nat.addColorStop(1, "rgba(30,38,48,0.7)");
  g.fillStyle = nat;
  g.beginPath(); g.moveTo(0, Hh);
  for (let x = 0; x <= W; x += 8) g.lineTo(x, Hh * (0.42 + 0.1 * Math.sin(x * 0.07) + 0.06 * vast(x, 9)));
  g.lineTo(W, Hh); g.closePath(); g.fill();
  // De doorgesneden leidingen: rode rondjes in de chape, om de 15 cm.
  for (let x = 18; x < W; x += 40) {
    g.fillStyle = "#b8321f"; g.beginPath(); g.arc(x, Hh * 0.88, 6, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#3b1d18"; g.beginPath(); g.arc(x, Hh * 0.88, 3, 0, Math.PI * 2); g.fill();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/** De bodem: isolatieplaat met alu-folie en het raster van de leidingklemmen. */
function isolatieTextuur(): CanvasTexture {
  const W = 256, Hh = 180;
  const c = document.createElement("canvas"); c.width = W; c.height = Hh;
  const g = c.getContext("2d")!;
  const v = g.createLinearGradient(0, 0, W, Hh);
  v.addColorStop(0, "#c6cbd0"); v.addColorStop(0.5, "#dfe3e6"); v.addColorStop(1, "#b9bfc5");
  g.fillStyle = v; g.fillRect(0, 0, W, Hh);
  g.strokeStyle = "rgba(60,90,140,0.35)"; g.lineWidth = 1;
  for (let x = 0; x < W; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, Hh); g.stroke(); }
  for (let y = 0; y < Hh; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  // Vuil en slib dat het water meebracht.
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(90,80,60,${0.08 + vast(i, 2) * 0.12})`;
    g.beginPath(); g.ellipse(vast(i, 4) * W, vast(i, 6) * Hh, 6 + vast(i, 8) * 18, 4 + vast(i, 9) * 10, vast(i, 1) * 3, 0, Math.PI * 2); g.fill();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/**
 * Een vrije plek voor het luik: in een kamer die het water bereikte, niet onder een meubel of de
 * trap, niet in de plas. En ernaast een vrije plek voor de stapel uitgehaalde vloerstukken, liefst
 * links of achter de put (de camera kijkt van rechtsvoor: zo staat de stapel niet voor de put).
 */
function luikPlek(beeld: WsBeeld, huis: ReturnType<typeof useHuis>): { x: number; z: number; sx: number; sz: number } {
  const { hb, hd } = LUIK;
  const tb = LUIK_TEGEL.b / 2 + 0.08;
  const laag = huis.kamers.filter((k) => k.verdieping === huis.act);
  const trappen = huis.trappen.filter((t) => t.verdieping === huis.act || t.verdieping === huis.act - 1);
  const vrij = (x: number, z: number, bx: number, bz: number) =>
    !huis.meubels.some((m) => m.vak.x0 < x + bx + 0.15 && m.vak.x1 > x - bx - 0.15 && m.vak.z0 < z + bz + 0.15 && m.vak.z1 > z - bz - 0.15) &&
    !trappen.some((t) => t.x < x + bx + 0.2 && t.x + t.w > x - bx - 0.2 && t.z < z + bz + 0.2 && t.z + t.l > z - bz - 0.2);
  const plas = plasMax(beeld) + 0.5;
  const naast = [[-(hb + LUIK_TEGEL.af), 0], [0, -(hd + LUIK_TEGEL.af)], [hb + LUIK_TEGEL.af, 0], [0, hd + LUIK_TEGEL.af]];
  let beste: { x: number; z: number; sx: number; sz: number; score: number } | null = null;
  for (const k of laag) {
    const inKamer = (x: number, z: number, b: number) => x - b > k.x + 0.15 && x + b < k.x + k.w - 0.15 && z - b > k.z + 0.15 && z + b < k.z + k.l - 0.15;
    for (let x = k.x + hb + 0.3; x <= k.x + k.w - hb - 0.3; x += 0.2) {
      for (let z = k.z + hd + 0.3; z <= k.z + k.l - hd - 0.3; z += 0.2) {
        const d = Math.hypot(x - beeld.bron.x, z - beeld.bron.z);
        if (d < plas || d > beeld.r + 1 || !vrij(x, z, hb, hd)) continue;
        const stapel = naast.findIndex(([dx, dz]) => inKamer(x + dx, z + dz, tb) && vrij(x + dx, z + dz, tb, tb));
        // Liefst dicht bij de bron. De camera kijkt van rechtsvoor: vlak achter de voor- en
        // rechtermuur van de kamer (doorgesneden op 1,10 m) zie je de vloer niet.
        const achterMuur = Math.max(0, z + hd - (k.z + k.l - 1.3)) * 4 + Math.max(0, x + hb - (k.x + k.w - 0.8)) * 4;
        const score = Math.abs(d - (plas + 0.6)) + achterMuur + (stapel < 0 ? 3 : stapel * 0.4);
        const [dx, dz] = naast[Math.max(0, stapel)];
        if (!beste || score < beste.score) beste = { x, z, sx: x + dx, sz: z + dz, score };
      }
    }
  }
  if (beste) return beste;
  const x = klem(beeld.bron.x + 1.8, hb + 0.3, huis.w - hb - 0.3), z = klem(beeld.bron.z + 0.6, hd + 0.3, huis.l - hd - 0.3);
  return { x, z, sx: x - hb - LUIK_TEGEL.af, sz: z };
}

/** De vloer onder een punt: het materiaal van de afwerking (tegels, parket, planken), via een straal naar beneden. */
function vloerMateriaal(scene: Object3D, camera: Camera, x: number, yf: number, z: number, negeer: Object3D | null): Material | null {
  const straal = new Raycaster(new Vector3(x, yf + 2, z), new Vector3(0, -1, 0), 0, 2.2);
  // Sprites (vuur, rook, gloed) raken kan alleen met een camera.
  straal.camera = camera;
  let hits;
  try { hits = straal.intersectObjects(scene.children, true); } catch { return null; }
  for (const hit of hits) {
    let o: Object3D | null = hit.object;
    while (o && o !== negeer) o = o.parent;
    if (o) continue;
    if (Math.abs(hit.point.y - yf) > 0.03) continue;
    const m = (hit.object as Mesh).material;
    const mat = Array.isArray(m) ? m[hit.face?.materialIndex ?? 0] : m;
    if ((mat as MeshStandardMaterial)?.map) return mat;
  }
  return null;
}

/**
 * Water onder de vloer of in de vloerverwarming: een stuk vloer gaat open (de tegels en de chape
 * schuiven weg vanuit het midden) en je kijkt in de put: de lagen in doorsnede, de chape donker van
 * het opgetrokken water, en op de isolatie de rode leidingen van de vloerverwarming in een laagje
 * water dat glinstert. De vloer zelf tekent het gat (nat.ts, uWsD); dit tekent de put eronder.
 */
function Luik({ beeld, schade }: { beeld: WsBeeld; schade: MutableRefObject<Schade> }) {
  const huis = useHuis();
  const reduced = useReducedMotion();
  const plek = useMemo(() => luikPlek(beeld, huis), [beeld.bron.x, beeld.bron.z, beeld.r, huis.act, huis.kamers, huis.meubels, huis.trappen]); // eslint-disable-line react-hooks/exhaustive-deps
  const { hb, hd, diep } = LUIK;
  const mats = useMemo(() => {
    const lagen = lagenTextuur(), iso = isolatieTextuur();
    const wand = new MeshStandardMaterial({ map: lagen, roughness: 0.85, side: BackSide });
    const bodem = new MeshStandardMaterial({ map: iso, roughness: 0.45, metalness: 0.25 });
    const buis = new MeshStandardMaterial({ color: "#c8402a", roughness: 0.32 });
    const water = new MeshPhysicalMaterial({ color: "#3e5868", roughness: 0.04, transmission: 0, transparent: true, opacity: 0.55, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false });
    const rand = new MeshStandardMaterial({ color: "#f3efe7", roughness: 0.7 });
    return { wand, bodem, buis, water, rand, tex: [lagen, iso] };
  }, []);
  // De vloerverwarming: één leiding in lussen, om de 17 cm, met de bochten in de put; aanvoer en
  // retour lopen links onder de vloer weg.
  const buisGeo = useMemo(() => {
    const stap = 0.17, x0 = -hb + 0.14, x1 = hb - 0.14;
    const n = Math.max(2, Math.floor((hd * 2 - 0.16) / stap) + 1);
    const z0 = -((n - 1) * stap) / 2;
    const punten: Vector3[] = [new Vector3(-hb - 0.4, 0, z0)];
    for (let i = 0; i < n; i++) {
      const z = z0 + i * stap;
      const naarRechts = i % 2 === 0;
      const a = naarRechts ? x0 : x1, b = naarRechts ? x1 : x0;
      if (i > 0) punten.push(new Vector3(a, 0, z));
      punten.push(new Vector3((a + b) / 2, 0, z), new Vector3(b, 0, z));
      if (i < n - 1) {
        // Een halve cirkel naar de volgende rij.
        const r = stap / 2, kant = naarRechts ? 1 : -1;
        for (let k = 1; k < 6; k++) {
          const h = (k / 6) * Math.PI;
          punten.push(new Vector3(b + kant * Math.sin(h) * r, 0, z + r - Math.cos(h) * r));
        }
      }
    }
    const laatste = punten[punten.length - 1];
    punten.push(new Vector3(-hb - 0.4, 0, laatste.z));
    return new TubeGeometry(new CatmullRomCurve3(punten, false, "catmullrom", 0.1), 400, 0.016, 10, false);
  }, [hb, hd]);
  useEffect(() => () => { buisGeo.dispose(); for (const m of [mats.wand, mats.bodem, mats.buis, mats.water, mats.rand]) m.dispose(); for (const t of mats.tex) t.dispose(); }, [buisGeo, mats]);

  // De uitgehaalde vloerstukken: met het materiaal van de vloer zelf (de afwerking verschilt per
  // kamer), en een paar brokken chape. De vloer gebruikt vertexkleuren en uv's in meter.
  const tegelGeo = useMemo(() => {
    const { b, dik } = LUIK_TEGEL;
    const geo = new BoxGeometry(b, dik, b);
    const uv = geo.getAttribute("uv");
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * b, uv.getY(i) * b);
    geo.setAttribute("color", new BufferAttribute(new Float32Array(geo.getAttribute("position").count * 3).fill(1), 3));
    return geo;
  }, []);
  const tegelReserve = useMemo(() => new MeshStandardMaterial({ color: "#d8cdbd", roughness: 0.4 }), []);
  const brokMat = useMemo(() => new MeshStandardMaterial({ color: "#b4aea4", roughness: 0.95 }), []);
  useEffect(() => () => { tegelGeo.dispose(); tegelReserve.dispose(); brokMat.dispose(); }, [tegelGeo, tegelReserve, brokMat]);
  const { scene, camera } = useThree();
  const tegels = useRef<Group>(null);
  const vloerGezocht = useRef("");
  const tegelLig = useMemo(() => Array.from({ length: LUIK_TEGEL.n }, (_, i) => ({
    // Elk stuk ligt wat scheef op de stapel, en komt uit een ander deel van de put.
    draai: (vast(i, 3) - 0.5) * 0.5,
    dx: (vast(i, 5) - 0.5) * 0.06, dz: (vast(i, 6) - 0.5) * 0.06,
    van: [(vast(i, 7) - 0.5) * hb, (vast(i, 8) - 0.5) * hd] as const,
  })), [hb, hd]);

  const groep = useRef<Group>(null);
  const water = useRef<Mesh>(null);
  const randen = useRef<Group>(null);
  const open = useRef(0);
  const aan = beeld.onderVloer && huis.act === beeld.open;
  useEffect(() => () => { schade.current.luik = null; }, [schade]);
  // Eén object dat elk beeld bijgewerkt wordt, geen nieuw per beeld.
  const vak = useRef({ x: 0, z: 0, hb: 0, hd: 0 });
  useFrame(({ clock }, dt) => {
    // Dicht en in rust: niets te doen.
    if (!aan && open.current === 0) {
      if (schade.current.luik) schade.current.luik = null;
      if (groep.current?.visible) groep.current.visible = false;
      return;
    }
    open.current = reduced ? (aan ? 1 : 0) : naar(open.current, aan ? 1 : 0, dt * (aan ? 0.75 : 1.5));
    const o = open.current;
    // Eerst schuift de vloer open (een zachte versnelling), dan stijgt het water tussen de leidingen.
    const g = zacht(klem(o / 0.6));
    const b = hb * g, d = hd * g;
    const v = vak.current;
    v.x = plek.x; v.z = plek.z; v.hb = b; v.hd = d;
    schade.current.luik = o > 0.001 ? v : null;
    if (groep.current) groep.current.visible = o > 0.001;
    if (water.current) {
      const w = zacht(klem((o - 0.45) / 0.55));
      water.current.position.y = -diep + 0.004 + 0.022 * w + Math.sin(clock.elapsedTime * 1.3) * 0.001;
      (water.current.material as MeshPhysicalMaterial).opacity = 0.1 + 0.42 * w;
    }
    // De vloerstukken komen één voor één uit de put en gaan op de stapel ernaast: omhoog, een boog,
    // en neer. Gaat het luik dicht, dan gaan ze terug.
    const tg = tegels.current;
    if (tg) {
      const sleutel = `${plek.x}-${plek.z}-${huis.act}`;
      if (o > 0.02 && vloerGezocht.current !== sleutel && groep.current) {
        vloerGezocht.current = sleutel;
        // Pas zoeken als het gat nog klein is: dan ligt de vloer er nog naast de put.
        const m = vloerMateriaal(scene, camera, plek.x + hb * 0.7, huis.yf, plek.z, groep.current) ?? vloerMateriaal(scene, camera, plek.x - hb * 0.7, huis.yf, plek.z, groep.current);
        // Een eigen kopie met alleen de textuur: het vloermateriaal zelf is nat gemaakt en heeft het
        // gat (nat.ts), dat hoort niet op een losse tegel.
        const bron = m as MeshStandardMaterial | null;
        if (bron?.map) {
          tegelReserve.map = bron.map;
          tegelReserve.color.set("#ffffff");
          tegelReserve.roughness = bron.roughness;
          tegelReserve.needsUpdate = true;
        }
      }
      const { dik } = LUIK_TEGEL;
      tg.children.forEach((c, i) => {
        if (c.userData.brok) {
          const p = zacht(klem((o - 0.5) / 0.25));
          c.visible = p > 0.01;
          c.scale.setScalar(Math.max(0.001, p));
          return;
        }
        const t = tegelLig[i];
        const p = zacht(klem((o - 0.05 - i * 0.09) / 0.28));
        c.visible = p > 0.001;
        const sx = plek.sx - plek.x + t.dx, sz = plek.sz - plek.z + t.dz;
        c.position.set(
          MathUtils.lerp(t.van[0], sx, p),
          MathUtils.lerp(-dik / 2, dik / 2 + 0.001 + i * dik, p) + Math.sin(p * Math.PI) * 0.35,
          MathUtils.lerp(t.van[1], sz, p),
        );
        c.rotation.set(Math.sin(p * Math.PI) * 0.5 * (i % 2 ? 1 : -1), t.draai * p, Math.sin(p * Math.PI) * 0.25);
      });
    }
    // De snijrand volgt de opening, zoals de snede door de muren.
    const r = randen.current;
    if (r) {
      const [n, z, o2, w2] = r.children as Mesh[];
      n.position.set(0, 0, -d); n.scale.set(b * 2 + 0.04, 1, 1);
      z.position.set(0, 0, d); z.scale.set(b * 2 + 0.04, 1, 1);
      o2.position.set(b, 0, 0); o2.scale.set(1, 1, d * 2);
      w2.position.set(-b, 0, 0); w2.scale.set(1, 1, d * 2);
    }
  });
  return (
    <group ref={groep} position={[plek.x, huis.yf, plek.z]} visible={false}>
      {/* De wanden van de put (binnenkant van een doos), de bodem apart. */}
      <mesh position={[0, -diep / 2, 0]} material={mats.wand} renderOrder={1}>
        <boxGeometry args={[hb * 2, diep, hd * 2]} />
      </mesh>
      <mesh position={[0, -diep + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.bodem}>
        <planeGeometry args={[hb * 2, hd * 2]} />
      </mesh>
      <mesh geometry={buisGeo} material={mats.buis} position={[0, -diep + 0.018, 0]} castShadow />
      <mesh ref={water} rotation={[-Math.PI / 2, 0, 0]} material={mats.water} renderOrder={2}>
        <planeGeometry args={[hb * 2, hd * 2]} />
      </mesh>
      <group ref={tegels}>
        {Array.from({ length: LUIK_TEGEL.n }, (_, i) => <mesh key={i} geometry={tegelGeo} material={tegelReserve} castShadow receiveShadow />)}
        {/* Brokken chape naast de stapel. */}
        {[0, 1, 2].map((i) => {
          // Naast de stapel, dwars op de richting van de put, zodat ze niet in de put liggen.
          const dx = plek.sx - plek.x, dz = plek.sz - plek.z, l = Math.hypot(dx, dz) || 1;
          const zij = LUIK_TEGEL.b / 2 + 0.1 + (i % 2) * 0.06, langs = (i - 1) * 0.15;
          return (
          <mesh key={`b${i}`} userData={{ brok: true }} material={brokMat} castShadow
            position={[dx + (-dz / l) * zij + (dx / l) * langs, 0.03, dz + (dx / l) * zij + (dz / l) * langs]}
            rotation={[0.2 * i, 0.7 * i, 0.1]}>
            <dodecahedronGeometry args={[0.045 + 0.015 * i, 0]} />
          </mesh>
          );
        })}
      </group>
      <group ref={randen} position={[0, 0.002, 0]}>
        {[0, 1].map((i) => <mesh key={`x${i}`} material={mats.rand}><boxGeometry args={[1, 0.006, 0.025]} /></mesh>)}
        {[0, 1].map((i) => <mesh key={`z${i}`} material={mats.rand}><boxGeometry args={[0.025, 0.006, 1]} /></mesh>)}
      </group>
    </group>
  );
}

/** Hoe groot de plas wordt. Bluswater kleiner: rond de plas moet de verkoolde vloer te zien zijn. */
const plasMax = (beeld: WsBeeld) => beeld.oorzaak === "bluswater" ? 1.5 : Math.min(1.8, beeld.r * 0.5);

/**
 * Een vrije, zichtbare plek voor de bron: niet onder een bed of tafel, en niet vlak achter de
 * voor- of rechtermuur (de camera kijkt van rechtsvoor en die muren zijn op 1,10 m doorgesneden).
 * Liefst in dezelfde kamer, zo dicht mogelijk bij waar het water binnenkwam. Alleen als de bron
 * niet aan iets vastzit: een leiding, de voordeur, het brandende raam of het gat in het dak.
 */
function vrijeBron(beeld: WsBeeld, huis: ReturnType<typeof useHuis>): { x: number; z: number } {
  const b = beeld.bron;
  if (beeld.leiding || beeld.instroom || beeld.brandRaam || beeld.dakGat || beeld.open === null || beeld.open < 0 || huis.act !== beeld.open) return b;
  const laag = huis.kamers.filter((k) => k.verdieping === huis.act && !/gang|hal|trap|overloop|vestiaire|toilet|berging/i.test(k.naam));
  const vrij = (x: number, z: number) => !huis.meubels.some((m) => m.vak.x0 < x + 0.55 && m.vak.x1 > x - 0.55 && m.vak.z0 < z + 0.55 && m.vak.z1 > z - 0.55);
  const zoek = (kamers: typeof laag) => {
    let beste: { x: number; z: number; d: number } | null = null;
    for (const k of kamers) {
      for (let x = k.x + 0.6; x <= k.x + k.w - 1.0; x += 0.2) {
        for (let z = k.z + 0.6; z <= k.z + k.l - 1.2; z += 0.2) {
          if (!vrij(x, z)) continue;
          const d = Math.hypot(x - b.x, z - b.z);
          if (!beste || d < beste.d) beste = { x, z, d };
        }
      }
    }
    return beste;
  };
  const eigen = laag.filter((k) => b.x >= k.x && b.x <= k.x + k.w && b.z >= k.z && b.z <= k.z + k.l);
  const p = zoek(eigen) ?? zoek(laag);
  return p ? { x: p.x, z: p.z } : b;
}

export default function Waterschade3D({ beeld: beeldIn, schade, ronde = 0, labels }: { beeld: WsBeeld; schade: MutableRefObject<Schade>; ronde?: number; labels: { dak: string; dakBinnen: string } }) {
  const huis = useHuis();
  // De bron op een plek waar je het water ziet (zie vrijeBron); alles hieronder volgt die.
  const bronVrij = useMemo(() => vrijeBron(beeldIn, huis), [beeldIn, huis.act, huis.kamers, huis.meubels]); // eslint-disable-line react-hooks/exhaustive-deps
  const beeld = useMemo(
    () => (bronVrij.x === beeldIn.bron.x && bronVrij.z === beeldIn.bron.z ? beeldIn : { ...beeldIn, bron: bronVrij }),
    [beeldIn, bronVrij],
  );
  const reduced = useReducedMotion();
  const faseStart = useRef(performance.now());
  const peil = useRef(0);
  const plasR = useRef(0);
  const vorm = useRef<PlasVorm>({ x: 0, z: 0, r: 0 });
  const instroomR = useRef(0);
  /** Hoe ver staand water vanuit de bron over de vloer uitgelopen is (m); 0 = alleen de plas. */
  const staatR = useRef(0);
  /** Waar het water nu echt begint (de leiding schuift langs de muur weg van de meubels). */
  const bronNu = useRef<{ x: number; z: number } | null>(null);
  /** Hoe sterk de scène van de oorzaak nog speelt (spuiten, gieten, instromen), 0..1. */
  const spel = useRef(0);
  /** Wanneer de dakscène begon: de pannen waaien weg, het gat verschijnt, dan gaat het huis open. */
  const dakStart = useRef(performance.now());
  /** Wanneer de camera door het dak ging (performance.now; -1 = nog niet): dan gaat het dak weg. */
  const dakFilm = useRef<DakFilm>({ door: -1, snede: false, begin: { c: new Vector3(), e: 4, klaar: false } });
  /** Is het verhaal binnen (dan regent het zachter)? Bij het dak pas als de camera erdoor is. */
  const binnenNu = useRef(false);
  // Vóór het eerste beeld (layout-effect, niet useEffect): anders las de dakscène één frame lang de
  // starttijd van de vorige keer, speelde ze even haar einde (ingezoomd, gat open) en zoomde ze terug.
  useLayoutEffect(() => { if (beeld.oorzaak === "dak") dakStart.current = performance.now(); }, [beeld.oorzaak]);
  /** Wanneer de overstroming begon, en hoe hoog het water nu op straat staat (wereld-y). */
  const vloedStart = useRef(performance.now());
  const buiten = useRef(0);
  useLayoutEffect(() => { if (beeld.oorzaak === "overstroming") vloedStart.current = performance.now(); }, [beeld.oorzaak]);
  /** Wanneer de brand begon: het vuur, de straal, het blussen. */
  const brandStart = useRef(performance.now());
  useLayoutEffect(() => { if (beeld.oorzaak === "bluswater") brandStart.current = performance.now(); }, [beeld.oorzaak]);
  useFocus(beeld, bronNu);
  const [luikOoit, zetLuikOoit] = useState(false);
  useEffect(() => { if (beeld.onderVloer) zetLuikOoit(true); }, [beeld.onderVloer]);
  useEffect(() => { faseStart.current = performance.now(); }, [beeld.fase, ronde]);
  // Opnieuw afspelen: het water staat er weer, zoals voor de pomp kwam.
  const eersteRonde = useRef(ronde);
  useEffect(() => {
    if (ronde === eersteRonde.current) return;
    peil.current = beeld.peil;
    plasR.current = beeld.druppels || beeld.leiding ? plasMax(beeld) : 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ronde]);
  // Een andere vloer of een andere bron: het water begint opnieuw uit te lopen.
  const sleutel = `${beeld.open}-${beeld.bron.x.toFixed(2)}-${beeld.bron.z.toFixed(2)}`;
  const vorige = useRef(sleutel);
  const vorigNat = useRef(beeld.nat.join(","));

  useFrame((_, dtRuw) => {
    const dt = Math.min(0.05, dtRuw);
    const s = schade.current;
    // In de doorsnede kijk je ook naar buiten: daar blijft het hard regenen.
    binnenNu.current = beeld.open !== null && (!beeld.dakGat || (dakFilm.current.door >= 0 && !dakFilm.current.snede));
    if (import.meta.env.DEV) (window as unknown as { __ws?: unknown }).__ws = { s, beeld, act: huis.act, yf: huis.yf, peil: peil.current, plasR: plasR.current, kamers: huis.kamers, meubels: huis.meubels };
    // Een andere verdieping: daar loopt alles opnieuw nat, de vloer, de muren en de strepen van boven.
    if (vorige.current !== sleutel) { vorige.current = sleutel; s.r = 0; s.muur = 0; s.strepen = 0; peil.current = 0; plasR.current = 0; instroomR.current = 0; staatR.current = 0; }
    // Een nieuw vinkje bij "wat is er nat": dat effect speelt opnieuw, zodat je ziet wat het betekent.
    const natNu = beeld.nat.join(",");
    if (natNu !== vorigNat.current) {
      const nieuw = beeld.nat.filter((n) => !vorigNat.current.split(",").includes(n));
      vorigNat.current = natNu;
      if (nieuw.includes("vloer")) s.r = Math.min(s.r, plasR.current);
      if (nieuw.includes("plafond")) s.strepen = 0;
      if (nieuw.includes("muren")) s.muur = 0;
    }
    const t = (performance.now() - faseStart.current) / 1000;
    const hier = beeld.open !== null && huis.act === beeld.open;
    const film = beeld.fase === "pompen" || beeld.fase === "plaatsen" || beeld.fase === "drogen";
    const bron = bronNu.current ?? beeld.bron;
    s.yf = huis.yf; s.x = bron.x; s.z = bron.z;
    const speelt = beeld.fase === "oorzaak" || beeld.fase === "schade";
    // Door het dak giet het meteen: de kolom moet er al staan als het gat openscheurt.
    spel.current = naar(spel.current, speelt && hier ? 1 : 0, dt * (beeld.dakGat ? 5 : 1.2));
    // Het water dat onder de deur door komt, breidt zich vanaf de deur uit over de vloer.
    instroomR.current = beeld.instroom && hier ? Math.min(14, instroomR.current + dt * 1.4) : beeld.instroom ? 0 : instroomR.current;
    // Stopt het binnenstromen (er staat geen water meer), dan trekt het water vanaf waar het stond
    // terug, in plaats van in één beeld te verdwijnen.
    if (!beeld.instroom && instroomR.current > 0) { staatR.current = Math.max(staatR.current, instroomR.current); instroomR.current = 0; }
    // Staat er nog water: dan loopt het vanuit de plas over de hele vloer uit (eerst vlot, dan
    // trager waar het dunner wordt), en pas als het uitgelopen is, stijgt het. Staat er geen
    // water meer: dan trekt het terug tot de plas, en de vloer blijft nat. Voorheen stond de hele
    // vloer in één beeld onder water, en verdween het ook weer in één beeld.
    const staanDoel = hier && !beeld.instroom && (beeld.fase === "pompen" ? peil.current > 0.004 : beeld.peil > 0.004 && !film);
    staatR.current = reduced
      ? (staanDoel ? 16 : 0)
      : staanDoel
        ? Math.min(16, Math.max(staatR.current, plasR.current) + dt * (1.4 + 0.5 * staatR.current))
        : Math.max(0, staatR.current - dt * 3.5);
    vorm.current = beeld.instroom && hier
      ? { x: beeld.instroom.x, z: beeld.instroom.z, r: instroomR.current }
      : { x: bron.x, z: bron.z, r: Math.max(plasR.current, staatR.current) };
    const doelAmt = hier && beeld.fase !== "klaar" ? 1 : 0;
    if (reduced) {
      s.amt = doelAmt; s.r = beeld.r; s.muur = beeld.muur; s.strepen = beeld.strepen;
      s.vloer = beeld.vloer ? 1 : 0; s.schimmel = beeld.schimmel ? 1 : 0; s.roet = beeld.roet ? 1 : 0; s.oud = beeld.oud;
      peil.current = film ? 0 : beeld.peil;
      plasR.current = (beeld.druppels || beeld.leiding) && !film ? plasMax(beeld) : 0;
      spel.current = 0;
      return;
    }
    s.amt = naar(s.amt, doelAmt, dt * 1.5);
    s.r = naar(s.r, hier ? beeld.r : 0, dt * UITLOOP * (hier ? 1 : 4));
    s.muur = naar(s.muur, hier ? beeld.muur : 0, dt * OPTREK);
    s.strepen = naar(s.strepen, beeld.strepen, dt * 0.6);
    s.vloer = naar(s.vloer, beeld.vloer ? 1 : 0, dt);
    s.schimmel = naar(s.schimmel, beeld.schimmel ? 1 : 0, dt * 0.35);
    s.oud = naar(s.oud ?? 0, hier ? beeld.oud : 0, dt * 0.4);
    s.roet = naar(s.roet, beeld.roet ? 1 : 0, dt * 0.5);
    // Na een brand is de kamer al nat en zwart als het huis opengaat: het blussen is gebeurd
    // (buiten). Liep de schade nu pas uit, dan leek het alsof het water toen nog binnenkwam.
    if (beeld.brandRaam && hier && beeld.fase === "oorzaak") {
      s.amt = doelAmt; s.r = beeld.r; s.muur = beeld.muur; s.strepen = beeld.strepen;
      s.vloer = beeld.vloer ? 1 : 0; s.roet = beeld.roet ? 1 : 0;
      spel.current = 1;
    }
    // Het peil: stijgt tot het gekozen peil, en zakt als de pomp draait (na zijn landing).
    // Komt het water onder de deur door, dan loopt de vloer eerst onder (een dun laagje vanaf
    // de deur) en stijgt het pas daarna, rustig.
    const loopt = !!beeld.instroom && hier && beeld.fase === "oorzaak";
    // Zonder instroom stijgt het water pas als het over de vloer uitgelopen is.
    const uitgelopen = beeld.instroom ? 1 : klem((staatR.current - plasR.current - 0.5) / 4);
    const doelPeil = beeld.fase === "pompen" ? (t < 1.2 ? peil.current : 0) : film ? 0 : loopt && instroomR.current < 3 ? Math.min(beeld.peil, 0.012) : beeld.peil * uitgelopen;
    const zakt = beeld.fase === "pompen" ? Math.max(beeld.peil, 0.05) / (POMP_DUUR - 1.2) : 0.4;
    peil.current = naar(peil.current, hier ? doelPeil : 0, dt * (doelPeil > peil.current ? (loopt ? 0.07 : 0.12) : zakt));
    // De plas onder de druppels groeit met het lek, en droogt op tijdens het drogen.
    const doelPlas = !hier || !(beeld.druppels || beeld.leiding) ? 0 : beeld.fase === "drogen" ? Math.max(0, plasMax(beeld) * (1 - t / 5)) : film ? plasR.current : plasMax(beeld);
    // Onder een gat in het dak giet het: die plas groeit sneller dan die onder een druppel.
    // Bluswater ligt er al als het huis opengaat: het vuur is uit, er stroomt niets meer bij.
    plasR.current = beeld.brandRaam && hier && beeld.fase === "oorzaak" ? doelPlas : naar(plasR.current, doelPlas, dt * (beeld.dakGat ? 0.9 : 0.35));
  });

  const binnen = beeld.open !== null;
  return (
    <>
      <Suspense fallback={null}>
        <Plas beeld={beeld} peil={peil} vorm={vorm} />
        <Vloed aan={beeld.vloed} reduced={reduced} start={vloedStart} buiten={buiten} />
      </Suspense>
      {!reduced && <Regen aan={beeld.regen} binnen={binnenNu} hevig={beeld.oorzaak === "overstroming"} peil={buiten} />}
      {/* Bij bluswater niet: zonder plafond (opengewerkt) hingen de druppels als eitjes in de lucht. */}
      {!reduced && beeld.druppels && beeld.oorzaak !== "bluswater" && <Druppels beeld={beeld} aan={beeld.fase === "oorzaak" || beeld.fase === "schade"} peil={peil} />}
      <Brand raam={beeld.brandRaam} boven={beeld.brandBoven} aan={beeld.brand && !reduced} roet={beeld.roet && beeld.fase !== "klaar"} start={brandStart} reduced={reduced} />
      {beeld.brandRaam && <Brandweer raamX={beeld.brandRaam.x} aan={beeld.oorzaak === "bluswater" && beeld.fase === "oorzaak"} start={brandStart} reduced={reduced} />}
      {beeld.leiding && binnen && (
        <Suspense fallback={null}>
          <Leiding beeld={beeld} peil={peil} bronNu={bronNu} />
        </Suspense>
      )}
      {beeld.dakGat && (
        <Suspense fallback={null}>
          <DakGat beeld={beeld} start={dakStart} label={labels.dak} reduced={reduced} film={dakFilm} />
        </Suspense>
      )}
      {/* Eigen laadgrens: zonder liet het laden hiervan de hele laag (en de dakscène) opnieuw starten. */}
      {beeld.dakGat && binnen && !reduced && (
        <Suspense fallback={null}>
          <Giet x={beeld.dakGat.x} z={beeld.dakGat.z} peil={peil} aan={spel} label={labels.dakBinnen} film={dakFilm} />
        </Suspense>
      )}
      {/* Pas opbouwen (texturen, leiding) als iemand "onder de vloer" kiest; daarna blijft hij om dicht te kunnen gaan. */}
      {luikOoit && binnen && beeld.open !== null && beeld.open >= 0 && <Luik beeld={beeld} schade={schade} />}
      {beeld.instroom && binnen && !reduced && <Instroom beeld={beeld} peil={peil} aan={spel} buiten={buiten} />}
      {beeld.brandRaam && binnen && beeld.open === 0 && <Uitgebrand beeld={beeld} aan={spel} />}
      {beeld.fase === "pompen" && binnen && (
        <Suspense fallback={null}>
          <Pomp beeld={beeld} start={faseStart} peil={peil} />
        </Suspense>
      )}
    </>
  );
}
