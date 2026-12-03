import { describe, expect, it } from "vitest";
import { overlapt, type Kamer } from "@/huis3d/woning";
import { MAX_TOESTELLEN, droogplan } from "@/components/simulator/waterschade/droogplan";

const kamer = (id: string, naam: string, x: number, z: number, w: number, l: number, soort: Kamer["soort"] = "kamer"): Kamer =>
  ({ id, naam, verdieping: 1, x, z, w, l, soort });

const slaap = kamer("1-0", "Slaapkamer", 0, 0, 4, 4);
const groot = kamer("1-1", "Slaapkamer", 4, 0, 5, 4.5);
const hal = kamer("1-2", "Overloop", 0, 4, 9, 1.5, "circulatie");

describe("droogplan", () => {
  it("zet een droger in elke natte kamer, een grote vanaf 20 m², en geen in de overloop", () => {
    const p = droogplan({ kamers: [slaap, groot, hal], nat: ["vloer"], water: false, trappen: [], bezet: [], bron: slaap });
    const drogers = p.toestellen.filter((t) => t.k !== "axiaal");
    expect(drogers.map((t) => t.kamer).sort()).toEqual(["1-0", "1-1"]);
    expect(drogers.find((t) => t.kamer === "1-1")?.k).toBe("medium");
    expect(drogers.find((t) => t.kamer === "1-0")?.k).toBe("small");
    expect(p.toestellen.some((t) => t.kamer === "1-2")).toBe(false);
    expect(p.telling).toEqual({ drogers: 2, ventilatoren: 2, pomp: false });
  });

  it("geen ventilator als alleen het plafond nat is, en een pomp zolang er water staat", () => {
    const p = droogplan({ kamers: [slaap], nat: ["plafond"], water: true, trappen: [], bezet: [], bron: slaap });
    expect(p.telling).toEqual({ drogers: 1, ventilatoren: 0, pomp: true });
    expect(p.pomp?.kamer).toBe("1-0");
  });

  it("zet niets op de meubels en niets op elkaar", () => {
    const bed = { x0: 0.5, x1: 3.5, z0: 0.5, z1: 3 };
    const p = droogplan({ kamers: [slaap], nat: ["vloer"], water: true, trappen: [], bezet: [bed], bron: slaap });
    const vak = (x: number, z: number, r: number) => ({ x0: x - r, x1: x + r, z0: z - r, z1: z + r });
    const alle = [...p.toestellen.map((t) => vak(t.x, t.z, 0.3)), ...(p.pomp ? [vak(p.pomp.x, p.pomp.z, 0.25)] : [])];
    for (const v of alle) expect(overlapt(v, bed)).toBe(false);
    for (let i = 0; i < alle.length; i++) for (let j = i + 1; j < alle.length; j++) expect(overlapt(alle[i], alle[j])).toBe(false);
  });

  it("nooit meer dan acht toestellen", () => {
    const veel = Array.from({ length: 6 }, (_, i) => kamer(`1-${i}`, "Slaapkamer", i * 3, 0, 3, 4));
    const p = droogplan({ kamers: veel, nat: ["vloer", "muren"], water: false, trappen: [], bezet: [], bron: veel[0] });
    expect(p.toestellen.length).toBeLessThanOrEqual(MAX_TOESTELLEN);
    expect(p.telling.drogers).toBe(6);
  });

  it("op een open zolder met een plas: de toestellen in de plas, niet midden op de droge vloer", () => {
    const zolder = kamer("2-0", "Zolder", 0, 0, 10, 10);
    const kern = new Map([["2-0", { x0: 1, x1: 4, z0: 6, z1: 9 }]]);
    const p = droogplan({ kamers: [zolder], nat: ["vloer"], water: true, trappen: [], bezet: [], bron: zolder, kern, bronPunt: [2.5, 7.5] });
    for (const t of p.toestellen) {
      expect(t.x).toBeGreaterThan(0.5);
      expect(t.x).toBeLessThan(4.5);
      expect(t.z).toBeGreaterThan(5.5);
    }
    expect(Math.hypot(p.pomp!.x - 2.5, p.pomp!.z - 7.5)).toBeLessThan(1.5);
  });
});

describe("droogplan: één ventilator per kamer", () => {
  it("ook in de badkamer, en nooit twee in dezelfde kamer", () => {
    const bad = kamer("1-3", "Badkamer", 9, 0, 2.5, 3);
    const p = droogplan({ kamers: [groot, bad], nat: ["vloer", "muren"], water: false, trappen: [], bezet: [], bron: bad });
    const fans = p.toestellen.filter((t) => t.k === "axiaal").map((t) => t.kamer).sort();
    expect(fans).toEqual(["1-1", "1-3"]);
  });
});
