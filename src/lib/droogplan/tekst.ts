/**
 * Bedragen en aantallen in woorden, voor het voorstel op het scherm.
 *
 * Apart van `basis.ts`, dat de notatie van het gereedschap draagt: wat hier
 * staat is sitetekst en mag meebewegen met de rest van de pagina's.
 */

/** "€ 864" — zonder centen tenzij er centen zijn, zoals `euroInt` in verhuur.ts. */
export function euroKort(n: number): string {
  const centen = Math.round(n * 100) % 100 !== 0;
  return "€ " + n.toLocaleString("nl-BE", { minimumFractionDigits: centen ? 2 : 0, maximumFractionDigits: 2 });
}

/** "4 bouwdrogers en 2 ventilatoren" — of "" bij een leeg pakket. */
export function toestellenZin(posten: { naam: string; aantal: number }[]): string {
  const delen = posten.filter((p) => p.aantal > 0).map((p) => p.aantal + "× " + p.naam);
  if (delen.length === 0) return "";
  if (delen.length === 1) return delen[0];
  return delen.slice(0, -1).join(", ") + " en " + delen[delen.length - 1];
}

/**
 * De wachttijd van het afwerksysteem, in woorden.
 *
 * Dit is géén onderdeel van de huurtermijn: de chape kan droog gemeten zijn en
 * tóch te jong voor tegels. Het staat naast de berekende huur, zoals in het
 * gereedschap, zodat de klant beide ziet.
 */
export function afwerkKalender(layer: {
  guideWeeks: number | null;
  minWeeks: number | null;
  customAgeDays: number | null;
  calendarName: string;
}): string {
  const getal = (n: number) => n.toLocaleString("nl-BE", { maximumFractionDigits: 2 });
  const parts: string[] = [];
  if (layer.guideWeeks) parts.push("Richttijd vanaf aanleg · " + getal(layer.guideWeeks) + " weken (" + layer.calendarName + ")");
  if (layer.minWeeks) parts.push("Minimumleeftijd vanaf aanleg · " + getal(layer.minWeeks) + " weken (" + layer.calendarName + ")");
  if (layer.customAgeDays) parts.push("Eigen productfiche · minstens " + getal(layer.customAgeDays) + " dagen vanaf aanleg");
  return parts.join(" · ");
}
