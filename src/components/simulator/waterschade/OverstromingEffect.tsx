import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferAttribute, BufferGeometry, DoubleSide, type Light, type Mesh, ShaderMaterial, Vector2, Vector4 } from "three";
import { useHuis } from "@/huis3d/3d/IsoHouse3D";
import { budget3D } from "@/huis3d/3d/bestanden";
import { FH } from "@/huis3d/maten";
import { overstromingTijdlijn } from "./plaatsing";
import { REGEN_FRAG, REGEN_VERT, VLOED_FRAG, WERELD_VERT } from "./shaders";

/*
  "Overstroming": a storm, then the water comes.

  It starts with the house closed: the picture goes dark, it pours, lightning flashes over
  the whole picture (the street too, through CSS variables on .ds-canvas, because the street
  is a flat image the 3D lights cannot reach). Muddy water rolls in from the street, rises
  and foams against the facade. The page opens the house after OVERSTROMING_OPEN seconds;
  then the water comes in at the front door and rises over the ground floor, between the
  furniture. The rain eases off at the end; the water stays.

  Rain is one quad per streak in a single geometry, moved entirely in the vertex shader. The water is
  two flat planes with one shader: outside around the house, inside over the storey.
*/

interface Props {
  reduced: boolean;
}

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

  /* ── rain ── */
  const aantal = budget3D() === "meteen" ? 2000 : 700;
  const regen = useMemo(() => {
    // All streaks in one plain geometry: four corners per streak, each corner carrying the
    // streak's seed. 2.000 quads in one draw call.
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
    return { geo, mat };
  }, [aantal, w, l, lagen]);
  useEffect(() => () => { regen.geo.dispose(); regen.mat.dispose(); }, [regen]);

  /* ── water: outside around the house, inside over the ground floor ── */
  const vloed = useMemo(() => {
    const maak = (binnen: boolean) => new ShaderMaterial({
      vertexShader: WERELD_VERT, fragmentShader: VLOED_FRAG, transparent: true, depthWrite: false,
      uniforms: {
        uTijd: { value: 0 }, uReik: { value: 0 }, uZicht: { value: 1 }, uBinnen: { value: binnen ? 1 : 0 }, uRegen: { value: 0 },
        // Outside stops at the outer face of the walls; inside fills up to it.
        uHuis: { value: binnen ? new Vector4(0, 0, w, l) : new Vector4(-0.26, -0.26, w + 0.26, l + 0.26) },
        uDeur: { value: deur },
      },
    });
    return { buiten: maak(false), binnen: maak(true) };
  }, [w, l, deur]);
  useEffect(() => () => { vloed.buiten.dispose(); vloed.binnen.dispose(); }, [vloed]);

  const buitenRef = useRef<Mesh>(null);
  const binnenRef = useRef<Mesh>(null);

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
    Performance. The house normally draws on demand; the storm makes it draw every frame for
    ~18 s, with a full-screen water shader on top. So while it runs: at most 1 device
    pixel per CSS pixel (a retina screen would draw four times the pixels), and the shadow map
    is only redrawn while the house is opening (the sun and the walls stand still otherwise).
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

  useFrame(() => {
    const t = reduced ? 20 : (performance.now() - t0.current) / 1000;
    const T = overstromingTijdlijn(t);
    const open = huis.open.current;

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
    for (const li of lampen.current) li.intensity = li.userData.stormI * (1 - T.donker * 0.5 + flits * 1.6);
    doek?.style.setProperty("--storm", (T.donker).toFixed(3));
    doek?.style.setProperty("--flits", flits.toFixed(3));

    const ru = regen.mat.uniforms;
    ru.uTijd.value = t;
    ru.uDicht.value = reduced ? 0 : T.regen;
    ru.uMasker.value = open > 0.3 ? 1 : 0;
    ru.uPeil.value = T.buitenPeil;

    for (const m of [vloed.buiten, vloed.binnen]) {
      m.uniforms.uTijd.value = t;
      m.uniforms.uRegen.value = reduced ? 0 : T.regen;
    }
    vloed.buiten.uniforms.uReik.value = T.buitenReik;
    vloed.binnen.uniforms.uReik.value = T.binnenReik;
    if (buitenRef.current) buitenRef.current.position.y = T.buitenPeil;
    if (binnenRef.current) {
      binnenRef.current.position.y = huis.yf + T.binnenPeil;
      binnenRef.current.visible = huis.act === 0 && open > 0.5;
    }

    // Shadows only while the house moves (opening); otherwise the last shadow map stands.
    const beweegt = open > 0.02 && open < 0.98;
    gl.shadowMap.autoUpdate = beweegt;
    if (beweegt) gl.shadowMap.needsUpdate = true;

    if (!reduced && t < 18) invalidate();
  });

  const rand = 9;
  return (
    <>
      {/* Above the street's foreground plate (renderOrder 8, no depth test), or it paints over the rain. */}
      <mesh geometry={regen.geo} material={regen.mat} frustumCulled={false} renderOrder={10} />
      <mesh ref={buitenRef} rotation={[-Math.PI / 2, 0, 0]} material={vloed.buiten} renderOrder={9}
        position={[w / 2, 0, l / 2 + 1]}>
        <planeGeometry args={[w + rand * 2, l + rand * 2 + 2]} />
      </mesh>
      <mesh ref={binnenRef} rotation={[-Math.PI / 2, 0, 0]} material={vloed.binnen} renderOrder={3}
        position={[w / 2, huis.yf, l / 2]} visible={false}>
        <planeGeometry args={[w, l]} />
      </mesh>
    </>
  );
}
