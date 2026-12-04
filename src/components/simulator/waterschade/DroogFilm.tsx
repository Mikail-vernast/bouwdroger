import { Suspense, forwardRef, useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Color, CylinderGeometry, type Group, MeshStandardMaterial, type ShaderMaterial, TubeGeometry, Vector3 } from "three";
import { Druppels3D, Luchtstroom3D, Toestel3D, ToestelVangnet, type Geplaatst } from "@/huis3d/3d/onderdelen";
import { DROOG_DUUR, VAL, aankomst, droogStand, plaatsDuur, stuit, type Film } from "@/huis3d/film";
import type { Kamer } from "@/huis3d/woning";
import type { Droogplan } from "./droogplan";
import type { WaterKaart } from "./plaatsing";

/*
  The drying, shown once the visitor has said what is wet (Brent 01-12-2026, designed with
  Codex). One clock, beat by beat:

    0 s      the damage as answered, held for a moment;
    1 s      with water still standing: the water vacuum lands and the water sinks away (3 s);
    then     the dehumidifiers and fans drop in one by one (the drop of the site simulator);
    then     they start up one after the other; air streams, moisture drifts to the dryers, and
             the stain dries away from each device outward; the damp on the walls sinks;
    end      the fans run down, the devices stay: what is left is a dry room with a faint mark.

  The house renders on demand: this clock asks for frames only while the film runs. (The site
  simulator's `werkend` switches the whole canvas to 60 frames a second for good.)
*/

/** What NatSchade reads per frame: is the film on, how far the vacuum and the drying are (0..1). */
export interface Droging { actief: boolean; pomp: number; droog: number }

const HOUD = 1.0;
const POMP_LAND = 0.6;
const POMP_ZUIG = 3.0;
const DROGEN = DROOG_DUUR + 1;
const VALHOOGTE = 1.8;

interface Props {
  plan: Droogplan;
  kamers: Kamer[];
  kaart: WaterKaart;
  /** How far the water walked: the cells beyond it are dry floor, the mask need not reach them. */
  bereik: number;
  vloer: ShaderMaterial;
  yf: number;
  reduced: boolean;
  droging: { current: Droging };
}

/** The end state, for reduced motion: one object, not a new one every frame. */
const KLAAR_FILM: Film = { modus: "drogen", van: 0, tot: 1, duur: DROGEN, naloop: 1, start: 0, vast: true };

export default function DroogFilm({ plan, kamers, kaart, bereik, vloer, yf, reduced, droging }: Props) {
  const invalidate = useThree((s) => s.invalidate);
  const n = plan.toestellen.length;
  const plaatsStart = HOUD + (plan.pomp ? POMP_LAND + POMP_ZUIG - 0.4 : 0);
  const drogenStart = plaatsStart + plaatsDuur(n, false);
  const einde = drogenStart + DROGEN;

  const film = useRef<Film>({ modus: "plaatsen", van: 0, tot: 0, duur: plaatsDuur(n, false), toestellen: n, start: -1, vast: false });
  const geplaatst = useMemo<Geplaatst[]>(() => plan.toestellen.map((t, i) => {
    const k = kamers.find((kk) => kk.id === t.kamer)!;
    return { k: t.k, kamer: t.kamer, x: t.x - k.x, z: t.z - k.z, n: t.n, a: aankomst(i, n) };
  }), [plan, kamers, n]);

  // The drying mask: from every device, out to the farthest wet cell.
  useEffect(() => {
    // The vacuum first: with eight devices it would otherwise fall off the end of the array.
    const pts = [...(plan.pomp ? [[plan.pomp.x, plan.pomp.z] as const] : []), ...plan.toestellen.map((t) => [t.x, t.z] as const)].slice(0, 8);
    const u = vloer.uniforms;
    pts.forEach(([x, z], i) => (u.uDroogPunt.value[i] as { set: (a: number, b: number) => void }).set(x, z));
    u.uDroogN.value = pts.length;
    let ver = 1;
    for (let j = 0; j < kaart.nz; j++) for (let i = 0; i < kaart.nx; i++) {
      if (!(kaart.afstand[j * kaart.nx + i] <= bereik)) continue;
      const x = (i + 0.5) * kaart.cel, z = (j + 0.5) * kaart.cel;
      let d = Infinity;
      for (const [px, pz] of pts) d = Math.min(d, Math.hypot(x - px, z - pz));
      if (Number.isFinite(d)) ver = Math.max(ver, d);
    }
    u.uDroogBereik.value = ver + 0.6;
  }, [plan, vloer, kaart, bereik]);

  // The clock starts once the device models are in (Suspense below), so no drop is missed.
  const t0 = useRef(-1);
  const klaar = () => { if (t0.current < 0) { t0.current = performance.now(); invalidate(); } };
  useEffect(() => () => { droging.current = { actief: false, pomp: 0, droog: 0 }; }, [droging]);

  const pompRef = useRef<Group>(null);
  useFrame(() => {
    const d = droging.current;
    d.actief = true;
    if (reduced) {
      film.current = KLAAR_FILM;
      d.pomp = plan.pomp ? 1 : 0;
      d.droog = 1;
      return;
    }
    if (t0.current < 0) return;
    const t = (performance.now() - t0.current) / 1000;
    const f = film.current;
    if (t >= plaatsStart && f.modus === "plaatsen" && f.start < 0) f.start = t0.current + plaatsStart * 1000;
    if (t >= drogenStart && f.modus === "plaatsen") {
      film.current = { modus: "drogen", van: 0, tot: 1, duur: DROGEN, naloop: 1, start: t0.current + drogenStart * 1000, vast: false };
    }
    d.pomp = plan.pomp ? Math.min(1, Math.max(0, (t - HOUD - POMP_LAND) / POMP_ZUIG)) : 0;
    d.droog = film.current.modus === "drogen" ? droogStand(film.current) : 0;
    const pg = pompRef.current;
    if (pg && plan.pomp) {
      const p = Math.min(1, Math.max(0, (t - HOUD) / VAL));
      const er = t >= HOUD;
      pg.position.y = yf + (1 - stuit(p)) * VALHOOGTE;
      // It hums while it sucks.
      const zuigt = d.pomp > 0 && d.pomp < 1;
      pg.position.x = plan.pomp.x + (zuigt ? Math.sin(t * 60) * 0.004 : 0);
      pg.scale.setScalar(er ? 1 : 1e-4);
    }
    // Frames only while something moves, plus the time the fans need to run down.
    if (t < einde + 2.5) invalidate();
  });

  return (
    <>
      {plan.pomp && <Pomp ref={pompRef} x={plan.pomp.x} z={plan.pomp.z} yf={yf} kamer={kamers.find((k) => k.id === plan.pomp!.kamer) ?? null} />}
      {/* A model that fails to load drops only the devices: the clock still runs, the floor still dries. */}
      <ToestelVangnet terugval={<Klaar onKlaar={klaar} />}>
        <Suspense fallback={null}>
          <Klaar onKlaar={klaar} />
          {plan.toestellen.map((t, i) => (
            <Toestel3D key={`${t.k}-${i}`} k={t.k} x={t.x} y={yf} z={t.z} aankomst={geplaatst[i].a} werkend film={film} />
          ))}
          <Luchtstroom3D kamers={kamers} plaatsingen={geplaatst} yf={yf} film={film} />
          <Druppels3D kamers={kamers} plaatsingen={geplaatst} yf={yf} vocht={1} film={film} />
        </Suspense>
      </ToestelVangnet>
    </>
  );
}

/** Mounts once everything above it in the Suspense has loaded. */
function Klaar({ onKlaar }: { onKlaar: () => void }) {
  useEffect(() => { onKlaar(); }, [onKlaar]);
  return null;
}

/* ── the water vacuum: a drum on castors with a hose to a floor nozzle ── */


const Pomp = forwardRef<Group, { x: number; z: number; yf: number; kamer: Kamer | null }>(function Pomp({ x, z, yf, kamer }, ref) {
  const delen = useMemo(() => {
    const rood = new MeshStandardMaterial({ color: new Color("#c62828"), roughness: 0.45, metalness: 0.1 });
    const grijs = new MeshStandardMaterial({ color: new Color("#2b2f33"), roughness: 0.55, metalness: 0.3 });
    const inox = new MeshStandardMaterial({ color: new Color("#b9bec3"), roughness: 0.3, metalness: 0.8 });
    // The nozzle lies towards the middle of the room, where the water is.
    const mx = kamer ? kamer.x + kamer.w / 2 : x + 0.8, mz = kamer ? kamer.z + kamer.l / 2 : z + 0.6;
    const len = Math.hypot(mx - x, mz - z) || 1;
    const reik = Math.min(1.1, len);
    const dx = ((mx - x) / len) * reik, dz = ((mz - z) / len) * reik;
    const slang = new TubeGeometry(new CatmullRomCurve3([
      new Vector3(0, 0.5, 0), new Vector3(dx * 0.25, 0.62, dz * 0.25), new Vector3(dx * 0.65, 0.22, dz * 0.65), new Vector3(dx, 0.04, dz),
    ]), 24, 0.022, 8, false);
    return {
      mats: [rood, grijs, inox],
      vat: { geo: new CylinderGeometry(0.2, 0.18, 0.42, 22).translate(0, 0.27, 0), mat: inox },
      kop: { geo: new CylinderGeometry(0.21, 0.21, 0.12, 22).translate(0, 0.54, 0), mat: rood },
      voet: { geo: new CylinderGeometry(0.23, 0.23, 0.05, 22).translate(0, 0.055, 0), mat: grijs },
      slang: { geo: slang, mat: grijs },
      mond: { geo: new CylinderGeometry(0.03, 0.03, 0.3, 8).rotateZ(Math.PI / 2).rotateY(-Math.atan2(dz, dx)).translate(dx, 0.03, dz), mat: grijs },
    };
  }, [x, z, kamer]);
  useEffect(() => () => {
    delen.mats.forEach((m) => m.dispose());
    [delen.vat, delen.kop, delen.voet, delen.slang, delen.mond].forEach((d) => d.geo.dispose());
  }, [delen]);
  return (
    <group ref={ref} position={[x, yf, z]} scale={1e-4}>
      {[delen.vat, delen.kop, delen.voet, delen.slang, delen.mond].map((d, i) => <mesh key={i} geometry={d.geo} material={d.mat} castShadow />)}
    </group>
  );
});
