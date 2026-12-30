import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { DeviceKey } from "@/data/verhuur";
import { laadStraat, zetToon } from "./straat.js";
import type { StraatStand } from "./straatKeuze";


interface Straat {
  naar(stand: StraatStand, opties?: { duur?: number }): void;
  update(delta: number): void;
  draai(dx: number, dy: number): void;
  leven(aan: boolean): void;
  toestellen(lijst: DeviceKey[], aan?: boolean): Promise<void>;
  opruimen(): Promise<void>;
}

interface Props {
  /** Verander deze waarde bij een volgende stap: de camera vliegt erheen. */
  stand: StraatStand;
  /** Map met straat.glb, sky.jpg en env.jpg, onder public/. */
  basis?: string;
  /** De lichte straat (straat-licht.glb): kleinere texturen en minder punten, voor gsm en tragere lijnen. */
  licht?: boolean;
  /** Toestellen op de vrije plekken van het gelijkvloers (hoogstens acht). */
  toestellen?: DeviceKey[];
  /** Niet tekenen zolang een ander beeld eroverheen ligt. */
  pauze?: boolean;
  onKlaar?: () => void;
  onFout?: (fout: unknown) => void;
  className?: string;
}

const GEEN: DeviceKey[] = [];

/** Vult zijn ouder. Laad dit component lazy: three.js en het model horen niet in de eerste bundel. */
export default function StraatScene({ stand, basis = "/simulator/straat-3d/", licht = false, toestellen = GEEN, pauze = false, onKlaar, onFout, className }: Props) {
  const vak = useRef<HTMLDivElement>(null);
  const straat = useRef<Straat | null>(null);
  const doel = useRef(stand);
  const lijst = useRef(toestellen);
  const stil = useRef(pauze);
  const terug = useRef({ onKlaar, onFout });

  useEffect(() => {
    terug.current = { onKlaar, onFout };
  });

  useEffect(() => {
    doel.current = stand;
    straat.current?.naar(stand);
  }, [stand]);

  // De inhoud telt, niet de identiteit: de pagina maakt elke render een nieuwe lijst.
  const sleutel = toestellen.join();
  useEffect(() => {
    lijst.current = sleutel ? (sleutel.split(",") as DeviceKey[]) : GEEN;
    straat.current?.toestellen(lijst.current).catch((e: unknown) => console.warn("[droogsimulator] toestellen in de straat:", e));
  }, [sleutel]);

  useEffect(() => {
    stil.current = pauze;
  }, [pauze]);

  useEffect(() => {
    const el = vak.current;
    if (!el) return;
    let weg = false;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Licht: geen antialias en hoogstens 1,5 keer de pixels, anders loopt een gsm warm en traag.
    const renderer = new THREE.WebGLRenderer({ antialias: !licht, powerPreference: licht ? "default" : "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, licht ? 1.5 : 2));
    zetToon(renderer);
    const c = renderer.domElement;
    c.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab";
    el.appendChild(c);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xe4e9ee, 90, 420);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.2, 500);
    const maat = () => {
      const { clientWidth: b, clientHeight: h } = el;
      if (!b || !h) return;
      renderer.setSize(b, h, false);
      camera.aspect = b / h;
    };
    maat();
    const kijker = new ResizeObserver(maat);
    kijker.observe(el);

    // Eerst de hele straat, dan pas vliegt de camera naar het huis: na de woningvraag staat de pagina al
    // op "huis" tegen dat het model binnen is, en dan zou niemand de straat zien.
    const begin: StraatStand = doel.current === "huis" && !rustig ? "straat" : doel.current;
    let vlieg = 0;
    // Verlaat de bezoeker de straat vóór ze binnen is, dan stopt de download.
    const stop = new AbortController();
    // iOS en Android nemen een WebGL-context soms af (app wisselen, geheugendruk): dan weg met de
    // straat, zodat het huis eronder weer zichtbaar is, in plaats van een zwart vlak.
    const kwijt = (e: Event) => { e.preventDefault(); terug.current.onFout?.(new Error("WebGL-context verloren")); };
    c.addEventListener("webglcontextlost", kwijt);
    laadStraat({ renderer, scene, camera, basis, bestand: licht ? "straat-licht.glb" : "straat.glb", begin, gz: true, signal: stop.signal })
      .then((s: Straat) => {
        if (weg) { void s.opruimen(); return; }
        straat.current = s;
        if (rustig) s.leven(false);
        if (begin === doel.current) s.naar(doel.current, { duur: 0 });
        else vlieg = window.setTimeout(() => s.naar(doel.current), 1400);
        if (lijst.current.length) s.toestellen(lijst.current).catch(() => {});
        const klok = new THREE.Clock();
        renderer.setAnimationLoop(() => {
          const dt = Math.min(0.05, klok.getDelta());
          if (stil.current) return;
          s.update(dt);
          renderer.render(scene, camera);
        });
        terug.current.onKlaar?.();
      })
      .catch((fout: unknown) => { if (!weg && !stop.signal.aborted) terug.current.onFout?.(fout); });

    let vorige: PointerEvent | null = null;
    const neer = (e: PointerEvent) => { vorige = e; c.setPointerCapture(e.pointerId); };
    const sleep = (e: PointerEvent) => {
      if (!vorige) return;
      straat.current?.draai(-(e.clientX - vorige.clientX) * 0.004, -(e.clientY - vorige.clientY) * 0.003);
      vorige = e;
    };
    const op = () => { vorige = null; };
    c.addEventListener("pointerdown", neer);
    c.addEventListener("pointermove", sleep);
    c.addEventListener("pointerup", op);
    c.addEventListener("pointercancel", op);

    return () => {
      weg = true;
      stop.abort();
      window.clearTimeout(vlieg);
      c.removeEventListener("webglcontextlost", kwijt);
      void straat.current?.opruimen();
      straat.current = null;
      kijker.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.isMesh) return;
        m.geometry.dispose();
        for (const x of Array.isArray(m.material) ? m.material : [m.material]) {
          for (const v of Object.values(x)) if (v instanceof THREE.Texture) v.dispose();
          x.dispose();
        }
      });
      // Zonder dit blijft de context leven tot de browser er zelf een afsluit (hoogstens ~16).
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss();
      renderer.dispose();
      c.remove();
    };
  }, [basis, licht]);

  return <div ref={vak} className={className} style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }} aria-label="3D-beeld van de straat en de woning" role="img" />;
}
