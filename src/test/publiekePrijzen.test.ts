import { describe, expect, test } from "vitest";
import { PICKUP_BY_KEY } from "@/data/afhalen";
import { TARIEVEN_PUBLIEK, priceForWeeks } from "@/data/tarieflijst";
import { parseSelection, pickupSummary, prijsPerDag } from "@/lib/afhalen";

/**
 * De publieke tarieflijst tegen de rekenmotor van de checkout.
 *
 * Tot 15-12-2026 rekende `priceForWeeks` met `dagprijs x dagen`, terwijl de
 * winkelwagen en `api/afhaal-checkout.ts` al sinds de weekprijzen (#186) de
 * staffel uit `AFHAAL_WEEKPRIJZEN` gebruikten. /prijzen beloofde een week
 * Boost voor 63 euro; de checkout vroeg er 84. Deze test is er zodat die twee
 * nooit meer uit elkaar kunnen lopen.
 */
describe("publieke prijzen volgen de checkout", () => {
  test("de weekprijs op /prijzen is wat de winkelwagen aanrekent", () => {
    for (const t of TARIEVEN_PUBLIEK) {
      for (const weken of [1, 2, 4]) {
        const som = pickupSummary(parseSelection(`${t.key}:1`), weken * 7);

        expect(`${t.key} x ${weken}w: ${priceForWeeks(t, weken)}`).toBe(
          `${t.key} x ${weken}w: ${som.net}`,
        );
      }
    }
  });

  test("de dagprijs op een pagina is die van de kortste huur, niet van vier weken", () => {
    for (const t of TARIEVEN_PUBLIEK) {
      expect(t.perDay * 7).toBe(priceForWeeks(t, 1));
      // De staffel daalt: wie vier weken huurt betaalt per dag minder.
      expect(t.perDayLong).toBeLessThanOrEqual(t.perDay);
      expect(t.perDayLong * 28).toBe(priceForWeeks(t, 4));
    }
  });

  /*
    De twee kachels stonden op de rij van de ventilator: 42 euro voor een week
    30 kW, terwijl hun dagprijs in het portaal 12 euro is. Een weekprijs mag
    nooit onder de dagprijs van het portaal zakken -- dat is de ondergrens van
    de staffel, het tarief bij vier weken.
  */
  test("geen toestel is per dag goedkoper dan zijn portaaltarief", () => {
    for (const t of TARIEVEN_PUBLIEK) {
      const portaal = PICKUP_BY_KEY[t.key].day;

      expect(`${t.key}: ${prijsPerDag(t.key)}`).toBe(`${t.key}: ${t.perDay}`);
      expect(t.perDayLong).toBe(portaal);
      expect(priceForWeeks(t, 4)).toBe(portaal * 28);
    }
  });
});
