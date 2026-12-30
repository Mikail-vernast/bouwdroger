import { budget3D } from "@/huis3d/3d/bestanden";

/** Welke straat dit toestel krijgt: de volle, de lichte of geen (zie StraatLaag.tsx). */
export type Gewicht = "vol" | "licht";

export function welkeStraat(): Gewicht | null {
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
