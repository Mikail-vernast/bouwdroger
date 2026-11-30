import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Color, DoubleSide, ExtrudeGeometry, type Group, InstancedMesh, MeshStandardMaterial, Object3D, Path, ShaderMaterial, Shape, Vector2, Vector3,
} from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { BARST, lekKamer, lekPlek, lekTijdlijn } from "./plaatsing";
import { GAT_FRAG, PLAS_FRAG, STROOM_FRAG, VLAK_VERT, VLEK_FRAG } from "./shaders";

/*
  "Lek of leiding": a water pipe inside the bathroom wall bursts.

  The wall breaks open: a ragged patch of plaster and tile flies out and lands on the floor,
  and behind it you see the brick, two copper pipes (hot and cold) with a brass tee and the
  riser to the shower. The lower pipe is split. Water sprays out of the crack, runs down the
  wall in rivulets, and a puddle spreads over the floor while the wall soaks up around the
  hole and from the floor. After a few seconds the jet settles into a steady flow (or stops,
  once the leak is repaired); the damage stays.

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

interface Props {
  hersteld: boolean;
  reduced: boolean;
}

export default function LekEffect({ hersteld, reduced }: Props) {
  const huis = useHuis();
  const invalidate = useThree((s) => s.invalidate);
  const kamer = useMemo(() => lekKamer(huis.kamers.filter((k) => k.verdieping === huis.act)), [huis.kamers, huis.act]);
  const plek = useMemo(
    () => (kamer ? lekPlek(kamer, huis.hoek, huis.meubels, huis.w, huis.l) : null),
    [kamer, huis.hoek, huis.meubels, huis.w, huis.l],
  );

  /* ── where things are ── */
  const g = useMemo(() => {
    if (!plek) return null;
    const { kamer: k, muur: m, u } = plek;
    const yf = huis.yf;
    const wereld = (uu: number, n: number, h: number) => { const [x, z] = m.p(uu, n); return new Vector3(x, yf + h, z); };
    const gat = wereld(u, m.n0, 0);
    const muurMidden = wereld(m.L / 2, m.n0, 0);
    // The jet lands some 30 cm out; the puddle grows from there.
    const landing = wereld(u + SCHEUR_X, m.n0 + 0.3, 0);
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

  /* ── shaders ── */
  const mats = useMemo(() => {
    if (!g) return null;
    const basis = { vertexShader: VLAK_VERT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
    return {
      plas: new ShaderMaterial({
        ...basis, fragmentShader: PLAS_FRAG,
        uniforms: {
          uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 },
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
  useEffect(() => () => { lip.dispose(); [...lipMats, koper, messing, scheur].forEach((m) => m.dispose()); }, [lip, lipMats, koper, messing, scheur]);

  /* ── spray: one instanced mesh, simple ballistics, in the wall's frame ── */
  const aantal = budget3D() === "meteen" ? 140 : 50;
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

  const t0 = useRef<number | null>(null);
  const kapot = useRef<Group>(null);
  const vlekRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!g || !mats) return;
    // Only once the house stands open: the leak is inside, behind the facade.
    const zicht = Math.min(1, Math.max(0, (huis.open.current - 0.85) / 0.15));
    if (zicht <= 0) t0.current = null;
    else if (t0.current === null) t0.current = performance.now();
    const t = reduced ? 20 : t0.current === null ? 0 : (performance.now() - t0.current) / 1000;
    const { straal, loop, plas, muur } = lekTijdlijn(t, hersteld);
    const open = zicht > 0 && t >= BARST;

    mats.plas.uniforms.uGroei.value = plas;
    mats.plas.uniforms.uTijd.value = t;
    mats.plas.uniforms.uStraal.value = reduced ? 0 : straal;
    mats.plas.uniforms.uZicht.value = zicht;
    mats.vlek.uniforms.uGroei.value = muur;
    mats.vlek.uniforms.uZicht.value = open ? zicht : 0;
    mats.stroom.uniforms.uTijd.value = reduced ? 3 : t;
    mats.stroom.uniforms.uSterk.value = Math.max(straal, hersteld ? 0 : 0.35) * loop;
    mats.stroom.uniforms.uReik.value = loop;
    mats.stroom.uniforms.uZicht.value = zicht;
    mats.gat.uniforms.uNat.value = muur;
    if (kapot.current) kapot.current.visible = open;
    if (vlekRef.current) vlekRef.current.visible = open;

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
    if (dm) {
      const dt = Math.min(delta, 1 / 30);
      const actief = open && !reduced;
      for (let i = 0; i < deeltjes.length; i++) {
        const d = deeltjes[i];
        if (d.uit) {
          d.wacht -= dt;
          if (actief && d.wacht <= 0 && Math.random() < 0.1 + straal * 0.9) {
            // A fan out of the split: forward into the room and a little up and sideways.
            // A weak flow only spills over the pipe and falls.
            const kracht = 0.12 + straal * (0.9 + Math.random() * 1.5);
            d.p.copy(bron).add(new Vector3((Math.random() - 0.5) * 0.02, 0, 0));
            d.v.set((Math.random() - 0.5) * 1.0 * straal, (0.1 + Math.random() * 0.9) * straal, kracht);
            d.uit = false;
          }
        } else {
          d.v.y -= ZWAARTE * dt;
          d.p.addScaledVector(d.v, dt);
          if (d.p.y <= 0.01) { d.uit = true; d.wacht = Math.random() * 0.2; }
        }
        if (d.uit) {
          dummy.position.copy(bron);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar(0);
        } else {
          dummy.position.copy(d.p);
          kijk.copy(d.p).add(d.v);
          dummy.lookAt(kijk);
          const snel = d.v.length();
          dummy.scale.set(1, 1, Math.min(6, 1 + snel * 1.4));
        }
        dummy.updateMatrix();
        dm.setMatrixAt(i, dummy.matrix);
      }
      dm.instanceMatrix.needsUpdate = true;
    }
    // The canvas draws on demand: keep asking for frames while anything moves.
    if (zicht > 0 && !reduced) invalidate();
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
        <mesh position={[0, 0.625, 0.003]} material={mats.vlek} renderOrder={2}>
          <planeGeometry args={[g.m.L - 0.04, 1.25]} />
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
        <instancedMesh ref={druppels} args={[undefined, undefined, aantal]} frustumCulled={false}>
          <sphereGeometry args={[0.011, 6, 5]} />
          <meshStandardMaterial color="#e2f2ff" transparent opacity={0.88} roughness={0.04} metalness={0.1} emissive="#4f9ad6" emissiveIntensity={0.5} />
        </instancedMesh>
      </group>
    </>
  );
}
