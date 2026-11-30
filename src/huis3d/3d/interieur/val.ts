import { type Material, MeshDepthMaterial, RGBADepthPacking } from "three";
import type { Stuk } from "./plaatsing";

/*
  Meubels vallen in de kamer, zoals de toestellen in het droogplan (onderdelen.tsx),
  maar rustiger: lager, bijna allemaal tegelijk, en zonder stuit: ze landen en blijven
  liggen. Met de stuit en de spreiding van de toestellen las een volle kamer als druk.

  De meubels van een laag zijn per materiaalsoort samengevoegd tot één geometrie
  (Interieur.tsx), dus een meubel is geen eigen object dat je kan verplaatsen. Elk
  hoekpunt draagt daarom zijn meubel mee in het attribuut `aVal`: het voetpunt
  (x, y, z) en wanneer het begint te vallen (w, seconden; GEEN_VAL = valt niet; negatief
  = was al aan het vallen en valt verder). De
  vertex shader zet het meubel op zijn plek in de val. Zo blijft een ingerichte
  laag een handvol draw calls, ook terwijl alles valt.

  Alleen wat nieuw is valt: een meubel dat op dezelfde plek blijft staan als je een
  kamer toevoegt of weghaalt, blijft staan.
*/

/** Vertrektijd van een meubel dat niet valt. Geen -1: een negatieve vertrektijd is een meubel dat al onderweg was. */
export const GEEN_VAL = -1000;
/** Hoogte waarvan een meubel neervalt (meter boven zijn plek). */
export const VAL_HOOGTE = 1.1;
/** Duur van één val, tot het meubel op de vloer staat. */
export const VAL = 0.45;
/** Eerste meubel: als de wanden al grotendeels staan (die groeien 720 ms, ease-out). */
const EERSTE = 0.25;
/** Tussen twee kamers, en tussen twee meubels in één kamer: net genoeg om het als een golf te lezen. */
const PER_KAMER = 0.07;
const PER_STUK = 0.015;
/** Het laatste meubel begint hoogstens zo laat, hoeveel er ook vallen. */
const LAATSTE = 0.6;
/** Seconden tot alles stilligt. */
export const valEinde = (laatste: number) => laatste + VAL + 0.05;

/** Herkent hetzelfde meubel op dezelfde plek over twee indelingen heen. */
export function valSleutel(s: Stuk): string {
  const r = (v: number) => Math.round(v * 100);
  return `${s.naam}|${r(s.x)}|${r(s.y)}|${r(s.z)}|${Math.round(s.rot * 100)}`;
}

/**
 * Het keukenblok is in de kit een rij losse modules (onderkasten, werkblad, spoelbak,
 * kookplaat, bovenkasten, dampkap, koelkastkolom; zie keuken() in plaatsing.ts). Los
 * vallend las dat als een keuken in tientallen stukjes: ze vallen als één blok.
 * Eiland, tafel, stoelen en lampen blijven eigen meubels.
 */
const KEUKENBLOK = /^keuken_(onderkast|ladekast|ovenkast|bovenkast|koelkastkolom|werkblad|spoelbak|kookplaat|dampkap)/;
const blokVan = (s: Stuk): string | null => (KEUKENBLOK.test(s.naam) ? `keukenblok|${s.kamer}` : null);

/**
 * Wanneer elk nieuw meubel begint te vallen. Kamer na kamer; binnen een kamer eerst
 * wat op de vloer staat (groot eerst), daarna wat erop staat, zodat niets landt op
 * iets dat er nog niet is. Een blok valt in zijn geheel zodra één stuk ervan nieuw is
 * (anders viel een halve keuken).
 *
 * `onderweg` geeft voor een meubel dat er al stond maar nog in de lucht hangt (je klikte
 * opnieuw tijdens een val) zijn vertrektijd ten opzichte van nu: dat valt gewoon verder,
 * in plaats van naar de vloer te springen of opnieuw van boven te beginnen.
 */
export function valVolgorde(
  stukken: Stuk[],
  vorig: ReadonlySet<string>,
  onderweg: (sleutel: string) => number | undefined = () => undefined,
): Map<Stuk, number> {
  // Eenheden: een blok, of één los meubel.
  const eenheden = new Map<string | Stuk, Stuk[]>();
  for (const s of stukken) {
    const sleutel = blokVan(s) ?? s;
    eenheden.set(sleutel, [...(eenheden.get(sleutel) ?? []), s]);
  }
  const uit = new Map<Stuk, number>();
  const nieuw: Stuk[][] = [];
  for (const st of eenheden.values()) {
    if (st.some((s) => !vorig.has(valSleutel(s)))) { nieuw.push(st); continue; }
    // Bestaand: valt het nog, dan verder met de vroegste vertrektijd van de eenheid (een blok blijft één blok).
    const t = st.map((s) => onderweg(valSleutel(s))).filter((x): x is number => x !== undefined);
    if (t.length) for (const s of st) uit.set(s, Math.min(...t));
  }
  const grootte = (s: Stuk) => s.top * (s.vak ? Math.abs((s.vak.x1 - s.vak.x0) * (s.vak.z1 - s.vak.z0)) : 0.1);
  const laagste = (st: Stuk[]) => Math.min(...st.map((s) => s.y));
  const som = (st: Stuk[]) => st.reduce((t, s) => t + grootte(s), 0);
  const kamers = [...new Set(nieuw.map((st) => st[0].kamer))];
  const rij: Array<{ st: Stuk[]; t: number }> = [];
  kamers.forEach((k, ki) => {
    nieuw
      .filter((st) => st[0].kamer === k)
      .sort((a, b) => laagste(a) - laagste(b) || som(b) - som(a))
      .forEach((st, j) => rij.push({ st, t: ki * PER_KAMER + j * PER_STUK }));
  });
  const max = Math.max(0, ...rij.map((r) => r.t));
  const k = max > LAATSTE - EERSTE ? (LAATSTE - EERSTE) / max : 1;
  for (const { st, t } of rij) for (const s of st) uit.set(s, EERSTE + t * k);
  return uit;
}

const GLSL_KOP = /* glsl */ `
uniform float uValT;
attribute vec4 aVal;
// Hoogte als deel van VAL_HOOGTE: valt versnellend, zoals iets dat losgelaten wordt, en
// staat stil op de vloer. Geen stuit.
float valHoogte(float p) {
  return 1.0 - p * p;
}
`;
// Vóór de val onzichtbaar klein (zoals Toestel3D), dan vallen.
const GLSL_VAL = /* glsl */ `
#include <begin_vertex>
if (aVal.w > ${(GEEN_VAL / 2).toFixed(1)}) {
  float valP = clamp((uValT - aVal.w) / ${VAL.toFixed(3)}, 0.0, 1.0);
  float valEr = uValT >= aVal.w ? 1.0 : 0.0001;
  vec3 valVoet = aVal.xyz;
  transformed = valVoet + (transformed - valVoet) * valEr;
  transformed.y += valHoogte(valP) * ${VAL_HOOGTE.toFixed(3)};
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
