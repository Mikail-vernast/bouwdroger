import { MUUR_NAT_FRAG, RUIS } from "./shaders";

/*
  Shaders for "what is wet" (NatSchade.tsx): the damage the visitor ticks, drawn the same way for
  every cause. Floor, walls, ceiling and under the floor each get their own look, so the four
  answers can be told apart in the picture.
*/

/** Damp walls: the flood's wall, a little stronger, so a damp band reads in the whole-house view too. */
export const MUUR_VOCHT_FRAG = MUUR_NAT_FRAG.replace(
  "gl_FragColor = vec4(kleur, a * vocht * uZicht);",
  "gl_FragColor = vec4(kleur * 0.9, min(1.0, a * 1.6) * vocht * uZicht);",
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
 * A damp floor: irregular dark blotches that grow in with uZicht, each with a paler dried rim
 * (the tide mark water leaves on a floor), never a full flat colour.
 */
export const VOCHT_VLOER_FRAG = /* glsl */ `
uniform float uZicht, uZaad;
uniform vec2 uMaat;
varying vec2 vUv;
varying vec3 vWereld;
${RUIS}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 p = vWereld.xz;
  float n = ruis(p * 0.55 + uZaad) * 0.6 + ruis(p * 1.7 + uZaad * 2.0) * 0.3 + ruis(p * 6.0) * 0.1;
  // Keep the room edge a little ragged and away from the walls' foot.
  vec2 rand = min(vUv, 1.0 - vUv) * uMaat;
  float binnen = smoothstep(0.02, 0.35, min(rand.x, rand.y));
  float drempel = 0.7 - 0.24 * uZicht;
  float vlek = smoothstep(drempel, drempel + 0.05, n) * binnen;
  float rim = (smoothstep(drempel - 0.03, drempel, n) - smoothstep(drempel + 0.01, drempel + 0.04, n)) * binnen;
  vec3 kleur = mix(vec3(0.30, 0.27, 0.23), vec3(0.62, 0.57, 0.48), rim);
  float a = max(vlek * 0.3, rim * 0.42) * uZicht;
  if (a < 0.01) discard;
  gl_FragColor = vec4(kleur, a);
}
`;

/**
 * A ceiling leak seen on the top of a far wall: a brown stain hanging from the ceiling line
 * around uMidden (m along the wall), ringed by tide marks, with a few runs down the plaster.
 */
export const PLAFOND_VLEK_FRAG = /* glsl */ `
uniform float uZicht, uMidden;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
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
