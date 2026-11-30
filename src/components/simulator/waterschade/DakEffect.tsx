import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BoxGeometry, Color, DodecahedronGeometry, type Group, type InstancedMesh, type Light, type Mesh, MeshStandardMaterial, Object3D,
  ShaderMaterial, Vector2, Vector3, Vector4,
} from "three";
import { useHuis, type Brandpunt } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { type Dak, type Gevel, type Kamer, type Wand, WONING } from "@/huis3d/woning";
import { FH, H, HC } from "@/huis3d/maten";
import { DAK_EIND, DAK_INSTORT, DAK_OPEN, dakGat, dakTijdlijn, dakVlak, landing, opDak } from "./plaatsing";
import { VLAK_VERT } from "./shaders";
import { DAK_FRAG, DAK_MUUR_FRAG, DAK_VLOER_FRAG, VAL_FRAG } from "./dakShaders";
import { maakRegen, maakStroom } from "./deeltjes";

/*
  "Dak of regen": a storm tears a hole in the roof, and the rain comes in.

  The house is closed. The sky darkens and it starts to pour; the roof turns dark and glossy
  with water running down it. Lightning, then a gust: the tiles over one room rattle, lift and
  tear off one after the other, tumbling down into the front garden. Through the hole you see
  the battens, the black underlay with a tear in it, and the rain pouring in. The page opens
  the top storey and the camera follows the water down: first drops from the ceiling, then
  the soaked ceiling gives way — plaster and wet insulation come down — and the water pours
  into the room. A puddle spreads over the floor, the walls soak from the top down, and the
  water creeps over the ceiling into the room next door, where it drips too. The rain stops;
  the damage stays.

  The roof is part of the shared house (huis3d), so the hole is drawn over it, not cut into it:
  one plane on the front slope draws the wet roof and, where tiles are gone, the inside of the
  roof. The tiles that blow off are real boxes. Everything else is particles and planes.
*/

interface Props { reduced: boolean; dak: Dak }

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
const GEVEL_VAN: Record<Wand, Gevel> = { achter: "achter", voor: "voor", links: "links", rechts: "zij" };
const ZWAARTE = 9.8;
/** The tiles' thickness, and how far they stand off the roof plane (above the overlay). */
const PAN_DIK = 0.022, PAN_OP = 0.016;
const N_GIPS = 9, N_WOL = 7;
/** No furniture (yet): one array, so the spots below are not recomputed on every render. */
const GEEN_MEUBELS: { vak: { x0: number; x1: number; z0: number; z1: number } }[] = [];

/** A deterministic random stream, so every visit shows the same storm. */
function reeks(zaad: number) {
  let s = zaad;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

export default function DakEffect({ reduced, dak }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const setDpr = useThree((st) => st.setDpr);
  const dpr = useThree((st) => st.viewport.dpr);
  const { w, l, lagen, yf } = huis;
  const top = lagen - 1;

  const vlak = useMemo(() => dakVlak(dak, w, l, lagen, WONING[huis.woning].buren), [dak, w, l, lagen, huis.woning]);
  const gat = useMemo(() => dakGat(vlak, huis.kamers, w, l, lagen), [vlak, huis.kamers, w, l, lagen]);
  const laag = useMemo(() => budget3D() !== "meteen" || gl.domElement.clientWidth < 700, [gl]);
  const sin = Math.sin(vlak.hoek), cos = Math.cos(vlak.hoek);
  /** Up the slope, and out of the roof. */
  const helling = useMemo(() => new Vector3(0, sin, -cos), [sin, cos]);
  const normaal = useMemo(() => new Vector3(0, cos, sin), [sin, cos]);

  /*
    Where the water lands inside: under the hole, but on a free bit of floor the camera can see
    (clear of the cut walls nearest it, and of the furniture once that is known: the water ran
    along the rafters a little), and the spot where it drips through in the room next door.
  */
  const meubels = huis.act === top ? huis.meubels : GEEN_MEUBELS;
  const plek = useMemo<[number, number]>(
    () => (gat.kamer ? landing(gat.binnen, gat.kamer, huis.hoek, meubels) : gat.binnen),
    [gat, meubels, huis.hoek],
  );
  const buurPlek = useMemo<[number, number] | null>(
    () => (gat.buur ? landing(gat.buur.plek, gat.buur.kamer, huis.hoek, meubels) : null),
    [gat, meubels, huis.hoek],
  );

  /* ── the rain, and the splashes where it falls into the hole ── */
  const regen = useMemo(() => maakRegen(laag ? 600 : 1400, w, l, lagen * FH + 6), [laag, w, l, lagen]);
  useEffect(() => () => { regen.geo.dispose(); regen.mat.dispose(); }, [regen]);
  const dakSpat = useMemo(() => {
    const [x, y, z] = opDak(vlak, gat.x, gat.s, 0.06);
    return maakStroom(laag ? 30 : 55, 2, {
      uBron: new Vector3(x, y, z), uSpreid: new Vector3(0.5, 0.04, 0.4 * cos), uDuur: 0.38,
      uSnel: normaal.clone().multiplyScalar(0.8), uRuis: new Vector3(0.45, 0.3, 0.45), uVersnel: new Vector3(0, -ZWAARTE, 0),
      uMaat: new Vector2(0.04, 0.02),
    });
  }, [vlak, gat, laag, cos, normaal]);
  useEffect(() => () => { dakSpat.geo.dispose(); dakSpat.mat.dispose(); }, [dakSpat]);

  /* ── the roof: wet, and the hole ── */
  const dakMat = useMemo(() => {
    const weg = Array.from({ length: 24 }, (_, k) => {
      const c = gat.weg[k];
      return c ? new Vector4(c.i, c.j, c.t, 0) : new Vector4(0, 0, -1, 0);
    });
    return new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: DAK_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: {
        uTijd: { value: 0 }, uNat: { value: 0 }, uInloop: { value: 0 }, uZicht: { value: 1 }, uSoort: { value: vlak.dak === "zadeldak" ? 0 : 1 },
        uX0: { value: vlak.x0 }, uMaat: { value: new Vector2(vlak.x1 - vlak.x0, vlak.lengte) }, uCel: { value: new Vector2(...vlak.cel) },
        uMidden: { value: new Vector2(gat.x, gat.s) }, uWeg: { value: weg },
      },
    });
  }, [vlak, gat]);
  useEffect(() => () => dakMat.dispose(), [dakMat]);
  const dakPos = useMemo(() => opDak(vlak, (vlak.x0 + vlak.x1) / 2, vlak.lengte / 2, 0.012), [vlak]);

  /*
    The tiles: the ones that blow off, and the ones beside the hole that only lift. Each has a
    launch speed (up off the roof and towards the street, with the wind), a tumble, and where
    it comes to rest in the front garden.
  */
  const pannen = useMemo(() => {
    const r = reeks(23);
    const [b, h] = vlak.cel;
    const lijst = [
      ...gat.weg.map((c) => ({ i: c.i, j: c.j, t: c.t, rust: 0 })),
      ...gat.los.map((c) => ({ i: c.i, j: c.j, t: Infinity, rust: c.hoek })),
    ].map((p) => ({
      ...p,
      v0: normaal.clone().multiplyScalar(2.3 + r() * 1.4).add(new Vector3((r() - 0.35) * 1.6, 0.6 + r() * 0.8, 0.9 + r() * 1.2)),
      spin: new Vector3((r() - 0.5) * 22, (r() - 0.5) * 10, (r() - 0.5) * 16),
      yaw: r() * Math.PI, fase: r() * 6.28, snel: 17 + r() * 9,
    }));
    const geo = new BoxGeometry(b * 0.97, PAN_DIK, h * 0.98);
    const kleur = new Color("#2b2e32");
    // On the roof the tiles fade with it when the house opens; in the garden they stay.
    const vast = new MeshStandardMaterial({ color: kleur, roughness: 0.45, metalness: 0.05, transparent: true });
    const los = new MeshStandardMaterial({ color: kleur, roughness: 0.45, metalness: 0.05 });
    return { lijst, geo, vast, los };
  }, [gat, vlak, normaal]);
  useEffect(() => () => { pannen.geo.dispose(); pannen.vast.dispose(); pannen.los.dispose(); }, [pannen]);

  /* ── inside: the water through the ceiling ── */
  const binnen = useMemo(() => {
    const [bx, bz] = plek;
    const plafond = yf + H - 0.04;
    const drupDuur = Math.sqrt((2 * (H - 0.04)) / ZWAARTE);
    const drup = (x: number, z: number, n: number) => maakStroom(n, 2, {
      uBron: new Vector3(x, plafond, z), uSpreid: new Vector3(0.07, 0, 0.07), uVersnel: new Vector3(0, -ZWAARTE, 0),
      uDuur: drupDuur, uMaat: new Vector2(0.055, 0.075),
    });
    const spat = (x: number, z: number, n: number) => maakStroom(n, 2, {
      uBron: new Vector3(x, yf + 0.03, z), uSpreid: new Vector3(0.09, 0, 0.09), uSnel: new Vector3(0, 1.25, 0),
      uRuis: new Vector3(0.9, 0.5, 0.9), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: 0.42, uMaat: new Vector2(0.055, 0.03),
    });
    const sproei = maakStroom(laag ? 60 : 120, 2, {
      uBron: new Vector3(bx, plafond - 0.05, bz), uSpreid: new Vector3(0.11, 0.04, 0.11), uSnel: new Vector3(0, -0.4, 0),
      uRuis: new Vector3(0.22, 0.3, 0.22), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: 0.68, uMaat: new Vector2(0.045, 0.065),
    });
    const [nx, nz] = buurPlek ?? plek;
    return {
      drup: drup(bx, bz, laag ? 10 : 16), spat: spat(bx, bz, laag ? 50 : 90), sproei,
      buurDrup: drup(nx, nz, laag ? 6 : 10), buurSpat: spat(nx, nz, laag ? 16 : 26),
    };
  }, [plek, buurPlek, yf, laag]);
  useEffect(() => () => Object.values(binnen).forEach((s) => { s.geo.dispose(); s.mat.dispose(); }), [binnen]);

  const val = useMemo(() => new ShaderMaterial({
    vertexShader: VLAK_VERT, fragmentShader: VAL_FRAG, transparent: true, depthWrite: false,
    uniforms: { uTijd: { value: 0 }, uSterk: { value: 0 }, uReik: { value: 0 }, uZicht: { value: 0 }, uMaat: { value: new Vector2(0.32, H - 0.04) } },
  }), []);
  useEffect(() => () => val.dispose(), [val]);

  /** The puddles: under the stream, and a small one next door. */
  const plassen = useMemo(() => {
    const maak = (k: Kamer, p: [number, number]) => ({
      k,
      mat: new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: DAK_VLOER_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 },
          uMaat: { value: new Vector2(k.w, k.l) }, uBron: { value: new Vector2(p[0] - k.x, p[1] - k.z) },
        },
      }),
    });
    return {
      hoofd: gat.kamer ? maak(gat.kamer, plek) : null,
      buur: gat.buur && buurPlek ? maak(gat.buur.kamer, buurPlek) : null,
    };
  }, [gat, plek, buurPlek]);
  useEffect(() => () => { plassen.hoofd?.mat.dispose(); plassen.buur?.mat.dispose(); }, [plassen]);

  /* ── the walls of both rooms, soaking from the ceiling down ── */
  const muren = useMemo(() => {
    const kamers = [gat.kamer, gat.buur?.kamer].filter((k): k is Kamer => !!k);
    const bronnen = [plek, buurPlek];
    const deuren = huis.openingen.filter((o) => o.verdieping === top);
    return kamers.flatMap((k) => WANDEN.map((wand) => {
      const m = muurVan(k, wand, w, l);
      const langsX = wand === "achter" || wand === "voor";
      const lijn = wand === "achter" ? k.z : wand === "voor" ? k.z + k.l : wand === "links" ? k.x : k.x + k.w;
      const naarU = (v: number) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z;
      const gaten: Vector4[] = deuren
        .filter((o) => (o.as === "x") === langsX && Math.abs(o.vast - lijn) < 0.2)
        .map((o) => { const [a, b] = [naarU(o.van), naarU(o.tot)]; return new Vector4(Math.min(a, b), Math.max(a, b), -1, 2.3); });
      for (const r of huis.ramen) {
        if (r.verdieping !== top || r.kamer !== k.id || GEVEL_VAN[wand] !== r.gevel) continue;
        const [a, b] = [naarU(r.van), naarU(r.tot)];
        gaten.push(new Vector4(Math.min(a, b), Math.max(a, b), r.onder, r.boven));
      }
      while (gaten.length < 4) gaten.push(new Vector4(-9, -9, -9, -9));
      // Each leak in this wall's frame: along it, and how far from it.
      const bron = bronnen.map((p, n) => {
        if (!p) return new Vector4(0, 9, 0, 0);
        const [px, pz] = p;
        const [u, afst] = wand === "achter" ? [px - k.x, pz - k.z] : wand === "voor" ? [k.x + k.w - px, k.z + k.l - pz]
          : wand === "links" ? [k.z + k.l - pz, px - k.x] : [pz - k.z, k.x + k.w - px];
        return new Vector4(u, Math.abs(afst), n === 0 ? 1 : 0, 0);
      });
      const hoog = m.hoog ? H : HC;
      const mat = new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: DAK_MUUR_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uNat: { value: 0 }, uTijd: { value: 0 }, uDrup: { value: 0 }, uZicht: { value: 0 },
          uMaat: { value: new Vector2(m.L, hoog) }, uBron: { value: bron }, uGaten: { value: gaten.slice(0, 4) },
        },
      });
      const [x, z] = m.p(m.L / 2, m.n0);
      return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, hoog, mat, bron };
    }));
  }, [gat, plek, buurPlek, huis.openingen, huis.ramen, top, w, l]);
  useEffect(() => () => muren.forEach((m) => m.mat.dispose()), [muren]);

  /*
    What comes down with the ceiling: broken plasterboard and clumps of wet glass wool. Each
    piece drops from the ceiling round the leak and comes to rest in a heap under it.
  */
  const brokken = useMemo(() => {
    const r = reeks(41);
    const k = gat.kamer;
    const klem = (v: number, a: number, b: number) => Math.min(Math.max(v, a), Math.max(a, b));
    const maak = (n: number, wol: boolean) => Array.from({ length: n }, (_, i) => {
      const hoek = r() * Math.PI * 2, ver = 0.15 + r() * (wol ? 0.45 : 0.6);
      const lx = plek[0] + Math.cos(hoek) * ver, lz = plek[1] + Math.sin(hoek) * ver;
      return {
        sx: plek[0] + (r() - 0.5) * 0.5, sz: plek[1] + (r() - 0.5) * 0.5,
        lx: k ? klem(lx, k.x + 0.15, k.x + k.w - 0.15) : lx, lz: k ? klem(lz, k.z + 0.15, k.z + k.l - 0.15) : lz,
        t0: DAK_INSTORT - 0.08 + r() * 0.3, y0: H - 0.06 - r() * 0.15,
        yaw: r() * Math.PI * 2, kantel: (r() - 0.5) * 0.25,
        spin: new Vector3((r() - 0.5) * 9, (r() - 0.5) * 5, (r() - 0.5) * 9),
        maat: wol ? new Vector3(0.11 + r() * 0.08, 0.045 + r() * 0.03, 0.09 + r() * 0.07) : new Vector3(0.18 + r() * 0.24, 0.0125, 0.14 + r() * 0.2),
        laag: i % 3,
        kleur: new Color(wol ? (r() > 0.5 ? "#b8963f" : "#a3843a") : (r() > 0.5 ? "#e9e5dd" : "#d9d3c8")),
      };
    });
    const gips = maak(N_GIPS, false), wol = maak(N_WOL, true);
    const gipsGeo = new BoxGeometry(1, 1, 1), wolGeo = new DodecahedronGeometry(0.5, 0);
    const gipsMat = new MeshStandardMaterial({ roughness: 0.95 }), wolMat = new MeshStandardMaterial({ roughness: 1 });
    return { gips, wol, gipsGeo, wolGeo, gipsMat, wolMat };
  }, [gat, plek]);
  useEffect(() => () => { brokken.gipsGeo.dispose(); brokken.wolGeo.dispose(); brokken.gipsMat.dispose(); brokken.wolMat.dispose(); }, [brokken]);

  const refs = {
    regen: useRef<Mesh>(null), dakSpat: useRef<Mesh>(null), dak: useRef<Mesh>(null), lift: useRef<Group>(null),
    pannenVast: useRef<InstancedMesh>(null), pannenLos: useRef<InstancedMesh>(null),
    drup: useRef<Mesh>(null), spat: useRef<Mesh>(null), sproei: useRef<Mesh>(null), buurDrup: useRef<Mesh>(null), buurSpat: useRef<Mesh>(null),
    val: useRef<Mesh>(null), plas: useRef<Mesh>(null), buurPlas: useRef<Mesh>(null),
    gips: useRef<InstancedMesh>(null), wol: useRef<InstancedMesh>(null),
  };
  const muurRefs = useRef<Mesh[]>([]);
  useEffect(() => {
    for (const [im, lijst] of [[refs.gips.current, brokken.gips], [refs.wol.current, brokken.wol]] as const) {
      if (!im) continue;
      lijst.forEach((b, i) => im.setColorAt(i, b.kleur));
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
  }, [brokken, refs.gips, refs.wol]);

  /* ── the storm on the lights and the whole picture (CSS variables), cleaned up after ── */
  const doek = useMemo(() => gl.domElement.closest<HTMLElement>(".ds-canvas"), [gl]);
  useEffect(() => () => {
    scene.traverse((o) => {
      const li = o as Light;
      if (li.isLight && li.userData.dakI !== undefined) { li.intensity = li.userData.dakI; delete li.userData.dakI; }
    });
    doek?.style.removeProperty("--storm");
    doek?.style.removeProperty("--flits");
  }, [scene, doek]);

  /*
    The camera: in on the roof while the tiles go, then down with the water into the room once
    the house opens. Released when the effect goes.
  */
  const punten = useMemo<[null, Brandpunt, Brandpunt]>(() => {
    const p = (a: [number, number, number]) => new Vector3(...a);
    const dakPunt: Brandpunt = {
      pts: [p(opDak(vlak, gat.x - 1.2, Math.max(0, gat.s - 1.1))), p(opDak(vlak, gat.x + 1.2, gat.s + 1.1))], schaal: 0.38, passend: true,
    };
    const binnenPts = [new Vector3(plek[0] - 0.9, yf, plek[1] - 0.9), new Vector3(plek[0] + 0.9, yf + H, plek[1] + 0.9)];
    if (buurPlek) binnenPts.push(new Vector3(buurPlek[0], yf, buurPlek[1]));
    return [null, dakPunt, { pts: binnenPts, schaal: 0.45, passend: true }];
  }, [vlak, gat, plek, buurPlek, yf]);
  const focusFase = useRef(-1);
  const eigenPunt = useRef<Brandpunt | null>(null);
  useEffect(() => () => {
    if (eigenPunt.current && huis.brandpunt.current === eigenPunt.current) huis.brandpunt.current = null;
  }, [huis.brandpunt]);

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
  const d = useMemo(() => new Object3D(), []);
  const v = useMemo(() => ({ a: new Vector3(), b: new Vector3() }), []);

  useFrame(() => {
    const nu = performance.now();
    const t = reduced ? DAK_EIND : (nu - t0.current) / 1000;
    const T = dakTijdlijn(t);
    const open = huis.open.current;

    // Too slow: half the rain and the streams, fewer pixels, once.
    const mt = meting.current;
    if (mt.vorige) mt.ms += (Math.min(nu - mt.vorige, 100) - mt.ms) * 0.05;
    mt.vorige = nu;
    if (!mt.terug && t > 1.5 && mt.ms > 33) {
      mt.terug = true;
      for (const s of [regen, dakSpat, ...Object.values(binnen)]) s.geo.setDrawRange(0, Math.floor((s.geo.index?.count ?? 0) / 12) * 6);
      setDpr(0.75);
    }

    // The camera: the roof while it breaks, the room once it opens.
    const fase = open > 0.02 || t >= DAK_OPEN ? 2 : t > 1.8 ? 1 : 0;
    if (fase !== focusFase.current) {
      focusFase.current = fase;
      const punt = punten[fase];
      if (punt || huis.brandpunt.current === eigenPunt.current) huis.brandpunt.current = punt;
      eigenPunt.current = punt;
    }

    // The storm dims the scene's lights and flashes them with the lightning.
    if (frame.current++ % 30 === 0) {
      const gevonden: Light[] = [];
      scene.traverse((o) => {
        const li = o as Light;
        if (li.isLight && !li.userData.eigen) {
          if (li.userData.dakI === undefined) li.userData.dakI = li.intensity;
          gevonden.push(li);
        }
      });
      lampen.current = gevonden;
    }
    const flits = reduced ? 0 : T.flits;
    for (const li of lampen.current) li.intensity = li.userData.dakI * (1 - T.donker * 0.3 + flits * 1.4);
    doek?.style.setProperty("--storm", T.donker.toFixed(3));
    doek?.style.setProperty("--flits", flits.toFixed(3));

    // Rain, slanting with the gust; folded away over the opened house.
    const ru = regen.mat.uniforms;
    ru.uTijd.value = t;
    ru.uDicht.value = reduced ? 0 : T.regen;
    ru.uMasker.value = open > 0.3 ? 1 : 0;
    (ru.uWind.value as Vector2).set(0.6 + T.wind * 1.8, 0.35 + T.wind * 0.9);
    if (refs.regen.current) refs.regen.current.visible = ru.uDicht.value > 0.01;

    const zet = (s: { mat: ShaderMaterial }, sterk: number, ref: { current: Mesh | null }) => {
      s.mat.uniforms.uTijd.value = t;
      s.mat.uniforms.uSterk.value = reduced ? 0 : sterk;
      if (ref.current) ref.current.visible = !reduced && sterk > 0.005;
    };
    zet(dakSpat, T.inloop * (1 - open), refs.dakSpat);

    // The roof lifts away with the house's roof when it opens, and fades with it.
    const lift = (H + 3) * open * 1.3;
    if (refs.lift.current) {
      refs.lift.current.position.y = lift;
      refs.lift.current.visible = open < 0.995;
    }
    const du = dakMat.uniforms;
    du.uTijd.value = t;
    du.uNat.value = T.dakNat;
    du.uInloop.value = T.inloop;
    du.uZicht.value = 1 - open;
    pannen.vast.opacity = 1 - open;
    pannen.vast.depthWrite = open < 0.02;

    // The tiles: rattling on their battens, then off and tumbling into the garden.
    const vast = refs.pannenVast.current, vlieg = refs.pannenLos.current;
    if (vast && vlieg) {
      const [b, h] = vlak.cel;
      pannen.lijst.forEach((p, i) => {
        const x = (p.i + 0.5) * b;
        const scharnier = v.a.set(...opDak(vlak, x, (p.j + 1) * h, PAN_OP));
        const pose = (alfa: number) => {
          const dir = v.b.copy(helling).multiplyScalar(-Math.cos(alfa)).addScaledVector(normaal, Math.sin(alfa));
          d.position.copy(scharnier).addScaledVector(dir, h / 2).addScaledVector(normaal, PAN_DIK / 2);
          d.rotation.set(Math.atan2(-dir.y, dir.z), 0, 0);
        };
        const tL = reduced && p.t !== Infinity ? -Infinity : p.t;
        const rammel = T.rammel * (0.4 + 0.6 * T.wind) * Math.abs(Math.sin(t * p.snel + p.fase));
        if (t < tL) {
          // Still on the roof: rattling, or lifted and left crooked.
          const alfa = p.rust ? p.rust * T.rammel + rammel * 0.06 : rammel * (0.05 + 0.14 * Math.min(1, (t - 1.9) / Math.max(0.3, tL - 1.9)));
          const zichtbaar = alfa > 0.004;
          pose(alfa);
          d.scale.setScalar(zichtbaar ? 1 : 0);
          d.updateMatrix();
          vast.setMatrixAt(i, d.matrix);
          d.scale.setScalar(0);
          d.updateMatrix();
          vlieg.setMatrixAt(i, d.matrix);
          return;
        }
        // Gone: the flight starts where the tile stood, lifted.
        pose(0.45);
        const p0 = d.position, rx0 = d.rotation.x;
        const tau = t - tL;
        const vy = p.v0.y, y0 = p0.y - 0.012;
        const tLand = (vy + Math.sqrt(vy * vy + 2 * ZWAARTE * Math.max(0, y0))) / ZWAARTE;
        const tt = Math.min(tau, tLand);
        const ligt = tau >= tLand;
        const glij = ligt ? Math.min(tau - tLand, 0.25) * 0.5 : 0;
        d.position.set(
          p0.x + p.v0.x * (tt + glij), ligt ? 0.012 : p0.y + vy * tt - 0.5 * ZWAARTE * tt * tt, p0.z + p.v0.z * (tt + glij),
        );
        if (ligt) d.rotation.set(0, p.yaw, 0);
        else d.rotation.set(rx0 + p.spin.x * tt, p.spin.y * tt, p.spin.z * tt);
        d.scale.setScalar(1);
        d.updateMatrix();
        vlieg.setMatrixAt(i, d.matrix);
        d.scale.setScalar(0);
        d.updateMatrix();
        vast.setMatrixAt(i, d.matrix);
      });
      vast.instanceMatrix.needsUpdate = true;
      vlieg.instanceMatrix.needsUpdate = true;
    }

    // Inside, once the top storey is open.
    const binnenZicht = huis.act === top && open > 0.5;
    const zicht = binnenZicht ? Math.min(1, (open - 0.5) * 4) : 0;
    const z = (s: number) => (binnenZicht ? s : 0);
    zet(binnen.drup, z(T.drup), refs.drup);
    zet(binnen.sproei, z(T.straal), refs.sproei);
    zet(binnen.spat, z(Math.max(T.straal, T.drup * 0.35)), refs.spat);
    zet(binnen.buurDrup, z(T.buur), refs.buurDrup);
    zet(binnen.buurSpat, z(T.buur * 0.4), refs.buurSpat);
    for (const s of Object.values(binnen)) s.mat.uniforms.uZicht.value = zicht;

    const vu = val.uniforms;
    vu.uTijd.value = t;
    vu.uSterk.value = z(T.straal);
    vu.uReik.value = T.val;
    vu.uZicht.value = zicht;
    const vm = refs.val.current;
    if (vm) {
      vm.visible = !reduced && zicht > 0 && T.straal > 0.005;
      vm.rotation.y = Math.atan2(huis.assen.kijk.x, huis.assen.kijk.z);
    }

    for (const [p, ref, groei, straal] of [
      [plassen.hoofd, refs.plas, T.plas, T.straal],
      [plassen.buur, refs.buurPlas, T.buurPlas * 0.45, T.buur * 0.3],
    ] as const) {
      if (!p) continue;
      p.mat.uniforms.uGroei.value = groei;
      p.mat.uniforms.uTijd.value = t;
      p.mat.uniforms.uStraal.value = reduced ? 0 : straal;
      p.mat.uniforms.uZicht.value = zicht;
      if (ref.current) ref.current.visible = zicht > 0 && groei > 0.01;
    }

    for (let i = 0; i < muren.length; i++) {
      const m = muurRefs.current[i];
      if (!m) continue;
      const mu = muren[i].mat.uniforms;
      mu.uNat.value = T.muur;
      mu.uTijd.value = t;
      mu.uDrup.value = reduced ? 0 : Math.max(T.drup, T.straal);
      mu.uZicht.value = zicht;
      muren[i].bron[1].z = 0.75 * T.buurPlas;
      m.visible = zicht > 0 && T.muur > 0.01;
    }

    // The ceiling coming down: plaster and insulation drop and settle in a heap.
    for (const [im, lijst] of [[refs.gips.current, brokken.gips], [refs.wol.current, brokken.wol]] as const) {
      if (!im) continue;
      im.visible = zicht > 0 && t > DAK_INSTORT - 0.1;
      if (!im.visible) continue;
      lijst.forEach((b, i) => {
        const tau = t - b.t0;
        const rust = 0.006 + b.laag * 0.011 + b.maat.y / 2;
        const tLand = Math.sqrt((2 * Math.max(0, b.y0 - rust)) / ZWAARTE);
        if (tau < 0) d.scale.setScalar(0);
        else {
          const k = Math.min(1, tau / tLand);
          d.position.set(b.sx + (b.lx - b.sx) * k, yf + (k < 1 ? b.y0 - 0.5 * ZWAARTE * tau * tau : rust), b.sz + (b.lz - b.sz) * k);
          if (k < 1) d.rotation.set(b.spin.x * tau, b.yaw + b.spin.y * tau, b.spin.z * tau);
          else d.rotation.set(b.kantel, b.yaw, b.kantel * 0.6);
          d.scale.copy(b.maat);
        }
        d.updateMatrix();
        im.setMatrixAt(i, d.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
    }

    // Shadows only while the house moves; one more update when it comes to rest (see the flood).
    const beweegt = open > 0.001 && open < 0.999;
    gl.shadowMap.autoUpdate = false;
    if (beweegt || beweegt !== schaduw.current.beweegt || schaduw.current.stil < 3) gl.shadowMap.needsUpdate = true;
    schaduw.current.stil = beweegt ? 0 : schaduw.current.stil + 1;
    schaduw.current.beweegt = beweegt;

    if (!reduced && t < DAK_EIND) invalidate();
  });

  const [bx, bz] = plek;
  const N = pannen.lijst.length;
  return (
    <>
      {/* Rain and splashes above the street's foreground plate (renderOrder 8, no depth test). */}
      <mesh ref={refs.regen} geometry={regen.geo} material={regen.mat} frustumCulled={false} renderOrder={10} />
      <mesh ref={refs.dakSpat} geometry={dakSpat.geo} material={dakSpat.mat} frustumCulled={false} renderOrder={10} visible={false} />

      {/* On the roof, lifting away with it. Below the plate: what stands in front of the roof covers this too. */}
      <group ref={refs.lift}>
        <mesh ref={refs.dak} position={dakPos} rotation={[vlak.hoek - Math.PI / 2, 0, 0]} material={dakMat} renderOrder={2}>
          <planeGeometry args={[vlak.x1 - vlak.x0, vlak.lengte]} />
        </mesh>
        <instancedMesh ref={refs.pannenVast} args={[pannen.geo, pannen.vast, Math.max(1, N)]} frustumCulled={false} renderOrder={3} castShadow />
      </group>
      <instancedMesh ref={refs.pannenLos} args={[pannen.geo, pannen.los, Math.max(1, N)]} frustumCulled={false} castShadow />

      <mesh ref={refs.drup} geometry={binnen.drup.geo} material={binnen.drup.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.sproei} geometry={binnen.sproei.geo} material={binnen.sproei.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.spat} geometry={binnen.spat.geo} material={binnen.spat.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.buurDrup} geometry={binnen.buurDrup.geo} material={binnen.buurDrup.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.buurSpat} geometry={binnen.buurSpat.geo} material={binnen.buurSpat.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.val} position={[bx, yf + (H - 0.04) / 2, bz]} material={val} renderOrder={5} visible={false}>
        <planeGeometry args={[0.32, H - 0.04]} />
      </mesh>

      {plassen.hoofd && (
        <mesh ref={refs.plas} rotation={[-Math.PI / 2, 0, 0]} material={plassen.hoofd.mat} renderOrder={2} visible={false}
          position={[plassen.hoofd.k.x + plassen.hoofd.k.w / 2, yf + 0.006, plassen.hoofd.k.z + plassen.hoofd.k.l / 2]}>
          <planeGeometry args={[plassen.hoofd.k.w, plassen.hoofd.k.l]} />
        </mesh>
      )}
      {plassen.buur && (
        <mesh ref={refs.buurPlas} rotation={[-Math.PI / 2, 0, 0]} material={plassen.buur.mat} renderOrder={2} visible={false}
          position={[plassen.buur.k.x + plassen.buur.k.w / 2, yf + 0.006, plassen.buur.k.z + plassen.buur.k.l / 2]}>
          <planeGeometry args={[plassen.buur.k.w, plassen.buur.k.l]} />
        </mesh>
      )}
      {muren.map((m, i) => (
        <group key={m.key} position={[m.x, yf, m.z]} rotation={[0, m.rot, 0]}>
          <mesh ref={(el) => { if (el) muurRefs.current[i] = el; }} position={[0, m.hoog / 2, 0.004]} material={m.mat} renderOrder={2} visible={false}>
            <planeGeometry args={[m.L - 0.02, m.hoog]} />
          </mesh>
        </group>
      ))}
      <instancedMesh ref={refs.gips} args={[brokken.gipsGeo, brokken.gipsMat, N_GIPS]} frustumCulled={false} visible={false} castShadow />
      <instancedMesh ref={refs.wol} args={[brokken.wolGeo, brokken.wolMat, N_WOL]} frustumCulled={false} visible={false} castShadow />
    </>
  );
}
