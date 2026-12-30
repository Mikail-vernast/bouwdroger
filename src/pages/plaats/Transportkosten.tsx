import { Link } from "react-router-dom";
import { gemeenteNaamIn, type GemeenteRoute } from "@/data/gemeente-slugs";
import { useCopy, useLokaalPad, useTaal, useToonBedrag } from "@/i18n/useTaal";
import { losseLevering } from "@/lib/afhalen";
import { transportTarief, type Land } from "@/lib/levering";

const COPY = {
  nl: {
    titel: "Wat kost levering en ophaling?",
    uitleg: "De postcode van uw werf bepaalt de transportkosten. Het bedrag geldt voor levering en ophaling samen en komt boven op de huur. Zelf afhalen in Aartselaar kan zonder transportkosten.",
    plaats: "Plaats", pakket: "Droogpakket", los: "Losse machines", gratis: "Inbegrepen", offerte: "Op aanvraag",
    meer: "Zo werken levering en plaatsing",
  },
  fr: {
    titel: "Combien coûtent la livraison et la reprise ?",
    uitleg: "Le code postal du chantier détermine les frais de transport. Ce montant couvre les deux trajets et s’ajoute à la location. Le retrait à Aartselaar est sans frais de transport.",
    plaats: "Localité", pakket: "Pack de séchage", los: "Appareils seuls", gratis: "Inclus", offerte: "Sur demande",
    meer: "Livraison et installation",
  },
  en: {
    titel: "How much do delivery and collection cost?",
    uitleg: "The site postcode determines your transport fee. The amount covers both journeys and is added to the hire price. You can also pick up the equipment in Aartselaar without a transport fee.",
    plaats: "Location", pakket: "Drying package", los: "Individual units", gratis: "Included", offerte: "On request",
    meer: "How delivery and installation work",
  },
};

type Plaats = { naam: string; postcode: string; land: Land };

/** Ook binnen één stad kunnen postcodes in verschillende transportzones vallen. */
const DEELGEMEENTEN: Record<string, [string, string][]> = {
  gent: [["Mariakerke", "9030"], ["Drongen", "9031"], ["Sint-Amandsberg", "9040"], ["Gentbrugge", "9050"]],
  hasselt: [["Wimmertingen", "3501"], ["Kermt", "3510"], ["Kuringen", "3511"], ["Stevoort", "3512"]],
};

export function vervoer(land: Land, postcode: string) {
  const { zone, transport } = losseLevering(land, postcode);
  return { pakket: zone ? transportTarief(zone.zone) : null, los: transport };
}

export function Transportkosten({ routes, lokaal = false }: { routes: GemeenteRoute[]; lokaal?: boolean }) {
  const t = useCopy(COPY);
  const taal = useTaal();
  const lp = useLokaalPad();
  const toon = useToonBedrag();
  const [eerste] = routes;
  if (!eerste) return null;
  const rij = (route: GemeenteRoute): Plaats => ({
    naam: gemeenteNaamIn(route, taal),
    land: route.land,
    postcode: route.postcode,
  });
  const delen = lokaal && DEELGEMEENTEN[eerste.slug];
  const plaatsen: Plaats[] = delen
    ? [rij(eerste), ...delen.map(([naam, postcode]) => ({ naam, postcode, land: eerste.land }))]
    : routes.map(rij);
  const bedrag = (n: number | null) => n === null ? t.offerte : n === 0 ? t.gratis : toon(n).tekst;
  return (
    <div className="transport">
      <h3>{t.titel}</h3>
      <p>{t.uitleg}</p>
      <table>
        <caption>{toon(0).label}</caption>
        <thead><tr><th scope="col">{t.plaats}</th><th scope="col">{t.pakket}</th>
          {taal === "nl" && <th scope="col">{t.los}</th>}</tr></thead>
        <tbody>
          {plaatsen.map(({ naam, postcode, land }) => {
            const kosten = vervoer(land, postcode);
            return (
              <tr key={naam + postcode}>
                <th scope="row">{naam} <span>{postcode}</span></th>
                <td>{bedrag(kosten.pakket)}</td>
                {taal === "nl" && <td>{bedrag(kosten.los)}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
      <Link to={lp("/levering")}>{t.meer}</Link>
    </div>
  );
}
