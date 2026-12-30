import { describe, expect, it } from "vitest";
import { straatStand, type StraatVraag } from "@/components/simulator/straat3d/straatKeuze";

const basis: StraatVraag = {
  soort: "werf", woning: "rijwoning", gekozen: true, nieuwbouw: false, lagen: 2, dak: "zadeldak",
  stap: 0, bouwScherm: false, toonPlan: false, fase: null, plattegrond: false,
};
const met = (v: Partial<StraatVraag>) => straatStand({ ...basis, ...v });

describe("wanneer de 3D-straat in beeld komt", () => {
  it("toont de straat als eerste beeld, nog voor de woningkeuze", () => {
    expect(met({ gekozen: false, woning: "open", lagen: 1, dak: "plat" })).toBe("straat");
    expect(met({ gekozen: false, soort: "water" })).toBeNull();
  });
  it("gaat van de straat naar het huis en dan naar binnen", () => {
    expect(met({})).toBe("straat");
    expect(met({ bouwScherm: true })).toBe("huis");
    expect(met({ stap: 1 })).toBe("huis");
    expect(met({ stap: 2 })).toBe("binnen");
    expect(met({ stap: 4 })).toBe("binnen");
    expect(met({ stap: 4, fase: "afgewerkt" })).toBe("binnen");
  });
  it("laat het bestaande huis staan waar de vaste woning niet klopt", () => {
    expect(met({ gekozen: false, stap: 1 })).toBeNull();
    expect(met({ soort: "water" })).toBeNull();
    expect(met({ woning: "open" })).toBeNull();
    expect(met({ nieuwbouw: true })).toBeNull();
    expect(met({ lagen: 3 })).toBeNull();
    expect(met({ dak: "plat" })).toBeNull();
  });
  it("toont de eigen kamers en de eigen bouwfase van de bezoeker", () => {
    expect(met({ stap: 1, toonPlan: true })).toBeNull();
    expect(met({ stap: 2, fase: "ruwbouw" })).toBeNull();
    expect(met({ stap: 2, fase: "afgewerkt" })).toBe("binnen");
    expect(met({ stap: 4, plattegrond: true })).toBeNull();
    expect(met({ stap: 4, fase: "chape" })).toBe("binnen");
    expect(met({ stap: 4, fase: "gepleisterd" })).toBe("binnen");
  });
});
