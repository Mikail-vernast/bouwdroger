import { describe, expect, it } from "vitest";
import {
  STANDAARD_INVOER,
  stockDay,
  stockEnd,
  stockFits,
  vloot,
  vrijPerToestel,
  vrijeOpstellingen,
  type AgendaAntwoord,
} from "@/lib/droogplan";

const werf = {
  ...STANDAARD_INVOER,
  work: "chape",
  cd: 6,
  area: 100,
  net: "two",
  levels: [
    { name: "Gelijkvloers", rooms: 3 },
    { name: "+1", rooms: 3 },
  ],
};

/** Zoals `api/availability.ts` het van Vernast terugkrijgt. */
const agenda = (bezet: Record<string, number> = {}): AgendaAntwoord => ({
  capacity: { ttk170: 14, ttk350: 9, ttk650: 4, ttv4500: 14, radiaal2250: 8, revolution: 1 },
  peak: bezet,
});

describe("vrij in de agenda", () => {
  it("leidt de vrije aantallen af uit capaciteit min bezetting", () => {
    const kaart = vrijPerToestel(agenda({ ttk650: 4, ttk170: 2 }), vloot());
    expect(kaart.get("ult")?.free).toBe(0);
    expect(kaart.get("boost")?.free).toBe(12);
    expect(kaart.get("perf")?.free).toBe(9);
  });

  it("noemt een toestel dat het portaal niet publiceert onbekend, niet nul", () => {
    // De TEH-huurkachels komen per vrije stroomkring, niet uit het magazijn.
    // Nul zou ze uit elk voorstel gooien.
    const kaart = vrijPerToestel(agenda(), vloot());
    expect(kaart.get("heat33")?.free).toBeNull();
    expect(kaart.has("heat33")).toBe(true);
  });

  it("toetst een voorstel tegen de vrije aantallen", () => {
    const vrij = () => new Map([["ult", { free: 0 }], ["high", { free: 14 }]]);
    const plan = { billDays: 36, days: 36, items: [{ d: { id: "ult" }, n: 1 }] } as never;
    expect(stockFits(vrij, plan)).toBe(false);
    const kleiner = { billDays: 36, days: 36, items: [{ d: { id: "high" }, n: 2 }] } as never;
    expect(stockFits(vrij, kleiner)).toBe(true);
  });

  it("rekent de laatste dag van een reservatie, met beide grensdagen bezet", () => {
    expect(stockEnd("2027-01-04", 7)).toBe("2027-01-10");
    expect(stockEnd("2027-02-28", 2)).toBe("2027-03-01");
    expect(stockEnd("2027-02-30", 7)).toBe("");
    expect(Number.isNaN(stockDay("2027-13-01"))).toBe(true);
  });

  it("geeft alternatieven zodra een toestel bezet is", () => {
    const quote = { days: 36, rent: 864 };
    const alles = vrijeOpstellingen({ invoer: werf, quote, start: "2027-01-04", agenda: agenda(), fleet: vloot() });
    expect(alles.why).toBe("");
    expect(alles.choices.length).toBeGreaterThan(0);
    // Met de hele Ultimate-voorraad bezet moet er een andere opstelling komen.
    const zonder = vrijeOpstellingen({ invoer: werf, quote, start: "2027-01-04", agenda: agenda({ ttk650: 4 }), fleet: vloot() });
    expect(zonder.choices.length).toBeGreaterThan(0);
    for (const keuze of zonder.choices) {
      expect(keuze.plan.items.some((e) => e.d.id === "ult"), "koos alsnog een bezette Ultimate").toBe(false);
    }
    expect(zonder.filters.calendar).toBeGreaterThan(0);
  });

  it("zegt het eerlijk wanneer er niets vrij is", () => {
    const leeg = vrijeOpstellingen({
      invoer: werf,
      quote: { days: 36, rent: 864 },
      start: "2027-01-04",
      agenda: { capacity: { ttk170: 14, ttk350: 9, ttk650: 4, ttv4500: 14, radiaal2250: 8, revolution: 1 }, peak: { ttk170: 14, ttk350: 9, ttk650: 4, ttv4500: 14, radiaal2250: 8 } },
      fleet: vloot(),
    });
    expect(leeg.choices).toEqual([]);
    expect(leeg.why).toContain("beschikbare voorraad");
  });

  it("weigert een onzinnige prijsafspraak in plaats van er omheen te rekenen", () => {
    expect(() =>
      vrijeOpstellingen({ invoer: werf, quote: { days: 0, rent: 864 }, start: "2027-01-04", agenda: agenda(), fleet: vloot() })
    ).toThrow(/oorspronkelijke prijs/);
  });

  it("rangschikt met de afgesproken prijs, niet met de huur van het alternatief", () => {
    const quote = { days: 36, rent: 864 };
    const r = vrijeOpstellingen({ invoer: werf, quote, start: "2027-01-04", agenda: agenda({ ttk650: 4 }), fleet: vloot() });
    const beste = r.choices[0];
    // `locked` is de afgesproken prijs in centen; `normal` de huur van de opstelling zelf.
    expect(beste.locked).toBe(86400);
    expect(beste.normal).not.toBe(beste.locked);
    expect(beste.labels).toContain("Beste vervanging");
  });
});
