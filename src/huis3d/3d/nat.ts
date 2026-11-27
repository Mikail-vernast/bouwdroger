import { BackSide, DoubleSide, FrontSide, type Material, type Mesh, MeshDepthMaterial, type MeshStandardMaterial, type Object3D, RGBADepthPacking, Vector3, Vector4 } from "three";
import type { Schade } from "../types";

/*
  Drying you can see: wet plaster and screed are darker, cooler and glossier.
  Once a device stands, a dry patch grows around it with a ragged edge, over the
  floor and up the walls, until it meets the next one and the floor is dry. A
  shader does it per pixel, so the patches follow the real device positions on
  every material that is plaster or floor, in each material set — ook op de
  afgewerkte vloeren en geschilderde muren van het interieur.

  Daarnaast de schade (optioneel, `schade` op het huis): water dat zich vanuit één plek
  uitbreidt in plaats van een verdieping die overal even nat is. Over de vloer met een
  rafelige rand, in de muren als optrekkend vocht met een vochtkring bovenaan, van boven
  als strepen (een lek in het plafond), met schimmel onderaan en roet bovenaan. Staan er
  toestellen, dan droogt die schade mee met hun vlekken. Zonder schade (amt 0) rekent de
  shader exact wat hij voordien rekende.
*/
export const MAX_BRON = 16;
export interface NatUniforms {
  bron: { value: Vector4[] };
  n: { value: number };
  r: { value: number };
  muur: { value: number };
  vloer: { value: number };
  /** schade: x, z van de bron, straal, sterkte */
  wsA: { value: Vector4 };
  /** schade: vloerhoogte, hoogte van het optrekkend vocht, strepen van boven, natte vloer */
  wsB: { value: Vector4 };
  /** schade: schimmel, roet, ouderdom */
  wsC: { value: Vector4 };
  /** een luik in de vloer: x, z van het midden en de halve maten (0 = dicht) */
  wsD: { value: Vector4 };
  /** het dak opengesneden vanuit één punt: x, z, straal, en tot welke hoogte (0 = uit, -1 = alleen onder het dak; zie openPatch) */
  gat: { value: Vector4 };
  /** ontbrekende dakpannen op de voorste helling: kolom, rij (vanaf de goot), aan */
  pan: { value: Vector4 };
  /** het voorste dakvlak: z en y van de goot, sin en cos van de helling */
  vlak: { value: Vector4 };
  /** een doorsnede, zoals een poppenhuis: weg wat voor z ligt en boven y; z, y, aan (1) */
  snede: { value: Vector4 };
}
export const maakNat = (): NatUniforms => ({
  bron: { value: Array.from({ length: MAX_BRON }, () => new Vector4()) },
  n: { value: 0 }, r: { value: 0 }, muur: { value: 0 }, vloer: { value: 0 },
  wsA: { value: new Vector4() }, wsB: { value: new Vector4() }, wsC: { value: new Vector4() }, wsD: { value: new Vector4() },
  gat: { value: new Vector4() },
  pan: { value: new Vector4() },
  vlak: { value: new Vector4() },
  snede: { value: new Vector4() },
});

/** Zet de schade in de uniforms; `droog` (0..1) laat ze aan het einde van het drogen wegvloeien. */
export function zetSchade(u: NatUniforms, s: Schade | undefined, droog = 0) {
  if (!s || s.amt <= 0) { u.wsA.value.w = 0; u.wsD.value.set(0, 0, 0, 0); return; }
  const weg = 1 - Math.max(0, (droog - 0.93) / 0.07);
  u.wsA.value.set(s.x, s.z, s.r, s.amt * weg);
  u.wsB.value.set(s.yf, s.muur, s.strepen, s.vloer);
  u.wsC.value.set(s.schimmel, s.roet, s.oud ?? 0, 0);
  const l = s.luik;
  u.wsD.value.set(l?.x ?? 0, l?.z ?? 0, l?.hb ?? 0, l?.hd ?? 0);
}

const NAT_GLSL = /* glsl */ `
uniform vec4 uNatBron[${MAX_BRON}];
uniform int uNatN;
uniform float uNatR;
uniform float uNatAmt;
uniform vec3 uNatTint;
uniform vec4 uWsA;
uniform vec4 uWsB;
uniform vec4 uWsC;
uniform vec4 uWsD;
varying vec3 vNatPos;
float natHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float natNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(natHash(i), natHash(i + vec2(1.0, 0.0)), f.x), mix(natHash(i + vec2(0.0, 1.0)), natHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// 1 = nog nat, 0 = gedroogd door een toestel. Zonder toestellen overal 1.
float natRest() {
  float d = 1000.0;
  float hoog = 0.0;
  for (int i = 0; i < ${MAX_BRON}; i++) {
    if (i >= uNatN) break;
    vec4 b = uNatBron[i];
    // w = how far this device has switched on: a patch grows in, it does not pop.
    if (b.w < 0.01) continue;
    float dy = vNatPos.y - b.y;
    if (dy < -0.5 || dy > 3.2) continue;
    float di = length(vNatPos.xz - b.xz) + (1.0 - b.w) * 2.5;
    if (di < d) { d = di; hoog = clamp(dy / 2.6, 0.0, 1.0); }
  }
  // Ragged edge, and the foot of a wall stays wet longest.
  float n = natNoise(vNatPos.xz * 1.1 + vNatPos.y * 0.8) * 0.9 + natNoise(vNatPos.xz * 3.4 + vNatPos.y * 2.0) * 0.35;
  d += n - 0.6 + (1.0 - hoog) * 0.5;
  return 1.0 - smoothstep(-0.3, 0.3, uNatR - d);
}
// De schade op deze plek, 0..1, en apart de vochtkring, de schimmel en het roet.
vec4 wsVeld(float rest) {
  if (uWsA.w <= 0.0) return vec4(0.0);
  float dy = vNatPos.y - uWsB.x;
  if (dy < -0.08 || dy > 2.7) return vec4(0.0);
#ifndef NAT_MUUR
  if (dy > 0.12) return vec4(0.0);
#endif
  float n = natNoise(vNatPos.xz * 1.3 + vNatPos.y * 0.9) * 0.9 + natNoise(vNatPos.xz * 4.1 + vNatPos.y * 3.0) * 0.35 - 0.6;
  float bereik = 1.0 - smoothstep(-0.3, 0.3, length(vNatPos.xz - uWsA.xy) + n - uWsA.z);
  // Buiten het bereik van het water is alles nul: dan de rest niet rekenen (de meeste pixels).
  if (bereik <= 0.001) return vec4(0.0);
  float amt = uWsA.w * rest;
#ifdef NAT_MUUR
  // Elk effect alleen als het aanstaat (uniforme takken: alle pixels nemen dezelfde weg, dat kost niets).
  // Langs de muur: x + z loopt over elke muur door, zodat de rand niet per muur herbegint.
  float langs = vNatPos.x + vNatPos.z;
  bool vocht = uWsB.y > 0.01;
  float rand = 0.0, op = 0.0;
  if (vocht) {
    rand = uWsB.y * (0.82 + 0.3 * natNoise(vec2(langs * 1.7, 0.5)) + 0.12 * natNoise(vec2(langs * 6.0, 2.5)));
    op = 1.0 - smoothstep(-0.03, 0.03, dy - rand);
  }
  // Water dat van boven langs de muur loopt: smalle strepen, het meest bovenaan. Ze lopen van het
  // plafond naar beneden: hoe verder uWsB.z, hoe lager. Elke streep heeft zijn eigen lengte, met
  // een iets donkerder, druppelende kop onderaan. Strepen dragen kalk en vuil mee: hun randen
  // kleuren licht bruin, zoals een echte watervlek.
  float streep = 0.0, streepRand = 0.0;
  if (uWsB.z > 0.0) {
    float s = natNoise(vec2(langs * 9.0, vNatPos.y * 0.7)) * 0.7 + natNoise(vec2(langs * 23.0, vNatPos.y * 1.6)) * 0.3;
    float lengte = uWsB.z * 3.0 * (0.55 + 0.6 * natNoise(vec2(langs * 9.0, 4.0)));
    float kop = dy - (2.75 - lengte);
    float vorm = smoothstep(0.52, 0.78, s);
    streep = vorm * smoothstep(0.0, 0.06, kop) * min(1.0, uWsB.z * 1.8) * (0.45 + 0.55 * smoothstep(0.2, 2.2, dy));
    streepRand = max(streep * 0.3, (1.0 - smoothstep(0.0, 0.05, kop)) * vorm * 0.8);
  }
  float nat = max(op, streep) * bereik * amt;
  // De vochtkring: een bruinige rand waar het water stopte. Hoe langer het nat is, hoe meer
  // kringen (het water stond eerst lager), hoe bruiner de rand, en wit zout net eronder.
  float oud = uWsC.z;
  float kring = streepRand, zout = 0.0;
  if (vocht) {
    float k = 1.0 - smoothstep(0.0, 0.03 + 0.025 * oud, abs(dy - rand));
    if (oud > 0.0) {
      k = max(k, (1.0 - smoothstep(0.0, 0.025, abs(dy - rand * 0.68))) * smoothstep(0.2, 0.6, oud) * 0.75);
      k = max(k, (1.0 - smoothstep(0.0, 0.02, abs(dy - rand * 0.4))) * smoothstep(0.6, 1.0, oud) * 0.6);
      k += op * oud * 0.35;
      float onder = rand - dy;
      if (oud > 0.35 && onder >= 0.0 && onder < 0.09)
        zout = smoothstep(0.6, 0.9, natNoise(vec2(langs * 40.0, vNatPos.y * 40.0))) * (1.0 - smoothstep(0.0, 0.09, onder)) * smoothstep(0.35, 1.0, oud);
    }
    kring = max(kring, k);
  }
  kring *= bereik * amt;
  zout *= bereik * amt;
  // Schimmel: kleine vlekjes in groepjes, onderaan in het natte deel. Ze groeien: eerst een paar
  // stipjes, dan grotere zwarte plekken die tot hoger komen.
  // Gemeten langs de muur en in de hoogte (niet in x/z): anders rekken de vlekjes uit tot streepjes.
  float schimmel = 0.0;
  float schimmelTop = 0.6 + 0.4 * uWsC.x;
  if (uWsC.x > 0.0 && dy < schimmelTop) {
    vec2 mp = vec2(langs, vNatPos.y);
    float groep = natNoise(mp * 2.2 + 7.0) + 0.35 * (1.0 - smoothstep(0.0, 0.5, dy));
    if (groep >= 0.72 - 0.14 * uWsC.x) {
      float sp = natNoise(mp * 38.0) * 0.65 + natNoise(mp * 90.0) * 0.35;
      schimmel = smoothstep(0.74 - 0.12 * uWsC.x, 0.8 - 0.1 * uWsC.x, sp) * (1.0 - smoothstep(0.15 + 0.3 * uWsC.x, schimmelTop, dy)) * min(1.0, uWsC.x * 3.0) * bereik * amt;
    }
  }
  // Roet: bovenaan donker, met een wolkige rand naar beneden.
  // Tot onder de snijhoogte (1,10 m), anders zie je het roet in een opengewerkte kamer niet.
  float roet = 0.0;
  if (uWsC.y > 0.0) roet = smoothstep(0.35, 1.7, dy + natNoise(vec2(langs * 1.4, vNatPos.y * 1.1)) * 0.9) * uWsC.y * bereik * uWsA.w;
  return vec4(nat, kring - zout * 2.0, schimmel, roet);
#else
  // De rand van de natte vloer: een donkere waterlijn die meeschuift als het water uitloopt.
  float randV = length(vNatPos.xz - uWsA.xy) + n - uWsA.z;
  float lijn = (1.0 - smoothstep(0.0, 0.07, abs(randV + 0.12))) * uWsB.w * amt * (0.55 + 0.45 * uWsC.z);
  return vec4(bereik * uWsB.w * amt, lijn, 0.0, 0.0);
#endif
}
`;
export function natPatch(m: MeshStandardMaterial, u: NatUniforms, soort: "muur" | "vloer") {
  const tint = soort === "muur" ? new Vector3(0.5, 0.53, 0.6) : new Vector3(0.46, 0.48, 0.54);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uNatBron = u.bron;
    sh.uniforms.uNatN = u.n;
    sh.uniforms.uNatR = u.r;
    sh.uniforms.uNatAmt = u[soort];
    sh.uniforms.uNatTint = { value: tint };
    sh.uniforms.uWsA = u.wsA;
    sh.uniforms.uWsB = u.wsB;
    sh.uniforms.uWsC = u.wsC;
    sh.uniforms.uWsD = u.wsD;
    sh.vertexShader = "varying vec3 vNatPos;\n" + sh.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n  vNatPos = (modelMatrix * vec4(transformed, 1.0)).xyz;",
    );
    sh.fragmentShader = (soort === "muur" ? "#define NAT_MUUR\n" : "") + NAT_GLSL + sh.fragmentShader
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
#ifndef NAT_MUUR
  // Een luik in de vloer: daar is de vloer weggehaald (de laag eronder tekent de put).
  if (uWsD.z > 0.0 && vNatPos.y - uWsB.x > -0.14 && vNatPos.y - uWsB.x < 0.05 && abs(vNatPos.x - uWsD.x) < uWsD.z && abs(vNatPos.z - uWsD.y) < uWsD.w) discard;
#endif
  float natW = 0.0;
  vec4 wsW = vec4(0.0);
  if (uNatAmt > 0.0 || uWsA.w > 0.0) {
    float rest = natRest();
    natW = rest * uNatAmt;
    wsW = wsVeld(uNatN > 0 ? rest : 1.0);
  }
  float natT = max(natW, wsW.x);
  diffuseColor.rgb *= mix(vec3(1.0), uNatTint, natT);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.62, 0.52, 0.4), clamp(wsW.y, 0.0, 1.0) * 0.8);
  // Zout (negatief in de kring): witte korrels.
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.95, 0.94, 0.9), clamp(-wsW.y, 0.0, 1.0) * 0.85);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.09, 0.11, 0.08), wsW.z * 0.9);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.08, 0.075, 0.07), wsW.w * 0.85);`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        // Een natte vloer bij waterschade glanst als een plas, niet als vochtige chape.
        `#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, ${soort === "vloer" ? "mix(0.32, 0.1, step(natW, wsW.x - 0.01))" : "0.32"}, natT);`,
      );
  };
  m.customProgramCacheKey = () => `nat3-${soort}`;
  m.needsUpdate = true;
}

/*
  Het luik (optioneel, `luik` in de schade): onder de afwerkvloer ligt de betonplaat van de
  verdieping, met een eigen materiaal. Ook die krijgt het gat, anders kijk je in de put tegen beton.
  Dicht (wsD.z 0) tekent het materiaal zoals voordien.
*/
export function luikPatch(m: MeshStandardMaterial, u: NatUniforms) {
  if (m.userData.luikPatch) return;
  m.userData.luikPatch = true;
  const vorig = m.onBeforeCompile;
  const vorigeSleutel = m.customProgramCacheKey.bind(m);
  m.onBeforeCompile = (sh, r) => {
    vorig.call(m, sh, r);
    sh.uniforms.uLuik = u.wsD;
    sh.uniforms.uLuikY = u.wsB;
    sh.vertexShader = "varying vec3 vLuikPos;\n" + sh.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n  vLuikPos = (modelMatrix * vec4(transformed, 1.0)).xyz;",
    );
    sh.fragmentShader = "uniform vec4 uLuik;\nuniform vec4 uLuikY;\nvarying vec3 vLuikPos;\n" + sh.fragmentShader.replace(
      "#include <clipping_planes_fragment>",
      `#include <clipping_planes_fragment>
  if (uLuik.z > 0.0 && abs(vLuikPos.y - uLuikY.x) < 0.05 && abs(vLuikPos.x - uLuik.x) < uLuik.z && abs(vLuikPos.z - uLuik.y) < uLuik.w) discard;`,
    );
  };
  m.customProgramCacheKey = () => `${vorigeSleutel()}-luik`;
  m.needsUpdate = true;
}

/*
  Opensnijden vanuit één punt (optioneel, `openVanuit` op het huis): in plaats van het dak op te
  tillen en te laten vervagen, blijft het liggen en scheurt het open in een cirkel die vanuit dat
  punt groeit, met een lichte snijrand. Zo kijk je door het gat in het dak recht de kamer in.
  Met straal 0 (`gat.w` 0) tekent het materiaal exact zoals voordien.
*/
export function openPatch(m: MeshStandardMaterial, u: NatUniforms) {
  // Eén keer per materiaal: een tweede keer zou alles dubbel declareren (React draait effecten in dev twee keer).
  if (m.userData.openPatch) return;
  m.userData.openPatch = true;
  const vorig = m.onBeforeCompile;
  const vorigeSleutel = m.customProgramCacheKey.bind(m);
  m.onBeforeCompile = (sh, r) => {
    vorig.call(m, sh, r);
    sh.uniforms.uOpenGat = u.gat;
    sh.uniforms.uPanGat = u.pan;
    sh.uniforms.uPanVlak = u.vlak;
    sh.vertexShader = "varying vec3 vOpenPos;\n" + sh.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n  vOpenPos = (modelMatrix * vec4(transformed, 1.0)).xyz;",
    );
    sh.fragmentShader = /* glsl */ `uniform vec4 uOpenGat;
uniform vec4 uPanGat;
uniform vec4 uPanVlak;
varying vec3 vOpenPos;
// De pannen die de storm meenam, per pan (kolom, rij) rond (0, 0): een onregelmatig gat dat het
// raster van de pannen volgt, zoals een echt gat in een pannendak.
bool panWeg(vec2 c) {
  return (c.y == 0.0 && c.x >= -1.0 && c.x <= 1.0) || (abs(c.y) == 1.0 && c.x >= 0.0 && c.x <= 1.0);
}
float openHash(vec2 p) { return fract(sin(dot(p, vec2(269.5, 183.3))) * 43758.5453); }
float openNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(openHash(i), openHash(i + vec2(1.0, 0.0)), f.x), mix(openHash(i + vec2(0.0, 1.0)), openHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
` + sh.fragmentShader
      .replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
  float openRand = 0.0;
  if (uPanGat.z > 0.0) {
    // Plaats op het voorste dakvlak: langs de helling vanaf de goot, en de afstand tot het vlak.
    vec2 rel = vec2(vOpenPos.y - uPanVlak.y, vOpenPos.z - uPanVlak.x);
    float langs = rel.x * uPanVlak.z - rel.y * uPanVlak.w;
    float dwars = rel.x * uPanVlak.w + rel.y * uPanVlak.z;
    // Pannen van 27 op 36 cm, zoals de textuur (TEGELS.pannen).
    vec2 cel = floor(vec2(vOpenPos.x / 0.27, langs / 0.36)) - uPanGat.xy;
    if (dwars > -0.17 && dwars < 0.05 && panWeg(cel)) discard;
  }
  // w > 0: aan, tot die hoogte. w < 0: alleen wat een halve meter of meer onder het voorste
  // dakvlak ligt (een gat in het plafond onder het gat in het dak, de pannen blijven).
  vec2 openRel = vec2(vOpenPos.y - uPanVlak.y, vOpenPos.z - uPanVlak.x);
  float onderVlak = openRel.x * uPanVlak.w + openRel.y * uPanVlak.z;
  if ((uOpenGat.w > 0.0 && vOpenPos.y < uOpenGat.w) || (uOpenGat.w < 0.0 && onderVlak < -0.5)) {
    // Een licht rafelige rand: gebroken pannen en metselwerk, geen passer.
    vec2 rel = vOpenPos.xz - uOpenGat.xy;
    float hoek = atan(rel.y, rel.x);
    float d = length(rel) + (openNoise(vec2(hoek * 2.2, 3.1)) - 0.5) * 0.5 + (openNoise(vOpenPos.xz * 3.0 + vOpenPos.y) - 0.5) * 0.16;
    if (d < uOpenGat.z) discard;
    openRand = 1.0 - smoothstep(0.0, 0.14, d - uOpenGat.z);
  }`,
      )
      .replace(
        "#include <dithering_fragment>",
        `// Een lichte snijrand, zoals de snede van de muren: hier is het dak weggesneden.
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.96, 0.94, 0.9), openRand * 0.9);
  #include <dithering_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `${vorigeSleutel()}-open`;
  m.needsUpdate = true;
}

/*
  Een doorsnede (optioneel, `snede`): alles wat voor het vlak z ligt en hoger dan y valt weg, zoals
  bij een poppenhuis waarvan de voorkant open is. Zo zie je het dak met het gat én de kamer eronder
  in één beeld. Waar het vlak door een muur of het dak snijdt, kijk je in die blokken: hun
  binnenkant tekent donker, als de snede op een bouwplan. Daarvoor tekent het materiaal ook zijn
  achterkant, maar alleen tijdens de doorsnede; anders gooit de shader die meteen weg, en de
  schaduw blijft zoals ze was. Uit (snede.z 0) tekent het materiaal zoals voordien.

  Dubbelzijdig tekenen kost: elke achterkant wordt gerasterd en weggegooid. Daarom pas als een laag
  de doorsnede kan gebruiken (snedeZijden aan, bij openVanuit); de vochtsimulator merkt er niets van.
*/
interface SnedeStand { zijden: boolean; mats: Set<MeshStandardMaterial>; diepte: MeshDepthMaterial | null }
const SNEDE = new WeakMap<NatUniforms, SnedeStand>();
function snedeStand(u: NatUniforms): SnedeStand {
  let st = SNEDE.get(u);
  if (!st) { st = { zijden: false, mats: new Set(), diepte: null }; SNEDE.set(u, st); }
  return st;
}
function zetZijde(m: MeshStandardMaterial, dubbel: boolean) {
  const side = dubbel ? DoubleSide : FrontSide;
  if (m.side === side) return;
  m.side = side;
  m.shadowSide = dubbel ? BackSide : null;
  m.needsUpdate = true;
}
/** Laat de materialen met een snede hun achterkant tekenen (aan) of niet (uit): alleen nodig voor de doorsnede. */
export function snedeZijden(u: NatUniforms, aan: boolean) {
  const st = snedeStand(u);
  if (st.zijden === aan) return;
  st.zijden = aan;
  for (const m of st.mats) zetZijde(m, aan);
}

/**
 * De schaduw van wat de doorsnede wegsnijdt: three.js tekent schaduwen met een eigen
 * dieptemateriaal, zonder de patch hierboven. Zonder dit wierp de weggesneden voorgevel nog schaduw
 * in de opengewerkte kamer. Tijdens de doorsnede krijgen de gesneden meshes daarom een
 * dieptemateriaal met dezelfde snede; erna weer het gewone.
 */
export function snedeSchaduw(wortel: Object3D | null, u: NatUniforms, aan: boolean) {
  if (!wortel) return;
  const st = snedeStand(u);
  if (aan && !st.diepte) {
    const d = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
    d.onBeforeCompile = (sh) => {
      sh.uniforms.uSnede = u.snede;
      sh.vertexShader = "varying vec3 vSnedePos;\n" + sh.vertexShader.replace(
        "#include <project_vertex>",
        `#include <project_vertex>
  vec4 snedeP = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  snedeP = instanceMatrix * snedeP;
#endif
  vSnedePos = (modelMatrix * snedeP).xyz;`,
      );
      sh.fragmentShader = "uniform vec4 uSnede;\nvarying vec3 vSnedePos;\n" + sh.fragmentShader.replace(
        "#include <clipping_planes_fragment>",
        "#include <clipping_planes_fragment>\n  if (uSnede.z > 0.5 && vSnedePos.z > uSnede.x && vSnedePos.y > uSnede.y) discard;",
      );
    };
    d.customProgramCacheKey = () => "snede-diepte";
    st.diepte = d;
  }
  wortel.traverse((o) => {
    const me = o as Mesh;
    if (!me.isMesh || !me.castShadow) return;
    const m = me.material as Material | Material[];
    if (Array.isArray(m) || !m.userData.snedePatch || m.alphaTest > 0) return;
    if (aan) { if (!me.customDepthMaterial) { me.customDepthMaterial = st.diepte!; me.userData.snedeDiepte = true; } }
    else if (me.userData.snedeDiepte) { me.customDepthMaterial = undefined; delete me.userData.snedeDiepte; }
  });
}

export function snedePatch(m: MeshStandardMaterial, u: NatUniforms) {
  if (m.userData.snedePatch) return;
  m.userData.snedePatch = true;
  // Een kloon van een gepatcht materiaal houdt zijn userData maar niet de shader: die zegt welke kant het had.
  const enkel = (m.userData.snedeEnkel as boolean | undefined) ?? m.side === FrontSide;
  m.userData.snedeEnkel = enkel;
  if (enkel) {
    const st = snedeStand(u);
    st.mats.add(m);
    m.addEventListener("dispose", () => st.mats.delete(m));
    zetZijde(m, st.zijden);
  }
  const vorig = m.onBeforeCompile;
  const vorigeSleutel = m.customProgramCacheKey.bind(m);
  m.onBeforeCompile = (sh, r) => {
    vorig.call(m, sh, r);
    sh.uniforms.uSnede = u.snede;
    sh.vertexShader = "varying vec3 vSnedePos;\n" + sh.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n  vSnedePos = (modelMatrix * vec4(transformed, 1.0)).xyz;",
    );
    sh.fragmentShader = (enkel ? "#define SNEDE_ENKEL\n" : "") + "uniform vec4 uSnede;\nvarying vec3 vSnedePos;\n" + sh.fragmentShader
      .replace(
        "#include <clipping_planes_fragment>",
        `#include <clipping_planes_fragment>
  bool snedeAan = uSnede.z > 0.5;
  if (snedeAan && vSnedePos.z > uSnede.x && vSnedePos.y > uSnede.y) discard;
#ifdef SNEDE_ENKEL
  if (!gl_FrontFacing && !snedeAan) discard;
#endif`,
      )
      .replace(
        "#include <dithering_fragment>",
        `#ifdef SNEDE_ENKEL
  // De binnenkant van een doorgesneden blok: de snede, donker en mat.
  if (!gl_FrontFacing) gl_FragColor = vec4(0.17, 0.15, 0.14, 1.0);
#endif
  #include <dithering_fragment>`,
      );
  };
  m.customProgramCacheKey = () => `${vorigeSleutel()}-snede${enkel ? 1 : 0}`;
  m.needsUpdate = true;
}
