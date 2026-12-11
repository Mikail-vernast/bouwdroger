import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Color, CylinderGeometry, DoubleSide, ExtrudeGeometry, type Group, InstancedMesh, MeshStandardMaterial, Object3D, Path, ShaderMaterial, Shape, Vector2, Vector3,
} from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { KELDER } from "@/huis3d/kelder";
import { kelderBezet } from "@/huis3d/3d/Kelder3D";
import { BARST, LEK_DROOG, LEK_HERSTEL, LEK_HERSTEL_DUUR, afvoerStap, lekKamerVoor, lekPlek, lekTijdlijn, stapNaar, type Maat } from "./plaatsing";
import { GAT_FRAG, PLAS_FRAG, STRAAL_FRAG, STRAAL_VERT, STROOM_FRAG, VLAK_VERT, VLEK_FRAG } from "./shaders";

/*
  "Lek of leiding": a water pipe inside the bathroom wall bursts.

  The wall breaks open: a ragged patch of plaster and tile flies out and lands on the floor,
  and behind it you see the brick, two copper pipes (hot and cold) with a brass tee and the
  riser to the shower. The lower pipe is split. Water sprays out of the crack, runs down the
  wall in rivulets, and a puddle spreads over the floor while the wall soaks up around the
  hole and from the floor. After a few seconds the jet settles into a steady flow. Once the
  visitor says the leak is repaired, a stainless repair clamp slides over the split and closes:
  the jet loses its pressure and dies, the last water runs off; the damage stays.

  Everything is drawn in the wall's own frame (muurVan: x along the wall, y up from the
  floor, z into the room, z = 0 the painted face), so the hole sits in the wall instead of
  floating in front of it. The pipes lie between the brick (z = 0) and the front of the
  broken plaster (z = LIP), so their ends disappear behind the broken edge as if they run
  on inside the wall.

  Plain meshes and four small shaders, no fluid simulation: it has to run on a phone.
*/

/** Centre height of the hole, its depth (plaster + tile), and the crack in the lower pipe. */
const GAT_Y = 0.55;
const LIP = 0.03;
const KOUD_Y = -0.045, WARM_Y = 0.05, PIJP_Z = 0.02, PIJP_R = 0.016, PIJP_HALF = 0.255;
const SCHEUR_X = -0.07;
const STIJG_X = 0.09;
const ZWAARTE = 9.8;

/**
 * The jets out of the split, in the wall's frame (x along, y up, z into the room), at full
 * pressure: one main jet forward and slightly up, two thinner ones fanning out.
 */
const STRALEN = [
  { v: new Vector3(0, 0.6, 1.7), r: 0.014 },
  { v: new Vector3(-0.55, 0.25, 1.35), r: 0.009 },
  { v: new Vector3(0.45, 0.95, 1.25), r: 0.008 },
];
/** Seconds of flight from height `y0` with vertical speed `vy` to the floor. */
const vlucht = (y0: number, vy: number) => (vy + Math.sqrt(vy * vy + 2 * ZWAARTE * Math.max(0, y0))) / ZWAARTE;

/** A deterministic random stream, so the broken edge looks the same on every visit. */
function rnd(zaad: number) {
  let s = zaad;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** A chiselled patch: a rounded rectangle (superellipse) with a ragged edge. */
function rafel(rx: number, ry: number, n: number, zaad: number, jag: number): Vector2[] {
  const r = rnd(zaad);
  const pts: Vector2[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const f = 1 + (r() - 0.5) * 2 * jag;
    pts.push(new Vector2(Math.sign(c) * Math.abs(c) ** 0.55 * rx * f, Math.sign(s) * Math.abs(s) ** 0.55 * ry * f));
  }
  return pts;
}

interface Brok { p0: Vector3; v: Vector3; maat: number; tl: number; spin: Vector3; kleur: Color }

/** The repair clamp: radius over the pipe, length along it, and how far in front it starts. */
const KLEM_R = PIJP_R * 1.75, KLEM_L = 0.085, KLEM_VAN = 0.14;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

interface Props {
  /** The leak is repaired: once the burst has been shown, a clamp closes the split and the water stops. */
  hersteld: boolean;
  /** No water standing any more: once the puddle has spread, it is taken away; the damage stays. */
  droog: boolean;
  reduced: boolean;
  /** How big the wet room is: the leak plays in a (wet) room of that size. */
  grootte: Maat | null;
  /**
   * The visitor said how much is wet: the storey's water (NatSchade) takes this puddle over and
   * spreads it on, so the puddle fades into it instead of lying twice.
   */
  overgenomen?: boolean;
  /** How far the drying is (0..1): the puddle and the wet patch on the wall dry away with it. */
  droogStand?: { readonly current: number };
}

export default function LekEffect({ hersteld, droog, reduced, grootte, overgenomen = false, droogStand }: Props) {
  const huis = useHuis();
  const invalidate = useThree((s) => s.invalidate);
  const kamer = useMemo(() => lekKamerVoor(huis.kamers.filter((k) => k.verdieping === huis.act), grootte), [huis.kamers, huis.act, grootte]);
  // The cellar's shelves and boxes aren't house furniture (Kelder3D draws them): keep clear of them too.
  const inDeWeg = useMemo(
    () => (huis.act === KELDER ? [...huis.meubels, ...kelderBezet(huis.w, huis.l, huis.hoek, huis.trappen)] : huis.meubels),
    [huis.act, huis.meubels, huis.w, huis.l, huis.hoek, huis.trappen],
  );
  const plek = useMemo(
    () => (kamer ? lekPlek(kamer, huis.hoek, inDeWeg, huis.w, huis.l) : null),
    [kamer, huis.hoek, inDeWeg, huis.w, huis.l],
  );

  /* ── where things are ── */
  const g = useMemo(() => {
    if (!plek) return null;
    const { kamer: k, muur: m, u } = plek;
    const yf = huis.yf;
    const wereld = (uu: number, n: number, h: number) => { const [x, z] = m.p(uu, n); return new Vector3(x, yf + h, z); };
    const gat = wereld(u, m.n0, 0);
    const muurMidden = wereld(m.L / 2, m.n0, 0);
    // The puddle grows from where the main jet lands at full pressure.
    const v0 = STRALEN[0].v, y0 = GAT_Y + KOUD_Y, tv = vlucht(y0, v0.y);
    const landing = wereld(u + SCHEUR_X + v0.x * tv, m.n0 + PIJP_Z + v0.z * tv, 0);
    return { k, m, u, yf, wereld, gat, muurMidden, landing };
  }, [plek, huis.yf]);

  /* ── the broken-out patch ── */
  const lip = useMemo(() => {
    // A narrow broken rim: wide enough to hide the pipe ends, thin enough not to read as a frame.
    const buiten = rafel(0.29, 0.22, 48, 7, 0.05);
    const binnen = rafel(0.23, 0.165, 40, 13, 0.07);
    const vorm = new Shape(buiten);
    vorm.holes.push(new Path(binnen.slice().reverse()));
    return new ExtrudeGeometry(vorm, { depth: LIP, bevelEnabled: false, curveSegments: 1 });
  }, []);
  const lipMats = useMemo(() => [
    new MeshStandardMaterial({ color: "#e3ddd3", roughness: 0.95 }), // the plaster face, the wall's own tone
    new MeshStandardMaterial({ color: "#9a8f80", roughness: 1 }), // the broken edge: mortar and brick dust
  ], []);
  const koper = useMemo(() => new MeshStandardMaterial({ color: "#c98552", metalness: 0.7, roughness: 0.28 }), []);
  const messing = useMemo(() => new MeshStandardMaterial({ color: "#c9a659", metalness: 0.75, roughness: 0.3 }), []);
  const scheur = useMemo(() => new MeshStandardMaterial({ color: "#3a2416", metalness: 0.3, roughness: 0.7 }), []);
  const inox = useMemo(() => new MeshStandardMaterial({ color: "#d4d8dc", metalness: 0.9, roughness: 0.22 }), []);
  const rubber = useMemo(() => new MeshStandardMaterial({ color: "#1c1c1e", roughness: 0.8 }), []);

  /* ── shaders ── */
  const mats = useMemo(() => {
    if (!g) return null;
    const basis = { vertexShader: VLAK_VERT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
    return {
      plas: new ShaderMaterial({
        ...basis, fragmentShader: PLAS_FRAG,
        uniforms: {
          uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 }, uWeg: { value: 0 }, uRest: { value: 0 },
          uMaat: { value: [g.k.w, g.k.l] },
          uBron: { value: [g.landing.x - g.k.x, g.landing.z - g.k.z] },
        },
      }),
      vlek: new ShaderMaterial({
        ...basis, fragmentShader: VLEK_FRAG, side: DoubleSide,
        uniforms: { uGroei: { value: 0 }, uZicht: { value: 0 }, uMaat: { value: [g.m.L, 1.25] }, uBron: { value: [g.u, GAT_Y] } },
      }),
      stroom: new ShaderMaterial({
        ...basis, fragmentShader: STROOM_FRAG,
        uniforms: { uTijd: { value: 0 }, uSterk: { value: 0 }, uReik: { value: 0 }, uZicht: { value: 0 }, uMaat: { value: [0.55, GAT_Y - 0.16] } },
      }),
      gat: new ShaderMaterial({ vertexShader: VLAK_VERT, fragmentShader: GAT_FRAG, uniforms: { uMaat: { value: [0.5, 0.37] }, uNat: { value: 0 } } }),
    };
  }, [g]);
  useEffect(() => () => { if (mats) Object.values(mats).forEach((m) => m.dispose()); }, [mats]);

  /* ── the jets: a unit tube bent onto each parabola in the vertex shader ── */
  const buis = useMemo(() => new CylinderGeometry(1, 1, 1, 12, 48, true).translate(0, 0.5, 0), []);
  const straalMats = useMemo(() => STRALEN.map((st) => new ShaderMaterial({
    vertexShader: STRAAL_VERT, fragmentShader: STRAAL_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
    uniforms: {
      uBron: { value: new Vector3(SCHEUR_X, GAT_Y + KOUD_Y, PIJP_Z + PIJP_R * 0.6) }, uV: { value: st.v.clone() },
      uT: { value: 0.3 }, uR: { value: st.r }, uTijd: { value: 0 }, uSterk: { value: 0 }, uZicht: { value: 0 },
    },
  })), []);
  useEffect(() => () => { buis.dispose(); straalMats.forEach((m) => m.dispose()); }, [buis, straalMats]);
  useEffect(() => () => { lip.dispose(); [...lipMats, koper, messing, scheur, inox, rubber].forEach((m) => m.dispose()); }, [lip, lipMats, koper, messing, scheur, inox, rubber]);

  /* ── spray: one instanced mesh, simple ballistics, in the wall's frame ── */
  const aantal = budget3D() === "meteen" ? 80 : 30;
  const druppels = useRef<InstancedMesh>(null);
  const deeltjes = useMemo(
    () => Array.from({ length: aantal }, () => ({ p: new Vector3(), v: new Vector3(), uit: true, wacht: Math.random() * 0.4 })),
    [aantal],
  );
  const bron = useMemo(() => new Vector3(SCHEUR_X, GAT_Y + KOUD_Y, PIJP_Z + PIJP_R), []);

  /* ── debris: the plaster that was knocked out, flying and landing ── */
  const brokken = useMemo<Brok[]>(() => {
    const r = rnd(29);
    const kleuren = ["#ece7de", "#ddd6cb", "#c9bfb1", "#a8705a"].map((c) => new Color(c));
    return Array.from({ length: 11 }, () => {
      const p0 = new Vector3((r() - 0.5) * 0.4, GAT_Y + (r() - 0.5) * 0.25, LIP);
      const v = new Vector3((r() - 0.5) * 1.1, 0.3 + r() * 0.8, 0.5 + r() * 1.1);
      const maat = 0.018 + r() * 0.03;
      const tl = (v.y + Math.sqrt(v.y * v.y + 2 * ZWAARTE * (p0.y - maat * 0.6))) / ZWAARTE;
      return { p0, v, maat, tl, spin: new Vector3(r() * 9, r() * 9, r() * 9), kleur: kleuren[Math.floor(r() * kleuren.length)] };
    });
  }, []);
  const puin = useRef<InstancedMesh>(null);
  useEffect(() => {
    const m = puin.current;
    if (!m) return;
    brokken.forEach((b, i) => m.setColorAt(i, b.kleur));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [brokken]);

  const dummy = useMemo(() => new Object3D(), []);
  /** Each jet's velocity and flight time this frame (the drops break off them). */
  const straalV = useMemo(() => STRALEN.map((st) => st.v.clone()), []);
  const straalT = useMemo(() => STRALEN.map(() => 0.3), []);
  const kijk = useMemo(() => new Vector3(), []);

  /* ── camera: move in on the hole and the floor in front of it ── */
  useEffect(() => {
    if (!g) return;
    const punt = {
      pts: [g.wereld(g.u - 0.5, g.m.n0, 0), g.wereld(g.u + 0.5, g.m.n0, 0.95), g.wereld(g.u, g.m.n0 + 0.9, 0)],
      schaal: 0.3, passend: true,
    };
    huis.brandpunt.current = punt;
    invalidate();
    return () => { if (huis.brandpunt.current === punt) huis.brandpunt.current = null; };
  }, [g, huis.brandpunt, invalidate]);

  const over = useRef(0);
  const t0 = useRef<number | null>(null);
  const kapot = useRef<Group>(null);
  const vlekRef = useRef<Group>(null);
  const klemVoor = useRef<Group>(null);
  const klemAchter = useRef<Group>(null);
  /** How far the repair has come (0..1): the clamp in place and closed, the water stopped. */
  const fix = useRef(0);
  useEffect(() => { invalidate(); }, [hersteld, invalidate]);

  /** How far the standing water has been taken away (0..1), see afvoerStap. */
  const weg = useRef(0);
  useEffect(() => { invalidate(); }, [droog, invalidate]);

  useFrame((_, delta) => {
    if (!g || !mats) return;
    // Only once the house stands open: the leak is inside, behind the facade.
    const zicht = Math.min(1, Math.max(0, (huis.open.current - 0.85) / 0.15));
    if (zicht <= 0) t0.current = null;
    else if (t0.current === null) t0.current = performance.now();
    const t = reduced ? 20 : t0.current === null ? 0 : (performance.now() - t0.current) / 1000;
    // The damage follows the unrepaired leak; the repair only takes the pressure away.
    const { straal: straalLos, loop, plas, muur } = lekTijdlijn(t, false);
    const open = zicht > 0 && t >= BARST;
    weg.current = afvoerStap(weg.current, droog && t >= LEK_DROOG ? 1 : 0, delta, reduced);
    fix.current = stapNaar(fix.current, hersteld && open && t >= LEK_HERSTEL ? 1 : 0, delta, LEK_HERSTEL_DUUR, reduced);
    // Beats: the clamp comes in (0 → 0.45), closes and is tightened (0.45 → 0.7); the pressure
    // drops as it closes, the last water runs off the wall after (to 1).
    const aan = ss(0, 0.45, fix.current), dicht = ss(0.4, 0.7, fix.current);
    // "No water standing": the jets die down to a seep, so no new water lands (Brent, 01-12-2026:
    // "geen water meer wil ik geen water meer zien"). Unrepaired, it still runs down the wall.
    const straal = straalLos * (1 - dicht) * (1 - weg.current);
    const nastroom = 1 - ss(0.55, 1, fix.current);
    if (klemVoor.current) {
      klemVoor.current.visible = fix.current > 0.001;
      klemVoor.current.position.z = PIJP_Z + KLEM_VAN * (1 - aan);
      klemVoor.current.rotation.x = (1 - aan) * 0.6;
      // A little pop as it snaps shut.
      klemVoor.current.scale.setScalar(1 + 0.12 * Math.sin(Math.PI * ss(0.42, 0.62, fix.current)));
    }
    if (klemAchter.current) klemAchter.current.visible = aan > 0.6;

    mats.plas.uniforms.uGroei.value = plas;
    mats.plas.uniforms.uWeg.value = weg.current;
    // Still leaking after the water was taken away: a small wet patch stays where the jet lands.
    mats.plas.uniforms.uRest.value = Math.min(1, straal * 2.5) * 0.32 * (1 - weg.current);
    mats.plas.uniforms.uTijd.value = t;
    mats.plas.uniforms.uStraal.value = reduced ? 0 : straal;
    over.current = stapNaar(over.current, overgenomen ? 1 : 0, delta, 1.2, reduced);
    const gedroogd = droogStand?.current ?? 0;
    mats.plas.uniforms.uZicht.value = zicht * (1 - 0.85 * over.current) * (1 - gedroogd);
    mats.vlek.uniforms.uGroei.value = muur;
    mats.vlek.uniforms.uZicht.value = open ? zicht * (1 - gedroogd) : 0;
    mats.stroom.uniforms.uTijd.value = reduced ? 3 : t;
    mats.stroom.uniforms.uSterk.value = Math.max(straal, 0.35 * nastroom) * loop;
    mats.stroom.uniforms.uReik.value = loop;
    mats.stroom.uniforms.uZicht.value = zicht;
    mats.gat.uniforms.uNat.value = muur * (1 - gedroogd);
    if (kapot.current) kapot.current.visible = open;
    if (vlekRef.current) vlekRef.current.visible = open;

    // The jets: pressure follows the timeline, with a slight pulse, so they are never static.
    for (let j = 0; j < STRALEN.length; j++) {
      const druk = (0.3 + 0.7 * straal) * (1 + 0.05 * Math.sin(t * 17 + j * 2.1) + 0.03 * Math.sin(t * 41 + j));
      straalV[j].copy(STRALEN[j].v).multiplyScalar(druk);
      straalT[j] = vlucht(bron.y, straalV[j].y);
      const u = straalMats[j].uniforms;
      u.uV.value.copy(straalV[j]);
      u.uT.value = straalT[j];
      u.uTijd.value = t;
      u.uSterk.value = open && !reduced ? Math.min(1, straal * 1.5) * (j === 0 ? 1 : straal) : 0;
      u.uZicht.value = zicht;
    }

    // Debris: thrown out at the burst, lands, stays.
    const pm = puin.current;
    if (pm) {
      const tb = t - BARST;
      brokken.forEach((b, i) => {
        if (!open) dummy.scale.setScalar(0);
        else {
          const tt = Math.min(tb, b.tl);
          dummy.position.set(b.p0.x + b.v.x * tt, Math.max(b.maat * 0.6, b.p0.y + b.v.y * tt - 0.5 * ZWAARTE * tt * tt), b.p0.z + b.v.z * tt);
          dummy.rotation.set(b.spin.x * tt, b.spin.y * tt, b.spin.z * tt);
          dummy.scale.set(b.maat, b.maat * 0.55, b.maat * 0.8);
        }
        dummy.updateMatrix();
        pm.setMatrixAt(i, dummy.matrix);
      });
      pm.instanceMatrix.needsUpdate = true;
    }

    const dm = druppels.current;
    let inLucht = 0;
    if (dm) {
      const dt = Math.min(delta, 1 / 30);
      const actief = open && !reduced;
      for (let i = 0; i < deeltjes.length; i++) {
        const d = deeltjes[i];
        if (d.uit) {
          d.wacht -= dt;
          if (actief && d.wacht <= 0 && Math.random() < straal) {
            if (Math.random() < 0.6) {
              // Breaking off the end of a jet: where it falls apart into drops.
              const j = Math.floor(Math.random() * STRALEN.length), s = 0.6 + Math.random() * 0.4;
              const v = straalV[j], tt = s * straalT[j];
              d.p.copy(bron).addScaledVector(v, tt).setY(bron.y + v.y * tt - 0.5 * ZWAARTE * tt * tt);
              d.v.copy(v).setY(v.y - ZWAARTE * tt).add(new Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.5));
            } else {
              // Splashing up where the main jet hits the floor.
              const v = straalV[0], tt = straalT[0];
              d.p.copy(bron).addScaledVector(v, tt).setY(0.015);
              const a = Math.random() * Math.PI * 2, k = (0.3 + Math.random() * 0.6) * straal;
              d.v.set(Math.cos(a) * k, (0.5 + Math.random() * 0.9) * straal, Math.sin(a) * k);
            }
            d.uit = false;
          }
        } else {
          d.v.y -= ZWAARTE * dt;
          d.p.addScaledVector(d.v, dt);
          if (d.p.y <= 0.01) { d.uit = true; d.wacht = Math.random() * 0.2; }
        }
        if (!d.uit) inLucht++;
        if (d.uit) {
          dummy.position.copy(bron);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(0);
        } else {
          dummy.position.copy(d.p);
          kijk.copy(d.p).add(d.v);
          dummy.lookAt(kijk);
          const snel = d.v.length();
          dummy.scale.set(1, 1, Math.min(2.4, 1 + snel * 0.45));
        }
        dummy.updateMatrix();
        dm.setMatrixAt(i, dummy.matrix);
      }
      dm.instanceMatrix.needsUpdate = true;
    }
    // The canvas draws on demand: keep asking for frames while anything moves. A repaired leak
    // comes to rest (no jet, the last water off the wall, every drop landed, the stain grown):
    // then it stops. Before, it redrew 60 times a second for as long as the house stood open,
    // through the whole form and the drying film (review 01-12-2026). An unrepaired leak keeps
    // running: that is the story it tells.
    const rust = t > 10 && straal < 0.001 && nastroom < 0.001 && inLucht === 0;
    if (zicht > 0 && !reduced && !rust) invalidate();
  });

  if (!g || !mats) return null;
  const langs: [number, number, number] = [0, 0, Math.PI / 2];
  return (
    <>
      {/* the puddle, over the whole room's floor; the shader decides what is wet */}
      <mesh position={[g.k.x + g.k.w / 2, g.yf + 0.012, g.k.z + g.k.l / 2]} rotation={[-Math.PI / 2, 0, 0]} material={mats.plas} renderOrder={2}>
        <planeGeometry args={[g.k.w, g.k.l]} />
      </mesh>

      {/* the wall soaking up, over the whole wall */}
      <group ref={vlekRef} position={g.muurMidden} rotation={[0, g.m.rot, 0]} visible={false}>
        <mesh position={[0, Math.min(1.25, huis.muurH) / 2, 0.003]} material={mats.vlek} renderOrder={2}>
          <planeGeometry args={[g.m.L - 0.04, Math.min(1.25, huis.muurH)]} />
        </mesh>
      </group>

      {/* everything at the hole, in the wall's frame */}
      <group position={g.gat} rotation={[0, g.m.rot, 0]}>
        <group ref={kapot} visible={false}>
          <group position={[0, GAT_Y, 0]}>
            {/* the brick behind the plaster */}
            <mesh position={[0, 0, 0.001]} material={mats.gat}>
              <planeGeometry args={[0.5, 0.37]} />
            </mesh>
            {/* the broken plaster and tile around it */}
            <mesh geometry={lip} material={lipMats} castShadow receiveShadow />
            {/* cold (below, split) and hot (above, with the tee and the riser to the shower) */}
            <mesh position={[0, KOUD_Y, PIJP_Z]} rotation={langs} material={koper}>
              <cylinderGeometry args={[PIJP_R, PIJP_R, PIJP_HALF * 2, 14]} />
            </mesh>
            <mesh position={[0, WARM_Y, PIJP_Z]} rotation={langs} material={koper}>
              <cylinderGeometry args={[PIJP_R, PIJP_R, PIJP_HALF * 2, 14]} />
            </mesh>
            <mesh position={[STIJG_X, (WARM_Y + 0.195) / 2, PIJP_Z]} material={koper}>
              <cylinderGeometry args={[PIJP_R, PIJP_R, 0.195 - WARM_Y, 14]} />
            </mesh>
            <mesh position={[STIJG_X, WARM_Y, PIJP_Z]} material={messing}>
              <sphereGeometry args={[PIJP_R * 1.45, 14, 10]} />
            </mesh>
            {/* couplings */}
            {[-0.19, 0.16].map((x) => (
              <mesh key={x} position={[x, KOUD_Y, PIJP_Z]} rotation={langs} material={messing}>
                <cylinderGeometry args={[PIJP_R * 1.3, PIJP_R * 1.3, 0.035, 14]} />
              </mesh>
            ))}
            <mesh position={[-0.16, WARM_Y, PIJP_Z]} rotation={langs} material={messing}>
              <cylinderGeometry args={[PIJP_R * 1.3, PIJP_R * 1.3, 0.035, 14]} />
            </mesh>
            {/* the split: a torn, bulging piece of the cold pipe */}
            <mesh position={[SCHEUR_X, KOUD_Y, PIJP_Z]} rotation={langs} material={scheur}>
              <cylinderGeometry args={[PIJP_R * 1.12, PIJP_R * 1.12, 0.028, 14]} />
            </mesh>
            {/*
              the repair clamp: the back half behind the pipe, the front half slides in from the
              room and closes over the split, with a rubber lining and two bolted lugs
            */}
            <group ref={klemAchter} position={[SCHEUR_X, KOUD_Y, PIJP_Z]} rotation={langs} visible={false}>
              <mesh material={inox}>
                <cylinderGeometry args={[KLEM_R, KLEM_R, KLEM_L, 18, 1, true, Math.PI / 2, Math.PI]} />
              </mesh>
            </group>
            <group ref={klemVoor} position={[SCHEUR_X, KOUD_Y, PIJP_Z]} visible={false}>
              <group rotation={langs}>
                <mesh material={inox} castShadow>
                  <cylinderGeometry args={[KLEM_R, KLEM_R, KLEM_L, 18, 1, false, -Math.PI / 2, Math.PI]} />
                </mesh>
                <mesh material={rubber}>
                  <cylinderGeometry args={[KLEM_R * 0.92, KLEM_R * 0.92, KLEM_L * 1.04, 18, 1, true, -Math.PI / 2, Math.PI]} />
                </mesh>
              </group>
              {[1, -1].map((kant) => (
                <group key={kant} position={[0, kant * (KLEM_R + 0.007), 0.002]}>
                  <mesh material={inox}>
                    <boxGeometry args={[KLEM_L * 0.9, 0.012, 0.02]} />
                  </mesh>
                  {[-0.02, 0.02].map((x) => (
                    <mesh key={x} position={[x, kant * 0.007, 0]} material={inox}>
                      <cylinderGeometry args={[0.0055, 0.0055, 0.01, 6]} />
                    </mesh>
                  ))}
                </group>
              ))}
            </group>
            {/* water running down the wall from the bottom of the hole */}
            <mesh position={[SCHEUR_X, -GAT_Y + (GAT_Y - 0.16) / 2, LIP + 0.004]} material={mats.stroom} renderOrder={3}>
              <planeGeometry args={[0.55, GAT_Y - 0.16]} />
            </mesh>
          </group>
        </group>
        <instancedMesh ref={puin} args={[undefined, undefined, brokken.length]} frustumCulled={false} castShadow>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial roughness={0.95} />
        </instancedMesh>
        {straalMats.map((m, j) => (
          <mesh key={j} geometry={buis} material={m} frustumCulled={false} renderOrder={4} />
        ))}
        <instancedMesh ref={druppels} args={[undefined, undefined, aantal]} frustumCulled={false}>
          <sphereGeometry args={[0.008, 6, 5]} />
          <meshStandardMaterial color="#e2f2ff" transparent opacity={0.88} roughness={0.04} metalness={0.1} emissive="#4f9ad6" emissiveIntensity={0.5} />
        </instancedMesh>
      </group>
    </>
  );
}
