import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CylinderGeometry, type Group, type InstancedMesh,
  type Light, type Mesh, MeshStandardMaterial, type PointLight, NormalBlending, Object3D, ShaderMaterial, Vector2, Vector3, Vector4,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import type { Gevel, Raam, Wand } from "@/huis3d/woning";
import { H, HC, T } from "@/huis3d/maten";
import { BLUS_EIND, blusTijdlijn, brandPlek, raamMidden, rijstrookZ } from "./plaatsing";
import { VLAK_VERT, WERELD_VERT } from "./shaders";
import {
  BRAND_VLOER_FRAG, DEELTJE_FRAG, DEELTJE_VERT, DOOS_VERT, GEVEL_ROET_FRAG, MEUBEL_ROET_FRAG, RAAM_FRAG, ROET_MUUR_FRAG, SCHADUW_FRAG,
} from "./brandShaders";

/*
  "Bluswater": a fire, the fire brigade, and what fire and water leave behind.

  The house is closed. Fire glows behind a ground-floor window, breaks it, flames lick out and
  black smoke climbs the facade, leaving a soot plume. A fire engine comes down the street with
  its blue lights, stops in front of the house and puts the fire out with the monitor on its
  roof: the flames shrink, the smoke turns to steam. Then the page opens the ground floor: soot
  from the ceiling down (blackest in the room that burned, with the V of the fire on its walls),
  a charred floor with dying embers, sooty furniture, and the extinguishing water standing
  everywhere. The engine drives off.

  Everything comes from code: particles in one geometry per stream, moved in the vertex shader;
  the engine from boxes and cylinders, merged per material.
*/

interface Props { reduced: boolean }

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
const GEVEL_VAN: Record<Wand, Gevel> = { achter: "achter", voor: "voor", links: "links", rechts: "zij" };

type Uniforms = Record<string, { value: unknown }>;

/** A stream of camera-facing particles: `aantal` quads in one geometry, one draw call. */
function maakStroom(aantal: number, soort: 0 | 1 | 2, u: Partial<Record<string, unknown>>) {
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

/** The fire engine, front towards +x, standing on y = 0: merged boxes and cylinders per material. */
function bouwWagen() {
  const delen: Record<string, BufferGeometry[]> = { rood: [], wit: [], geel: [], glas: [], zwart: [], metaal: [], blauwA: [], blauwB: [], lamp: [] };
  const blok = (mat: string, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) =>
    delen[mat].push(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const wiel = (mat: string, x: number, z: number, r: number, b: number) =>
    delen[mat].push(new CylinderGeometry(r, r, b, 18).rotateX(Math.PI / 2).translate(x, 0.5, z));
  const B = 2.45, b = B / 2;
  blok("zwart", -3.8, 3.8, 0.42, 0.78, -1.1, 1.1);
  blok("rood", -3.8, 1.55, 0.75, 3.05, -b, b);
  blok("rood", 1.6, 3.8, 0.75, 2.85, -b, b);
  blok("glas", 3.79, 3.83, 1.75, 2.62, -1.06, 1.06);
  for (const s of [-1, 1]) {
    blok("glas", 2.3, 3.6, 1.8, 2.6, s > 0 ? b : -b - 0.02, s > 0 ? b + 0.02 : -b);
    blok("wit", -3.81, 3.81, 1.22, 1.38, s > 0 ? b - 0.01 : -b - 0.012, s > 0 ? b + 0.012 : -b + 0.01);
    blok("geel", -3.81, 3.81, 1.38, 1.48, s > 0 ? b - 0.01 : -b - 0.012, s > 0 ? b + 0.012 : -b + 0.01);
    // Roller shutters on the body: grey seams.
    for (let x = -3.35; x < 1.3; x += 1.15) blok("metaal", x - 0.025, x + 0.025, 0.9, 2.95, s > 0 ? b : -b - 0.014, s > 0 ? b + 0.014 : -b);
    blok("lamp", 3.8, 3.84, 0.95, 1.15, s * 0.75 - 0.15, s * 0.75 + 0.15);
    blok(s > 0 ? "blauwA" : "blauwB", -3.86, -3.8, 2.75, 2.95, s * 0.9 - 0.2, s * 0.9 + 0.2);
  }
  blok("zwart", 3.8, 3.96, 0.42, 0.8, -1.15, 1.15);
  for (const x of [2.65, -1.55, -2.75]) for (const z of [-0.98, 0.98]) { wiel("zwart", x, z, 0.5, 0.36); wiel("metaal", x, z * 1.02, 0.24, 0.36); }
  // The ladder on the roof.
  for (const z of [-0.45, 0.45]) blok("metaal", -3.6, 2.7, 3.12, 3.22, z - 0.04, z + 0.04);
  for (let x = -3.45; x < 2.6; x += 0.36) blok("metaal", x - 0.02, x + 0.02, 3.13, 3.2, -0.45, 0.45);
  for (const x of [-3.0, 1.2]) blok("metaal", x - 0.15, x + 0.15, 3.05, 3.13, -0.5, 0.5);
  // Light bar on the cab: two halves that flash in turn.
  blok("blauwA", 2.7, 3.35, 2.85, 3.0, -0.95, -0.05);
  blok("blauwB", 2.7, 3.35, 2.85, 3.0, 0.05, 0.95);
  const geos: Record<string, BufferGeometry> = {};
  for (const [k, lijst] of Object.entries(delen)) {
    geos[k] = mergeGeometries(lijst.map((g) => g.index ? g.toNonIndexed() : g));
    lijst.forEach((g) => g.dispose());
  }
  const mats: Record<string, MeshStandardMaterial> = {
    rood: new MeshStandardMaterial({ color: "#c0151b", roughness: 0.42, metalness: 0.15 }),
    wit: new MeshStandardMaterial({ color: "#f4f4f2", roughness: 0.5 }),
    geel: new MeshStandardMaterial({ color: "#f2d21b", roughness: 0.5, emissive: "#3a3000" }),
    glas: new MeshStandardMaterial({ color: "#1b232c", roughness: 0.12, metalness: 0.4 }),
    zwart: new MeshStandardMaterial({ color: "#191919", roughness: 0.85 }),
    metaal: new MeshStandardMaterial({ color: "#b8bdc3", roughness: 0.35, metalness: 0.7 }),
    blauwA: new MeshStandardMaterial({ color: "#1d3fd6", emissive: "#3a6bff", emissiveIntensity: 0 }),
    blauwB: new MeshStandardMaterial({ color: "#1d3fd6", emissive: "#3a6bff", emissiveIntensity: 0 }),
    lamp: new MeshStandardMaterial({ color: "#fffbe8", emissive: "#fff6d0", emissiveIntensity: 1.2 }),
  };
  // Transparent (at full opacity): only then does renderOrder put it after the street's foreground
  // plate, which is transparent and has no depth test. Opaque, the lamp post was painted over it.
  for (const m of Object.values(mats)) m.transparent = true;
  return { geos, mats };
}

export default function BluswaterEffect({ reduced }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const setDpr = useThree((st) => st.setDpr);
  const dpr = useThree((st) => st.viewport.dpr);
  const { w, l, yf } = huis;

  const plek = useMemo(() => brandPlek(huis.kamers, huis.ramen, w, l), [huis.kamers, huis.ramen, w, l]);
  const laag = useMemo(() => budget3D() !== "meteen" || gl.domElement.clientWidth < 700, [gl]);

  /*
    The window the fire shows in: its centre on the outer face of the facade, the way out of it
    (normal) and along it (tangent). No window in view: the front door's spot on the front.
  */
  const venster = useMemo(() => (r: Raam | null) => {
    const gevel: Gevel = r?.gevel ?? "voor";
    const nrm = gevel === "zij" ? new Vector3(1, 0, 0) : new Vector3(0, 0, 1);
    const langs = gevel === "zij" ? new Vector3(0, 0, 1) : new Vector3(1, 0, 0);
    const [x, z] = r ? raamMidden(r, w, l, T) : [w / 2, l + T];
    const breed = r ? r.tot - r.van : 1.2;
    const onder = r ? r.onder : 0.9, boven = r ? r.boven : 2.1;
    return { gevel, nrm, langs, x, z, breed, onder, boven, midden: new Vector3(x, yf + (onder + boven) / 2, z) };
  }, [w, l, yf]);
  /** The main window (the jet aims there) and every burning window of the room (flames from each). */
  const raam = useMemo(() => venster(plek?.raam ?? null), [venster, plek]);
  const vensters = useMemo(() => (plek?.ramen.length ? plek.ramen : [plek?.raam ?? null]).map(venster), [venster, plek]);

  /* ── the streams: flames, smoke, the jet, its splash, steam inside ── */
  const wagenZ = useMemo(() => rijstrookZ(huis.woning, l), [huis.woning, l]);
  /** Where the engine stops (x of its middle) and where its monitor sits then. */
  const stop = useMemo(() => {
    const x = raam.gevel === "zij" ? w + 3.5 : Math.min(Math.max(raam.x + 1.2, -1), w + 4);
    return { x, spuit: new Vector3(x + 1.0, 3.45, wagenZ - 0.2) };
  }, [raam, w, wagenZ]);
  /** Flames and smoke out of each burning window. */
  const vuren = useMemo(() => vensters.map(({ nrm, langs, midden, breed, boven }) => {
    const buiten = midden.clone().addScaledVector(nrm, 0.08);
    const n = vensters.length > 1 ? 0.65 : 1;
    const vlam = maakStroom(Math.round((laag ? 120 : 240) * n), 0, {
      uBron: new Vector3(buiten.x, yf + boven - 0.4, buiten.z).addScaledVector(nrm, 0.05), uDuur: 0.95,
      uSpreid: langs.clone().multiplyScalar(breed * 0.38).add(new Vector3(0, 0.22, 0)).addScaledVector(nrm, 0.05),
      uSnel: nrm.clone().multiplyScalar(0.7).add(new Vector3(0, 1.5, 0)), uRuis: new Vector3(0.35, 0.45, 0.35),
      uVersnel: nrm.clone().multiplyScalar(-0.5).add(new Vector3(0, 1.4, 0)), uMaat: new Vector2(0.95, 0.3), uDraai: 2,
    });
    const rook = maakStroom(Math.round((laag ? 70 : 140) * n), 1, {
      uBron: new Vector3(buiten.x, yf + boven + 0.05, buiten.z).addScaledVector(nrm, 0.25), uDuur: 5.5,
      uSpreid: langs.clone().multiplyScalar(breed * 0.32).add(new Vector3(0, 0.15, 0)).addScaledVector(nrm, 0.15),
      uSnel: nrm.clone().multiplyScalar(0.45).add(new Vector3(0, 1.45, 0)), uRuis: new Vector3(0.35, 0.3, 0.35),
      uVersnel: new Vector3(0.22, 0.2, -0.18), uMaat: new Vector2(0.9, 4.6), uDraai: 1.2,
    });
    return { vlam, rook };
  }), [vensters, laag, yf]);
  useEffect(() => () => vuren.forEach((v) => [v.vlam, v.rook].forEach((s) => { s.geo.dispose(); s.mat.dispose(); })), [vuren]);

  const stromen = useMemo(() => {
    const { nrm, langs, midden, breed } = raam;
    const straal = maakStroom(laag ? 220 : 420, 2, {
      uBron: stop.spuit, uDoel: midden.clone().addScaledVector(nrm, 0.1), uBaan: 1, uBoog: 1.5, uDuur: 0.85,
      uSpreid: new Vector3(0.2, 0.16, 0.2), uMaat: new Vector2(0.16, 0.42),
    });
    const spat = maakStroom(laag ? 40 : 80, 2, {
      uBron: midden.clone().addScaledVector(nrm, 0.12), uDuur: 0.6, uSpreid: langs.clone().multiplyScalar(breed * 0.3).add(new Vector3(0, 0.3, 0)),
      uSnel: nrm.clone().multiplyScalar(1.1).add(new Vector3(0, 1.3, 0)), uRuis: new Vector3(1.1, 0.9, 1.1),
      uVersnel: new Vector3(0, -9.8, 0), uMaat: new Vector2(0.14, 0.08),
    });
    const [bx, bz] = plek?.bron ?? [w / 2, l / 2];
    const damp = maakStroom(laag ? 24 : 44, 1, {
      uBron: new Vector3(bx, yf + 0.15, bz), uDuur: 4, uSpreid: new Vector3(0.9, 0.05, 0.9), uSnel: new Vector3(0, 0.55, 0),
      uRuis: new Vector3(0.15, 0.2, 0.15), uMaat: new Vector2(0.5, 1.8), uStoom: 1,
    });
    return { straal, spat, damp };
  }, [raam, laag, yf, stop, plek, w, l]);
  useEffect(() => () => Object.values(stromen).forEach((s) => { s.geo.dispose(); s.mat.dispose(); }), [stromen]);

  /* ── the facade: the windows of the burning room glow, the soot plume above the broken one ── */
  const ramen = useMemo(() => {
    const kamerId = plek?.kamer.id;
    return huis.ramen.filter((r) => r.verdieping === 0 && (r.gevel === "voor" || r.gevel === "zij")).map((r, i) => {
      const [x, z] = raamMidden(r, w, l, T - 0.115);
      const brand = r.kamer === kamerId;
      const hoofd = !!plek?.ramen.includes(r);
      const mat = new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: RAAM_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: { uVuur: { value: 0 }, uRoet: { value: 0 }, uTijd: { value: 0 }, uMaat: { value: new Vector2(r.tot - r.van, r.boven - r.onder) } },
      });
      return {
        key: `${r.gevel}-${i}`, x, z, y: yf + (r.onder + r.boven) / 2, rot: r.gevel === "zij" ? Math.PI / 2 : 0,
        b: r.tot - r.van - 0.13, h: r.boven - r.onder - 0.13, kracht: hoofd ? 1 : brand ? 0.8 : 0.22, roet: brand ? 1 : 0, mat,
      };
    });
  }, [huis.ramen, plek, w, l, yf]);
  useEffect(() => () => ramen.forEach((r) => r.mat.dispose()), [ramen]);

  const gevelRoet = useMemo(() => {
    const h = huis.lagen * 2.9 - raam.boven + 0.2;
    const b = Math.max(raam.breed * 2.4, 2.4);
    const mat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: GEVEL_ROET_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      uniforms: { uRoet: { value: 0 }, uRaamB: { value: raam.breed }, uMaat: { value: new Vector2(b, h) } },
    });
    const p = new Vector3(raam.x, yf + raam.boven + h / 2 - 0.05, raam.z).addScaledVector(raam.nrm, 0.012);
    return { mat, b, h, p, rot: raam.gevel === "zij" ? Math.PI / 2 : 0 };
  }, [raam, huis.lagen, yf]);
  useEffect(() => () => gevelRoet.mat.dispose(), [gevelRoet]);

  /* ── inside: the walls of the ground floor ── */
  const muren = useMemo(() => {
    if (!plek) return [];
    const [bx, bz] = plek.bron;
    const deuren = huis.openingen.filter((o) => o.verdieping === 0);
    return huis.kamers.filter((k) => k.verdieping === 0).flatMap((k) => WANDEN.map((wand) => {
      const m = muurVan(k, wand, w, l);
      const brand = k.id === plek.kamer.id;
      const langsX = wand === "achter" || wand === "voor";
      const lijn = wand === "achter" ? k.z : wand === "voor" ? k.z + k.l : wand === "links" ? k.x : k.x + k.w;
      const naarU = (v: number) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z;
      const gaten: Vector4[] = deuren
        .filter((o) => (o.as === "x") === langsX && Math.abs(o.vast - lijn) < 0.2)
        .map((o) => { const [a, b] = [naarU(o.van), naarU(o.tot)]; return new Vector4(Math.min(a, b), Math.max(a, b), -1, 2.3); });
      for (const r of huis.ramen) {
        if (r.verdieping !== 0 || r.kamer !== k.id || GEVEL_VAN[wand] !== r.gevel) continue;
        const [a, b] = [naarU(r.van), naarU(r.tot)];
        gaten.push(new Vector4(Math.min(a, b), Math.max(a, b), r.onder, r.boven));
      }
      while (gaten.length < 4) gaten.push(new Vector4(-9, -9, -9, -9));
      // Where along this wall the fire stood, and how close: that wall shows its V.
      const [u, afst] = wand === "achter" ? [bx - k.x, bz - k.z] : wand === "voor" ? [k.x + k.w - bx, k.z + k.l - bz]
        : wand === "links" ? [k.z + k.l - bz, bx - k.x] : [bz - k.z, k.x + k.w - bx];
      const hoog = m.hoog ? H : HC;
      const mat = new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: ROET_MUUR_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uRoet: { value: brand ? 0.55 : 0.15 }, uVu: { value: u }, uVsterk: { value: brand ? Math.min(0.45, Math.max(0.2, 0.7 - afst * 0.15)) : 0 },
          uNat: { value: brand ? 0.32 : 0.14 }, uZicht: { value: 0 }, uMaat: { value: new Vector2(m.L, hoog) }, uGaten: { value: gaten.slice(0, 4) },
        },
      });
      const [x, z] = m.p(m.L / 2, m.n0);
      return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, hoog, mat };
    }));
  }, [plek, huis.kamers, huis.openingen, huis.ramen, w, l]);
  useEffect(() => () => muren.forEach((m) => m.mat.dispose()), [muren]);

  /* ── inside: the floor, and the furniture of the burnt room ── */
  const vloer = useMemo(() => {
    const k = plek?.kamer;
    const [bx, bz] = plek?.bron ?? [w / 2, l / 2];
    return new ShaderMaterial({
      vertexShader: WERELD_VERT, fragmentShader: BRAND_VLOER_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: {
        uStraal: { value: k ? Math.min(1.0, Math.min(k.w, k.l) * 0.22) : 0.8 }, uWater: { value: 1 }, uGloed: { value: 1 }, uTijd: { value: 0 }, uZicht: { value: 0 },
        uBron: { value: new Vector2(bx, bz) }, uKamer: { value: k ? new Vector4(k.x, k.z, k.x + k.w, k.z + k.l) : new Vector4(0, 0, 0, 0) },
      },
    });
  }, [plek, w, l]);
  useEffect(() => () => vloer.dispose(), [vloer]);

  const meubelRoet = useMemo(() => {
    const k = plek?.kamer;
    const stuks = k ? huis.meubels.filter((m) => m.onder < HC - 0.1
      && m.vak.x1 > k.x && m.vak.x0 < k.x + k.w && m.vak.z1 > k.z && m.vak.z0 < k.z + k.l) : [];
    const geo = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const mat = new ShaderMaterial({
      vertexShader: DOOS_VERT, fragmentShader: MEUBEL_ROET_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: { uVloer: { value: yf }, uZicht: { value: 0 } },
    });
    return { stuks, geo, mat };
  }, [plek, huis.meubels, yf]);
  useEffect(() => () => { meubelRoet.geo.dispose(); meubelRoet.mat.dispose(); }, [meubelRoet]);
  const meubelRef = useRef<InstancedMesh>(null);
  useEffect(() => {
    const im = meubelRef.current;
    if (!im) return;
    const d = new Object3D();
    meubelRoet.stuks.forEach((m, i) => {
      const top = Math.min(m.top, HC - 0.02);
      d.position.set((m.vak.x0 + m.vak.x1) / 2, yf + m.onder - 0.005, (m.vak.z0 + m.vak.z1) / 2);
      d.scale.set(m.vak.x1 - m.vak.x0 + 0.03, Math.max(0.02, top - m.onder + 0.01), m.vak.z1 - m.vak.z0 + 0.03);
      d.updateMatrix();
      im.setMatrixAt(i, d.matrix);
    });
    im.count = meubelRoet.stuks.length;
    im.instanceMatrix.needsUpdate = true;
  }, [meubelRoet, yf]);

  /* ── the fire engine ── */
  const wagen = useMemo(bouwWagen, []);
  useEffect(() => () => { Object.values(wagen.geos).forEach((g) => g.dispose()); Object.values(wagen.mats).forEach((m) => m.dispose()); }, [wagen]);
  const schaduwMat = useMemo(() => new ShaderMaterial({
    vertexShader: VLAK_VERT, fragmentShader: SCHADUW_FRAG, transparent: true, depthWrite: false, uniforms: { uZicht: { value: 1 } },
  }), []);
  useEffect(() => () => schaduwMat.dispose(), [schaduwMat]);

  const wagenRef = useRef<Group>(null);
  const kanonRef = useRef<Group>(null);
  const zwaaiRef = useRef<PointLight>(null);
  const vuurRef = useRef<PointLight>(null);
  const refs = {
    straal: useRef<Mesh>(null), spat: useRef<Mesh>(null), damp: useRef<Mesh>(null),
    gevelRoet: useRef<Mesh>(null), vloer: useRef<Mesh>(null),
  };
  const raamRefs = useRef<Mesh[]>([]);
  const vuurRefs = useRef<(Mesh | null)[]>([]);
  const muurRefs = useRef<Mesh[]>([]);

  // The monitor turns towards the window once.
  useEffect(() => {
    const k = kanonRef.current;
    if (!k) return;
    const doel = raam.midden.clone();
    k.lookAt(doel.x - stop.x, doel.y, doel.z - wagenZ);
  }, [raam, stop, wagenZ]);

  /* ── the fire and the blue lights on the whole picture (CSS variables), cleaned up after ── */
  const doek = useMemo(() => gl.domElement.closest<HTMLElement>(".ds-canvas"), [gl]);
  useEffect(() => () => {
    scene.traverse((o) => {
      const li = o as Light;
      if (li.isLight && li.userData.brandI !== undefined) { li.intensity = li.userData.brandI; delete li.userData.brandI; }
    });
    for (const v of ["--rook", "--gloed", "--zwaai"]) doek?.style.removeProperty(v);
  }, [scene, doek]);

  const dprVoor = useRef(dpr);
  useEffect(() => {
    const voor = dprVoor.current;
    if (voor > 1) setDpr(1);
    return () => { setDpr(voor); gl.shadowMap.autoUpdate = true; gl.shadowMap.needsUpdate = true; };
  }, [setDpr, gl]);

  const t0 = useRef(performance.now());
  const frame = useRef(0);
  const lampen = useRef<Light[]>([]);
  const meting = useRef({ vorige: 0, ms: 16, terug: false });
  const schaduw = useRef({ beweegt: false, stil: 0 });

  useFrame(() => {
    const nu = performance.now();
    const t = reduced ? BLUS_EIND : (nu - t0.current) / 1000;
    const B = blusTijdlijn(t);
    const open = huis.open.current;

    // Too slow: half of every stream and fewer pixels, once.
    const mt = meting.current;
    if (mt.vorige) mt.ms += (Math.min(nu - mt.vorige, 100) - mt.ms) * 0.05;
    mt.vorige = nu;
    if (!mt.terug && t > 1.5 && mt.ms > 33) {
      mt.terug = true;
      for (const s of [...Object.values(stromen), ...vuren.flatMap((v) => [v.vlam, v.rook])]) s.geo.setDrawRange(0, Math.floor((s.geo.index?.count ?? 0) / 12) * 6);
      setDpr(0.75);
    }

    // The scene's own lights dim under the smoke; ours (fire, blue lights) are left alone.
    if (frame.current++ % 30 === 0) {
      const gevonden: Light[] = [];
      scene.traverse((o) => {
        const li = o as Light;
        if (li.isLight && !li.userData.eigen) {
          if (li.userData.brandI === undefined) li.userData.brandI = li.intensity;
          gevonden.push(li);
        }
      });
      lampen.current = gevonden;
    }
    for (const li of lampen.current) li.intensity = li.userData.brandI * (1 - B.donker * 0.22);
    const flak = 0.75 + 0.25 * Math.sin(t * 17) * Math.sin(t * 7.3 + 1);
    // Two halves of the light bar in turn, each a double flash.
    const puls = (f: number) => (Math.sin(f) > 0.55 ? 1 : 0);
    const zA = B.zwaai * puls(t * 9.5), zB = B.zwaai * puls(t * 9.5 + Math.PI);
    doek?.style.setProperty("--rook", (B.donker * (1 - open)).toFixed(3));
    doek?.style.setProperty("--gloed", (B.vuur * flak * (1 - open)).toFixed(3));
    doek?.style.setProperty("--zwaai", (Math.max(zA, zB) * (B.wagen > -0.6 && B.wagen < 0.6 ? 1 : 0.4)).toFixed(3));

    if (vuurRef.current) vuurRef.current.intensity = B.vuur * flak * 18;
    if (zwaaiRef.current) zwaaiRef.current.intensity = Math.max(zA, zB) * 22;
    wagen.mats.blauwA.emissiveIntensity = 0.2 + zA * 3;
    wagen.mats.blauwB.emissiveIntensity = 0.2 + zB * 3;

    // The engine along the street.
    const g = wagenRef.current;
    if (g) {
      g.position.set(stop.x + B.wagen * 36, 0, wagenZ);
      g.visible = Math.abs(B.wagen) < 0.999;
    }

    // The streams.
    const zet = (s: { mat: ShaderMaterial }, sterk: number, ref: { current: Mesh | null }) => {
      s.mat.uniforms.uTijd.value = t;
      s.mat.uniforms.uSterk.value = reduced ? 0 : sterk;
      if (ref.current) ref.current.visible = !reduced && sterk > 0.005;
    };
    vuren.forEach((v, i) => {
      zet(v.vlam, B.uitslaan * (1 - open), { current: vuurRefs.current[i * 2] ?? null });
      zet(v.rook, B.rook * (1 - open * 0.8), { current: vuurRefs.current[i * 2 + 1] ?? null });
      v.rook.mat.uniforms.uStoom.value = B.stoom;
    });
    zet(stromen.straal, B.straal, refs.straal);
    zet(stromen.spat, B.straal * (1 - open), refs.spat);
    const binnenZicht = huis.act === 0 && open > 0.5;
    zet(stromen.damp, binnenZicht ? B.damp * 0.7 : 0, refs.damp);

    // The windows: fire behind them, then soot.
    for (let i = 0; i < ramen.length; i++) {
      const r = ramen[i], m = raamRefs.current[i];
      if (!m) continue;
      r.mat.uniforms.uTijd.value = t;
      r.mat.uniforms.uVuur.value = B.vuur * r.kracht;
      r.mat.uniforms.uRoet.value = r.roet * B.gevelRoet;
      m.visible = open < 0.02 && (B.vuur * r.kracht > 0.01 || r.roet * B.gevelRoet > 0.01);
    }
    gevelRoet.mat.uniforms.uRoet.value = B.gevelRoet;
    if (refs.gevelRoet.current) refs.gevelRoet.current.visible = open < 0.02 && B.gevelRoet > 0.01;

    // Inside, once the ground floor is open.
    const zicht = binnenZicht ? Math.min(1, (open - 0.5) * 4) : 0;
    vloer.uniforms.uTijd.value = t;
    vloer.uniforms.uZicht.value = zicht;
    vloer.uniforms.uWater.value = B.water;
    vloer.uniforms.uGloed.value = B.gloed;
    if (refs.vloer.current) refs.vloer.current.visible = zicht > 0;
    for (let i = 0; i < muren.length; i++) {
      const m = muurRefs.current[i];
      if (!m) continue;
      muren[i].mat.uniforms.uZicht.value = zicht;
      m.visible = zicht > 0;
    }
    meubelRoet.mat.uniforms.uZicht.value = zicht;
    if (meubelRef.current) meubelRef.current.visible = zicht > 0 && meubelRoet.stuks.length > 0;

    // Shadows only while the house moves; one more update when it comes to rest (see the flood).
    const beweegt = open > 0.001 && open < 0.999;
    gl.shadowMap.autoUpdate = false;
    if (beweegt || beweegt !== schaduw.current.beweegt || schaduw.current.stil < 3) gl.shadowMap.needsUpdate = true;
    schaduw.current.stil = beweegt ? 0 : schaduw.current.stil + 1;
    schaduw.current.beweegt = beweegt;

    if (!reduced && t < BLUS_EIND) invalidate();
  });

  const vuurPos = raam.midden.clone().addScaledVector(raam.nrm, 0.9);
  return (
    <>
      <pointLight ref={vuurRef} position={vuurPos} color="#ff7a2e" intensity={0} distance={9} decay={1.6} userData={{ eigen: true }} />
      {/* Streams above the street's foreground plate (renderOrder 8, no depth test), like the rain. */}
      {vuren.map((v, i) => [
        <mesh key={`r${i}`} ref={(el) => { vuurRefs.current[i * 2 + 1] = el; }} geometry={v.rook.geo} material={v.rook.mat} frustumCulled={false} renderOrder={10} visible={false} />,
        <mesh key={`v${i}`} ref={(el) => { vuurRefs.current[i * 2] = el; }} geometry={v.vlam.geo} material={v.vlam.mat} frustumCulled={false} renderOrder={11} visible={false} />,
      ])}
      <mesh ref={refs.straal} geometry={stromen.straal.geo} material={stromen.straal.mat} frustumCulled={false} renderOrder={12} visible={false} />
      <mesh ref={refs.spat} geometry={stromen.spat.geo} material={stromen.spat.mat} frustumCulled={false} renderOrder={12} visible={false} />
      <mesh ref={refs.damp} geometry={stromen.damp.geo} material={stromen.damp.mat} frustumCulled={false} renderOrder={5} visible={false} />

      {ramen.map((r, i) => (
        <mesh key={r.key} ref={(el) => { if (el) raamRefs.current[i] = el; }} position={[r.x, r.y, r.z]} rotation={[0, r.rot, 0]} material={r.mat} renderOrder={3} visible={false}>
          <planeGeometry args={[r.b, r.h]} />
        </mesh>
      ))}
      <mesh ref={refs.gevelRoet} position={gevelRoet.p} rotation={[0, gevelRoet.rot, 0]} material={gevelRoet.mat} renderOrder={3} visible={false}>
        <planeGeometry args={[gevelRoet.b, gevelRoet.h]} />
      </mesh>

      <mesh ref={refs.vloer} rotation={[-Math.PI / 2, 0, 0]} position={[w / 2, yf + 0.006, l / 2]} material={vloer} renderOrder={2} visible={false}>
        <planeGeometry args={[w, l]} />
      </mesh>
      {muren.map((m, i) => (
        <group key={m.key} position={[m.x, yf, m.z]} rotation={[0, m.rot, 0]}>
          <mesh ref={(el) => { if (el) muurRefs.current[i] = el; }} position={[0, m.hoog / 2, 0.004]} material={m.mat} renderOrder={2} visible={false}>
            <planeGeometry args={[m.L - 0.02, m.hoog]} />
          </mesh>
        </group>
      ))}
      <instancedMesh ref={meubelRef} args={[meubelRoet.geo, meubelRoet.mat, Math.max(1, meubelRoet.stuks.length)]} frustumCulled={false} visible={false} renderOrder={3} />

      <group ref={wagenRef} visible={false} renderOrder={9}>
        {Object.entries(wagen.geos).map(([k, geo]) => <mesh key={k} geometry={geo} material={wagen.mats[k]} renderOrder={9} />)}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} material={schaduwMat} renderOrder={9}>
          <planeGeometry args={[8.4, 3.0]} />
        </mesh>
        {/* The roof monitor: a short barrel, turned to the window. */}
        <group ref={kanonRef} position={[stop.spuit.x - stop.x - 0.25, 3.2, stop.spuit.z - wagenZ]}>
          <mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]} material={wagen.mats.metaal} renderOrder={9}>
            <cylinderGeometry args={[0.07, 0.1, 0.6, 10]} />
          </mesh>
        </group>
        <pointLight ref={zwaaiRef} position={[3.0, 3.6, 0]} color="#3a66ff" intensity={0} distance={16} decay={1.4} userData={{ eigen: true }} />
      </group>
    </>
  );
}

