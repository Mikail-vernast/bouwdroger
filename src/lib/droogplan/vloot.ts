/**
 * De toestelvloot met de tarieven die het portaal publiceert.
 *
 * De fiches (capaciteit, debiet, vermogen, ruimtebereik) komen uit het
 * droogplan-gereedschap; de dagtarieven en de voorraad komen uit het portaal,
 * zodat hier geen bedrag staat dat iemand heeft overgetypt. `droogplanVloot.test`
 * bewaakt dat de twee hetzelfde zeggen: wijzigt het portaal een tarief dat het
 * gereedschap nog niet kent, dan faalt die test in plaats van dat de site stil
 * een andere prijs rekent dan de offerte.
 */
import { TARIEVEN } from "../../data/tarieven.js";
import { FLEET, type Toestel } from "./engine.js";

/**
 * Welk gepubliceerd product bij welk toestel in de vloot hoort.
 *
 * `heat33` en `heat25` staan er niet bij: dat zijn Trotec TEH-kachels, terwijl
 * het portaal de TEddH-reeks publiceert. Twee verschillende toestellen, dus geen
 * koppeling — hun tarief blijft dat van de fiche. De twee ECO-drogers evenmin:
 * die staan nog niet in de catalogus van het portaal.
 */
export const PORTAAL_PRODUCT: Record<string, string> = {
  boost: "ttk170",
  perf: "ttk350",
  ult: "ttk650",
  high: "ttv4500",
  turbo: "radiaal2250",
  rev: "revolution",
};

type Product = { day?: number; stock?: number };

function product(key: string): Product | undefined {
  const products = TARIEVEN.products as unknown as Record<string, Product>;
  return Object.prototype.hasOwnProperty.call(products, key) ? products[key] : undefined;
}

/** De vloot waarmee de site rekent: fiches uit het gereedschap, bedragen uit het portaal. */
export function vloot(): Toestel[] {
  return FLEET.map((d) => {
    const key = PORTAAL_PRODUCT[d.id];
    const published = key ? product(key) : undefined;
    if (!published) return d;
    return {
      ...d,
      cost: Number.isFinite(published.day) ? (published.day as number) : d.cost,
      // Voorraad blijft een drempel, geen reservatie: de harde controle loopt
      // via `api/availability.ts` bij Vernast.
      stock: Number.isInteger(published.stock) ? (published.stock as number) : d.stock,
    };
  });
}
