import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TARIEVEN } from "@/data/tarieven";

const PAD = "pakketten-droogplan.json";

/**
 * Bewaakt de lijst die `npm run pakketten` oplevert, niet de berekening zelf —
 * die staat in de andere droogplan-tests. Hier gaat het om wat er naar het
 * portaal zou gaan: dekt de lijst elk verkocht pakket, en klopt de prijs met de
 * gepubliceerde dagtarieven?
 */
const lijst = existsSync(PAD) ? JSON.parse(readFileSync(PAD, "utf8")) : null;
const maybe = lijst ? describe : describe.skip;

maybe("de herrekende pakkettenlijst", () => {
  const rijen = lijst.pakketten as {
    id: string;
    soort: string;
    nieuw: { dagen: number; droogdagen: number; prijs: number; dagprijs: number; toestellen: { name: string; count: number }[]; standaard: boolean } | null;
  }[];

  it("dekt elk verkocht pakket behalve waterschade", () => {
    const verkocht = TARIEVEN.fixed.map((p) => p.id);
    const berekend = new Set(rijen.map((r) => r.id));
    const ontbreekt = verkocht.filter((id) => !berekend.has(id) && !id.startsWith("waterschade-"));
    expect(ontbreekt, "niet herrekend: " + ontbreekt.join(", ")).toEqual([]);
    // Waterschade hoort er bewust niet bij: de kern kent die werksoort niet.
    expect(verkocht.filter((id) => id.startsWith("waterschade-")).length).toBe(8);
  });

  it("levert voor elk pakket toestellen en een termijn", () => {
    for (const r of rijen) {
      expect(r.nieuw, r.id + " zonder voorstel").not.toBeNull();
      expect(r.nieuw?.toestellen.length, r.id + " zonder toestellen").toBeGreaterThan(0);
      expect(r.nieuw?.dagen, r.id + " zonder termijn").toBeGreaterThan(0);
      expect(r.nieuw?.droogdagen).toBeLessThanOrEqual(r.nieuw?.dagen as number);
    }
  });

  it("rekent de prijs uit de gepubliceerde dagtarieven", () => {
    const dagtarief: Record<string, number> = {
      Boost: TARIEVEN.products.ttk170.day,
      Performance: TARIEVEN.products.ttk350.day,
      Ultimate: TARIEVEN.products.ttk650.day,
      Highflow: TARIEVEN.products.ttv4500.day,
      Turboflow: TARIEVEN.products.radiaal2250.day,
    };
    for (const r of rijen) {
      const perDag = (r.nieuw as { toestellen: { name: string; count: number }[] }).toestellen.reduce(
        (som, e) => som + e.count * dagtarief[e.name],
        0
      );
      expect(r.nieuw?.prijs, r.id).toBeCloseTo(perDag * (r.nieuw as { dagen: number }).dagen, 6);
      expect(r.nieuw?.dagprijs, r.id + " dagprijs").toBeCloseTo(perDag, 2);
    }
  });

  it("geeft een dikkere laag nooit een kortere termijn", () => {
    // Binnen dezelfde werksoort en oppervlakte hoort meer water meer tijd te
    // vragen. Een omkering wijst op een fout in de aannames, niet op fysica.
    const per = new Map<string, { dikte: number; dagen: number }[]>();
    for (const r of rijen) {
      if (!r.nieuw) continue;
      const m = /^(chape|pleister)-(\d+)-(\d+)$/.exec(r.id);
      if (!m) continue;
      const sleutel = m[1] + "-" + m[2];
      (per.get(sleutel) ?? per.set(sleutel, []).get(sleutel))?.push({ dikte: Number(m[3]), dagen: r.nieuw.dagen });
    }
    for (const [sleutel, reeks] of per) {
      reeks.sort((a, b) => a.dikte - b.dikte);
      for (let i = 1; i < reeks.length; i++) {
        expect(reeks[i].dagen, sleutel + ": " + reeks[i].dikte + " cm korter dan " + reeks[i - 1].dikte + " cm").toBeGreaterThanOrEqual(
          reeks[i - 1].dagen
        );
      }
    }
  });

  it("schrijft de aannames erbij, zodat de lijst navolgbaar is", () => {
    expect(lijst.aannames).toMatchObject({ height: 2.6, wallGoal: "verf", floorGoal: "tegel", under: "nee", heat: "ja", net: "two" });
  });
});
