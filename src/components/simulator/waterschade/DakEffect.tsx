import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BoxGeometry, BufferGeometry, Color, DodecahedronGeometry, ExtrudeGeometry, Float32BufferAttribute, type InstancedMesh, type Light,
  type LineSegments, LineBasicMaterial, type Mesh, MeshStandardMaterial, Object3D, ShaderMaterial, Shape, Vector2, Vector3, Vector4,
} from "three";
import { useHuis, type Brandpunt } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { type Dak, type Gevel, type Vak, type Wand, WONING } from "@/huis3d/woning";
import { FH, H, HC } from "@/huis3d/maten";
import { DAK_EIND, DAK_INSTORT, DAK_OPEN, dakGat, dakTijdlijn, dakVlak, landing, opDak } from "./plaatsing";
import { VLAK_VERT } from "./shaders";
import { DAK_FRAG, DAK_MUUR_FRAG, DAK_VLOER_FRAG, PLAFOND_FRAG, VAL_FRAG, WERELD_NORMAAL_VERT } from "./dakShaders";
import { maakRegen, maakStroom } from "./deeltjes";

/*
  "Dak of regen": a storm tears a hole in the roof, and the rain comes in.

  The house is closed. The sky darkens and it pours; the roof turns dark and glossy with water
  running down it. Lightning, a gust: the tiles over one room rattle, lift and tear off one after
  the other, tumbling into the front garden. Through the hole: battens, the black underlay with a
  tear, the rain pouring in.

  Then the house opens as a cutaway, so the cause and the damage are in one picture: the patch of
  roof round the hole stays standing where it is (tiles, the cut through the roof at its edge, two
  rafters under it, a faint outline of the rest of the roof round it), and so does a piece of the
  ceiling under it (plasterboard with glass wool on top), and under that the room. The rain runs
  through the hole and falls onto the ceiling; the insulation soaks dark; drops come through; then
  the ceiling gives way — plaster and wet insulation come down — and the water pours into the
  room. A dark wet patch spreads over the floor and the walls soak from the top down.

  The hole sits straight above a spot of floor the camera can see (see dakGat). The roof belongs
  to the shared house (huis3d), so the hole is drawn over it, not cut into it.
*/

interface Props { reduced: boolean; dak: Dak }

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
const GEVEL_VAN: Record<Wand, Gevel> = { achter: "achter", voor: "voor", links: "links", rechts: "zij" };
const ZWAARTE = 9.8;
/** The tiles' thickness, and how far they stand off the roof plane (above the overlay). */
const PAN_DIK = 0.022, PAN_OP = 0.016;
/** The piece of ceiling: plasterboard and glass wool, and how far it reaches round the leak. */
const PLAFOND_DIK = 0.2, PLAFOND_R = 1.15;
const N_GIPS = 9, N_WOL = 7;
/** No furniture (yet): one array, so the spots below are not recomputed on every render. */
const GEEN_MEUBELS: { vak: Vak }[] = [];

/** A deterministic random stream, so every visit shows the same storm. */
function reeks(zaad: number) {
  let s = zaad;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** A falling sheet of water (VAL_FRAG) on a camera-facing ribbon `hoog` metres tall. */
const maakVal = (hoog: number) => new ShaderMaterial({
  vertexShader: VLAK_VERT, fragmentShader: VAL_FRAG, transparent: true, depthWrite: false,
  uniforms: { uTijd: { value: 0 }, uSterk: { value: 0 }, uReik: { value: 0 }, uZicht: { value: 0 }, uMaat: { value: new Vector2(0.32, hoog) } },
});

export default function DakEffect({ reduced, dak }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const setDpr = useThree((st) => st.setDpr);
  const dpr = useThree((st) => st.viewport.dpr);
  const { w, l, lagen, yf } = huis;
  const top = lagen - 1;

  const vlak = useMemo(() => dakVlak(dak, w, l, lagen, WONING[huis.woning].buren), [dak, w, l, lagen, huis.woning]);
  const gat = useMemo(() => dakGat(vlak, huis.kamers, w, l, lagen, huis.hoek), [vlak, huis.kamers, w, l, lagen, huis.hoek]);
  const laag = useMemo(() => budget3D() !== "meteen" || gl.domElement.clientWidth < 700, [gl]);
  const sin = Math.sin(vlak.hoek), cos = Math.cos(vlak.hoek);
  /** Up the slope, and out of the roof. */
  const helling = useMemo(() => new Vector3(0, sin, -cos), [sin, cos]);
  const normaal = useMemo(() => new Vector3(0, cos, sin), [sin, cos]);
  /** Right under the hole: where the rain lands on the ceiling. */
  const inval = gat.binnen;
  const plafondTop = yf + H + PLAFOND_DIK;

  /*
    Where the ceiling gives way: under the hole, or a little beside it when furniture stands
    there (the water runs over the ceiling to the nearest spot above free floor). The furniture
    only arrives once the house opens; the spot is fixed once the drops start, so it never jumps.
  */
  const meubels = huis.act === top ? huis.meubels : GEEN_MEUBELS;
  const vrij = useMemo<[number, number]>(() => {
    if (!gat.kamer) return inval;
    const p = landing(inval, gat.kamer, huis.hoek, meubels);
    return Math.hypot(p[0] - inval[0], p[1] - inval[1]) < 0.85 ? p : inval;
  }, [gat, inval, meubels, huis.hoek]);
  const [vast, setVast] = useState<[number, number] | null>(null);
  const plek = vast ?? vrij;

  /* ── the rain, the drops into the hole, the splashes where it lands ── */
  const regen = useMemo(() => maakRegen(laag ? 600 : 1400, w, l, lagen * FH + 6), [laag, w, l, lagen]);
  useEffect(() => () => { regen.geo.dispose(); regen.mat.dispose(); }, [regen]);
  const gatPunt = useMemo(() => new Vector3(...opDak(vlak, gat.x, gat.s, 0)), [vlak, gat]);
  const buiten = useMemo(() => ({
    dakSpat: maakStroom(laag ? 30 : 55, 2, {
      uBron: gatPunt.clone().addScaledVector(normaal, 0.06), uSpreid: new Vector3(0.5, 0.04, 0.4 * cos), uDuur: 0.38,
      uSnel: normaal.clone().multiplyScalar(0.8), uRuis: new Vector3(0.45, 0.3, 0.45), uVersnel: new Vector3(0, -ZWAARTE, 0),
      uMaat: new Vector2(0.04, 0.02),
    }),
    // Once the house is open the street's rain is folded away over it: these drops keep falling into the hole.
    inregen: maakStroom(laag ? 30 : 50, 2, {
      uBron: gatPunt.clone().add(new Vector3(0, 2.6, 0)), uSpreid: new Vector3(0.45, 0.5, 0.4), uSnel: new Vector3(0.25, -7.5, 0.12),
      uDuur: 0.36, uMaat: new Vector2(0.03, 0.07),
    }),
    plafondSpat: maakStroom(laag ? 30 : 50, 2, {
      uBron: new Vector3(inval[0], plafondTop + 0.02, inval[1]), uSpreid: new Vector3(0.06, 0, 0.06), uSnel: new Vector3(0, 1.0, 0),
      uRuis: new Vector3(0.7, 0.4, 0.7), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: 0.36, uMaat: new Vector2(0.045, 0.025),
    }),
  }), [laag, gatPunt, normaal, cos, inval, plafondTop]);
  useEffect(() => () => Object.values(buiten).forEach((s) => { s.geo.dispose(); s.mat.dispose(); }), [buiten]);

  /* ── the roof: wet, the hole, and the patch that stays when the house opens ── */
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
        uSnede: { value: 0 }, uVak: { value: new Vector4(...gat.vak) },
        uX0: { value: vlak.x0 }, uMaat: { value: new Vector2(vlak.x1 - vlak.x0, vlak.lengte) }, uCel: { value: new Vector2(...vlak.cel) },
        uMidden: { value: new Vector2(gat.x, gat.s) }, uWeg: { value: weg },
      },
    });
  }, [vlak, gat]);
  useEffect(() => () => dakMat.dispose(), [dakMat]);
  const dakPos = useMemo(() => opDak(vlak, (vlak.x0 + vlak.x1) / 2, vlak.lengte / 2, 0.012), [vlak]);

  /** Two rafters under the patch, and the faint outline of the whole roof round it. */
  const gebinte = useMemo(() => {
    const [x0, x1, s0, s1] = gat.vak;
    const lengte = s1 - s0 - 0.2;
    const spanten = [x0 + 0.35, x1 - 0.35].map((x) => {
      const [px, py, pz] = opDak(vlak, x, (s0 + s1) / 2, -0.14);
      return { p: new Vector3(px, py, pz), lengte };
    });
    const hout = new MeshStandardMaterial({ color: "#8a6440", roughness: 0.85 });
    const lijnen: number[] = [];
    const lijn = (a: [number, number, number], b: [number, number, number]) => lijnen.push(...a, ...b);
    const L = vlak.lengte;
    lijn(opDak(vlak, vlak.x0, 0), opDak(vlak, vlak.x1, 0));
    lijn(opDak(vlak, vlak.x0, L), opDak(vlak, vlak.x1, L));
    lijn(opDak(vlak, vlak.x0, 0), opDak(vlak, vlak.x0, L));
    lijn(opDak(vlak, vlak.x1, 0), opDak(vlak, vlak.x1, L));
    if (vlak.dak === "zadeldak") {
      // The back slope, mirrored round the ridge.
      const [, yR, zR] = opDak(vlak, 0, L);
      const zA = 2 * zR - vlak.zE;
      for (const x of [vlak.x0, vlak.x1]) lijn([x, yR, zR], [x, vlak.yE, zA]);
      lijn([vlak.x0, vlak.yE, zA], [vlak.x1, vlak.yE, zA]);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(lijnen, 3));
    const lijnMat = new LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, depthWrite: false });
    return { spanten, hout, geo, lijnMat };
  }, [gat, vlak]);
  useEffect(() => () => { gebinte.hout.dispose(); gebinte.geo.dispose(); gebinte.lijnMat.dispose(); }, [gebinte]);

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
    const mat = new MeshStandardMaterial({ color: "#2b2e32", roughness: 0.45, metalness: 0.05 });
    return { lijst, geo, mat };
  }, [gat, vlak, normaal]);
  useEffect(() => () => { pannen.geo.dispose(); pannen.mat.dispose(); }, [pannen]);

  /* ── the piece of ceiling under the hole ── */
  const plafond = useMemo(() => {
    const k = gat.kamer;
    const r = reeks(57);
    const vorm = new Shape();
    const n = 22;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const rr = PLAFOND_R * (0.82 + r() * 0.3) * (1 + 0.12 * Math.cos(a * 2));
      let x = inval[0] + Math.cos(a) * rr, z = inval[1] + Math.sin(a) * rr * 0.9;
      // Against a wall it stops at the wall, as a real ceiling does.
      if (k) { x = Math.min(Math.max(x, k.x + 0.01), k.x + k.w - 0.01); z = Math.min(Math.max(z, k.z + 0.01), k.z + k.l - 0.01); }
      if (i === 0) vorm.moveTo(x, -z); else vorm.lineTo(x, -z);
    }
    vorm.closePath();
    const geo = new ExtrudeGeometry(vorm, { depth: PLAFOND_DIK, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, yf + H, 0);
    const mat = new ShaderMaterial({
      vertexShader: WERELD_NORMAAL_VERT, fragmentShader: PLAFOND_FRAG, transparent: true,
      uniforms: {
        uNat: { value: 0 }, uGat: { value: 0 }, uTijd: { value: 0 }, uZicht: { value: 0 }, uBasis: { value: yf + H }, uRegen: { value: 0 },
        uIn: { value: new Vector2(...inval) }, uDoor: { value: new Vector2(...inval) },
      },
    });
    return { geo, mat };
  }, [gat, inval, yf]);
  useEffect(() => () => { plafond.geo.dispose(); plafond.mat.dispose(); }, [plafond]);

  /* ── the two falls of water: roof to ceiling, ceiling to floor ── */
  const val1Hoog = Math.max(0.3, gatPunt.y - 0.05 - plafondTop);
  const vallen = useMemo(() => ({ dak: maakVal(val1Hoog), kamer: maakVal(H - 0.02) }), [val1Hoog]);
  useEffect(() => () => { vallen.dak.dispose(); vallen.kamer.dispose(); }, [vallen]);

  /* ── inside: drops, spray and splash where the ceiling breaks ── */
  const binnen = useMemo(() => {
    const [bx, bz] = plek;
    const onder = yf + H - 0.01;
    return {
      drup: maakStroom(laag ? 10 : 16, 2, {
        uBron: new Vector3(bx, onder, bz), uSpreid: new Vector3(0.08, 0, 0.08), uVersnel: new Vector3(0, -ZWAARTE, 0),
        uDuur: Math.sqrt((2 * H) / ZWAARTE), uMaat: new Vector2(0.055, 0.075),
      }),
      sproei: maakStroom(laag ? 60 : 120, 2, {
        uBron: new Vector3(bx, onder - 0.05, bz), uSpreid: new Vector3(0.11, 0.04, 0.11), uSnel: new Vector3(0, -0.4, 0),
        uRuis: new Vector3(0.22, 0.3, 0.22), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: 0.68, uMaat: new Vector2(0.045, 0.065),
      }),
      spat: maakStroom(laag ? 50 : 90, 2, {
        uBron: new Vector3(bx, yf + 0.03, bz), uSpreid: new Vector3(0.09, 0, 0.09), uSnel: new Vector3(0, 1.25, 0),
        uRuis: new Vector3(0.9, 0.5, 0.9), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: 0.42, uMaat: new Vector2(0.055, 0.03),
      }),
    };
  }, [plek, yf, laag]);
  useEffect(() => () => Object.values(binnen).forEach((s) => { s.geo.dispose(); s.mat.dispose(); }), [binnen]);

  /** The floor: dark wet wood with standing water in the middle. */
  const vloer = useMemo(() => {
    const k = gat.kamer;
    if (!k) return null;
    return {
      k,
      mat: new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: DAK_VLOER_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 },
          uMaat: { value: new Vector2(k.w, k.l) }, uBron: { value: new Vector2(plek[0] - k.x, plek[1] - k.z) },
        },
      }),
    };
  }, [gat, plek]);
  useEffect(() => () => vloer?.mat.dispose(), [vloer]);

  /* ── the walls of the room, soaking from the ceiling down ── */
  const muren = useMemo(() => {
    const k = gat.kamer;
    if (!k) return [];
    const deuren = huis.openingen.filter((o) => o.verdieping === top);
    return WANDEN.map((wand) => {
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
      const [px, pz] = plek;
      const [u, afst] = wand === "achter" ? [px - k.x, pz - k.z] : wand === "voor" ? [k.x + k.w - px, k.z + k.l - pz]
        : wand === "links" ? [k.z + k.l - pz, px - k.x] : [pz - k.z, k.x + k.w - px];
      const hoog = m.hoog ? H : HC;
      const mat = new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: DAK_MUUR_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uNat: { value: 0 }, uTijd: { value: 0 }, uDrup: { value: 0 }, uZicht: { value: 0 }, uMaat: { value: new Vector2(m.L, hoog) },
          uBron: { value: [new Vector4(u, Math.abs(afst), 1, 0), new Vector4(0, 9, 0, 0)] }, uGaten: { value: gaten.slice(0, 4) },
        },
      });
      const [x, z] = m.p(m.L / 2, m.n0);
      return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, hoog, mat };
    });
  }, [gat, plek, huis.openingen, huis.ramen, top, w, l]);
  useEffect(() => () => muren.forEach((m) => m.mat.dispose()), [muren]);

  /*
    What comes down with the ceiling: broken plasterboard and clumps of wet glass wool. Each
    piece drops from the hole in the ceiling and comes to rest in a heap under it.
  */
  const brokken = useMemo(() => {
    const r = reeks(41);
    const k = gat.kamer;
    const klem = (v: number, a: number, b: number) => Math.min(Math.max(v, a), Math.max(a, b));
    const maak = (n: number, wol: boolean) => Array.from({ length: n }, (_, i) => {
      const hoek = r() * Math.PI * 2, ver = 0.15 + r() * (wol ? 0.45 : 0.6);
      const lx = plek[0] + Math.cos(hoek) * ver, lz = plek[1] + Math.sin(hoek) * ver;
      return {
        sx: plek[0] + (r() - 0.5) * 0.4, sz: plek[1] + (r() - 0.5) * 0.4,
        lx: k ? klem(lx, k.x + 0.15, k.x + k.w - 0.15) : lx, lz: k ? klem(lz, k.z + 0.15, k.z + k.l - 0.15) : lz,
        t0: DAK_INSTORT - 0.06 + r() * 0.25, y0: H - 0.04 - r() * 0.1,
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
    regen: useRef<Mesh>(null), dakSpat: useRef<Mesh>(null), inregen: useRef<Mesh>(null), plafondSpat: useRef<Mesh>(null),
    pannen: useRef<InstancedMesh>(null), plafond: useRef<Mesh>(null), val1: useRef<Mesh>(null), val2: useRef<Mesh>(null),
    drup: useRef<Mesh>(null), spat: useRef<Mesh>(null), sproei: useRef<Mesh>(null), vloer: useRef<Mesh>(null),
    gips: useRef<InstancedMesh>(null), wol: useRef<InstancedMesh>(null), lijnen: useRef<LineSegments>(null),
  };
  const spantRefs = useRef<Mesh[]>([]);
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
    The camera: in on the roof while the tiles go; once the house opens, out just enough to hold
    the hole, the ceiling and the floor under each other. Released when the effect goes.
  */
  const punten = useMemo<[null, Brandpunt, Brandpunt]>(() => {
    const p = (a: [number, number, number]) => new Vector3(...a);
    const dakPunt: Brandpunt = {
      pts: [p(opDak(vlak, gat.x - 1.2, Math.max(0, gat.s - 1.1))), p(opDak(vlak, gat.x + 1.2, gat.s + 1.1))], schaal: 0.38, passend: true,
    };
    const snede: Brandpunt = {
      pts: [
        new Vector3(plek[0] - 0.8, yf, plek[1] - 0.8), new Vector3(plek[0] + 0.8, yf, plek[1] + 0.8),
        p(opDak(vlak, gat.vak[0], gat.vak[3])), p(opDak(vlak, gat.vak[1], gat.vak[2])),
        // Headroom above the roof patch, up and to the left: the title card sits in the top left
        // corner of the picture and hid the hole on a phone.
        p(opDak(vlak, gat.vak[0] - 1.2, gat.vak[3])).add(new Vector3(0, 1.4, 0)),
      ],
      schaal: 0.5, passend: true,
    };
    return [null, dakPunt, snede];
  }, [vlak, gat, plek, yf]);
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
    if (!vast && t > DAK_OPEN + 0.5) setVast(vrij);

    // Too slow: half the rain and the streams, fewer pixels, once.
    const mt = meting.current;
    if (mt.vorige) mt.ms += (Math.min(nu - mt.vorige, 100) - mt.ms) * 0.05;
    mt.vorige = nu;
    if (!mt.terug && t > 1.5 && mt.ms > 33) {
      mt.terug = true;
      for (const s of [regen, ...Object.values(buiten), ...Object.values(binnen)]) s.geo.setDrawRange(0, Math.floor((s.geo.index?.count ?? 0) / 12) * 6);
      setDpr(0.75);
    }

    // The camera: the roof while it breaks, the cutaway once it opens.
    const fase = open > 0.02 || t >= DAK_OPEN ? 2 : t > 0.2 ? 1 : 0;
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
    const snede = Math.min(1, open / 0.3);
    const zicht = Math.min(1, Math.max(0, (open - 0.3) * 2.5)) * (huis.act === top ? 1 : 0);
    zet(buiten.dakSpat, T.inloop, refs.dakSpat);
    zet(buiten.inregen, T.inloop * (open > 0.3 ? 1 : 0), refs.inregen);
    zet(buiten.plafondSpat, T.inloop * T.dakVal * zicht, refs.plafondSpat);

    // The roof: wet over the real one, then the patch alone.
    const du = dakMat.uniforms;
    du.uTijd.value = t;
    du.uNat.value = T.dakNat;
    du.uInloop.value = T.inloop;
    du.uSnede.value = snede;
    for (const s of spantRefs.current) if (s) s.visible = open > 0.05;
    gebinte.lijnMat.opacity = 0.32 * zicht;
    if (refs.lijnen.current) refs.lijnen.current.visible = zicht > 0.01;

    // The tiles: rattling on their battens, then off and tumbling into the garden.
    const im = refs.pannen.current;
    if (im) {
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
        d.scale.setScalar(1);
        if (t < tL) {
          // Still on the roof: rattling, or lifted and left crooked.
          const alfa = p.rust ? p.rust * T.rammel + rammel * 0.06 : rammel * (0.05 + 0.14 * Math.min(1, (t - 0.7) / Math.max(0.3, tL - 0.7)));
          pose(alfa);
          if (alfa < 0.004) d.scale.setScalar(0);
        } else {
          // Gone: the flight starts where the tile stood, lifted.
          pose(0.45);
          const p0 = d.position, rx0 = d.rotation.x;
          const tau = t - tL;
          const vy = p.v0.y, y0 = p0.y - 0.012;
          const tLand = (vy + Math.sqrt(vy * vy + 2 * ZWAARTE * Math.max(0, y0))) / ZWAARTE;
          const tt = Math.min(tau, tLand);
          const ligt = tau >= tLand;
          const glij = ligt ? Math.min(tau - tLand, 0.25) * 0.5 : 0;
          d.position.set(p0.x + p.v0.x * (tt + glij), ligt ? 0.012 : p0.y + vy * tt - 0.5 * ZWAARTE * tt * tt, p0.z + p.v0.z * (tt + glij));
          if (ligt) d.rotation.set(0, p.yaw, 0);
          else d.rotation.set(rx0 + p.spin.x * tt, p.spin.y * tt, p.spin.z * tt);
        }
        d.updateMatrix();
        im.setMatrixAt(i, d.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
    }

    // The ceiling piece: soaking, sagging, breaking.
    const pu = plafond.mat.uniforms;
    pu.uTijd.value = t;
    pu.uNat.value = T.plafond;
    pu.uGat.value = T.breuk * 0.3;
    pu.uZicht.value = zicht;
    pu.uRegen.value = reduced ? 0 : T.inloop;
    (pu.uDoor.value as Vector2).set(plek[0], plek[1]);
    if (refs.plafond.current) refs.plafond.current.visible = zicht > 0;

    // The two falls: roof to ceiling, ceiling to floor. Ribbons turned to the camera.
    const draai = Math.atan2(huis.assen.kijk.x, huis.assen.kijk.z);
    for (const [mat, ref, sterk, reik] of [
      [vallen.dak, refs.val1, T.inloop, T.dakVal],
      [vallen.kamer, refs.val2, T.straal, T.val],
    ] as const) {
      const u = mat.uniforms;
      u.uTijd.value = t;
      u.uSterk.value = sterk;
      u.uReik.value = reik;
      u.uZicht.value = zicht;
      if (ref.current) {
        ref.current.visible = !reduced && zicht > 0 && sterk > 0.005;
        ref.current.rotation.y = draai;
      }
    }

    zet(binnen.drup, zicht > 0 ? T.drup * (1 - T.breuk * 0.6) : 0, refs.drup);
    zet(binnen.sproei, zicht > 0 ? T.straal : 0, refs.sproei);
    zet(binnen.spat, zicht > 0 ? Math.max(T.straal, T.drup * 0.35) : 0, refs.spat);
    for (const s of Object.values(binnen)) s.mat.uniforms.uZicht.value = zicht;

    if (vloer) {
      const u = vloer.mat.uniforms;
      u.uGroei.value = T.plas;
      u.uTijd.value = t;
      u.uStraal.value = reduced ? 0 : T.straal;
      u.uZicht.value = zicht;
      if (refs.vloer.current) refs.vloer.current.visible = zicht > 0 && T.plas > 0.01;
    }

    for (let i = 0; i < muren.length; i++) {
      const m = muurRefs.current[i];
      if (!m) continue;
      const mu = muren[i].mat.uniforms;
      mu.uNat.value = T.muur;
      mu.uTijd.value = t;
      mu.uDrup.value = reduced ? 0 : Math.max(T.drup, T.straal);
      mu.uZicht.value = zicht;
      m.visible = zicht > 0 && T.muur > 0.01;
    }

    // The ceiling coming down: plaster and insulation drop and settle in a heap.
    for (const [bm, lijst] of [[refs.gips.current, brokken.gips], [refs.wol.current, brokken.wol]] as const) {
      if (!bm) continue;
      bm.visible = zicht > 0 && t > DAK_INSTORT - 0.1;
      if (!bm.visible) continue;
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
        bm.setMatrixAt(i, d.matrix);
      });
      bm.instanceMatrix.needsUpdate = true;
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
      <mesh ref={refs.dakSpat} geometry={buiten.dakSpat.geo} material={buiten.dakSpat.mat} frustumCulled={false} renderOrder={10} visible={false} />
      <mesh ref={refs.inregen} geometry={buiten.inregen.geo} material={buiten.inregen.mat} frustumCulled={false} renderOrder={10} visible={false} />

      {/* The roof plane (below the plate: what stands in front of the roof covers it too), the rafters, the outline. */}
      <mesh position={dakPos} rotation={[vlak.hoek - Math.PI / 2, 0, 0]} material={dakMat} renderOrder={2}>
        <planeGeometry args={[vlak.x1 - vlak.x0, vlak.lengte]} />
      </mesh>
      {gebinte.spanten.map((s, i) => (
        <mesh key={i} ref={(el) => { if (el) spantRefs.current[i] = el; }} position={s.p} rotation={[vlak.hoek, 0, 0]} material={gebinte.hout} visible={false} castShadow>
          <boxGeometry args={[0.07, 0.17, s.lengte]} />
        </mesh>
      ))}
      <lineSegments ref={refs.lijnen} geometry={gebinte.geo} material={gebinte.lijnMat} renderOrder={9} visible={false} />
      <instancedMesh ref={refs.pannen} args={[pannen.geo, pannen.mat, Math.max(1, N)]} frustumCulled={false} castShadow />

      {/* The ceiling piece, the water falling onto it, and through it. */}
      <mesh ref={refs.plafond} geometry={plafond.geo} material={plafond.mat} renderOrder={4} visible={false} />
      <mesh ref={refs.plafondSpat} geometry={buiten.plafondSpat.geo} material={buiten.plafondSpat.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.val1} position={[inval[0], plafondTop + val1Hoog / 2, inval[1]]} material={vallen.dak} renderOrder={5} visible={false}>
        <planeGeometry args={[0.32, val1Hoog]} />
      </mesh>
      <mesh ref={refs.val2} position={[bx, yf + (H - 0.02) / 2, bz]} material={vallen.kamer} renderOrder={5} visible={false}>
        <planeGeometry args={[0.32, H - 0.02]} />
      </mesh>
      <mesh ref={refs.drup} geometry={binnen.drup.geo} material={binnen.drup.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.sproei} geometry={binnen.sproei.geo} material={binnen.sproei.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.spat} geometry={binnen.spat.geo} material={binnen.spat.mat} frustumCulled={false} renderOrder={6} visible={false} />

      {vloer && (
        <mesh ref={refs.vloer} rotation={[-Math.PI / 2, 0, 0]} material={vloer.mat} renderOrder={2} visible={false}
          position={[vloer.k.x + vloer.k.w / 2, yf + 0.006, vloer.k.z + vloer.k.l / 2]}>
          <planeGeometry args={[vloer.k.w, vloer.k.l]} />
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
