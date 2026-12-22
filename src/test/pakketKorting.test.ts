/**
 * De pakketkorting op de pakketpagina's.
 *
 * Sinds december 2026 dragen de vaste pakketten de staffelkorting uit het
 * droogplan. De pagina toont die korting tegenover losse huur aan de weekprijzen.
 * Deze tests leggen vast dat het bedrag vóór korting een echte losse prijs is en
 * geen teruggerekend getal.
 */
import { describe, expect, it } from "vitest";
import type { Package } from "@/data/packages";
import { pakketKorting } from "@/lib/pakketKorting";
import { PAKKET_ACTIE, packageTotal } from "@/lib/vastPakket";

const toestel = (name: string, type: string, count: number, capaciteit: string, optional = false) =>
  ({ name, type, count, specs: { Capaciteit: capaciteit }, ...(optional ? { optional } : {}) });

const pakket = (rentalWeeks: number, pricePerDay: number, equipment: unknown[]): Package =>
  ({ id: "test", title: "", shortTitle: "", description: "", equipment, pricePerTwoWeeks: pricePerDay * 14,
    pricePerDay, category: "", sizeLabel: "", includes: [], images: [], imgRules: [], rentalWeeks }) as Package;

// chape-220-6 uit de migratie van 19-12-2026: 3 Boost, 1 Performance, 3 Highflow, 5 weken.
const chape220 = pakket(5, 38.25, [
  toestel("Boost", "bouwdroger", 3, "50L/dag"),
  toestel("Highflow", "ventilator", 3, ""),
  toestel("Performance", "bouwdroger", 1, "80L/dag"),
  toestel("Elektrische kachel", "kachel", 2, "", true),
]);

describe("pakketkorting", () => {
  it("zet het pakket af tegen dezelfde toestellen los gehuurd", () => {
    // Los: 3 × € 315 + € 420 + 3 × € 140 = € 1.785; pakket 38,25 × 35 = € 1.338,75,
    // en daar gaat de tijdelijke actiekorting nog af.
    const prijs = packageTotal(chape220);
    expect(prijs).toBeCloseTo(1338.75 * (1 - PAKKET_ACTIE), 1);
    expect(pakketKorting(chape220)).toEqual({
      los: 1785,
      korting: Math.round((1785 - prijs) * 100) / 100,
      procent: Math.round(((1785 - prijs) / 1785) * 100),
    });
  });

  it("laat de optionele kachels buiten de losse prijs", () => {
    const zonderKachels = pakket(5, 38.25, chape220.equipment.filter((e) => !e.optional));
    expect(pakketKorting(zonderKachels)).toEqual(pakketKorting(chape220));
  });

  it("toont geen korting als het pakket niet goedkoper is dan losse huur", () => {
    // 1 Boost + 1 Highflow voor 4 weken kost los € 252 + € 112 = € 364. Een pakket
    // dat daar na de actiekorting nog op uitkomt, heeft niets uit te leggen.
    const dag = 13 / (1 - PAKKET_ACTIE);
    const zonderKorting = pakket(4, dag, [toestel("Boost", "bouwdroger", 1, "50L/dag"), toestel("Highflow", "ventilator", 1, "")]);
    expect(packageTotal(zonderKorting)).toBe(364);
    expect(pakketKorting(zonderKorting)).toBeNull();
  });
});
