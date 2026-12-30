import { describe, expect, it } from "vitest";
import { droogplan, invoerVoorRuimtes, niveausVoorKamers, woningtypeVoor, zonesVoorKamers, type Plankamer } from "@/lib/droogplan";
import { kamersVoor } from "@/huis3d/woning";

const kamer = (id: string, naam: string, verdieping: number, w: number, l: number, soort?: string): Plankamer => ({ id, naam, verdieping, w, l, soort });

const woning: Plankamer[] = [
  kamer("0-0", "Woonkamer", 0, 5, 6.8),
  kamer("0-1", "Keuken", 0, 3.5, 4),
  kamer("0-2", "Hal", 0, 1.4, 4, "circulatie"),
  kamer("1-0", "Slaapkamer", 1, 4, 4.5),
  kamer("1-1", "Badkamer", 1, 2.4, 3),
];

describe("geselecteerde ruimtes", () => {
  it("geeft elke kamer haar eigen lengte en breedte mee", () => {
    // Niet alleen de m²: met lengte en breedte kent de berekening de echte
    // omtrek, en dus het echte muurvlak. De woningweg moet die omtrek schatten.
    const zones = zonesVoorKamers({ kamers: woning, hoogte: 2.5 });
    expect(zones[0]).toEqual({ roomId: "0-0", name: "Woonkamer", level: "Gelijkvloers", area: 34, length: 6.8, width: 5, height: 2.5 });
    expect(zones[3].level).toBe("+1");
  });

  it("telt de bouwlagen en hun ruimtes uit de kamers zelf", () => {
    expect(niveausVoorKamers(woning)).toEqual([
      { name: "Gelijkvloers", rooms: 3 },
      { name: "+1", rooms: 2 },
    ]);
  });

  it("laat een ruimte zonder verse laag wel meetellen voor de lucht", () => {
    const zones = zonesVoorKamers({ kamers: woning, alleenLucht: (k) => k.soort === "circulatie" });
    expect(zones.find((z) => z.name === "Hal")?.airOnly).toBe(true);
    expect(zones.find((z) => z.name === "Keuken")?.airOnly).toBeUndefined();
  });

  it("rekent een pakket uit de aangeduide ruimtes", () => {
    const r = droogplan(invoerVoorRuimtes({ kamers: woning, hoogte: 2.6 }, { work: "chape", cd: 6, floorGoal: "tegel", heat: "ja", net: "two" }));
    expect(r.waarom).toBe("");
    expect(r.voorstel).not.toBeNull();
    // De som van de kamers is de droogzone, niet een opgegeven totaal.
    const vloer = woning.reduce((v, k) => v + k.w * k.l, 0);
    expect(r.uitkomst.g.area).toBeCloseTo(vloer, 2);
    expect(r.uitkomst.g.rooms).toBe(5);
    expect(r.uitkomst.g.levelCount).toBe(2);
  });

  it("droogt minder ruimtes ook goedkoper", () => {
    const basis = { work: "chape", cd: 6, floorGoal: "tegel", heat: "ja", net: "two" } as const;
    const alles = droogplan(invoerVoorRuimtes({ kamers: woning, hoogte: 2.6 }, basis));
    const deel = droogplan(invoerVoorRuimtes({ kamers: woning.slice(0, 2), hoogte: 2.6 }, basis));
    expect(deel.uitkomst.g.area).toBeLessThan(alles.uitkomst.g.area);
    expect(deel.voorstel?.huur as number).toBeLessThanOrEqual(alles.voorstel?.huur as number);
  });

  it("neemt de kamers van de droogsimulator zonder vertaalslag aan", () => {
    // `Kamer` uit huis3d voldoet structureel aan `Plankamer`: geen import van het
    // 3D-model in de rekenkern, en toch dezelfde kamers.
    const kamers = kamersVoor("rijwoning", 2, "zadeldak");
    const r = droogplan(
      invoerVoorRuimtes({ kamers, hoogte: 2.6 }, { type: woningtypeVoor("rijwoning"), work: "chape", cd: 6, floorGoal: "tegel", heat: "ja", net: "two" })
    );
    expect(kamers.length).toBeGreaterThan(2);
    expect(r.uitkomst.g.rooms).toBe(kamers.length);
    expect(r.voorstel ?? r.waarom).toBeTruthy();
  });

  it("vertaalt het woningtype van de simulator naar dat van de rekenkern", () => {
    // Niet dezelfde sleutels: die keuze stuurt de gevelfactor en dus de droogtijd.
    expect(woningtypeVoor("rijwoning")).toBe("rij");
    expect(woningtypeVoor("appartement")).toBe("app");
    expect(woningtypeVoor("open")).toBe("open");
    // Een onbekende sleutel valt terug op de rijwoning in plaats van stil te breken.
    expect(woningtypeVoor("villa")).toBe("rij");
  });

  it("weigert een selectie waarin geen enkele kamer groot genoeg is", () => {
    const klein = [kamer("0-0", "Toilet", 0, 1, 1.2), kamer("0-1", "Berging", 0, 1.5, 2)];
    const r = droogplan(invoerVoorRuimtes({ kamers: klein, hoogte: 2.6 }, { work: "chape", cd: 6, floorGoal: "tegel", heat: "ja", net: "two" }));
    expect(r.voorstel).toBeNull();
    expect(r.waarom).toContain("kamer groter dan 4 m²");
  });
});
