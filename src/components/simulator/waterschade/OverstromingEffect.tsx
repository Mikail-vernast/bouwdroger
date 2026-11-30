import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, DoubleSide, type Light, type Mesh, ShaderMaterial, Vector2, Vector4 } from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { muurVan } from "@/huis3d/3d/interieur/plaatsing";
import { vrijeGevels, type Wand } from "@/huis3d/woning";
import { FH } from "@/huis3d/maten";
import { OVERSTROMING_EIND, overstromingTijdlijn } from "./plaatsing";
import { MUUR_NAT_FRAG, REGEN_FRAG, REGEN_VERT, VLAK_VERT, VLOED_FRAG, WERELD_VERT } from "./shaders";

/*
  "Overstroming": a storm, the water comes, the water goes.

  It starts with the house closed: the picture dims, it pours, lightning flashes over the
  whole picture (the street too, through CSS variables on .ds-canvas, because the street is a
  flat image the 3D lights cannot reach). The ground turns wet, then muddy water rolls in over the
  street towards the house and rises against the facade. The page opens the house after
  OVERSTROMING_OPEN seconds; the water comes in at the front door and rises over the ground
  floor. Then the rain stops, the sky clears and the water drains away, the dips last. What
  stays: wet floors, a muddy edge where the water stood and a tide line on the walls.

  Rain is one quad per streak in a single geometry, moved entirely in the vertex shader. The
  water is two flat planes with one shader (outside around the house, inside over the storey);
  the wet walls are one plane per room wall. Nothing is downloaded: it all comes from code.
*/

interface Props {
  reduced: boolean;
}

const WANDEN: Wand[] = ["achter", "voor", "links", "rechts"];
const MUUR_H = 0.8;

export default function OverstromingEffect({ reduced }: Props) {
  const huis = useHuis();
  const { invalidate, scene, gl } = useThree();
  const setDpr = useThree((st) => st.setDpr);
  const dpr = useThree((st) => st.viewport.dpr);
  const { w, l, lagen } = huis;

  /** The front door on the ground floor (where the water comes in), else the middle of the front. */
  const deur = useMemo(() => {
    const o = huis.openingen.find((x) => x.soort === "voordeur" && x.verdieping === 0);
    if (!o) return new Vector2(w / 2, l);
    const m = (o.van + o.tot) / 2;
    return o.as === "x" ? new Vector2(m, o.vast) : new Vector2(o.vast, m);
  }, [huis.openingen, w, l]);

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
  const regen = useMemo(() => {
    const aantal = start.aantal;
    // All streaks in one plain geometry: four corners per streak, each corner carrying the
    // streak's seed. One draw call.
    const pos = new Float32Array(aantal * 12), uv = new Float32Array(aantal * 8), zaad = new Float32Array(aantal * 16);
    const idx = new Uint32Array(aantal * 6);
    const rand = 7;
    const hoek = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
    for (let i = 0; i < aantal; i++) {
      const z = [-rand + Math.random() * (w + rand * 2), -rand + Math.random() * (l + rand * 2 + 3), Math.random(), 0.8 + Math.random() * 0.4];
      for (let c = 0; c < 4; c++) {
        const v = i * 4 + c;
        pos.set([hoek[c][0], hoek[c][1], 0], v * 3);
        uv.set([hoek[c][0] + 0.5, hoek[c][1] + 0.5], v * 2);
        zaad.set(z, v * 4);
      }
      idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    geo.setAttribute("uv", new BufferAttribute(uv, 2));
    geo.setAttribute("aZaad", new BufferAttribute(zaad, 4));
    geo.setIndex(new BufferAttribute(idx, 1));
    const mat = new ShaderMaterial({
      // DoubleSide: the quad is stretched along the fall, which points down, so it is mirrored
      // and shows its back. Front-side only, every streak was culled.
      vertexShader: REGEN_VERT, fragmentShader: REGEN_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
      uniforms: {
        uTijd: { value: 0 }, uHoog: { value: lagen * FH + 5 }, uDicht: { value: 0 }, uMasker: { value: 0 }, uPeil: { value: 0 }, uBreed: { value: 0.0035 },
        uHuis: { value: new Vector4(-0.3, -0.3, w + 0.3, l + 0.3) }, uWind: { value: new Vector2(0.6, 0.35) }, uZicht: { value: 1 },
      },
    });
    return { geo, mat, aantal };
  }, [start, w, l, lagen]);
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
        uBinnen: { value: binnen ? 1 : 0 }, uRegen: { value: 0 }, uLaag: { value: start.laag ? 1 : 0 }, uReik: { value: 0 },
        // Outside stops at the outer face of the walls; inside fills up to it.
        uHuis: { value: binnen ? new Vector4(0, 0, w, l) : new Vector4(-0.26, -0.26, w + 0.26, l + 0.26) },
        uRond: { value: vlak.rond }, uStraat: { value: vlak.straat }, uTuin: { value: vlak.tuin }, uLoop: { value: vlak.loop },
        uDeur: { value: deur },
      },
    });
    return { buiten: maak(false), binnen: maak(true) };
  }, [w, l, deur, start, vlak]);
  useEffect(() => () => { vloed.buiten.dispose(); vloed.binnen.dispose(); }, [vloed]);

  /* ── the walls of the ground floor, soaked up to where the water stood ── */
  const muren = useMemo(() => {
    const mat = new ShaderMaterial({
      vertexShader: VLAK_VERT, fragmentShader: MUUR_NAT_FRAG, transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      uniforms: { uHoog: { value: 0 }, uZicht: { value: 1 }, uMaat: { value: new Vector2(1, MUUR_H) }, uGat: { value: new Vector4(-1, -1, -1, -1) } },
    });
    const deuren = huis.openingen.filter((o) => o.verdieping === 0);
    const lijst = huis.kamers.filter((k) => k.verdieping === 0).flatMap((k) =>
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
        m2.uniforms.uMaat.value = new Vector2(m.L, MUUR_H);
        m2.uniforms.uGat.value = gat;
        const [x, z] = m.p(m.L / 2, m.n0);
        return { key: `${k.id}-${wand}`, x, z, rot: m.rot, L: m.L, mat: m2 };
      }),
    );
    mat.dispose();
    return lijst;
  }, [huis.kamers, huis.openingen, w, l]);
  useEffect(() => () => muren.forEach((m) => m.mat.dispose()), [muren]);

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

  useFrame(() => {
    const nu = performance.now();
    const t = reduced ? OVERSTROMING_EIND : (nu - t0.current) / 1000;
    const T = overstromingTijdlijn(t);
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
    bu.uPeil.value = T.buitenPeil; bu.uMax.value = T.buitenMax; bu.uNat.value = T.nat; bu.uReik.value = T.buitenReik;
    bi.uPeil.value = T.binnenPeil; bi.uMax.value = T.binnenMax;
    if (buitenRef.current) buitenRef.current.position.y = T.buitenHoogte;
    const binnenZicht = huis.act === 0 && open > 0.5;
    if (binnenRef.current) {
      binnenRef.current.position.y = huis.yf + T.binnenHoogte;
      binnenRef.current.visible = binnenZicht;
    }
    for (const m of murenRef.current) {
      if (!m) continue;
      m.visible = binnenZicht && T.muurNat > 0.02;
      (m.material as ShaderMaterial).uniforms.uHoog.value = T.muurNat;
    }

    // Shadows only while the house moves (opening); otherwise the last shadow map stands. When
    // it comes to rest, one more update: without it the shadow of the storeys that were just
    // lifted away stayed on the ground, a big dark band over the neighbour.
    const beweegt = open > 0.001 && open < 0.999;
    gl.shadowMap.autoUpdate = false;
    if (beweegt || beweegt !== schaduw.current.beweegt || schaduw.current.stil < 3) gl.shadowMap.needsUpdate = true;
    schaduw.current.stil = beweegt ? 0 : schaduw.current.stil + 1;
    schaduw.current.beweegt = beweegt;

    if (!reduced && t < OVERSTROMING_EIND) invalidate();
  });

  return (
    <>
      {/* Above the street's foreground plate (renderOrder 8, no depth test), or it paints over the rain. */}
      <mesh ref={regenRef} geometry={regen.geo} material={regen.mat} frustumCulled={false} renderOrder={10} />
      <mesh ref={buitenRef} rotation={[-Math.PI / 2, 0, 0]} material={vloed.buiten} renderOrder={9}
        position={[vlak.cx, 0, vlak.cz]}>
        <planeGeometry args={[vlak.bx, vlak.bz]} />
      </mesh>
      <mesh ref={binnenRef} rotation={[-Math.PI / 2, 0, 0]} material={vloed.binnen} renderOrder={3}
        position={[w / 2, huis.yf, l / 2]} visible={false}>
        <planeGeometry args={[w, l]} />
      </mesh>
      {muren.map((m, i) => (
        <group key={m.key} position={[m.x, huis.yf, m.z]} rotation={[0, m.rot, 0]}>
          <mesh ref={(el) => { if (el) murenRef.current[i] = el; }} position={[0, MUUR_H / 2, 0.003]} material={m.mat} renderOrder={2} visible={false}>
            <planeGeometry args={[m.L - 0.02, MUUR_H]} />
          </mesh>
        </group>
      ))}
    </>
  );
}
