import { describe, expect, it } from "vitest";
import { bereken, type Catalogus, type Woning } from "../lib/pakketbouwer";
import referentie from "./fixtures/calc2-referentie.json";

/* Catalogus zoals calc2.js hem op 04-12-2026 las (tarieven v94). */
const CAT: Catalogus = { w2: { small: 80, medium: 105, axiaal: 44, kachel: 35 }, stock: { ttk170: 14, ttk350: 9, ttv4500: 14 } };

describe("pakketbouwer = Calculator 2.0", () => {
  it.each(referentie.cases.map((c, i) => [i, c] as const))("geval %i geeft dezelfde uitkomst als calc2.js", (_i, c) => {
    const r = bereken(c.woning as Woning, CAT);
    expect(r.water).toBeCloseTo(c.water, 6);
    expect(r.nV).toBe(c.nV);
    if (!c.beste) { expect(r.beste).toBeNull(); return; }
    const b = r.beste!;
    expect(b.n).toEqual(c.beste.n);
    expect(b.h.k).toBe(c.beste.h);
    expect(b.h.nK).toBe(c.beste.nK);
    expect(b.dagen).toBe(c.beste.dagen);
    expect(b.exact).toBeCloseTo(c.beste.exact, 9);
    expect(b.dagprijs).toBeCloseTo(c.beste.dagprijs, 9);
    expect(b.totaal).toBeCloseTo(c.beste.totaal, 9);
    expect(b.kw).toBeCloseTo(c.beste.kw, 9);
  });
});

import { maakCalcPakketten, rasterPunten, woningVoor } from "../lib/calcPakketten";

describe("calculator-pakketten (raster)", () => {
  const { pakketten, zonder } = maakCalcPakketten(CAT);

  it("rekent elk rasterpunt door tot een pakket met een uniek calc-id", () => {
    expect(zonder).toEqual([]);
    expect(pakketten).toHaveLength(rasterPunten().length);
    expect(new Set(pakketten.map((p) => p.id)).size).toBe(pakketten.length);
    expect(pakketten.every((p) => p.id.startsWith("calc-"))).toBe(true);
  });

  it("zet 1 ventilator per 50 m², minstens 1 per verdieping", () => {
    for (const p of pakketten) {
      const verd = woningVoor({ werk: p.workType, sqm: p.sqm, cd: p.chapeCm, pd: p.pleisterCm, verwarmd: p.heated }).verd;
      expect(p.fans).toBe(Math.max(verd, Math.ceil(p.sqm / 50)));
    }
  });

  it("past op 80 % van een woningaansluiting van 40 A en rekent dagprijs × dagen", () => {
    for (const p of pakketten) {
      expect(p.powerKw).toBeLessThanOrEqual(9.2 * 0.8 + 1e-9);
      /* exactDays staat op 2 decimalen, rentalDays is het onafgeronde getal naar boven. */
      expect(p.rentalDays).toBeGreaterThanOrEqual(p.exactDays - 0.005);
      expect(p.rentalDays - 1).toBeLessThan(p.exactDays + 0.005);
      expect(Math.abs(p.totalPrice - p.pricePerDay * p.rentalDays)).toBeLessThan(0.5 + 0.005 * p.rentalDays);
    }
  });

  it("300 m² chape+pleister: 6 ventilatoren laten ruimte voor een Performance", () => {
    const p = pakketten.find((x) => x.id === "calc-beide-300m2-c60-p20-verwarmd")!;
    expect([p.boost, p.performance, p.fans, p.rentalDays]).toEqual([7, 1, 6, 54]);
  });
});
