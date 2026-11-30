import { describe, expect, it } from "vitest";
import { berichtVoorPortaal } from "@/components/simulator/waterschadeBericht";
import type { Antwoorden } from "@/components/simulator/WaterschadeAanvraag.copy";

const basis: Antwoorden = {
  oorzaak: "overstroming",
  waterStaat: "ja",
  hersteld: "weet_niet",
  plekken: ["kelder", "gelijkvloers"],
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
    expect(bericht).toContain("Waar nat: Kelder, Gelijkvloers · twee kamers, middel (10–20 m² · slaapkamer)");
    expect(bericht).toContain("Wat nat: Vloer, Onder de vloer of vloerverwarming");
    expect(bericht).toContain("Verzekering: Ja (dossier AB-123)");
    expect(bericht).toContain("Stroom aanwezig: Nee");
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
