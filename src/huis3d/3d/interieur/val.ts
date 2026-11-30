import { type Material, MeshDepthMaterial, RGBADepthPacking } from "three";
import { VAL } from "../../film";
import type { Stuk } from "./plaatsing";

/*
  Meubels vallen in de kamer, zoals de toestellen in het droogplan (onderdelen.tsx):
  dezelfde stuit, dezelfde valduur, even platgedrukt bij de eerste botsing.

  De meubels van een laag zijn per materiaalsoort samengevoegd tot één geometrie
  (Interieur.tsx), dus een meubel is geen eigen object dat je kan verplaatsen. Elk
  hoekpunt draagt daarom zijn meubel mee in het attribuut `aVal`: het voetpunt
  (x, y, z) en wanneer het begint te vallen (w, seconden; < 0 = valt niet). De
  vertex shader zet het meubel op zijn plek in de val. Zo blijft een ingerichte
  laag een handvol draw calls, ook terwijl alles valt.

  Alleen wat nieuw is valt: een meubel dat op dezelfde plek blijft staan als je een
  kamer toevoegt of weghaalt, blijft staan.
*/

/** Hoogte waarvan een meubel neervalt (meter boven zijn plek). */
export const VAL_HOOGTE = 2.4;
/** Eerste meubel: als de wanden al grotendeels staan (die groeien 720 ms, ease-out). */
const EERSTE = 0.3;
/** Tussen twee kamers, en tussen twee meubels in één kamer. */
const PER_KAMER = 0.22;
const PER_STUK = 0.05;
/** Het laatste meubel begint hoogstens zo laat, hoeveel er ook vallen. */
const LAATSTE = 1.5;
/** Seconden tot alles stilligt. */
export const valEinde = (laatste: number) => laatste + VAL + 0.05;

/** Herkent hetzelfde meubel op dezelfde plek over twee indelingen heen. */
export function valSleutel(s: Stuk): string {
  const r = (v: number) => Math.round(v * 100);
  return `${s.naam}|${r(s.x)}|${r(s.y)}|${r(s.z)}|${Math.round(s.rot * 100)}`;
}

/**
 * Wanneer elk nieuw meubel begint te vallen. Kamer na kamer; binnen een kamer eerst
 * wat op de vloer staat (groot eerst), daarna wat erop staat (een lamp op de kast,
 * de kraan op het aanrecht), zodat niets landt op iets dat er nog niet is.
 */
export function valVolgorde(nieuw: Stuk[]): Map<Stuk, number> {
  const kamers = [...new Set(nieuw.map((s) => s.kamer))];
  const grootte = (s: Stuk) => s.top * (s.vak ? Math.abs((s.vak.x1 - s.vak.x0) * (s.vak.z1 - s.vak.z0)) : 0.1);
  const rij: Array<{ s: Stuk; t: number }> = [];
  kamers.forEach((k, ki) => {
    nieuw
      .filter((s) => s.kamer === k)
      .sort((a, b) => a.y - b.y || grootte(b) - grootte(a))
      .forEach((s, j) => rij.push({ s, t: ki * PER_KAMER + j * PER_STUK }));
  });
  const max = Math.max(0, ...rij.map((r) => r.t));
  const k = max > LAATSTE - EERSTE ? (LAATSTE - EERSTE) / max : 1;
  return new Map(rij.map(({ s, t }) => [s, EERSTE + t * k]));
}

const GLSL_KOP = /* glsl */ `
uniform float uValT;
attribute vec4 aVal;
float valStuit(float p) {
  const float n = 7.5625, d = 2.75;
  if (p < 1.0 / d) return n * p * p;
  if (p < 2.0 / d) { p -= 1.5 / d; return n * p * p + 0.75; }
  if (p < 2.5 / d) { p -= 2.25 / d; return n * p * p + 0.9375; }
  p -= 2.625 / d; return n * p * p + 0.984375;
}
`;
// Zelfde vorm als Toestel3D: vóór de val onzichtbaar klein, dan vallen met de stuit,
// bij de eerste botsing even platgedrukt rond het voetpunt.
const GLSL_VAL = /* glsl */ `
#include <begin_vertex>
if (aVal.w >= 0.0) {
  float valP = clamp((uValT - aVal.w) / ${VAL.toFixed(3)}, 0.0, 1.0);
  float valEr = uValT >= aVal.w ? 1.0 : 0.0001;
  float valPlat = (valP > 0.33 && valP < 0.55) ? sin((valP - 0.33) / 0.22 * 3.14159265) * 0.07 : 0.0;
  vec3 valVoet = aVal.xyz;
  transformed = valVoet + (transformed - valVoet) * valEr * vec3(1.0 + valPlat * 0.6, 1.0 - valPlat, 1.0 + valPlat * 0.6);
  transformed.y += (1.0 - valStuit(valP)) * ${VAL_HOOGTE.toFixed(3)};
}
`;

export interface ValKlok { value: number }

/** Laat een meubelmateriaal (of zijn schaduwmateriaal) de val volgen. */
export function valPatch<M extends Material>(m: M, klok: ValKlok): M {
  const vorige = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    vorige?.call(m, sh, r);
    sh.uniforms.uValT = klok;
    sh.vertexShader = GLSL_KOP + sh.vertexShader.replace("#include <begin_vertex>", GLSL_VAL);
  };
  const sleutel = m.customProgramCacheKey?.bind(m);
  m.customProgramCacheKey = () => `val-${sleutel?.() ?? ""}`;
  m.needsUpdate = true;
  return m;
}

/** Schaduwdiepte die meevalt: anders stond de slagschaduw al op de vloer terwijl het meubel nog in de lucht hing. */
export function valDiepte(klok: ValKlok): MeshDepthMaterial {
  return valPatch(new MeshDepthMaterial({ depthPacking: RGBADepthPacking }), klok);
}
