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
 * Opened house (`uSnede` 1): the real roof has lifted away and this plane alone stays, as a
 * cutaway: only the patch `uVak` round the hole (x0, x1, s0, s1, with a ragged edge), drawn as
 * whole tiles with the cut showing at its edge, and the tear in the underlay open, so you look
 * down through the hole. `uSoort` 1 (zinc, a flat roof) shows a plywood deck instead of battens.
 */
export const DAK_FRAG = /* glsl */ `
uniform float uTijd, uNat, uInloop, uZicht, uSoort, uX0, uSnede;
uniform vec2 uMaat, uCel, uMidden;
uniform vec4 uVak;
uniform vec4 uWeg[24];
varying vec2 vUv;
${RUIS}
float weg(vec2 c) {
  for (int k = 0; k < 24; k++) {
    vec4 e = uWeg[k];
    if (e.z > 0.0 && e.z <= uTijd && abs(e.x - c.x) < 0.5 && abs(e.y - c.y) < 0.5) return 1.0;
  }
  return 0.0;
}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 p = vec2(uX0 + vUv.x * uMaat.x, vUv.y * uMaat.y);
  vec2 q = p / uCel;
  vec2 c = floor(q), f = fract(q);
  // Inside the patch that stays standing (positive), with a broken, ragged edge.
  float rk = (fbm(p * 2.6) - 0.5) * 0.3 + (ruis(p * 11.0) - 0.5) * 0.06;
  float dVak = min(min(p.x - uVak.x, uVak.y - p.x), min(p.y - uVak.z, uVak.w - p.y)) + rk - 0.12;
  bool inVak = dVak > 0.0;
  if (!inVak && uSnede > 0.995) discard;
  bool bij = length((p - uMidden) * vec2(1.0, 0.8)) < 2.0;
  float gat = bij ? weg(c) : 0.0;
  float streep = smoothstep(0.78, 0.97, ruis(vec2(p.x * 22.0, p.y * 1.1 + uTijd * 3.2)));
  if (gat > 0.5) {
    // The underlay: black-grey foil, wrinkled where it sags between the rafters.
    float plooi = fbm(p * vec2(2.5, 8.0));
    vec3 k = vec3(0.07, 0.078, 0.088) * (0.7 + 0.6 * plooi);
    // A tear in it near the middle of the hole: the roof space below, wet yellow insulation.
    float rafel = (fbm(p * 7.0) - 0.5) * 0.16;
    float scheur = ssOm(0.2, 0.25, length((p - uMidden - vec2(0.04, 0.05)) * vec2(0.9, 1.3)) + rafel);
    // Cut open: through the tear you look down at the ceiling and the water falling onto it.
    if (uSnede > 0.5 && scheur > 0.5) discard;
    vec3 wol = mix(vec3(0.035, 0.03, 0.025), vec3(0.62, 0.5, 0.24), smoothstep(0.35, 0.7, fbm(p * 12.0)));
    k = mix(k, uSnede > 0.5 ? vec3(0.05, 0.05, 0.055) : wol, scheur);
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
  // Over the real roof: darker and glossy, with water running down it in streaks.
  float onder = bij ? weg(c - vec2(0.0, 1.0)) : 0.0;
  float rand = onder * ssOm(0.0, 0.09, f.y);
  float aOver = uNat * (0.26 + streep * 0.2);
  vec3 over = mix(vec3(0.02, 0.03, 0.04), vec3(0.78, 0.83, 0.88), streep * 0.6);
  // The broken lower edge of a tile above the hole: its cut face catches the light.
  over = mix(over, vec3(0.42, 0.44, 0.46), rand);
  aOver = max(aOver, rand * 0.9);
  // The patch on its own: whole wet tiles, each a little different, dark joints, and at the
  // ragged edge the cut through the roof (tile, batten, underlay) in section.
  float var = hash(c);
  vec3 pan = vec3(0.15, 0.16, 0.18) * (0.85 + 0.3 * var);
  pan *= 1.0 - max(ssOm(0.0, 0.035, f.x), ssOm(0.0, 0.05, f.y)) * 0.6;
  pan *= 1.0 - smoothstep(0.9, 1.0, f.y) * 0.3;
  pan = mix(pan, vec3(0.62, 0.66, 0.7), streep * 0.35 * uNat);
  pan = mix(pan, vec3(0.42, 0.44, 0.46), rand);
  float snede = ssOm(0.0, 0.06, dVak);
  pan = mix(pan, mix(vec3(0.36, 0.25, 0.14), vec3(0.08, 0.08, 0.09), step(0.5, ruis(p * 30.0))), snede);
  vec3 kleur = inVak ? mix(over, pan, uSnede) : over;
  float a = inVak ? mix(aOver, 1.0, uSnede) : aOver * (1.0 - uSnede);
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
  float half_ = (0.022 + 0.055 * t) * (0.55 + 0.5 * min(uSterk, 1.4));
  float dx = abs(p.x - uMaat.x * 0.5 - wieg);
  float band = ssOm(half_ * 0.45, half_, dx);
  float draad = smoothstep(0.42, 0.95, ruis(vec2(p.x * 70.0, p.y * 1.1 + uTijd * 8.0)));
  float draad2 = smoothstep(0.55, 0.97, ruis(vec2(p.x * 41.0 + 3.0, p.y * 1.7 + uTijd * 10.0)));
  float kern = ssOm(0.0, half_ * 0.55, dx);
  // Out of the ceiling, and breaking up near the floor and at the falling front.
  float uit = smoothstep(0.0, 0.1, val) * ssOm(front - 0.25, front, val) * (0.75 + 0.25 * ssOm(0.85, 1.0, t));
  float glim = clamp(draad + draad2 * 0.7, 0.0, 1.0);
  float a = band * (0.42 + 0.45 * glim + 0.25 * kern) * uit * min(uSterk, 1.0) * uZicht;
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
 * it from `uBron` (metres from the room's back left corner).
 */
export const DAK_VLOER_FRAG = /* glsl */ `
uniform float uGroei, uTijd, uStraal, uZicht;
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
  float rp = r * 0.62;
  float plas = ssOm(rp - 0.06, rp + 0.02, afst + rand * 0.6);
  float rand_lijn = smoothstep(rp - 0.05, rp - 0.012, afst + rand * 0.6) * ssOm(rp - 0.012, rp + 0.01, afst + rand * 0.6);
  float weerkaats = smoothstep(0.5, 0.88, fbm(vec2(p.x * 0.7 - p.y * 0.35, p.y * 0.25) * 2.0 + vec2(uTijd * 0.04, 0.0)));
  float ringRuw = sin(afst * 34.0 - uTijd * 8.0 + rand * 6.0) * 0.5 + 0.5;
  float ringLijn = smoothstep(0.92, 0.995, ringRuw) * exp(-afst * 3.0) * uStraal;
  float licht = clamp((weerkaats * 0.5 + ringLijn) * plas + rand_lijn * 0.9, 0.0, 1.0);
  vec3 kleur = mix(hout, vec3(0.1, 0.12, 0.14), plas * 0.6);
  kleur = mix(kleur, vec3(0.93, 0.97, 1.0), licht);
  a = max(a, plas * 0.42) + licht * 0.45;
  gl_FragColor = vec4(kleur, min(a, 0.9) * uZicht);
}
`;

/** A solid that knows where its surface is in the world and which way it faces. */
export const WERELD_NORMAAL_VERT = /* glsl */ `
varying vec3 vPos, vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/**
 * The piece of ceiling left standing in the cutaway: plasterboard (white, 12,5 mm) with glass
 * wool on top. The rain lands on it at `uIn` and the insulation soaks dark from there towards
 * where it gives way (`uDoor`); `uNat` 0..1 is how far. When it breaks, a ragged hole opens at
 * `uDoor` (`uGat`, its radius) with a dark, torn edge. `uBasis` is the height of its underside.
 */
export const PLAFOND_FRAG = /* glsl */ `
uniform float uNat, uGat, uTijd, uZicht, uBasis, uRegen;
uniform vec2 uIn, uDoor;
varying vec3 vPos, vN;
${RUIS}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 xz = vPos.xz;
  float rafel = (fbm(xz * 6.0) - 0.5) * 0.12;
  float dGat = length((xz - uDoor) * vec2(1.0, 1.15)) + rafel;
  if (uGat > 0.0 && dGat < uGat) discard;
  vec2 ab = uDoor - uIn;
  float tt = clamp(dot(xz - uIn, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  float spoor = min(length(xz - uIn), length(xz - (uIn + ab * tt)) + 0.08);
  float nat = ssOm(0.0, 0.18 + uNat * 0.8, spoor + rafel * 1.8) * smoothstep(0.0, 0.1, uNat);
  float h = vPos.y - uBasis;
  vec3 wol = mix(vec3(0.74, 0.6, 0.29), vec3(0.9, 0.78, 0.45), fbm(xz * 9.0)) * (0.85 + 0.2 * ruis(xz * 45.0));
  vec3 natWol = vec3(0.3, 0.22, 0.09) * (0.8 + 0.35 * fbm(xz * 12.0));
  vec3 k;
  if (vN.y > 0.5) {
    k = mix(wol, natWol, nat);
    // Where the rain lands: a glistening wet spot with rings.
    float d = length(xz - uIn);
    float ring = smoothstep(0.9, 1.0, sin(d * 40.0 - uTijd * 9.0) * 0.5 + 0.5) * exp(-d * 6.0) * uRegen;
    float glans = smoothstep(0.6, 0.9, fbm(xz * 5.0 + vec2(uTijd * 0.1, 0.0))) * nat * 0.35;
    k = mix(k, vec3(0.85, 0.9, 0.95), ring * 0.8 + glans);
  } else if (vN.y < -0.5) {
    k = mix(vec3(0.92, 0.9, 0.86), vec3(0.62, 0.53, 0.38), nat);
  } else {
    // The cut faces: a white line of plaster under a band of insulation.
    k = h < 0.0125 ? vec3(0.95, 0.93, 0.89) : mix(wol, natWol, nat) * 0.82;
    k *= 0.78 + 0.22 * abs(vN.x);
  }
  // The torn edge of the hole, and the dark sag round where it is about to give way.
  float zak = ssOm(0.0, 0.45, length(xz - uDoor)) * smoothstep(0.3, 0.8, uNat) * (1.0 - step(0.001, uGat));
  k *= 1.0 - zak * 0.35;
  // A ragged, soaked rim: torn plaster and dripping wool.
  float rand = ssOm(uGat, uGat + 0.13 + (ruis(xz * 25.0) - 0.5) * 0.06, dGat) * step(0.001, uGat);
  k = mix(k, vec3(0.16, 0.12, 0.07), rand);
  gl_FragColor = vec4(k, uZicht);
}
`;
