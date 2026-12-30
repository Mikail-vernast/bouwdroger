import { DROGERS } from "@/data/tarieflijst";
import { useToonBedrag } from "@/i18n/useTaal";

/** Dagprijs bij de kortste huurperiode, met dezelfde btw-keuze als in de catalogus. */
export function useDagprijsBouwdroger(): string {
  const toon = useToonBedrag();
  const dag = toon(Math.min(...DROGERS.map((d) => d.perDay)));
  return `${dag.tekst} ${dag.label}`;
}
