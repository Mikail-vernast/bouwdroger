import { describe, expect, it } from "vitest";
import { berichtVoorPortaal } from "@/components/simulator/waterschadeBericht";
import type { Antwoorden } from "@/components/simulator/WaterschadeAanvraag.copy";

const basis: Antwoorden = {
  oorzaak: "overstroming",
  waterStaat: "ja",
  hersteld: "weet_niet",
  plekken: ["kelder", "gelijkvloers"],
  kamers: 2,
  m2: 26,
  m2Gezet: true,
  zolder: null,
  zolderKamers: null,
  omvang: "twee",
  grootte: "middel",
  nat: ["vloer", "isolatie"],
  sinds: "48u",
  schimmel: false,
  straat: "Kerkstraat",
  nr: "1",
  postcode: "2000",
  gemeente: "Antwerpen",
  levering: "vandaag",
  verzekering: "ja",
  dossier: "AB-123",
  stroom: "nee",
  voornaam: "An",
  achternaam: "Peeters",
  telefoon: "0470 12 34 56",
  email: "an@example.com",
  klant: "particulier",
  btw: "",
  opmerking: "",
};

describe("het bericht van de waterschade-aanvraag voor het portaal", () => {
  it("zet elk antwoord op een eigen regel, in het Nederlands", () => {
    const bericht = berichtVoorPortaal(basis);
    expect(bericht).toContain("Oorzaak: Overstroming");
    expect(bericht).toContain("Staat er nog water: Ja");
    expect(bericht).toContain("Waar nat: Kelder, Gelijkvloers · 2 kamers, ± 26 m²");
    expect(bericht).toContain("Wat nat: Vloer, Onder de vloer of vloerverwarming");
    expect(bericht).toContain("Verzekering: Ja (dossier AB-123)");
    expect(bericht).toContain("Stroom aanwezig: Nee");
  });

  it("markeert een niet-verschoven oppervlakte als geschat, en een hele verdieping als zodanig", () => {
    expect(berichtVoorPortaal({ ...basis, m2Gezet: false })).toContain("· 2 kamers, ± 26 m² (geschat)");
    expect(berichtVoorPortaal({ ...basis, kamers: null, omvang: "verdieping", grootte: null, m2: 70, m2Gezet: false })).toContain("· hele verdieping, ± 70 m² (geschat)");
    expect(berichtVoorPortaal({ ...basis, kamers: 4, omvang: "meer", m2: 60 })).toContain("· 4 of meer kamers, ± 60 m²");
  });

  it("noemt bij een open zolder geen kamers, en zegt wat voor zolder het is", () => {
    const zolder = { ...basis, plekken: ["zolder"] as Antwoorden["plekken"], zolder: "open" as const, kamers: 1, omvang: "een" as const, m2: 14 };
    expect(berichtVoorPortaal(zolder)).toContain("Waar nat: Zolder · deel van de zolder, ± 14 m²");
    expect(berichtVoorPortaal({ ...zolder, kamers: null, omvang: "verdieping", m2: 70 })).toContain("· hele zolder, ± 70 m²");
    expect(berichtVoorPortaal(zolder)).toContain("Zolder: open zolder");
    expect(berichtVoorPortaal({ ...zolder, zolder: "ingericht", kamers: 2, omvang: "twee" })).toContain("· 2 kamers, ± 14 m²\nZolder: ingerichte zolder");
    expect(berichtVoorPortaal({ ...zolder, zolder: "ingericht", zolderKamers: 4, kamers: 2, omvang: "twee" })).toContain("Zolder: ingerichte zolder, 4 kamers incl. overloop");
    expect(berichtVoorPortaal(basis)).not.toContain("Zolder:");
  });

  it("vermeldt het btw-nummer alleen bij een bedrijf", () => {
    expect(berichtVoorPortaal({ ...basis, klant: "bedrijf", btw: "BE0123456789" })).toContain("Klant: bedrijf (btw BE0123456789)");
    expect(berichtVoorPortaal({ ...basis, btw: "BE0123456789" })).toContain("Klant: particulier");
  });

  it("zet een opmerking onderaan, los van de antwoorden", () => {
    expect(berichtVoorPortaal({ ...basis, opmerking: "Sleutel bij de buren" })).toMatch(/\n\nOpmerking:\nSleutel bij de buren$/);
  });

  it("toont een streepje voor een vraag zonder antwoord in plaats van 'null'", () => {
    const bericht = berichtVoorPortaal({ ...basis, oorzaak: null, plekken: [] });
    expect(bericht).toContain("Oorzaak: -");
    expect(bericht).not.toContain("null");
  });
});

describe("herstel per oorzaak", () => {
  it("a flood or a fire has nothing to repair: the message says so instead of an answer", () => {
    expect(berichtVoorPortaal(basis)).toContain("Oorzaak hersteld: n.v.t.");
    expect(berichtVoorPortaal({ ...basis, oorzaak: "bluswater" })).toContain("Oorzaak hersteld: n.v.t.");
  });
  it("a leak or a roof does: its answer goes along", () => {
    expect(berichtVoorPortaal({ ...basis, oorzaak: "lek", hersteld: "ja" })).toContain("Oorzaak hersteld: Ja");
    expect(berichtVoorPortaal({ ...basis, oorzaak: "dak", hersteld: "nee" })).toContain("Oorzaak hersteld: Nee");
  });
});
