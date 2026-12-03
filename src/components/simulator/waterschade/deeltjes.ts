import { AdditiveBlending, BufferAttribute, BufferGeometry, DoubleSide, NormalBlending, ShaderMaterial, Vector2, Vector3, Vector4 } from "three";
import { DEELTJE_FRAG, DEELTJE_VERT } from "./brandShaders";
import { REGEN_FRAG, REGEN_VERT } from "./shaders";

/*
  Particle streams shared by the causes that need them (fire, smoke and the jet for
  "bluswater"; drops and splashes for "dak"), and the rain of "overstroming" and "dak".
*/

type Uniforms = Record<string, { value: unknown }>;

/** A stream of camera-facing particles: `aantal` quads in one geometry, one draw call. */
export function maakStroom(aantal: number, soort: 0 | 1 | 2, u: Partial<Record<string, unknown>>) {
  const pos = new Float32Array(aantal * 12), zaad = new Float32Array(aantal * 16), idx = new Uint32Array(aantal * 6);
  const hoek = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
  for (let i = 0; i < aantal; i++) {
    const z = [i / aantal + Math.random() / aantal, Math.random(), Math.random(), Math.random()];
    for (let c = 0; c < 4; c++) {
      pos.set([hoek[c][0], hoek[c][1], 0], (i * 4 + c) * 3);
      zaad.set(z, (i * 4 + c) * 4);
    }
    idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("aZaad", new BufferAttribute(zaad, 4));
  geo.setIndex(new BufferAttribute(idx, 1));
  const uniforms: Uniforms = {
    uTijd: { value: 0 }, uDuur: { value: 1 }, uSterk: { value: 0 }, uBoog: { value: 0 }, uDraai: { value: 1 }, uBaan: { value: 0 },
    uBron: { value: new Vector3() }, uSpreid: { value: new Vector3() }, uSnel: { value: new Vector3() }, uRuis: { value: new Vector3() },
    uVersnel: { value: new Vector3() }, uDoel: { value: new Vector3() }, uMaat: { value: new Vector2(0.3, 0.3) },
    uSoort: { value: soort }, uZicht: { value: 1 }, uStoom: { value: 0 },
    uKleurA: { value: new Vector3(0.07, 0.065, 0.06) }, uKleurB: { value: new Vector3(0.3, 0.29, 0.28) },
  };
  for (const [k, v] of Object.entries(u)) uniforms[k] = { value: v };
  const mat = new ShaderMaterial({
    vertexShader: DEELTJE_VERT, fragmentShader: DEELTJE_FRAG, uniforms, transparent: true, depthWrite: false,
    blending: soort === 0 ? AdditiveBlending : NormalBlending,
  });
  return { geo, mat };
}

/**
 * Heavy rain over the house and a margin round it: one quad per streak, all in one plain
 * geometry (four corners per streak, each carrying the streak's seed), moved entirely in the
 * vertex shader. One draw call. `hoog` is where the streaks start.
 */
export function maakRegen(aantal: number, w: number, l: number, hoog: number) {
  const pos = new Float32Array(aantal * 12), uv = new Float32Array(aantal * 8), zaad = new Float32Array(aantal * 16);
  const idx = new Uint32Array(aantal * 6);
  const rand = 7;
  const hoek = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
  for (let i = 0; i < aantal; i++) {
    const z = [-rand + Math.random() * (w + rand * 2), -rand + Math.random() * (l + rand * 2 + 3), Math.random(), 0.8 + Math.random() * 0.4];
    for (let c = 0; c < 4; c++) {
      const v = i * 4 + c;
      pos.set([hoek[c][0], hoek[c][1], 0], v * 3);
      uv.set([hoek[c][0] + 0.5, hoek[c][1] + 0.5], v * 2);
      zaad.set(z, v * 4);
    }
    idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  geo.setAttribute("uv", new BufferAttribute(uv, 2));
  geo.setAttribute("aZaad", new BufferAttribute(zaad, 4));
  geo.setIndex(new BufferAttribute(idx, 1));
  const mat = new ShaderMaterial({
    // DoubleSide: the quad is stretched along the fall, which points down, so it is mirrored
    // and shows its back. Front-side only, every streak was culled.
    vertexShader: REGEN_VERT, fragmentShader: REGEN_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
    uniforms: {
      uTijd: { value: 0 }, uHoog: { value: hoog }, uDicht: { value: 0 }, uMasker: { value: 0 }, uPeil: { value: 0 }, uBreed: { value: 0.0035 },
      uHuis: { value: new Vector4(-0.3, -0.3, w + 0.3, l + 0.3) }, uWind: { value: new Vector2(0.6, 0.35) }, uZicht: { value: 1 },
    },
  });
  return { geo, mat, aantal };
}
