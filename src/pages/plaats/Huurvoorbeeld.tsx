import { Link } from "react-router-dom";
import type { GemeenteRoute } from "@/data/gemeente-slugs";
import { useToonBedrag } from "@/i18n/useTaal";
import { losseLevering, weekprijs } from "@/lib/afhalen";

/** Eén los toestel. De huur en het vervoer volgen de afhaalcheckout. */
export function Huurvoorbeeld({ route }: { route: GemeenteRoute }) {
  const toon = useToonBedrag();
  const huur = weekprijs("ttk170", 7);
  if (huur === null) return null;
  const { transport } = losseLevering(route.land, route.postcode);
  const prijs = toon(huur);
  return (
    <p className="lede">
      Eén losse Boost voor zeven dagen kost <b>{prijs.tekst} {prijs.label}</b> bij{" "}
      <Link to="/afhalen">afhaling in Aartselaar</Link>.{" "}
      {transport === null ? (
        <>Voor levering en ophaling in {route.name} ({route.postcode}) krijgt u een prijs op aanvraag.</>
      ) : (
        <>Met levering en ophaling in {route.name} ({route.postcode}) betaalt u in totaal{" "}
          <b>{toon(huur + transport).tekst} {prijs.label}</b>, zonder extra opties.</>
      )}
    </p>
  );
}
