import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BoxGeometry, ClampToEdgeWrapping, Color, DataTexture, DirectionalLight, type Group, type InstancedMesh, LinearFilter, type Mesh, Object3D, RGBAFormat, ShaderMaterial, SphereGeometry, MeshStandardMaterial, UnsignedByteType, Vector2, Vector3, Vector4 } from "three";
import { useHuis, type Brandpunt } from "@/huis3d/3d/IsoHouse3D";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { H, HC } from "@/huis3d/maten";
import { KELDER } from "@/huis3d/kelder";
import { kelderBezet } from "@/huis3d/3d/Kelder3D";
import { WONING, isZolder, type Dak, type Kamer, type Wand } from "@/huis3d/woning";
import type { Keuze } from "@/components/simulator/WaterschadeAanvraag.copy";
import { VLAK_VERT } from "./shaders";
import { MUUR_VOCHT_FRAG, NAT_VERT, PLAFOND_VLEK_FRAG, PUT_BODEM_FRAG, PUT_RAND_FRAG, PUT_VERT, PUT_WAND_FRAG, VOCHT_VLOER_FRAG } from "./natShaders";
import {
  type Maat, STROOM, lekPlek, stroomPad, waterKaart, BARST, BLUS_OPEN, DAK_STRAAL, OVERSTROMING_OPEN, brandPlekVoor, dakGat, dakVlak, lekKamerVoor, hoofdKamer, natteKamers, vloedBron, stapNaar, vrijPunt, zichtbareVloer,
} from "./plaatsing";
import { kamerSleutel, useZelfde } from "./useZelfde";
import ZolderRommel from "./ZolderRommel";
import DroogFilm, { type Droging } from "./DroogFilm";
import { droogplan, type Droogplan } from "./droogplan";
import { vrijeHoogteOnder, zolderRommel } from "./rommel";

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
  grootte: Maat | null;
  /** The number of wet rooms (1–4; null = by `omvang`) and their surface together in m². */
  aantal: number | null;
  m2: number | null;
  /** Water stands (until the visitor answers "no"): a water sheet; else the damage it left. */
  water: boolean;
  dak: Dak;
  reduced: boolean;
  /** The drying film (DroogFilm): 0 = off, else its round (a new number plays it again). */
  droogfilm?: number;
  /** The visitor already sees mould: it shows on the walls, the floor along them and the ceiling stain. */
  schimmel?: boolean;
  /** How long it has been wet: the longer, the higher the damp has crept up the walls. */
  sinds?: Keuze["sinds"] | null;
  /** A converted attic under a roof leak: the whole roof is off, every room is in view (DakEffect). */
  heelOpen?: boolean;
  /** What the film puts in, for the summary in the panel; null when there is nothing to dry. */
  onDroogplan?: (telling: Droogplan["telling"] | null) => void;
}

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
/** How long after the cause is picked its damage has arrived, so the overlay doesn't run ahead of it. */
const START: Record<Keuze["oorzaak"], number> = { lek: BARST + 2.5, overstroming: OVERSTROMING_OPEN + 4, dak: DAK_STRAAL + 2.5, bluswater: BLUS_OPEN + 2.5, anders: 0.6 };
const GROEI = 2.2;
const NATTE_RUIMTES = ["Badkamer", "Keuken", "Toilet", "Wasplaats"];
/** The opened-up floor: size on the floor and the depth of the build-up. */
const PUT = { b: 1.7, d: 1.2, diep: 0.3 };
/** The pieces of floor taken out to open it up, stacked beside the opening. */
const STAPEL = { tegel: { b: 0.42, d: 0.42, h: 0.012, n: 4 }, plank: { b: 0.95, d: 0.14, h: 0.016, n: 5 } } as const;
const DRUP_N = 3;
const DRUP_PERIODE = 1.15;
/** Drops keep falling this long; after that only the stains stay (and the house can rest). */
const DRUP_DUUR = 26;
/**
 * How old the damage looks (uOud): fresh (wet, dark, shiny), a week (drying edge, tide line,
 * blisters), longer (salt, flaking paint, rings). The visible step between the three answers.
 */
const OUD: Record<Keuze["sinds"], number> = { "48u": 0, week: 0.5, langer: 1 };
/**
 * How high the damp stands in a wet wall (m), by how long it has been wet: plaster wicks water up
 * by capillary action, a few decimetres a day at first. On a cut-open wall (1.1 m) "longer"
 * reaches nearly to the cut; a far wall at full height shows it climbing on above that.
 */
const MUUR_HOOG = (oud: number) => 0.38 + 0.66 * oud;
/** Without "walls" ticked: just the wet foot of the plaster where the floor water touched it. */
const VOET = 0.07;
/** The far face of an inner wall, measured from the room's wall line (the wall is TI = 0.12 thick). */
const DOOR_N = 0.075;
/** Where the burst pipe sits in the wall (LekEffect's GAT_Y), and how far its ring of damp spreads. */
const LEK_Y = 0.55;
const LEK_KRING = (oud: number) => 0.42 + 0.5 * oud;

export default function NatSchade({ oorzaak, nat, omvang, grootte, aantal, m2, water, dak, reduced, droogfilm = 0, onDroogplan, schimmel = false, sinds = null, heelOpen = false }: Props) {
  const huis = useHuis();
  const invalidate = useThree((s) => s.invalidate);
  const camera = useThree((s) => s.camera);
  const { w, l, yf, lagen } = huis;
  const act = huis.act;
  const zolder = isZolder(act, lagen, dak);

  /* ── where: the cause's room, then its neighbours ── */
  /*
    A roof leak into the top storey: the house splits beside the hole and only the part on the
    camera's side lies open (huis3d's splijt); the rest stays under its roof, out of sight.
  */
  const dakOpen = useMemo(() => {
    if (oorzaak !== "dak" || act !== lagen - 1) return null;
    const gat = dakGat(dakVlak(dak, w, l, lagen, WONING[huis.woning].buren), huis.kamers, w, l, lagen, huis.hoek);
    // A converted attic: the whole roof lifts off (DakEffect), nothing stays under a standing half.
    return { gat, rechts: huis.hoek.zij === "rechts", heel: heelOpen };
  }, [oorzaak, act, lagen, dak, w, l, huis.woning, huis.kamers, huis.hoek, heelOpen]);
  /** How much of a room (in x, m) lies on the open side of the split. */
  const openBreed = (k: Kamer) => !dakOpen || dakOpen.heel ? k.w
    : dakOpen.rechts ? Math.max(0, k.x + k.w - Math.max(k.x, dakOpen.gat.splijt)) : Math.max(0, Math.min(k.x + k.w, dakOpen.gat.splijt) - k.x);
  // The same room the cause's own effect plays in (same functions, same answers).
  const bron = useZelfde(useMemo<Kamer | null>(() => {
    const op = huis.kamers.filter((k) => k.verdieping === act);
    if (oorzaak === "lek") return lekKamerVoor(op, grootte);
    if (oorzaak === "bluswater") return brandPlekVoor(huis.kamers, huis.ramen, w, l, act, grootte)?.kamer ?? null;
    if (dakOpen) return dakOpen.gat.kamer;
    if (oorzaak === "overstroming") return vloedBron(huis.kamers, act, grootte);
    return hoofdKamer(op, grootte);
  }, [oorzaak, grootte, huis.kamers, huis.ramen, act, dakOpen, w, l]), (k) => kamerSleutel(k));
  const kamers = useZelfde(useMemo(() => {
    const op = huis.kamers.filter((k) => k.verdieping === act);
    const deuren = huis.openingen.filter((o) => o.verdieping === act);
    // A flood with no answer yet covers the storey, like its water does.
    const hoe = omvang ?? (oorzaak === "overstroming" ? "verdieping" : "een");
    const n = omvang === "verdieping" ? null : aantal;
    const alle = natteKamers(bron, op, hoe, grootte, n, deuren);
    if (!dakOpen || dakOpen.heel || hoe === "verdieping") return alle;
    // Under the roof that stays standing a wet room is out of sight, and framing it pulled the
    // camera off the open part (Brent 01-12-2026): pick the extra rooms on the open side, as
    // long as there are enough of them there.
    const inZicht = op.filter((k) => k.soort === "circulatie" || k.id === bron?.id || openBreed(k) >= 1.2);
    const open = natteKamers(bron, inZicht, hoe, grootte, n, deuren);
    return open.length >= alle.length ? open : alle;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bron, huis.kamers, huis.openingen, act, oorzaak, omvang, grootte, aantal, dakOpen]), (ks) => ks.map(kamerSleutel).join("|"));
  /*
    A wet room is wet wall to wall: the m² no longer shrinks the stain (Brent 01-12-2026, "not
    nice") but makes the house wider, so the rooms themselves grow (VerhuurSimulatorPage).
  */
  const dekking = 1;
  /** The stairwell down from this storey: the floor has a hole there, the water must not float over it. */
  const trapgat = useMemo(() => {
    const t = huis.trappen.find((x) => x.verdieping === act && !x.op);
    return t ? new Vector4(t.x, t.z, t.x + t.w, t.z + t.l) : new Vector4(1, 1, -1, -1);
  }, [huis.trappen, act]);
  const hoofd = kamers[0] ?? null;

  /*
    The camera: once the visitor says how much is wet, frame all the wet rooms. A leak or a roof
    zoomed in on its own spot and stayed there, so a second or third wet room stayed out of view
    (Brent 01-12-2026). The flood never zoomed in; for it this only frames the rooms.
  */
  // Under a roof leak only the open part of each room: what stays under the roof is not shown.
  const kader = useMemo<Brandpunt | null>(() => (kamers.length ? {
    pts: kamers.flatMap((k) => {
      let x0 = k.x, x1 = k.x + k.w;
      if (dakOpen && !dakOpen.heel && openBreed(k) > 0.3) {
        if (dakOpen.rechts) x0 = Math.max(x0, dakOpen.gat.splijt); else x1 = Math.min(x1, dakOpen.gat.splijt);
      }
      return [0, 1.2].flatMap((dy) => [
        new Vector3(x0, yf + dy, k.z), new Vector3(x1, yf + dy, k.z), new Vector3(x0, yf + dy, k.z + k.l), new Vector3(x1, yf + dy, k.z + k.l),
      ]);
    }),
    schaal: 0.3, passend: true,
    // eslint-disable-next-line react-hooks/exhaustive-deps
  } : null), [kamers, yf, dakOpen]);
  useEffect(() => () => { if (kader && huis.brandpunt.current === kader) huis.brandpunt.current = null; }, [kader, huis.brandpunt]);

  /* ── floor ── */
  /** How the water travels: the source room first, then through the doors into the next wet rooms. */
  const pad = useMemo(
    () => stroomPad(kamers, huis.openingen.filter((o) => o.verdieping === act), huis.kamers.filter((k) => k.verdieping === act)),
    [kamers, huis.openingen, huis.kamers, act],
  );
  /*
    A leak already made its own puddle in its room (LekEffect). That water must spread on, not
    get a second pool on top (Brent 01-12-2026): in the leak's room only trickles run from
    where the jet lands to the doors of the other wet rooms.
  */
  /** The burst pipe: which wall of which room, and where along it (the same spot LekEffect breaks open). */
  const lekMuur = useMemo(() => {
    if (oorzaak !== "lek" || !hoofd) return null;
    const inDeWeg = act === KELDER ? [...huis.meubels, ...kelderBezet(w, l, huis.hoek, huis.trappen)] : huis.meubels;
    return lekPlek(hoofd, huis.hoek, inDeWeg, w, l);
  }, [oorzaak, hoofd, act, huis.meubels, huis.hoek, huis.trappen, w, l]);
  const lekPunt = useMemo<[number, number] | null>(() => {
    // A roof leak: the stream comes down straight under the hole (DakEffect lands it there).
    if (dakOpen) return dakOpen.gat.binnen;
    if (!lekMuur) return null;
    const [x, z] = lekMuur.muur.p(lekMuur.u, lekMuur.muur.n0 + 0.7);
    return [x, z];
  }, [lekMuur, dakOpen]);
  /*
    The storey's water as one body (waterKaart): from the source — where the leak's jet lands, else
    the first wet room — it walks through the doors, along a narrow trickle across a hall, into the
    next rooms. One front over one map, so it reads as the same water running on, not as a pool
    per room laid on top (Brent 01-12-2026).
  */
  const opLaag = useMemo(() => huis.kamers.filter((k) => k.verdieping === act), [huis.kamers, act]);
  const bronPunt = useMemo<[number, number]>(
    () => lekPunt ?? (hoofd ? [hoofd.x + hoofd.w / 2, hoofd.z + hoofd.l / 2] : [w / 2, l / 2]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lekPunt?.[0], lekPunt?.[1], hoofd, w, l],
  );
  const kaart = useMemo(() => {
    const t = huis.trappen.find((x) => x.verdieping === act && !x.op);
    return waterKaart({
      alle: opLaag, natte: kamers, openingen: huis.openingen.filter((o) => o.verdieping === act), w, l, bron: bronPunt,
      sporen: pad.flatMap((st) => st.gangen.map((g) => ({ van: [g.van[0], g.van[1]] as [number, number], naar: [g.naar[0], g.naar[1]] as [number, number] }))),
      gat: t ? { x0: t.x, x1: t.x + t.w, z0: t.z, z1: t.z + t.l } : null,
    });
  }, [opLaag, kamers, huis.openingen, huis.trappen, act, w, l, bronPunt, pad]);
  const kaartTex = useMemo(() => {
    const { nx, nz, afstand, rand, verst, kamerVan } = kaart;
    const data = new Uint8Array(nx * nz * 4);
    for (let c = 0; c < nx * nz; c++) {
      const d = afstand[c], ok = Number.isFinite(d);
      data[c * 4] = ok ? Math.round((d / (verst + 1)) * 255) : 255;
      data[c * 4 + 1] = ok ? Math.round(Math.min(1, rand[c]) * 255) : 0;
      data[c * 4 + 2] = ok ? 255 : 0;
      const k = opLaag[kamerVan[c]];
      // a: wood floor (2) + hall (1), in steps of 85.
      data[c * 4 + 3] = ((k && !NATTE_RUIMTES.includes(k.naam) ? 2 : 0) + (k?.soort === "circulatie" ? 1 : 0)) * 85;
    }
    const tex = new DataTexture(data, nx, nz, RGBAFormat, UnsignedByteType);
    tex.magFilter = tex.minFilter = LinearFilter;
    tex.wrapS = tex.wrapT = ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }, [kaart, opLaag]);
  useEffect(() => () => kaartTex.dispose(), [kaartTex]);
  const vloer = useMemo(() => new ShaderMaterial({
    vertexShader: NAT_VERT, fragmentShader: VOCHT_VLOER_FRAG, transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    // highp: the noise hash loses its detail at mediump on phones.
    precision: "highp",
    uniforms: {
      uZicht: { value: 0 }, uZaad: { value: 3.1 }, uWater: { value: 0 }, uTijd: { value: 0 },
      uKijk: { value: new Vector3(-1, -1, -1).normalize() }, uZon: { value: new Vector3(11, 24, 6).normalize() },
      uKaart: { value: null }, uKaartMaat: { value: new Vector2(1, 1) }, uVerst: { value: 1 }, uFront: { value: 0 }, uStroomt: { value: 0 },
      uPaneel: { value: 1 }, uSchimmel: { value: 0 }, uBlus: { value: 0 }, uOud: { value: 0 }, uVers: { value: 1 },
      uDroog: { value: 0 }, uDroogBereik: { value: 1 }, uDroogN: { value: 0 },
      uDroogPunt: { value: Array.from({ length: 8 }, () => new Vector2()) },
    },
  }), []);
  useEffect(() => () => vloer.dispose(), [vloer]);
  useEffect(() => {
    vloer.uniforms.uKaart.value = kaartTex;
    vloer.uniforms.uKaartMaat.value.set(kaart.nx * kaart.cel, kaart.nz * kaart.cel);
    vloer.uniforms.uVerst.value = kaart.verst;
    // Under the roof there is no ceiling with a light in it to mirror: on a whole attic floor
    // that reflection turned into big white blots (Brent, 01-12-2026).
    vloer.uniforms.uPaneel.value = zolder ? 0 : 1;
    // Extinguishing water looks like it: sooty, with ash on it.
    vloer.uniforms.uBlus.value = oorzaak === "bluswater" ? 1 : 0;
  }, [vloer, kaartTex, kaart, zolder, oorzaak]);
  /*
    How far the water walks. Through every wet room — unless one room is far bigger than the m²
    the visitor gave (an open attic is one room of the whole floor): then it stops once it has
    covered that many m², a pool round where it comes in instead of a flooded attic.
  */
  const bereik = useMemo(() => {
    const opp = kaart.cel * kaart.cel;
    const d: number[] = [];
    for (let c = 0; c < kaart.afstand.length; c++) if (Number.isFinite(kaart.afstand[c])) d.push(kaart.afstand[c]);
    // Several wet rooms: the visitor counted them, so all of them get wet (a converted attic with
    // 3 wet rooms showed 2: the m² ran out in the hall before the storage room, Brent 01-12-2026).
    const geteld = kamers.filter((k) => k.soort !== "circulatie").length;
    if (!m2 || geteld > 1 || d.length * opp <= m2 * 1.5) return kaart.verst + 1.2;
    d.sort((a, b) => a - b);
    return d[Math.min(d.length - 1, Math.round(m2 / opp))] + 0.3;
  }, [kaart, m2, kamers]);

  /* ── an attic with stuff on it: boxes, a crate, a rug, a chair, that soak where the water comes ── */
  const rommel = useMemo(() => {
    const k = zolder ? opLaag.find((x) => x.naam === "Zolder") : null;
    if (!k) return [];
    const v = dakVlak(dak, w, l, lagen, WONING[huis.woning].buren);
    const trap = huis.trappen.filter((t) => t.verdieping === act && !t.op)
      .map((t) => ({ x0: t.x - 0.5, x1: t.x + t.w + 0.5, z0: t.z - 0.5, z1: t.z + t.l + 0.5 }));
    return zolderRommel(k, {
      bron: bronPunt, vermijd: trap, kant: huis.hoek.kant, zij: huis.hoek.zij,
      vrijeHoogte: vrijeHoogteOnder({ dak, zE: v.zE, yE: v.yE, hoek: v.hoek, l, yf }),
      open: dakOpen && !dakOpen.heel ? { splijt: dakOpen.gat.splijt, rechts: dakOpen.rechts } : null,
    });
  }, [zolder, opLaag, dak, w, l, lagen, huis.woning, huis.trappen, huis.hoek.kant, huis.hoek.zij, act, bronPunt, dakOpen, yf]);

  /* ── the drying: which devices go where (droogplan.ts), and how far the film is ── */
  const plan = useMemo(() => {
    if (!omvang || !kamers.length) return null;
    const bezet = [
      ...huis.meubels.map((m) => m.vak),
      ...rommel.map((g) => ({ x0: g.vak.x0 - 0.1, x1: g.vak.x1 + 0.1, z0: g.vak.z0 - 0.1, z1: g.vak.z1 + 0.1 })),
      ...huis.trappen.filter((t) => t.verdieping === act).map((t) => ({ x0: t.x - 0.3, x1: t.x + t.w + 0.3, z0: t.z - 0.3, z1: t.z + t.l + 0.3 })),
    ];
    // Per wet room the box of the floor the water reaches (less than the room on an open attic).
    const kern = new Map<string, { x0: number; x1: number; z0: number; z1: number }>();
    for (let j = 0; j < kaart.nz; j++) for (let i = 0; i < kaart.nx; i++) {
      const c = j * kaart.nx + i;
      if (!(kaart.afstand[c] <= bereik)) continue;
      const k = opLaag[kaart.kamerVan[c]];
      if (!k) continue;
      const x = (i + 0.5) * kaart.cel, z = (j + 0.5) * kaart.cel;
      const v = kern.get(k.id);
      if (!v) kern.set(k.id, { x0: x, x1: x, z0: z, z1: z });
      else { v.x0 = Math.min(v.x0, x); v.x1 = Math.max(v.x1, x); v.z0 = Math.min(v.z0, z); v.z1 = Math.max(v.z1, z); }
    }
    return droogplan({ kamers, nat, water, trappen: huis.trappen.filter((t) => t.verdieping === act), bezet, bron: hoofd, kern, bronPunt: lekPunt });
  }, [omvang, kamers, huis.meubels, huis.trappen, rommel, act, nat, water, hoofd, kaart, bereik, opLaag, lekPunt]);
  useEffect(() => { onDroogplan?.(plan?.telling ?? null); }, [plan, onDroogplan]);
  const droging = useRef<Droging>({ actief: false, pomp: 0, droog: 0 });

  /*
    Which rooms: as soon as the visitor says how much is wet, those rooms show it — a damp floor
    with a dried rim and damp in the foot of the walls, sized by the m². (A blue band on the floor
    did this before; it read as a drawing, not as damage — Brent 01-12-2026.) With water still
    standing, a clear water layer lies over the stain.
  */
  const toon = useRef({ zicht: 0, water: 0, dek: -1 });

  /* ── walls: damp from the floor up, the source of the cause, and the ceiling stain ── */
  const muren = useMemo(() => {
    const deuren = huis.openingen.filter((o) => o.verdieping === act);
    // The two facades away from the camera stand to full height; every other wall is cut at HC.
    const verZ: Wand = huis.hoek.kant === "voor" ? "achter" : "voor";
    const verX: Wand = huis.hoek.zij === "rechts" ? "links" : "rechts";
    return kamers.flatMap((k) => WANDEN.flatMap((wand) => {
      const m = muurVan(k, wand, w, l);
      const gevel = m.n0 < 0.05;
      const vol = gevel && (wand === verZ || wand === verX);
      const hb = Math.min(vol ? H : HC, huis.muurH);
      const langsX = wand === "achter" || wand === "voor";
      const lijn = wand === "achter" ? k.z : wand === "voor" ? k.z + k.l : wand === "links" ? k.x : k.x + k.w;
      const gaten = deuren
        .filter((o) => (o.as === "x") === langsX && Math.abs(o.vast - lijn) < 0.2)
        .map((o) => {
          const [a, b] = [o.van, o.tot].map((v) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z);
          return [Math.min(a, b), Math.max(a, b)];
        });
      // Windows and glass doors in this wall: the same mapping, onto (u0, u1, y0, y1).
      const gevelNaam = wand === "rechts" ? "zij" : wand;
      const ramen = gevel ? huis.ramen
        .filter((r) => r.verdieping === act && r.gevel === gevelNaam)
        .map((r) => {
          const [a, b] = [r.van, r.tot].map((v) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z);
          return new Vector4(Math.min(a, b) - 0.03, Math.max(a, b) + 0.03, r.onder - 0.03, r.boven + 0.03);
        })
        .filter((v) => v.y > 0 && v.x < m.L)
        .slice(0, 4) : [];
      while (ramen.length < 4) ramen.push(new Vector4(1, -1, 1, -1));
      const gatVec = (gs: number[][]) => new Vector4(gs[0]?.[0] ?? -1, gs[0]?.[1] ?? -1, gs[1]?.[0] ?? -1, gs[1]?.[1] ?? -1);
      const maak = (gat: Vector4, door: boolean) => new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: MUUR_VOCHT_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: {
          uHoog: { value: 0 }, uWater: { value: 0 }, uZicht: { value: 1 }, uSchimmel: { value: 0 }, uSchimmelHoog: { value: 0 }, uBlus: { value: 0 },
          uOud: { value: 0 }, uVers: { value: 1 }, uDoor: { value: door ? 1 : 0 }, uBoven: { value: 0 }, uBron: { value: new Vector3() },
          uSchimmelVan: { value: new Vector2(-1, -1) }, uMaat: { value: new Vector2(m.L, hb) }, uGat: { value: gat }, uRaam: { value: ramen },
        },
      });
      // The ceiling stain only on a wall that stands to full height, around the middle of the
      // part the camera sees best. An attic has knee walls only: no wall up to a ceiling to stain.
      const plafond = vol && huis.muurH >= H ? new ShaderMaterial({
        vertexShader: VLAK_VERT, fragmentShader: PLAFOND_VLEK_FRAG, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
        uniforms: { uZicht: { value: 0 }, uSchimmel: { value: 0 }, uMidden: { value: m.L * 0.55 }, uMaat: { value: new Vector2(m.L, 1.2) } },
      }) : null;
      const lek = lekMuur && lekMuur.kamer.id === k.id && lekMuur.muur.wand === wand ? lekMuur.u : null;
      const [x, z] = m.p(m.L / 2, m.n0);
      const uit = [{ key: `${k.id}-${wand}`, kamer: k.id, x, z, rot: m.rot, L: m.L, hb, vol, door: false, lek, p: m.p, band: maak(gatVec(gaten), false), plafond }];
      /*
        An inner wall soaks through: the other side gets the damp too, a little lower and fainter.
        That side is often the one the camera looks at (a room's near walls turn their wet face
        away), so without it "walls" barely showed (Brent 11-12-2026). Seen from there the wall
        runs the other way: doors and the pipe mirror.
      */
      if (!gevel) {
        const [xd, zd] = m.p(m.L / 2, -DOOR_N);
        const gd = gaten.map(([a, b]) => [m.L - b, m.L - a]);
        uit.push({ key: `${k.id}-${wand}-door`, kamer: k.id, x: xd, z: zd, rot: m.rot + Math.PI, L: m.L, hb, vol: false, door: true, lek: lek === null ? null : m.L - lek, p: m.p, band: maak(gatVec(gd), true), plafond: null });
      }
      return uit;
    }));
  }, [kamers, huis.openingen, huis.ramen, huis.muurH, huis.hoek, act, w, l, lekMuur]);
  useEffect(() => () => muren.forEach((m) => { m.band.dispose(); m.plafond?.dispose(); }), [muren]);
  // Extinguishing water: the damp on the walls sooty grey too.
  useEffect(() => { for (const m of muren) m.band.uniforms.uBlus.value = oorzaak === "bluswater" ? 1 : 0; }, [muren, oorzaak]);
  // Per wall the stretch with wet floor right in front of it: mould only grows where the water
  // stood against the wall (on an open attic that is a few metres, not the whole knee wall).
  useEffect(() => {
    for (const m of muren) {
      let u0 = Infinity, u1 = -Infinity;
      for (let u = 0.05; u < m.L; u += 0.1) {
        // The far side of an inner wall stands in the room next door: mould there only if that
        // floor is wet too (it grew on the walls of dry rooms, Brent 11-12-2026).
        const [x, z] = m.door ? m.p(m.L - u, -DOOR_N - 0.25) : m.p(u, 0.25);
        const i = Math.floor(x / kaart.cel), j = Math.floor(z / kaart.cel);
        if (i < 0 || j < 0 || i >= kaart.nx || j >= kaart.nz) continue;
        if (kaart.afstand[j * kaart.nx + i] <= bereik) { u0 = Math.min(u0, u); u1 = Math.max(u1, u); }
      }
      if (u0 > u1) m.band.uniforms.uSchimmelVan.value.set(-9, -9);
      else m.band.uniforms.uSchimmelVan.value.set(u0, u1);
    }
    invalidate();
  }, [muren, kaart, bereik, invalidate]);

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
    /*
      Where the floor is opened: the free spot (clear of furniture, a worktop overhangs its
      footprint, and of the stairwell) that lies furthest from the two near walls. Those are cut
      at 1.1 m and hide the floor right behind them: the middle of the visible floor put the
      opening half behind the kitchen wall (Brent 11-12-2026).
    */
    const hinder = [
      ...huis.meubels.map((m) => m.vak),
      ...huis.trappen.filter((t) => t.verdieping === act).map((t) => ({ x0: t.x, x1: t.x + t.w, z0: t.z, z1: t.z + t.l })),
    ].map((v) => ({ x0: v.x0 - 0.25, x1: v.x1 + 0.25, z0: v.z0 - 0.25, z1: v.z1 + 0.25 }));
    let p: [number, number] | null = null, best = -Infinity, pb: number = PUT.b, pd: number = PUT.d, kamer: Kamer = hoofd;
    // Any wet room will do (the water runs on under the floor); the cause's own room wins a tie.
    // A cramped kitchen hid the opening behind its cut walls where the living room had open floor.
    for (const k of kamers.filter((x) => x.soort !== "circulatie")) {
    const nabijZ = huis.hoek.kant === "voor" ? k.z + k.l : k.z;
    const nabijX = huis.hoek.zij === "rechts" ? k.x + k.w : k.x;
    // Both ways round: in a narrow room the opening fits in view lengthwise.
    for (const [b, d] of [[PUT.b, PUT.d], [PUT.d, PUT.b]]) {
      for (let x = k.x + b / 2 + 0.2; x <= k.x + k.w - b / 2 - 0.2; x += 0.1) {
        for (let z = k.z + d / 2 + 0.2; z <= k.z + k.l - d / 2 - 0.2; z += 0.1) {
          const v = { x0: x - b / 2, x1: x + b / 2, z0: z - d / 2, z1: z + d / 2 };
          if (hinder.some((h) => h.x0 < v.x1 && h.x1 > v.x0 && h.z0 < v.z1 && h.z1 > v.z0)) continue;
          // In view once its near edge is ~1.4 m behind a near wall; past that, stay central.
          const zicht = Math.min(1.4, Math.abs(nabijZ - z) - d / 2) + Math.min(1.4, Math.abs(nabijX - x) - b / 2);
          const score = zicht * 10 - Math.hypot(x - (k.x + k.w / 2), z - (k.z + k.l / 2)) + (k.id === hoofd.id ? 1 : 0);
          if (score > best) { best = score; p = [x, z]; pb = b; pd = d; kamer = k; }
        }
      }
    }
    }
    if (!p) return null;
    const [cx, cz] = p;
    const x0 = cx - pb / 2, x1 = cx + pb / 2, z0 = cz - pd / 2, z1 = cz + pd / 2;
    const tegel = NATTE_RUIMTES.includes(kamer.naam);
    const afwerking = new Color(tegel ? "#d9d4cb" : "#b48a5a");
    const gemeen = { uKijk: { value: new Vector3(-1, -1, -1).normalize() }, uVloer: { value: yf }, uGat: { value: new Vector4(x0, z0, x1, z1) }, uZicht: { value: 0 } };
    const wandMat = (breed: number) => new ShaderMaterial({
      vertexShader: PUT_VERT, fragmentShader: PUT_WAND_FRAG, transparent: true, depthWrite: false,
      uniforms: { ...gemeen, uLift: { value: 0.011 }, uBreed: { value: breed }, uAfwerking: { value: afwerking }, uOud: { value: 0 } },
    });
    // Only the two far sides show: the near ones face away from the camera.
    const verZ = huis.hoek.kant === "voor" ? z0 : z1;
    const verX = huis.hoek.zij === "rechts" ? x0 : x1;
    const wanden = [
      { key: "z", pos: new Vector3(cx, yf - PUT.diep / 2, verZ), rot: huis.hoek.kant === "voor" ? 0 : Math.PI, b: pb, mat: wandMat(pb) },
      { key: "x", pos: new Vector3(verX, yf - PUT.diep / 2, cz), rot: huis.hoek.zij === "rechts" ? Math.PI / 2 : -Math.PI / 2, b: pd, mat: wandMat(pd) },
    ];
    const bodem = new ShaderMaterial({
      vertexShader: PUT_VERT, fragmentShader: PUT_BODEM_FRAG, transparent: true, depthWrite: false,
      uniforms: { ...gemeen, uLift: { value: 0.010 }, uTijd: { value: 0 }, uOud: { value: 0 }, uMaat: { value: new Vector2(pb, pd) } },
    });
    const rand = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: PUT_RAND_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      uniforms: { uZicht: { value: 0 }, uOud: { value: 0 }, uMaat: { value: new Vector2(pb + 1.6, pd + 1.6) }, uGat: { value: new Vector2(pb, pd) } },
    });
    /*
      The floor taken up to open it: tiles or planks stacked beside the opening, a little askew,
      on the side towards the camera where nothing stands. That is what a floor opened for wet
      insulation looks like, and it tells "under the floor" apart from "the floor" at a glance.
    */
    const soort = tegel ? STAPEL.tegel : STAPEL.plank;
    // Beside the opening, the far sides first (the cut walls in front hide what lies near them):
    // the first spot inside the room that keeps clear of the furniture and the opening.
    const sx = huis.hoek.zij === "rechts" ? -1 : 1, sz = huis.hoek.kant === "voor" ? -1 : 1;
    const ox = pb / 2 + soort.b / 2 + 0.15, oz = pd / 2 + soort.d / 2 + 0.15;
    const kandidaten: [number, number][] = [
      [cx + sx * ox, cz], [cx, cz + sz * oz], [cx + sx * ox, cz + sz * oz],
      [cx - sx * ox, cz], [cx, cz - sz * oz],
    ];
    const vrij = (x: number, z: number) => {
      const v = { x0: x - soort.b / 2 - 0.05, x1: x + soort.b / 2 + 0.05, z0: z - soort.d / 2 - 0.05, z1: z + soort.d / 2 + 0.05 };
      if (v.x0 < kamer.x + 0.1 || v.x1 > kamer.x + kamer.w - 0.1 || v.z0 < kamer.z + 0.1 || v.z1 > kamer.z + kamer.l - 0.1) return false;
      return !huis.meubels.some((m) => m.vak.x0 < v.x1 && m.vak.x1 > v.x0 && m.vak.z0 < v.z1 && m.vak.z1 > v.z0);
    };
    const naast = kandidaten.find(([x, z]) => vrij(x, z)) ?? null;
    const stapel = naast ? Array.from({ length: soort.n }, (_, i) => ({
      pos: new Vector3(naast[0] + Math.sin(i * 2.3) * 0.025, yf + soort.h * (i + 0.5), naast[1] + Math.cos(i * 1.7) * 0.02),
      rot: Math.sin(i * 3.1) * 0.09,
    })) : [];
    const stapelGeo = new BoxGeometry(soort.b, soort.h, soort.d);
    // The underside of a lifted piece is wet and dirty; its top the floor's own finish.
    const stapelMat = new MeshStandardMaterial({ color: afwerking.clone().multiplyScalar(0.92), roughness: tegel ? 0.35 : 0.7 });
    return { cx, cz, pb, pd, wanden, bodem, rand, stapel, stapelGeo, stapelMat };
  }, [hoofd, kamers, huis.hoek, huis.meubels, huis.trappen, act, yf]);
  useEffect(() => () => { if (put) { put.wanden.forEach((x) => x.mat.dispose()); put.bodem.dispose(); put.rand.dispose(); put.stapelGeo.dispose(); put.stapelMat.dispose(); } }, [put]);

  /* ── timing: each answer grows in, and fades out when unticked ── */
  const t0 = useRef(performance.now());
  useEffect(() => { t0.current = performance.now(); }, [oorzaak]);
  const stand = useRef<Record<Nat, number>>({ vloer: 0, muren: 0, plafond: 0, isolatie: 0 });
  const schimmelStand = useRef(0);
  const oudStand = useRef(OUD[sinds ?? "48u"]);
  const vloerRef = useRef<Mesh>(null);
  const bandRefs = useRef<Mesh[]>([]);
  const vlekRefs = useRef<(Mesh | null)[]>([]);
  const putRef = useRef<Mesh[]>([]);
  const stapelRef = useRef<Group>(null);
  useEffect(() => { invalidate(); }, [nat, kamers, omvang, m2, water, schimmel, sinds, invalidate]);
  const kijk = useMemo(() => new Vector3(), []);
  // The sun of the house (IsoHouse3D turns it with the corner): the water's glints follow it.
  const scene = useThree((s) => s.scene);
  const zonLicht = useMemo(() => {
    let z: DirectionalLight | null = null;
    scene.traverse((o) => { if (!z && (o as DirectionalLight).isDirectionalLight) z = o as DirectionalLight; });
    return z as DirectionalLight | null;
  }, [scene]);
  const zonRicht = useMemo(() => ({ a: new Vector3(), b: new Vector3(), d: new Vector3(11, 24, 6).normalize() }), []);
  /** Time for the waves: only runs while water stands, so residual puddles lie still. */
  const golfTijd = useRef(0);
  /** A pending redraw for the waves alone (see the end of the frame loop). */
  const golfKlok = useRef(0);
  /** Since when nothing but the water's glint moves (ms). */
  const rustSinds = useRef(0);
  useEffect(() => () => window.clearTimeout(golfKlok.current), []);
  /** How far (m of walking) the water has come; -1 = not started. */
  const front = useRef(-1);
  const voort = useRef(new Map<string, number>());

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
    // Mould grows in a little slower than the damp: it comes through the paint.
    const schimmelDoel = begonnen && open && schimmel ? 1 : 0;
    schimmelStand.current = stapNaar(schimmelStand.current, schimmelDoel, delta, GROEI * 1.4, reduced);
    if (schimmelStand.current !== schimmelDoel) beweegt = true;
    const sch = ease(schimmelStand.current);
    // How old it looks eases to the answer, so switching "since when" visibly dries the stain,
    // pushes the damp up the wall and lets the salt come out, instead of jumping.
    const oudDoel = OUD[sinds ?? "48u"];
    oudStand.current = stapNaar(oudStand.current, oudDoel, delta, 1.6, reduced);
    if (oudStand.current !== oudDoel) beweegt = true;
    const oud = ease(oudStand.current);
    const vers = 1 - Math.min(1, oud * 2);

    // The wet rooms: in once the house stands open and the extent is answered (after the cause's
    // own animation), the water layer while the visitor says water still stands.
    const r = toon.current;
    const toonDoel = begonnen && open && omvang ? 1 : 0;
    // The drying film: the water vacuum takes the standing water away. The target itself goes
    // down with it, or the water would keep "moving" towards 1 and the house never rest.
    const dr = droging.current;
    const waterDoel = toonDoel && water ? 1 - (dr.actief ? dr.pomp : 0) : 0;
    r.zicht = stapNaar(r.zicht, toonDoel, delta, 0.8, reduced);
    // Draining is slow enough to watch (the water sinks away, deepest spots last); coming back is quick.
    r.water = stapNaar(r.water, waterDoel, delta, waterDoel < r.water ? 2.6 : 0.9, reduced);
    // The patch follows the slider: it spreads or shrinks to the new share in about half a second.
    r.dek = r.dek < 0 || reduced ? dekking : r.dek + (dekking - r.dek) * Math.min(1, delta * 6);
    if (Math.abs(r.dek - dekking) < 0.002) r.dek = dekking;
    if (r.zicht !== toonDoel || r.water !== waterDoel || r.dek !== dekking) beweegt = true;
    // Keep the wet rooms framed; a cause that sets its own spot later is overruled, once answered.
    const kadert = !!omvang && open && !!kader;
    if (kadert && huis.brandpunt.current !== kader) { huis.brandpunt.current = kader; beweegt = true; }
    else if (!kadert && kader && huis.brandpunt.current === kader) { huis.brandpunt.current = null; beweegt = true; }

    camera.getWorldDirection(kijk);
    if (zonLicht) {
      zonLicht.getWorldPosition(zonRicht.a);
      zonLicht.target.getWorldPosition(zonRicht.b);
      zonRicht.d.subVectors(zonRicht.a, zonRicht.b).normalize();
    }
    // The front walks on at an even pace; the map makes it go round walls and through doors.
    // Rooms added later: the front just walks on into them. Rooms taken away: it pulls back.
    const doel = bereik;
    if (front.current < 0 && toonDoel) front.current = lekPunt ? 1.1 : 0.2;
    if (reduced || !omvang) front.current = doel;
    else if (toonDoel && front.current < doel) front.current = Math.min(doel, front.current + Math.min(delta, 0.05) * Math.max(STROOM.snelheid, (doel - front.current) * STROOM.inhaal));
    if (front.current > doel) front.current = doel;
    const stroomt = front.current >= 0 && front.current < doel;
    if (toonDoel && stroomt) beweegt = true;
    for (const [id, [d0, d1]] of kaart.perKamer) voort.current.set(id, Math.min(1, Math.max(0, (front.current - d0) / Math.max(0.5, d1 - d0))));
    // Waves run while water stands or while it is still flowing in.
    if (!reduced && (r.water > 0.001 || (toonDoel && stroomt))) golfTijd.current += Math.min(delta, 0.05);
    const z = Math.max(ease(s.vloer), ease(r.zicht));
    const u = vloer.uniforms;
    u.uKijk.value.copy(kijk);
    u.uZon.value.copy(zonRicht.d);
    u.uZicht.value = z;
    u.uWater.value = ease(r.water);
    u.uTijd.value = golfTijd.current;
    u.uFront.value = Math.max(0, front.current);
    u.uStroomt.value = stroomt ? 1 : 0;
    u.uDroog.value = dr.actief ? dr.droog : 0;
    u.uSchimmel.value = sch;
    u.uOud.value = oud;
    u.uVers.value = vers;
    if (vloerRef.current) vloerRef.current.visible = z > 0.001 && front.current > 0;
    const sm = ease(s.muren);
    const droogt = dr.actief ? dr.droog : 0;
    muren.forEach((m, i) => {
      const bu = m.band.uniforms;
      // Ticked: soaked up to where time has wicked it (higher on a full-height far wall).
      // Not ticked: only the wet foot where the floor water touched the plaster.
      const hoog = VOET + (MUUR_HOOG(oud) * (m.vol ? 1.25 : 1) - VOET) * sm;
      bu.uHoog.value = hoog * (1 - 0.65 * droogt);
      // A flood leaves its line high on the wall; elsewhere the water stood a few cm on the floor.
      bu.uWater.value = (oorzaak === "overstroming" ? 0.42 : 0.04) * sm;
      bu.uOud.value = oud;
      bu.uVers.value = vers;
      // The ring of damp round the burst pipe, growing with time.
      if (m.lek !== null) bu.uBron.value.set(m.lek, LEK_Y, LEK_KRING(oud) * sm * (m.door ? 0.8 : 1) * (1 - 0.5 * droogt));
      // Water from above, on every wall that stands up to the ceiling (a cut wall has no ceiling to
      // run down from): rain gets in along the top of the outer walls, extinguishing water was
      // sprayed in high. Strongest in the room under the hole.
      const vanBoven = m.vol && (oorzaak === "bluswater" || oorzaak === "dak") ? (m.kamer === hoofd?.id ? 1 : 0.75) : 0;
      bu.uBoven.value = vanBoven * sm * (1 - 0.6 * droogt);
      // ... and only once the water has reached that room.
      const muurZicht = Math.max(sm, ease(r.zicht) * 0.55) * (voort.current.get(m.kamer) ?? 1) * (1 - 0.8 * droogt);
      bu.uZicht.value = muurZicht;
      // Mould: in the rooms the water reached, up to the damp's height before the drying (it stays).
      const muurSchimmel = sch * Math.max(sm, ease(r.zicht)) * (voort.current.get(m.kamer) ?? 1);
      bu.uSchimmel.value = muurSchimmel;
      bu.uSchimmelHoog.value = Math.max(hoog, 0.4);
      const b = bandRefs.current[i];
      if (b) b.visible = muurZicht > 0.001 || muurSchimmel > 0.001;
      if (m.plafond) { m.plafond.uniforms.uZicht.value = ease(s.plafond); m.plafond.uniforms.uSchimmel.value = sch; }
      const v = vlekRefs.current[i];
      if (v) v.visible = s.plafond > 0.001;
    });

    // Drops: each falls from the ceiling height, on its own beat, while the ceiling is ticked.
    const im = drupRef.current;
    const druipt = s.plafond > 0.5 && !reduced && !dr.actief && t < START[oorzaak ?? "anders"] + DRUP_DUUR;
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
      for (const x of put.wanden) { x.mat.uniforms.uKijk.value.copy(kijk); x.mat.uniforms.uZicht.value = z; x.mat.uniforms.uOud.value = oud; }
      put.bodem.uniforms.uKijk.value.copy(kijk);
      put.bodem.uniforms.uZicht.value = z;
      put.bodem.uniforms.uTijd.value = t;
      put.bodem.uniforms.uOud.value = oud;
      put.rand.uniforms.uZicht.value = z;
      put.rand.uniforms.uOud.value = oud;
      for (const m of putRef.current) if (m) m.visible = s.isolatie > 0.001;
      // The stack rises out of the floor as the opening appears.
      if (stapelRef.current) { stapelRef.current.visible = s.isolatie > 0.001; stapelRef.current.scale.set(1, Math.max(0.001, z), 1); }
    }

    // Standing water glints: keep drawing while it shows — but its waves drift slowly, so ~24
    // frames a second is enough; full rate redraws the whole house 60× a second on a phone.
    const glinstert = r.water > 0.001 && !reduced;
    // After 15 s at rest it slows to 10 frames a second: the waves drift so slowly that it reads
    // the same, and the visitor is filling in the form by then, often for minutes (review
    // 01-12-2026: this kept a phone at 24 redraws a second for the whole form).
    const nu = performance.now();
    if (beweegt || druipt || (!begonnen && (nat.length > 0 || !!omvang))) { rustSinds.current = nu; invalidate(); }
    else if (glinstert && !golfKlok.current) {
      golfKlok.current = window.setTimeout(() => { golfKlok.current = 0; invalidate(); }, nu - rustSinds.current < 15000 ? 42 : 100);
    }
  });

  if (!kamers.length) return null;
  return (
    <>
      <mesh ref={vloerRef} rotation={[-Math.PI / 2, 0, 0]} position={[(kaart.nx * kaart.cel) / 2, yf + 0.007, (kaart.nz * kaart.cel) / 2]} material={vloer} renderOrder={2} visible={false}>
        <planeGeometry args={[kaart.nx * kaart.cel, kaart.nz * kaart.cel]} />
      </mesh>
      {muren.map((m, i) => (
        <group key={m.key} position={[m.x, yf, m.z]} rotation={[0, m.rot, 0]}>
          <mesh ref={(el) => { if (el) bandRefs.current[i] = el; }} position={[0, m.hb / 2, 0.005]} material={m.band} renderOrder={2} visible={false}>
            <planeGeometry args={[m.L - 0.02, m.hb]} />
          </mesh>
          {m.plafond && (
            <mesh ref={(el) => { vlekRefs.current[i] = el; }} position={[0, H - 0.6, 0.006]} material={m.plafond} renderOrder={2} visible={false}>
              <planeGeometry args={[m.L - 0.02, 1.2]} />
            </mesh>
          )}
        </group>
      ))}
      {droogfilm > 0 && plan && plan.toestellen.length > 0 && (
        <DroogFilm key={droogfilm} plan={plan} kamers={kamers} kaart={kaart} bereik={bereik} vloer={vloer} yf={yf} reduced={reduced} droging={droging} />
      )}
      {rommel.length > 0 && <ZolderRommel groepen={rommel} kaart={kaart} front={front} toon={toon} yf={yf} reduced={reduced} />}
      <instancedMesh ref={drupRef} args={[drup.geo, drup.mat, DRUP_N]} frustumCulled={false} visible={false} renderOrder={4} />
      {put && (
        <>
          <mesh ref={(el) => { if (el) putRef.current[0] = el; }} rotation={[-Math.PI / 2, 0, 0]} position={[put.cx, yf - PUT.diep, put.cz]} material={put.bodem} renderOrder={5} visible={false} frustumCulled={false}>
            <planeGeometry args={[put.pb, put.pd]} />
          </mesh>
          {put.wanden.map((x, i) => (
            <mesh key={x.key} ref={(el) => { if (el) putRef.current[1 + i] = el; }} position={x.pos} rotation={[0, x.rot, 0]} material={x.mat} renderOrder={6} visible={false} frustumCulled={false}>
              <planeGeometry args={[x.b, PUT.diep]} />
            </mesh>
          ))}
          <mesh ref={(el) => { if (el) putRef.current[3] = el; }} rotation={[-Math.PI / 2, 0, 0]} position={[put.cx, yf + 0.013, put.cz]} material={put.rand} renderOrder={7} visible={false}>
            <planeGeometry args={[put.pb + 1.6, put.pd + 1.6]} />
          </mesh>
          <group ref={stapelRef} position={[0, yf, 0]} visible={false}>
            {put.stapel.map((x, i) => (
              <mesh key={i} geometry={put.stapelGeo} material={put.stapelMat} position={[x.pos.x, x.pos.y - yf, x.pos.z]} rotation={[0, x.rot, 0]} castShadow receiveShadow />
            ))}
          </group>
        </>
      )}
    </>
  );
}
