import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  type Group, type Light, Matrix4, type Mesh, type PointLight, ShaderMaterial, Vector2, Vector3, Vector4,
} from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import type { Gevel, Raam, Wand } from "@/huis3d/woning";
import { H, HC, T } from "@/huis3d/maten";
import { BLUS_DROOG, BLUS_EIND, afvoerStap, blusTijdlijn, brandPlekVast, bronVrijVanTrap, type BrandVast, raamMidden, type Maat, rijstrookZ } from "./plaatsing";
import { kamerSleutel, useZelfde } from "./useZelfde";
import { VLAK_VERT, WERELD_VERT } from "./shaders";
import { maakStroom } from "./deeltjes";
import { useZwareFase } from "./zwareFase";
import { roetBij, roetWeg, type Geroet, type RoetUniforms } from "./roetOpMeubels";
import { bouwWagen, KANON } from "./brandweerwagen";
import {
  BRAND_VLOER_FRAG, GEVEL_ROET_FRAG, RAAM_FRAG, ROET_MUUR_FRAG, SCHADUW_FRAG,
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

interface Props {
  reduced: boolean;
  /** No water standing any more: once the fire is out, the extinguishing water is taken away; the damage stays. */
  droog: boolean;
  /** How big the wet room is: the fire burns in a room of that size. */
  grootte: Maat | null;
  /** Where the fire burned, shared with the wet floor (OorzaakEffect). */
  brandVast: BrandVast;
  /** How far the drying film has dried (0..1, NatSchade writes it): the wet band and damp floor go. */
  droogStand?: { readonly current: number };
}

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
const GEVEL_VAN: Record<Wand, Gevel> = { achter: "achter", voor: "voor", links: "links", rechts: "zij" };

export default function BluswaterEffect({ reduced, droog, grootte, brandVast, droogStand }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const { w, l, yf } = huis;

  // The fire burns on the storey the house shows: the one the visitor ticked (waterschadeScene.ts).
  const verd = huis.act;
  // The same fire place stays the same object while the slider moves: the water doesn't restart.
  // The fire happened once: where it burned is fixed then. A wider house (the m² slider) or a
  // size asked afterwards must not move the soot to another room (brandPlekBij).
  const plek = useZelfde(useMemo(() => {
    const p = brandPlekVast(brandVast, huis.kamers, huis.ramen, w, l, verd, grootte);
    if (!p) return null;
    // Not over the stair opening (an attic without a window in view put it right there).
    const gaten = huis.trappen.filter((t) => t.verdieping === verd && !t.op).map((t) => ({ x0: t.x, x1: t.x + t.w, z0: t.z, z1: t.z + t.l }));
    // Clear by more than the charred patch's radius (up to 1 m, see the floor below).
    return { ...p, bron: bronVrijVanTrap(p.bron, p.kamer, gaten, 1.5), gat: gaten[0] ?? null };
  }, [huis.kamers, huis.ramen, huis.trappen, w, l, verd, grootte, brandVast]), (p) => JSON.stringify(p));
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
    return { x, spuit: new Vector3(x + KANON.x + 0.3, KANON.y + 0.12, wagenZ + KANON.z) };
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
    return huis.ramen.filter((r) => r.verdieping === verd && (r.gevel === "voor" || r.gevel === "zij")).map((r, i) => {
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
  }, [huis.ramen, plek, w, l, yf, verd]);
  useEffect(() => () => ramen.forEach((r) => r.mat.dispose()), [ramen]);

  const gevelRoet = useMemo(() => {
    const h = (huis.lagen - verd) * 2.9 - raam.boven + 0.2;
    const b = Math.max(raam.breed * 2.4, 2.4);
    const mat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: GEVEL_ROET_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      uniforms: { uRoet: { value: 0 }, uRaamB: { value: raam.breed }, uMaat: { value: new Vector2(b, h) } },
    });
    const p = new Vector3(raam.x, yf + raam.boven + h / 2 - 0.05, raam.z).addScaledVector(raam.nrm, 0.012);
    return { mat, b, h, p, rot: raam.gevel === "zij" ? Math.PI / 2 : 0 };
  }, [raam, huis.lagen, yf, verd]);
  useEffect(() => () => gevelRoet.mat.dispose(), [gevelRoet]);

  /* ── inside: the walls of the ground floor ── */
  const muren = useMemo(() => {
    if (!plek) return [];
    const [bx, bz] = plek.bron;
    const deuren = huis.openingen.filter((o) => o.verdieping === verd);
    return huis.kamers.filter((k) => k.verdieping === verd).flatMap((k) => WANDEN.map((wand) => {
      const m = muurVan(k, wand, w, l);
      const brand = k.id === plek.kamer.id;
      const langsX = wand === "achter" || wand === "voor";
      const lijn = wand === "achter" ? k.z : wand === "voor" ? k.z + k.l : wand === "links" ? k.x : k.x + k.w;
      const naarU = (v: number) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z;
      const gaten: Vector4[] = deuren
        .filter((o) => (o.as === "x") === langsX && Math.abs(o.vast - lijn) < 0.2)
        .map((o) => { const [a, b] = [naarU(o.van), naarU(o.tot)]; return new Vector4(Math.min(a, b), Math.max(a, b), -1, 2.3); });
      for (const r of huis.ramen) {
        if (r.verdieping !== verd || r.kamer !== k.id || GEVEL_VAN[wand] !== r.gevel) continue;
        const [a, b] = [naarU(r.van), naarU(r.tot)];
        gaten.push(new Vector4(Math.min(a, b), Math.max(a, b), r.onder, r.boven));
      }
      while (gaten.length < 4) gaten.push(new Vector4(-9, -9, -9, -9));
      // Where along this wall the fire stood, and how close: that wall shows its V.
      const [u, afst] = wand === "achter" ? [bx - k.x, bz - k.z] : wand === "voor" ? [k.x + k.w - bx, k.z + k.l - bz]
        : wand === "links" ? [k.z + k.l - bz, bx - k.x] : [bz - k.z, k.x + k.w - bx];
      // On an attic the walls are knee walls: soot on a full-height plane hung in the air above them.
      const hoog = m.hoog && huis.muurH >= H ? H : Math.min(HC, huis.muurH);
      const mat = new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: ROET_MUUR_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uRoet: { value: brand ? 0.55 : 0.15 }, uVu: { value: u }, uVsterk: { value: brand ? Math.min(0.45, Math.max(0.2, 0.7 - afst * 0.15)) : 0 },
          uNat: { value: brand ? 0.32 : 0.14 }, uZicht: { value: 0 }, uDroog: { value: 0 }, uMaat: { value: new Vector2(m.L, hoog) }, uGaten: { value: gaten.slice(0, 4) },
        },
      });
      const [x, z] = m.p(m.L / 2, m.n0);
      return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, hoog, mat };
    }));
  }, [plek, huis.kamers, huis.openingen, huis.ramen, huis.muurH, w, l, verd]);
  useEffect(() => () => muren.forEach((m) => m.mat.dispose()), [muren]);

  /* ── inside: the floor, and the furniture of the burnt room ── */
  const vloer = useMemo(() => {
    const k = plek?.kamer;
    const [bx, bz] = plek?.bron ?? [w / 2, l / 2];
    return new ShaderMaterial({
      vertexShader: WERELD_VERT, fragmentShader: BRAND_VLOER_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: {
        uStraal: { value: k ? Math.min(1.0, Math.min(k.w, k.l) * 0.22) : 0.8 }, uWater: { value: 1 }, uGloed: { value: 1 }, uTijd: { value: 0 }, uZicht: { value: 0 }, uWeg: { value: 0 }, uDroog: { value: 0 },
        uBron: { value: new Vector2(bx, bz) }, uKamer: { value: k ? new Vector4(k.x, k.z, k.x + k.w, k.z + k.l) : new Vector4(0, 0, 0, 0) },
        // The stair opening: the plane covers the whole storey, the hole must stay a hole.
        uGat: { value: plek?.gat ? new Vector4(plek.gat.x0, plek.gat.z0, plek.gat.x1, plek.gat.z1) : new Vector4(1, 1, -1, -1) },
      },
    });
  }, [plek, w, l]);
  useEffect(() => () => vloer.dispose(), [vloer]);

  // Soot on the furniture itself (roetOpMeubels): a box round each piece read as grey glass.
  const roetU = useMemo<RoetUniforms>(() => ({ kamer: { value: new Vector4() }, y: { value: new Vector2() }, zicht: { value: 0 }, huis: { value: new Matrix4() } }), []);
  /** Sits in the house's own frame, like everything this effect draws: its world matrix maps house to world. */
  const anker = useRef<Group>(null);
  useEffect(() => {
    const k = plek?.kamer;
    roetU.kamer.value.set(k ? k.x : 0, k ? k.z : 0, k ? k.x + k.w : 0, k ? k.z + k.l : 0);
    roetU.y.value.set(yf, yf + H);
  }, [plek, yf, roetU]);
  const geroet = useRef<Geroet>(new Map());
  const roetGezocht = useRef(0);
  useEffect(() => () => roetWeg(geroet.current), []);

  /* ── the fire engine ── */
  // The lettering in the visitor's language: a French page gets the Walloon "POMPIERS".
  const wagen = useMemo(() => bouwWagen(document.documentElement.lang.startsWith("fr") ? "POMPIERS" : "BRANDWEER"), []);
  useEffect(() => () => {
    Object.values(wagen.geos).forEach((g) => g.dispose());
    Object.values(wagen.mats).forEach((m) => { m.map?.dispose(); m.bumpMap?.dispose(); m.dispose(); });
  }, [wagen]);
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
      if (li.isLight && li.userData.brandI !== undefined) { if (Number.isFinite(li.userData.brandI)) li.intensity = li.userData.brandI; delete li.userData.brandI; }
    });
    // A frame after this must not dim with the stash just wiped: undefined × x = NaN, and one
    // NaN light turns everything it lights black (and the next scan would keep NaN as original).
    lampen.current = [];
    for (const v of ["--rook", "--gloed", "--zwaai"]) doek?.style.removeProperty(v);
  }, [scene, doek]);

  const zwaar = useZwareFase(BLUS_EIND);

  const t0 = useRef(performance.now());
  const frame = useRef(0);
  const lampen = useRef<Light[]>([]);

  /** How far the standing water has been taken away (0..1), see afvoerStap. */
  const weg = useRef(0);
  useEffect(() => { invalidate(); }, [droog, invalidate]);

  useFrame((_, delta) => {
    const nu = performance.now();
    const t = reduced ? BLUS_EIND : (nu - t0.current) / 1000;
    const B = blusTijdlijn(t);
    const wegDoel = droog && t >= BLUS_DROOG ? 1 : 0;
    weg.current = afvoerStap(weg.current, wegDoel, delta, reduced);
    const open = huis.open.current;

    // Too slow: half of every stream and fewer pixels, once.
    if (zwaar(t, nu, open)) {
      for (const s of [...Object.values(stromen), ...vuren.flatMap((v) => [v.vlam, v.rook])]) s.geo.setDrawRange(0, Math.floor((s.geo.index?.count ?? 0) / 12) * 6);
    }

    // The scene's own lights dim under the smoke; ours (fire, blue lights) are left alone.
    if (frame.current++ % 30 === 0) {
      const gevonden: Light[] = [];
      scene.traverse((o) => {
        const li = o as Light;
        if (li.isLight && !li.userData.eigen) {
          if (!Number.isFinite(li.userData.brandI) && Number.isFinite(li.intensity)) li.userData.brandI = li.intensity;
          gevonden.push(li);
        }
      });
      lampen.current = gevonden;
    }
    for (const li of lampen.current) if (Number.isFinite(li.userData.brandI)) li.intensity = li.userData.brandI * (1 - B.donker * 0.22);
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
    const binnenZicht = huis.act === verd && open > 0.5;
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
    vloer.uniforms.uWeg.value = weg.current;
    vloer.uniforms.uGloed.value = B.gloed;
    const gedroogd = droogStand?.current ?? 0;
    vloer.uniforms.uDroog.value = gedroogd;
    if (refs.vloer.current) refs.vloer.current.visible = zicht > 0;
    for (let i = 0; i < muren.length; i++) {
      const m = muurRefs.current[i];
      if (!m) continue;
      muren[i].mat.uniforms.uZicht.value = zicht;
      muren[i].mat.uniforms.uDroog.value = gedroogd;
      m.visible = zicht > 0;
    }
    roetU.zicht.value = zicht;
    if (anker.current) roetU.huis.value.copy(anker.current.matrixWorld).invert();
    // The interior mounts and changes with the storey: pick up its furniture now and then.
    // By time, not by frame count: after the film the house only renders now and then, and a
    // material made then (the attic clutter is rebuilt as the answers change) was never caught.
    if (zicht > 0 && nu - roetGezocht.current > 400) {
      roetGezocht.current = nu;
      if (roetBij(scene, roetU, geroet.current) > 0) invalidate();
    }


    if ((!reduced && t < BLUS_EIND) || weg.current !== wegDoel) invalidate();
  });

  const vuurPos = raam.midden.clone().addScaledVector(raam.nrm, 0.9);
  return (
    <>
      <group ref={anker} />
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

      <group ref={wagenRef} visible={false} renderOrder={9}>
        {Object.entries(wagen.geos).map(([k, geo]) => <mesh key={k} geometry={geo} material={wagen.mats[k]} renderOrder={9} />)}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} material={schaduwMat} renderOrder={9}>
          <planeGeometry args={[8.8, 3.1]} />
        </mesh>
        {/* The roof monitor: a short barrel, turned to the window. */}
        <group ref={kanonRef} position={[KANON.x, KANON.y, KANON.z]}>
          <mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]} material={wagen.mats.metaal} renderOrder={9}>
            <cylinderGeometry args={[0.07, 0.1, 0.6, 10]} />
          </mesh>
        </group>
        <pointLight ref={zwaaiRef} position={[3.0, 3.6, 0]} color="#3a66ff" intensity={0} distance={16} decay={1.4} userData={{ eigen: true }} />
      </group>
    </>
  );
}

