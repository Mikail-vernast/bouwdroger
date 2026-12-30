import { describe, expect, it } from "vitest";
import { STANDAARD_INVOER, afwerkKalender, layers, target } from "@/lib/droogplan";

const werf = (extra: Partial<typeof STANDAARD_INVOER> = {}) => ({ ...STANDAARD_INVOER, ...extra });
const vloer = (extra: Partial<typeof STANDAARD_INVOER> = {}) => layers(werf({ work: "chape", ...extra }))[0];

/**
 * De grenswaarden zijn planningsdoelen van Vernast, met de bron erbij. Ze staan
 * hier in een test omdat ze de droogduur en dus de huurprijs bepalen: wie er een
 * aanpast, hoort te kunnen tonen waarop dat steunt.
 */
describe("de grenswaarde per afwerking", () => {
  it("vraagt voor tegels en hars een ruimere grens dan voor parket", () => {
    expect(target(werf({ floorGoal: "tegel" }), "floor")?.value).toBe(2);
    expect(target(werf({ floorGoal: "hout" }), "floor")?.value).toBe(1.8);
    expect(target(werf({ floorGoal: "hars" }), "floor")?.value).toBe(4);
  });

  it("verstrengt bij vloerverwarming, want de vloer droogt daarna niet meer na", () => {
    expect(target(werf({ floorGoal: "hout", under: "ja" }), "floor")?.value).toBe(1.5);
    expect(target(werf({ floorGoal: "laminaat", under: "ja" }), "floor")?.value).toBe(1.5);
    expect(target(werf({ floorGoal: "hars", under: "ja" }), "floor")?.value).toBe(2.5);
  });

  it("houdt voor gipspleister onder verf of behang één procent aan", () => {
    const grens = target(werf({ wallGoal: "verf" }), "wall");
    expect(grens?.value).toBe(1);
    expect(grens?.name).toContain("ATG 1617");
  });

  it("kent geen grens voor een afwerking die Vernast niet plant", () => {
    expect(target(werf({ floorGoal: "ander" }), "floor")).toBeNull();
    expect(target(werf({ wallGoal: "ander" }), "wall")).toBeNull();
  });
});

describe("de wachttijd van het afwerksysteem", () => {
  it("is voor tegels vier weken, ongeacht de dikte", () => {
    for (const cd of [4, 6, 8]) {
      const laag = vloer({ floorGoal: "tegel", cd });
      expect(laag.minWeeks, cd + " cm").toBe(4);
      expect(afwerkKalender(laag)).toBe("Minimumleeftijd vanaf aanleg · 4 weken (Conventioneel tegelwerk)");
    }
  });

  it("rekent voor laminaat een week per cm, en daarboven meer", () => {
    // Quick-Step: tot 4 cm één week per cm, van 4 tot 6 twee, daarboven vier.
    expect(vloer({ floorGoal: "laminaat", cd: 3 }).guideWeeks).toBe(3);
    expect(vloer({ floorGoal: "laminaat", cd: 4 }).guideWeeks).toBe(4);
    expect(vloer({ floorGoal: "laminaat", cd: 6 }).guideWeeks).toBe(8);
    expect(vloer({ floorGoal: "laminaat", cd: 7 }).guideWeeks).toBe(12);
  });

  it("is bij vinyl een eis en bij parket een richttijd", () => {
    expect(vloer({ floorGoal: "vinyl", cd: 6 }).minWeeks).toBe(8);
    expect(vloer({ floorGoal: "vinyl", cd: 6 }).guideWeeks).toBeNull();
    expect(vloer({ floorGoal: "hout", cd: 6 }).guideWeeks).toBe(9);
    expect(vloer({ floorGoal: "hout", cd: 6 }).minWeeks).toBeNull();
  });

  it("telt niet mee in de huurtermijn", () => {
    // De chape kan droog gemeten zijn en tóch te jong voor tegels. Beide staan
    // naast elkaar op het voorstel; de wachttijd verlengt de huur niet.
    const laag = vloer({ floorGoal: "tegel", cd: 6 });
    expect(laag.minWeeks).toBe(4);
    expect(laag.refDays).toBeCloseTo(38.88, 2);
  });
});

describe("de waterlast en de droogduur", () => {
  it("rekent de liters uit oppervlakte en dikte", () => {
    // Cementchape: 1 liter verdampbaar water per m² per cm.
    expect(vloer({ area: 100, cd: 6 }).water).toBeCloseTo(600, 6);
    // Gipspleister: 3,5 liter per m² per cm, over het bepleisterde vlak.
    const pleister = layers(werf({ work: "pleister", pd: 2 }))[0];
    expect(pleister.water).toBeCloseTo(pleister.area * 2 * 3.5, 6);
  });

  it("laat dikkere chape trager drogen zonder sprong tussen 5 en 6 cm", () => {
    const dagen = (cd: number) => vloer({ cd }).refDays as number;
    expect(dagen(5)).toBeCloseTo(27, 6);
    expect(dagen(6)).toBeCloseTo(27 * (6 / 5) ** 2, 6);
    // Geen trapje: het verschil over een halve centimeter blijft klein.
    expect(dagen(5.5) - dagen(5)).toBeLessThan(dagen(6) - dagen(5));
    expect(dagen(6) - dagen(5.5)).toBeGreaterThan(0);
  });

  it("vraagt meer water en meer tijd zodra de afwerking onder 2 CM-% duwt", () => {
    const tegel = vloer({ floorGoal: "tegel", cd: 6 });
    const parket = vloer({ floorGoal: "hout", cd: 6 });
    expect(parket.water as number).toBeGreaterThan(tegel.water as number);
    expect(parket.refDays as number).toBeGreaterThan(tegel.refDays as number);
  });
});
