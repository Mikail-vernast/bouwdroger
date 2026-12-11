import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { BufferGeometry, Color, DoubleSide, Float32BufferAttribute, type Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, ShaderMaterial, SRGBColorSpace, TextureLoader, Vector3, Vector4 } from "three";
import { INTERIEUR } from "@/huis3d/3d/bestanden";
import { PLANK_BREED, PLANK_LANG, PLANK_EIND, type Bol } from "./losseStukken";

/*
  The floor buckling (losseStukken.ts kiesBol): four planks that swelled, pushed against each
  other and rose off the subfloor in one ridge along their length — the floor itself, not boards
  lying on it. Drawn as the planks of the floor below (same texture, same world UV, same tint),
  each its own strip so the seams open as they bend, with the dark subfloor showing in the gaps.
  Where it lies flat it is the floor; the stain overlay leaves the raised part to it (uBol).
*/

/** The ridge's height at (x, z), 0..1 of its full height: a tent across, easing in and out along. */
export function bolVorm(b: Bol, x: number, z: number): number {
  const t = 1 - Math.abs(x - b.xc) / b.half;
  if (t <= 0) return 0;
  const s = (a: number, c: number, v: number) => { const u = Math.min(1, Math.max(0, (v - a) / (c - a))); return u * u * (3 - 2 * u); };
  return t * s(b.z0, b.z0 + 0.7, z) * (1 - s(b.z1 - 0.7, b.z1, z));
}

const VOEG = 0.0015; // half the gap that opens between two planks
const STAP = 0.1;    // vertices along a plank
const OVER = 4;      // segments across a plank
const NOK = 0.006;   // half the gap at the crest: the two middle planks part where they meet
const DIK = 0.016;   // plank thickness: the dark edge a raised plank shows

/** The planks over the ridge's footprint, split at their own end joints, as strips. */
function bolGeo(b: Bol): { geo: BufferGeometry; basis: Float32Array; kleurBasis: Float32Array; rok: Float32Array } {
  const pos: number[] = [], uv: number[] = [], kleur: number[] = [], idx: number[] = [];
  // Per vertex: 0 on the plank's face, 1 the top and 2 the bottom of its edge (thickness).
  const rok: number[] = [];
  const c0 = Math.round((b.xc - b.half) / PLANK_BREED), c1 = Math.round((b.xc + b.half) / PLANK_BREED);
  for (let c = c0; c < c1; c++) {
    const e = PLANK_EIND[((c % 6) + 6) % 6];
    const nok = (x: number) => Math.abs(x - b.xc) < 1e-6;
    const x0 = c * PLANK_BREED + (nok(c * PLANK_BREED) ? NOK : VOEG), x1 = (c + 1) * PLANK_BREED - (nok((c + 1) * PLANK_BREED) ? NOK : VOEG);
    // The plank pieces within z0..z1: cut at the end joints.
    const snedes = [b.z0];
    for (let n = Math.ceil((b.z0 - e) / PLANK_LANG); e + n * PLANK_LANG < b.z1; n++) snedes.push(e + n * PLANK_LANG);
    snedes.push(b.z1);
    for (let s = 0; s + 1 < snedes.length; s++) {
      const za = snedes[s] + (s > 0 ? VOEG : 0), zb = snedes[s + 1] - (s + 2 < snedes.length ? VOEG : 0);
      if (zb - za < 0.05) continue;
      const nz = Math.max(1, Math.ceil((zb - za) / STAP));
      const start = pos.length / 3;
      // A darker plank here and there, and the ends that drew the water in.
      const plankTint = 0.85 + 0.15 * Math.abs(Math.sin(c * 12.9898 + s * 78.233));
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= OVER; i++) {
        const x = x0 + ((x1 - x0) * i) / OVER, z = za + ((zb - za) * j) / nz;
        pos.push(x, 0, z);
        uv.push(x / 1.2, z / 2.0);
        const eind = Math.min(z - za, zb - z);
        // Mottled like the stain around it, the end grain grey-black.
        const vlek = 0.82 + 0.18 * Math.sin(x * 7.1 + z * 3.3) * Math.sin(z * 5.7 - x * 2.1);
        const d = plankTint * vlek * (0.35 + 0.65 * Math.min(1, eind / 0.1));
        kleur.push(d * 0.96, d * 0.93, d * 0.9);
        rok.push(0);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < OVER; i++) {
        const a = start + j * (OVER + 1) + i, bb = a + 1, cc = a + OVER + 1, dd = cc + 1;
        idx.push(a, cc, bb, bb, cc, dd);
      }
      // The plank's long edges: once it lifts, its thickness shows as a dark band of wood.
      for (const xr of [x0, x1]) {
        const r0 = pos.length / 3;
        for (let j = 0; j <= nz; j++) {
          const z = za + ((zb - za) * j) / nz;
          pos.push(xr, 0, z, xr, 0, z);
          uv.push(xr / 1.2, z / 2.0, xr / 1.2 + 0.01, z / 2.0);
          kleur.push(0.42, 0.36, 0.3, 0.22, 0.19, 0.16);
          rok.push(1, 2);
        }
        for (let j = 0; j < nz; j++) {
          const a = r0 + j * 2, bb = a + 1, cc = a + 2, dd = a + 3;
          idx.push(a, bb, cc, cc, bb, dd);
        }
      }
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geo.setAttribute("color", new Float32BufferAttribute(kleur, 3));
  geo.setIndex(idx);
  return { geo, basis: new Float32Array(pos), kleurBasis: new Float32Array(kleur), rok: new Float32Array(rok) };
}

const ONDER_FRAG = /* glsl */ `
uniform vec4 uBol; uniform float uZicht, uH;
varying vec3 vW;
void main() {
  // Only under the raised part: where the planks lie flat they are the floor, no gap to see.
  float t = 1.0 - abs(vW.x - uBol.x) / uBol.y;
  float langs = smoothstep(uBol.z, uBol.z + 0.7, vW.z) * (1.0 - smoothstep(uBol.w - 0.7, uBol.w, vW.z));
  if (t <= 0.0 || uH * t * langs < 0.0025) discard;
  gl_FragColor = vec4(0.035, 0.028, 0.022, 0.95 * uZicht);
}`;
const ONDER_VERT = /* glsl */ `
varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

interface Props {
  bol: Bol;
  yf: number;
  /** The floor's tint in this room (Interieur: vloerTint), so the planks are the same planks. */
  tint: string;
  /** NatSchade's state per frame: how far it buckled (0..1) and how visible the damage is. */
  stand: { readonly current: { op: number; zicht: number } };
  /** Towards the sun (world), as the stain shader gets it. */
  zon: Vector3;
}

export default function BolVloer({ bol, yf, tint, stand, zon }: Props) {
  const tex = useLoader(TextureLoader, INTERIEUR.tex.planken);
  const mat = useMemo(() => {
    const t = tex.clone();
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 4;
    t.needsUpdate = true;
    // Soaked and dried wood: a shade greyer, duller than the finish around it.
    return new MeshStandardMaterial({ map: t, vertexColors: true, color: new Color(tint).multiplyScalar(0.5), roughness: 0.85, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  }, [tex, tint]);
  const onder = useMemo(() => new ShaderMaterial({
    vertexShader: ONDER_VERT, fragmentShader: ONDER_FRAG, transparent: true, depthWrite: false,
    uniforms: { uBol: { value: new Vector4(bol.xc, bol.half, bol.z0, bol.z1) }, uZicht: { value: 0 }, uH: { value: 0 } },
  }), [bol]);
  const { geo, basis, kleurBasis, rok } = useMemo(() => bolGeo(bol), [bol]);
  const onderGeo = useMemo(() => new PlaneGeometry(bol.half * 2, bol.z1 - bol.z0), [bol]);
  useEffect(() => () => { mat.map?.dispose(); mat.dispose(); onder.dispose(); geo.dispose(); onderGeo.dispose(); }, [mat, onder, geo, onderGeo]);

  const mesh = useRef<Mesh>(null);
  const gat = useRef<Mesh>(null);
  const was = useRef(-1);
  useFrame(() => {
    const { op, zicht } = stand.current;
    const zie = zicht > 0.01 && op > 0.001;
    if (mesh.current) mesh.current.visible = zie;
    if (gat.current) gat.current.visible = zie;
    onder.uniforms.uZicht.value = zicht;
    onder.uniforms.uH.value = bol.hoog * op;
    const sleutel = op + zon.x * 7 + zon.z * 13;
    if (!zie || Math.abs(sleutel - was.current) < 1e-4) return;
    was.current = sleutel;
    // The scene's light is soft: a tilted board hardly changes. Shade each flank against the sun
    // ourselves (as the stain shader does), so the ridge reads: one side lit, the other in shadow.
    const L = zon.clone().normalize();
    const plat = Math.max(0.2, L.y);
    const kl = geo.getAttribute("color");
    const p = geo.getAttribute("position");
    for (let i = 0; i < p.count; i++) {
      const x = basis[i * 3], z = basis[i * 3 + 2];
      const h = bolVorm(bol, x, z) * bol.hoog * op;
      p.setY(i, rok[i] === 2 ? h - DIK : h);
      if (rok[i] !== 0) continue;
      // The slope here, from the shape (finite difference), and how it faces the sun vs flat floor.
      const dx = (bolVorm(bol, x + 0.01, z) - bolVorm(bol, x - 0.01, z)) / 0.02 * bol.hoog * op;
      const dz = (bolVorm(bol, x, z + 0.01) - bolVorm(bol, x, z - 0.01)) / 0.02 * bol.hoog * op;
      const n = new Vector3(-dx, 1, -dz).normalize();
      const f = Math.min(1.9, Math.max(0.3, 1 + (n.dot(L) / plat - 1) * 3.5));
      kl.setXYZ(i, kleurBasis[i * 3] * f, kleurBasis[i * 3 + 1] * f, kleurBasis[i * 3 + 2] * f);
    }
    kl.needsUpdate = true;
    p.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  });

  return (
    <>
      <mesh ref={gat} geometry={onderGeo} material={onder} rotation={[-Math.PI / 2, 0, 0]} position={[bol.xc, yf + 0.0062, (bol.z0 + bol.z1) / 2]} renderOrder={1} visible={false} />
      <mesh ref={mesh} geometry={geo} material={mat} position={[0, yf + 0.0052, 0]} castShadow receiveShadow visible={false} />
    </>
  );
}
