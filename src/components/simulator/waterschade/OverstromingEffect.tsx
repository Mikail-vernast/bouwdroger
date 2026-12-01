import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BoxGeometry, Color, DoubleSide, type InstancedMesh, type Light, type Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, ShaderMaterial, Vector2, Vector4 } from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { vrijeGevels, type Wand } from "@/huis3d/woning";
import { FH } from "@/huis3d/maten";
import { KELDER, kelderGaten, kelderRaam, kelderTrap } from "@/huis3d/kelder";
import { OVERSTROMING_EIND, OVERSTROMING_OPEN, afvoerStap, natteKamers, overstromingTijdlijn, raamMidden, vloedBron, type Grootte, type Omvang } from "./plaatsing";
import { MUUR_NAT_FRAG, VAL_FRAG, VLAK_VERT, VLOED_FRAG, WERELD_VERT } from "./shaders";
import { maakRegen } from "./deeltjes";

/*
  "Overstroming": a storm, the water comes, the water goes.

  It starts with the house closed: the picture dims, it pours, lightning flashes over the
  whole picture (the street too, through CSS variables on .ds-canvas, because the street is a
  flat image the 3D lights cannot reach). The ground turns wet, then muddy water rolls in over the
  street towards the house and rises against the facade. The page opens the house after
  OVERSTROMING_OPEN seconds; the water comes in at the front door and rises over the ground
  floor. Then the rain stops, the sky clears and the water outside drains away. Inside it sinks
  to about 10 cm and stays, unless the visitor says there is no water standing any more: then
  it drains away too. What stays: wet floors, a muddy edge and a tide line on the walls.

  Rain is one quad per streak in a single geometry, moved entirely in the vertex shader. The
  water is two flat planes with one shader (outside around the house, inside over the storey);
  the wet walls are one plane per room wall. Nothing is downloaded: it all comes from code.
*/

interface Props {
  reduced: boolean;
  /** No water standing any more: the water inside drains away completely instead of staying ~10 cm deep. */
  droog: boolean;
  /** The walls are wet (or nothing answered yet): the tide line shows. */
  muren: boolean;
  /** How much of the storey floods (unanswered: all of it) and how big the rooms are. */
  omvang: Omvang | null;
  grootte: Grootte | null;
}

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];

/**
 * The car parked on the house's own drive in the street picture (scripts/simulator-3d/straat.py:
 * the first car parked, so always there, a hatchback, beside the front of a semi-detached or
 * detached house; a terraced house has none). The picture only knows it as pixels, so the water
 * learns its place from these numbers: they must follow straat.py (T, ZIJ, OPRIT_B, MODELLEN).
 */
const AUTO = { opzij: 0.24 + 3.6 - 0.3 - 1.5, neusVoorGevel: 1.8 - 0.24, L: 4.1, B: 1.78, gordel: 0.93, dak: 1.46, cabine: [0.35, 2.7] as const };
const MUUR_H = 0.8;
/**
 * A flooded cellar: the water comes in through the cellar window and stands deeper than on the
 * ground floor (it has nowhere to run off to), so the water and the tide line on the walls rise
 * higher by this much.
 */
const KELDER_DIEP = 2.2;

export default function OverstromingEffect({ reduced, droog, muren: murenNat, omvang, grootte }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const setDpr = useThree((st) => st.setDpr);
  const dpr = useThree((st) => st.viewport.dpr);
  const { w, l, lagen } = huis;
  /** The car on the drive (footprint x0, x1, z0, z1), or null: only seen from the front right. */
  const auto = useMemo(() => {
    if ((huis.woning !== "halfopen" && huis.woning !== "open") || huis.hoek.kant !== "voor" || huis.hoek.zij !== "rechts") return null;
    const cx = w + AUTO.opzij, zn = l - AUTO.neusVoorGevel;
    return { x0: cx - AUTO.B / 2, x1: cx + AUTO.B / 2, z0: zn, z1: zn + AUTO.L };
  }, [huis.woning, huis.hoek.kant, huis.hoek.zij, w, l]);
  /** The storey that floods: the cellar when the visitor ticked it, else the ground floor. */
  const kelder = huis.act === KELDER;
  const verd = kelder ? KELDER : 0;
  const diep = kelder ? KELDER_DIEP : 1;
  const muurH = MUUR_H * diep;

  /**
   * Where the water comes in: the front door on the ground floor (else the middle of the front);
   * in the cellar, its window in the light well.
   */
  const deur = useMemo(() => {
    if (kelder) {
      const [x, z] = raamMidden(kelderRaam(huis.trappen, w), w, l);
      return new Vector2(x, z);
    }
    const o = huis.openingen.find((x) => x.soort === "voordeur" && x.verdieping === 0);
    if (!o) return new Vector2(w / 2, l);
    const m = (o.van + o.tot) / 2;
    return o.as === "x" ? new Vector2(m, o.vast) : new Vector2(o.vast, m);
  }, [kelder, huis.trappen, huis.openingen, w, l]);

  /** The opened cellar's pit in the ground (as IsoHouse3D cuts it in the street), or null. */
  const put = useMemo(
    () => (kelder ? kelderGaten(huis.trappen, w, l, huis.hoek)[0] : null),
    [kelder, huis.trappen, huis.hoek, w, l],
  );

  /** The cellar stair, for the line where the water laps against it. */
  const trapVak = useMemo(() => (kelder ? kelderTrap(huis.trappen, w) : null), [kelder, huis.trappen, w]);
  /** While the cellar fills, the water pours in through its window: a curtain down the back wall. */
  const val = useMemo(() => {
    if (!kelder) return null;
    const r = kelderRaam(huis.trappen, w);
    const mat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: VAL_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
      uniforms: { uTijd: { value: 0 }, uSterk: { value: 0 } },
    });
    return { x: (r.van + r.tot) / 2, b: (r.tot - r.van) * 1.05, top: huis.yf + r.onder + 0.02, mat };
  }, [kelder, huis.trappen, huis.yf, w]);
  useEffect(() => () => val?.mat.dispose(), [val]);
  const valRef = useRef<Mesh>(null);

  /** The rooms the water stands in: from where it comes in, as far as the visitor said. */
  const natKamers = useMemo(() => {
    const bron = vloedBron(huis.kamers, verd, grootte);
    return natteKamers(bron, huis.kamers.filter((k) => k.verdieping === verd), omvang ?? "verdieping", grootte);
  }, [huis.kamers, verd, omvang, grootte]);

  /*
    How much the device can take. A phone or a slow line gets less rain from the start; any
    device that still cannot keep up (measured below) drops to half the rain and simpler water.
  */
  const start = useMemo(() => {
    const b = budget3D();
    const smal = gl.domElement.clientWidth < 700;
    return { aantal: b === "meteen" ? (smal ? 800 : 1600) : 500, laag: b !== "meteen" };
  }, [gl]);

  /* ── rain ── */
  const regen = useMemo(() => maakRegen(start.aantal, w, l, lagen * FH + 5), [start, w, l, lagen]);
  useEffect(() => () => { regen.geo.dispose(); regen.mat.dispose(); }, [regen]);

  /* ── water: outside around the house, inside over the ground floor ── */
  /*
    Where the outer water may stand. The neighbours are part of the flat street picture, so
    water anywhere they stand in front of would be painted over their roofs. Safe are: round
    the house (beside it only on a free side: no strip where a neighbour is built against it),
    everything in front of the row of houses (front gardens and the whole street), and, when a
    side is free (semi-detached: the right, detached: both), the back garden, which the water
    reaches by running down beside the house.
  */
  const vlak = useMemo(() => {
    const vrij = vrijeGevels(huis.woning);
    const naarTuin = vrij.links || vrij.zij;
    const rond = new Vector4(vrij.links ? -2.5 : -0.05, -0.8, vrij.zij ? w + 1.3 : w + 0.05, l + 3);
    const straat = new Vector4(-30, l + 0.8, w + 30, l + 16);
    // The garden behind the house; a terraced house's water stops at its own facades.
    const tuin = naarTuin ? new Vector4(vrij.links ? -2.5 : 0.05, -9, vrij.zij ? w + 1.3 : w - 0.05, 0.5) : new Vector4(0, 0, 0, 0);
    /** How far the front travels: from the street to the back of the garden, or to just behind the house. */
    const loop = l + 14 + (naarTuin ? 9 : 3);
    const x0 = straat.x, x1 = straat.z, z0 = naarTuin ? tuin.y : rond.y, z1 = straat.w;
    return { rond, straat, tuin, loop, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, bx: x1 - x0, bz: z1 - z0 };
  }, [huis.woning, w, l]);
  const vloed = useMemo(() => {
    const maak = (binnen: boolean) => new ShaderMaterial({
      vertexShader: WERELD_VERT, fragmentShader: VLOED_FRAG, transparent: true, depthWrite: false,
      uniforms: {
        uTijd: { value: 0 }, uPeil: { value: -1 }, uMax: { value: -1 }, uNat: { value: 0 }, uZicht: { value: 1 },
        uBinnen: { value: binnen ? 1 : 0 }, uRegen: { value: 0 }, uLaag: { value: start.laag ? 1 : 0 }, uReik: { value: 0 }, uDroog: { value: 0 }, uWeg: { value: 0 },
        // Outside stops at the outer face of the walls; inside fills up to it.
        uHuis: { value: binnen ? new Vector4(0, 0, w, l) : new Vector4(-0.26, -0.26, w + 0.26, l + 0.26) },
        uRond: { value: vlak.rond }, uStraat: { value: vlak.straat }, uTuin: { value: vlak.tuin }, uLoop: { value: vlak.loop },
        uDeur: { value: deur },
        // Inside a flooded cellar: how deep the water stands (m), its surface, and the stair it laps against.
        uDiepte: { value: 0 }, uY: { value: 0 },
        uTrap: { value: trapVak ? new Vector4(trapVak.x, trapVak.z, trapVak.x + trapVak.w, trapVak.z + trapVak.l) : new Vector4() },
        uTrapV: { value: trapVak ? new Vector4(trapVak.richting > 0 ? trapVak.x : trapVak.x + trapVak.w, trapVak.richting, -huis.yf / trapVak.w, huis.yf) : new Vector4() },
        // The opened cellar's pit: the street's ground has a hole there, so no water either.
        uPut: { value: put ? new Vector4(put.x0, put.z0, put.x1, put.z1) : new Vector4(0, 0, 0, 0) },
        uKamers: { value: Array.from({ length: 8 }, (_, i) => {
          const k = binnen && natKamers.length < huis.kamers.filter((x) => x.verdieping === verd).length ? natKamers[i] : undefined;
          return k ? new Vector4(k.x, k.z, k.x + k.w, k.z + k.l) : new Vector4();
        }) },
        uNK: { value: binnen && natKamers.length < huis.kamers.filter((x) => x.verdieping === verd).length ? Math.min(8, natKamers.length) : 0 },
      },
    });
    const buiten = maak(false);
    // The water round the parked car: the same water (the very same uniforms), but only the water.
    const huid = new ShaderMaterial({
      vertexShader: WERELD_VERT, fragmentShader: VLOED_FRAG, transparent: true, depthWrite: false,
      uniforms: buiten.uniforms, defines: { ALLEEN_WATER: 1 },
    });
    return { buiten, binnen: maak(true), huid };
  }, [w, l, deur, start, vlak, natKamers, huis.kamers, verd, put, trapVak, huis.yf]);
  useEffect(() => () => { vloed.buiten.dispose(); vloed.binnen.dispose(); vloed.huid.dispose(); }, [vloed]);

  /* ── the walls of the ground floor, soaked up to where the water stood ── */
  const muren = useMemo(() => {
    const mat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: MUUR_NAT_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: { uHoog: { value: 0 }, uWater: { value: 0 }, uZicht: { value: 1 }, uMaat: { value: new Vector2(1, muurH) }, uGat: { value: new Vector4(-1, -1, -1, -1) } },
    });
    const deuren = huis.openingen.filter((o) => o.verdieping === verd);
    const lijst = natKamers.flatMap((k) =>
      WANDEN.map((wand) => {
        const m = muurVan(k, wand, w, l);
        // Door openings in this wall, in the wall's own u (along it), so the stain skips them.
        const langsX = wand === "achter" || wand === "voor";
        const lijn = wand === "achter" ? k.z : wand === "voor" ? k.z + k.l : wand === "links" ? k.x : k.x + k.w;
        const gaten = deuren
          .filter((o) => (o.as === "x") === langsX && Math.abs(o.vast - lijn) < 0.2)
          .map((o) => {
            const [a, b] = [o.van, o.tot].map((v) => wand === "achter" ? v - k.x : wand === "voor" ? k.x + k.w - v : wand === "links" ? k.z + k.l - v : v - k.z);
            return [Math.min(a, b), Math.max(a, b)];
          });
        const gat = new Vector4(gaten[0]?.[0] ?? -1, gaten[0]?.[1] ?? -1, gaten[1]?.[0] ?? -1, gaten[1]?.[1] ?? -1);
        const m2 = mat.clone();
        m2.uniforms.uMaat.value = new Vector2(m.L, muurH);
        m2.uniforms.uGat.value = gat;
        const [x, z] = m.p(m.L / 2, m.n0);
        return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, mat: m2 };
      }),
    );
    mat.dispose();
    return lijst;
  }, [natKamers, huis.openingen, w, l, verd, muurH]);
  useEffect(() => () => muren.forEach((m) => m.mat.dispose()), [muren]);

  /*
    What the water carries in and leaves behind: leaves and twigs from the street. They float in
    with the water from the front door, drift a little further while it stands, and settle on
    the floor when it drains. Seeded once, so they lie in the same place every frame.
  */
  const PUIN = 26;
  const puin = useMemo(() => {
    const stuks = Array.from({ length: PUIN }, (_, i) => {
      const twijg = i % 5 === 0;
      const hoek = (Math.random() - 0.5) * 2.2;
      const afst = 0.4 + Math.random() * Math.random() * 4;
      // Into the house from the door: towards the middle, fanned out.
      const dir = new Vector2(w / 2 - deur.x, l / 2 - deur.y).normalize().rotateAround(new Vector2(), hoek);
      return {
        x: deur.x + dir.x * afst, z: deur.y + dir.y * afst, dir, drift: 0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2, sx: twijg ? 0.3 + Math.random() * 0.15 : 0.1 + Math.random() * 0.05,
        sz: twijg ? 0.02 : 0.06 + Math.random() * 0.03, fase: Math.random() * 6,
        kleur: new Color(twijg ? "#4a3b2c" : ["#5a4a22", "#6b5a2a", "#3f4a22", "#7a4f24"][i % 4]),
      };
    });
    const mat = new MeshStandardMaterial({ roughness: 0.9, side: DoubleSide });
    const geo = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    return { stuks, mat, geo };
  }, [deur, w, l]);
  useEffect(() => () => { puin.mat.dispose(); puin.geo.dispose(); }, [puin]);
  const puinRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  useEffect(() => {
    const im = puinRef.current;
    if (!im) return;
    puin.stuks.forEach((s, i) => im.setColorAt(i, s.kleur));
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
  }, [puin]);

  const regenRef = useRef<Mesh>(null);
  const buitenRef = useRef<Mesh>(null);
  const binnenRef = useRef<Mesh>(null);
  const murenRef = useRef<Mesh[]>([]);

  /* ── the storm on the lights and on the whole picture (CSS variables) ── */
  const doek = useMemo(() => gl.domElement.closest<HTMLElement>(".ds-canvas"), [gl]);
  useEffect(() => () => {
    scene.traverse((o) => {
      const li = o as Light;
      if (li.isLight && li.userData.stormI !== undefined) { li.intensity = li.userData.stormI; delete li.userData.stormI; }
    });
    doek?.style.removeProperty("--storm");
    doek?.style.removeProperty("--flits");
  }, [scene, doek]);

  /*
    Performance. The house normally draws on demand; the flood makes it draw every frame for
    ~15 s, with a full-screen water shader on top. So while it runs: at most 1 device pixel per
    CSS pixel (a retina or phone screen would draw four to nine times the pixels), and the
    shadow map only redraws while the house is opening (sun and walls stand still otherwise).
  */
  const dprVoor = useRef(dpr);
  useEffect(() => {
    const voor = dprVoor.current;
    if (voor > 1) setDpr(1);
    return () => { setDpr(voor); gl.shadowMap.autoUpdate = true; gl.shadowMap.needsUpdate = true; };
  }, [setDpr, gl]);

  const t0 = useRef(performance.now());
  const frame = useRef(0);
  const lampen = useRef<Light[]>([]);
  /** Frame time, smoothed, and whether we already stepped down for a slow device. */
  const meting = useRef({ vorige: 0, ms: 16, terug: false });
  /** Whether the house was moving last frame, and for how many frames it has stood still. */
  const schaduw = useRef({ beweegt: false, stil: 0 });

  /** The water round the foot of the car, and the car above the water as depth only. */
  const huidRef = useRef<Mesh>(null);
  const autoRef = useRef<Mesh>(null);
  // Transparent, so it is drawn in the same pass as the street picture and after it (renderOrder 6
  // > -12): drawn with the opaque things, before the picture, it punched a hole in the street.
  const occluder = useMemo(() => new MeshBasicMaterial({ colorWrite: false, transparent: true, depthWrite: true }), []);
  // Both stand on the ground (y 0..1) and are scaled up to their height each frame.
  const autoGeo = useMemo(() => ({
    romp: new BoxGeometry(AUTO.B - 0.1, 1, AUTO.L - 0.1).translate(0, 0.5, 0),
    huid: new BoxGeometry(AUTO.B + 0.06, 1, AUTO.L + 0.06).translate(0, 0.5, 0),
  }), []);
  useEffect(() => () => { occluder.dispose(); autoGeo.romp.dispose(); autoGeo.huid.dispose(); }, [occluder, autoGeo]);

  /** How far the standing water has been taken away (0..1), see afvoerStap. */
  const weg = useRef(0);
  useEffect(() => { invalidate(); }, [droog, murenNat, invalidate]);

  useFrame((_, delta) => {
    const nu = performance.now();
    const t = reduced ? OVERSTROMING_EIND : (nu - t0.current) / 1000;
    // "No standing water": the water inside drains completely instead of staying ~10 cm deep.
    // The drain itself only starts once the rain has stopped (see the timeline), so no time gate here.
    const wegDoel = droog ? 1 : 0;
    weg.current = afvoerStap(weg.current, wegDoel, delta, reduced);
    const T = overstromingTijdlijn(t, weg.current);
    const open = huis.open.current;

    // Too slow (under ~30 fps for a while, not counting the first second while things load):
    // half the rain, simpler water, fewer pixels. Once, so it never flips back and forth.
    const mt = meting.current;
    if (mt.vorige) mt.ms += (Math.min(nu - mt.vorige, 100) - mt.ms) * 0.05;
    mt.vorige = nu;
    if (!mt.terug && t > 1.5 && mt.ms > 33) {
      mt.terug = true;
      regen.geo.setDrawRange(0, Math.floor(regen.aantal / 2) * 6);
      vloed.buiten.uniforms.uLaag.value = 1;
      vloed.binnen.uniforms.uLaag.value = 1;
      setDpr(0.75);
    }

    // Lights: found again now and then (the hemisphere light is recreated when the interior loads).
    if (frame.current++ % 30 === 0) {
      const gevonden: Light[] = [];
      scene.traverse((o) => {
        const li = o as Light;
        if (li.isLight) {
          if (li.userData.stormI === undefined) li.userData.stormI = li.intensity;
          gevonden.push(li);
        }
      });
      lampen.current = gevonden;
    }
    const flits = reduced ? 0 : T.flits;
    for (const li of lampen.current) li.intensity = li.userData.stormI * (1 - T.donker * 0.3 + flits * 1.4);
    doek?.style.setProperty("--storm", T.donker.toFixed(3));
    doek?.style.setProperty("--flits", flits.toFixed(3));

    const ru = regen.mat.uniforms;
    ru.uTijd.value = t;
    ru.uDicht.value = reduced ? 0 : T.regen;
    ru.uMasker.value = open > 0.3 ? 1 : 0;
    ru.uPeil.value = T.buitenHoogte;
    if (regenRef.current) regenRef.current.visible = ru.uDicht.value > 0.01;

    for (const m of [vloed.buiten, vloed.binnen]) {
      m.uniforms.uTijd.value = t;
      m.uniforms.uRegen.value = reduced ? 0 : T.regen;
    }
    const bu = vloed.buiten.uniforms, bi = vloed.binnen.uniforms;
    bu.uPeil.value = T.buitenPeil; bu.uMax.value = T.buitenMax; bu.uNat.value = T.nat; bu.uReik.value = T.buitenReik; bu.uDroog.value = T.buitenDroog;
    bi.uPeil.value = T.binnenPeil; bi.uMax.value = T.binnenMax; bi.uWeg.value = weg.current;
    if (put) {
      // The water stands T.buitenHoogte above the ground: its edge at the pit moves out by that much
      // on the near sides, along the view (35°, 45°), so it lines up with the pit's rim on screen.
      // Cut off right above the rim, it looked like a slab hanging over the cellar.
      const h = T.buitenHoogte, rechts = huis.hoek.zij === "rechts", voor = huis.hoek.kant === "voor";
      bu.uPut.value.set(put.x0 - (rechts ? 0 : h), put.z0 - (voor ? 0 : h), put.x1 + (rechts ? h : 0), put.z1 + (voor ? h : 0));
    }
    if (buitenRef.current) buitenRef.current.position.y = T.buitenHoogte;
    if (auto && huidRef.current && autoRef.current) {
      // Water stands at the car once the front has passed it and the level covers its spot on
      // the drive (the shader's relief there is about -0.09); then up to the surface, in metres.
      const daar = Math.min(1, Math.max(0, (T.buitenPeil + 0.09) / 0.12)) * Math.min(1, Math.max(0, (T.buitenReik - 0.36) / 0.12));
      const h = Math.max(0.001, T.buitenHoogte * daar);
      huidRef.current.scale.y = h;
      huidRef.current.visible = daar > 0.01;
      // The body above the water: it hides the water behind and under it.
      autoRef.current.scale.y = Math.max(0.001, AUTO.gordel - h);
      autoRef.current.position.y = h;
    }
    const binnenZicht = huis.act === verd && open > 0.5;
    const binnenHoogte = T.binnenHoogte * diep;
    bi.uDiepte.value = kelder ? binnenHoogte : 0;
    bi.uY.value = huis.yf + binnenHoogte;
    if (val && valRef.current) {
      // It pours while the level rises, and stops before the water drains.
      const sterk = Math.min(1, Math.max(0, (t - OVERSTROMING_OPEN - 0.1) / 0.6)) * (1 - Math.min(1, Math.max(0, (t - 8.5) / 1.2)));
      const onder = huis.yf + binnenHoogte;
      valRef.current.visible = binnenZicht && sterk > 0.01 && val.top > onder + 0.05;
      valRef.current.scale.y = Math.max(0.01, val.top - onder);
      valRef.current.position.y = (val.top + onder) / 2;
      val.mat.uniforms.uTijd.value = t;
      val.mat.uniforms.uSterk.value = sterk;
    }
    if (binnenRef.current) {
      binnenRef.current.position.y = huis.yf + binnenHoogte;
      binnenRef.current.visible = binnenZicht;
    }
    const im = puinRef.current;
    if (im) {
      im.visible = binnenZicht && T.binnenWater > 0.03;
      if (im.visible) {
        // Afloat while the water stands, then down on the floor (just above the silt film).
        const drijft = binnenHoogte > 0.04;
        const y = huis.yf + Math.max(binnenHoogte + 0.004, 0.016);
        const verder = Math.min(Math.max(t - OVERSTROMING_OPEN - 0.5, 0), 6) / 6;
        puin.stuks.forEach((s, i) => {
          const x = Math.min(Math.max(s.x + s.dir.x * s.drift * verder, 0.15), w - 0.15);
          const z = Math.min(Math.max(s.z + s.dir.y * s.drift * verder, 0.15), l - 0.15);
          // Only where the water stands: not in the rooms that stayed dry.
          const daar = natKamers.some((k) => x >= k.x && x <= k.x + k.w && z >= k.z && z <= k.z + k.l);
          dummy.position.set(x, y, z);
          dummy.rotation.set(0, s.rot + (drijft ? Math.sin(t * 0.8 + s.fase) * 0.3 : 0), 0);
          dummy.scale.set(daar ? s.sx : 0.0001, 1, daar ? s.sz : 0.0001);
          dummy.updateMatrix();
          im.setMatrixAt(i, dummy.matrix);
        });
        im.instanceMatrix.needsUpdate = true;
      }
    }
    for (const m of murenRef.current) {
      if (!m) continue;
      m.visible = murenNat && binnenZicht && T.muurNat > 0.02;
      const mu = (m.material as ShaderMaterial).uniforms;
      mu.uHoog.value = T.muurNat * diep;
      mu.uWater.value = T.binnenWater * diep;
    }

    // Shadows only while the house moves (opening); otherwise the last shadow map stands. When
    // it comes to rest, one more update: without it the shadow of the storeys that were just
    // lifted away stayed on the ground, a big dark band over the neighbour.
    const beweegt = open > 0.001 && open < 0.999;
    gl.shadowMap.autoUpdate = false;
    if (beweegt || beweegt !== schaduw.current.beweegt || schaduw.current.stil < 3) gl.shadowMap.needsUpdate = true;
    schaduw.current.stil = beweegt ? 0 : schaduw.current.stil + 1;
    schaduw.current.beweegt = beweegt;

    if ((!reduced && t < OVERSTROMING_EIND) || weg.current !== wegDoel) invalidate();
  });

  return (
    <>
      {/* Above the street's foreground plate (renderOrder 8, no depth test), or it paints over the rain. */}
      <mesh ref={regenRef} geometry={regen.geo} material={regen.mat} frustumCulled={false} renderOrder={10} />
      {/* Below that plate: the car on the drive, the hedge and the lamp post stand in the water, not under it. */}
      {auto && (
        <>
          {/* The car's body and cabin above the water, depth only: the water skin never shows through them. */}
          <mesh ref={autoRef} geometry={autoGeo.romp} material={occluder} renderOrder={6}
            position={[(auto.x0 + auto.x1) / 2, 0, (auto.z0 + auto.z1) / 2]} />
          <mesh material={occluder} renderOrder={6}
            position={[(auto.x0 + auto.x1) / 2, (AUTO.gordel + AUTO.dak) / 2, auto.z1 - (AUTO.cabine[0] + AUTO.cabine[1]) / 2]}>
            <boxGeometry args={[AUTO.B - 0.3, AUTO.dak - AUTO.gordel, AUTO.cabine[1] - AUTO.cabine[0]]} />
          </mesh>
          {/* The water round its foot, drawn over the picture (after the front plate): the wheels and sills go under. */}
          <mesh ref={huidRef} geometry={autoGeo.huid} material={vloed.huid} renderOrder={9} visible={false}
            position={[(auto.x0 + auto.x1) / 2, 0, (auto.z0 + auto.z1) / 2]} />
        </>
      )}
      <mesh ref={buitenRef} rotation={[-Math.PI / 2, 0, 0]} material={vloed.buiten} renderOrder={7}
        position={[vlak.cx, 0, vlak.cz]}>
        <planeGeometry args={[vlak.bx, vlak.bz]} />
      </mesh>
      {val && (
        <mesh ref={valRef} material={val.mat} renderOrder={4} visible={false} position={[val.x, 0, 0.07]} scale={[val.b, 1, 1]}>
          <planeGeometry args={[1, 1]} />
        </mesh>
      )}
      <mesh ref={binnenRef} rotation={[-Math.PI / 2, 0, 0]} material={vloed.binnen} renderOrder={3}
        position={[w / 2, huis.yf, l / 2]} visible={false}>
        <planeGeometry args={[w, l]} />
      </mesh>
      <instancedMesh ref={puinRef} args={[puin.geo, puin.mat, PUIN]} frustumCulled={false} visible={false} renderOrder={4} />
      {muren.map((m, i) => (
        <group key={m.key} position={[m.x, huis.yf, m.z]} rotation={[0, m.rot, 0]}>
          <mesh ref={(el) => { if (el) murenRef.current[i] = el; }} position={[0, muurH / 2, 0.003]} material={m.mat} renderOrder={2} visible={false}>
            <planeGeometry args={[m.L - 0.02, muurH]} />
          </mesh>
        </group>
      ))}
    </>
  );
}
