import { useReducedMotion } from "@/huis3d/useReducedMotion";
import type { Keuze } from "@/components/simulator/WaterschadeAanvraag.copy";
import type { Dak } from "@/huis3d/woning";
import BluswaterEffect from "./BluswaterEffect";
import DakEffect from "./DakEffect";
import LekEffect from "./LekEffect";
import OverstromingEffect from "./OverstromingEffect";

/*
  The animation for the cause the visitor picked, drawn inside the 3D house (as a child of
  IsoHouse3D, so it gets the house through useHuis). Loaded lazily from the page: it pulls in
  three.js, which belongs in the 3D chunk, not in the page.

  Done: "lek", "overstroming", "bluswater" and "dak".
*/

export interface OorzaakEffectProps {
  oorzaak: Keuze["oorzaak"] | null;
  /** The leak or the cause is repaired: the effect shows the defect put right (lek, dak). */
  hersteld: boolean;
  /**
   * The visitor answered "no water standing any more": once the animation's water has come, the
   * standing water is taken away (puddles, the flood inside), the damage it did stays.
   */
  droog: boolean;
  /** The roof of the house: "dak" breaks it open. */
  dak: Dak;
}

export default function OorzaakEffect({ oorzaak, hersteld, droog, dak }: OorzaakEffectProps) {
  const reduced = useReducedMotion();
  if (oorzaak === "lek") return <LekEffect hersteld={hersteld} droog={droog} reduced={reduced} />;
  if (oorzaak === "overstroming") return <OverstromingEffect droog={droog} reduced={reduced} />;
  if (oorzaak === "bluswater") return <BluswaterEffect droog={droog} reduced={reduced} />;
  if (oorzaak === "dak") return <DakEffect reduced={reduced} dak={dak} droog={droog} hersteld={hersteld} />;
  return null;
}
