import type { Material, Matrix4, Mesh, Object3D, Vector2, Vector4, WebGLProgramParametersWithUniforms, WebGLRenderer } from "three";

/*
  Soot on the furniture of the room that burned, on the furniture itself (Brent 01-12-2026).
  Before, a see-through dark box stood round each piece: it read as grey glass, not as soot.

  The interior merges its furniture per material class, so one piece cannot be tinted on its
  own. Instead the furniture materials (tagged `userData.meubel` by the interior and the attic
  clutter) get a world-space mask: inside the burnt room, on its storey, the colour goes to a
  matte black film, darkest at the top where the smoke layer stood. The patch is chained onto
  what the material already does (the drop, the wet clutter) and taken off again on unmount.
*/

export interface RoetUniforms {
  /** The burnt room: x0, z0, x1, z1 (world). */
  kamer: { value: Vector4 };
  /** The storey: floor height, ceiling height (world y). */
  y: { value: Vector2 };
  zicht: { value: number };
  /** World to the house's own frame (the rooms are in house coordinates; the house sits offset in the world). */
  huis: { value: Matrix4 };
}

const KOP = /* glsl */ `
uniform vec4 uRoetKamer;
uniform vec2 uRoetY;
uniform float uRoetZicht;
uniform mat4 uRoetHuis;
varying vec3 vRoetPos;
float roetHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float roetRuis(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(roetHash(i), roetHash(i + vec2(1.0, 0.0)), f.x), mix(roetHash(i + vec2(0.0, 1.0)), roetHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
`;

const KLEUR = /* glsl */ `
#include <map_fragment>
float roetW = 0.0;
if (uRoetZicht > 0.0) {
  vec2 ik = min(vRoetPos.xz - uRoetKamer.xy, uRoetKamer.zw - vRoetPos.xz);
  float binnen = smoothstep(-0.05, 0.12, min(ik.x, ik.y)) * step(uRoetY.x - 0.1, vRoetPos.y) * step(vRoetPos.y, uRoetY.y);
  float h = clamp((vRoetPos.y - uRoetY.x) / 1.3, 0.0, 1.0);
  // Fine grain only: coarse noise turned a wardrobe into marble.
  float n = roetRuis(vRoetPos.xz * 14.0 + vRoetPos.y * 9.0) * 0.6 + roetRuis(vRoetPos.xz * 31.0 - vRoetPos.y * 23.0) * 0.4;
  // The colour is mixed in linear space: 60 % soot still looks 70 % bright. Only above ~85 % does
  // it read as soot, so the low parts start there and the top goes almost black.
  roetW = clamp(binnen * uRoetZicht * mix(0.84, 0.97, h) * (0.95 + 0.06 * n), 0.0, 0.97);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.055, 0.05, 0.045), roetW);
}
`;

type Patch = (sh: WebGLProgramParametersWithUniforms, r: WebGLRenderer) => void;
interface Oud { obc: Patch; sleutel: () => string }
/** What was patched, to undo it. */
export type Geroet = Map<Material, Oud>;

/** Patches every tagged furniture material under `root` that is not patched yet; returns how many. */
export function roetBij(root: Object3D, u: RoetUniforms, gedaan: Map<Material, Oud>): number {
  let nieuw = 0;
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      if (!m?.userData?.meubel || gedaan.has(m)) continue;
      const obc = m.onBeforeCompile as Patch;
      const sleutel = m.customProgramCacheKey.bind(m);
      gedaan.set(m, { obc, sleutel });
      m.onBeforeCompile = (sh, r) => {
        obc.call(m, sh, r);
        sh.uniforms.uRoetKamer = u.kamer;
        sh.uniforms.uRoetY = u.y;
        sh.uniforms.uRoetZicht = u.zicht;
        sh.uniforms.uRoetHuis = u.huis;
        sh.vertexShader = "uniform mat4 uRoetHuis;\nvarying vec3 vRoetPos;\n" + sh.vertexShader.replace(
          "#include <project_vertex>",
          "#include <project_vertex>\n  vRoetPos = (uRoetHuis * modelMatrix * vec4(transformed, 1.0)).xyz;",
        );
        sh.fragmentShader = KOP + sh.fragmentShader
          .replace("#include <map_fragment>", KLEUR)
          // Soot is matte.
          .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, 1.0, roetW);");
      };
      m.customProgramCacheKey = () => `roet-${sleutel()}`;
      m.needsUpdate = true;
      nieuw++;
    }
  });
  return nieuw;
}

/** Takes the soot off again: the materials compile back to what they were. */
export function roetWeg(gedaan: Map<Material, Oud>) {
  for (const [m, { obc, sleutel }] of gedaan) {
    m.onBeforeCompile = obc;
    m.customProgramCacheKey = sleutel;
    m.needsUpdate = true;
  }
  gedaan.clear();
}
