import { RUIS } from "./shaders";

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
 * Water from above and the windows in its way (uRaam: u0, u1, y0, y1 in wall metres; u1 < u0 =
 * none). Water can't soak through glass or a frame: over a window it stops at the lintel, gathers
 * on it, and runs off at its two ends, down along the frame. Needs `uniform vec4 uRaam[4]`.
 */
const RAAM_GLSL = /* glsl */ `
bool inRaam(vec2 q) {
  for (int i = 0; i < 4; i++) { vec4 r = uRaam[i]; if (q.x > r.x && q.x < r.y && q.y > r.z && q.y < r.w) return true; }
  return false;
}
/** 1 where water from above can still reach (u, y): not under a lintel, over the window's width. */
float boveLatei(vec2 q) {
  float v = 1.0;
  for (int i = 0; i < 4; i++) {
    vec4 r = uRaam[i];
    if (r.y < r.x) continue;
    float overW = smoothstep(r.x - 0.03, r.x + 0.01, q.x) * (1.0 - smoothstep(r.y - 0.01, r.y + 0.03, q.x));
    v = min(v, 1.0 - overW * (1.0 - smoothstep(r.w - 0.005, r.w + 0.02, q.y)));
  }
  return v;
}
/** How hard the water runs at (u, y) round the windows, given how wet each lintel is (nat0..3). */
void rondRaam(vec2 q, vec4 nat, out float latei, out float zij) {
  latei = 0.0; zij = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 r = uRaam[i];
    if (r.y < r.x) continue;
    float n = i == 0 ? nat.x : i == 1 ? nat.y : i == 2 ? nat.z : nat.w;
    if (n < 0.01) continue;
    // A soaked strip on the lintel, ragged at its top, a little wider than the window.
    float op = q.y - r.w;
    float rand = 0.05 + 0.035 * ruis(vec2(q.x * 6.0, float(i) + 3.0));
    float overX = smoothstep(r.x - 0.12, r.x - 0.04, q.x) * (1.0 - smoothstep(r.y + 0.04, r.y + 0.12, q.x));
    latei = max(latei, overX * step(0.0, op) * ssOm(rand - 0.025, rand, op) * n);
    // Off both ends of the lintel: a run down beside the frame, longer the wetter.
    for (int k = 0; k < 2; k++) {
      float u = k == 0 ? r.x - 0.045 : r.y + 0.045;
      float slinger = (ruis(vec2(q.y * 2.6, u * 5.0 + float(k))) - 0.5) * 0.03;
      float lang = (r.w - r.z) * (0.35 + 0.55 * hash(vec2(u, 4.0))) * n;
      float breed = 0.014 + 0.012 * (1.0 - smoothstep(0.0, lang, r.w - q.y));
      float loop = (1.0 - smoothstep(breed * 0.5, breed, abs(q.x - u - slinger)))
        * step(q.y, r.w + 0.04) * ssOm(lang - 0.12, lang, r.w - q.y);
      zij = max(zij, loop * n);
    }
  }
}
`;

/**
 * A wet wall, the way it looks in a house after water damage (rewritten 11-12-2026: the old band
 * was grey, 34 % opaque and under 0.8 m, and nobody saw a difference when "walls" was ticked).
 * Three sources, each answered by the visitor's cause, on top of each other:
 *
 * - rising damp from the floor up to uHoog: soaked plaster, darkest at the foot, with a ragged top;
 * - uBron (u, height, radius along the wall in m): the ring of damp around a burst pipe in the
 *   wall, drawn out downward because the water sinks through the plaster;
 * - uBoven (0..1): water from above (roof, extinguishing water) on a wall up to the ceiling: a
 *   soaked band under the ceiling and runs down the plaster.
 *
 * How long it has been wet (uOud 0 → 1) changes the material, not just the height:
 * - fresh (uVers): wet plaster is dark and even, with a soft top edge and a damp sheen;
 * - a week: it starts drying from the edge: a brown tide line at the top, paint blistering;
 * - longer: several tide rings, white salt blooming out of the plaster at the drying front,
 *   paint flaking off in patches. Mould only when the visitor says they see it (uSchimmel).
 *
 * uDoor = 1: the far side of an inner wall, where the damp has soaked through: lower and fainter.
 * uWater: a flood's line where the water stood against the wall (m), 0 = none.
 * p.x runs 0..uMaat.x along the wall, p.y 0..uMaat.y up from the floor. Doors (uGat) are skipped.
 */
export const MUUR_VOCHT_FRAG = /* glsl */ `
uniform float uHoog, uWater, uZicht, uSchimmel, uSchimmelHoog, uBlus, uOud, uVers, uDoor, uBoven;
uniform vec3 uBron;
uniform vec2 uMaat, uSchimmelVan;
uniform vec4 uGat;
// Windows and glass doors in this wall (u0, u1, y0, y1; u1 < u0 = none): no damp on the glass.
uniform vec4 uRaam[4];
varying vec2 vUv;
${RUIS}
${SCHIMMEL_GLSL}
${RAAM_GLSL}
void over(inout vec3 rgb, inout float alpha, vec3 kleur, float a) {
  a = clamp(a, 0.0, 0.97);
  rgb = rgb * (1.0 - a) + kleur * a;
  alpha = alpha * (1.0 - a) + a;
}
float lijn(float d, float b) { return 1.0 - smoothstep(b * 0.4, b, abs(d)); }
void main() {
  vec2 p = vUv * uMaat;
  if ((p.x > uGat.x && p.x < uGat.y) || (p.x > uGat.z && p.x < uGat.w)) discard;
  if (inRaam(p)) discard;
  if (uZicht <= 0.0 && uSchimmel <= 0.0) discard;
  float r1 = ruis(vec2(p.x * 2.4, 0.5));
  float r2 = ruis(p * 9.0);
  float r3 = ruis(p * 3.2 + 4.0);

  /* ── rising damp: soaked from the floor, a ragged top that gets wilder the longer it stands ── */
  float top = uHoog * (1.0 - 0.25 * uDoor) + (r1 - 0.5) * (0.1 + 0.16 * uOud) + (r2 - 0.5) * 0.035;
  float zacht = 0.05 + 0.08 * (1.0 - uOud);
  float stijg = ssOm(top - zacht, top + 0.01, p.y);
  // How far under its edge a point is (0 at the edge), for the tide rings and the salt.
  float onderTop = top - p.y;

  /* ── the ring round a burst pipe, sinking downward ── */
  float bron = 0.0, bronRand = 1e3;
  if (uBron.z > 0.01) {
    vec2 d = p - uBron.xy;
    d.y *= d.y < 0.0 ? 0.5 : 1.25;
    float bd = length(d) + (r3 - 0.5) * 0.22 * uBron.z + (r2 - 0.5) * 0.03;
    bron = ssOm(uBron.z - 0.05, uBron.z + 0.01, bd);
    bronRand = uBron.z - bd;
  }

  /* ── from above: soaked under the ceiling, runs down the plaster ── */
  // Over a window the water stops at the lintel (it can't cross the glass), soaks the lintel and
  // runs off at its ends, down beside the frame (Brent 11-12-2026: it ran through the windows).
  float boven = 0.0, lateiNat = 0.0, raamZij = 0.0;
  if (uBoven > 0.01) {
    float vt = uMaat.y - p.y;
    float vrij = boveLatei(p);
    float band = ssOm(0.12 + 0.3 * uBoven, 0.2 + 0.34 * uBoven, vt + (r1 - 0.5) * 0.12);
    float kol = floor(p.x * 3.1);
    float f = fract(p.x * 3.1 + (ruis(vec2(p.y * 1.3, kol)) - 0.5) * 0.12);
    float lengte = (0.35 + 1.1 * hash(vec2(kol, 3.0))) * uBoven * (0.7 + 0.5 * uOud);
    // A run: widest where it leaves the band, thinning and fading to its tip, now and then a drop.
    float langs = clamp(vt / max(lengte, 0.01), 0.0, 1.0);
    float dik = mix(0.1, 0.025, langs) * (0.7 + 0.6 * hash(vec2(kol, 9.0)));
    float loop = (1.0 - smoothstep(dik * 0.45, dik, abs(f - 0.5))) * ssOm(lengte - 0.06, lengte, vt)
      * mix(1.0, 0.45, langs) * step(0.5, hash(vec2(kol, 5.0)));
    // Each lintel gets wet when the soaked band (or the runs) reach down to it.
    vec4 natL = vec4(0.0);
    for (int i = 0; i < 4; i++) {
      vec4 r = uRaam[i];
      float n = r.y < r.x ? 0.0 : uBoven * (1.0 - smoothstep(0.3 + 0.35 * uBoven, 0.9 + 0.6 * uBoven, uMaat.y - r.w));
      if (i == 0) natL.x = n; else if (i == 1) natL.y = n; else if (i == 2) natL.z = n; else natL.w = n;
    }
    rondRaam(p, natL, lateiNat, raamZij);
    boven = max(max(band, loop * 0.85) * vrij, max(lateiNat * 0.9, raamZij * 0.8));
  }

  float nat = max(max(stijg, bron), boven) * uZicht;

  /* ── mould (as before): only where the visitor sees it, along the wet floor ── */
  float sTop = uSchimmelHoog + (r1 - 0.5) * 0.16;
  float hoek = 1.0 - smoothstep(0.05, 0.95, min(p.x, uMaat.x - p.x));
  float onderRand = smoothstep(sTop - 0.45, sTop - 0.08, p.y);
  float rafelX = (ruis(vec2(p.y * 3.0, 9.0)) - 0.5) * 0.5;
  float stuk = smoothstep(uSchimmelVan.x - 0.2, uSchimmelVan.x + 0.3, p.x + rafelX) * ssOm(uSchimmelVan.y - 0.3, uSchimmelVan.y + 0.2, p.x + rafelX);
  float wolk = smoothstep(0.45, 0.85, ruis(p * 1.7 + 11.0) * 0.7 + hoek * 0.45 + onderRand * 0.2)
    * ssOm(sTop - 0.05, sTop + 0.01, p.y) * stuk * uSchimmel;
  if (nat <= 0.002 && wolk <= 0.002) discard;

  vec3 rgb = vec3(0.0);
  float alpha = 0.0;

  /* ── the soaked plaster ── */
  // Fresh: dark, even, a little cool. Older: it dries from the top down and goes yellow-brown.
  vec3 natVers = vec3(0.19, 0.165, 0.13);
  vec3 natOud = vec3(0.40, 0.30, 0.17);
  vec3 doorweekt = mix(natVers, natOud, uOud);
  // Extinguishing water: sooty grey instead of brown.
  doorweekt = mix(doorweekt, vec3(0.34, 0.33, 0.31), uBlus);
  // Darkest near the floor (or the pipe), lighter towards the drying edge; older = paler body.
  float diepte = clamp(onderTop / max(top, 0.15), 0.0, 1.0);
  // Fresh: soaked through and dark all the way up. Older: the body has started to dry and pales,
  // what stays dark is the foot and the edge (see the tide line below).
  float lichaam = mix(0.5, 0.78, diepte) * (1.0 - 0.18 * uOud) + 0.06 * (r3 - 0.5);
  float bronLichaam = bron * (0.6 + 0.2 * smoothstep(0.0, uBron.z * 0.6, bronRand)) * (1.0 - 0.15 * uOud);
  float a0 = max(stijg * lichaam, max(bronLichaam, boven * (0.62 - 0.12 * uOud)));
  over(rgb, alpha, doorweekt, a0 * (1.0 - 0.25 * uDoor));

  // A flood's line where the water stood, with mud below it.
  if (uWater > 0.01) {
    float wl = uWater + (ruis(vec2(p.x * 7.0, 3.0)) - 0.5) * 0.015;
    float onder = ssOm(wl - 0.004, wl + 0.004, p.y);
    float modder = ssOm(0.02, 0.09 + (r1 - 0.5) * 0.04, p.y);
    over(rgb, alpha, mix(vec3(0.30, 0.24, 0.17), vec3(0.22, 0.16, 0.10), modder), onder * (0.35 + 0.3 * modder));
    over(rgb, alpha, vec3(0.26, 0.18, 0.10), lijn(p.y - wl + 0.008, 0.02) * 0.75);
  }

  /* ── the drying edge: tide lines (a week on), more rings and salt (longer) ── */
  vec3 bruin = mix(vec3(0.40, 0.27, 0.13), vec3(0.2, 0.19, 0.18), uBlus);
  float getij = lijn(onderTop - 0.012, 0.022 + 0.01 * r2) * stijg;
  float getijB = lijn(bronRand - 0.015, 0.024) * step(-0.02, bronRand) * step(0.01, uBron.z);
  over(rgb, alpha, bruin, max(getij, getijB) * (0.15 + 0.6 * smoothstep(0.15, 0.6, uOud)) * (1.0 - 0.4 * uDoor));
  // Older rings below the edge: the damp stood higher before and pulled back in steps.
  float ringen = 0.0;
  for (int i = 1; i < 3; i++) {
    float off = float(i) * (0.13 + 0.04 * r1);
    ringen = max(ringen, lijn(onderTop - off, 0.012) * stijg);
    if (uBron.z > 0.01) ringen = max(ringen, lijn(bronRand - off * 0.9, 0.014) * step(0.0, bronRand));
  }
  over(rgb, alpha, bruin, ringen * 0.3 * smoothstep(0.55, 1.0, uOud) * (1.0 - 0.5 * uDoor));

  // Salt: white bloom where the water evaporates, just under the drying edge. Fluffy, broken.
  float zoutVeld = ruis(p * 46.0) * 0.45 + ruis(p * 13.0 + 2.0) * 0.35 + ruis(vec2(p.x * 4.0, 1.0)) * 0.2;
  float zoutBand = (smoothstep(0.0, 0.025, onderTop) * ssOm(0.05, 0.11 + 0.05 * r3, onderTop)) * stijg
    + (smoothstep(0.0, 0.025, bronRand) * ssOm(0.05, 0.1, bronRand)) * step(0.01, uBron.z);
  float zout = smoothstep(0.55, 0.7, zoutVeld) * zoutBand * smoothstep(0.5, 1.0, uOud) * (1.0 - uBlus) * (1.0 - 0.5 * uDoor);
  over(rgb, alpha, vec3(0.93, 0.92, 0.88), zout * 0.85);

  // Paint blisters (a week): round bubbles lifted off the wet plaster, lit from above.
  float blaasZone = nat * smoothstep(0.08, 0.3, uOud) * (1.0 - smoothstep(0.75, 1.0, uOud) * 0.6) * (1.0 - uDoor);
  vec2 bc = floor(p / 0.075);
  vec2 bf = fract(p / 0.075) - 0.5 - (vec2(hash(bc + 2.0), hash(bc + 5.0)) - 0.5) * 0.4;
  float br = 0.12 + 0.22 * hash(bc + 8.0);
  float isBlaas = step(1.0 - 0.32 * blaasZone, hash(bc + 1.0));
  float bl = length(bf);
  float blaas = isBlaas * (1.0 - smoothstep(br * 0.8, br, bl));
  float licht = clamp(dot(normalize(bf + 1e-4), vec2(-0.5, 0.85)), -1.0, 1.0) * smoothstep(br * 0.2, br, bl);
  over(rgb, alpha, vec3(0.96, 0.94, 0.9), blaas * max(licht, 0.0) * 0.75);
  over(rgb, alpha, vec3(0.18, 0.15, 0.12), blaas * max(-licht, 0.0) * 0.55);

  // Flaking paint (longer): patches where the paint let go, the grey plaster under it, a light
  // curled edge and a thin shadow.
  float schil = ruis(p * 8.5 + 17.0) * 0.7 + ruis(p * 24.0) * 0.3;
  float schilZone = smoothstep(0.55, 1.0, uOud) * (1.0 - uDoor)
    * max(stijg * smoothstep(0.04, 0.1, onderTop) * ssOm(0.25, 0.4, onderTop), bron * smoothstep(0.03, 0.1, bronRand));
  float gat = smoothstep(0.73, 0.75, schil) * schilZone;
  float krul = lijn(schil - 0.735, 0.012) * schilZone;
  over(rgb, alpha, vec3(0.55, 0.51, 0.45), gat * 0.8);
  over(rgb, alpha, vec3(0.97, 0.96, 0.93), krul * 0.7);

  // Fresh: a faint wet sheen, streaky where the water runs down.
  float glans = smoothstep(0.55, 0.9, ruis(vec2(p.x * 6.0, p.y * 1.2) + 3.0)) * nat * uVers * (1.0 - uBlus);
  over(rgb, alpha, vec3(0.82, 0.86, 0.88), glans * 0.16);

  /* ── mould on top of it all ── */
  float waas = smoothstep(0.0, 0.6, wolk) * (0.45 + 0.55 * ruis(p * 5.0 + 2.0));
  float korrel = kolonies(p, wolk * 0.85);
  over(rgb, alpha, vec3(0.45, 0.47, 0.41), waas * 0.62);
  over(rgb, alpha, vec3(0.28, 0.3, 0.26), korrel * 0.9);

  if (alpha < 0.003) discard;
  // The colours above are picked as they should look on screen; the frame is converted to sRGB
  // after this (like the floor's), so hand it linear values or every stain comes out washed out.
  gl_FragColor = vec4(pow(rgb / alpha, vec3(2.2)), alpha);
}
`;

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
// Fresh (0..1, under two days): the stain is still wet, so it shines; it goes matte as it dries.
uniform float uVers;
uniform vec2 uDroogPunt[8];
uniform int uDroogN;
uniform vec2 uKaartMaat;
uniform sampler2D uKaart;
uniform vec3 uKijk, uZon;
// Water under the floor (0..1): it shows where the finish meets it — the joints, the tile edges,
// the planks. The rooms of this storey (x0, z0, x1, z1) with their floor: 0 large tiles (60 cm),
// 1 small tiles (30 cm), 2 herringbone, 3 planks; the wood textures to find their joints in.
uniform float uOnder;
uniform vec4 uRect[12];
uniform float uSoort[12];
uniform int uN;
uniform sampler2D uVisgraat, uPlanken;
// Where the floor buckled (BolVloer draws it in 3D): crest x, half width, z0, z1; and how high now.
uniform vec4 uBol[2];
uniform float uBolH[2];
varying vec2 vUv;
varying vec3 vWereld;
${RUIS}
float soortHier(vec2 p) {
  for (int i = 0; i < 12; i++) {
    if (i >= uN) break;
    vec4 r = uRect[i];
    if (p.x >= r.x && p.x <= r.z && p.y >= r.y && p.y <= r.w) return uSoort[i];
  }
  return -1.0;
}
// 1 on a joint between planks: the same texture, mapped as the floor maps it (Interieur.tsx).
// Planks: worked out from the layout (losseStukken.ts measured it from the texture) instead of
// sampled — a 2-pixel joint sampled without mipmaps aliased into a dashed net across the planks
// (Brent 11-12-2026). 20 cm wide along z, 2 m long, each column's end joint at its own offset.
float plankVoeg(vec2 p) {
  float kol = floor(p.x / 0.2);
  float k6 = mod(kol, 6.0);
  float e = k6 < 0.5 ? 0.455 : k6 < 1.5 ? 1.926 : k6 < 2.5 ? 0.254 : k6 < 3.5 ? 1.41 : k6 < 4.5 ? 0.172 : 0.496;
  float dx = abs(fract(p.x / 0.2 + 0.5) - 0.5) * 0.2;
  float dz = abs(fract((p.y - e) / 2.0 + 0.5) - 0.5) * 2.0;
  float aa = max(fwidth(p.x), 0.004);
  return 1.0 - smoothstep(0.0025, 0.0025 + aa, min(dx, dz));
}
float houtVoeg(float soort, vec2 p) {
  if (soort > 2.5) return plankVoeg(p);
  vec3 c = texture2D(uVisgraat, vec2(p.x + p.y, p.y - p.x) * 0.70710678 / 1.2).rgb;
  return 1.0 - smoothstep(0.38, 0.47, dot(c, vec3(0.299, 0.587, 0.114)));
}
float lijn(float d, float b, float aa) { return 1.0 - smoothstep(b, b + aa, abs(d)); }
// The same shape as BolVloer.tsx bolVorm, in metres.
float bolHoogte(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < 2; i++) {
    vec4 b = uBol[i];
    float t = 1.0 - abs(p.x - b.x) / b.y;
    if (uBolH[i] <= 0.0 || t <= 0.0) continue;
    h = max(h, uBolH[i] * t * smoothstep(b.z, b.z + 0.7, p.y) * (1.0 - smoothstep(b.w - 0.7, b.w, p.y)));
  }
  return h;
}
// Distance to the end joint of the plank at p (planks 2 m long, each column its own offset).
float plankEind(vec2 p) {
  float k6 = mod(floor(p.x / 0.2), 6.0);
  float e = k6 < 0.5 ? 0.455 : k6 < 1.5 ? 1.926 : k6 < 2.5 ? 0.254 : k6 < 3.5 ? 1.41 : k6 < 4.5 ? 0.172 : 0.496;
  return abs(fract((p.y - e) / 2.0 + 0.5) - 0.5) * 2.0;
}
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
  // The buckled planks are drawn in 3D and carry their own stain; the overlay stays off them.
  if (bolHoogte(p) > 0.002) discard;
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
  // Older is not darker (Brent 11-12-2026: "it just gets darker"): a stain dries paler, what
  // carries the age is the floor itself working — see vervorm below.
  over(rgb, alpha, vlek, doorweekt * (0.30 + 0.10 * breed + schade * (0.16 + 0.08 * uHout + (0.30 + 0.1 * uHout) * vlekken)) * (1.0 - 0.28 * uOud));
  over(rgb, alpha, mix(vec3(0.16, 0.12, 0.08), vec3(0.17, 0.10, 0.05), uHout), vlekRand * (0.55 - 0.15 * uOud));
  over(rgb, alpha, vlek, halo * 0.14 * (1.0 - schade));
  // The water body: clear and light where it is shallow (the edge), deep and cool further in.
  float diep = smoothstep(0.0, 0.55, -d);
  vec3 helder = mix(vec3(0.16, 0.25, 0.29), vec3(0.03, 0.08, 0.13), diep);
  vec3 roetig = mix(vec3(0.17, 0.165, 0.16), vec3(0.035, 0.034, 0.033), diep);
  over(rgb, alpha, mix(helder, roetig, uBlus), nat * (0.2 + 0.22 * diep + 0.22 * uBlus));
  over(rgb, alpha, mix(vec3(0.12, 0.095, 0.065), vec3(0.05, 0.045, 0.04), uBlus), kringen * (0.4 + 0.35 * uOud));
  over(rgb, alpha, mix(vec3(0.20, 0.13, 0.06), vec3(0.03, 0.028, 0.026), uBlus), rand * (0.85 + 0.1 * uBlus));
  over(rgb, alpha, mix(vec3(0.66, 0.60, 0.50), vec3(0.42, 0.41, 0.4), uBlus), zout * (0.4 + 0.3 * uOud));
  /*
    Water under the floor, seen from above — what an occupant notices (Brent 11-12-2026: no
    broken-open hole). Tiles: the grout soaks first and goes dark, the tile edges draw the water
    in (a dark frame), a few tiles come loose and lift; later white salt in the grout. Wood: the
    joints go dark, the planks cup (raised edges catch the light), later grey-black stains at
    the plank ends. All of it on the floor's own joints.
  */
  /*
    How the floor itself suffers with time, where it was soaked: after a week the planks cup and
    the joints open; longer and the floor buckles — broad bulges and ridges where the swelling
    planks push against each other — and tiles come loose. Water under the floor shows the same,
    from the first day.
  */
  float vervorm = smoothstep(0.2, 0.85, uOud) * (1.0 - uVers);
  float werk = max(uOnder, vervorm);
  if (werk > 0.001) {
    float soort = soortHier(p);
    float zone = doorweekt * poort * werk * (1.0 - spiegel * 0.8);
    vec2 licht = normalize(uZon.xz + vec2(1e-4));
    if (soort > -0.5 && zone > 0.001) {
      if (soort < 1.5) {
        float sz = soort < 0.5 ? 0.6 : 0.3;
        vec2 cel = floor(p / sz);
        vec2 rel = fract(p / sz) - 0.5;
        float e = sz * (0.5 - max(abs(rel.x), abs(rel.y)));
        float h = hash(cel + 4.2);
        float voeg = 1.0 - smoothstep(0.003, 0.0075, e);
        over(rgb, alpha, vec3(0.05, 0.042, 0.034), voeg * zone * 0.85);
        float kader = (1.0 - smoothstep(0.0, 0.02 + 0.035 * uOud + 0.02 * h, e + (ruis(p * 14.0) - 0.5) * 0.012)) * (1.0 - voeg);
        over(rgb, alpha, vec3(0.07, 0.06, 0.05), kader * zone * (0.32 + 0.12 * uOud));
        // Loose tiles: one edge up in the light, the opposite edge in shadow.
        float los = step(0.88 - 0.1 * uOud, h) * zone;
        // A loose tile sits crooked: tilted, one corner up — a gradient across it, not just its rim.
        float scheef = los * smoothstep(0.75, 1.0, uOud) * dot(rel, vec2(cos(h * 40.0), sin(h * 40.0)) * licht.x + licht.yx * 0.3);
        over(rgb, alpha, vec3(0.95, 0.93, 0.88), max(scheef, 0.0) * 0.5);
        over(rgb, alpha, vec3(0.02, 0.02, 0.02), max(-scheef, 0.0) * 0.55);
        float rand = smoothstep(0.3, 0.5, max(abs(rel.x), abs(rel.y)));
        float kant = dot(normalize(rel + 1e-4), licht) * rand;
        over(rgb, alpha, vec3(0.95, 0.93, 0.88), los * max(kant, 0.0) * 0.4);
        over(rgb, alpha, vec3(0.02, 0.02, 0.02), los * max(-kant, 0.0) * 0.5);
        float zoutV = (1.0 - smoothstep(0.003, 0.011, e)) * smoothstep(0.55, 0.72, ruis(p * 45.0)) * smoothstep(0.5, 1.0, uOud) * (1.0 - uBlus);
        over(rgb, alpha, vec3(0.92, 0.9, 0.85), zoutV * zone * 0.8);
      } else {
        float j = houtVoeg(soort, p);
        float oud = smoothstep(0.3, 1.0, uOud);
        if (soort > 2.5) {
          /*
            Planks, as a water-damaged floor really looks (Brent 11-12-2026 "not top yet"; flooring
            references + Codex): mostly quiet. The seams darken (water went in there first), the
            boards cup — a soft shade across each board, no white lines — the board ends go grey-
            black, a few seams open a few mm, and the finish goes milky in places. The buckle is
            the one big thing, in 3D (BolVloer).
          */
          float kol = floor(p.x / 0.2);
          float u = fract(p.x / 0.2);
          float hk = hash(vec2(kol, floor((p.y - 0.3 * kol) / 2.0)));
          // Seams: thin and dark grey, a little wider where the water soaked in.
          over(rgb, alpha, vec3(0.06, 0.045, 0.03), j * zone * 0.42);
          float dx = abs(u - 0.5);
          float naad = smoothstep(0.42, 0.5, dx);
          over(rgb, alpha, vec3(0.08, 0.06, 0.04), naad * (1.0 - j) * zone * 0.14);
          // Cupping: the board's edges stand up, its middle lies low — the half towards the light a
          // touch lighter, the far half a touch darker. Soft, so a whole floor stays calm.
          float kom = (u - 0.5) * 2.0;
          float lichtKant = kom * sign(licht.x + 1e-4);
          float cup = zone * (0.35 + 0.65 * vervorm) * kom * kom;
          over(rgb, alpha, vec3(0.92, 0.86, 0.74), max(lichtKant, 0.0) * cup * 0.13);
          over(rgb, alpha, vec3(0.06, 0.045, 0.03), max(-lichtKant, 0.0) * cup * 0.2);
          // A few seams that opened: the gap, black, 2-4 mm.
          float open = step(0.72, hash(vec2(kol, 3.7))) * oud;
          float spleet = 1.0 - smoothstep(0.0015 + 0.002 * hash(vec2(kol, 9.1)), 0.003 + 0.002 * hash(vec2(kol, 9.1)), min(u, 1.0 - u) * 0.2);
          over(rgb, alpha, vec3(0.015, 0.012, 0.01), spleet * open * zone * 0.9);
          // Board ends: the end grain drinks the water and goes grey-black, fading into the board.
          float eind = plankEind(p);
          float kop = (1.0 - smoothstep(0.0, 0.05 + 0.1 * hk, eind + (ruis(p * 9.0) - 0.5) * 0.03)) * step(0.35, hk);
          over(rgb, alpha, vec3(0.035, 0.035, 0.035), kop * zone * oud * 0.6);
          // The finish clouds over in places: a milky white haze.
          float waas = smoothstep(0.6, 0.85, ruis(p * 0.9 + uZaad + 21.0)) * (0.6 + 0.4 * ruis(p * 4.0 + 4.0));
          over(rgb, alpha, vec3(0.8, 0.79, 0.75), waas * zone * oud * 0.13);
        } else {
          // Herringbone: dark joints, and later grey-black at the block ends.
          over(rgb, alpha, vec3(0.05, 0.035, 0.022), j * zone * 0.45);
          float zwart = smoothstep(0.5, 0.75, ruis(p * 5.0 + uZaad)) * j * oud;
          over(rgb, alpha, vec3(0.03, 0.03, 0.028), zwart * zone * 0.5);
        }
      }
    }
  }
  // Still wet (fresh): the soaked floor shines — the reflection of the room and the sun's glints
  // on a wet film, broken up where it has started to dry. This is what tells "two days" apart
  // from "a week" at a glance: a week-old stain is matte.
  float film = doorweekt * schade * uVers;
  over(rgb, alpha, vlek * 0.8, film * 0.2);
  over(rgb, alpha, vec3(0.55, 0.62, 0.68), film * (0.05 + 0.25 * fresnel));
  over(rgb, alpha, vec3(1.0, 0.95, 0.85), film * zon * 0.6);
  // Longer: a white salt crust where the water dried last, just inside its old edge.
  float randBand = lijn(d + 0.06, 0.04, aa);
  float bloei = smoothstep(0.5, 0.68, ruis(p * 34.0 + uZaad) * 0.6 + ruis(p * 7.0) * 0.4) * randBand * poort * schade * smoothstep(0.55, 1.0, uOud) * (1.0 - uHout * 0.5) * breedGenoeg * (1.0 - uBlus);
  over(rgb, alpha, vec3(0.9, 0.88, 0.83), bloei * 0.6);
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
    // Dry is dry (Brent 11-12-2026: things stayed wet after the drying): nothing of the stain stays.
    alpha *= 1.0 - droogHier;
  }
  // The buckle's shadow on the floor beside it, on the side away from the sun: what makes a few
  // centimetres read as a ridge from this far (BolVloer draws the ridge itself).
  for (int i = 0; i < 2; i++) {
    vec4 b = uBol[i];
    if (uBolH[i] <= 0.0) continue;
    float kant = uZon.x > 0.0 ? -1.0 : 1.0;
    float buiten = (p.x - (b.x + kant * b.y)) * kant;
    float breedte = 0.12 + uBolH[i] * 2.2;
    float langs = smoothstep(b.z, b.z + 0.7, p.y) * (1.0 - smoothstep(b.w - 0.7, b.w, p.y));
    float sch = (1.0 - smoothstep(0.0, breedte, buiten)) * step(-0.02, buiten) * langs;
    over(rgb, alpha, vec3(0.02, 0.016, 0.012), sch * sch * 0.45 * min(1.0, uBolH[i] / 0.08));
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
 * Water through the ceiling, seen where the camera can see it: the top of a far wall, hanging from
 * the ceiling line (the cutaway has no ceiling). Rewritten 11-12-2026, the way such a stain looks:
 *
 * - it spreads along the ceiling joint first, then soaks down in lobes: wide and shallow, not a disc;
 * - fresh it is a dark, even wet patch; as it dries it goes yellow-brown and pale inside, with the
 *   darkest brown at its edge (the tide line), and older ones more rings inside, where it stood before;
 * - windows stop it: over a window it ends at the lintel, soaks the lintel and runs off its ends,
 *   down along the frame, never over the glass (uRaam, as on the walls);
 * - a few runs down the plaster from its lowest points.
 *
 * The plane covers the top 2 m of the wall: uY0 is its foot (m above the floor), uMaat its size.
 */
export const PLAFOND_VLEK_FRAG = /* glsl */ `
uniform float uZicht, uMidden, uSchimmel, uOud, uVers, uY0;
uniform vec2 uMaat;
uniform vec4 uRaam[4];
varying vec2 vUv;
${RUIS}
${SCHIMMEL_GLSL}
${RAAM_GLSL}
void over(inout vec3 rgb, inout float alpha, vec3 kleur, float a) {
  a = clamp(a, 0.0, 0.97);
  rgb = rgb * (1.0 - a) + kleur * a;
  alpha = alpha * (1.0 - a) + a;
}
/** < 1 inside the stain, at u along the wall and d under the ceiling. */
float vlekMaat(float u, float d) {
  float g = 0.35 + 0.65 * uZicht;
  float breed = 0.8 + 1.0 * g;
  // Lobes: where it soaked further down.
  float diep = (0.2 + 0.4 * g) * (0.65 + 0.7 * ruis(vec2(u * 1.6, 2.0)));
  return length(vec2((u - uMidden) / breed, d / diep));
}
void main() {
  if (uZicht <= 0.0) discard;
  vec2 p = vUv * uMaat;
  vec2 q = vec2(p.x, p.y + uY0);
  float top = uY0 + uMaat.y, vanTop = top - q.y;
  if (inRaam(q)) discard;
  float vrij = boveLatei(q);
  float rafel = (ruis(vec2(p.x * 3.0, 1.0)) - 0.5) * 0.1 + (ruis(p * 11.0) - 0.5) * 0.03;
  float r = vlekMaat(p.x, vanTop) + rafel;
  float vlek = ssOm(0.93, 1.0, r) * vrij;

  // Tide line at the edge, and (older) rings inside where it stood before.
  float rand = (1.0 - smoothstep(0.0, 0.04, abs(r - 0.965))) * vrij;
  float ring = 0.0;
  for (int i = 1; i < 3; i++) {
    float rr = 0.965 - float(i) * (0.21 + 0.06 * ruis(vec2(p.x * 2.0, float(i))));
    // Broken, not a contour line: only where the water stood long enough to leave a mark.
    float stuk = smoothstep(0.35, 0.6, ruis(vec2(p.x * 2.2 + float(i) * 5.0, vanTop * 3.0)));
    ring = max(ring, (1.0 - smoothstep(0.0, 0.03, abs(r - rr))) * stuk * smoothstep(0.15 + 0.3 * float(i - 1), 0.6 + 0.3 * float(i - 1), uOud));
  }
  ring *= vrij;

  // Runs from its lowest points down the plaster (not under a lintel).
  float kolom = fract(p.x * 2.3 + 0.37);
  float kol = floor(p.x * 2.3 + 0.37);
  float onderkant = (0.2 + 0.4 * (0.35 + 0.65 * uZicht)) * (0.65 + 0.7 * ruis(vec2(p.x * 1.6, 2.0)));
  float lengte = (0.15 + 0.55 * hash(vec2(kol, 4.0))) * uZicht * (0.6 + 0.6 * uOud);
  float slinger = (ruis(vec2(vanTop * 2.0, kol)) - 0.5) * 0.08;
  float lopen = (1.0 - smoothstep(0.02, 0.06, abs(kolom - 0.5 + slinger)))
    * smoothstep(onderkant * 0.6, onderkant * 0.9, vanTop) * ssOm(onderkant + lengte - 0.1, onderkant + lengte, vanTop)
    * step(abs(p.x - uMidden), 0.7 + 0.7 * uZicht) * step(0.4, hash(vec2(kol, 8.0))) * vrij;

  // The lintels the stain reaches, and the water round them.
  vec4 natL = vec4(0.0);
  for (int i = 0; i < 4; i++) {
    vec4 w = uRaam[i];
    float n = 0.0;
    if (w.y > w.x) {
      float d = top - w.w;
      n = max(max(ssOm(0.85, 1.05, vlekMaat(w.x, d)), ssOm(0.85, 1.05, vlekMaat(w.y, d))), ssOm(0.85, 1.05, vlekMaat(clamp(uMidden, w.x, w.y), d)));
    }
    if (i == 0) natL.x = n; else if (i == 1) natL.y = n; else if (i == 2) natL.z = n; else natL.w = n;
  }
  float latei, zij;
  rondRaam(q, natL, latei, zij);

  // Fresh: dark and wet. Dried: pale yellow-brown inside, the brown concentrated at the edge.
  vec3 binnen = mix(vec3(0.33, 0.28, 0.21), vec3(0.68, 0.56, 0.36), uOud);
  vec3 bruin = mix(vec3(0.27, 0.2, 0.13), vec3(0.45, 0.29, 0.12), uOud);
  float vlekje = 0.88 + 0.24 * (ruis(p * 4.0) - 0.5);
  vec3 rgb = vec3(0.0);
  float alpha = 0.0;
  over(rgb, alpha, binnen, vlek * mix(0.6, 0.42, uOud) * vlekje);
  over(rgb, alpha, bruin, rand * mix(0.35, 0.8, uOud));
  over(rgb, alpha, bruin, ring * 0.3);
  over(rgb, alpha, mix(binnen, bruin, 0.5), max(lopen * 0.5, max(latei * 0.6, zij * 0.55)));
  // Fresh water catches the light.
  float glans = smoothstep(0.6, 0.9, ruis(vec2(p.x * 5.0, vanTop * 1.5) + 3.0)) * vlek * uVers;
  over(rgb, alpha, vec3(0.8, 0.83, 0.85), glans * 0.12);

  // Mould in the stain, when the visitor sees it: black specks, densest in its upper part.
  float wolk = vlek * smoothstep(0.35, 0.75, ruis(p * 2.4 + 7.0) + 0.3 * (1.0 - vanTop)) * uSchimmel;
  over(rgb, alpha, vec3(0.06, 0.07, 0.05), kolonies(p, wolk * 0.8) * 0.9);

  alpha *= uZicht;
  if (alpha < 0.01) discard;
  // Colours as they should look on screen; the frame is converted to sRGB after this.
  gl_FragColor = vec4(pow(rgb / max(alpha / uZicht, 1e-4), vec3(2.2)), alpha);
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
