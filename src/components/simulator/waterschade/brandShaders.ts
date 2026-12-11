import { RUIS } from "./shaders";

/*
  Shaders for "bluswater": the fire, the smoke, the jet from the fire engine, and the damage
  the fire and the water leave. Like the flood, nothing is downloaded: every flame, wisp and
  soot stain comes from noise in code.
*/

/**
 * Particles that face the camera: flames, smoke, steam, the jet. One quad per particle, all in
 * one geometry; each corner carries the particle's seed (`aZaad`). Every particle loops through
 * its life (`uDuur` seconds) on its own phase, so a steady stream needs no state on the CPU.
 * Free particles start in a box round `uBron` and fly with `uSnel` (+ `uRuis` per particle) under
 * `uVersnel`; with `uBaan` = 1 they follow an arc from `uBron` to `uDoel` instead (the jet).
 * `uSterk` 0..1 is how much is coming out: a smaller share of the particles stays alive.
 */
export const DEELTJE_VERT = /* glsl */ `
attribute vec4 aZaad;
uniform float uTijd, uDuur, uSterk, uBoog, uDraai, uBaan;
uniform vec3 uBron, uSpreid, uSnel, uRuis, uVersnel, uDoel;
uniform vec2 uMaat;
varying vec2 vUv;
varying float vLeef, vZaad, vAan;
float h1(float x) { return fract(sin(x * 91.3458) * 47453.5453); }
void main() {
  vUv = position.xy + 0.5;
  float a = fract(uTijd / uDuur + aZaad.x);
  float ts = a * uDuur;
  vec3 r = vec3(aZaad.y, aZaad.z, aZaad.w) * 2.0 - 1.0;
  vec3 r2 = vec3(h1(aZaad.y * 7.0 + aZaad.x), h1(aZaad.z * 5.0 + 1.3), h1(aZaad.w * 3.0 + 2.7)) * 2.0 - 1.0;
  vec3 p;
  if (uBaan > 0.5) {
    p = mix(uBron, uDoel, a) + vec3(0.0, uBoog * 4.0 * a * (1.0 - a), 0.0) + r * uSpreid * (0.1 + a);
  } else {
    p = uBron + r * uSpreid + (uSnel + r2 * uRuis) * ts + 0.5 * uVersnel * ts * ts;
  }
  float drempel = h1(aZaad.x * 3.1 + 0.7);
  vAan = smoothstep(drempel * 0.92, drempel * 0.92 + 0.08, uSterk);
  float maat = mix(uMaat.x, uMaat.y, a) * (0.75 + 0.5 * h1(aZaad.x * 13.0));
  float hoek = h1(aZaad.z * 17.0) * 6.283 + a * uDraai * (h1(aZaad.w * 5.0) - 0.5) * 2.0;
  vec2 c = mat2(cos(hoek), sin(hoek), -sin(hoek), cos(hoek)) * (position.xy * maat);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  mv.xy += c;
  vLeef = a;
  vZaad = h1(aZaad.x * 29.0);
  gl_Position = vAan > 0.001 ? projectionMatrix * mv : vec4(9.0, 9.0, 9.0, 1.0);
}
`;

/** `uSoort`: 0 flame (additive), 1 smoke (soot `uKleurA` → `uKleurB`, white as `uStoom` rises), 2 water. */
export const DEELTJE_FRAG = /* glsl */ `
uniform float uSoort, uZicht, uStoom;
uniform vec3 uKleurA, uKleurB;
varying vec2 vUv;
varying float vLeef, vZaad, vAan;
${RUIS}
void main() {
  vec2 d = vUv - 0.5;
  float r = length(d) * 2.0;
  float vorm = ruis(vUv * 3.0 + vZaad * 17.0 + vLeef * 1.5);
  float blob = ssOm(0.3, 1.0, r + (vorm - 0.5) * 0.55);
  vec4 c;
  if (uSoort < 0.5) {
    // A tongue of flame: white-yellow at its birth, orange, then dark red as it dies.
    float heet = ssOm(0.0, 0.55, vLeef);
    vec3 k = mix(vec3(0.85, 0.16, 0.03), vec3(1.0, 0.52, 0.1), heet);
    k = mix(k, vec3(1.0, 0.9, 0.55), ssOm(0.0, 0.22, vLeef) * ssOm(0.0, 0.7, r));
    c = vec4(k, blob * pow(1.0 - vLeef, 1.4) * smoothstep(0.0, 0.06, vLeef) * 0.9);
  } else if (uSoort < 1.5) {
    // Smoke rolls: lumpy, darker in its folds, thinning out as it climbs and spreads.
    vec3 k = mix(uKleurA, uKleurB, vLeef) * (0.8 + 0.4 * vorm);
    k = mix(k, vec3(0.84, 0.85, 0.86) * (0.9 + 0.15 * vorm), uStoom * (0.55 + 0.45 * vZaad));
    float a = blob * smoothstep(0.0, 0.1, vLeef) * pow(1.0 - vLeef, 1.3) * mix(0.6, 0.38, uStoom);
    c = vec4(k, a);
  } else {
    // Water: small bright drops, the stream breaking up as it flies.
    float a = ssOm(0.15, 1.0, r) * (1.0 - vLeef * 0.5) * 0.8;
    c = vec4(mix(vec3(0.78, 0.86, 0.95), vec3(1.0), ssOm(0.0, 0.5, r)), a);
  }
  c.a *= vAan * uZicht;
  if (c.a < 0.004) discard;
  gl_FragColor = c;
}
`;

/**
 * A window of the burning house. While it burns, fire shows behind the glass, brightest at the
 * top where the hot gas gathers, and flickers. Afterwards (`uRoet`) the glass is black with soot.
 */
export const RAAM_FRAG = /* glsl */ `
uniform float uVuur, uRoet, uTijd;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vUv * uMaat;
  float n = fbm(vec2(p.x * 2.5, p.y * 1.6 - uTijd * 1.8));
  float vlam = smoothstep(0.3, 0.8, n + vUv.y * 0.4);
  vec3 gloed = mix(vec3(0.8, 0.18, 0.02), vec3(1.0, 0.7, 0.25), vlam);
  float flak = 0.8 + 0.2 * sin(uTijd * 13.0 + n * 6.0);
  float aGloed = uVuur * (0.5 + 0.5 * vlam) * flak;
  float roet = uRoet * (0.7 + 0.3 * ruis(p * 8.0)) * (0.75 + 0.25 * vUv.y);
  float a = max(aGloed, roet * 0.92);
  if (a < 0.01) discard;
  vec3 kleur = mix(vec3(0.04, 0.035, 0.03), gloed, aGloed / max(aGloed + roet, 0.001));
  gl_FragColor = vec4(kleur, a);
}
`;

/**
 * The soot plume on the facade above the window the flames came out of: narrow at the lintel,
 * widening and fading as it climbs. `uRaamB` is the window's width.
 */
export const GEVEL_ROET_FRAG = /* glsl */ `
uniform float uRoet, uRaamB;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
void main() {
  vec2 p = vec2((vUv.x - 0.5) * uMaat.x, vUv.y * uMaat.y);
  float n = fbm(p * vec2(1.4, 0.9));
  float breed = uRaamB * 0.5 + p.y * 0.4 + (n - 0.5) * 0.6;
  float pluim = ssOm(breed * 0.45, breed, abs(p.x)) * ssOm(uMaat.y * 0.35, uMaat.y, p.y + (n - 0.5) * 1.6);
  float a = pluim * uRoet * (1.0 - p.y / uMaat.y * 0.45) * (0.85 + 0.3 * ruis(p * 7.0));
  if (a < 0.01) discard;
  gl_FragColor = vec4(0.05, 0.045, 0.04, a);
}
`;

/**
 * A wall of the ground floor after the fire. Smoke fills a room from the ceiling down, so the
 * soot is heaviest at the top and comes lower in the room that burned (`uRoet` 1) than in the
 * rest of the storey. Above where it burned hardest the wall shows the classic V of a fire
 * (`uVu`: where along the wall, `uVsterk`: how strong), charred black with a brown scorched
 * edge. The extinguishing water ran down the walls in clean streaks and soaked them from the
 * floor up to `uNat`. `uGaten`: door and window openings (u from..to, y from..to) left out.
 */
export const ROET_MUUR_FRAG = /* glsl */ `
uniform float uRoet, uVu, uVsterk, uNat, uZicht, uDroog;
uniform vec2 uMaat;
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
  float n = fbm(p * vec2(0.9, 1.3));
  float fijn = ruis(p * 11.0);
  // The smoke layer stood under the ceiling and left its bottom edge on the wall: dense black
  // above a ragged line, a brown-grey fringe just under it, little below. (A smooth gradient from
  // the ceiling read as grey fog over the whole wall, Brent 01-12-2026.) In the rooms that did
  // not burn the layer stayed high, above the cut: only a full-height wall shows it.
  // In the room that burned the layer came down to about 0.7 m: below the cut (1.1 m), so it shows.
  float kracht = smoothstep(0.1, 0.55, uRoet);
  float laag = mix(2.15, 0.7, kracht) + (n - 0.5) * 0.35 + (ruis(vec2(p.x * 3.2, 4.0)) - 0.5) * 0.14;
  float dicht = smoothstep(laag - 0.06, laag + 0.22, p.y);
  float franje = smoothstep(laag - 0.55, laag, p.y) * (1.0 - dicht);
  // The rooms around it got a thinner film: soot, not a black band on every high wall.
  float roet = (dicht * mix(0.28, 0.94, kracht) + franje * 0.22 * uRoet) * (0.9 + 0.15 * n);
  roet = min(1.0, roet * (1.0 + ssOm(0.0, 0.6, min(p.x, uMaat.x - p.x)) * 0.25));
  // The V above the seat of the fire.
  float dx = abs(p.x - uVu);
  float breed = 0.3 + p.y * 0.55 + (n - 0.5) * 0.35;
  float v = ssOm(breed * 0.7, breed, dx) * uVsterk;
  float zengrand = smoothstep(breed * 0.6, breed, dx) * ssOm(breed, breed * 1.4, dx) * uVsterk;
  // Thin wavy runs where the extinguishing water came down the sooted wall and washed a line
  // clean, from where it hit to the floor: only in the room that burned.
  float xs = p.x + (ruis(vec2(p.y * 2.5, p.x * 3.0)) - 0.5) * 0.06;
  float kol = floor(xs * 4.0);
  float dik = abs(fract(xs * 4.0) - 0.5) / 4.0;
  float tot = 0.9 + hash(vec2(kol, 2.0)) * 1.6;
  float streep = step(0.7, hash(vec2(kol, 1.0))) * smoothstep(0.6, 1.0, uRoet) * ssOm(0.006, 0.016, dik)
    * ssOm(tot - 0.4, tot, p.y);
  vec3 kleur = mix(vec3(0.2, 0.15, 0.1), vec3(0.045, 0.04, 0.035), dicht);
  float a = max(roet, v * 0.75) * (0.92 + 0.12 * fijn);
  kleur = mix(kleur, vec3(0.34, 0.2, 0.09), zengrand * (1.0 - v));
  a = max(a, zengrand * 0.35);
  a *= 1.0 - streep * 0.5;
  // Soaked from the floor, with a dirty line where the water stopped rising.
  float top = uNat + (ruis(vec2(p.x * 2.4, 0.5)) - 0.5) * 0.12;
  // Dried (the drying film): the damp band goes, the soot stays.
  float nat = ssOm(top - 0.03, top + 0.01, p.y) * (1.0 - uDroog);
  float lijn = smoothstep(top - 0.03, top - 0.005, p.y) * nat;
  kleur = mix(kleur, vec3(0.2, 0.19, 0.18), nat * (1.0 - a));
  a = max(a, nat * 0.42);
  kleur = mix(kleur, vec3(0.12, 0.11, 0.1), lijn * 0.8);
  a = max(a, lijn * 0.7);
  if (a < 0.01) discard;
  gl_FragColor = vec4(kleur, a * uZicht);
}
`;

/**
 * The floor of the ground floor after the fire, on a plane over the whole storey (world x, z).
 * In the room that burned (`uKamer`: x0, z0, x1, z1): a soot film, a charred patch round the
 * seat of the fire (`uBron`, radius `uStraal`) with a brown scorched ring, ash and embers that
 * die out (`uGloed`). Everywhere: the extinguishing water (`uWater`), standing in sooty grey
 * puddles in the burnt room and running out through the doors, with drops still falling in it.
 * `uWeg` 0..1 takes the puddles away ("no standing water"): they shrink into the lowest spots and
 * are gone; the floor stays wet and sooty.
 */
export const BRAND_VLOER_FRAG = /* glsl */ `
uniform float uStraal, uWater, uGloed, uTijd, uZicht, uWeg, uDroog;
uniform vec2 uBron;
uniform vec4 uKamer;
uniform vec4 uGat;
varying vec2 vXZ;
${RUIS}
void main() {
  vec2 p = vXZ;
  if (p.x > uGat.x && p.x < uGat.z && p.y > uGat.y && p.y < uGat.w) discard;
  float n = fbm(p * 1.3);
  vec2 ik = min(p - uKamer.xy, uKamer.zw - p);
  float inKamer = smoothstep(-0.02, 0.12, min(ik.x, ik.y));
  float d = length((p - uBron) * vec2(1.0, 1.15)) + (n - 0.5) * 0.9;
  float zwart = ssOm(uStraal * 0.5, uStraal, d) * inKamer;
  float ring = smoothstep(uStraal * 0.7, uStraal, d) * ssOm(uStraal, uStraal * 1.6, d) * inKamer;
  // Ash: grey drifts over the char, a few flakes.
  float as = smoothstep(0.58, 0.78, fbm(p * 2.4 + 7.0)) * zwart * 0.7 + step(0.975, hash(floor(p * 55.0))) * zwart * 0.35;
  float gloei = smoothstep(0.7, 0.88, ruis(p * 6.0 + vec2(0.0, uTijd * 0.25))) * ssOm(0.0, uStraal * 0.55, d)
    * inKamer * uGloed * (0.7 + 0.3 * sin(uTijd * 6.0 + n * 20.0));
  // Water: all over the burnt room, less the further from it.
  vec2 buiten = max(max(uKamer.xy - p, p - uKamer.zw), 0.0);
  // ... and within a few metres of where the jet went in: a whole attic is one room, and puddles
  // over all of it read as camouflage.
  float nat = ssOm(1.0, 5.5, length(buiten) + (n - 0.5) * 1.6) * ssOm(2.2, 4.4, length(p - uBron) + (n - 0.5) * 1.2) * uWater;
  float f = fbm(p * 0.9 + 3.0) + nat * 0.3 - (1.0 - uWater) * 0.35;
  float weg = smoothstep(0.0, 1.0, uWeg);
  float plas = smoothstep(0.36 + weg * 0.25, 0.5 + weg * 0.25, f) * nat * (1.0 - weg);
  // The edge of a puddle catches the light (meniscus); the surface mirrors the windows in streaks.
  float rand = smoothstep(0.37 + weg * 0.25, 0.4 + weg * 0.25, f) * ssOm(0.4 + weg * 0.25, 0.44 + weg * 0.25, f) * nat * (1.0 - weg);
  float glans = smoothstep(0.5, 0.85, fbm(vec2(p.x * 0.7 - p.y * 0.35, p.y * 0.25) * 2.0 + vec2(uTijd * 0.04, 0.0)));
  // Drops from the ceiling: a ring now and then in each cell, only in the water.
  vec2 cel = floor(p * 0.9);
  vec2 mid = (cel + vec2(hash(cel), hash(cel + 4.1))) / 0.9;
  float fase = fract(uTijd * 0.45 + hash(cel + 9.3));
  float rd = abs(length(p - mid) - fase * 0.28);
  float druppel = ssOm(0.002, 0.008, rd) * (1.0 - fase) * (1.0 - fase) * plas * inKamer * step(0.45, hash(cel + 2.2));
  vec3 kleur = vec3(0.08);
  float a = 0.1 * inKamer;
  kleur = mix(kleur, vec3(0.3, 0.18, 0.08), ring);
  a = max(a, ring * 0.58);
  kleur = mix(kleur, vec3(0.035, 0.03, 0.028), zwart);
  a = max(a, zwart * 0.82);
  kleur = mix(kleur, vec3(0.3, 0.29, 0.28), as);
  // Dried (the drying film): the damp darkening goes, char and soot stay.
  float vocht = nat * (1.0 - uDroog);
  kleur = mix(kleur, vec3(0.1, 0.1, 0.11), vocht * 0.35 * (1.0 - a));
  a = max(a, vocht * 0.34);
  kleur = mix(kleur, vec3(0.07, 0.075, 0.085), plas);
  a = max(a, plas * 0.7);
  // Where puddles were taken away: the floor stays dark and damp, with a sooty tide mark at their edge.
  float oud = smoothstep(0.36, 0.5, f) * nat * weg * (1.0 - uDroog);
  float merk = smoothstep(0.35, 0.38, f) * ssOm(0.38, 0.42, f) * nat * weg * (1.0 - uDroog);
  kleur = mix(kleur, vec3(0.11, 0.1, 0.095), oud * 0.8);
  a = max(a, oud * 0.42);
  kleur = mix(kleur, vec3(0.2, 0.17, 0.13), merk);
  a = max(a, merk * 0.6);
  kleur += vec3(0.55, 0.6, 0.66) * glans * plas * 0.55 + vec3(0.45) * druppel + vec3(0.5) * rand;
  a = max(a, max(max(glans * plas * 0.8, druppel * 0.5), rand * 0.55));
  kleur = mix(kleur, vec3(1.0, 0.4, 0.07), gloei);
  a = max(a, gloei);
  if (a < 0.01) discard;
  gl_FragColor = vec4(kleur, a * uZicht);
}
`;

/** A soft dark patch under the fire engine: it never casts a real shadow (it moves). */
export const SCHADUW_FRAG = /* glsl */ `
uniform float uZicht;
varying vec2 vUv;
float ssOm(float lo, float hi, float x) { return 1.0 - smoothstep(lo, hi, x); }
void main() {
  vec2 d = abs(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, ssOm(0.75, 1.0, d.x) * ssOm(0.55, 1.0, d.y) * 0.42 * uZicht);
}
`;
