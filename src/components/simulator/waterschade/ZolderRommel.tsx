import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BoxGeometry, BufferGeometry, Color, CylinderGeometry, Float32BufferAttribute, Matrix4, MeshStandardMaterial, PlaneGeometry, ShaderMaterial, TorusGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { stapNaar, type WaterKaart } from "./plaatsing";
import type { RommelGroep, RommelStuk } from "./rommel";

/*
  The attic's stuff (rommel.ts), drawn, and soaking up the water once it gets there: the wet
  climbs up from the floor — far up a cardboard box, which goes dark and bulges at its foot, hardly
  on a plastic crate. When the water is gone ("no water standing any more") what stays is the
  damage: the bottom darker than the rest, with a brown tide line where the wet stopped.
*/

interface Props {
  groepen: RommelGroep[];
  kaart: WaterKaart;
  /** NatSchade's state, read per frame: how far the water has walked, and how much still stands. */
  front: { readonly current: number };
  toon: { readonly current: { zicht: number; water: number } };
  yf: number;
  reduced: boolean;
  /** The drying (DroogFilm): as it finishes, the boxes dry too. */
  droging?: { readonly current: { actief: boolean; droog: number } };
}

/** How each material takes the water: 1 = soaks (cardboard, fabric), 0 = stays dry (plastic). */
interface Soort { kleur: string; zuig: number; ruw: number; bol?: number }

type Deel = { geo: BufferGeometry; mat: Soort };

const TAPE = "#d8c8a2";

/** Box with its base on y = 0, centred in x and z. */
function blok(b: number, h: number, d: number, x = 0, y = 0, z = 0): BufferGeometry {
  return new BoxGeometry(b, h, d).translate(x, y + h / 2, z);
}

function delenVan(s: RommelStuk): Deel[] {
  const { b, d, h, kleur } = s;
  const karton: Soort = { kleur, zuig: 1, ruw: 0.92, bol: 0.05 };
  const tape: Soort = { kleur: TAPE, zuig: 0.35, ruw: 0.55 };
  switch (s.soort) {
    case "doos": {
      const naad = new Color(kleur).multiplyScalar(0.62).getStyle();
      return [
        { geo: blok(b, h, d), mat: karton },
        { geo: blok(b - 0.02, 0.004, 0.006, 0, h), mat: { kleur: naad, zuig: 1, ruw: 1 } },
        { geo: blok(b + 0.004, 0.003, 0.05, 0, h), mat: tape },
        // The tape runs down the two ends.
        { geo: blok(0.003, 0.11, 0.05, -b / 2, h - 0.11), mat: tape },
        { geo: blok(0.003, 0.11, 0.05, b / 2, h - 0.11), mat: tape },
      ];
    }
    case "opendoos": {
      const wand = 0.008, klep = d / 2 - 0.02;
      const delen: Deel[] = [
        { geo: blok(b, h, wand, 0, 0, -d / 2 + wand / 2), mat: karton },
        { geo: blok(b, h, wand, 0, 0, d / 2 - wand / 2), mat: karton },
        { geo: blok(wand, h, d, -b / 2 + wand / 2), mat: karton },
        { geo: blok(wand, h, d, b / 2 - wand / 2), mat: karton },
        { geo: blok(b, wand, d), mat: karton },
        // What's in it: books and a frame sticking out.
        { geo: blok(0.16, h - 0.04, 0.24, -0.12, 0, 0.02), mat: { kleur: "#4f6b5a", zuig: 0.8, ruw: 0.8 } },
        { geo: blok(0.05, h + 0.02, 0.22, 0.02, 0, -0.02), mat: { kleur: "#7d2f2b", zuig: 0.8, ruw: 0.8 } },
        { geo: blok(0.04, h + 0.1, 0.3, 0.12, 0, 0.0).rotateZ(-0.12), mat: { kleur: "#6b5139", zuig: 0.5, ruw: 0.6 } },
      ];
      // The two long flaps fold open outward.
      for (const kant of [-1, 1]) {
        const g = new BoxGeometry(b - 0.01, wand, klep).translate(0, 0, kant * klep / 2).rotateX(kant * 1.9).translate(0, h, kant * (d / 2));
        delen.push({ geo: g, mat: karton });
      }
      return delen;
    }
    case "bak": {
      const deksel = "#6f8aa0";
      return [
        { geo: blok(b - 0.03, h - 0.03, d - 0.03), mat: { kleur, zuig: 0.12, ruw: 0.45 } },
        { geo: blok(b, 0.035, d, 0, h - 0.035), mat: { kleur: deksel, zuig: 0.12, ruw: 0.4 } },
        { geo: blok(b - 0.05, 0.012, d - 0.05, 0, h), mat: { kleur: deksel, zuig: 0.12, ruw: 0.4 } },
      ];
    }
    case "koffer": {
      const riem = "#2a2420";
      return [
        { geo: blok(b, h, d), mat: { kleur, zuig: 0.55, ruw: 0.7 } },
        { geo: blok(0.04, h + 0.006, d + 0.006, -b * 0.25, -0.003), mat: { kleur: riem, zuig: 0.6, ruw: 0.6 } },
        { geo: blok(0.04, h + 0.006, d + 0.006, b * 0.25, -0.003), mat: { kleur: riem, zuig: 0.6, ruw: 0.6 } },
        { geo: new TorusGeometry(0.05, 0.012, 6, 12, Math.PI).translate(0, h * 0.5, d / 2 + 0.005).rotateX(0), mat: { kleur: riem, zuig: 0, ruw: 0.5 } },
      ];
    }
    case "tapijt": {
      const r = h / 2;
      return [
        { geo: new CylinderGeometry(r, r, b, 22).rotateZ(Math.PI / 2).translate(0, r, 0), mat: { kleur, zuig: 1, ruw: 0.95 } },
        // The rolled-up ends show the lighter back and the fringe.
        { geo: new CylinderGeometry(r * 0.94, r * 0.94, b + 0.03, 22).rotateZ(Math.PI / 2).translate(0, r, 0), mat: { kleur: "#d7c39b", zuig: 1, ruw: 0.95 } },
        { geo: new CylinderGeometry(r * 0.25, r * 0.25, b + 0.035, 10).rotateZ(Math.PI / 2).translate(0, r, 0), mat: { kleur: "#6d2c22", zuig: 1, ruw: 0.95 } },
      ];
    }
    case "matras": {
      // An old mattress, lying flat: it drinks the water all the way through.
      const bies = "#b9b2a2";
      return [
        { geo: blok(b, h, d), mat: { kleur, zuig: 1, ruw: 0.95 } },
        { geo: blok(b + 0.008, 0.014, d + 0.008, 0, h - 0.02), mat: { kleur: bies, zuig: 1, ruw: 0.9 } },
        { geo: blok(b + 0.008, 0.014, d + 0.008, 0, 0.01), mat: { kleur: bies, zuig: 1, ruw: 0.9 } },
        ...[-0.6, -0.2, 0.2, 0.6].flatMap((x) => [-0.22, 0.22].map((z) => ({ geo: blok(0.03, 0.006, 0.03, x * b / 1.9 * 1.4, h, z), mat: { kleur: bies, zuig: 1, ruw: 0.9 } }))),
      ];
    }
    case "rek": {
      // A grey metal shelving unit; the boxes on it are pieces of their own.
      const staal: Soort = { kleur, zuig: 0.15, ruw: 0.5 };
      const ib = b / 2 - 0.015, id = d / 2 - 0.015;
      return [
        ...[[-ib, -id], [ib, -id], [-ib, id], [ib, id]].map(([x, z]) => ({ geo: blok(0.03, h, 0.03, x, 0, z), mat: staal })),
        ...[0.03, 0.53, 1.03, 1.52].map((y) => ({ geo: blok(b, 0.025, d, 0, y), mat: { kleur: "#9aa0a6", zuig: 0.15, ruw: 0.55 } })),
      ];
    }
    case "kast": {
      // An old chest of drawers, put away up here.
      const front = new Color(kleur).multiplyScalar(1.18).getStyle();
      const hout: Soort = { kleur, zuig: 0.6, ruw: 0.65 };
      return [
        { geo: blok(b, h - 0.08, d, 0, 0.08), mat: hout },
        ...[[-b / 2 + 0.04, -d / 2 + 0.04], [b / 2 - 0.04, -d / 2 + 0.04], [-b / 2 + 0.04, d / 2 - 0.04], [b / 2 - 0.04, d / 2 - 0.04]].map(([x, z]) => ({ geo: blok(0.05, 0.08, 0.05, x, 0, z), mat: hout })),
        ...[0, 1, 2].map((i) => ({ geo: blok(b - 0.06, (h - 0.14) / 3 - 0.025, 0.012, 0, 0.11 + i * ((h - 0.14) / 3), d / 2), mat: { kleur: front, zuig: 0.6, ruw: 0.6 } })),
        ...[0, 1, 2].map((i) => ({ geo: blok(0.12, 0.018, 0.02, 0, 0.11 + (i + 0.5) * ((h - 0.14) / 3) - 0.02, d / 2 + 0.012), mat: { kleur: "#b08d4a", zuig: 0, ruw: 0.35 } })),
      ];
    }
    case "lamp": {
      // A standard lamp with a pleated shade, a bit askew.
      const kap = "#e8dcc0";
      return [
        { geo: new CylinderGeometry(0.13, 0.15, 0.03, 18).translate(0, 0.015, 0), mat: { kleur, zuig: 0, ruw: 0.4 } },
        { geo: new CylinderGeometry(0.012, 0.012, h - 0.28, 8).translate(0, (h - 0.28) / 2 + 0.03, 0), mat: { kleur, zuig: 0, ruw: 0.4 } },
        { geo: new CylinderGeometry(0.12, b / 2, 0.28, 16, 1, true).rotateZ(0.12).translate(0.03, h - 0.14, 0), mat: { kleur: kap, zuig: 0.5, ruw: 0.9 } },
      ];
    }
    case "stoel": {
      const hout: Soort = { kleur, zuig: 0.6, ruw: 0.7 };
      const zit = 0.45, poot = 0.035, ib = b / 2 - poot / 2, id = d / 2 - poot / 2;
      return [
        ...[[-ib, -id], [ib, -id], [-ib, id], [ib, id]].map(([x, z]) => ({ geo: blok(poot, zit, poot, x, 0, z), mat: hout })),
        { geo: blok(b, 0.04, d, 0, zit), mat: { kleur: "#8a6844", zuig: 0.6, ruw: 0.75 } },
        { geo: blok(poot, h - zit, poot, -ib, zit, -id), mat: hout },
        { geo: blok(poot, h - zit, poot, ib, zit, -id), mat: hout },
        { geo: blok(b - 0.02, 0.11, 0.022, 0, h - 0.16, -id), mat: hout },
        { geo: blok(b - 0.02, 0.05, 0.022, 0, zit + 0.17, -id), mat: hout },
      ];
    }
  }
}

/** Material that soaks: darker and glossier from the floor up to the wet line, a tide line on top. */

/*
  Everything in one mesh: all pieces merged into one geometry with one material, so the attic's
  thirty-odd pieces cost one draw call instead of ~150 (a mesh per part, a material per colour).
  Per vertex it carries its colour, how it takes water (aSoort: soaks, bulges, roughness), which
  piece it belongs to (aStuk: an index into the uNat / uLijn arrays) and its height above that
  piece's foot (aHoog, for the bulge).
*/
const MAX_STUKKEN = 48;

function samengevoegd(groepen: RommelGroep[], yf: number): { geo: BufferGeometry; stukken: RommelStuk[] } {
  const stukken = groepen.flatMap((g) => g.stukken).slice(0, MAX_STUKKEN);
  const delen: BufferGeometry[] = [];
  const m = new Matrix4();
  const kleur = new Color();
  stukken.forEach((s, i) => {
    m.makeRotationY(s.rot).setPosition(s.x, yf + s.y, s.z);
    for (const d of delenVan(s)) {
      const g = d.geo.index ? d.geo.toNonIndexed() : d.geo;
      if (g !== d.geo) d.geo.dispose();
      g.deleteAttribute("uv");
      const n = g.attributes.position.count;
      const hoog = new Float32Array(n);
      for (let v = 0; v < n; v++) hoog[v] = g.attributes.position.getY(v);
      g.applyMatrix4(m);
      kleur.set(d.mat.kleur);
      const kleuren = new Float32Array(n * 3), soort = new Float32Array(n * 3), stuk = new Float32Array(n), midden = new Float32Array(n * 2);
      for (let v = 0; v < n; v++) {
        kleuren.set([kleur.r, kleur.g, kleur.b], v * 3);
        soort.set([d.mat.zuig, d.mat.bol ?? 0, d.mat.ruw], v * 3);
        stuk[v] = i;
        midden.set([s.x, s.z], v * 2);
      }
      g.setAttribute("color", new Float32BufferAttribute(kleuren, 3));
      g.setAttribute("aSoort", new Float32BufferAttribute(soort, 3));
      g.setAttribute("aStuk", new Float32BufferAttribute(stuk, 1));
      g.setAttribute("aHoog", new Float32BufferAttribute(hoog, 1));
      g.setAttribute("aMidden", new Float32BufferAttribute(midden, 2));
      delen.push(g);
    }
  });
  const geo = mergeGeometries(delen, false) ?? new BufferGeometry();
  delen.forEach((g) => g.dispose());
  geo.computeBoundingSphere();
  return { geo, stukken };
}

/** The soaking material: darker and glossier from the floor up to the wet line, a tide line on top. */
function natMateriaal(u: { uNat: { value: number[] }; uLijn: { value: number[] }; uVloer: { value: number }; uDroog: { value: number }; uWeg: { value: number } }): MeshStandardMaterial {
  const m = new MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 });
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", `#include <common>
        #define N ${MAX_STUKKEN}
        uniform float uNat[N], uLijn[N];
        attribute vec3 aSoort;
        attribute float aStuk, aHoog;
        attribute vec2 aMidden;
        varying vec3 vRommel, vSoort;
        varying float vNat, vLijn;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        int stuk = int(aStuk + 0.5);
        vNat = uNat[stuk];
        vLijn = uLijn[stuk];
        vSoort = aSoort;
        // A soaked box sags open at its foot.
        transformed.xz = aMidden + (transformed.xz - aMidden) * (1.0 + vNat * aSoort.x * aSoort.y * (1.0 - smoothstep(0.0, vLijn + 0.06, aHoog)));`)
      .replace("#include <project_vertex>", "#include <project_vertex>\nvRommel = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
        uniform float uVloer, uDroog, uWeg;
        varying vec3 vRommel, vSoort;
        varying float vNat, vLijn;`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        float hY = vRommel.y - uVloer;
        // The line wanders a little, as wet does in cardboard.
        float golf = sin(vRommel.x * 21.0 + vRommel.z * 15.0) * 0.012 + sin(vRommel.x * 57.0 - vRommel.z * 41.0) * 0.006;
        float lijn = (vLijn + golf) * vNat;
        float er = step(0.002, vNat * vLijn);
        float natHier = (1.0 - smoothstep(lijn - 0.015, lijn + 0.008, hY)) * er * (1.0 - uWeg);
        float rand = exp(-pow((hY - lijn) / 0.011, 2.0)) * er * (1.0 - uWeg);
        vec3 donker = diffuseColor.rgb * mix(0.48, 0.62, uDroog);
        diffuseColor.rgb = mix(diffuseColor.rgb, donker, natHier * vSoort.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.5 + vec3(0.06, 0.035, 0.0), rand * (0.3 + 0.65 * uDroog) * max(vSoort.x, 0.4));`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
        roughnessFactor = mix(vSoort.z, 0.42, natHier * (1.0 - uDroog) * max(vSoort.x, 0.5));`);
  };
  m.customProgramCacheKey = () => "zolder-rommel-v3";
  // Furniture for the soot of a fire (roetOpMeubels).
  m.userData.meubel = true;
  return m;
}

/* The contact shadows of all groups, one mesh: a soft rectangle per group. */
const SCHADUW_VERT = /* glsl */ `
  attribute vec2 aMaat;
  varying vec2 vUv, vMaat;
  void main() {
    vUv = uv;
    vMaat = aMaat;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const SCHADUW_FRAG = /* glsl */ `
  varying vec2 vUv, vMaat;
  void main() {
    vec2 p = abs(vUv - 0.5) * vMaat;
    vec2 q = max(p - (vMaat * 0.5 - 0.16), 0.0);
    float a = 1.0 - smoothstep(0.0, 0.16, length(q));
    gl_FragColor = vec4(0.06, 0.05, 0.04, a * 0.3);
  }
`;

function schaduwGeo(groepen: RommelGroep[], yf: number): BufferGeometry {
  const delen = groepen.map((g) => {
    const b = g.vak.x1 - g.vak.x0 + 0.3, d = g.vak.z1 - g.vak.z0 + 0.3;
    const p = new PlaneGeometry(b, d).rotateX(-Math.PI / 2).translate((g.vak.x0 + g.vak.x1) / 2, yf + 0.003, (g.vak.z0 + g.vak.z1) / 2);
    p.setAttribute("aMaat", new Float32BufferAttribute(new Float32Array(p.attributes.position.count * 2).map((_, i) => (i % 2 === 0 ? b : d)), 2));
    return p;
  });
  const geo = mergeGeometries(delen, false) ?? new BufferGeometry();
  delen.forEach((g) => g.dispose());
  return geo;
}

export default function ZolderRommel({ groepen, kaart, front, toon, yf, reduced, droging }: Props) {
  const invalidate = useThree((s) => s.invalidate);

  const bouw = useMemo(() => {
    const { geo, stukken } = samengevoegd(groepen, yf);
    const u = {
      uNat: { value: new Array<number>(MAX_STUKKEN).fill(0) },
      uLijn: { value: Array.from({ length: MAX_STUKKEN }, (_, i) => stukken[i]?.lijn ?? 0) },
      uVloer: { value: yf },
      uDroog: { value: 0 },
      uWeg: { value: 0 },
    };
    // Where the water must come before a piece gets wet: the nearest cell of its footprint.
    const drempel = stukken.map((s) => {
      if (s.lijn <= 0) return Infinity;
      let min = Infinity;
      const r = Math.max(s.b, s.d) / 2 + 0.05, c = kaart.cel;
      for (let z = s.z - r; z <= s.z + r; z += c) for (let x = s.x - r; x <= s.x + r; x += c) {
        const i = Math.floor(x / c), j = Math.floor(z / c);
        if (i < 0 || j < 0 || i >= kaart.nx || j >= kaart.nz) continue;
        min = Math.min(min, kaart.afstand[j * kaart.nx + i]);
      }
      return min;
    });
    return { geo, u, mat: natMateriaal(u), drempel, nat: new Float32Array(stukken.length) };
  }, [groepen, kaart, yf]);
  useEffect(() => () => { bouw.geo.dispose(); bouw.mat.dispose(); }, [bouw]);

  const schaduw = useMemo(() => ({
    geo: schaduwGeo(groepen, yf),
    mat: new ShaderMaterial({ vertexShader: SCHADUW_VERT, fragmentShader: SCHADUW_FRAG, transparent: true, depthWrite: false }),
  }), [groepen, yf]);
  useEffect(() => () => { schaduw.geo.dispose(); schaduw.mat.dispose(); }, [schaduw]);

  const droog = useRef(0);
  useFrame((_, delta) => {
    const r = toon.current;
    let beweegt = false;
    // Once the water is gone, what it left: lighter than wet, with the tide line drawn.
    const nu = stapNaar(droog.current, 1 - r.water, delta, 2.6, reduced);
    if (nu !== droog.current) beweegt = true;
    droog.current = nu;
    bouw.u.uDroog.value = nu;
    const weg = droging?.current.actief ? droging.current.droog : 0;
    if (bouw.u.uWeg.value !== weg) { bouw.u.uWeg.value = weg; beweegt = true; }
    const { drempel, nat } = bouw;
    const uNat = bouw.u.uNat.value;
    for (let i = 0; i < nat.length; i++) {
      const doel = r.zicht > 0.5 && front.current >= drempel[i] ? 1 : 0;
      // Cardboard drinks slowly: the wet line takes a few seconds to climb.
      const n = stapNaar(nat[i], doel, delta, doel ? 3.2 : 1.2, reduced);
      if (n !== nat[i]) beweegt = true;
      nat[i] = n;
      uNat[i] = n * n * (3 - 2 * n);
    }
    if (beweegt) invalidate();
  });

  return (
    <>
      <mesh geometry={schaduw.geo} material={schaduw.mat} renderOrder={1} />
      <mesh geometry={bouw.geo} material={bouw.mat} receiveShadow />
    </>
  );
}
