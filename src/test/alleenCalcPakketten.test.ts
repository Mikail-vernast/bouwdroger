import { describe, expect, it, vi } from "vitest";

/*
  De site zonder één vast pakket (keuze Brent 07-12-2026: alle 64 uit), met
  alle calculator-pakketten actief. Dan zijn de calculator-pakketten de
  catalogus: maten, diktes, droogtijden en elke boeking komen eruit.
*/
vi.mock("../data/tarieven", async (orig) => {
  const echt = (await orig()) as { TARIEVEN: Record<string, unknown> };
  return { TARIEVEN: { ...echt.TARIEVEN, fixed: [] } };
});
vi.mock("../data/calcPakketten.data", async () => {
  const { maakCalcPakketten } = await import("../lib/calcPakketten");
  // Niet uit packages.ts importeren: die importeert deze module zelf (kringverwijzing → hangt).
  const CALC_KOLOMMEN = ["id", "title", "workType", "sqm", "chapeCm", "pleisterCm", "heated",
    "boost", "performance", "fans", "heaters", "heaterTemp", "rentalDays", "exactDays",
    "rhStart", "pricePerDay", "totalPrice", "powerKw", "waterL", "energyKwh", "image"] as const;
  const { pakketten } = maakCalcPakketten({
    w2: { small: 80, medium: 105, axiaal: 44, kachel: 35 },
    stock: { ttk170: 14, ttk350: 9, ttv4500: 14 },
  });
  return {
    CALC_PAKKETTEN: pakketten.map((p) =>
      CALC_KOLOMMEN.map((k) => (p as unknown as Record<string, string | number | boolean | null>)[k] ?? null)),
  };
});

import {
  alleenCalculatorPakketten, findPackage, getAllPackages, getFixedPackages, packageSizes, packageThicknesses,
} from "../data/packages";
import { droogtermijnen, termijnZonderDikte } from "../lib/droogtijden";
import { simResultaat, type SimAnswers } from "../lib/droogSimulator";
import { bookingSummary, EMPTY_OPTIONS } from "../lib/booking";
import { packageFor } from "../lib/vastPakket";
import { configToQuery, parseConfig, SIZE_VALUES, CD_VALUES, PD_VALUES } from "../lib/verhuur";

const BASIS: SimAnswers = {
  woning: "rijwoning", verdiepingen: 2, dak: "zadeldak", size: "140",
  wat: "chape", pd: "2", cd: "6", fase: "afwerking" as SimAnswers["fase"], verwarmt: true,
};

describe("alleen calculator-pakketten (geen vaste)", () => {
  it("de calculator is de catalogus", () => {
    expect(getFixedPackages()).toHaveLength(0);
    expect(alleenCalculatorPakketten()).toBe(true);
    expect(getAllPackages()).toHaveLength(1292);
    expect(packageSizes()[0]).toBe(40);
    expect(packageSizes().at(-1)).toBe(400);
    expect(packageThicknesses("chape")).toEqual([3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8]);
    expect(packageThicknesses("pleister")).toEqual([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]);
    expect(SIZE_VALUES).toContain("400");
    expect(CD_VALUES).toContain("5.5");
    expect(PD_VALUES).toContain("0.5");
    expect(findPackage(140, "chape", 6)).toBeUndefined();
  });

  it("een gewone link zonder pkg krijgt het calculator-pakket, verwarmd volgt heat", () => {
    const verwarmd = parseConfig(new URLSearchParams({ wat: "chape", size: "140", cd: "6", heat: "0" }));
    expect(verwarmd.pkg).toBe("calc-chape-140m2-c60-verwarmd");
    expect(packageFor(verwarmd)?.source).toBe("calc");
    const koud = parseConfig(new URLSearchParams({ wat: "pleister", size: "200", pd: "1.5", heat: "1" }));
    expect(koud.pkg).toBe("calc-pleister-200m2-p15-onverwarmd");
    // en terug naar een query en weer in: hetzelfde pakket
    expect(parseConfig(new URLSearchParams(configToQuery(koud))).pkg).toBe(koud.pkg);
  });

  it("boeking en simulator rekenen met het calculator-pakket", () => {
    const c = parseConfig(new URLSearchParams({ wat: "beide", size: "300", cd: "6", pd: "2", heat: "0" }));
    const p = packageFor(c)!;
    expect(p.id).toBe("calc-beide-300m2-c60-p20-verwarmd");
    const s = bookingSummary(c, EMPTY_OPTIONS);
    expect(s.days).toBe(p.rentalDays);
    const r = simResultaat(BASIS)!;
    expect(r).not.toBeNull();
  });

  it("waterschade heeft geen pakket meer — nooit stil een ander", () => {
    const w = parseConfig(new URLSearchParams({ wat: "waterschade", size: "140" }));
    expect(w.pkg).toBeUndefined();
    expect(packageFor(w)).toBeNull();
    expect(termijnZonderDikte("waterschade")).toBeNull();
  });

  it("droogtijden komen uit de verwarmde calculator-pakketten", () => {
    const chape = droogtermijnen("chape");
    expect(chape.map((r) => r.dikte)).toEqual(packageThicknesses("chape"));
    for (const r of chape) {
      expect(Number.isFinite(r.min) && Number.isFinite(r.max)).toBe(true);
      expect(r.min).toBeGreaterThan(0);
      expect(r.max).toBeGreaterThanOrEqual(r.min);
    }
    // dikker drogen duurt nooit korter
    for (let i = 1; i < chape.length; i++) expect(chape[i].max).toBeGreaterThanOrEqual(chape[i - 1].max);
    expect(termijnZonderDikte("beide")).not.toBeNull();
  });
});
