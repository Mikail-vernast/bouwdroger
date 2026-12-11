import { useMemo } from "react";
import { useReducedMotion } from "@/huis3d/useReducedMotion";
import type { Keuze } from "@/components/simulator/WaterschadeAanvraag.copy";
import type { Dak } from "@/huis3d/woning";
import BluswaterEffect from "./BluswaterEffect";
import DakEffect from "./DakEffect";
import LekEffect from "./LekEffect";
import OverstromingEffect from "./OverstromingEffect";
import NatSchade from "./NatSchade";
import type { BrandVast, Maat } from "./plaatsing";
import type { Droogplan } from "./droogplan";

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
  /** What the visitor says is wet: shown for every cause (NatSchade). */
  nat: Keuze["nat"][];
  /** How much of the storey is wet, and how big the wet rooms are: the effects pick their rooms by it. */
  omvang: Keuze["omvang"] | null;
  grootte: Keuze["grootte"] | null;
  /** The number of wet rooms (1–4, null = the whole storey) and their surface together, in m². */
  kamers: number | null;
  m2: number | null;
  /** Water stands: until the visitor answers "no", the wet floors show water, not just its damage. */
  water: boolean;
  /** The drying film (NatSchade → DroogFilm): 0 = off, else its round. */
  droogfilm?: number;
  /** The visitor already sees mould (NatSchade). */
  schimmel?: boolean;
  /** How long it has been wet (NatSchade: damp higher up the walls). */
  sinds?: Keuze["sinds"] | null;
  onDroogplan?: (telling: Droogplan["telling"] | null) => void;
  /**
   * A converted attic (rooms and walls): a roof leak lifts the whole roof off instead of splitting
   * the house beside the hole, so every room of the attic is in view (Brent 03-12-2026).
   */
  heelOpen?: boolean;
}

export default function OorzaakEffect({ oorzaak, hersteld: hersteldAntwoord, droog: droogAntwoord, dak, nat, omvang, grootte: maat, kamers, m2, water, droogfilm = 0, onDroogplan, schimmel, sinds, heelOpen = false }: OorzaakEffectProps) {
  // While drying, the cause is dealt with first: the leak or the roof is repaired and the
  // cause's own standing water is gone (the water vacuum in DroogFilm takes the rest).
  const hersteld = hersteldAntwoord || droogfilm > 0;
  const droog = droogAntwoord || droogfilm > 0;
  const reduced = useReducedMotion();
  // Where the fire burned: one anchor for the soot and the wet rooms; a new cause starts afresh.
  // eslint-disable-next-line react-hooks/exhaustive-deps -- a fresh anchor per cause, on purpose
  const brandVast = useMemo<BrandVast>(() => ({ current: null }), [oorzaak]);
  // How far the drying is (0..1), written by NatSchade's DroogFilm, read by the cause's own
  // puddle and wet walls: once dry, nothing of them stays (Brent 11-12-2026).
  const droogStand = useMemo(() => ({ current: 0 }), []);
  // Once the visitor has said what is wet, the cause's own stains on the walls follow that answer.
  const muren = nat.length === 0 || nat.includes("muren");
  // A size only counts for some rooms: with the whole storey wet, the cause keeps its own room.
  // With the slider set, the rooms are picked on the m² per room itself, so sliding up really
  // moves the damage into a bigger room instead of waiting for the next size bucket.
  const perKamer = m2 && kamers ? Math.round(m2 / kamers) : null;
  const grootte: Maat | null = omvang && omvang !== "verdieping" ? perKamer ?? maat : null;
  return (
    <>
      {oorzaak === "lek" && <LekEffect droogStand={droogStand} hersteld={hersteld} droog={droog} reduced={reduced} grootte={grootte} overgenomen={!!omvang} />}
      {oorzaak === "overstroming" && <OverstromingEffect droogStand={droogStand} droog={droog} reduced={reduced} muren={muren} omvang={omvang} grootte={grootte} aantal={kamers} />}
      {oorzaak === "bluswater" && <BluswaterEffect droogStand={droogStand} droog={droog} reduced={reduced} grootte={grootte} brandVast={brandVast} />}
      {oorzaak === "dak" && <DakEffect droogStand={droogStand} reduced={reduced} dak={dak} droog={droog} hersteld={hersteld} muren={muren} overgenomen={!!omvang} heelOpen={heelOpen} />}
      <NatSchade key={oorzaak ?? "geen"} oorzaak={oorzaak} nat={nat} omvang={omvang} grootte={grootte} aantal={kamers} m2={m2} water={water} dak={dak} reduced={reduced} droogfilm={droogfilm} onDroogplan={onDroogplan} schimmel={schimmel} sinds={sinds} heelOpen={heelOpen} brandVast={brandVast} droogStand={droogStand} />
    </>
  );
}
