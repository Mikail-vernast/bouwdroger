import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  BoxGeometry, BufferGeometry, DoubleSide, Float32BufferAttribute, type InstancedMesh, type Light,
  type Mesh, MeshStandardMaterial, Object3D, ShaderMaterial, Vector2, Vector3, Vector4,
} from "three";
import { useHuis, type Brandpunt } from "@/huis3d/3d/IsoHouse3D";
import type { Meubel } from "@/huis3d/types";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { type Dak, type Gevel, type Vak, type Wand, WONING } from "@/huis3d/woning";
import { FH, H, HC, T as MUUR, dakVoet } from "@/huis3d/maten";
import { BED_TOP, type BedNat, DAK_EIND, DAK_HERSTEL, DAK_HERSTEL_DUUR, DAK_OPEN, DAK_STRAAL, afvoerStap, bedOnderGat, dakHerstel, stapNaar, dakGat, dakTijdlijn, dakVlak, landing, opDak } from "./plaatsing";
import { VLAK_VERT } from "./shaders";
import { BED_NAT_FRAG, DAK_FRAG, DAK_MUUR_FRAG, DAK_VLOER_FRAG, VAL_FRAG } from "./dakShaders";
import { maakRegen, maakStroom } from "./deeltjes";
import { useZwareFase } from "./zwareFase";

/*
  "Dak of regen": a storm tears a hole in the roof, and the rain comes in.

  The house is closed. The sky darkens and it pours; the roof turns dark and glossy with water
  running down it. Lightning, a gust: the tiles over one room rattle, lift and tear off one after
  the other, tumbling into the front garden. Through the hole: battens, the black underlay with a
  tear, the rain pouring in.

  Then the house splits open just beside the hole, so the cause and the damage are in one picture:
  the roof with the hole stays standing, whole, and the part on the camera's side of the split
  lifts away (huis3d's `splijt`), with the facades there cut as usual. The cut through the roof
  and the wall shows dark, as on a drawing. Drops come from under the roof, then the water pours
  into the room; a dark wet patch spreads over the floor and the walls soak from the top down.

  The hole sits straight above a spot of floor the camera can see (see dakGat). The roof belongs
  to the shared house (huis3d), so the hole is drawn over it, not cut into it.
*/

interface Props {
  reduced: boolean; dak: Dak;
  /** No water standing any more (the visitor said so): the puddle is taken away, the damage stays. */
  droog: boolean;
  /** The roof is repaired: once the bed is soaked, the underlay is closed, new tiles go on, the water stops. */
  hersteld: boolean;
  /** The walls are wet (or nothing answered yet): the room's walls soak. */
  muren: boolean;
  /**
   * The visitor said how much is wet: the storey's water (NatSchade) takes this puddle over and
   * walks on from where the stream lands. Its own puddle fades, so there are not two on top.
   */
  overgenomen?: boolean;
  /**
   * A converted attic: no split beside the hole. The whole roof lifts off, hole and all, so every
   * room of the attic is in view, and the rain falls through the open top straight into the room
   * (Brent 03-12-2026: with more rooms, more of the attic stayed under the standing half).
   */
  heelOpen?: boolean;
}

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
const GEVEL_VAN: Record<Wand, Gevel> = { achter: "achter", voor: "voor", links: "links", rechts: "zij" };
const ZWAARTE = 9.8;
/** The tiles' thickness, and how far they stand off the roof plane (above the overlay). */
const PAN_DIK = 0.022, PAN_OP = 0.016;
/** When the puddle may be taken away ("no standing water"): once the stream has thinned out. */
const DAK_DROOG = 10;
/** How deep the cut through the roof shows under the tiles (rafters, battens, underlay). */
const DAK_DIK = 0.2;
/** Where the water from the roof lands (x, z; `bodem` its height above the floor) and where it pools. */
interface Doel { val: [number, number]; bodem: number; plas: [number, number]; bed: BedNat | null }
/** No furniture (yet): one array, so the spots below are not recomputed on every render. */
const GEEN_MEUBELS: Meubel[] = [];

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

export default function DakEffect({ reduced, dak, droog, hersteld, muren: murenNat, overgenomen = false, heelOpen = false }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const { w, l, lagen, yf } = huis;
  const top = lagen - 1;

  const vlak = useMemo(() => dakVlak(dak, w, l, lagen, WONING[huis.woning].buren), [dak, w, l, lagen, huis.woning]);
  const gat = useMemo(() => dakGat(vlak, huis.kamers, w, l, lagen, huis.hoek), [vlak, huis.kamers, w, l, lagen, huis.hoek]);
  const laag = useMemo(() => budget3D() !== "meteen" || gl.domElement.clientWidth < 700, [gl]);
  const sin = Math.sin(vlak.hoek), cos = Math.cos(vlak.hoek);
  /** Up the slope, and out of the roof. */
  const helling = useMemo(() => new Vector3(0, sin, -cos), [sin, cos]);
  const normaal = useMemo(() => new Vector3(0, cos, sin), [sin, cos]);
  /** Right under the hole. */
  const inval = gat.binnen;
  /** The underside of the roof over a spot (x, z) of the room. */
  const onderDak = (z: number) => Math.min(vlak.yE + ((vlak.zE - z) / cos) * sin, yf + H + 3) - DAK_DIK;

  /*
    Where the water comes down. On a bed under the hole when there is one: the stream lands on the
    duvet, soaks it and runs off over the edge facing the camera, into a puddle on the floor in
    front of it. Otherwise on the floor under the hole, or a little beside it when furniture
    stands there (it runs along the rafters to the nearest spot above free floor). The furniture
    only arrives once the house opens; the choice is fixed before the drops start, so it never jumps.
  */
  const meubels = huis.act === top ? huis.meubels : GEEN_MEUBELS;
  const keuze = useMemo<Doel>(() => {
    const k = gat.kamer;
    const bed = k ? bedOnderGat(inval, meubels, huis.hoek) : null;
    if (bed && k) {
      const p = landing(bed.vloer, k, huis.hoek, meubels);
      return { val: bed.op, bodem: BED_TOP, plas: Math.hypot(p[0] - bed.vloer[0], p[1] - bed.vloer[1]) < 0.6 ? p : bed.vloer, bed };
    }
    const p = k ? landing(inval, k, huis.hoek, meubels) : inval;
    const vrij: [number, number] = Math.hypot(p[0] - inval[0], p[1] - inval[1]) < 0.85 ? p : inval;
    return { val: vrij, bodem: 0, plas: vrij, bed: null };
  }, [gat, inval, meubels, huis.hoek]);
  const [vast, setVast] = useState<Doel | null>(null);
  /*
    The furniture the spot was fixed on. When the attic is laid out anew (the visitor picks how
    many rooms it has), the beds move: the spot is picked again, or the wet duvet and its edge
    hung in the air where a bed used to stand (Brent 03-12-2026, "er zweeft altijd iets").
  */
  const vastOp = useRef<Meubel[] | null>(null);
  useEffect(() => {
    if (vast && meubels.length > 0 && vastOp.current !== meubels) { setVast(null); invalidate(); }
  }, [meubels, vast, invalidate]);
  const doel = vast ?? keuze;
  const plek = doel.plas;

  /* ── the rain, the drops into the hole, the splashes where it lands ── */
  /** Seconds a rain drop (7.5 m/s) takes from height y down to where the water lands. */
  const vlNaar = (y: number) => Math.max(0.3, (y - yf - doel.bodem) / 7.5);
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
    // With the whole roof off they fall on through the open top, down to where the water lands.
    inregen: heelOpen
      ? maakStroom(laag ? 60 : 110, 2, {
        uBron: new Vector3(doel.val[0] - 0.25 * vlNaar(gatPunt.y + 2.6), gatPunt.y + 2.6, doel.val[1] - 0.12 * vlNaar(gatPunt.y + 2.6)),
        uSpreid: new Vector3(0.7, 0.5, 0.6), uSnel: new Vector3(0.25, -7.5, 0.12),
        uDuur: vlNaar(gatPunt.y + 2.6), uMaat: new Vector2(0.03, 0.08),
      })
      : maakStroom(laag ? 30 : 50, 2, {
        uBron: gatPunt.clone().add(new Vector3(0, 2.6, 0)), uSpreid: new Vector3(0.45, 0.5, 0.4), uSnel: new Vector3(0.25, -7.5, 0.12),
        uDuur: 0.36, uMaat: new Vector2(0.03, 0.07),
      }),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [laag, gatPunt, normaal, cos, heelOpen, heelOpen ? doel : null, yf]);
  useEffect(() => () => Object.values(buiten).forEach((s) => { s.geo.dispose(); s.mat.dispose(); }), [buiten]);

  /* ── the roof: wet, with the hole; one half stays standing, the other lifts with the roof ── */
  const dakMats = useMemo(() => {
    const weg = Array.from({ length: 24 }, (_, k) => {
      const c = gat.weg[k];
      return c ? new Vector4(c.i, c.j, c.t, 0) : new Vector4(0, 0, -1, 0);
    });
    const kant = huis.hoek.zij === "rechts" ? 1 : -1;
    const maak = (zijde: number) => new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: DAK_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: {
        uTijd: { value: 0 }, uNat: { value: 0 }, uInloop: { value: 0 }, uZicht: { value: 1 }, uSoort: { value: vlak.dak === "zadeldak" ? 0 : 1 },
        uKnip: { value: new Vector2(gat.splijt, heelOpen ? 0 : zijde * kant) }, uHerstel: { value: 0 }, uRegen: { value: 0 },
        uX0: { value: vlak.x0 }, uMaat: { value: new Vector2(vlak.x1 - vlak.x0, vlak.lengte) }, uCel: { value: new Vector2(...vlak.cel) },
        uMidden: { value: new Vector2(gat.x, gat.s) }, uWeg: { value: weg },
      },
    });
    return { blijf: maak(1), weg: maak(-1) };
  }, [vlak, gat, huis.hoek.zij, heelOpen]);
  useEffect(() => () => { dakMats.blijf.dispose(); dakMats.weg.dispose(); }, [dakMats]);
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
    const mat = new MeshStandardMaterial({ color: "#2b2e32", roughness: 0.45, metalness: 0.05 });
    return { lijst, geo, mat };
  }, [gat, vlak, normaal]);
  useEffect(() => () => { pannen.geo.dispose(); pannen.mat.dispose(); }, [pannen]);

  /*
    The repair: a new tile for every one that blew off, laid lowest row first. New tiles are a
    touch lighter than the weathered roof, so the repaired patch stays visible, as it does.
  */
  const nieuw = useMemo(() => {
    const lijst = [...gat.weg].map((c, k) => ({ i: c.i, j: c.j, k })).sort((a, b) => a.j - b.j || a.i - b.i);
    const mat = new MeshStandardMaterial({ color: "#3a3d42", roughness: 0.42, metalness: 0.05 });
    return { lijst, mat };
  }, [gat]);
  useEffect(() => () => nieuw.mat.dispose(), [nieuw]);

  /* ── the cut through the roof and the front wall at the split, dark as on a drawing ── */
  const snede = useMemo(() => {
    const xs = gat.splijt;
    const [z0, z1] = huis.hoek.kant === "voor" ? [l, l + MUUR] : [-MUUR, 0];
    // Under an attic the wall is a knee wall, lower than the cut: then there is nothing to cut.
    const muurTop = dakVoet(lagen, dak), muurCut = Math.min(yf + HC, muurTop);
    const q: [number, number, number][] = [
      opDak(vlak, xs, 0, 0.03), opDak(vlak, xs, vlak.lengte, 0.03), opDak(vlak, xs, vlak.lengte, -DAK_DIK), opDak(vlak, xs, 0, -DAK_DIK),
      [xs, muurCut, z0], [xs, muurCut, z1], [xs, muurTop, z1], [xs, muurTop, z0],
    ];
    const pos: number[] = [];
    for (const b of [0, 4]) for (const i of [0, 1, 2, 0, 2, 3]) pos.push(...q[b + i]);
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
    geo.computeVertexNormals();
    const mat = new MeshStandardMaterial({ color: "#2a2422", roughness: 0.95, side: DoubleSide });
    return { geo, mat };
  }, [gat, vlak, l, lagen, dak, yf, huis.hoek.kant]);
  useEffect(() => () => { snede.geo.dispose(); snede.mat.dispose(); }, [snede]);

  /* ── the water from under the roof into the room: drops first, then a stream ── */
  const valTop = onderDak(doel.val[1]);
  const valHoog = Math.max(0.5, valTop - yf - doel.bodem);
  const val = useMemo(() => maakVal(valHoog), [valHoog]);
  const afloop = useMemo(() => maakVal(BED_TOP), []);
  useEffect(() => () => { val.dispose(); afloop.dispose(); }, [val, afloop]);
  const binnen = useMemo(() => {
    const [bx, bz] = doel.val;
    const yb = yf + doel.bodem;
    const bed = doel.bed;
    const rand = bed ? new Vector3(bed.rand[0] + bed.uit[0] * 0.03, yf + BED_TOP - 0.02, bed.rand[1] + bed.uit[1] * 0.03) : new Vector3();
    return {
      drup: maakStroom(laag ? 10 : 16, 2, {
        uBron: new Vector3(bx, yb + valHoog, bz), uSpreid: new Vector3(0.08, 0, 0.08), uVersnel: new Vector3(0, -ZWAARTE, 0),
        uDuur: Math.sqrt((2 * valHoog) / ZWAARTE), uMaat: new Vector2(0.055, 0.075),
      }),
      // On a duvet the water splashes low and soft; on the floor it bounces.
      spat: maakStroom(laag ? 50 : 90, 2, {
        uBron: new Vector3(bx, yb + 0.03, bz), uSpreid: new Vector3(0.09, 0, 0.09), uSnel: new Vector3(0, bed ? 0.8 : 1.25, 0),
        uRuis: new Vector3(0.9, 0.4, 0.9), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: bed ? 0.32 : 0.42, uMaat: new Vector2(0.05, 0.028),
      }),
      // Off the bed's edge: drops along the edge, and their splash on the floor.
      randDrup: maakStroom(laag ? 10 : 18, 2, {
        uBron: rand, uSpreid: new Vector3(0.28 * Math.abs(bed?.uit[1] ?? 0), 0, 0.28 * Math.abs(bed?.uit[0] ?? 0)),
        uSnel: new Vector3((bed?.uit[0] ?? 0) * 0.15, 0, (bed?.uit[1] ?? 0) * 0.15), uVersnel: new Vector3(0, -ZWAARTE, 0),
        uDuur: Math.sqrt((2 * BED_TOP) / ZWAARTE), uMaat: new Vector2(0.045, 0.065),
      }),
      vloerSpat: maakStroom(laag ? 25 : 45, 2, {
        uBron: new Vector3(rand.x, yf + 0.03, rand.z), uSpreid: new Vector3(0.12, 0, 0.12), uSnel: new Vector3(0, 0.9, 0),
        uRuis: new Vector3(0.7, 0.4, 0.7), uVersnel: new Vector3(0, -ZWAARTE, 0), uDuur: 0.36, uMaat: new Vector2(0.045, 0.025),
      }),
    };
  }, [doel, yf, laag, valHoog]);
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
          uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 }, uWeg: { value: 0 },
          uMaat: { value: new Vector2(k.w, k.l) }, uBron: { value: new Vector2(plek[0] - k.x, plek[1] - k.z) },
        },
      }),
    };
  }, [gat, plek]);
  useEffect(() => () => vloer?.mat.dispose(), [vloer]);
  /** How far NatSchade has taken the puddle over (0..1). */
  const over = useRef(0);
  useEffect(() => { invalidate(); }, [overgenomen, invalidate]);

  /*
    The bed: a wet patch on the duvet (a plane over it, from the pillows to the foot) and the
    water soaking down the edge it runs off by (the wall shader, on a plane against that edge).
  */
  const bedNat = useMemo(() => {
    const bed = doel.bed;
    if (!bed) return null;
    const { as: a, opLokaal: [u, v] } = bed;
    const kussens = 0.62, lang = a.d - kussens - 0.04, breed = a.b - 0.06;
    const midden: [number, number] = [a.o[0] + a.az[0] * (kussens + lang / 2), a.o[1] + a.az[1] * (kussens + lang / 2)];
    const draai = Math.atan2(a.az[0], a.az[1]);
    // In the plane's own frame (laid flat, so its v runs from the foot to the pillows): x across, y from the foot.
    const uitU = bed.uit[0] * a.ax[0] + bed.uit[1] * a.ax[1], uitV = bed.uit[0] * a.az[0] + bed.uit[1] * a.az[1];
    const vlakMat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: BED_NAT_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      uniforms: {
        uGroei: { value: 0 }, uTijd: { value: 0 }, uStraal: { value: 0 }, uZicht: { value: 0 }, uWeg: { value: 0 },
        uMaat: { value: new Vector2(breed, lang) }, uBron: { value: new Vector2(u + breed / 2, lang - (v - kussens)) },
        uRand: { value: new Vector2(uitU, -uitV).normalize() },
      },
    });
    const randBreed = 1.0, randHoog = BED_TOP - 0.12;
    const randMat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: DAK_MUUR_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      uniforms: {
        uNat: { value: 0 }, uTijd: { value: 0 }, uDrup: { value: 0 }, uZicht: { value: 0 }, uMaat: { value: new Vector2(randBreed, randHoog) },
        uBron: { value: [new Vector4(randBreed / 2, 0, 1.3, 0), new Vector4(0, 9, 0, 0)] }, uGaten: { value: Array.from({ length: 4 }, () => new Vector4(-9, -9, -9, -9)) },
      },
    });
    return {
      vlak: { mat: vlakMat, pos: [midden[0], yf + BED_TOP + 0.012, midden[1]] as [number, number, number], draai, maat: [breed, lang] as [number, number] },
      rand: {
        mat: randMat, maat: [randBreed, randHoog] as [number, number],
        pos: [bed.rand[0] + bed.uit[0] * 0.012, yf + 0.12 + randHoog / 2, bed.rand[1] + bed.uit[1] * 0.012] as [number, number, number],
        draai: Math.atan2(bed.uit[0], bed.uit[1]),
      },
    };
  }, [doel, yf]);
  useEffect(() => () => { bedNat?.vlak.mat.dispose(); bedNat?.rand.mat.dispose(); }, [bedNat]);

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

  const refs = {
    regen: useRef<Mesh>(null), dakSpat: useRef<Mesh>(null), inregen: useRef<Mesh>(null), pannen: useRef<InstancedMesh>(null), nieuw: useRef<InstancedMesh>(null),
    dakWeg: useRef<Mesh>(null), dakBlijf: useRef<Mesh>(null), snede: useRef<Mesh>(null), val: useRef<Mesh>(null),
    drup: useRef<Mesh>(null), spat: useRef<Mesh>(null), vloer: useRef<Mesh>(null),
    afloop: useRef<Mesh>(null), randDrup: useRef<Mesh>(null), vloerSpat: useRef<Mesh>(null), bedVlak: useRef<Mesh>(null), bedRand: useRef<Mesh>(null),
  };
  /** How far the standing water has been taken away (0..1), see afvoerStap. */
  const weg = useRef(0);
  /** How far the roof repair has come (0..1), see dakHerstel. */
  const fix = useRef(0);
  useEffect(() => { invalidate(); }, [hersteld, invalidate]);
  useEffect(() => { invalidate(); }, [droog, invalidate]);
  const muurRefs = useRef<Mesh[]>([]);

  /* The split: from the start, so the roof is already in two halves (seamless) when it opens. */
  useEffect(() => {
    if (heelOpen) return;
    huis.splijt.current = gat.splijt;
    return () => { if (huis.splijt.current === gat.splijt) huis.splijt.current = null; };
  }, [huis.splijt, gat.splijt, heelOpen]);

  /* ── the storm on the lights and the whole picture (CSS variables), cleaned up after ── */
  const doek = useMemo(() => gl.domElement.closest<HTMLElement>(".ds-canvas"), [gl]);
  useEffect(() => () => {
    scene.traverse((o) => {
      const li = o as Light;
      if (li.isLight && li.userData.dakI !== undefined) { if (Number.isFinite(li.userData.dakI)) li.intensity = li.userData.dakI; delete li.userData.dakI; }
    });
    // A frame after this must not dim with the stash just wiped: undefined × x = NaN, and one
    // NaN light turns everything it lights black (and the next scan would keep NaN as original).
    lampen.current = [];
    doek?.style.removeProperty("--storm");
    doek?.style.removeProperty("--flits");
  }, [scene, doek]);

  /*
    The camera: in on the roof while the tiles go; once the house splits, out just enough to hold
    the roof with the hole and the floor under it. Released when the effect goes.
  */
  const punten = useMemo<[null, Brandpunt, Brandpunt]>(() => {
    const p = (a: [number, number, number]) => new Vector3(...a);
    const L = vlak.lengte;
    const dakPunt: Brandpunt = {
      pts: [p(opDak(vlak, gat.x - 1.2, Math.max(0, gat.s - 1.1))), p(opDak(vlak, gat.x + 1.2, gat.s + 1.1))], schaal: 0.38, passend: true,
    };
    const kant = huis.hoek.zij === "rechts" ? 1 : -1;
    const gespleten: Brandpunt = {
      pts: [
        new Vector3(plek[0] - 0.9, yf, plek[1] - 0.9), new Vector3(plek[0] + 0.9, yf, plek[1] + 0.9),
        // The roof round the hole, on the standing side, from the eave to above the hole.
        p(opDak(vlak, gat.x - kant * 1.6, Math.max(0, gat.s - 0.8))), p(opDak(vlak, gat.x + kant * 0.6, Math.min(L, gat.s + 1.4))),
        // Headroom up and to the left: the title card sits in the top left corner of the picture.
        p(opDak(vlak, gat.x - 2.4, Math.min(L, gat.s + 1.2))).add(new Vector3(0, 1.2, 0)),
      ],
      schaal: 0.5, passend: true,
    };
    // The whole roof off: the whole attic floor, so every room is in the picture.
    const heel: Brandpunt = {
      pts: [0, 1.2].flatMap((dy) => [new Vector3(0, yf + dy, 0), new Vector3(w, yf + dy, 0), new Vector3(0, yf + dy, l), new Vector3(w, yf + dy, l)]),
      schaal: 0.3, passend: true,
    };
    return [null, dakPunt, heelOpen ? heel : gespleten];
  }, [vlak, gat, plek, yf, huis.hoek.zij, heelOpen, w, l]);
  const focusFase = useRef(-1);
  const eigenPunt = useRef<Brandpunt | null>(null);
  useEffect(() => () => {
    if (eigenPunt.current && huis.brandpunt.current === eigenPunt.current) huis.brandpunt.current = null;
  }, [huis.brandpunt]);

  const zwaar = useZwareFase(DAK_EIND);

  const t0 = useRef(performance.now());
  const frame = useRef(0);
  const lampen = useRef<Light[]>([]);
  const d = useMemo(() => new Object3D(), []);
  const v = useMemo(() => ({ a: new Vector3(), b: new Vector3() }), []);

  useFrame((_, delta) => {
    const nu = performance.now();
    const t = reduced ? DAK_EIND : (nu - t0.current) / 1000;
    // The repair, once the damage is there; switching back undoes it.
    fix.current = stapNaar(fix.current, hersteld && t >= DAK_HERSTEL ? 1 : 0, delta, DAK_HERSTEL_DUUR, reduced);
    const herstel = dakHerstel(fix.current);
    const T0 = dakTijdlijn(t);
    // With the hole closed no more water comes in: the rain into the hole, the stream, the drops
    // and the run-off off the bed stop. The wet bed, floor and walls stay.
    const stop = 1 - herstel.dicht;
    const T = { ...T0, inloop: T0.inloop * stop, straal: T0.straal * stop, drup: T0.drup * stop, afloop: T0.afloop * stop };
    const open = huis.open.current;
    // "No standing water": once the stream has stopped, the puddle is taken away.
    const wegDoel = droog && t >= DAK_DROOG ? 1 : 0;
    weg.current = afvoerStap(weg.current, wegDoel, delta, reduced);
    // Fix where the water lands before it starts coming: with the furniture in, or without it if it is late.
    if (!vast && t > DAK_OPEN + 0.3 && (meubels.length > 0 || t > DAK_STRAAL - 0.3)) { vastOp.current = meubels; setVast(keuze); }

    // Too slow: half the rain and the streams, fewer pixels, once.
    if (zwaar(t, nu, open)) {
      for (const s of [regen, ...Object.values(buiten), ...Object.values(binnen)]) s.geo.setDrawRange(0, Math.floor((s.geo.index?.count ?? 0) / 12) * 6);
    }

    // The camera: the roof while it breaks, the split house once it opens.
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
          if (!Number.isFinite(li.userData.dakI) && Number.isFinite(li.intensity)) li.userData.dakI = li.intensity;
          gevonden.push(li);
        }
      });
      lampen.current = gevonden;
    }
    const flits = reduced ? 0 : T.flits;
    for (const li of lampen.current) if (Number.isFinite(li.userData.dakI)) li.intensity = li.userData.dakI * (1 - T.donker * 0.3 + flits * 1.4);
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
    const zicht = Math.min(1, Math.max(0, (open - 0.3) * 2.5)) * (huis.act === top ? 1 : 0);
    zet(buiten.dakSpat, T.inloop, refs.dakSpat);
    zet(buiten.inregen, T.inloop * (open > 0.3 ? 1 : 0), refs.inregen);

    // The roof: wet, with the hole. The half beyond the split stays; the other lifts and fades with the real roof.
    for (const m of [dakMats.blijf, dakMats.weg]) {
      const du = m.uniforms;
      du.uTijd.value = t;
      du.uNat.value = T.dakNat;
      du.uInloop.value = T.inloop;
      du.uRegen.value = reduced ? 0 : T.regen;
    }
    dakMats.weg.uniforms.uZicht.value = 1 - open;
    if (refs.dakWeg.current) {
      refs.dakWeg.current.position.y = dakPos[1] + (H + 3) * open * 1.3;
      refs.dakWeg.current.visible = !heelOpen;
    }
    // The whole roof off: the plane with the hole lifts and fades with the real roof.
    dakMats.blijf.uniforms.uZicht.value = heelOpen ? 1 - open : 1;
    if (refs.dakBlijf.current) refs.dakBlijf.current.position.y = dakPos[1] + (heelOpen ? (H + 3) * open * 1.3 : 0);
    if (refs.snede.current) refs.snede.current.visible = !heelOpen && open > 0.02;

    // The tiles: rattling on their battens, then off and tumbling into the garden.
    const im = refs.pannen.current;
    if (im) {
      const [b, h] = vlak.cel;
      const kant = huis.hoek.zij === "rechts" ? 1 : -1;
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
          // Still on the roof: rattling, or lifted and left crooked; on the side that lifts away, gone with it.
          // A lifted tile beside the hole is pressed back down by the repair.
          const alfa = (p.rust ? p.rust * T.rammel + rammel * 0.06 : rammel * (0.05 + 0.14 * Math.min(1, (t - 0.7) / Math.max(0.3, tL - 0.7)))) * (1 - herstel.onderdak);
          pose(alfa);
          if (alfa < 0.004 || (open > 0.01 && (heelOpen || kant * (x - gat.splijt) > 0))) d.scale.setScalar(0);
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

    // The repair: the underlay closes, then each new tile drops onto its battens. Only on the
    // standing side of the split: the other side lifted away with the roof.
    const nm = refs.nieuw.current;
    const du0 = dakMats.blijf.uniforms;
    du0.uHerstel.value = herstel.onderdak;
    dakMats.weg.uniforms.uHerstel.value = herstel.onderdak;
    const wegLijst = du0.uWeg.value as Vector4[];
    if (nm) {
      nm.visible = fix.current > 0;
      const [b, h] = vlak.cel;
      const kant = huis.hoek.zij === "rechts" ? 1 : -1;
      nieuw.lijst.forEach((c, n) => {
        const k = dakHerstel(fix.current, n, nieuw.lijst.length).pan;
        const x = (c.i + 0.5) * b;
        const zichtbaar = k > 0 && !(open > 0.01 && (heelOpen || kant * (x - gat.splijt) > 0));
        // In place, the shader stops drawing the hole there: the new tile covers it.
        if (wegLijst[c.k]) wegLijst[c.k].w = k >= 1 ? 1 : 0;
        if (!zichtbaar) d.scale.setScalar(0);
        else {
          const e = 1 - (1 - k) * (1 - k);
          d.position.set(...opDak(vlak, x, (c.j + 0.5) * h, PAN_OP + PAN_DIK / 2)).addScaledVector(normaal, (1 - e) * 0.45);
          d.rotation.set(Math.atan2(-helling.y, helling.z) + Math.PI, 0, (1 - e) * 0.25);
          d.scale.setScalar(1);
        }
        d.updateMatrix();
        nm.setMatrixAt(n, d.matrix);
      });
      nm.instanceMatrix.needsUpdate = true;
    }

    // The stream from under the roof to the floor: a ribbon turned to the camera.
    const vu = val.uniforms;
    vu.uTijd.value = t;
    vu.uSterk.value = T.straal;
    vu.uReik.value = T.val;
    vu.uZicht.value = zicht;
    if (refs.val.current) {
      refs.val.current.visible = !reduced && zicht > 0 && T.straal > 0.005;
      refs.val.current.rotation.y = Math.atan2(huis.assen.kijk.x, huis.assen.kijk.z);
    }

    const binnenZicht = vast ? zicht : 0;
    zet(binnen.drup, binnenZicht > 0 ? T.drup * (1 - T.straal * 0.6) : 0, refs.drup);
    zet(binnen.spat, binnenZicht > 0 ? Math.max(T.straal, T.drup * 0.35) : 0, refs.spat);
    for (const s of Object.values(binnen)) s.mat.uniforms.uZicht.value = binnenZicht;

    // The bed: the duvet soaks from where the stream lands; the water runs off the edge to the floor.
    const opBed = doel.bed !== null && binnenZicht > 0;
    zet(binnen.randDrup, opBed ? T.afloop : 0, refs.randDrup);
    zet(binnen.vloerSpat, opBed ? T.afloop * 0.7 : 0, refs.vloerSpat);
    const au = afloop.uniforms;
    au.uTijd.value = t;
    au.uSterk.value = T.straal * 0.4 * T.afloop;
    au.uReik.value = T.afloop;
    au.uZicht.value = binnenZicht;
    if (refs.afloop.current) {
      refs.afloop.current.visible = opBed && !reduced && T.straal * T.afloop > 0.02;
      refs.afloop.current.rotation.y = Math.atan2(huis.assen.kijk.x, huis.assen.kijk.z);
    }
    if (bedNat) {
      const bu = bedNat.vlak.mat.uniforms;
      bu.uGroei.value = T.bed;
      bu.uTijd.value = t;
      bu.uStraal.value = reduced ? 0 : T.straal;
      bu.uZicht.value = binnenZicht;
      bu.uWeg.value = weg.current;
      if (refs.bedVlak.current) refs.bedVlak.current.visible = binnenZicht > 0 && T.bed > 0.01;
      const ru2 = bedNat.rand.mat.uniforms;
      ru2.uNat.value = t > DAK_STRAAL + 0.9 ? Math.max(T.bed * 0.4, Math.min(1, (t - DAK_STRAAL - 0.9) / 3)) : 0;
      ru2.uTijd.value = t;
      ru2.uDrup.value = reduced ? 0 : T.afloop;
      ru2.uZicht.value = binnenZicht;
      if (refs.bedRand.current) refs.bedRand.current.visible = binnenZicht > 0 && t > DAK_STRAAL + 0.9;
    }

    over.current = stapNaar(over.current, overgenomen ? 1 : 0, delta, 1.2, reduced);
    if (vloer) {
      const u = vloer.mat.uniforms;
      u.uGroei.value = T.plas;
      u.uWeg.value = weg.current;
      u.uTijd.value = t;
      u.uStraal.value = reduced ? 0 : T.straal;
      u.uZicht.value = zicht * (1 - 0.85 * over.current);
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
      m.visible = murenNat && zicht > 0 && T.muur > 0.01;
    }


    const fixDoel = hersteld && t >= DAK_HERSTEL ? 1 : 0;
    if ((!reduced && t < DAK_EIND) || weg.current !== wegDoel || fix.current !== fixDoel) invalidate();
  });

  const [bx, bz] = doel.val;
  const rand = doel.bed?.rand, uit = doel.bed?.uit;
  const N = pannen.lijst.length;
  const dakVlakArgs: [number, number] = [vlak.x1 - vlak.x0, vlak.lengte];
  return (
    <>
      {/* Rain and splashes above the street's foreground plate (renderOrder 8, no depth test). */}
      <mesh ref={refs.regen} geometry={regen.geo} material={regen.mat} frustumCulled={false} renderOrder={10} />
      <mesh ref={refs.dakSpat} geometry={buiten.dakSpat.geo} material={buiten.dakSpat.mat} frustumCulled={false} renderOrder={10} visible={false} />
      <mesh ref={refs.inregen} geometry={buiten.inregen.geo} material={buiten.inregen.mat} frustumCulled={false} renderOrder={10} visible={false} />

      {/* The roof plane in two halves (below the plate: what stands in front of the roof covers it too), and the cut. */}
      <mesh ref={refs.dakBlijf} position={dakPos} rotation={[vlak.hoek - Math.PI / 2, 0, 0]} material={dakMats.blijf} renderOrder={2}>
        <planeGeometry args={dakVlakArgs} />
      </mesh>
      <mesh ref={refs.dakWeg} position={dakPos} rotation={[vlak.hoek - Math.PI / 2, 0, 0]} material={dakMats.weg} renderOrder={2}>
        <planeGeometry args={dakVlakArgs} />
      </mesh>
      <mesh ref={refs.snede} geometry={snede.geo} material={snede.mat} visible={false} />
      <instancedMesh ref={refs.pannen} args={[pannen.geo, pannen.mat, Math.max(1, N)]} frustumCulled={false} castShadow />
      <instancedMesh ref={refs.nieuw} args={[pannen.geo, nieuw.mat, Math.max(1, nieuw.lijst.length)]} frustumCulled={false} visible={false} />

      {/* The water into the room. */}
      <mesh ref={refs.val} position={[bx, yf + doel.bodem + valHoog / 2, bz]} material={val} renderOrder={5} visible={false}>
        <planeGeometry args={[0.32, valHoog]} />
      </mesh>
      {rand && uit && (
        <mesh ref={refs.afloop} position={[rand[0] + uit[0] * 0.04, yf + BED_TOP / 2, rand[1] + uit[1] * 0.04]} material={afloop} renderOrder={5} visible={false}>
          <planeGeometry args={[0.32, BED_TOP]} />
        </mesh>
      )}
      <mesh ref={refs.randDrup} geometry={binnen.randDrup.geo} material={binnen.randDrup.mat} frustumCulled={false} renderOrder={6} visible={false} />
      <mesh ref={refs.vloerSpat} geometry={binnen.vloerSpat.geo} material={binnen.vloerSpat.mat} frustumCulled={false} renderOrder={6} visible={false} />
      {bedNat && (
        <>
          <group position={bedNat.vlak.pos} rotation={[0, bedNat.vlak.draai, 0]}>
            <mesh ref={refs.bedVlak} rotation={[-Math.PI / 2, 0, 0]} material={bedNat.vlak.mat} renderOrder={3} visible={false}>
              <planeGeometry args={bedNat.vlak.maat} />
            </mesh>
          </group>
          <mesh ref={refs.bedRand} position={bedNat.rand.pos} rotation={[0, bedNat.rand.draai, 0]} material={bedNat.rand.mat} renderOrder={3} visible={false}>
            <planeGeometry args={bedNat.rand.maat} />
          </mesh>
        </>
      )}
      <mesh ref={refs.drup} geometry={binnen.drup.geo} material={binnen.drup.mat} frustumCulled={false} renderOrder={6} visible={false} />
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
    </>
  );
}
