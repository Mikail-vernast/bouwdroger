import { describe, expect, it } from "vitest";
import { PLEKKEN_VOOR, kanOp, passend, verdiepingVan, wsScene } from "@/components/simulator/waterschadeScene";

describe("waterschadeScene", () => {
  it("a flood only fits below, a roof only at the top, fire water not in the cellar", () => {
    expect(PLEKKEN_VOOR.overstroming).toEqual(["kelder", "gelijkvloers"]);
    expect(kanOp("dak", "gelijkvloers")).toBe(false);
    expect(kanOp("bluswater", "kelder")).toBe(false);
    expect(kanOp("lek", "zolder")).toBe(true);
    expect(kanOp(null, "kelder")).toBe(true);
  });

  it("drops the storeys that no longer fit when the cause changes, keeping the order", () => {
    expect(passend("overstroming", ["zolder", "kelder", "verdieping", "gelijkvloers"])).toEqual(["kelder", "gelijkvloers"]);
  });

  it("numbers storeys as the house does: cellar -1, attic on top", () => {
    expect(verdiepingVan("kelder", 2)).toBe(-1);
    expect(verdiepingVan("zolder", 3)).toBe(2);
  });

  it("plays on the storey ticked last", () => {
    expect(wsScene("lek", ["gelijkvloers", "zolder"])).toEqual({ verdieping: 2, lagen: 3, kelder: false });
    expect(wsScene("lek", ["zolder", "kelder"])).toEqual({ verdieping: -1, lagen: 3, kelder: true });
  });

  it("falls back to the cause's own storey without a fitting tick", () => {
    expect(wsScene("lek", [], 1).verdieping).toBe(1);
    expect(wsScene("overstroming", ["zolder"]).verdieping).toBe(0);
  });

  it("keeps a roof under the roof", () => {
    expect(wsScene("dak", ["verdieping"])).toEqual({ verdieping: 1, lagen: 2, kelder: false });
    expect(wsScene("dak", ["zolder", "verdieping"]).verdieping).toBe(2);
  });
});

import { grenzen, grootteVan, hoofdKamer, lekKamerVoor, natteKamers } from "@/components/simulator/waterschade/plaatsing";
import type { Kamer } from "@/huis3d/woning";

describe("natteKamers", () => {
  const k = (id: string, x: number, z: number, w: number, l: number, soort?: Kamer["soort"]): Kamer => ({ id, naam: id, verdieping: 1, x, z, w, l, soort });
  // bad | slaap1 in a row at the back; overloop and slaap2 in front
  const bad = k("bad", 0, 0, 3, 3), s1 = k("s1", 3, 0, 4, 3), gang = k("gang", 0, 3, 3, 2, "circulatie"), s2 = k("s2", 3, 3, 4, 4);
  const alle = [bad, s1, gang, s2, { ...k("elders", 0, 0, 9, 9), verdieping: 0 }];

  it("sees which rooms share a wall", () => {
    expect(grenzen(bad, s1)).toBe(true);
    expect(grenzen(bad, s2)).toBe(false);
  });

  it("spreads to the rooms next door, rooms before the landing, on the same storey only", () => {
    expect(natteKamers(bad, alle, "een").map((x) => x.id)).toEqual(["bad"]);
    expect(natteKamers(bad, alle, "twee").map((x) => x.id)).toEqual(["bad", "s1"]);
    expect(natteKamers(bad, alle, "meer").map((x) => x.id)).toEqual(["bad", "s1", "s2"]);
    expect(natteKamers(bad, alle, "verdieping").map((x) => x.id).sort()).toEqual(["bad", "gang", "s1", "s2"]);
  });

  it("prefers the size the visitor gave when the water spreads", () => {
    // From the landing: a small room (the bathroom) before a medium one.
    expect(natteKamers(gang, alle, "twee", "klein").map((x) => x.id)).toEqual(["gang", "bad"]);
    expect(natteKamers(gang, alle, "twee", "middel").map((x) => x.id)).toEqual(["gang", "s2"]);
  });

  it("sorts rooms into the form's size classes", () => {
    expect(grootteVan(bad)).toBe("klein");
    expect(grootteVan(s2)).toBe("middel");
    expect(grootteVan(k("leef", 0, 0, 6, 5))).toBe("groot");
  });

  it("starts a leak in a wet room of the size asked, else any room of that size", () => {
    const keuken = { ...k("Keuken", 7, 0, 4, 4), naam: "Keuken" }, badk = { ...bad, naam: "Badkamer" };
    expect(lekKamerVoor([badk, keuken, s1], "klein")?.naam).toBe("Badkamer");
    expect(lekKamerVoor([badk, keuken, s1], "middel")?.naam).toBe("Keuken");
    expect(lekKamerVoor([badk, keuken, s1], "groot")?.naam).toBe("Keuken");
  });

  it("puts the damage where it shows: living room or kitchen, never the toilet or the hall", () => {
    const v = (naam: string, x: number, w: number, l: number, soort?: Kamer["soort"]): Kamer => ({ id: naam, naam, verdieping: 0, x, z: 0, w, l, soort });
    const toilet = v("Toilet", 0, 1, 1.6), hal = v("Hal", 1, 2, 4, "circulatie"), keuken = v("Keuken", 3, 4, 4), leef = v("Leefruimte", 7, 5, 6);
    const beneden = [toilet, hal, keuken, leef];
    expect(hoofdKamer(beneden, null)?.naam).toBe("Leefruimte");
    expect(hoofdKamer(beneden, "klein")?.naam).toBe("Keuken");
    expect(hoofdKamer(beneden, "groot")?.naam).toBe("Leefruimte");
    expect(lekKamerVoor(beneden, "klein")?.naam).toBe("Keuken");
    // Two rooms: the kitchen joins the living room, even with the hall in between.
    expect(natteKamers(leef, beneden, "twee").map((x) => x.naam)).toEqual(["Leefruimte", "Keuken"]);
  });
});
