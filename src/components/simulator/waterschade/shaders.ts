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

const RUIS = /* glsl */ `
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
 */
export const PLAS_FRAG = /* glsl */ `
uniform float uGroei, uTijd, uStraal, uZicht;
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
  float r = uGroei * min(1.7, max(uMaat.x, uMaat.y) * 0.6);
  float nat = 1.0 - smoothstep(r - 0.12, r + 0.04, afst + rand);
  if (nat <= 0.001 || uZicht <= 0.0) discard;
  // A darker rim where the water stops (the edge of a real puddle catches dirt and light).
  float rim = smoothstep(r - 0.22, r - 0.02, afst + rand) * nat;
  // Rings travelling out from the landing spot while the jet runs.
  float ring = sin(afst * 26.0 - uTijd * 7.5) * 0.5 + 0.5;
  ring *= exp(-afst * 1.6) * uStraal;
  // A soft sheen that drifts, so standing water does not look painted on.
  float glans = smoothstep(0.55, 0.95, fbm(p * 0.9 + vec2(uTijd * 0.05, 0.0)));
  // Clear water reads by its reflection: a pale sky tint with bright streaks, a dark wet rim.
  vec3 kleur = mix(vec3(0.62, 0.76, 0.88), vec3(0.18, 0.25, 0.32), rim * 0.85);
  kleur += vec3(1.0) * (ring * 0.55 + glans * 0.45);
  float alpha = nat * (0.42 + rim * 0.38 + ring * 0.25 + glans * 0.2) * uZicht;
  gl_FragColor = vec4(kleur, alpha);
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
  float alpha = band * (0.3 + glim * 0.65) * uSterk * uZicht;
  if (alpha < 0.01) discard;
  vec3 kleur = mix(vec3(0.50, 0.63, 0.74), vec3(0.97, 0.99, 1.0), glim);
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
  kleur *= 0.55 + 0.45 * smoothstep(1.0, 0.25, vUv.y);
  kleur *= 1.0 - uNat * 0.35;
  gl_FragColor = vec4(kleur, 1.0);
}
`;
