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

  it("plays a roof on the attic, or on the first floor when only that is wet", () => {
    expect(wsScene("dak", [])).toEqual({ verdieping: 2, lagen: 3, kelder: false });
    expect(wsScene("dak", ["verdieping"])).toEqual({ verdieping: 1, lagen: 3, kelder: false });
    expect(wsScene("dak", ["zolder", "verdieping"]).verdieping).toBe(2);
  });

  it("keeps the house as high whatever is ticked: the attic is always there", () => {
    expect(wsScene("lek", ["gelijkvloers"]).lagen).toBe(3);
    expect(wsScene("lek", ["zolder"]).lagen).toBe(3);
  });
});

import { STROOM, deurTussen, route, waterKaart, grenzen, grootteVan, hoofdKamer, lekKamerVoor, natteKamers, stroomPad } from "@/components/simulator/waterschade/plaatsing";
import type { Opening } from "@/huis3d/woning";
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

  it("lets the water flow from the source through the doors into the next wet rooms", () => {
    const deur = (as: "x" | "z", vast: number, van: number, tot: number): Opening => ({ verdieping: 1, as, vast, van, tot, soort: "deur", kant: 1 });
    // bad | s1 share the wall x = 3 (a door at z 1..2); s1 above s2 share z = 3 (a door at x 4..5)
    const openingen = [deur("z", 3, 1, 2), deur("x", 3, 4, 5)];
    expect(deurTussen(bad, s1, openingen)).toEqual([3, 1.5, 0.5]);
    expect(deurTussen(bad, s2, openingen)).toBeNull();
    const pad = stroomPad([bad, s1, s2], openingen);
    expect(pad.map((p) => [p.kamer.id, p.van?.id ?? null, p.start])).toEqual([["bad", null, 0], ["s1", "bad", STROOM.volgende], ["s2", "s1", 2 * STROOM.volgende]]);
    // s2 comes in through the door from s1; s1 has doors to both the bathroom and s2.
    expect(pad[2].in).toEqual([4.5, 3]);
    expect(pad[1].deuren).toHaveLength(2);
  });

  it("only floods rooms the water can walk to, across the hall if needed", () => {
    const deur = (as: "x" | "z", vast: number, van: number, tot: number): Opening => ({ verdieping: 1, as, vast, van, tot, soort: "deur", kant: 1 });
    // bad opens onto the hall (z = 3), the hall onto s2 (x = 3); s1 borders bad but has no door to it.
    const openingen = [deur("x", 3, 1, 2), deur("z", 3, 3.5, 4.5)];
    const op = [bad, s1, gang, s2];
    expect(natteKamers(bad, op, "twee", null, null, openingen).map((x) => x.id)).toEqual(["bad", "s2"]);
    expect(route(bad, s2, op, openingen)?.map((x) => x.kamer.id)).toEqual(["gang"]);
    expect(route(bad, s1, op, openingen)).toBeNull();
    const pad = stroomPad([bad, s2], openingen, op);
    expect(pad[1].gangen.map((g) => g.kamer.id)).toEqual(["gang"]);
    expect(pad[1].in).toEqual([3, 4]);
  });

  it("counts the hall before a room further on for extinguishing water", () => {
    const deur = (as: "x" | "z", vast: number, van: number, tot: number): Opening => ({ verdieping: 1, as, vast, van, tot, soort: "deur", kant: 1 });
    const openingen = [deur("x", 3, 1, 2), deur("z", 3, 3.5, 4.5)];
    const op = [bad, s1, gang, s2];
    // A leak crosses the hall to the next room; the fire brigade's water stops in the hall first.
    expect(natteKamers(bad, op, "twee", null, null, openingen).map((x) => x.id)).toEqual(["bad", "s2"]);
    expect(natteKamers(bad, op, "twee", null, null, openingen, true).map((x) => x.id)).toEqual(["bad", "gang"]);
    expect(natteKamers(bad, op, "meer", null, 3, openingen, true).map((x) => x.id)).toEqual(["bad", "gang", "s2"]);
  });

  it("lets one body of water walk through the doors, never through a wall", () => {
    const deur = (as: "x" | "z", vast: number, van: number, tot: number): Opening => ({ verdieping: 1, as, vast, van, tot, soort: "deur", kant: 1 });
    const openingen = [deur("x", 3, 1, 2), deur("z", 3, 3.5, 4.5)];
    const op = [bad, s1, gang, s2];
    const kaart = waterKaart({ alle: op, natte: [bad, s2], openingen, w: 7, l: 7, bron: [1.5, 1.5], sporen: [{ van: [1.5, 3], naar: [3, 4] }] });
    const at = (x: number, z: number) => kaart.afstand[Math.floor(z / kaart.cel) * kaart.nx + Math.floor(x / kaart.cel)];
    // s1 borders the bathroom but stays dry; s2 is wet, reached round by the hall.
    expect(at(5, 1.5)).toBe(Infinity);
    expect(at(5, 5)).toBeGreaterThan(Math.hypot(5 - 1.5, 5 - 1.5));
    expect(Number.isFinite(at(5, 5))).toBe(true);
    // Only a trickle across the hall: its far corner stays dry.
    expect(at(0.2, 4.8)).toBe(Infinity);
    expect(kaart.perKamer.get("s2")![0]).toBeGreaterThan(kaart.perKamer.get("bad")![1] - 1);
  });

  it("takes the room nearest the m² per room once the visitor sets the slider", () => {
    const v = (naam: string, x: number, w: number, l: number): Kamer => ({ id: naam, naam, verdieping: 0, x, z: 0, w, l });
    const keuken = v("Keuken", 0, 4, 4), leef = v("Leefruimte", 4, 5, 6), slaap = v("Bureau", 9, 3, 3);
    const beneden = [keuken, leef, slaap];
    // 16 m² (keuken) vs 30 m² (leefruimte): sliding past the middle moves the damage.
    expect(hoofdKamer(beneden, 15)?.naam).toBe("Keuken");
    expect(hoofdKamer(beneden, 28)?.naam).toBe("Leefruimte");
    expect(hoofdKamer(beneden, 8)?.naam).toBe("Bureau");
  });
});

describe("natteKamers with a source room from an earlier plan", () => {
  it("counts the source room once, also when it is an equal copy", () => {
    const kamers = [
      { id: "1-0", naam: "Badkamer", verdieping: 1, x: 0, z: 0, w: 3, l: 4, soort: "kamer" as const },
      { id: "1-1", naam: "Slaapkamer", verdieping: 1, x: 3, z: 0, w: 4, l: 4, soort: "kamer" as const },
    ];
    const kopie = { ...kamers[0] };
    const uit = natteKamers(kopie, kamers, "meer", null, 2);
    expect(uit.map((k) => k.id)).toEqual(["1-0", "1-1"]);
    expect(natteKamers(kopie, kamers, "verdieping").map((k) => k.id)).toEqual(["1-0", "1-1"]);
  });
});
