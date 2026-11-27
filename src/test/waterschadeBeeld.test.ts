import { describe, expect, it } from "vitest";
import { waterschadeBeeld, wsToestellen, wsVerdieping, type WsInvoer } from "@/components/simulator/waterschadeBeeld";
import { KELDER } from "@/huis3d/kelder";
import { planVoor, standaardProgramma, WONING } from "@/lib/droogSimulator";

const W = WONING.halfopen.w, L = WONING.halfopen.l;
const plan = planVoor("halfopen", 2, "zadeldak", [standaardProgramma("halfopen", 0, 2, "zadeldak", W), standaardProgramma("halfopen", 1, 2, "zadeldak", W)], W);

const leeg: WsInvoer["a"] = { oorzaak: null, waterStaat: null, plekken: [], ruimtes: null, nat: [], sinds: null, schimmel: false };
const invoer = (a: Partial<WsInvoer["a"]>, extra: Partial<WsInvoer> = {}): WsInvoer => ({
  a: { ...leeg, ...a }, scherm: 0, film: "pompen", lagen: 2, kamers: plan.kamers, openingen: plan.openingen, ramen: plan.ramen, trappen: plan.trappen, w: W, l: L, ...extra,
});

describe("waterschadeBeeld", () => {
  it("toont regen buiten en houdt het huis dicht zolang alleen de oorzaak gekozen is", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "dak" }));
    expect(b.fase).toBe("oorzaak");
    expect(b.open).toBeNull();
    expect(b.regen).toBe(true);
  });

  it("opent bij een lek meteen het gelijkvloers, met een spuitende leiding onder de badkamer erboven", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "lek" }));
    expect(b.open).toBe(0);
    expect(b.leiding?.spuit).toBe(true);
    const bad = plan.kamers.find((k) => k.verdieping === 1 && /badkamer/i.test(k.naam))!;
    expect(b.leiding!.x).toBeGreaterThan(bad.x - 1);
    expect(b.leiding!.x).toBeLessThan(bad.x + bad.w + 1);
    // De leiding staat tegen een muur; de plas begint een meter de kamer in.
    expect(b.bron.z).toBeCloseTo(b.leiding!.z + 1, 5);
  });

  it("stopt bij een lek zonder staand water het spuiten en de plas, maar de vloer blijft nat", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "lek", waterStaat: "nee" }));
    expect(b.leiding?.spuit).toBe(false);
    expect(b.plas).toBe(false);
    expect(b.druppels).toBe(false);
    expect(b.vloer).toBe(true);
    expect(waterschadeBeeld(invoer({ oorzaak: "lek", waterStaat: "ja" })).leiding?.spuit).toBe(true);
  });

  it("zet de leiding tegen de achtermuur van een kamer, niet in een gang", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "lek" }));
    const k = plan.kamers.find((kk) => kk.verdieping === 0 && b.leiding!.x >= kk.x && b.leiding!.x <= kk.x + kk.w && Math.abs(b.leiding!.z - kk.z) < 0.1);
    expect(k?.naam).not.toMatch(/gang|hal|overloop|trap/i);
  });

  it("toont bij regen eerst het gat in het dak, en gaat daarna binnen verder onder dat gat", () => {
    const buiten = waterschadeBeeld(invoer({ oorzaak: "dak" }));
    expect(buiten.dakGat?.giet).toBe(true);
    expect(buiten.open).toBeNull();
    const binnen = waterschadeBeeld(invoer({ oorzaak: "dak" }, { binnen: true }));
    expect(binnen.open).toBe(1);
    expect(binnen.bron).toEqual({ x: binnen.dakGat!.x, z: binnen.dakGat!.z });
    expect(binnen.druppels).toBe(true);
  });

  it("laat bij een overstroming het water binnen onder de voordeur door komen", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "overstroming" }, { binnen: true }));
    expect(b.open).toBe(0);
    expect(b.instroom).not.toBeNull();
    expect(b.peil).toBeGreaterThan(0.1);
    expect(b.vloed).toBe(true);
  });

  it("opent bij bluswater de uitgebrande kamer achter het raam, met roet en zonder straal", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "bluswater" }, { binnen: true }));
    expect(b.open).toBe(0);
    expect(b.brand).toBe(false);
    expect(b.roet).toBe(true);
    expect(b.brandRaam).not.toBeNull();
    expect(b.bron.x).toBeCloseTo(b.brandRaam!.x, 5);
  });

  it("laat bij een overstroming het water rond de woning stijgen, en opent bij staand water", () => {
    expect(waterschadeBeeld(invoer({ oorzaak: "overstroming" })).vloed).toBe(true);
    const staat = waterschadeBeeld(invoer({ oorzaak: "overstroming", waterStaat: "ja" }));
    expect(staat.open).toBe(0);
    expect(staat.peil).toBeGreaterThan(0.1);
  });

  it("laat bij een overstroming zonder staand water het water zakken en de regen stoppen", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "overstroming", waterStaat: "nee" }, { binnen: true }));
    expect(b.regen).toBe(false);
    expect(b.vloed).toBe(false);
    expect(b.instroom).toBeNull();
    expect(b.peil).toBe(0);
    expect(b.vloer).toBe(true);
  });

  it("toont de kelder als die bij een overstroming nat is, met het hoogste peil", () => {
    expect(wsVerdieping({ oorzaak: "overstroming", plekken: ["gelijkvloers", "kelder"] }, 2)).toBe(KELDER);
    const b = waterschadeBeeld(invoer({ oorzaak: "overstroming", waterStaat: "ja", plekken: ["kelder"] }, { scherm: 1 }));
    expect(b.open).toBe(KELDER);
    expect(b.peil).toBeGreaterThan(0.3);
  });

  it("toont de laatst aangeklikte verdieping, met druppels als het erboven ook nat is", () => {
    expect(wsVerdieping({ oorzaak: "lek", plekken: ["verdieping", "gelijkvloers"] }, 2)).toBe(0);
    const b = waterschadeBeeld(invoer({ oorzaak: "lek", plekken: ["verdieping", "gelijkvloers"] }, { scherm: 1 }));
    expect(b.open).toBe(0);
    expect(b.druppels).toBe(true);
  });

  it("toont bij regen vanaf 'waar is het nat' de verdieping zelf, niet meer het dak met het gat", () => {
    const oorzaak = waterschadeBeeld(invoer({ oorzaak: "dak" }, { binnen: true }));
    const schade = waterschadeBeeld(invoer({ oorzaak: "dak", plekken: ["verdieping"] }, { scherm: 1, binnen: true }));
    expect(schade.dakGat).toBeNull();
    expect(schade.open).toBe(1);
    // Dezelfde kamer als onder het gat, maar verder van de doorgesneden gevels.
    expect(Math.abs(schade.bron.x - oorzaak.bron.x)).toBeLessThan(2);
  });

  it("kiest de natte verdieping, ook als er maar één aangevinkt is", () => {
    expect(wsVerdieping({ oorzaak: "lek", plekken: ["gelijkvloers", "verdieping"] }, 2)).toBe(1);
    expect(wsVerdieping({ oorzaak: "dak", plekken: ["zolder"] }, 3)).toBe(2);
  });

  it("speelt bij adres en contact de oplossing: zonder staand water geen pomp", () => {
    const met = waterschadeBeeld(invoer({ oorzaak: "lek", waterStaat: "ja", plekken: ["gelijkvloers"] }, { scherm: 2, film: "pompen" }));
    expect(met.fase).toBe("pompen");
    const zonder = waterschadeBeeld(invoer({ oorzaak: "lek", waterStaat: "nee", plekken: ["gelijkvloers"] }, { scherm: 2, film: "pompen" }));
    expect(zonder.fase).toBe("plaatsen");
    expect(zonder.regen).toBe(false);
  });

  it("zet de pomp in een kamer en niet op de overloop of in de gang", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "dak", waterStaat: "ja", plekken: ["verdieping"] }, { scherm: 2 }));
    const k = plan.kamers.find((kk) => kk.verdieping === 1 && b.pomp.x >= kk.x && b.pomp.x <= kk.x + kk.w && b.pomp.z >= kk.z && b.pomp.z <= kk.z + kk.l);
    expect(k?.naam).not.toMatch(/gang|hal|overloop|trap/i);
    expect(b.slang).not.toBeNull();
  });

  it("staat na het versturen weer dicht en droog", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "bluswater", plekken: ["gelijkvloers"] }, { scherm: 4 }));
    expect(b.fase).toBe("klaar");
    expect(b.open).toBeNull();
    expect(b.brand).toBe(false);
  });
});

describe("wsToestellen", () => {
  it("zet drogers en ventilatoren alleen op de natte verdieping", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "lek", plekken: ["gelijkvloers"], ruimtes: "2-3" }, { scherm: 2 }));
    const p = wsToestellen(b, "2-3", plan.kamers, plan.trappen, W, L);
    expect(p.length).toBeGreaterThan(1);
    const verd = new Map(plan.kamers.map((k) => [k.id, k.verdieping]));
    expect(p.every((pp) => verd.get(pp.kamer) === 0)).toBe(true);
    expect(p.some((pp) => pp.k === "medium")).toBe(true);
  });

  it("plaatst in de kelder op de kelderkamer", () => {
    const b = waterschadeBeeld(invoer({ oorzaak: "overstroming", plekken: ["kelder"], ruimtes: "1" }, { scherm: 2 }));
    const p = wsToestellen(b, "1", plan.kamers, plan.trappen, W, L);
    expect(p.length).toBeGreaterThan(0);
    expect(p.every((pp) => pp.kamer === "kelder")).toBe(true);
  });
});
