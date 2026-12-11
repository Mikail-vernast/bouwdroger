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
void over(inout vec3 rgb, inout float alpha, vec3 kleur, float a) {
  a = clamp(a, 0.0, 0.97);
  rgb = rgb * (1.0 - a) + kleur * a;
  alpha = alpha * (1.0 - a) + a;
}
float lijn(float d, float b) { return 1.0 - smoothstep(b * 0.4, b, abs(d)); }
void main() {
  vec2 p = vUv * uMaat;
  if ((p.x > uGat.x && p.x < uGat.y) || (p.x > uGat.z && p.x < uGat.w)) discard;
  for (int i = 0; i < 4; i++) {
    vec4 r = uRaam[i];
    if (p.x > r.x && p.x < r.y && p.y > r.z && p.y < r.w) discard;
  }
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
  float boven = 0.0;
  if (uBoven > 0.01) {
    float vt = uMaat.y - p.y;
    float band = ssOm(0.12 + 0.3 * uBoven, 0.2 + 0.34 * uBoven, vt + (r1 - 0.5) * 0.12);
    float kol = floor(p.x * 3.1);
    float f = fract(p.x * 3.1 + (ruis(vec2(p.y * 1.3, kol)) - 0.5) * 0.12);
    float lengte = (0.35 + 1.1 * hash(vec2(kol, 3.0))) * uBoven * (0.7 + 0.5 * uOud);
    float loop = (1.0 - smoothstep(0.035, 0.09 + 0.05 * hash(vec2(kol, 9.0)), abs(f - 0.5))) * ssOm(lengte - 0.12, lengte, vt) * step(0.35, hash(vec2(kol, 5.0)));
    boven = max(band, loop * 0.85);
  }

  float nat = max(max(stijg, bron), boven) * uZicht;

  /* ── mould (as before): only where the visitor sees it, along the wet floor ── */
  float sTop = uSchimmelHoog + (r1 - 0.5) * 0.16;
  float hoek = 1.0 - smoothstep(0.05, 0.95, min(p.x, uMaat.x - p.x));
  float onderRand = smoothstep(sTop - 0.45, sTop - 0.08, p.y);
  float rafelX = (ruis(vec2(p.y * 3.0, 9.0)) - 0.5) * 0.5;
  float stuk = smoothstep(uSchimmelVan.x - 0.2, uSchimmelVan.x + 0.3, p.x + rafelX) * ssOm(uSchimmelVan.y - 0.3, uSchimmelVan.y + 0.2, p.x + rafelX);
  float wolk = smoothstep(0.45, 0.85, ruis(p * 1.7 + 11.0) * 0.7 + hoek * 0.45 + onderRand * 0.2)
    * ssOm(sTop - 0.05, sTop + 0.01, p.y) * stuk * uSchimmel * smoothstep(0.0, 0.3, uZicht);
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

/** The floor build-up, in metres below the finished floor (NatSchade's PUT.diep is the bottom). */
const OPBOUW = /* glsl */ `
// A little deeper than real (≈ 17 cm), so the layers read from the iso camera.
const float AFW = 0.025;   // finish: tiles or parquet
const float CHAPE = 0.15;  // screed, the heating pipes lie at its foot
const float BUIS = 0.13;   // the pipes' centre
const float STEEK = 0.15;  // pipe spacing
const float PEIL = 0.23;   // where the water under the floor stands (below it: the insulation is under water)
`;

/**
 * The side of the opened-up floor: the build-up in section, top to bottom: the finish, the screed
 * with the heating pipes cut across at its foot, and the insulation under it, soaked. The water
 * has risen into the screed by capillary action: a dark wet band that climbs with time (uOud).
 * vUv.y = 1 at the floor, vDiep = metres below it.
 */
export const PUT_WAND_FRAG = /* glsl */ `
uniform float uZicht, uBreed, uOud;
uniform vec3 uAfwerking;
varying vec2 vUv;
varying float vDiep;
${RUIS}
${IN_GAT}
${OPBOUW}
void main() {
  if (uZicht <= 0.0 || !inGat()) discard;
  float d = vDiep;
  float u = vUv.x * uBreed;
  vec3 kleur;
  if (d < AFW) kleur = uAfwerking * (d > AFW - 0.004 ? 0.7 : 1.0);
  else if (d < CHAPE) {
    kleur = vec3(0.64, 0.62, 0.58) * (0.88 + ruis(vec2(u * 40.0, d * 300.0)) * 0.16);
    // Heating pipes cut across at the foot of the screed: a ring of pipe, dark inside.
    vec2 c = vec2(fract(u / STEEK) * STEEK - STEEK * 0.5, d - BUIS);
    float r = length(c);
    if (r < 0.011) kleur = mix(vec3(0.86, 0.36, 0.2), vec3(0.12, 0.16, 0.2), smoothstep(0.006, 0.0075, r));
  } else {
    // Insulation (PUR, yellowish), with its foil on top.
    kleur = vec3(0.84, 0.78, 0.55) * (0.85 + ruis(vec2(u * 25.0, d * 150.0)) * 0.22);
    if (d < CHAPE + 0.004) kleur = vec3(0.78, 0.8, 0.82);
  }
  // Wet: the insulation and the foot of the screed, the wet climbing higher the longer it stood.
  float natTot = mix(0.11, 0.05, uOud) + (ruis(vec2(u * 6.0, 1.0)) - 0.5) * 0.02;
  float nat = smoothstep(natTot - 0.012, natTot + 0.012, d);
  kleur *= 1.0 - nat * (0.4 + 0.12 * uOud);
  kleur = mix(kleur, kleur * vec3(0.9, 0.82, 0.68), nat * uOud * 0.8);
  // A thin dark line between the layers, so the build-up reads as layers.
  float naad = max(1.0 - smoothstep(0.0, 0.004, abs(d - AFW)), 1.0 - smoothstep(0.0, 0.004, abs(d - CHAPE)));
  kleur *= 1.0 - naad * 0.45;
  // The water under the floor, seen in section: a blue band with a bright line where it stands.
  float golfje = (ruis(vec2(u * 5.0, 2.0)) - 0.5) * 0.008;
  float onder = smoothstep(PEIL + golfje - 0.002, PEIL + golfje + 0.002, d);
  vec3 water = mix(vec3(0.16, 0.34, 0.46), vec3(0.32, 0.27, 0.16), uOud);
  kleur = mix(kleur, water, onder * 0.85);
  kleur = mix(kleur, vec3(0.75, 0.88, 0.95), (1.0 - smoothstep(0.0, 0.004, abs(d - PEIL - golfje))) * (1.0 - 0.6 * uOud));
  // Picked as seen on screen; the frame is converted to sRGB afterwards (see MUUR_VOCHT_FRAG).
  gl_FragColor = vec4(pow(kleur, vec3(2.2)), uZicht);
}
`;

/**
 * The bottom of the opened-up floor: the insulation with the heating pipes lying on it in their
 * loops, and the water standing between them. Fresh: clear water catching the light. Longer: it
 * goes murky brown, the insulation stains dark along the waterline, black spots on the foil.
 */
export const PUT_BODEM_FRAG = /* glsl */ `
uniform float uZicht, uTijd, uOud;
uniform vec2 uMaat;
varying vec2 vUv;
${RUIS}
${IN_GAT}
${OPBOUW}
void main() {
  if (uZicht <= 0.0 || !inGat()) discard;
  vec2 p = vUv * uMaat;
  // The foil over the insulation, with its printed grid (that is how a heating floor looks open).
  vec3 kleur = vec3(0.8, 0.82, 0.84) * (0.92 + ruis(p * 14.0) * 0.1);
  // Water: where the bottom is lowest (noise), more of it the fresher it is.
  float laag = ruis(p * 2.6 + 3.0) * 0.7 + ruis(p * 7.0) * 0.3;
  float peil = mix(0.97, 0.8, uOud);
  float water = smoothstep(peil - 0.04, peil + 0.04, 1.0 - laag);
  // The printed grid shows only where the foil is dry.
  vec2 g = abs(fract(p / 0.05) - 0.5);
  kleur *= 1.0 - (1.0 - smoothstep(0.0, 0.04, min(g.x, g.y))) * 0.08 * (1.0 - water);
  // Older: a dark tide stain round each pool, and black spots on the foil.
  float rand = (1.0 - smoothstep(0.0, 0.06, abs(1.0 - laag - peil + 0.05))) * uOud;
  kleur = mix(kleur, vec3(0.42, 0.34, 0.22), rand * 0.7);
  float vlek = step(0.985 - 0.02 * uOud, hash(floor(p * 60.0))) * smoothstep(0.4, 0.8, ruis(p * 4.0)) * uOud;
  kleur = mix(kleur, vec3(0.08, 0.08, 0.07), vlek);
  vec3 helder = mix(vec3(0.14, 0.32, 0.44), vec3(0.3, 0.26, 0.17), uOud);
  float golf = ruis(p * vec2(9.0, 7.0) + vec2(uTijd * 0.15, 0.0));
  vec3 w = mix(helder, mix(vec3(0.42, 0.55, 0.6), vec3(0.36, 0.31, 0.22), uOud), smoothstep(0.7, 0.95, golf) * (1.0 - 0.6 * uOud));
  kleur = mix(kleur, w, water * (0.78 + 0.12 * uOud));
  // The pipes in their loops, round and lit from above, lying in the water.
  float v = fract(p.y / STEEK) - 0.5;
  float buis = 1.0 - smoothstep(0.065, 0.085, abs(v));
  vec3 pijp = mix(vec3(0.9, 0.42, 0.24), vec3(0.62, 0.32, 0.2), uOud) * (0.75 + 0.45 * (1.0 - abs(v) / 0.085));
  float onderWater = water * 0.35;
  kleur = mix(kleur, mix(pijp, w, onderWater), buis);
  // What makes it read as water from above: the room mirrored in it, a soft light sheet drifting
  // across, and sharp glints. A murky old puddle mirrors less.
  float spiegel = smoothstep(0.35, 0.8, ruis(vec2(p.x * 1.2 + p.y * 0.8, p.y * 0.6) + vec2(uTijd * 0.05, 0.0)));
  kleur = mix(kleur, vec3(0.85, 0.9, 0.93), water * spiegel * (0.32 - 0.16 * uOud));
  float glim = smoothstep(0.82, 0.92, ruis(p * 11.0 + vec2(uTijd * 0.4, -uTijd * 0.25)));
  kleur = mix(kleur, vec3(1.0), water * glim * (0.7 - 0.4 * uOud));
  // Shade along the edges: the floor around overhangs it, this is a hole, not a mat.
  float kant = min(min(p.x, uMaat.x - p.x), min(p.y, uMaat.y - p.y));
  kleur *= 0.55 + 0.45 * smoothstep(0.0, 0.12, kant);
  gl_FragColor = vec4(pow(kleur, vec3(2.2)), uZicht);
}
`;

/**
 * Round the opening: the broken edge of the screed, dust, the lifted finish, and a ring of damp
 * coming up out of the floor around it — wet from below shows as a soft, cloudy stain without a
 * tide line, unlike water that ran over the floor (that one gets VOCHT_VLOER_FRAG's sharp edge).
 */
export const PUT_RAND_FRAG = /* glsl */ `
uniform float uZicht, uOud;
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
  float stof = ssOm(0.05, 0.18 + rafel * 2.0, buiten) * 0.4;
  // The damp coming up: cloudy, widest the longer it stood.
  float bereik = 0.25 + 0.35 * uOud;
  float vocht = ssOm(bereik * 0.4, bereik + rafel * 3.0, buiten) * (0.5 + 0.5 * ruis(p * 3.0 + 1.0));
  vec3 kleur = vec3(0.16, 0.14, 0.12);
  float a = vocht * (0.3 + 0.12 * uOud);
  kleur = mix(kleur, vec3(0.74, 0.72, 0.68), stof / max(a + stof, 0.001));
  a = max(a, stof);
  kleur = mix(kleur, vec3(0.52, 0.50, 0.47), rand);
  a = max(a, rand * 0.95);
  a *= uZicht;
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
