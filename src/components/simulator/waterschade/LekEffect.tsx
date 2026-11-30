import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { DoubleSide, InstancedMesh, Object3D, ShaderMaterial, Vector3, type Mesh } from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { lekKamer, lekPlek, lekTijdlijn } from "./plaatsing";
import { PLAS_FRAG, VLAK_VERT, VLEK_FRAG } from "./shaders";

/*
  "Lek of leiding": a copper pipe along the far wall of the bathroom bursts. Water sprays
  into the room, a puddle spreads over the floor with ripples where the jet lands, and the
  wall soaks up from the floor and around the burst. After a few seconds the jet settles
  into a trickle that keeps going (or stops, when the leak has been repaired); the puddle
  and the stain stay.

  Plain meshes and two small shaders, no fluid simulation: it has to run on a phone.
*/

const PIJP_Y = 0.42;
const ZWAARTE = 9.8;

interface Props {
  hersteld: boolean;
  reduced: boolean;
}

export default function LekEffect({ hersteld, reduced }: Props) {
  const huis = useHuis();
  const invalidate = useThree((s) => s.invalidate);
  const kamer = useMemo(() => lekKamer(huis.kamers.filter((k) => k.verdieping === huis.act)), [huis.kamers, huis.act]);
  const plek = useMemo(() => (kamer ? lekPlek(kamer, huis.hoek) : null), [kamer, huis.hoek]);

  /* ── geometry in world metres ── */
  const g = useMemo(() => {
    if (!plek) return null;
    const { kamer: k, as, vast, binnen, van, tot, bres } = plek;
    const yf = huis.yf;
    // A point on the wall at distance `a` along it, `d` into the room, height `h` above the floor.
    const op = (a: number, d: number, h: number) =>
      as === "z" ? new Vector3(a, yf + h, vast + binnen * d) : new Vector3(vast + binnen * d, yf + h, a);
    const normaal = as === "z" ? new Vector3(0, 0, binnen) : new Vector3(binnen, 0, 0);
    const langs = as === "z" ? new Vector3(1, 0, 0) : new Vector3(0, 0, 1);
    const bron = op(bres, 0.05, PIJP_Y);
    const pijpMidden = op((van + tot) / 2, 0.05, PIJP_Y);
    const pijpLengte = tot - van;
    // The jet lands about a metre into the room: the puddle grows from there and from the wall.
    const plasMidden = op(bres, 0.55, 0);
    const wandLengte = tot - van + 0.5;
    const wandMidden = op((van + tot) / 2, 0.012, 0.52);
    return { k, yf, bron, pijpMidden, pijpLengte, normaal, langs, plasMidden, wandLengte, wandMidden, as, binnen, bres, van };
  }, [plek, huis.yf]);

  /* ── materials ── */
  const plasMat = useMemo(() => {
    if (!g) return null;
    return new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: PLAS_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: {
        uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 },
        uMaat: { value: [g.k.w, g.k.l] },
        // The landing spot in the plane's local metres (origin = room corner).
        uBron: { value: [g.plasMidden.x - g.k.x, g.plasMidden.z - g.k.z] },
      },
    });
  }, [g]);
  const vlekMat = useMemo(() => {
    if (!g) return null;
    return new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: VLEK_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: {
        uGroei: { value: 0 }, uZicht: { value: 0 },
        uMaat: { value: [g.wandLengte, 1.04] },
        uBron: { value: [g.bres - (g.van - 0.25), PIJP_Y] },
      },
    });
  }, [g]);
  useEffect(() => () => { plasMat?.dispose(); vlekMat?.dispose(); }, [plasMat, vlekMat]);

  /* ── spray: one instanced mesh, simple ballistics ── */
  const aantal = budget3D() === "meteen" ? 56 : 24;
  const druppels = useRef<InstancedMesh>(null);
  const deeltjes = useMemo(
    () => Array.from({ length: aantal }, () => ({ p: new Vector3(), v: new Vector3(), uit: true, wacht: Math.random() * 0.6 })),
    [aantal],
  );
  const dummy = useMemo(() => new Object3D(), []);
  const kijk = useMemo(() => new Vector3(), []);

  /* ── camera: move in on the leak ── */
  useEffect(() => {
    if (!g) return;
    const half = 0.9;
    const punt = {
      pts: [
        g.bron.clone().addScaledVector(g.langs, -half), g.bron.clone().addScaledVector(g.langs, half),
        g.plasMidden.clone().addScaledVector(g.normaal, 0.9), new Vector3(g.bron.x, g.yf + 1.1, g.bron.z),
      ],
      schaal: 0.55, passend: true,
    };
    huis.brandpunt.current = punt;
    invalidate();
    return () => { if (huis.brandpunt.current === punt) huis.brandpunt.current = null; };
  }, [g, huis.brandpunt, invalidate]);

  const t0 = useRef<number | null>(null);
  const pijp = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!g || !plasMat || !vlekMat) return;
    const open = huis.open.current;
    // Only once the house stands open: the leak is inside, behind the facade.
    const zicht = Math.min(1, Math.max(0, (open - 0.85) / 0.15));
    if (zicht <= 0) { t0.current = null; }
    else if (t0.current === null) t0.current = performance.now();
    const t = reduced ? 20 : t0.current === null ? 0 : (performance.now() - t0.current) / 1000;
    const { straal, plas, muur } = lekTijdlijn(t, hersteld);

    plasMat.uniforms.uGroei.value = plas;
    plasMat.uniforms.uTijd.value = t;
    plasMat.uniforms.uStraal.value = reduced ? 0 : straal;
    plasMat.uniforms.uZicht.value = zicht;
    vlekMat.uniforms.uGroei.value = muur;
    vlekMat.uniforms.uZicht.value = zicht;
    if (pijp.current) pijp.current.visible = zicht > 0;

    const m = druppels.current;
    if (m) {
      const dt = Math.min(delta, 1 / 30);
      const actief = zicht > 0 && !reduced;
      for (let i = 0; i < deeltjes.length; i++) {
        const d = deeltjes[i];
        if (d.uit) {
          d.wacht -= dt;
          if (actief && d.wacht <= 0 && Math.random() < 0.15 + straal * 0.85) {
            // A fan of water out of the crack: mostly into the room and up, a little along the pipe.
            // With a weak jet the drops only dribble down the pipe.
            const kracht = 0.15 + straal * (1.6 + Math.random() * 1.2);
            d.p.copy(g.bron);
            d.v.copy(g.normaal).multiplyScalar(kracht)
              .addScaledVector(g.langs, (Math.random() - 0.5) * 0.9 * straal)
              .setY((0.4 + Math.random() * 1.1) * straal);
            d.uit = false;
          }
        } else {
          d.v.y -= ZWAARTE * dt;
          d.p.addScaledVector(d.v, dt);
          if (d.p.y <= g.yf + 0.01) { d.uit = true; d.wacht = Math.random() * 0.25; }
        }
        if (d.uit) {
          dummy.position.copy(g.bron);
          dummy.scale.setScalar(0);
        } else {
          dummy.position.copy(d.p);
          kijk.copy(d.p).add(d.v);
          dummy.lookAt(kijk);
          const rek = Math.min(4, 1 + d.v.length() * 0.8);
          dummy.scale.set(1, 1, rek);
        }
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      }
      m.instanceMatrix.needsUpdate = true;
    }
    // The canvas draws on demand: keep asking for frames while the water moves.
    if (zicht > 0 && !reduced) invalidate();
  });

  if (!g || !plasMat || !vlekMat) return null;
  const pijpRot: [number, number, number] = g.as === "z" ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0];
  const wandRot: [number, number, number] = g.as === "z" ? [0, 0, 0] : [0, Math.PI / 2, 0];
  return (
    <group>
      {/* the pipe, with a dark split where it burst */}
      <mesh ref={pijp} position={g.pijpMidden} rotation={pijpRot} castShadow>
        <cylinderGeometry args={[0.022, 0.022, g.pijpLengte, 12]} />
        <meshStandardMaterial color="#b87a4b" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={g.bron} rotation={pijpRot}>
        <cylinderGeometry args={[0.027, 0.027, 0.05, 12]} />
        <meshStandardMaterial color="#5a3a26" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* the puddle over the whole room's floor; the shader decides what is wet */}
      <mesh position={[g.k.x + g.k.w / 2, g.yf + 0.012, g.k.z + g.k.l / 2]} rotation={[-Math.PI / 2, 0, 0]} material={plasMat} renderOrder={2}>
        <planeGeometry args={[g.k.w, g.k.l]} />
      </mesh>
      {/* the wall soaking up */}
      <mesh position={g.wandMidden} rotation={wandRot} material={vlekMat} renderOrder={2}>
        <planeGeometry args={[g.wandLengte, 1.04]} />
      </mesh>
      <instancedMesh ref={druppels} args={[undefined, undefined, aantal]} frustumCulled={false}>
        <sphereGeometry args={[0.028, 8, 6]} />
        <meshStandardMaterial color="#d8efff" transparent opacity={0.9} roughness={0.05} metalness={0.1} emissive="#4f9ad6" emissiveIntensity={0.55} />
      </instancedMesh>
    </group>
  );
}
