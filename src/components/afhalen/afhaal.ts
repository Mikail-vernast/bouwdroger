import { losseLevering, VAT_RATE } from "@/lib/afhalen";

/**
 * Wat de pagina's van de afhaalwebshop delen dat geen component is: paden,
 * bedragweergave en sleutels. Apart van `delen.tsx`, zodat fast refresh daar
 * blijft werken.
 */

export const euro = (n: number) =>
  `€ ${n.toLocaleString("nl-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/**
 * Een dagprijs incl. btw, voor op de productkaart.
 *
 * De catalogus rekent excl. btw (zie CLAUDE.md), maar wie hier afhaalt is
 * meestal particulier en vergelijkt met wat hij aan de kassa betaalt. Enkel
 * weergave: het bedrag dat Stripe int komt uit `pickupTotals`.
 */
export const inclBtw = (net: number) => Math.round(net * (1 + VAT_RATE) * 100) / 100;

export const AFHAAL = {
  shop: "/verhuur/machines",
  wagen: "/verhuur/machines/winkelwagen",
  boeking: "/verhuur/machines/boeking",
  bevestiging: "/verhuur/machines/bevestiging",
} as const;

/**
 * Waar de openstaande betaalpoging blijft staan tijdens de omweg langs
 * Bancontact, iDEAL of Klarna. Zelfde sleutel als de vroegere afhaalpagina,
 * zodat een hold van vóór de webshop ook nog vrijgegeven wordt; zie
 * `api/booking-release.ts`. Hier en niet in de boekingspagina, zodat de
 * bevestiging niet heel de Stripe-stap mee binnenhaalt.
 */
export const BETAAL_KEY = "vernast-afhaal";

/**
 * De opmerking waarmee iemand van de condenspomp-fiche hier binnenkomt.
 *
 * De pomp zit niet in de toestellenlijst: ze staat niet in `TARIEVEN.products`
 * en `parseSelection` zou een sleutel die het depot niet kent stilzwijgend laten
 * vallen. Daarom reist de vraag mee als opmerking bij de reservatie, die de
 * boekingsstap invult.
 */
export function pompVraag(raw: string | null): string {
  const aantal = Math.floor(Number(raw));
  if (!Number.isFinite(aantal) || aantal <= 0) return "";
  return aantal === 1
    ? "Graag een condenspomp bij dit toestel."
    : `Graag ${aantal} condenspompen bij deze toestellen.`;
}

/**
 * De woorden die per wijze verschillen. Eén plek, zodat winkelwagen, boeking
 * en bevestiging niet elk hun eigen "terugbrengen" of "ophalen" kiezen.
 */
export function wijzeTekst(wijze: "" | "afhalen" | "leveren") {
  return wijze === "leveren"
    ? { start: "Leverdatum", eind: "Ophaaldatum", startKort: "Levering", eindKort: "Ophaling", saldoMoment: "levering" }
    : { start: "Afhaaldatum", eind: "Terugbrengdatum", startKort: "Afhalen", eindKort: "Terugbrengen", saldoMoment: "afhaling" };
}

/**
 * Transport voor de wagen: `undefined` zolang er geen postcode is, `null` als
 * er geen vast tarief bestaat. Weergave; de server rekent het opnieuw.
 */
export function wagenTransport(wijze: string, land: string, postcode: string) {
  if (wijze !== "leveren" || !postcode.trim()) return undefined;
  return losseLevering(land, postcode);
}
