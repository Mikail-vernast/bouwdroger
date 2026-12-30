import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { budget3D } from "@/huis3d/3d/bestanden";
import type { DeviceKey } from "@/data/verhuur";
import type { StraatStand } from "./straatKeuze";

/*
  Legt de 3D-straat over het bestaande huis, en haalt ze weer weg.

  Het huis eronder blijft gemount en blijft het vangnet: het staat er tot de straat geladen is,
  en het blijft staan als er geen WebGL is, het laden mislukt of three.js een fout gooit.
  Twee gewichten: de volle straat (~15 MB) op een groot scherm met een vlotte lijn en een sterk
  toestel, de lichte (~6 MB, texturen op 512 px, minder punten) op gsm, tablet, een 3G-lijn of
  een zwakker toestel. Spaarstand, 2G of geen WebGL 2: geen straat, het huis eronder blijft.
  Testen kan met ?straat=vol of ?straat=licht in het adres.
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

type Gewicht = "vol" | "licht";

function welkeStraat(): Gewicht | null {
  const vraag = new URLSearchParams(window.location.search);
  if (vraag.get("weergave") === "svg") return null;
  const budget = budget3D();
  if (budget === "geen" || budget === "zuinig") return null;
  let groteTexturen = false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) return null;
    groteTexturen = gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 4096;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    return null;
  }
  const keuze = vraag.get("straat");
  if (keuze === "vol" || keuze === "licht") return keuze;
  const n = navigator as Navigator & { deviceMemory?: number };
  // Een muis en hover: een tablet (Safari meldt geen geheugen) krijgt zo nooit de volle straat.
  const sterk = window.matchMedia("(min-width: 900px) and (pointer: fine) and (hover: hover)").matches && budget === "meteen" && groteTexturen
    && (n.deviceMemory === undefined || n.deviceMemory >= 8) && (n.hardwareConcurrency ?? 8) >= 6;
  return sterk ? "vol" : "licht";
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
  const [gewicht, setGewicht] = useState<Gewicht | null>(null);
  const [klaar, setKlaar] = useState(false);
  const [fout, setFout] = useState(false);
  // Op 3G pas laden na de eerste klik of toets: de foto's van de eerste vraag gaan voor.
  const [mag, setMag] = useState(() => budget3D() !== "later");
  useEffect(() => {
    if (mag) return;
    const ja = () => setMag(true);
    window.addEventListener("pointerdown", ja, { once: true });
    window.addEventListener("keydown", ja, { once: true });
    return () => { window.removeEventListener("pointerdown", ja); window.removeEventListener("keydown", ja); };
  }, [mag]);
  useEffect(() => {
    if (!stand) {
      // Nog niet binnen en niet meer nodig (bv. een appartement gekozen): download stoppen.
      if (laatste && !klaar) setLaatste(null);
      return;
    }
    if (laatste) { setLaatste(stand); return; }
    if (!mag) return;
    const g = welkeStraat();
    if (g) { setGewicht(g); setLaatste(stand); }
  }, [stand, laatste, klaar, mag]);

  const zichtbaar = !!stand && !!laatste && klaar && !fout;
  useEffect(() => onZichtbaar?.(zichtbaar), [zichtbaar, onZichtbaar]);

  if (!laatste || fout) return null;
  return (
    <div className="ds-straat3d" data-aan={zichtbaar ? "" : undefined} aria-hidden={!zichtbaar}>
      <Vangnet onFout={() => setFout(true)}>
        <Suspense fallback={null}>
          <StraatScene stand={laatste} licht={gewicht === "licht"} toestellen={toestellen} pauze={klaar && !stand} onKlaar={() => setKlaar(true)} onFout={() => setFout(true)} />
        </Suspense>
      </Vangnet>
    </div>
  );
}
