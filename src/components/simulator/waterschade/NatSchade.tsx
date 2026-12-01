import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Color, type InstancedMesh, type Mesh, Object3D, ShaderMaterial, SphereGeometry, MeshStandardMaterial, Vector2, Vector3, Vector4 } from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { H } from "@/huis3d/maten";
import { WONING, type Dak, type Kamer, type Wand } from "@/huis3d/woning";
import type { Keuze } from "@/components/simulator/WaterschadeAanvraag.copy";
import { VLAK_VERT } from "./shaders";
import { KAMER_RAND_FRAG, MUUR_VOCHT_FRAG, NAT_VERT, PLAFOND_VLEK_FRAG, PUT_BODEM_FRAG, PUT_RAND_FRAG, PUT_VERT, PUT_WAND_FRAG, VOCHT_VLOER_FRAG } from "./natShaders";
import {
  BARST, BLUS_OPEN, DAK_STRAAL, OVERSTROMING_OPEN, brandPlekVoor, dakGat, dakVlak, lekKamerVoor, hoofdKamer, natteKamers, vloedBron, stapNaar, vrijPunt, zichtbareVloer,
} from "./plaatsing";

/*
  "What is wet", shown: the damage the visitor ticks, for every cause, in the rooms the damage
  reached (the cause's own room, then the rooms next door up to the number of rooms ticked).

  - floor: damp blotches with dried rims;
  - walls: damp rising from the skirting, with a salt ring and mould;
  - ceiling: the ceiling of a cut-open storey isn't drawn, so the leak shows where a visitor would
    see it from the room: a brown ringed stain hanging from the ceiling line on the far walls, and
    drops falling from the ceiling height onto the floor;
  - under the floor: a patch of floor broken open, the build-up in section (finish, screed with
    the heating pipes, soaked insulation) and water standing on the slab.

  Only what is ticked shows; untick it and it fades away. The cause's own water (the jet, the
  stream from the roof, the flood) stays the effect's own: this is the damage that remains.
*/

type Nat = Keuze["nat"];

interface Props {
  oorzaak: Keuze["oorzaak"] | null;
  nat: Nat[];
  omvang: Keuze["omvang"] | null;
  grootte: Keuze["grootte"] | null;
  dak: Dak;
  reduced: boolean;
}

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
/** How long after the cause is picked its damage has arrived, so the overlay doesn't run ahead of it. */
const START: Record<Keuze["oorzaak"], number> = { lek: BARST + 2.5, overstroming: OVERSTROMING_OPEN + 4, dak: DAK_STRAAL + 2.5, bluswater: BLUS_OPEN + 2.5, anders: 0.6 };
const GROEI = 2.2;
const NATTE_RUIMTES = ["Badkamer", "Keuken", "Toilet", "Wasplaats"];
/** The opened-up floor: size on the floor and the depth of the build-up. */
const PUT = { b: 0.9, d: 0.7, diep: 0.17 };
const DRUP_N = 3;
const DRUP_PERIODE = 1.15;
/** Drops keep falling this long; after that only the stains stay (and the house can rest). */
const DRUP_DUUR = 26;

export default function NatSchade({ oorzaak, nat, omvang, grootte, dak, reduced }: Props) {
  const huis = useHuis();
  const invalidate = useThree((s) => s.invalidate);
  const camera = useThree((s) => s.camera);
  const { w, l, yf, lagen } = huis;
  const act = huis.act;

  /* ── where: the cause's room, then its neighbours ── */
  // The same room the cause's own effect plays in (same functions, same answers).
  const bron = useMemo<Kamer | null>(() => {
    const op = huis.kamers.filter((k) => k.verdieping === act);
    if (oorzaak === "lek") return lekKamerVoor(op, grootte);
    if (oorzaak === "bluswater") return brandPlekVoor(huis.kamers, huis.ramen, w, l, act, grootte)?.kamer ?? null;
    if (oorzaak === "dak" && act === lagen - 1) return dakGat(dakVlak(dak, w, l, lagen, WONING[huis.woning].buren), huis.kamers, w, l, lagen, huis.hoek).kamer;
    if (oorzaak === "overstroming") return vloedBron(huis.kamers, act, grootte);
    return hoofdKamer(op, grootte);
  }, [oorzaak, grootte, huis.kamers, huis.ramen, huis.woning, huis.hoek, act, dak, w, l, lagen]);
  const kamers = useMemo(
    // A flood with no answer yet covers the storey, like its water does.
    () => natteKamers(bron, huis.kamers.filter((k) => k.verdieping === act), omvang ?? (oorzaak === "overstroming" ? "verdieping" : "een"), grootte),
    [bron, huis.kamers, act, oorzaak, omvang, grootte],
  );
  const hoofd = kamers[0] ?? null;

  /* ── floor ── */
  const vloeren = useMemo(() => kamers.map((k, i) => {
    const mat = new ShaderMaterial({
      vertexShader: NAT_VERT, fragmentShader: VOCHT_VLOER_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
      uniforms: { uZicht: { value: 0 }, uZaad: { value: 3.1 + i * 7.7 }, uMaat: { value: new Vector2(k.w, k.l) } },
    });
    return { key: k.id, x: k.x + k.w / 2, z: k.z + k.l / 2, w: k.w, l: k.l, mat };
  }), [kamers]);
  useEffect(() => () => vloeren.forEach((v) => v.mat.dispose()), [vloeren]);

  /* ── which rooms: a blue band on the floor, as soon as the visitor said how much is wet ── */
  const randen = useMemo(() => kamers.map((k) => {
    const mat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: KAMER_RAND_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      uniforms: { uZicht: { value: 0 }, uPuls: { value: 1 }, uMaat: { value: new Vector2(k.w, k.l) } },
    });
    return { key: k.id, x: k.x + k.w / 2, z: k.z + k.l / 2, w: k.w, l: k.l, mat };
  }), [kamers]);
  useEffect(() => () => randen.forEach((r) => r.mat.dispose()), [randen]);
  const randRefs = useRef<Mesh[]>([]);
  const rand = useRef({ zicht: 0, puls: 1 });
  useEffect(() => { rand.current.puls = 1; }, [randen]);

  /* ── walls: damp from the floor up, and the ceiling stain on the far walls ── */
  const muren = useMemo(() => {
    const deuren = huis.openingen.filter((o) => o.verdieping === act);
    return kamers.flatMap((k) => WANDEN.map((wand) => {
      const m = muurVan(k, wand, w, l);
      const langsX = wand === "achter" || wand === "voor";
      const lijn = wand === "achter" ? k.z : wand === "voor" ? k.z + k.l : wand === "links" ? k.x : k.x + k.w;
      const gaten = deuren
        .filter((o) => (o.as === "x") === langsX && Math.abs(o.vast - lijn) < 0.2)
        .map((o) => {
          const [a, b] = [o.van, o.tot].map((v) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z);
          return [Math.min(a, b), Math.max(a, b)];
        });
      const gat = new Vector4(gaten[0]?.[0] ?? -1, gaten[0]?.[1] ?? -1, gaten[1]?.[0] ?? -1, gaten[1]?.[1] ?? -1);
      const band = new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: MUUR_VOCHT_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: { uHoog: { value: 0 }, uWater: { value: 0 }, uZicht: { value: 1 }, uMaat: { value: new Vector2(m.L, 1) }, uGat: { value: gat } },
      });
      // The ceiling stain only on a wall that stands to full height, around the middle of the
      // part the camera sees best (or right above where the drops fall, in the cause's room).
      // An attic has knee walls only: no wall up to a ceiling to stain.
      const plafond = m.hoog && huis.muurH >= H ? new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: PLAFOND_VLEK_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: { uZicht: { value: 0 }, uMidden: { value: m.L * 0.55 }, uMaat: { value: new Vector2(m.L, 1.2) } },
      }) : null;
      const [x, z] = m.p(m.L / 2, m.n0);
      return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, band, plafond };
    }));
  }, [kamers, huis.openingen, huis.muurH, act, w, l]);
  useEffect(() => () => muren.forEach((m) => { m.band.dispose(); m.plafond?.dispose(); }), [muren]);

  /* ── ceiling: drops onto free floor in the cause's room ── */
  const druppels = useMemo(() => {
    if (!hoofd) return [];
    const gebied = zichtbareVloer(hoofd, huis.hoek);
    const mx = (gebied.x0 + gebied.x1) / 2, mz = (gebied.z0 + gebied.z1) / 2;
    const uit: [number, number][] = [];
    for (const [dx, dz] of [[0, 0], [0.7, -0.45], [-0.55, 0.5]] as const) {
      const p = vrijPunt([mx + dx, mz + dz], gebied, [...huis.meubels, ...uit.map(([x, z]) => ({ vak: { x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3 } }))]);
      if (p) uit.push(p);
    }
    return uit.slice(0, DRUP_N);
  }, [hoofd, huis.hoek, huis.meubels]);
  const drup = useMemo(() => ({
    geo: new SphereGeometry(0.022, 8, 6).scale(1, 1.9, 1),
    mat: new MeshStandardMaterial({ color: new Color("#9fc4dc"), roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 }),
  }), []);
  useEffect(() => () => { drup.geo.dispose(); drup.mat.dispose(); }, [drup]);
  const drupRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);

  /* ── under the floor: a patch broken open on free floor in the cause's room ── */
  const put = useMemo(() => {
    if (!hoofd) return null;
    const gebied = zichtbareVloer(hoofd, huis.hoek);
    const mx = (gebied.x0 + gebied.x1) / 2, mz = (gebied.z0 + gebied.z1) / 2;
    // Clear of the furniture by the whole opening plus a margin (a worktop overhangs its footprint).
    const groot = huis.meubels.map((m) => ({ vak: { x0: m.vak.x0 - PUT.b / 2 - 0.3, x1: m.vak.x1 + PUT.b / 2 + 0.3, z0: m.vak.z0 - PUT.d / 2 - 0.3, z1: m.vak.z1 + PUT.d / 2 + 0.3 } }));
    const p = vrijPunt([mx, mz], gebied, groot) ?? vrijPunt([mx, mz], { x0: hoofd.x + 0.6, x1: hoofd.x + hoofd.w - 0.6, z0: hoofd.z + 0.6, z1: hoofd.z + hoofd.l - 0.6 }, groot);
    if (!p) return null;
    const [cx, cz] = p;
    const x0 = cx - PUT.b / 2, x1 = cx + PUT.b / 2, z0 = cz - PUT.d / 2, z1 = cz + PUT.d / 2;
    const tegel = NATTE_RUIMTES.includes(hoofd.naam);
    const afwerking = new Color(tegel ? "#d9d4cb" : "#b48a5a");
    const gemeen = { uKijk: { value: new Vector3(-1, -1, -1).normalize() }, uVloer: { value: yf }, uGat: { value: new Vector4(x0, z0, x1, z1) }, uZicht: { value: 0 } };
    const wandMat = (breed: number) => new ShaderMaterial({
      vertexShader: PUT_VERT, fragmentShader: PUT_WAND_FRAG, transparent: true, depthWrite: false,
      uniforms: { ...gemeen, uLift: { value: 0.011 }, uBreed: { value: breed }, uAfwerking: { value: afwerking } },
    });
    // Only the two far sides show: the near ones face away from the camera.
    const verZ = huis.hoek.kant === "voor" ? z0 : z1;
    const verX = huis.hoek.zij === "rechts" ? x0 : x1;
    const wanden = [
      { key: "z", pos: new Vector3(cx, yf - PUT.diep / 2, verZ), rot: huis.hoek.kant === "voor" ? 0 : Math.PI, b: PUT.b, mat: wandMat(PUT.b) },
      { key: "x", pos: new Vector3(verX, yf - PUT.diep / 2, cz), rot: huis.hoek.zij === "rechts" ? Math.PI / 2 : -Math.PI / 2, b: PUT.d, mat: wandMat(PUT.d) },
    ];
    const bodem = new ShaderMaterial({
      vertexShader: PUT_VERT, fragmentShader: PUT_BODEM_FRAG, transparent: true, depthWrite: false,
      uniforms: { ...gemeen, uLift: { value: 0.010 }, uTijd: { value: 0 } },
    });
    const rand = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: PUT_RAND_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      uniforms: { uZicht: { value: 0 }, uMaat: { value: new Vector2(PUT.b + 0.6, PUT.d + 0.6) }, uGat: { value: new Vector2(PUT.b, PUT.d) } },
    });
    return { cx, cz, wanden, bodem, rand };
  }, [hoofd, huis.hoek, huis.meubels, yf]);
  useEffect(() => () => { if (put) { put.wanden.forEach((x) => x.mat.dispose()); put.bodem.dispose(); put.rand.dispose(); } }, [put]);

  /* ── timing: each answer grows in, and fades out when unticked ── */
  const t0 = useRef(performance.now());
  useEffect(() => { t0.current = performance.now(); }, [oorzaak]);
  const stand = useRef<Record<Nat, number>>({ vloer: 0, muren: 0, plafond: 0, isolatie: 0 });
  const vloerRefs = useRef<Mesh[]>([]);
  const bandRefs = useRef<Mesh[]>([]);
  const vlekRefs = useRef<(Mesh | null)[]>([]);
  const putRef = useRef<Mesh[]>([]);
  useEffect(() => { invalidate(); }, [nat, kamers, invalidate]);
  const kijk = useMemo(() => new Vector3(), []);

  useFrame((_, delta) => {
    const t = (performance.now() - t0.current) / 1000;
    const begonnen = reduced || t >= START[oorzaak ?? "anders"];
    const open = huis.open.current > 0.5;
    let beweegt = false;
    for (const k of ["vloer", "muren", "plafond", "isolatie"] as Nat[]) {
      const doel = begonnen && open && nat.includes(k) ? 1 : 0;
      const nu = stapNaar(stand.current[k], doel, delta, GROEI, reduced);
      if (nu !== doel) beweegt = true;
      stand.current[k] = nu;
    }
    const s = stand.current;
    const ease = (x: number) => x * x * (3 - 2 * x);

    // The room band: in once the house stands open and the extent is answered; swells on a change.
    const r = rand.current;
    const randDoel = open && omvang ? 1 : 0;
    r.zicht = stapNaar(r.zicht, randDoel, delta, 0.6, reduced);
    r.puls = reduced ? 0 : Math.max(0, r.puls - delta / 1.6);
    if (r.zicht !== randDoel || r.puls > 0) beweegt = true;
    randen.forEach((x, i) => {
      x.mat.uniforms.uZicht.value = r.zicht;
      x.mat.uniforms.uPuls.value = Math.sin(Math.min(1, 1 - r.puls) * Math.PI) * (r.puls > 0 ? 1 : 0);
      const m = randRefs.current[i];
      if (m) m.visible = r.zicht > 0.001;
    });

    vloeren.forEach((v, i) => {
      v.mat.uniforms.uZicht.value = ease(s.vloer);
      const m = vloerRefs.current[i];
      if (m) m.visible = s.vloer > 0.001;
    });
    muren.forEach((m, i) => {
      // Soaked low down with a dirty line where the water stood, damp creeping higher above it.
      m.band.uniforms.uHoog.value = 0.15 + 0.62 * ease(s.muren);
      m.band.uniforms.uWater.value = 0.22 * ease(s.muren);
      const b = bandRefs.current[i];
      if (b) b.visible = s.muren > 0.001;
      if (m.plafond) m.plafond.uniforms.uZicht.value = ease(s.plafond);
      const v = vlekRefs.current[i];
      if (v) v.visible = s.plafond > 0.001;
    });

    // Drops: each falls from the ceiling height, on its own beat, while the ceiling is ticked.
    const im = drupRef.current;
    const druipt = s.plafond > 0.5 && !reduced && t < START[oorzaak ?? "anders"] + DRUP_DUUR;
    if (im) {
      im.visible = druipt && druppels.length > 0;
      if (im.visible) {
        druppels.forEach(([x, z], i) => {
          const f = ((t + i * 0.43) % DRUP_PERIODE) / DRUP_PERIODE;
          dummy.position.set(x, yf + H - 0.05 - (H - 0.1) * f * f, z);
          dummy.scale.setScalar(f > 0.96 ? 0.001 : 1);
          dummy.updateMatrix();
          im.setMatrixAt(i, dummy.matrix);
        });
        im.instanceMatrix.needsUpdate = true;
      }
    }

    if (put) {
      camera.getWorldDirection(kijk);
      const z = ease(s.isolatie);
      for (const x of put.wanden) { x.mat.uniforms.uKijk.value.copy(kijk); x.mat.uniforms.uZicht.value = z; }
      put.bodem.uniforms.uKijk.value.copy(kijk);
      put.bodem.uniforms.uZicht.value = z;
      put.bodem.uniforms.uTijd.value = t;
      put.rand.uniforms.uZicht.value = z;
      for (const m of putRef.current) if (m) m.visible = s.isolatie > 0.001;
    }

    if (beweegt || druipt || (!begonnen && nat.length > 0)) invalidate();
  });

  if (!kamers.length) return null;
  return (
    <>
      {randen.map((x, i) => (
        <mesh key={x.key} ref={(el) => { if (el) randRefs.current[i] = el; }} rotation={[-Math.PI / 2, 0, 0]} position={[x.x, yf + 0.012, x.z]} material={x.mat} renderOrder={3} visible={false}>
          <planeGeometry args={[x.w, x.l]} />
        </mesh>
      ))}
      {vloeren.map((v, i) => (
        <mesh key={v.key} ref={(el) => { if (el) vloerRefs.current[i] = el; }} rotation={[-Math.PI / 2, 0, 0]} position={[v.x, yf + 0.007, v.z]} material={v.mat} renderOrder={2} visible={false}>
          <planeGeometry args={[v.w, v.l]} />
        </mesh>
      ))}
      {muren.map((m, i) => (
        <group key={m.key} position={[m.x, yf, m.z]} rotation={[0, m.rot, 0]}>
          <mesh ref={(el) => { if (el) bandRefs.current[i] = el; }} position={[0, 0.5, 0.005]} material={m.band} renderOrder={2} visible={false}>
            <planeGeometry args={[m.L - 0.02, 1]} />
          </mesh>
          {m.plafond && (
            <mesh ref={(el) => { vlekRefs.current[i] = el; }} position={[0, H - 0.6, 0.006]} material={m.plafond} renderOrder={2} visible={false}>
              <planeGeometry args={[m.L - 0.02, 1.2]} />
            </mesh>
          )}
        </group>
      ))}
      <instancedMesh ref={drupRef} args={[drup.geo, drup.mat, DRUP_N]} frustumCulled={false} visible={false} renderOrder={4} />
      {put && (
        <>
          <mesh ref={(el) => { if (el) putRef.current[0] = el; }} rotation={[-Math.PI / 2, 0, 0]} position={[put.cx, yf - PUT.diep, put.cz]} material={put.bodem} renderOrder={5} visible={false} frustumCulled={false}>
            <planeGeometry args={[PUT.b, PUT.d]} />
          </mesh>
          {put.wanden.map((x, i) => (
            <mesh key={x.key} ref={(el) => { if (el) putRef.current[1 + i] = el; }} position={x.pos} rotation={[0, x.rot, 0]} material={x.mat} renderOrder={6} visible={false} frustumCulled={false}>
              <planeGeometry args={[x.b, PUT.diep]} />
            </mesh>
          ))}
          <mesh ref={(el) => { if (el) putRef.current[3] = el; }} rotation={[-Math.PI / 2, 0, 0]} position={[put.cx, yf + 0.013, put.cz]} material={put.rand} renderOrder={7} visible={false}>
            <planeGeometry args={[PUT.b + 0.6, PUT.d + 0.6]} />
          </mesh>
        </>
      )}
    </>
  );
}
