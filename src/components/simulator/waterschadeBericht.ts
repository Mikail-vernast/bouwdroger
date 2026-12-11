import { COPY, heeftHerstel, type Antwoorden } from "./WaterschadeAanvraag.copy";

/** "hele verdieping, ± 70 m² (geschat)" or "2 kamers, ± 26 m²". */
function omvang(a: Antwoorden): string {
  const nl = COPY.nl;
  if (!a.omvang) return "-";
  const alleenZolder = a.plekken.length === 1 && a.plekken[0] === "zolder";
  // A cellar is one open space: no rooms, only its size (Brent 01-12-2026).
  const alleenKelder = a.plekken.length === 1 && a.plekken[0] === "kelder";
  const wat = alleenKelder ? "kelder"
    : alleenZolder && a.zolder === "open" ? (a.omvang === "verdieping" ? "hele zolder" : "deel van de zolder")
    : a.omvang === "verdieping" || !a.kamers ? (alleenZolder ? "hele zolder" : nl.omvang.verdieping.toLowerCase())
    : a.kamers >= 4 ? "4 of meer kamers" : `${a.kamers} ${nl.kamerWoord(a.kamers)}`;
  if (a.m2 === null) return wat;
  return `${wat}, ± ${a.m2} m²${a.m2Gezet ? "" : " (geschat)"}`;
}

/** Het bericht voor het portaal: één regel per antwoord, altijd in het Nederlands. */
export function berichtVoorPortaal(a: Antwoorden): string {
  const nl = COPY.nl;
  const lijst = <K extends string>(keys: K[], labels: Record<K, string>) => keys.map((k) => labels[k]).join(", ") || "-";
  const een = <K extends string>(k: K | null, labels: Record<K, string>) => (k ? labels[k] : "-");
  return [
    "Waterschade-aanvraag via de droogsimulator",
    "",
    `Oorzaak: ${een(a.oorzaak, nl.oorzaken)}`,
    `Staat er nog water: ${een(a.waterStaat, nl.jaNee)}`,
    `Oorzaak hersteld: ${heeftHerstel(a.oorzaak) ? een(a.hersteld, nl.jaNeeWeet) : "n.v.t."}`,
    `Waar nat: ${lijst(a.plekken, nl.plekken)} · ${omvang(a)}`,
    ...(a.plekken.includes("zolder") ? [`Zolder: ${a.zolder ? nl.zolderSoort[a.zolder].toLowerCase() : "-"}${a.zolder === "ingericht" && a.zolderKamers ? `, ${a.zolderKamers} kamers incl. overloop` : ""}`] : []),
    `Wat nat: ${lijst(a.nat, nl.natOpties)}`,
    `Sinds: ${een(a.sinds, nl.sindsOpties)} · schimmel zichtbaar: ${a.schimmel ? "ja" : "nee"}`,
    `Levering gewenst: ${een(a.levering, nl.leveringOpties)}`,
    `Verzekering: ${een(a.verzekering, nl.verzekeringOpties)}${a.dossier ? ` (dossier ${a.dossier})` : ""}`,
    `Stroom aanwezig: ${een(a.stroom, nl.jaNeeWeet)}`,
    `Klant: ${a.klant === "bedrijf" ? `bedrijf${a.btw ? ` (btw ${a.btw})` : ""}` : "particulier"}`,
    a.opmerking ? `\nOpmerking:\n${a.opmerking}` : "",
  ].filter((r, i, all) => r !== "" || (i > 0 && all[i - 1] !== "")).join("\n").trim();
}
