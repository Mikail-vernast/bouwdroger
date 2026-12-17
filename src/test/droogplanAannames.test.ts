import { describe, expect, it } from "vitest";
import { droogplanMetAannames, meerkostRegel } from "@/lib/droogplan/onzeker";

describe("dat weet ik niet", () => {
  it("rekent met de gunstige kant en zet de andere kant eronder", () => {
    const { plan, meerkosten } = droogplanMetAannames({ work: "chape", net: "two" }, ["cd"]);
    // Gunstig is 5 cm; de regel vertelt wat 8 cm zou betekenen.
    expect(plan.voorstel).not.toBeNull();
    expect(meerkosten).toHaveLength(1);
    expect(meerkosten[0].label).toBe("Chapedikte");
    expect(meerkosten[0].dagen).toBeGreaterThan(0);
    expect(meerkosten[0].regel).toContain("8 cm in plaats van 5");
  });

  it("belooft nooit minder dan de voorzichtige kant kost", () => {
    const { plan, meerkosten } = droogplanMetAannames({ work: "chape", net: "two" }, ["cd", "under"]);
    const dik = droogplanMetAannames({ work: "chape", net: "two", cd: 8 }, []).plan;
    expect(plan.voorstel?.huurdagen as number).toBeLessThanOrEqual(dik.voorstel?.huurdagen as number);
    expect(meerkosten.every((m) => m.dagen >= 0 && (m.euro == null || m.euro >= 0))).toBe(true);
  });

  it("zegt het ook wanneer het niets uitmaakt", () => {
    expect(meerkostRegel("Vloerverwarming", "met vloerverwarming", 0, 0)).toBe(
      "Vloerverwarming: bij met vloerverwarming verandert er niets aan dit voorstel."
    );
  });

  it("verwijst naar maatwerk wanneer de voorzichtige kant geen pakket oplevert", () => {
    expect(meerkostRegel("Chapedikte", "8 cm in plaats van 5", 0, null)).toBe("Chapedikte: bij 8 cm in plaats van 5 maken we een droogplan op maat.");
  });

  it("schrijft dagen en euro's in één regel", () => {
    expect(meerkostRegel("Chapedikte", "8 cm in plaats van 5", 14, 336)).toBe("Chapedikte: bij 8 cm in plaats van 5 wordt het 14 dagen langer en € 336 meer.");
    expect(meerkostRegel("Pleisterdikte", "2 cm in plaats van 1", 1, 0)).toBe("Pleisterdikte: bij 2 cm in plaats van 1 wordt het één dag langer.");
  });
});
