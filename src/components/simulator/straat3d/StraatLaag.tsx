import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { budget3D } from "@/huis3d/3d/bestanden";
import type { DeviceKey } from "@/data/verhuur";
import type { StraatStand } from "./straatKeuze";

/*
  Legt de 3D-straat over het bestaande huis, en haalt ze weer weg.

  Het huis eronder blijft gemount en blijft het vangnet: het staat er tot de straat geladen is,
  en het blijft staan als er geen WebGL is, het laden mislukt of three.js een fout gooit.
  Alleen op een groot scherm met een vlotte lijn: het model is een zware download en gebruikt
  veel videogeheugen, te veel voor een gsm.
*/
const StraatScene = lazy(() => import("./StraatScene"));

class Vangnet extends Component<{ onFout: () => void; children: ReactNode }, { fout: boolean }> {
  state = { fout: false };
  static getDerivedStateFromError() {
    return { fout: true };
  }
  componentDidCatch(err: unknown) {
    console.warn("[droogsimulator] 3D-straat uitgeschakeld:", err);
    this.props.onFout();
  }
  render() {
    return this.state.fout ? null : this.props.children;
  }
}

function magStraat(): boolean {
  if (new URLSearchParams(window.location.search).get("weergave") === "svg") return false;
  if (!window.matchMedia("(min-width: 900px)").matches || budget3D() !== "meteen") return false;
  const geheugen = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (geheugen !== undefined && geheugen < 4) return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    const kan = !!gl && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return kan;
  } catch {
    return false;
  }
}

interface Props {
  /** null = niet tonen. */
  stand: StraatStand | null;
  toestellen?: DeviceKey[];
  /** Meldt of de straat het beeld vult, bv. om een knop alleen dan te tonen. */
  onZichtbaar?: (zichtbaar: boolean) => void;
}

export default function StraatLaag({ stand, toestellen, onZichtbaar }: Props) {
  // De laatste echte stand: tijdens het wegvloeien blijft de camera staan.
  const [laatste, setLaatste] = useState<StraatStand | null>(null);
  const [klaar, setKlaar] = useState(false);
  const [fout, setFout] = useState(false);
  useEffect(() => {
    if (stand && (laatste || magStraat())) setLaatste(stand);
  }, [stand, laatste]);

  const zichtbaar = !!stand && !!laatste && klaar && !fout;
  useEffect(() => onZichtbaar?.(zichtbaar), [zichtbaar, onZichtbaar]);

  if (!laatste || fout) return null;
  return (
    <div className="ds-straat3d" data-aan={zichtbaar ? "" : undefined} aria-hidden={!zichtbaar}>
      <Vangnet onFout={() => setFout(true)}>
        <Suspense fallback={null}>
          <StraatScene stand={laatste} toestellen={toestellen} pauze={klaar && !stand} onKlaar={() => setKlaar(true)} onFout={() => setFout(true)} />
        </Suspense>
      </Vangnet>
    </div>
  );
}
