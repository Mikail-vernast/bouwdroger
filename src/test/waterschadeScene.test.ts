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

import { grenzen, natteKamers } from "@/components/simulator/waterschade/plaatsing";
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
    expect(natteKamers(bad, alle, "1").map((x) => x.id)).toEqual(["bad"]);
    expect(natteKamers(bad, alle, "2-3").map((x) => x.id)).toEqual(["bad", "s1", "s2"]);
    expect(natteKamers(bad, alle, "4+").map((x) => x.id).sort()).toEqual(["bad", "gang", "s1", "s2"]);
  });
});
