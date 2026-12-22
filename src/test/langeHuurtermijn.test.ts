/**
 * Pakketten met een huurtermijn boven vier weken.
 *
 * Tot 12-2026 liep geen pakket langer dan vier weken, en de code rekende daarop:
 * de weekstaffel kende alleen 1 tot 4 (`WEEKS[weken] ?? 1`) en `clampWeeks` kapte
 * op 4. Sinds de termijnen uit het droogplan komen, loopt chape 6 cm vijf weken en
 * pleister 3 cm negen. Deze tests leggen vast wat er dan niet mag gebeuren: extra
 * toestellen aan het tarief van twee weken, of een pakketlink die ingekort wordt.
 */
import { describe, expect, it } from "vitest";
import { CAT, MAX_WEEKS, WEEKS, weekFactor } from "@/data/verhuur";
import { clampWeeks, packagePrice } from "@/lib/verhuur";
import { PAKKET_ACTIE, packageTotal, packageWeeks } from "@/lib/vastPakket";
import { staffel } from "@/lib/droogTempo";
import type { Package } from "@/data/packages";

const pakket = (rentalWeeks: number, pricePerDay: number): Package =>
  ({ id: "test", title: "", shortTitle: "", description: "", equipment: [], pricePerTwoWeeks: pricePerDay * 14,
    pricePerDay, category: "", sizeLabel: "", includes: [], images: [], imgRules: [], rentalWeeks }) as Package;

describe("weekstaffel boven vier weken", () => {
  it("volgt de gepubliceerde staffel voor 1 tot 4 weken", () => {
    for (const weken of [1, 2, 3, 4]) expect(weekFactor(weken)).toBe(WEEKS[weken]);
  });

  it("valt boven vier weken niet terug op het tarief van twee weken", () => {
    for (let weken = 5; weken <= MAX_WEEKS; weken++) {
      expect(weekFactor(weken)).toBeGreaterThan(weekFactor(4));
    }
  });

  it("stijgt met elke week, tot en met de langste termijn", () => {
    for (let weken = 2; weken <= MAX_WEEKS; weken++) {
      expect(weekFactor(weken)).toBeGreaterThan(weekFactor(weken - 1));
    }
  });

  it("rekent de film en de checkout met dezelfde staffel", () => {
    for (let weken = 1; weken <= MAX_WEEKS; weken++) expect(staffel(weken)).toBe(weekFactor(weken));
  });

  it("rekent twee kachels voor zes weken duurder dan voor twee weken", () => {
    const kachels = [{ k: "kachel" as const, q: 2 }];
    expect(packagePrice(kachels, 6)).toBe(Math.round(CAT.kachel.w2 * 2 * weekFactor(6)));
    expect(packagePrice(kachels, 6)).toBeGreaterThan(packagePrice(kachels, 2));
  });
});

describe("pakket met een termijn uit het droogplan", () => {
  it("rekent dagprijs maal alle huurdagen, ook bij zes weken", () => {
    expect(packageWeeks(pakket(6, 38.25))).toBe(6);
    expect(packageTotal(pakket(6, 38.25))).toBeCloseTo(1606.5 * (1 - PAKKET_ACTIE), 2);
  });

  it("rekent negen weken voor pleister van 3 cm", () => {
    // Op een cent na: de actiekorting valt hier op een halve cent uit.
    expect(packageTotal(pakket(9, 23.75))).toBeCloseTo(1496.25 * (1 - PAKKET_ACTIE), 1);
  });
});

describe("clampWeeks", () => {
  it("laat een pakketlink met zes weken staan", () => {
    expect(clampWeeks("6")).toBe(6);
  });

  it("kapt boven de langste termijn af", () => {
    expect(clampWeeks(40)).toBe(MAX_WEEKS);
  });

  it("valt zonder waarde terug op twee weken", () => {
    expect(clampWeeks(null)).toBe(2);
    expect(clampWeeks("abc")).toBe(2);
  });
});
