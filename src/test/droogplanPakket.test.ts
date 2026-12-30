import { describe, expect, it } from "vitest";
import {
  STANDAARD_INVOER,
  bookedDays,
  droogplan,
  fanCount,
  fanLevelTargets,
  packageGeometry,
  selectCustomerPackage,
  vloot,
} from "@/lib/droogplan";

const plan = (extra: Partial<typeof STANDAARD_INVOER> = {}) => droogplan({ work: "chape", net: "two", ...extra });

describe("de veiligheidsgrenzen", () => {
  it("weigert een bouwdroger in een ruimte van 4 m² of kleiner", () => {
    // Trotec TTK S, handleiding TC-013. De vloer van de afzonderlijke kamer telt,
    // nooit de som van de woning.
    const r = plan({ area: 4, levels: [{ name: "Gelijkvloers", rooms: 1 }] });
    expect(r.voorstel).toBeNull();
    expect(r.waarom).toContain("kamer groter dan 4 m²");
  });

  it("laat een kamer van net boven 4 m² wel toe", () => {
    const r = plan({ area: 4.5, levels: [{ name: "Gelijkvloers", rooms: 1 }] });
    expect(r.voorstel).not.toBeNull();
  });

  it("zet nooit een kachel bij een droger in dezelfde kamer", () => {
    // Eén ruimte én huurverwarming nodig: dan is er geen gescheiden opstelling
    // mogelijk en stopt de berekening in plaats van er een te verzinnen.
    const r = plan({ area: 30, levels: [{ name: "Gelijkvloers", rooms: 1 }], heat: "nee" });
    expect(r.voorstel).toBeNull();
    expect(r.waarom).toContain("niet in dezelfde kamer");
  });

  it("vermeldt bij een pakket met kachel dat de verdeling nog gecontroleerd wordt", () => {
    const r = plan({ heat: "nee" });
    expect(r.voorstel?.toestellen.some((t) => t.naam.includes("TEH"))).toBe(true);
    expect(r.voorstel?.verdelingOpen).toContain("gescheiden plaatsing");
    expect(r.voorstel?.bouwlagen).toEqual([]);
  });

  it("stuurt een werf boven de bovengrens naar droging op maat", () => {
    const r = plan({ area: 301 });
    expect(r.opMaat).toBe(true);
    expect(r.voorstel).toBeNull();
    expect(r.waarom).toContain("droogplan op maat");
    expect(plan({ area: 300 }).opMaat).toBe(false);
  });
});

describe("toestellen per bouwlaag", () => {
  it("geeft elke bouwlaag eigen toestellen", () => {
    // Een droger op het gelijkvloers droogt de verdieping niet.
    const r = plan({ area: 160, levels: [{ name: "Gelijkvloers", rooms: 3 }, { name: "+1", rooms: 3 }] });
    expect(r.voorstel?.bouwlagen).toHaveLength(2);
    for (const laag of r.voorstel?.bouwlagen ?? []) {
      expect(laag.ventilatoren, laag.naam + " zonder ventilator").toBeGreaterThanOrEqual(1);
    }
  });

  it("dekt de toestellen samen het volume van de droogzone", () => {
    const r = plan({ area: 200 });
    const g = r.uitkomst.g;
    const gekozen = r.uitkomst.business ?? r.uitkomst.extended;
    const bereik = (gekozen?.items ?? [])
      .filter((e) => e.d.kind === "droger")
      .reduce((v, e) => v + e.n * (e.d.volume as number), 0);
    expect(bereik).toBeGreaterThanOrEqual(g.volume as number);
  });
});

describe("de ventilatornorm", () => {
  const g = (area: number, rooms: number[]) =>
    packageGeometry({ ...STANDAARD_INVOER, area, levels: rooms.map((n, i) => ({ name: i ? "+" + i : "Gelijkvloers", rooms: n })) }, vloot());

  it("rekent één referentieventilator per 50 m² en per anderhalve ruimte", () => {
    const s = { ...STANDAARD_INVOER, area: 100, levels: [{ name: "Gelijkvloers", rooms: 3 }] };
    // 100 m² op één laag: de oppervlakteregel vraagt er twee, de kamerregel ook.
    expect(fanLevelTargets(s, g(100, [3]))).toEqual([2]);
    // Zes ruimtes op één laag: ceil(6 / 1,5) = 4.
    expect(fanLevelTargets({ ...s, levels: [{ name: "Gelijkvloers", rooms: 6 }] }, g(100, [6]))).toEqual([4]);
  });

  it("vraagt minstens één ventilator per bouwlaag, ook bij één ruimte", () => {
    const s = { ...STANDAARD_INVOER, area: 20, levels: [{ name: "Gelijkvloers", rooms: 1 }, { name: "+1", rooms: 1 }] };
    expect(fanLevelTargets(s, g(20, [1, 1]))).toEqual([1, 1]);
    expect(fanCount(s, g(20, [1, 1]))).toBe(2);
  });
});

describe("de huurtermijn en de prijs", () => {
  it("rondt de eerste periode af op hele weken, maar laat hoogstens drie losse dagen staan", () => {
    expect(bookedDays(1)).toBe(7);
    expect(bookedDays(7)).toBe(7);
    expect(bookedDays(8)).toBe(8);
    expect(bookedDays(10)).toBe(10);
    expect(bookedDays(11)).toBe(14);
    expect(bookedDays(36)).toBe(36);
    expect(bookedDays(39)).toBe(42);
  });

  it("rekent de huur uit de gepubliceerde dagtarieven maal de aangerekende dagen", () => {
    const r = plan({ area: 100, cd: 6 });
    const gekozen = r.uitkomst.business ?? r.uitkomst.extended;
    const dagprijs = (gekozen?.items ?? []).reduce((v, e) => v + e.n * (e.d.cost as number), 0);
    expect(r.voorstel?.huur).toBeCloseTo(dagprijs * (r.voorstel?.huurdagen as number), 6);
  });

  it("levert bij een onverwarmde werf een kachel mee die de droging bekort", () => {
    const koud = plan({ heat: "nee" });
    const warm = plan({ heat: "ja" });
    expect(koud.voorstel?.droogdagen as number).toBeLessThan(warm.voorstel?.droogdagen as number);
  });
});

describe("de pakketkeuze", () => {
  const kandidaat = (rent: number, days: number, units = 1) => ({
    key: { total: rent, revenue: rent, access: 0, fuelCost: 0, contribution: null, margin: null, eligible: true, days, nF: 1, rent, units },
    count: 0,
  });

  it("neemt de goedkoopste huur als basis", () => {
    const keuze = selectCustomerPackage(STANDAARD_INVOER, [kandidaat(1000, 20), kandidaat(800, 30)]);
    expect(keuze?.cheapest.key.rent).toBe(800);
    expect(keuze?.policy.ceiling).toBe(880);
  });

  it("laat een snellere opstelling winnen binnen de premie van 10%", () => {
    // € 850 voor 15 dagen tegenover € 800 voor 30: binnen de grens, en per dag
    // goedkoper, dus die wint.
    const keuze = selectCustomerPackage(STANDAARD_INVOER, [kandidaat(800, 30), kandidaat(850, 15)]);
    expect(keuze?.best.key.rent).toBe(850);
    expect(keuze?.best.key.days).toBe(15);
  });

  it("laat een snellere opstelling buiten de premie niet winnen", () => {
    const keuze = selectCustomerPackage(STANDAARD_INVOER, [kandidaat(800, 30), kandidaat(900, 15)]);
    expect(keuze?.best.key.rent).toBe(800);
  });

  it("weigert een voorstel met meer dan drie kachels", () => {
    const veel = { ...kandidaat(500, 10), count: 4 };
    expect(selectCustomerPackage(STANDAARD_INVOER, [veel])).toBeNull();
    expect(selectCustomerPackage(STANDAARD_INVOER, [{ ...veel, count: 3 }])?.best.key.rent).toBe(500);
  });
});

describe("wat alleen Vernast ziet", () => {
  it("draagt de technische raming en de reservatieduur", () => {
    const r = plan({ area: 100 });
    expect(r.intern.technischeRaming?.dagen).toBeGreaterThan(0);
    // De reservatie loopt tien procent langer dan de aangerekende huur.
    expect(r.intern.reservatieDagen).toBe(Math.ceil((r.voorstel?.huurdagen as number) * 1.1));
  });

  it("meldt dat de verwarming bevestigd moet worden zodra ze niet vaststaat", () => {
    expect(plan({ heat: "ja" }).intern.verwarmingBevestigen).toBe(false);
    expect(plan({ heat: "nee" }).intern.verwarmingBevestigen).toBe(true);
  });

  it("noemt de isolatie-aanname achter het warmteverlies", () => {
    expect(plan({ jobType: "new" }).intern.warmteAanname).toContain("nieuwbouw");
    expect(plan({ jobType: "existing" }).intern.warmteAanname).toContain("bestaande woning");
    expect(plan({}).intern.warmteAanname).toContain("onbekend");
  });
});

describe("het voorstel aan de klant", () => {
  it("zegt erbij dat de vloerder of schilder zelf controleert", () => {
    const r = plan({});
    expect(r.voorstel?.vrijgave).toContain("geeft geen vrijgave");
  });

  it("toont per laag de grenswaarde en de wachttijd van de afwerking", () => {
    const r = droogplan({ net: "two", work: "both", floorGoal: "tegel", wallGoal: "verf" });
    const regels = r.uitkomst.ls.map((l) => l.side);
    expect(regels).toEqual(["floor", "wall"]);
  });
});
