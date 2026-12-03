import { RUIS } from "./shaders";

/*
  Shaders for "dak of regen": the roof getting wet and breaking open, the water pouring through
  the ceiling, and the stain it leaves on the walls. Like the other causes, everything comes from
  noise in code.
*/

/**
 * A plane laid over the front roof slope (x across, s up the slope from the eave, in metres).
 * Closed house: the roof turns dark with rain and water runs down it; where tiles have blown off
 * (`uWeg`: column, row, and the second it went), the hole: the black underlay with its wrinkles,
 * the counter battens along the rafters and the tile battens across, a tear in the underlay
 * (wet insulation behind it), and rain water running into it. The tile above a missing one
 * throws a shadow into the hole; the tile below shows its broken edge.
 * `uWeg[k].w` 1: that tile has been put back (the repair): the hole is gone there. `uHerstel`
 * 0..1 closes the tear in the underlay first, as the roofer does before laying new tiles.
 * When the house splits open, `uKnip` (x, side) keeps only one side of the split: side 1 the part
 * at x < knip (it stays standing), -1 the part beyond it (it lifts away with the roof), 0 all of it.
 * `uSoort` 1 (zinc, a flat roof) shows a plywood deck instead of battens. `uRegen` (0..1) is how
 * hard it rains now: the water running down the roof stops with it.
 */
export const DAK_FRAG = /* glsl */ `
uniform float uTijd, uNat, uInloop, uZicht, uSoort, uX0, uHerstel, uRegen;
uniform vec2 uMaat, uCel, uMidden, uKnip;
uniform vec4 uWeg[24];
varying vec2 vUv;
${RUIS}
float weg(vec2 c) {
  for (int k = 0; k < 24; k++) {
    vec4 e = uWeg[k];
    if (e.z > 0.0 && e.z <= uTijd && e.w < 0.5 && abs(e.x - c.x) < 0.5 && abs(e.y - c.y) < 0.5) return 1.0;
  }
  return 0.0;
}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 p = vec2(uX0 + vUv.x * uMaat.x, vUv.y * uMaat.y);
  vec2 q = p / uCel;
  vec2 c = floor(q), f = fract(q);
  if (uKnip.y * (p.x - uKnip.x) > 0.0) discard;
  bool bij = length((p - uMidden) * vec2(1.0, 0.8)) < 2.0;
  float gat = bij ? weg(c) : 0.0;
  float streep = smoothstep(0.78, 0.97, ruis(vec2(p.x * 22.0, p.y * 1.1 + uTijd * 3.2)));
  if (gat > 0.5) {
    // The underlay: black-grey foil, wrinkled where it sags between the rafters.
    float plooi = fbm(p * vec2(2.5, 8.0));
    vec3 k = vec3(0.07, 0.078, 0.088) * (0.7 + 0.6 * plooi);
    // A tear in it near the middle of the hole: the roof space below, wet yellow insulation.
    float rafel = (fbm(p * 7.0) - 0.5) * 0.16;
    float scheur = ssOm(0.2, 0.25, length((p - uMidden - vec2(0.04, 0.05)) * vec2(0.9, 1.3)) + rafel) * (1.0 - uHerstel);
    vec3 wol = mix(vec3(0.035, 0.03, 0.025), vec3(0.62, 0.5, 0.24), smoothstep(0.35, 0.7, fbm(p * 12.0)));
    k = mix(k, wol, scheur);
    if (uSoort > 0.5) k = mix(vec3(0.34, 0.26, 0.17) * (0.75 + 0.4 * fbm(p * vec2(1.5, 12.0))), wol, scheur);
    // Counter battens along the rafters (every 40 cm), on top of the underlay.
    float tx = abs(fract(p.x / 0.4) - 0.5) * 0.4;
    float teng = ssOm(0.016, 0.022, tx) * step(uSoort, 0.5);
    k = mix(k, vec3(0.3, 0.21, 0.13) * (0.8 + 0.4 * ruis(p * vec2(30.0, 2.0))), teng);
    // Tile battens across, one under the top of each row of tiles, with a shadow below them.
    float sy = (f.y - 0.82) * uCel.y;
    float lat = ssOm(0.016, 0.021, abs(sy)) * step(uSoort, 0.5);
    float latSchaduw = smoothstep(-0.05, -0.02, sy) * ssOm(-0.02, -0.016, sy) * step(uSoort, 0.5);
    k *= 1.0 - latSchaduw * 0.55;
    vec3 hout = vec3(0.42, 0.3, 0.18) * (0.8 + 0.35 * ruis(p * vec2(2.0, 40.0)));
    hout *= 0.85 + 0.3 * smoothstep(-0.02, 0.015, sy);
    k = mix(k, hout, lat);
    // The tile above overlaps the hole and shades its top; the side tiles shade its edges.
    float boven = 1.0 - weg(c + vec2(0.0, 1.0));
    k *= 1.0 - boven * smoothstep(0.7, 0.97, f.y) * 0.65;
    float links = 1.0 - weg(c - vec2(1.0, 0.0)), rechts = 1.0 - weg(c + vec2(1.0, 0.0));
    k *= 1.0 - links * ssOm(0.0, 0.09, f.x) * 0.45 - rechts * smoothstep(0.91, 1.0, f.x) * 0.3;
    // Rain water running down into the hole, glinting on the foil and the wood.
    float stroom = smoothstep(0.7, 0.95, ruis(vec2(p.x * 36.0, p.y * 2.2 + uTijd * 4.5)));
    stroom += smoothstep(0.82, 0.98, ruis(vec2(p.x * 20.0 + 4.0, p.y * 3.4 + uTijd * 6.0))) * 0.6;
    k = mix(k, vec3(0.75, 0.8, 0.86), clamp(stroom, 0.0, 1.0) * uInloop * 0.55);
    gl_FragColor = vec4(k, uZicht);
    return;
  }
  // Over the real roof: darker and glossy, with water running down it in streaks. The streaks
  // only run while it rains (uRegen); once the rain stops the roof stays dark, but nothing runs.
  streep *= uRegen;
  float onder = bij ? weg(c - vec2(0.0, 1.0)) : 0.0;
  float rand = onder * ssOm(0.0, 0.09, f.y);
  float aOver = uNat * (0.26 + streep * 0.2);
  vec3 over = mix(vec3(0.02, 0.03, 0.04), vec3(0.78, 0.83, 0.88), streep * 0.6);
  // The broken lower edge of a tile above the hole: its cut face catches the light.
  over = mix(over, vec3(0.42, 0.44, 0.46), rand);
  aOver = max(aOver, rand * 0.9);
  vec3 kleur = over;
  float a = aOver;
  if (a < 0.004) discard;
  gl_FragColor = vec4(kleur, a * uZicht);
}
`;

/**
 * Water pouring out of the broken ceiling: a vertical ribbon that faces the camera, thin where
 * it leaves the ceiling and wider as it falls, made of strands sliding down. `uReik` is how far
 * its front has fallen (0..1), `uSterk` how much water comes through (above 1: the first gush).
 */
export const VAL_FRAG = /* glsl */ `
uniform float uTijd, uSterk, uReik, uZicht;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vUv * uMaat;
  float val = uMaat.y - p.y;
  float front = uReik * uMaat.y + (ruis(vec2(p.x * 30.0, uTijd * 3.0)) - 0.5) * 0.15;
  if (val > front || uZicht <= 0.0 || uSterk <= 0.0) discard;
  float t = val / uMaat.y;
  float wieg = (ruis(vec2(p.y * 2.2 - uTijd * 1.8, 1.3)) - 0.5) * 0.035 * t;
  float half_ = (0.03 + 0.06 * t) * (0.55 + 0.5 * min(uSterk, 1.4));
  float dx = abs(p.x - uMaat.x * 0.5 - wieg);
  float band = ssOm(half_ * 0.45, half_, dx);
  float draad = smoothstep(0.42, 0.95, ruis(vec2(p.x * 70.0, p.y * 1.1 + uTijd * 8.0)));
  float draad2 = smoothstep(0.55, 0.97, ruis(vec2(p.x * 41.0 + 3.0, p.y * 1.7 + uTijd * 10.0)));
  float kern = ssOm(0.0, half_ * 0.55, dx);
  // Out of the ceiling, and breaking up near the floor and at the falling front.
  float uit = smoothstep(0.0, 0.1, val) * ssOm(front - 0.25, front, val) * (0.75 + 0.25 * ssOm(0.85, 1.0, t));
  float glim = clamp(draad + draad2 * 0.7, 0.0, 1.0);
  float a = band * (0.5 + 0.45 * glim + 0.3 * kern) * uit * min(uSterk, 1.0) * uZicht;
  if (a < 0.01) discard;
  vec3 kleur = mix(vec3(0.45, 0.58, 0.72), vec3(0.95, 0.98, 1.0), glim * 0.75 + kern * 0.15);
  gl_FragColor = vec4(kleur, a);
}
`;

/**
 * A wall under a leaking ceiling: the water soaks in from the top and spreads down, furthest
 * right by the leak (`uBron`: along the wall, distance from it, strength; twice), its lower
 * edge hanging in tongues with a brown tide line, and thin trickles running down while it drips.
 * Door and window openings (`uGaten`: from..to along, bottom..top) are left out.
 */
export const DAK_MUUR_FRAG = /* glsl */ `
uniform float uNat, uTijd, uDrup, uZicht;
uniform vec2 uMaat;
uniform vec4 uBron[2];
uniform vec4 uGaten[4];
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vUv * uMaat;
  for (int i = 0; i < 4; i++) {
    vec4 g = uGaten[i];
    if (p.x > g.x && p.x < g.y && p.y > g.z && p.y < g.w) discard;
  }
  if (uZicht <= 0.0) discard;
  float diep = 0.0;
  for (int i = 0; i < 2; i++) {
    vec4 b = uBron[i];
    diep = max(diep, b.z * exp(-pow((p.x - b.x) / 1.25, 2.0)) * exp(-b.y / 1.5));
  }
  if (diep < 0.03) discard;
  float vanBoven = uMaat.y - p.y;
  float tong = pow(ruis(vec2(p.x * 4.5, 0.7)), 2.0) * 0.5 + (fbm(p * vec2(2.4, 3.6)) - 0.5) * 0.22;
  float zak = uNat * diep * uMaat.y * 0.8 * (0.5 + tong);
  float nat = ssOm(zak - 0.05, zak + 0.008, vanBoven);
  float rand = smoothstep(zak - 0.075, zak - 0.012, vanBoven) * nat;
  vec3 kleur = mix(vec3(0.35, 0.32, 0.27), vec3(0.47, 0.34, 0.18), rand);
  float a = nat * (0.32 + 0.14 * ssOm(0.0, max(zak, 0.05), vanBoven)) + rand * 0.3;
  // Trickles from the top, a little beyond the stain, while the ceiling drips.
  float draad = smoothstep(0.85, 0.98, ruis(vec2(p.x * 26.0, vanBoven * 1.3 - uTijd * 1.6)));
  draad *= ssOm(zak * 0.7, zak + 0.3, vanBoven) * uDrup * smoothstep(0.15, 0.5, diep);
  kleur = mix(kleur, vec3(0.88, 0.92, 0.96), draad * 0.75);
  a = max(a, draad * 0.5);
  if (a < 0.004) discard;
  gl_FragColor = vec4(kleur, a * uZicht);
}
`;

/**
 * The floor under the leak. Wood soaks up water and darkens, further along the boards than
 * across them; in the middle the water stands: a thin film with the window's light drifting
 * over it, a bright edge, and rings where the stream lands (`uStraal`). `uGroei` 0..1 spreads
 * it from `uBron` (metres from the room's back left corner). `uWeg` 0..1 takes the standing water
 * away (it shrinks back to its middle and is gone): the soaked wood and its tide mark stay.
 */
export const DAK_VLOER_FRAG = /* glsl */ `
uniform float uGroei, uTijd, uStraal, uZicht, uWeg;
uniform vec2 uMaat, uBron;
varying vec2 vUv;
${RUIS}
void main() {
  if (uZicht <= 0.0 || uGroei <= 0.0) discard;
  vec2 p = vec2(vUv.x * uMaat.x, (1.0 - vUv.y) * uMaat.y);
  vec2 d = p - uBron;
  float afst = length(d * vec2(0.85, 1.1));
  float rand = (fbm(p * 1.5) - 0.5) * 0.6 + (fbm(p * vec2(1.2, 7.0)) - 0.5) * 0.35;
  float r = uGroei * min(2.1, max(uMaat.x, uMaat.y) * 0.65);
  float nat = ssOm(r - 0.15, r + 0.03, afst + rand);
  if (nat <= 0.001) discard;
  // Soaked wood: darker, warmer, a darker ring where the water stopped spreading.
  float ring = smoothstep(r - 0.3, r - 0.04, afst + rand) * nat;
  vec3 hout = vec3(0.22, 0.14, 0.07);
  float a = nat * 0.32 + ring * 0.14;
  // Standing water in the middle.
  float rp = r * 0.62 * (1.0 - smoothstep(0.0, 1.0, uWeg));
  float plas = ssOm(rp - 0.06, rp + 0.02, afst + rand * 0.6);
  float rand_lijn = smoothstep(rp - 0.05, rp - 0.012, afst + rand * 0.6) * ssOm(rp - 0.012, rp + 0.01, afst + rand * 0.6);
  float weerkaats = smoothstep(0.5, 0.88, fbm(vec2(p.x * 0.7 - p.y * 0.35, p.y * 0.25) * 2.0 + vec2(uTijd * 0.04, 0.0)));
  float ringRuw = sin(afst * 34.0 - uTijd * 8.0 + rand * 6.0) * 0.5 + 0.5;
  float ringLijn = smoothstep(0.92, 0.995, ringRuw) * exp(-afst * 3.0) * uStraal;
  plas *= step(0.02, rp);
  rand_lijn *= step(0.02, rp);
  // The edge catches a little light, no more: at 0.9 it read as a white line drawn round the puddle.
  float licht = clamp((weerkaats * 0.5 + ringLijn) * plas + rand_lijn * 0.3, 0.0, 1.0);
  vec3 kleur = mix(hout, vec3(0.1, 0.12, 0.14), plas * 0.6);
  kleur = mix(kleur, vec3(0.93, 0.97, 1.0), licht);
  a = max(a, plas * 0.42) + licht * 0.45;
  gl_FragColor = vec4(kleur, min(a, 0.9) * uZicht);
}
`;

/**
 * The duvet where the water from the roof lands on it (a plane over the bed, x across, y from the
 * pillows to the foot, in metres). Wet fabric goes darker and greyer, in a patch that spreads from
 * where the stream lands (`uBron`) and runs further towards the edge the water leaves by (`uRand`,
 * a direction), with a brownish tide mark where it stops and the folds of the fabric in it. On top
 * of it, while the stream runs, a film of water with glints and rings round the landing spot.
 * `uWeg` takes that standing film away; the wet fabric stays.
 */
export const BED_NAT_FRAG = /* glsl */ `
uniform float uGroei, uTijd, uStraal, uZicht, uWeg;
uniform vec2 uMaat, uBron, uRand;
varying vec2 vUv;
${RUIS}
void main() {
  if (uZicht <= 0.0 || uGroei <= 0.0) discard;
  vec2 p = vUv * uMaat;
  vec2 d = p - uBron;
  // Towards the edge the water runs off by it reaches further: shorten the distance that way.
  float langs = dot(d, uRand);
  vec2 dk = d - uRand * max(langs, 0.0) * 0.6;
  float rand = (fbm(p * 3.2) - 0.5) * 0.28 + (ruis(p * 11.0) - 0.5) * 0.06;
  float afst = length(dk) + rand;
  float r = uGroei * 0.72;
  float nat = ssOm(r - 0.2, r + 0.02, afst);
  if (nat <= 0.001) discard;
  // The folds of the duvet: soft ridges that soak less on their crests than in the hollows.
  float plooi = fbm(vec2(p.x * 2.0 + p.y * 0.6, p.y * 5.0));
  float zuig = smoothstep(0.0, 0.85, 1.0 - afst / max(r, 0.01));
  // Wet cotton: the same colour, only darker (a warm grey over it), most where it soaked longest.
  vec3 kleur = mix(vec3(0.36, 0.34, 0.31), vec3(0.24, 0.23, 0.22), zuig);
  float a = nat * (0.16 + 0.24 * zuig) * (0.7 + 0.6 * plooi);
  // The tide mark: a thin brownish line where the water stopped spreading.
  float lijn = smoothstep(r - 0.05, r - 0.012, afst) * ssOm(r - 0.012, r + 0.012, afst);
  kleur = mix(kleur, vec3(0.45, 0.37, 0.27), lijn * 0.8);
  a = max(a, lijn * 0.3);
  // Standing water near the landing spot while the stream runs: glints and rings.
  float film = ssOm(0.12, 0.42, length(d)) * (1.0 - uWeg) * smoothstep(0.0, 0.3, uGroei);
  float glim = smoothstep(0.72, 0.95, ruis(p * 14.0 + vec2(uTijd * 0.6, -uTijd * 0.4)));
  float ring = smoothstep(0.9, 0.99, sin(length(d) * 38.0 - uTijd * 9.0) * 0.5 + 0.5) * exp(-length(d) * 5.0) * uStraal;
  float licht = clamp((glim * 0.7 + ring) * film, 0.0, 1.0);
  kleur = mix(kleur, vec3(0.92, 0.96, 1.0), licht);
  a = max(a, licht * 0.7) + film * 0.06;
  gl_FragColor = vec4(kleur, min(a, 0.85) * uZicht);
}
`;
