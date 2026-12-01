/*
  Two small shaders for water damage, shared by every cause: a puddle on the floor and a
  stain soaking up a wall. Both draw on a plane over the whole surface; the shader decides
  per pixel what is wet, with a ragged edge from value noise, so nothing looks like a disc.
*/

export const VLAK_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const RUIS = /* glsl */ `
// smoothstep with edge0 > edge1 is undefined in GLSL (0 on some GPUs): use this instead.
float ssOm(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ruis(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) { return ruis(p) * 0.6 + ruis(p * 2.3 + 7.1) * 0.28 + ruis(p * 5.1 + 3.3) * 0.12; }
`;

/**
 * The puddle. `uGroei` 0..1 spreads it from the landing spot `uBron` (metres from the room
 * corner) and along the wall behind it; `uStraal` drives the rings where the jet lands.
 * `uWeg` 0..1 takes the water away: it shrinks back to where the jet lands and is gone, and
 * where it stood the floor stays a little darker, with a dried tide mark at its old edge.
 * `uRest` (m): while the jet still runs, a small wet patch stays where it lands.
 */
export const PLAS_FRAG = /* glsl */ `
uniform float uGroei, uTijd, uStraal, uZicht, uWeg, uRest;
uniform vec2 uMaat, uBron;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vec2(vUv.x * uMaat.x, (1.0 - vUv.y) * uMaat.y);
  // Water runs away from the landing spot, a bit further along the wall than into the room.
  vec2 d = p - uBron;
  float afst = length(d * vec2(0.8, 1.15));
  float rand = (fbm(p * 1.6) - 0.5) * 0.7 + (fbm(p * 5.0) - 0.5) * 0.18;
  // A puddle, not a flooded room: at most ~1,7 m from where the jet lands.
  float r0 = uGroei * min(1.7, max(uMaat.x, uMaat.y) * 0.6);
  float oud = 1.0 - smoothstep(r0 - 0.12, r0 + 0.04, afst + rand);
  if (oud <= 0.001 || uZicht <= 0.0) discard;
  float weg = smoothstep(0.0, 1.0, uWeg);
  float r = min(r0, max(r0 * (1.0 - weg), uRest));
  float nat = (1.0 - smoothstep(r - 0.12, r + 0.04, afst + rand)) * step(0.02, r);
  // Where the water stood: a damp shade and a dried tide mark at the old edge.
  float merk = smoothstep(r0 - 0.07, r0 - 0.02, afst + rand) * ssOm(r0 - 0.02, r0 + 0.02, afst + rand);
  vec3 resKleur = mix(vec3(0.2, 0.2, 0.2), vec3(0.45, 0.4, 0.32), merk);
  float resA = (oud * 0.07 + merk * 0.2) * weg;
  // A darker rim where the water stops (the edge of a real puddle catches dirt and light).
  float rim = smoothstep(r - 0.22, r - 0.02, afst + rand) * nat;
  // Rings travelling out from the landing spot while the jet runs.
  float ring = sin(afst * 26.0 - uTijd * 7.5) * 0.5 + 0.5;
  ring *= exp(-afst * 1.6) * uStraal;
  // A soft sheen that drifts, so standing water does not look painted on.
  float glans = smoothstep(0.55, 0.95, fbm(p * 0.9 + vec2(uTijd * 0.05, 0.0)));
  // Water on tiles is clear: it darkens the floor a little and shows the light. So a thin
  // dark film, reflections of the window drifting over it, a bright meniscus line at the
  // edge, and thin bright rings where the jet lands.
  float rand_lijn = smoothstep(r - 0.06, r - 0.015, afst + rand) * (1.0 - smoothstep(r - 0.015, r + 0.01, afst + rand));
  float weerkaats = smoothstep(0.5, 0.9, fbm(vec2(p.x * 0.7 - p.y * 0.35, p.y * 0.25) * 2.0 + vec2(uTijd * 0.04, 0.0)));
  // Thin rings that die out within half a metre: ripples, not a target.
  float ringRuw = sin(afst * 34.0 - uTijd * 8.0 + rand * 6.0) * 0.5 + 0.5;
  float ringLijn = smoothstep(0.93, 0.995, ringRuw) * exp(-afst * 4.0) * uStraal * 0.7;
  vec3 film = vec3(0.16, 0.22, 0.28);
  float a_film = 0.22 + rim * 0.12;
  float licht = clamp(weerkaats * 0.55 + rand_lijn * 0.8 + ringLijn * 0.9, 0.0, 1.0);
  vec3 kleur = mix(film, vec3(0.92, 0.97, 1.0), licht);
  float alpha = nat * (a_film + licht * 0.6);
  float a = alpha + resA * (1.0 - alpha);
  vec3 c = (kleur * alpha + resKleur * resA * (1.0 - alpha)) / max(a, 1e-3);
  gl_FragColor = vec4(c, a * uZicht);
}
`;

/**
 * The wall stain: damp rises from the floor and spreads around the burst (`uBron`, metres
 * along the wall and up), darker towards the bottom, with a tide line at its edge.
 */
export const VLEK_FRAG = /* glsl */ `
uniform float uGroei, uZicht;
uniform vec2 uMaat, uBron;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vUv * uMaat;
  float rand = (fbm(p * vec2(2.2, 3.0)) - 0.5) * 0.28;
  // From the floor up, highest near the burst.
  float bijBron = exp(-pow((p.x - uBron.x) / 1.1, 2.0));
  float hoogte = uGroei * (0.35 + 0.55 * bijBron);
  float opstijg = 1.0 - smoothstep(hoogte - 0.06, hoogte + 0.02, p.y + rand);
  // Around the crack itself, the wall is soaked in a ragged blot.
  float blot = 1.0 - smoothstep(0.0, 0.05, length((p - uBron) * vec2(0.8, 1.2)) + rand - uGroei * 0.55);
  float nat = max(opstijg, blot);
  if (nat <= 0.001 || uZicht <= 0.0) discard;
  float rand2 = smoothstep(0.75, 1.0, nat) - smoothstep(0.98, 1.0, nat);
  float donker = 0.42 + 0.25 * (1.0 - clamp(p.y / 1.0, 0.0, 1.0));
  // Damp on plaster is a warm grey; the tide line at its edge is brownish (dissolved salts),
  // which is what keeps it from reading as a shadow.
  vec3 kleur = mix(vec3(0.33, 0.31, 0.28), vec3(0.45, 0.33, 0.18), rand2);
  gl_FragColor = vec4(kleur, (nat * donker + rand2 * 0.22) * uZicht);
}
`;

/**
 * Water running down a wall from a hole to the floor: a band that widens as it falls, with
 * thin bright rivulets sliding down it. `uReik` 0..1 is how far down the front has got,
 * `uSterk` how much water there is. The plane's top edge is the bottom of the hole.
 */
export const STROOM_FRAG = /* glsl */ `
uniform float uTijd, uSterk, uReik, uZicht;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vUv * uMaat;
  float val = uMaat.y - p.y;
  if (val > uReik * uMaat.y + (ruis(vec2(p.x * 9.0, 2.0)) - 0.5) * 0.06) discard;
  float slinger = (ruis(vec2(p.y * 2.6, 1.7)) - 0.5) * 0.12;
  float half_ = 0.035 + val * 0.11;
  float dx = abs(p.x - uMaat.x * 0.5 + slinger);
  float band = 1.0 - smoothstep(half_ * 0.45, half_, dx);
  float straal = smoothstep(0.5, 0.92, ruis(vec2(p.x * 42.0, p.y * 1.6 + uTijd * 4.2)));
  float straal2 = smoothstep(0.62, 0.95, ruis(vec2(p.x * 23.0 + 5.0, p.y * 2.4 + uTijd * 2.7)));
  float glim = max(straal, straal2 * 0.7);
  float alpha = band * (0.22 + glim * 0.75) * uSterk * uZicht;
  if (alpha < 0.01) discard;
  vec3 kleur = mix(vec3(0.24, 0.30, 0.36), vec3(0.97, 0.99, 1.0), glim);
  gl_FragColor = vec4(kleur, alpha);
}
`;

/** The back of the broken-out patch: rough brick and mortar in shadow, darker towards the top. */
export const GAT_FRAG = /* glsl */ `
uniform vec2 uMaat;
uniform float uNat;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vUv * uMaat;
  vec2 b = vec2(p.x / 0.22 + (mod(floor(p.y / 0.065), 2.0)) * 0.5, p.y / 0.065);
  vec2 f = fract(b);
  // Mortar joints: about 1 cm, on a 22 x 6,5 cm brick.
  float voeg = max(1.0 - smoothstep(0.03, 0.06, f.x), 1.0 - smoothstep(0.1, 0.18, f.y));
  vec3 steen = mix(vec3(0.46, 0.30, 0.24), vec3(0.58, 0.40, 0.31), ruis(floor(b) * 3.1));
  steen *= 0.85 + ruis(p * 40.0) * 0.25;
  vec3 kleur = mix(steen, vec3(0.62, 0.60, 0.56), voeg);
  // Shadow from the lip above, and soaked darker where the water came out.
  kleur *= 0.55 + 0.45 * ssOm(0.25, 1.0, vUv.y);
  kleur *= 1.0 - uNat * 0.35;
  gl_FragColor = vec4(kleur, 1.0);
}
`;

/**
 * A jet of water as one continuous, see-through tube along its parabola. The geometry is a
 * unit cylinder (y = 0..1 along the jet, radius 1); the vertex shader bends it onto the path
 * p(s) = uBron + uV·s·uT + ½·g·(s·uT)² and widens it as it falls. Cheap: no geometry rebuilt
 * per frame, only four uniforms.
 */
export const STRAAL_VERT = /* glsl */ `
uniform vec3 uBron, uV;
uniform float uT, uR, uTijd;
varying float vS;
varying vec3 vN, vZicht;
varying float vHoek;
void main() {
  float s = position.y;
  float t = s * uT;
  vec3 g = vec3(0.0, -9.8, 0.0);
  vec3 c = uBron + uV * t + 0.5 * g * t * t;
  vec3 raak = normalize(uV + g * t);
  // The jets run mostly in the y-z plane, so the wall's x axis is never parallel to them.
  vec3 zij = normalize(cross(raak, vec3(1.0, 0.0, 0.0)));
  vec3 op = normalize(cross(zij, raak));
  // Thin at the crack, spreading and wobbling as it falls.
  float r = uR * (0.55 + s * 1.6) * (1.0 + 0.18 * sin(s * 31.0 - uTijd * 23.0));
  vec3 rad = zij * position.x + op * position.z;
  vec3 p = c + rad * r;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vN = normalize(mat3(modelMatrix) * rad);
  vZicht = normalize(cameraPosition - w.xyz);
  vS = s;
  vHoek = atan(position.z, position.x);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const STRAAL_FRAG = /* glsl */ `
uniform float uTijd, uSterk, uZicht;
varying float vS;
varying vec3 vN, vZicht;
varying float vHoek;
${RUIS}
void main() {
  // Glancing edges catch the light (fresnel), the core is clear.
  float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vZicht))), 2.0);
  // Bright streaks racing along the jet.
  float streep = smoothstep(0.45, 0.95, ruis(vec2(vHoek * 2.2, vS * 26.0 - uTijd * 14.0)));
  // The jet breaks up towards its end: holes in it, then nothing.
  float breek = ruis(vec2(vHoek * 1.5 + 3.0, vS * 18.0 - uTijd * 10.0));
  float eind = 1.0 - smoothstep(0.62, 0.98, vS + (breek - 0.5) * 0.35);
  float alpha = (0.16 + fres * 0.6 + streep * 0.45) * eind * uSterk * uZicht;
  if (alpha < 0.01) discard;
  vec3 kleur = mix(vec3(0.70, 0.84, 0.95), vec3(1.0), clamp(fres * 0.6 + streep, 0.0, 1.0));
  gl_FragColor = vec4(kleur, alpha);
}
`;

/**
 * Heavy rain: one quad per streak. Each streak's corners carry (x, z, phase, speed); the
 * vertex shader drops it from `uHoog` to the ground on a loop, stretches it along the fall
 * and keeps it a few pixels wide facing the camera. Streaks over the opened house are
 * folded away (`uMasker`), and so are streaks below the water.
 */
export const REGEN_VERT = /* glsl */ `
attribute vec4 aZaad;
uniform float uTijd, uHoog, uDicht, uMasker, uPeil, uBreed;
uniform vec4 uHuis;
uniform vec2 uWind;
varying vec2 vUv;
varying float vHelder;
void main() {
  vUv = uv;
  float y = uHoog - mod(uTijd * 11.0 * aZaad.w + aZaad.z * uHoog, uHoog);
  float drift = (uHoog - y) * 0.08;
  float x = aZaad.x + uWind.x * drift, z = aZaad.y + uWind.y * drift;
  float lang = 0.35 + 0.3 * fract(aZaad.z * 13.7);
  // The streak runs along the fall (world), its width is a fixed number of pixels (clip
  // space): in an orthographic view a world-space width of a few millimetres is under a
  // pixel, and the streaks vanish.
  vec3 val = normalize(vec3(uWind.x * 0.08, -1.0, uWind.y * 0.08));
  vec4 k = projectionMatrix * viewMatrix * vec4(vec3(x, y, z) + val * position.y * lang, 1.0);
  k.x += position.x * uBreed * k.w;
  bool weg = fract(aZaad.z * 7.31) >= uDicht || y < uPeil
    || (uMasker > 0.5 && x > uHuis.x && x < uHuis.z && z > uHuis.y && z < uHuis.w);
  vHelder = 0.5 + 0.4 * fract(aZaad.z * 3.9);
  if (weg) k.y += 100.0;
  gl_Position = k;
}
`;

export const REGEN_FRAG = /* glsl */ `
float ssOm(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
uniform float uZicht;
varying vec2 vUv;
varying float vHelder;
void main() {
  float zacht = smoothstep(0.0, 0.3, vUv.y) * ssOm(0.8, 1.0, vUv.y);
  float a = vHelder * zacht * uZicht;
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.88, 0.92, 0.98, a);
}
`;

/** A horizontal plane that knows where it is in the world (for the flood shader). */
export const WERELD_VERT = /* glsl */ `
varying vec2 vXZ;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vXZ = w.xz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/**
 * Flood water, from the first wet sheen to the mud it leaves behind. The ground gets a fixed
 * relief per pixel (`hoogte`): low in the street (outside) or at the front door (inside), with
 * dips and humps from noise, and high towards the edges of the plane so the water never ends
 * in a straight line. `uPeil` is the water level on that relief; outside the water only stands
 * behind its front (`uReik`), which rolls in from the street. As the level falls, the dips keep
 * their water longest. Where the water
 * has been (`uMax`) the ground stays dark and wet, with a muddy line where it stood highest.
 * `uNat` wets the ground outside from the rain alone. Outside (`uBinnen` = 0) stops at the
 * facade with foam, inside (`uBinnen` = 1) fills the storey up to the walls.
 *
 * Budget: this covers most of the screen, every frame, so at most seven noise lookups per pixel;
 * `uLaag` = 1 drops the finer ones on a slow device. `uWeg` 0..1 takes away the puddles the flood
 * leaves inside ("no standing water"); the silt film and the wet floor stay.
 */
export const VLOED_FRAG = /* glsl */ `
uniform float uTijd, uPeil, uMax, uNat, uZicht, uBinnen, uRegen, uLaag, uReik, uLoop, uDroog, uWeg;
uniform vec4 uHuis, uRond, uStraat, uTuin;
/** Outside only: the opened cellar's pit (x0, z0, x1, z1), where no ground is to stand on. */
uniform vec4 uPut;
/** Inside a flooded cellar (uDiepte > 0): the depth (m), the surface (world y), the stair's
 *  footprint (x0, z0, x1, z1) and its foot, direction, pitch and floor (voetX, r, helling, yf). */
uniform float uDiepte, uY;
uniform vec4 uTrap, uTrapV;
uniform vec2 uDeur;
/** Inside only: the wet rooms (x0, z0, x1, z1); uNK = 0 means the whole storey. */
uniform vec4 uKamers[8];
uniform int uNK;
varying vec2 vXZ;
${RUIS}
float naarHuis(vec2 p) {
  vec2 d = max(vec2(uHuis.x, uHuis.y) - p, p - vec2(uHuis.z, uHuis.w));
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
/** How far p is inside rectangle r (x0, z0, x1, z1); negative outside. */
float binnenIn(vec2 p, vec4 r) { return min(min(p.x - r.x, r.z - p.x), min(p.y - r.y, r.w - p.y)); }
void main() {
  vec2 p = vXZ;
  if (uBinnen > 0.5 && uNK > 0) {
    bool nat = false;
    for (int i = 0; i < 8; i++) {
      if (i >= uNK) break;
      vec4 r = uKamers[i];
      if (p.x >= r.x - 0.12 && p.x <= r.z + 0.12 && p.y >= r.y - 0.12 && p.y <= r.w + 0.12) nat = true;
    }
    if (!nat) discard;
  }
  float dh = naarHuis(p);
  if (uBinnen < 0.5 ? dh < 0.0 : dh > 0.0) discard;
#ifndef ALLEEN_WATER
  if (uBinnen < 0.5 && binnenIn(p, uPut) > 0.0) discard;
#endif
  if (uZicht <= 0.0) discard;
  float bobbel = ruis(p * (uBinnen < 0.5 ? 0.28 : 0.55)) * 0.65 + ruis(p * (uBinnen < 0.5 ? 0.64 : 1.3) + 7.1) * 0.35 - 0.5;
  float fijn = uLaag > 0.5 ? 0.0 : (ruis(p * 2.2 + 3.3) - 0.5) * 0.07;
  // Outside, water may stand round the house (uRond) and over the whole street in front
  // (uStraat); towards the edge of that area the ground rises, so it never ends in a straight line.
  // Every edge of the area meanders on a half-metre scale: on the bigger scale of bobbel alone a
  // 3 m wide drive got one smooth arc, which reads as a drawn line.
  float ruw = uBinnen < 0.5 ? (ruis(p * 1.9 + 2.3) - 0.5) * 1.1 : 0.0;
  float rondOfStraat = max(max(binnenIn(p, uRond) + ruw * 0.6, binnenIn(p, uStraat) + ruw * 0.5), binnenIn(p, uTuin) + ruw * 0.6);
  // The drive on the right, between the house and the neighbour: the neighbour stands nearer
  // the camera and hides the ground behind it along the view, so the edge runs diagonally.
  float zij = min(binnenIn(p, vec4(uHuis.z, uHuis.w - 7.0, uHuis.z + 8.0, uHuis.w + 3.0)) + ruw * 0.6, ((p.y - uHuis.w) - (p.x - uHuis.z) + 4.5 + bobbel * 2.5) * 0.7);
  // The drive itself (a free right side only: uRond reaches past the facade), 3 m wide and
  // running to the back of the house. Further back the neighbour hides it, so the same
  // diagonal cuts it off, but later: the drive lies nearer the house than the neighbour does.
  // Its edge meanders over the pavers instead of following the box, and beyond it a strip of
  // pavers is wet without standing water, so the flood thins out instead of stopping at a line.
  bool vrijRechts = uRond.z > uHuis.z + 0.5;
  // Only the outer edges (towards the neighbour, and where it hides the drive) meander: along
  // the facade the drive meets the water round the house, and noise there would leave dry holes.
  float opRuw = vrijRechts ? ruw : 0.0;
  float opDiag = ((p.y - uHuis.w) - (p.x - uHuis.z) + 5.7 + bobbel * 2.5 + opRuw * 1.4) * 0.7;
  float opRechts = (uHuis.z + 3.6 - p.x) + bobbel * 1.4 + opRuw + fijn * 4.0;
  float opBox = min(opRechts, min(p.x - uHuis.z + 0.1, min(p.y - uHuis.y - 0.8, uHuis.w + 3.0 - p.y)));
  float oprit = vrijRechts ? min(opBox, opDiag) : -1.0;
  float gebied = max(max(rondOfStraat, zij), oprit);
  /** Where the ground may be wet: the water's area, plus a fringe along the drive. */
  float natGebied = max(gebied, vrijRechts ? min(opBox + 1.3, opDiag) : -1.0);
  if (uBinnen < 0.5 && natGebied < 0.0) discard;
  // Outside, the ground rises towards the edge of the area: on the drive over a longer stretch,
  // so the water there gets shallow and see-through before it ends.
  float rand = uBinnen < 0.5 ? ssOm(0.0, 0.5, gebied) : 0.0;
  // The street and the front gardens are lowest; round and behind the house it gets higher.
  float hoogte = uBinnen < 0.5
    // The drive is paved and slopes to the street: it lies lower than the garden beside it, so the
    // water runs onto it early and stays there, not only at the very peak.
    ? clamp((uHuis.w + 2.0 - p.y) / 6.0, 0.0, 1.0) * 0.45 + bobbel * 0.45 + fijn + rand * 1.6 - 0.22 * smoothstep(0.2, 0.9, oprit)
    : length(p - uDeur) / max(uHuis.z, uHuis.w) * 0.85 + bobbel * 0.4 + fijn;
  float diep = uPeil - hoogte;
  // Outside the water arrives as a front rolling over the street towards the house, with a
  // ragged, foaming edge; behind it the level decides (so it drains from the high ground first).
  float voor = uBinnen < 0.5 ? (uHuis.w + 14.0 - p.y) - uReik * uLoop + bobbel * 2.2 + fijn * 6.0 : -1.0;
  float bereikt = ssOm(-0.35, 0.05, voor);
  float water = smoothstep(-0.015, 0.02, diep) * bereikt * (uBinnen < 0.5 ? smoothstep(-0.05, 0.25, gebied) : 1.0);
  float geweest = smoothstep(-0.06, 0.06, uMax - hoogte) * bereikt;
  // Inside, once the water has drained, it stays behind in shallow puddles in the dips.
  if (uBinnen > 0.5) water = max(water, smoothstep(0.17 + uWeg * 0.3, 0.26 + uWeg * 0.3, -bobbel - fijn) * geweest * smoothstep(0.1, 0.4, uMax - uPeil) * 0.75 * (1.0 - uWeg));
  float regenNat = uBinnen < 0.5 ? uNat * (1.0 - rand) : 0.0;
  // Where the flood stood the ground is soaked; rain alone only darkens it a little.
  float nat = max(geweest, regenNat * 0.55);
  // The wet fringe beside the drive darkens less the further it is from the water.
  if (uBinnen < 0.5) nat = max(nat * smoothstep(0.0, 1.0, gebied), max(uNat, step(0.0, uMax) * 0.7) * 0.6 * smoothstep(0.0, 1.3, natGebied) * step(gebied, 0.0)) * (1.0 - uDroog);
  if (water <= 0.001 && nat <= 0.01) discard;

  // Wet ground: darker, with a faint sky sheen. A brown line of silt where the water stood highest.
  float slib = smoothstep(-0.07, -0.015, hoogte - uMax) * ssOm(-0.012, 0.012, hoogte - uMax) * step(0.0, uMax + 0.2) * (1.0 - rand);
  float glans = smoothstep(0.62, 0.9, bobbel + 0.5 + fijn * 2.0) * 0.5;
  // Soaked ground is a dark, slightly muddy tone with a sheen; a lighter dried rim at the edge.
  vec3 natKleur = mix(vec3(0.07, 0.065, 0.06), vec3(0.62, 0.68, 0.74), glans * 0.4);
  natKleur = mix(natKleur, vec3(0.40, 0.30, 0.18), slib);
  float natA = nat * (0.46 + glans * 0.12) + slib * 0.5 * geweest * (1.0 - uDroog);
  if (uBinnen > 0.5) {
    // Indoors the flood leaves a film of silt on the floor: brown, patchy, thickest along the
    // walls and in the corners where the water stood still, and in a fan inside the door.
    float langsMuur = ssOm(0.0, 0.45, -dh);
    float bijDeur = ssOm(0.5, 2.5, length(p - uDeur));
    float dik = clamp(smoothstep(0.35, 0.7, bobbel + 0.5 + fijn * 3.0) * 0.6 + langsMuur * 0.7 + bijDeur * 0.5, 0.0, 1.0);
    vec3 modder = mix(vec3(0.27, 0.21, 0.14), vec3(0.42, 0.34, 0.23), smoothstep(0.4, 0.9, dik));
    natKleur = mix(mix(vec3(0.10, 0.09, 0.08), modder, 0.55 + dik * 0.45), vec3(0.62, 0.66, 0.68), glans * 0.25);
    natA = geweest * (0.4 + dik * 0.35) + slib * 0.5 * geweest;
  }

  // The water itself: muddy, flowing, see-through where it is shallow. Outside it runs along the
  // street and, nearer the house, towards it and round it: the part of the flow pointing into
  // the house is taken away (the gradient of the distance to the house is the wall's normal),
  // so it slides along the facades, faster close to them.
  vec2 stroom;
  float vaart = 1.0;
  if (uBinnen < 0.5) {
    stroom = normalize(vec2(0.25, -1.0));
    float e = 0.05;
    vec2 n = normalize(vec2(naarHuis(p + vec2(e, 0.0)) - naarHuis(p - vec2(e, 0.0)), naarHuis(p + vec2(0.0, e)) - naarHuis(p - vec2(0.0, e))) + 1e-5);
    float bij = ssOm(0.0, 3.0, dh);
    stroom = normalize(stroom - n * min(dot(stroom, n), 0.0) * bij + 1e-4);
    vaart += bij * 0.9;
  } else {
    // Inside the water pours in at the front door: fast there, slowing as it spreads.
    stroom = normalize(p - uDeur + 1e-3);
    vaart += 2.2 * exp(-length(p - uDeur) * 0.7);
  }
  // The surface is carried by the flow (a flow map): two copies of the same noise slide along
  // the flow, each restarting in turn and faded in while the other fades out, so the pattern
  // drifts with the water without ever stretching into lines.
  vec2 v = stroom * vaart * 0.55;
  float f0 = fract(uTijd * 0.3), f1 = fract(uTijd * 0.3 + 0.5);
  float meng = abs(0.5 - f0) * 2.0;
  vec2 d0 = v * f0 / 0.3, d1 = v * f1 / 0.3;
  // Broad swells (a metre or so) and fine ripples (a few cm), both carried by the flow.
  float g0 = ruis(p * 0.8 - d0), g1 = ruis(p * 0.8 - d1 + 3.7);
  float k0 = 0.5, k1 = 0.5;
  if (uLaag < 0.5) { k0 = ruis(p * 5.5 - d0 * 1.3 + 9.1); k1 = ruis(p * 5.5 - d1 * 1.3 + 1.3); }
  float golf = mix(g0, g1, meng);
  float klein = mix(k0, k1, meng);
  // Muddy water is opaque: its colour is the mud, its light is the sky. Seen from above it is
  // an even brown; the swells shift it only a little, they catch the grey sky as broad soft
  // sheens, and the ripples break that sheen into small glints.
  vec3 kleur = mix(vec3(0.27, 0.21, 0.13), vec3(0.36, 0.29, 0.19), golf);
  float lucht = smoothstep(0.45, 0.85, golf) * (0.55 + klein * 0.45);
  kleur = mix(kleur, vec3(0.60, 0.62, 0.60), lucht * 0.3);
  kleur += vec3(0.55) * smoothstep(0.8, 0.95, klein) * smoothstep(0.35, 0.7, golf) * 0.35;
  // Raindrops: tiny rings on a grid of cells.
  vec2 cel = floor(p * 5.0), f = fract(p * 5.0) - 0.5;
  float h = hash(cel);
  float fase = fract(uTijd * 1.7 + h * 9.0);
  kleur += vec3(0.32) * ssOm(0.0, 0.03, abs(length(f) - fase * 0.45)) * (1.0 - fase) * step(0.72, h) * uRegen;
  // Foam: clumps that drift with the water, thick where it piles up against the house and at
  // the front of the water, a thin scatter elsewhere. A bright wet line where it meets the ground.
  float kant = smoothstep(-0.015, 0.0, diep) * ssOm(0.0, 0.035, diep);
  // Outside it piles up against the facades; inside it laps against the walls all round.
  float tegenMuur = uBinnen < 0.5 ? ssOm(0.0, 1.2, dh) : ssOm(0.0, 0.25, -dh) * 0.7;
  float plukken = smoothstep(0.4 - tegenMuur * 0.15, 0.75, klein * 0.6 + golf * 0.4);
  float schuimVoor = smoothstep(-1.2, -0.15, voor) * (0.6 + plukken * 0.6);
  float schuim = plukken * (tegenMuur * 0.85 + ssOm(0.0, 0.12, diep) * 0.6) * smoothstep(0.0, 0.05, diep) + schuimVoor;
  schuim = clamp(max(schuim, kant * (uBinnen < 0.5 ? 0.25 : 0.6)), 0.0, 1.0);
  kleur = mix(kleur, vec3(0.82, 0.79, 0.70), schuim * 0.8);
  if (uBinnen > 0.5) {
    // Rings running out from the door while the water pours in, dying out as it spreads;
    // and a foaming tongue at the door itself.
    float r = length(p - uDeur);
    float golven = smoothstep(0.75, 0.98, sin(r * 7.0 - uTijd * 6.0 + golf * 3.0) * 0.5 + 0.5) * exp(-r * 0.35) * uRegen;
    kleur = mix(kleur, vec3(0.62, 0.6, 0.55), golven * 0.35);
    kleur = mix(kleur, vec3(0.82, 0.79, 0.70), ssOm(0.4, 1.6, r) * plukken * 0.8 * water);
  }
  // Outside the edge is a thin, see-through film over the ground before it turns to mud. (The
  // parked car needs no thinner water any more: the water is drawn under the street's front
  // layer, OverstromingEffect.)
  float waterA = water * (uBinnen < 0.5
    ? mix(0.18, 0.92, smoothstep(0.0, 0.32, diep))
    : mix(0.4, 0.9, smoothstep(0.0, 0.1, diep)));

  if (uBinnen > 0.5 && uDiepte > 0.0) {
    // A flooded cellar: the water stands level and deep from wall to wall, so past ~15 cm it is
    // an opaque brown sheet, not a film over the floor. What makes it read as water is where it
    // meets things: a pale line of scum along the walls and round the stair where it sticks out.
    water = max(water, smoothstep(0.02, 0.08, uDiepte));
    waterA = max(waterA, water * mix(0.55, 0.94, smoothstep(0.05, 0.25, uDiepte)));
    float lijn = ssOm(0.03, 0.11, -dh) + ssOm(0.11, 0.35, -dh) * 0.5 * plukken;
    if (uTrap.z > uTrap.x) {
      float dr = max(max(uTrap.x - p.x, p.x - uTrap.z), max(uTrap.y - p.y, p.y - uTrap.w));
      float d = clamp((p.x - uTrapV.x) * uTrapV.y, 0.0, uTrap.z - uTrap.x);
      float trede = uTrapV.w + d * uTrapV.z + 0.12, onder = max(uTrapV.w, uTrapV.w + d * uTrapV.z - 0.21);
      float vast = step(uY, trede) * step(onder, uY);
      lijn = max(lijn, ssOm(0.02, 0.09, dr) * step(-0.01, dr) * vast);
    }
    lijn = clamp(lijn, 0.0, 1.0) * water;
    kleur = mix(kleur, vec3(0.88, 0.85, 0.77), lijn * 0.92);
    waterA = max(waterA, lijn * 0.95);
  }

#ifdef ALLEEN_WATER
  // The skin round the parked car: only where water stands, never the wet ground.
  if (waterA < 0.02) discard;
  gl_FragColor = vec4(kleur, waterA * uZicht);
  return;
#endif
  float a = waterA + natA * (1.0 - waterA);
  vec3 c = (kleur * waterA + natKleur * natA * (1.0 - waterA)) / max(a, 1e-3);
  gl_FragColor = vec4(c, a * uZicht);
}
`;

/**
 * A wall after the flood: soaked from the floor up to `uHoog` (m), darker low down, with a
 * brown tide line at the top. `uGat` cuts out up to two door openings (from..to along the wall).
 */
export const MUUR_NAT_FRAG = /* glsl */ `
uniform float uHoog, uWater, uZicht;
uniform vec2 uMaat;
uniform vec4 uGat;
varying vec2 vUv;
${RUIS}
/**
 * A wall after the flood, from the floor up: a dark band of mud along the skirting, the plaster
 * soaked dark brown-grey up to where the water stood (uWater) with a sharp dirty tide line
 * there, then damp that has crept higher by capillary action (up to uHoog), its ragged top
 * edged with a pale ring of salts, and spots of mould coming through. Door openings
 * (uGat: from..to along the wall, twice) are left out.
 */
void main() {
  vec2 p = vUv * uMaat;
  if ((p.x > uGat.x && p.x < uGat.y) || (p.x > uGat.z && p.x < uGat.w)) discard;
  if (uZicht <= 0.0) discard;
  float r1 = ruis(vec2(p.x * 2.4, 0.5));
  float top = uHoog + (r1 - 0.5) * 0.16 + (ruis(p * 9.0) - 0.5) * 0.03;
  float vocht = ssOm(top - 0.04, top + 0.008, p.y);
  if (vocht <= 0.001) discard;
  float wl = uWater + (ruis(vec2(p.x * 7.0, 3.0)) - 0.5) * 0.012;
  float onder = ssOm(wl - 0.004, wl + 0.004, p.y);
  // Above the waterline: damp, lighter higher up, a pale salt ring at its top.
  float hoger = clamp((p.y - wl) / max(top - wl, 0.02), 0.0, 1.0);
  vec3 kleur = vec3(0.36, 0.34, 0.31);
  float a = 0.34 * (1.0 - hoger * 0.55);
  float zout = smoothstep(top - 0.045, top - 0.012, p.y) * vocht;
  kleur = mix(kleur, vec3(0.62, 0.56, 0.44), zout * 0.8);
  a = max(a, zout * 0.38);
  // Below it: soaked, dirtier towards the floor, a band of mud at the bottom.
  float modder = ssOm(0.02, 0.09 + (r1 - 0.5) * 0.04, p.y);
  vec3 doorweekt = mix(vec3(0.31, 0.26, 0.20), vec3(0.25, 0.19, 0.12), modder);
  kleur = mix(kleur, doorweekt, onder);
  a = mix(a, 0.52 + modder * 0.25, onder);
  // The tide line itself: a sharp dirty line where the water stood still.
  float lijn = smoothstep(wl - 0.025, wl - 0.002, p.y) * onder;
  kleur = mix(kleur, vec3(0.28, 0.20, 0.11), lijn * 0.9);
  a = max(a, lijn * 0.78);
  // Mould: small dark spots in clusters, in the soaked part.
  float tros = smoothstep(0.55, 0.8, ruis(p * 3.0 + 5.0));
  float stip = step(0.93, hash(floor(p * 70.0))) * tros * vocht;
  kleur = mix(kleur, vec3(0.16, 0.16, 0.12), stip * 0.85);
  a = max(a, stip * 0.6);
  gl_FragColor = vec4(kleur, a * vocht * uZicht);
}
`;

/**
 * Water pouring in through the cellar window: a curtain down the inner face of the back wall,
 * streaks running down fast, ragged at the sides, foaming where it hits the water (vUv.y 0).
 */
export const VAL_FRAG = /* glsl */ `
uniform float uTijd, uSterk;
varying vec2 vUv;
${RUIS}
void main() {
  float x = vUv.x, y = vUv.y;
  float s0 = ruis(vec2(x * 11.0, y * 2.2 + uTijd * 3.4));
  float s1 = ruis(vec2(x * 23.0 + 4.0, y * 4.0 + uTijd * 5.1));
  float streep = s0 * 0.6 + s1 * 0.4;
  float breed = 0.12 + (ruis(vec2(y * 3.0 - uTijd * 2.0, 1.7)) - 0.5) * 0.1;
  float rand = smoothstep(0.0, breed, x) * smoothstep(0.0, breed, 1.0 - x);
  vec3 c = mix(vec3(0.38, 0.30, 0.20), vec3(0.86, 0.83, 0.74), smoothstep(0.4, 0.8, streep));
  float voet = ssOm(0.0, 0.18, y);
  c = mix(c, vec3(0.86, 0.83, 0.75), voet * 0.75);
  float a = rand * (0.72 + 0.28 * streep) * uSterk;
  if (a < 0.01) discard;
  gl_FragColor = vec4(c, a);
}
`;
