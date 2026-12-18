import { describe, expect, it } from "vitest";
import { droogplan, invoerUitPakketconfig, niveausVoorVerdiepingen, werksoortVoor } from "@/lib/droogplan";
import { dryingDays } from "@/lib/verhuur";

const config = (extra: Record<string, unknown> = {}) => ({
  size: "100",
  wat: "chape",
  pd: "1.5",
  cd: "6",
  heat: true,
  ...extra,
}) as Parameters<typeof invoerUitPakketconfig>[0];

describe("de huurflow naar de rekenkern", () => {
  it("vertaalt de werksoort", () => {
    expect(werksoortVoor("chape")).toBe("chape");
    expect(werksoortVoor("pleister")).toBe("pleister");
    expect(werksoortVoor("beide")).toBe("both");
  });

  it("kent waterschade niet, en zegt dat in plaats van iets te verzinnen", () => {
    // Daar ligt geen verse laag maar opgenomen water: de waterlast volgt uit de
    // schade, niet uit een dikte. De aanroeper valt terug op wat er al was.
    expect(werksoortVoor("waterschade")).toBeNull();
    expect(invoerUitPakketconfig(config({ wat: "waterschade" }))).toBeNull();
  });

  it("maakt van de hoogste verdieping een lijst bouwlagen", () => {
    expect(niveausVoorVerdiepingen(0)).toEqual([{ name: "Gelijkvloers", rooms: 3 }]);
    expect(niveausVoorVerdiepingen(1)).toEqual([
      { name: "Gelijkvloers", rooms: 3 },
      { name: "+1", rooms: 3 },
    ]);
    expect(niveausVoorVerdiepingen(undefined)).toHaveLength(2);
    // Nooit meer lagen dan er namen zijn.
    expect(niveausVoorVerdiepingen(9)).toHaveLength(4);
  });

  it("leest `heat` zoals de huurflow hem bedoelt", () => {
    // true = de klant verwarmt zelf, dus geen kachels in het pakket.
    expect(invoerUitPakketconfig(config({ heat: true }))?.heat).toBe("ja");
    expect(invoerUitPakketconfig(config({ heat: false }))?.heat).toBe("nee");
  });

  it("valt terug op een bruikbare dikte in plaats van op NaN", () => {
    const leeg = invoerUitPakketconfig(config({ cd: "", pd: "" }));
    expect(leeg?.cd).toBe(6);
    expect(leeg?.pd).toBe(1.5);
  });

  it("levert voor elke verkochte configuratie een doorrekenbaar plan", () => {
    for (const size of ["40", "60", "100", "140", "180", "220", "260", "300"]) {
      for (const [wat, cd, pd] of [
        ["chape", "5", "1.5"],
        ["chape", "7", "1.5"],
        ["pleister", "6", "1"],
        ["pleister", "6", "3"],
        ["beide", "6", "2"],
      ] as [string, string, string][]) {
        const invoer = invoerUitPakketconfig(config({ size, wat, cd, pd }));
        expect(invoer, size + "/" + wat).not.toBeNull();
        const r = droogplan(invoer as object);
        // Of een voorstel, of een uitlegbare reden — nooit allebei leeg.
        expect(Boolean(r.voorstel) || Boolean(r.waarom), size + "/" + wat + " gaf niets").toBe(true);
      }
    }
  });

  it("geeft een langere droogtijd dan de diktetabel van de catalogus", () => {
    // De kern van het verschil: de catalogus leidt de termijn af uit de dikte en
    // negeert de oppervlakte. 100 en 300 m² krijgen daar dezelfde 21 dagen.
    const klein = { size: "100", wat: "chape", pd: "1.5", cd: "6", heat: true, weeks: 3 };
    const groot = { ...klein, size: "300" };
    expect(dryingDays(klein)).toBe(dryingDays(groot));
    const a = droogplan(invoerUitPakketconfig(klein) as object);
    const b = droogplan(invoerUitPakketconfig(groot) as object);
    expect(a.voorstel?.droogdagen as number).toBeGreaterThan(dryingDays(klein));
    expect(b.voorstel?.droogdagen as number).toBeGreaterThan(a.voorstel?.droogdagen as number);
  });
});
