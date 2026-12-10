/**
 * "Machines huren" levert ook: de transportprijs van losse machines volgt de
 * postcode, en de online korting gaat niet over het transport.
 */
import { describe, expect, it } from "vitest";
import { LOSSE_LEVERING_BASIS, losseLevering, pickupTotals } from "@/lib/afhalen";
import { ZONES } from "@/data/levering";

describe("leveren van losse machines", () => {
  it("rekent in de thuiszone de basis voor levering en ophaling", () => {
    // 2630 Aartselaar: het magazijn zelf.
    const lever = losseLevering("BE", "2630");
    expect(lever.zone?.zone.tarief).toBe(0);
    expect(lever.transport).toBe(LOSSE_LEVERING_BASIS);
  });

  it("telt verder weg het zonetarief erbovenop", () => {
    // 6700 Aarlen ligt buiten de thuiszone.
    const lever = losseLevering("BE", "6700");
    expect(lever.zone).not.toBeNull();
    const tarief = lever.zone!.zone.tarief;
    if (tarief === null) expect(lever.transport).toBeNull();
    else expect(lever.transport).toBe(LOSSE_LEVERING_BASIS + tarief);
  });

  it("geeft geen prijs zonder bruikbare postcode", () => {
    expect(losseLevering("BE", "").transport).toBeNull();
    expect(losseLevering("DE", "2630").zone).toBeNull();
  });

  it("geeft boven 200 km geen vast tarief", () => {
    expect(ZONES.some((z) => z.tarief === null)).toBe(true);
    for (const z of ZONES.filter((zone) => zone.tarief === null)) expect(z.tot === null || z.tot > 200).toBe(true);
  });

  it("geeft geen online korting op het transport", () => {
    const zonder = pickupTotals(100, "online");
    const met = pickupTotals(100, "online", 146);
    expect(met.discount).toBe(zonder.discount);
    expect(met.net).toBeCloseTo(zonder.net + 146, 2);
  });
});
