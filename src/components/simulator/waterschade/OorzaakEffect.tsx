import { useReducedMotion } from "@/huis3d/useReducedMotion";
import type { Keuze } from "@/components/simulator/WaterschadeAanvraag.copy";
import LekEffect from "./LekEffect";

/*
  The animation for the cause the visitor picked, drawn inside the 3D house (as a child of
  IsoHouse3D, so it gets the house through useHuis). Loaded lazily from the page: it pulls in
  three.js, which belongs in the 3D chunk, not in the page.

  One cause so far: "lek". Overstroming, dak and bluswater follow and reuse ./shaders.
*/

export interface OorzaakEffectProps {
  oorzaak: Keuze["oorzaak"] | null;
  hersteld: boolean;
}

export default function OorzaakEffect({ oorzaak, hersteld }: OorzaakEffectProps) {
  const reduced = useReducedMotion();
  if (oorzaak === "lek") return <LekEffect hersteld={hersteld} reduced={reduced} />;
  return null;
}
