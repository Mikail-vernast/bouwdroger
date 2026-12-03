import { MUUR_NAT_FRAG, RUIS } from "./shaders";

/*
  Shaders for "what is wet" (NatSchade.tsx): the damage the visitor ticks, drawn the same way for
  every cause. Floor, walls, ceiling and under the floor each get their own look, so the four
  answers can be told apart in the picture.
*/

/**
 * Mould as it reads from the iso camera: round colonies of different sizes, not pixel noise
 * (that read as spray paint). A cell grid, one dot per cell at a random spot and size; `dicht`
 * 0..1 is how many cells carry one. Two sizes on top of each other give the clustered look.
 */
const SCHIMMEL_GLSL = /* glsl */ `
float stippen(vec2 p, float s, float dicht) {
  vec2 c = floor(p / s);
  vec2 f = fract(p / s);
  vec2 o = vec2(hash(c + 3.1), hash(c + 7.7)) * 0.5 + 0.25;
  float r = 0.18 + 0.27 * hash(c + 1.3);
  return step(hash(c), dicht) * (1.0 - smoothstep(r * 0.6, r, length(f - o)));
}
float kolonies(vec2 p, float dicht) {
  return max(stippen(p, 0.075, dicht), stippen(p + 0.37, 0.16, dicht * 0.7));
}
`;

/**
 * Damp walls: the flood's wall, a little stronger, so a damp band reads in the whole-house view too.
 * Mould only when the visitor says they see it (uSchimmel 0..1): colonies of black specks in a
 * grey-green bloom, thickest in the corners and under the damp's top edge, up to uSchimmelHoog.
 * It does not dry away with the damp: drying does not kill mould, that is the treatment after.
 */
export const MUUR_VOCHT_FRAG = MUUR_NAT_FRAG
  .replace("uniform float uHoog, uWater, uZicht;", "uniform float uHoog, uWater, uZicht, uSchimmel, uSchimmelHoog, uBlus, uOud;\n// Along the wall (m), the stretch with wet floor in front of it: only there mould grows.\nuniform vec2 uSchimmelVan;")
  .replace("void main() {", SCHIMMEL_GLSL + "\nvoid main() {")
  .replace("if (uZicht <= 0.0) discard;", "if (uZicht <= 0.0 && uSchimmel <= 0.0) discard;")
  .replace(
    "  if (vocht <= 0.001) discard;",
    `  float sTop = uSchimmelHoog + (r1 - 0.5) * 0.16;
  float hoek = 1.0 - smoothstep(0.05, 0.95, min(p.x, uMaat.x - p.x));
  float onderRand = smoothstep(sTop - 0.45, sTop - 0.08, p.y);
  float rafelX = (ruis(vec2(p.y * 3.0, 9.0)) - 0.5) * 0.5;
  float stuk = smoothstep(uSchimmelVan.x - 0.2, uSchimmelVan.x + 0.3, p.x + rafelX) * ssOm(uSchimmelVan.y - 0.3, uSchimmelVan.y + 0.2, p.x + rafelX);
  float wolk = smoothstep(0.45, 0.85, ruis(p * 1.7 + 11.0) * 0.7 + hoek * 0.45 + onderRand * 0.2)
    * ssOm(sTop - 0.05, sTop + 0.01, p.y) * stuk * uSchimmel;
  float waas = smoothstep(0.0, 0.6, wolk) * (0.45 + 0.55 * ruis(p * 5.0 + 2.0));
  float korrel = kolonies(p, wolk * 0.85);
  if (vocht <= 0.001 && wolk <= 0.001) discard;`,
  )
  // The flood's always-on mould spots go: here mould is an answer, not decoration.
  .replace("kleur = mix(kleur, vec3(0.16, 0.16, 0.12), stip * 0.85);", "")
  .replace("a = max(a, stip * 0.6);", "")
  .replace(
    "gl_FragColor = vec4(kleur, a * vocht * uZicht);",
    `float aD = min(1.0, a * 1.6) * vocht * uZicht;
  // Extinguishing water: sooty grey instead of the brown of a flood.
  kleur = mix(kleur, vec3(dot(kleur, vec3(0.33))) * 0.55, uBlus);
  // Older damp: the plaster yellows to brown, and the band reads stronger (uOud, how long it stood).
  kleur = mix(kleur, kleur * vec3(0.92, 0.8, 0.62), uOud * 0.7 * (1.0 - uBlus));
  aD = min(1.0, aD * (1.0 + 0.3 * uOud));
  vec3 c = kleur * 0.9 * aD;
  float al = aD;
  float aw = waas * 0.62;
  c = c * (1.0 - aw) + vec3(0.17, 0.19, 0.14) * aw; al = al * (1.0 - aw) + aw;
  float ak = korrel * 0.9;
  c = c * (1.0 - ak) + vec3(0.06, 0.07, 0.05) * ak; al = al * (1.0 - ak) + ak;
  if (al < 0.003) discard;
  gl_FragColor = vec4(c / al, al);`,
  );

/** World-space plane: uv plus the world position, for noise that lines up across rooms. */
export const NAT_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWereld;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWereld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/**
 * A wet floor, drawn over the real one (designed with Codex, 01-12-2026). Two states:
 * - water standing (uWater 1): a shallow sheet with an irregular outline, a bright meniscus, small
 *   waves and above all a reflection — of a stylised light opening in the ceiling, plus the sun —
 *   which is what reads as "water" instead of "a darker floor" from the iso camera;
 * - water gone (uWater 0): the damage, matte — mottled dark staining, a bold brown tide line at
 *   the old edge with a salt crust inside it, fainter inner rings, and mould specks along the walls.
 *   Going there the water visibly sinks away: shallow edge first, the deep middle last.
 * Layers are composed premultiplied inside, output as straight alpha. One plane per storey: the
 * water map (waterKaart, a texture) says where the water walks and how far; uFront how far now.
 */
export const VOCHT_VLOER_FRAG = /* glsl */ `
uniform float uZicht, uZaad, uWater, uTijd, uVerst, uFront, uStroomt, uPaneel;
// Drying (DroogFilm): the stain dries away from each device outward, uDroog 0..1.
uniform float uDroog, uDroogBereik;
// Mould the visitor sees (0..1): specks along the walls, they stay after the drying.
uniform float uSchimmel;
// Extinguishing water (0..1): sooty grey water with ash on it instead of clear water, a black
// soot tide line instead of brown mud.
uniform float uBlus;
// How long the water stood (0 = a day or two, 0.5 = a week, 1 = longer): an older stain is darker
// and more mottled, with more and bolder tide rings and a heavier salt crust.
uniform float uOud;
uniform vec2 uDroogPunt[8];
uniform int uDroogN;
uniform vec2 uKaartMaat;
uniform sampler2D uKaart;
uniform vec3 uKijk, uZon;
varying vec2 vUv;
varying vec3 vWereld;
${RUIS}
float lijn(float d, float b, float aa) { return 1.0 - smoothstep(b, b + aa, abs(d)); }
${SCHIMMEL_GLSL}
void over(inout vec3 rgb, inout float alpha, vec3 kleur, float a) {
  a = clamp(a, 0.0, 0.95);
  rgb = rgb * (1.0 - a) + kleur * a;
  alpha = alpha * (1.0 - a) + a;
}
void main() {
  if (uZicht <= 0.001) discard;
  vec2 p = vWereld.xz;
  // The storey's water map (waterKaart): r = walking distance from the source, g = distance to
  // the edge of the floor the water may cover, b = reachable, a = wooden floor / hall.
  vec4 k = texture2D(uKaart, p / uKaartMaat);
  if (k.b < 0.02) discard;
  // a = (wood ? 2 : 0) + (hall ? 1 : 0), over 3.
  float soortA = k.a * 3.0;
  float uHout = step(1.5, soortA);
  float gang = clamp(1.0 - abs(soortA - 1.0), 0.0, 1.0) + clamp(1.0 - abs(soortA - 3.0), 0.0, 1.0);
  float breed = ruis(p * 0.85 + uZaad);
  float fijn = ruis(p * 3.1 + uZaad);
  float afzet = ruis(p * 6.5 + uZaad);
  float afst = k.r * (uVerst + 1.0);

  // The final shape: up to a ragged margin off the walls (water seldom wets the last few cm of a
  // room evenly). Through a door and along a hall's trickle the map keeps it connected.
  float marge = 0.04 + breed * 0.18 + (fijn - 0.5) * 0.05;
  float vormD = max(marge - k.g, (0.5 - k.b) * 0.4);
  // The front: everything the water has walked to so far, ragged like water finding its way.
  float front = afst - uFront + (breed - 0.5) * 0.5 + (fijn - 0.5) * 0.12;
  float d = max(vormD, front);
  float poort = smoothstep(0.02, 0.5, k.b);
  float aa = max(fwidth(d), 0.012);
  float water = clamp(uWater, 0.0, 1.0);
  float droog = 1.0 - water;

  // Where the water stood (the whole wet area), and where it still stands. Draining (uWater 1 → 0)
  // it sinks away: the shallow edge first, the deep middle last, breaking into puddles that shrink
  // to nothing. No residual puddles: "no water" means no water (Brent, 01-12-2026).
  float binnen = (1.0 - smoothstep(-aa, aa, d)) * poort;
  float diepte = smoothstep(0.0, 0.7, -d) * 0.62 + breed * 0.3 + fijn * 0.08;
  float zak = droog * 1.2 - 0.05;
  float spiegel = binnen * smoothstep(zak - 0.03, zak + 0.03, diepte);
  float doorweekt = (1.0 - smoothstep(0.02, 0.23 + aa, d)) * poort;
  float halo = max(doorweekt - spiegel, 0.0);
  float nat = spiegel;
  // The damage shows where the water has gone, and grows in as it goes.
  float schade = smoothstep(0.05, 0.7, droog) * (1.0 - spiegel);

  // Waves as analytic slopes (cheap); time stands still when no water stands.
  // The surface: a slowly drifting height field (noise, so no regular pattern), its slope by
  // finite differences. The reflection of the ceiling opening wobbles on it — that's what makes
  // still water look alive. Plus a fine, faster ripple from analytic waves.
  vec2 drift = vec2(uTijd * 0.16, uTijd * 0.1);
  float h0 = ruis(p * 1.9 + drift);
  float hx = ruis((p + vec2(0.06, 0.0)) * 1.9 + drift);
  float hz = ruis((p + vec2(0.0, 0.06)) * 1.9 + drift);
  float fA = dot(p, vec2(5.8, 2.7)) - uTijd * 1.3;
  float fB = dot(p, vec2(-3.1, 7.2)) + uTijd * 0.9;
  vec2 helling = vec2(hx - h0, hz - h0) * 0.9
    + vec2(5.8, 2.7) * (0.006 * cos(fA)) + vec2(-3.1, 7.2) * (0.004 * cos(fB));
  vec3 N = normalize(vec3(-helling.x, 1.0, -helling.y));
  vec3 V = normalize(-uKijk);
  vec3 L = normalize(uZon);
  vec3 H = normalize(V + L + vec3(0.0, 0.0001, 0.0));
  vec3 R = reflect(-V, N);
  float fresnel = 0.02 + 0.98 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
  vec3 omgeving = mix(vec3(0.17, 0.23, 0.29), vec3(0.72, 0.78, 0.81), smoothstep(0.0, 0.9, R.y));
  // A light opening in the ceiling 2.4 m up, seen in the water: varies across the floor.
  vec2 gespiegeld = p + R.xz * (2.4 / max(R.y, 0.15));
  vec2 cel = mod(gespiegeld + vec2(1.1, 0.6), vec2(4.8, 4.0)) - vec2(2.4, 2.0);
  vec2 pr = abs(cel) - vec2(0.70, 0.42);
  float pd = max(pr.x, pr.y);
  float paa = max(fwidth(pd), 0.04);
  float paneel = 1.0 - smoothstep(-paa, paa, pd);
  float nh = max(dot(N, H), 0.0);
  float zon = (0.22 * pow(nh, 32.0) + 0.78 * pow(nh, 128.0)) * max(dot(N, L), 0.0);

  // Three broken tide lines where the water stood longer.
  float kringen = 0.0;
  for (int i = 0; i < 3; i++) kringen = max(kringen, lijn(d + 0.045 + float(i) * 0.105, 0.009, aa));
  kringen *= poort * schade * smoothstep(0.22 - 0.12 * uOud, 0.66 - 0.2 * uOud, afzet) * (1.0 - gang);
  // Not along a hall's narrow trickle: crust and rings on both sides read as glinting water again.
  float breedGenoeg = 1.0 - gang;
  // The edge of the meniscus follows the sinking water.
  float meniscus = lijn(diepte - zak, 0.012, max(fwidth(diepte), 0.01)) * binnen * water;
  // The outer tide line: dirt the water carried to its edge, a bold, slightly broken brown line,
  // with a pale salt crust just inside it.
  float rand = lijn(d + 0.012, 0.011 + 0.008 * fijn, aa) * poort * schade * (0.55 + 0.45 * smoothstep(0.3, 0.6, afzet));
  float zout = lijn(d + 0.04, 0.012, aa) * poort * schade * smoothstep(0.45, 0.75, afzet) * breedGenoeg;
  // Mottled discolouration: the floor dried unevenly, darker blotches stay.
  float vlekVeld = ruis(p * 1.6 + uZaad + 7.0);
  float vlekken = smoothstep(0.35, 0.75, vlekVeld);
  // Each blotch dried from its edge in: a darker ring around it, like the tide line in small.
  // These carry the damage in rooms where the water reached the walls and the outer tide line
  // hides behind the cut wall stubs (office, bedroom; Brent 01-12-2026).
  float vlekAA = max(fwidth(vlekVeld), 0.008);
  float vlekRand = lijn(vlekVeld - 0.58, 0.018, vlekAA) * doorweekt * schade * (1.0 - gang) * (0.6 + 0.4 * fijn);
  // Mould along the walls: clusters of dark specks where the floor meets the wall.
  float bijMuur = 1.0 - smoothstep(0.04, 0.42, k.g);
  float tros = smoothstep(0.42, 0.7, ruis(p * 2.2 + uZaad + 3.0));
  // Mostly along the walls (the skirting stays damp; tiles and parquet seldom grow it), a few
  // small specks in the stain itself (an open attic's pool touches no wall). Bigger dots here
  // read as a leopard print.
  float dichtV = (0.05 + 0.65 * bijMuur * bijMuur) * tros;
  float schimmel = max(stippen(p, 0.05, dichtV), stippen(p + 0.37, 0.1, dichtV * 0.45)) * doorweekt * schade * breedGenoeg * uSchimmel;
  float schimmelWaas = bijMuur * smoothstep(0.45, 0.75, ruis(p * 2.2 + uZaad + 3.0)) * doorweekt * schade * breedGenoeg * uSchimmel;
  // Along a narrow trickle: one plain dark streak, no outline (its ragged edges read as ripples).
  rand *= mix(0.15, 1.0, breedGenoeg);
  // Glints: irregular, slowly drifting flecks (two sine waves multiplied gave a polka-dot grid).
  float golf = ruis(p * 3.4 + vec2(uTijd * 0.35, -uTijd * 0.22)) * 0.7 + ruis(p * 8.0 - uTijd * 0.5) * 0.3;
  float glinster = smoothstep(0.74, 0.86, golf) * nat * water * 0.28;

  vec3 rgb = vec3(0.0);
  float alpha = 0.0;
  vec3 vlek = mix(mix(vec3(0.055, 0.065, 0.067), vec3(0.075, 0.055, 0.035), uHout), vec3(0.04, 0.038, 0.036), uBlus);
  over(rgb, alpha, vlek, doorweekt * (0.30 + 0.10 * breed + schade * (0.16 + 0.08 * uHout + (0.30 + 0.1 * uHout) * vlekken) * (1.0 + 0.45 * uOud)));
  over(rgb, alpha, mix(vec3(0.16, 0.12, 0.08), vec3(0.17, 0.10, 0.05), uHout), vlekRand * (0.55 + 0.3 * uOud));
  over(rgb, alpha, vlek, halo * 0.14 * (1.0 - schade));
  // The water body: clear and light where it is shallow (the edge), deep and cool further in.
  float diep = smoothstep(0.0, 0.55, -d);
  vec3 helder = mix(vec3(0.16, 0.25, 0.29), vec3(0.03, 0.08, 0.13), diep);
  vec3 roetig = mix(vec3(0.17, 0.165, 0.16), vec3(0.035, 0.034, 0.033), diep);
  over(rgb, alpha, mix(helder, roetig, uBlus), nat * (0.2 + 0.22 * diep + 0.22 * uBlus));
  over(rgb, alpha, mix(vec3(0.12, 0.095, 0.065), vec3(0.05, 0.045, 0.04), uBlus), kringen * (0.4 + 0.35 * uOud));
  over(rgb, alpha, mix(vec3(0.20, 0.13, 0.06), vec3(0.03, 0.028, 0.026), uBlus), rand * (0.85 + 0.1 * uBlus));
  over(rgb, alpha, mix(vec3(0.66, 0.60, 0.50), vec3(0.42, 0.41, 0.4), uBlus), zout * (0.4 + 0.3 * uOud));
  // Extinguishing water carries the fire with it: a grey film of ash drifting on it, swirling
  // slowly, and flakes of char.
  vec2 asDrift = vec2(uTijd * 0.05, -uTijd * 0.035);
  float asFilm = smoothstep(0.52, 0.8, ruis(p * 1.3 + asDrift + uZaad)) * smoothstep(0.35, 0.7, ruis(p * 4.0 - asDrift * 2.0));
  float vlokken = step(0.965, hash(floor((p + asDrift) * 26.0))) * smoothstep(0.3, 0.7, ruis(p * 2.0 + 5.0));
  over(rgb, alpha, vec3(0.46, 0.45, 0.43), asFilm * nat * uBlus * 0.4);
  over(rgb, alpha, vec3(0.05, 0.045, 0.04), vlokken * nat * uBlus * 0.9);
  // At this iso angle fresnel is only a few %: the reflection gets an art-directed floor.
  // Sooty water mirrors less: a film of ash dulls it.
  float spiegelt = 1.0 - 0.45 * uBlus;
  over(rgb, alpha, omgeving, nat * (0.16 + 0.5 * fresnel) * spiegelt);
  over(rgb, alpha, vec3(0.88, 0.92, 0.94), nat * paneel * uPaneel * (0.5 + 0.3 * fresnel) * spiegelt);
  over(rgb, alpha, vec3(1.0, 0.92, 0.77), nat * zon * 0.9);
  over(rgb, alpha, vec3(0.65, 0.80, 0.85), glinster);
  over(rgb, alpha, vec3(0.78, 0.85, 0.86), meniscus * (0.42 + 0.15 * fijn));
  // While it flows: a brighter, foamy leading edge.
  float stroomt = uStroomt * water;
  // While it flows: streaks running the way the water goes (away from where it comes in),
  // strongest near the front, so the eye follows the water into the room.
  // The way the water goes: up the walking distance (it walks around walls and through doors).
  vec2 helling2 = vec2(texture2D(uKaart, (p + vec2(0.1, 0.0)) / uKaartMaat).r, texture2D(uKaart, (p + vec2(0.0, 0.1)) / uKaartMaat).r) - k.r;
  vec2 richting = normalize(helling2 + vec2(1e-5));
  vec2 dwars = vec2(-richting.y, richting.x);
  float langs = afst;
  float strepen = smoothstep(0.55, 0.85, ruis(vec2(langs * 3.2 - uTijd * 2.4, dot(p, dwars) * 1.4 + uZaad)));
  float bijFront = 1.0 - smoothstep(0.0, 1.4, abs(front));
  over(rgb, alpha, vec3(0.80, 0.88, 0.91), strepen * bijFront * nat * stroomt * 0.32);
  float schuim = lijn(front, 0.03, aa) * (1.0 - smoothstep(-aa, aa, vormD - front)) * poort * stroomt;
  over(rgb, alpha, vec3(0.86, 0.92, 0.94), schuim * (0.35 + 0.35 * fijn));
  if (uDroog > 0.0) {
    float dm = 1e3;
    for (int i = 0; i < 8; i++) {
      if (i >= uDroogN) break;
      dm = min(dm, distance(vWereld.xz, uDroogPunt[i]));
    }
    // A ragged dry edge that walks out from the devices; at the end all of it is dry.
    float r = uDroog * uDroogBereik + (ruis(vWereld.xz * 1.6 + uZaad) - 0.5) * 0.8;
    float droogHier = max(1.0 - smoothstep(r - 0.6, r, dm), smoothstep(0.9, 1.0, uDroog));
    // Just inside the edge the floor is still darker: wet giving way, not a hard cut.
    float rand2 = (1.0 - smoothstep(0.0, 0.5, abs(dm - r + 0.25))) * (1.0 - smoothstep(0.85, 1.0, uDroog));
    over(rgb, alpha, vec3(0.12, 0.09, 0.06), rand2 * 0.18 * step(0.01, alpha));
    // What stays: a faint mark where the water stood, not a fresh floor.
    alpha *= 1.0 - 0.84 * droogHier;
  }
  over(rgb, alpha, vec3(0.24, 0.27, 0.21), schimmelWaas * 0.22);
  over(rgb, alpha, vec3(0.06, 0.075, 0.05), schimmel * 0.9);
  if (alpha * uZicht < 0.003) discard;
  gl_FragColor = vec4(rgb / max(alpha, 0.0001), alpha * uZicht);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/**
 * A ceiling leak seen on the top of a far wall: a brown stain hanging from the ceiling line
 * around uMidden (m along the wall), ringed by tide marks, with a few runs down the plaster.
 */
export const PLAFOND_VLEK_FRAG = /* glsl */ `
uniform float uZicht, uMidden, uSchimmel;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
${SCHIMMEL_GLSL}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 p = vUv * uMaat;
  float vanTop = uMaat.y - p.y;
  float dx = (p.x - uMidden) / 1.4;
  float rafel = (ruis(vec2(p.x * 3.0, 1.0)) - 0.5) * 0.18 + (ruis(p * 11.0) - 0.5) * 0.04;
  float r = length(vec2(dx, vanTop / 0.62)) + rafel;
  float groot = 0.35 + 0.65 * uZicht;
  float vlek = ssOm(groot - 0.06, groot, r);
  // Tide rings: the stain grew in steps, each leaving a darker edge.
  float ring = 0.0;
  for (int i = 0; i < 3; i++) {
    float rr = groot * (0.55 + 0.22 * float(i));
    ring = max(ring, 1.0 - smoothstep(0.0, 0.025, abs(r - rr)));
  }
  // Runs: thin streaks down from the stain.
  float lopen = 0.0;
  float kolom = fract(p.x * 2.3 + 0.37);
  float lengte = 0.35 + ruis(vec2(floor(p.x * 2.3), 4.0)) * 0.6;
  lopen = (1.0 - smoothstep(0.0, 0.06, abs(kolom - 0.5))) * ssOm(groot * 0.5 + lengte * uZicht, groot * 0.5 + lengte * uZicht + 0.08, vanTop) * step(abs(dx), 0.8);
  vec3 kleur = mix(vec3(0.50, 0.37, 0.21), vec3(0.34, 0.23, 0.12), ring);
  float a = max(vlek * (0.5 + ring * 0.35), lopen * 0.35) * uZicht;
  // Mould in the stain, when the visitor sees it: black specks, densest in its upper part.
  float wolk = vlek * smoothstep(0.35, 0.75, ruis(p * 2.4 + 7.0) + 0.3 * (1.0 - vanTop)) * uSchimmel * uZicht;
  float korrel = kolonies(p, wolk * 0.8);
  kleur = mix(kleur, vec3(0.06, 0.07, 0.05), korrel);
  a = max(a, korrel * 0.9);
  if (a < 0.01) discard;
  gl_FragColor = vec4(kleur, a);
}
`;

/**
 * The opened-up floor, flattened onto the floor along the view (see NatSchade: the iso camera is
 * orthographic, so a point d metres below the floor shows where the floor point d·(kijk.xz /
 * -kijk.y) further along does). Everything stays at floor depth, so furniture in front still hides it.
 */
export const PUT_VERT = /* glsl */ `
uniform vec3 uKijk;
uniform float uVloer, uLift;
varying vec2 vUv;
varying float vDiep;
varying vec2 vOpVloer;
void main() {
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  float d = uVloer - w.y;
  vDiep = d;
  // Slide the point up its own view ray onto the floor (uKijk points into the picture, y < 0).
  w.xz += d * uKijk.xz / uKijk.y;
  vOpVloer = w.xz;
  w.y = uVloer + uLift;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/** What the floor in front hides: only what shows through the opening itself is drawn. */
const IN_GAT = /* glsl */ `
uniform vec4 uGat;
varying vec2 vOpVloer;
bool inGat() { return vOpVloer.x > uGat.x && vOpVloer.x < uGat.z && vOpVloer.y > uGat.y && vOpVloer.y < uGat.w; }
`;

/**
 * The side of the opened-up floor: the floor build-up in section, top to bottom: the finish,
 * the screed with the heating pipes in it, the insulation, soaked, and water standing on the slab.
 * vUv.y = 1 at the floor, vDiep = metres below it.
 */
export const PUT_WAND_FRAG = /* glsl */ `
uniform float uZicht, uBreed;
uniform vec3 uAfwerking;
varying vec2 vUv;
varying float vDiep;
${RUIS}
${IN_GAT}
void main() {
  if (uZicht <= 0.0 || !inGat()) discard;
  float d = vDiep;
  vec3 kleur;
  if (d < 0.016) kleur = uAfwerking;
  else if (d < 0.085) {
    kleur = vec3(0.62, 0.60, 0.56) * (0.9 + ruis(vec2(vUv.x * uBreed * 40.0, d * 300.0)) * 0.15);
    // Heating pipes cut across: rings every 15 cm.
    float u = vUv.x * uBreed;
    vec2 c = vec2(fract(u / 0.15) * 0.15 - 0.075, d - 0.05);
    float r = length(c);
    if (r < 0.011) kleur = mix(vec3(0.85, 0.35, 0.22), vec3(0.20, 0.30, 0.45), smoothstep(0.006, 0.0075, r));
  } else if (d < 0.145) {
    kleur = mix(vec3(0.80, 0.74, 0.52), vec3(0.45, 0.43, 0.33), 0.75) * (0.85 + ruis(vec2(vUv.x * uBreed * 25.0, d * 150.0)) * 0.25);
  } else kleur = vec3(0.32, 0.31, 0.30);
  // Darker where it is wet: the bottom of the screed and all of the insulation.
  kleur *= 1.0 - smoothstep(0.06, 0.12, d) * 0.25;
  gl_FragColor = vec4(kleur, uZicht);
}
`;

/** The bottom of the opened-up floor: water standing on the slab, catching the light. */
export const PUT_BODEM_FRAG = /* glsl */ `
uniform float uZicht, uTijd;
varying vec2 vUv;
${RUIS}
${IN_GAT}
void main() {
  if (uZicht <= 0.0 || !inGat()) discard;
  float golf = ruis(vUv * vec2(9.0, 7.0) + vec2(uTijd * 0.15, 0.0));
  vec3 kleur = mix(vec3(0.18, 0.24, 0.27), vec3(0.42, 0.52, 0.56), smoothstep(0.55, 0.9, golf));
  gl_FragColor = vec4(kleur, uZicht);
}
`;

/** The broken edge round the opening: chipped screed and dust on the floor beside it. */
export const PUT_RAND_FRAG = /* glsl */ `
uniform float uZicht;
uniform vec2 uMaat, uGat;
varying vec2 vUv;
${RUIS}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 p = (vUv - 0.5) * uMaat;
  vec2 q = abs(p) - uGat * 0.5;
  float buiten = max(q.x, q.y);
  if (buiten < 0.0) discard;
  float rafel = ruis(p * 18.0) * 0.05 + ruis(p * 5.0) * 0.06;
  float rand = ssOm(0.015 + rafel, 0.03 + rafel, buiten);
  float stof = ssOm(0.05, 0.22 + rafel * 2.0, buiten) * 0.35;
  vec3 kleur = mix(vec3(0.70, 0.68, 0.64), vec3(0.52, 0.50, 0.47), rand);
  float a = max(rand * 0.95, stof) * uZicht;
  if (a < 0.01) discard;
  gl_FragColor = vec4(kleur, a);
}
`;

/**
 * Marks a wet room on its floor, the way the form marks a tile: a blue band just inside the walls
 * and a faint blue wash, so the rooms the visitor chose read at a glance in the whole-house view.
 * uPuls (1 → 0) makes the band swell once when the choice changes.
 */
export const KAMER_RAND_FRAG = /* glsl */ `
uniform float uZicht, uPuls;
uniform vec2 uMaat;
varying vec2 vUv;
void main() {
  if (uZicht <= 0.0) discard;
  vec2 m = min(vUv, 1.0 - vUv) * uMaat;
  float r = min(m.x, m.y);
  float breed = 0.09 + 0.08 * uPuls;
  float band = smoothstep(0.02, 0.05, r) * (1.0 - smoothstep(breed, breed + 0.05, r));
  float was = smoothstep(0.05, 0.6, r);
  vec3 kleur = vec3(0.24, 0.56, 0.84);
  float a = max(band * 0.78, was * (0.07 + 0.08 * uPuls)) * uZicht;
  if (a < 0.005) discard;
  gl_FragColor = vec4(kleur, a);
}
`;
