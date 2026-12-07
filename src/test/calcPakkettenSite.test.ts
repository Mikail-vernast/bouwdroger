import { describe, expect, it, vi } from "vitest";

/*
  De site met actieve calculator-pakketten. Het databestand is in de repo leeg
  (niets actief); hier vullen we het met de pakketten zoals de generator ze maakt
  voor 40, 140 en 300 m², in dezelfde kolomvolgorde als fetch-tarieven.mjs.
*/
vi.mock("../data/calcPakketten.data", async () => {
  const { maakCalcPakketten } = await import("../lib/calcPakketten");
  const { pakketten } = maakCalcPakketten({
    w2: { small: 80, medium: 105, axiaal: 44, kachel: 35 },
    stock: { ttk170: 14, ttk350: 9, ttv4500: 14 },
  });
  const KOLOMMEN = ["id", "title", "workType", "sqm", "chapeCm", "pleisterCm", "heated",
    "boost", "performance", "fans", "heaters", "heaterTemp", "rentalDays", "exactDays",
    "rhStart", "pricePerDay", "totalPrice", "powerKw", "waterL", "energyKwh", "image"] as const;
  return {
    CALC_PAKKETTEN: pakketten
      .filter((p) => [40, 140, 300].includes(p.sqm))
      .map((p) => KOLOMMEN.map((k) => (p as unknown as Record<string, string | number | boolean | null>)[k])),
  };
});

import {
  CALC_KOLOMMEN, calcPakketUitRij, findCalcPackage, packageMetaTitle, findPackage, getAllPackages, getCalcPackages,
  getFixedPackages, getPackageById, packageSizes, packageThicknesses,
} from "../data/packages";
import { packageMetaTitleFr, pakketInTaal } from "../data/packages.fr";
import { packageMetaTitleEn } from "../data/packages.en";
import { bookingSummary, EMPTY_OPTIONS } from "../lib/booking";
import { simResultaat, type SimAnswers } from "../lib/droogSimulator";
import { bookingPrice } from "../lib/orderIntake";
import { packageFor } from "../lib/vastPakket";
import {
  baseItems, configDays, configPrice, configToQuery, configVoorCalc, metCalcPakket,
  packageTitle, parseConfig, type PackageConfig,
} from "../lib/verhuur";

const BASIS: SimAnswers = {
  woning: "rijwoning", verdiepingen: 2, dak: "zadeldak", size: "140",
  wat: "beide", pd: "2", cd: "6", fase: "afwerking" as SimAnswers["fase"], verwarmt: true,
};

describe("calculator-pakketten naast de vaste", () => {
  it("de kolomvolgorde van packages.ts is die van fetch-tarieven.mjs", async () => {
    const { readFileSync } = await import("node:fs");
    const script = readFileSync("scripts/fetch-tarieven.mjs", "utf8");
    const lijst = /const KOLOMMEN = \[([\s\S]*?)\];/.exec(script)![1].match(/"(\w+)"/g)!.map((s) => s.slice(1, -1));
    expect(lijst).toEqual([...CALC_KOLOMMEN]);
  });

  it("laat de vaste catalogus ongemoeid", () => {
    expect(getCalcPackages().length).toBeGreaterThan(100);
    expect(getFixedPackages().every((p) => p.source !== "calc")).toBe(true);
    expect(getAllPackages()).toHaveLength(getFixedPackages().length + getCalcPackages().length);
    // maten en diktes komen alleen uit de vaste catalogus
    expect(packageSizes()).toEqual([40, 60, 100, 140, 180, 220, 260, 300]);
    expect(packageThicknesses("chape")).toEqual([5, 6, 7]);
    // findPackage geeft nooit een calculator-pakket
    expect(findPackage(140, "chape", 6)?.id).toBe("chape-140-6");
    expect(packageFor({ size: "140", wat: "chape", pd: "2", cd: "6", heat: false, weeks: 2 })?.id).toBe("chape-140-6");
  });

  it("een onbekend of vast id via pkg geeft nooit stil een ander pakket", () => {
    expect(packageFor({ size: "140", wat: "chape", pd: "2", cd: "6", heat: false, weeks: 2, pkg: "chape-140-6" })).toBeNull();
    expect(packageFor({ size: "140", wat: "chape", pd: "2", cd: "6", heat: false, weeks: 2, pkg: "calc-bestaat-niet" })).toBeNull();
    const c = parseConfig(new URLSearchParams("pkg=calc-bestaat-niet&size=140&wat=chape&cd=6"));
    expect(c.pkg).toBeUndefined();
    expect(packageFor(c)?.id).toBe("chape-140-6");
  });

  it("parseConfig neemt maat, diktes en verwarming uit het pakket, niet uit de query", () => {
    const p = findCalcPackage(140, "chape", 5.5, null, false)!;
    const c = parseConfig(new URLSearchParams(`pkg=${p.id}&size=40&wat=pleister&cd=7&heat=0`));
    expect(c).toMatchObject({ pkg: p.id, size: "140", wat: "chape", cd: "5.5", heat: true });
    expect(parseConfig(new URLSearchParams(configToQuery(c)))).toEqual(c);
  });
});

describe("simulator → pakket → boeking → order", () => {
  it("de simulator kiest het calculator-pakket voor de woning", () => {
    const r = simResultaat(BASIS)!;
    const p = findCalcPackage(140, "beide", 6, 2, true)!;
    expect(r.config.pkg).toBe(p.id);
    expect(r.dagen).toBe(p.rentalDays);
    expect(r.prijs).toBe(p.totalPrice);
  });

  it("onverwarmde woning → het onverwarmde pakket, met zijn eigen kachels en zonder extra", () => {
    const r = simResultaat({ ...BASIS, verwarmt: false })!;
    const p = findCalcPackage(140, "beide", 6, 2, false)!;
    expect(r.config.pkg).toBe(p.id);
    const kachels = r.items.find((it) => it.k === "kachel")?.q ?? 0;
    expect(kachels).toBe(p.equipment.find((e) => e.type === "kachel")?.count ?? 0);
  });

  it("waterschade blijft op het vaste pakket", () => {
    const vast: PackageConfig = { size: "140", wat: "waterschade", pd: "2", cd: "6", heat: false, weeks: 2 };
    expect(metCalcPakket(vast, true)).toBe(vast);
  });

  it("de boeking rekent in dagen: huurperiode, pakketregel en condenspompen", () => {
    const p = findCalcPackage(300, "chape", 8, null, false)!;
    expect(p.rentalDays! % 7).not.toBe(0);
    const c = configVoorCalc(p);
    expect(configDays(c)).toBe(p.rentalDays);
    const s = bookingSummary(c, { ...EMPTY_OPTIONS, pumps: 1 });
    expect(s.days).toBe(p.rentalDays);
    expect(s.base).toBe(p.totalPrice);
    const pomp = s.lines.find((l) => l.l.includes("condenspomp"))!;
    expect(pomp.l).toContain(`${p.rentalDays} dagen`);
  });

  it("een extra toestel kost dagprijs × dagen (w2 ÷ 14), geen weekfactor", () => {
    const p = findCalcPackage(140, "chape", 6, null, true)!;
    const c = configVoorCalc(p);
    const items = baseItems(c).map((it) => (it.k === "axiaal" ? { ...it, q: it.q + 1 } : it));
    expect(configPrice(c, items)).toBeCloseTo(p.totalPrice! + (44 / 14) * p.rentalDays!, 2);
  });

  it("de order (api/order) rekent hetzelfde totaal als de checkout", () => {
    const p = findCalcPackage(140, "pleister", null, 1.5, true)!;
    const dryers = p.equipment.filter((e) => e.type === "bouwdroger").reduce((n, e) => n + e.count, 0);
    const fans = p.equipment.find((e) => e.type === "ventilator")?.count ?? 0;
    expect(bookingPrice({ package_tier: p.id, equipment_drogers: dryers, equipment_ventilatoren: fans, duration_days: p.rentalDays }))
      .toBe(p.totalPrice);
  });

  it("de Stripe-productnaam komt uit het pakket en noemt de dagen", () => {
    const p = getPackageById("calc-chape-140m2-c55-onverwarmd")!;
    expect(packageTitle(configVoorCalc(p))).toBe(`${p.title} – ${p.rentalDays} dagen`);
  });
});

describe("vertaling", () => {
  it("vertaalt de titels van de calculator-pakketten", () => {
    const p = getPackageById("calc-beide-140m2-c60-p20-verwarmd")!;
    expect(p.title).toBe("Gebouw tot 140 m², chape 6 cm en pleisterwerk 2 cm, verwarmd");
    expect(pakketInTaal(p, "en").title).toBe("Building up to 140 m², 6 cm screed and 2 cm plaster, heated");
    expect(pakketInTaal(p, "fr").title).toBe("Bâtiment jusqu'à 140 m², chape de 6 cm et plafonnage de 2 cm, chauffé");
    const q = getPackageById("calc-chape-140m2-c55-onverwarmd")!;
    expect(pakketInTaal(q, "en").title).toBe("Building up to 140 m², 5.5 cm screed, unheated");
    expect(pakketInTaal(q, "en").description).not.toBe(q.description);
  });

  it("elk calculator-pakket heeft een eigen paginatitel, in elke taal", () => {
    const calc = getCalcPackages();
    for (const titel of [
      (p: (typeof calc)[number]) => packageMetaTitle(p),
      (p: (typeof calc)[number]) => packageMetaTitleEn(pakketInTaal(p, "en")),
      (p: (typeof calc)[number]) => packageMetaTitleFr(pakketInTaal(p, "fr")),
    ]) expect(new Set(calc.map(titel)).size).toBe(calc.length);
  });
});

describe("foto's", () => {
  it("de pakketfoto komt uit de kolom image, zoals bij de vaste pakketten", () => {
    const rij = CALC_KOLOMMEN.map((k) => (k === "image" ? "https://voorbeeld.test/calc-b2-p1-v3-k0.jpg" : null));
    const zonder = CALC_KOLOMMEN.map(() => null);
    expect(calcPakketUitRij(rij).images).toEqual(["https://voorbeeld.test/calc-b2-p1-v3-k0.jpg"]);
    expect(calcPakketUitRij(zonder).images).toEqual([]);
  });
});
