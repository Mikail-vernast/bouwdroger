import { describe, expect, test } from "vitest";
import { EXTRAS, PUMP } from "@/data/verhuur";
import {
  maxPumps,
  normalizeExtras,
  parseSelection,
  pickupSummary,
  pickupTotals,
} from "@/lib/afhalen";
import { afhaalOrder } from "@/lib/orderIntake";

/**
 * De extra's van /verhuur/machines/boeking: condenspomp, vochtrapport en
 * werfstroomkast.
 *
 * Wat hier bewaakt wordt is de prijsregel van deze repo: het bedrag op het
 * scherm en het bedrag bij Stripe komen uit dezelfde functie, en de browser
 * mag er niets aan toevoegen. `afhaalOrder` is de allowlist tussen die twee.
 */
const DROGERS = parseSelection("ttk170:2");
const RAPPORT = EXTRAS.find((x) => x.k === "rapport")!;
const STROOM = EXTRAS.find((x) => x.k === "stroom")!;

describe("extra's bij een afhaalorder", () => {
  test("rekent de condenspomp per toestel per dag", () => {
    const zonder = pickupSummary(DROGERS, 14);
    const met = pickupSummary(DROGERS, 14, { pumps: 2, keuzes: [] });
    expect(met.extrasNet - zonder.extrasNet).toBe(2 * PUMP.price * 14);
    expect(met.net - zonder.net).toBe(2 * PUMP.price * 14);
  });

  test("meer pompen dan bouwdrogers kan niet", () => {
    expect(maxPumps(DROGERS)).toBe(2);
    // Een ventilator vangt geen condenswater op en telt dus niet mee.
    expect(maxPumps(parseSelection("ttv4500:3"))).toBe(0);
    const met = pickupSummary(DROGERS, 7, { pumps: 9, keuzes: [] });
    expect(met.extrasNet).toBe(2 * PUMP.price * 7);
  });

  test("het vochtrapport is eenmalig, de werfstroomkast per begonnen week", () => {
    const tien = pickupSummary(DROGERS, 10, { pumps: 0, keuzes: ["rapport", "stroom"] });
    // Tien dagen is twee begonnen weken: een halve week stroomkast bestaat niet.
    expect(tien.extrasNet).toBe(RAPPORT.price + STROOM.price * 2);
    const twintigacht = pickupSummary(DROGERS, 28, { pumps: 0, keuzes: ["rapport"] });
    expect(twintigacht.extrasNet).toBe(RAPPORT.price);
  });

  test("de langhuurkorting gaat niet over de extra's", () => {
    const met = pickupSummary(DROGERS, 28, { pumps: 0, keuzes: ["rapport"] });
    const zonder = pickupSummary(DROGERS, 28);
    // Dezelfde korting op de huur; het rapport komt er onverkort bovenop.
    expect(met.longStay).toBe(zonder.longStay);
    expect(met.net).toBe(zonder.net + RAPPORT.price);
  });

  test("een verzonnen extra valt stil weg", () => {
    expect(normalizeExtras({ pumps: 1, keuzes: ["rapport", "gratis-ferrari"] })).toEqual({
      pumps: 1,
      keuzes: ["rapport"],
    });
    expect(normalizeExtras({ pumps: -3, keuzes: "nee" })).toEqual({ pumps: 0, keuzes: [] });
  });

  test("de server herrekent de extra's uit de order, niet uit een meegestuurd bedrag", () => {
    const order = afhaalOrder({
      lines: "ttk170:2",
      days: 14,
      extras: { pumps: 2, keuzes: ["rapport"] },
      // Wat een afzender hier ook bij zet, het telt niet mee.
      total: 1,
      extrasNet: 9999,
    } as Record<string, unknown>);
    expect(order.extras).toEqual({ pumps: 2, keuzes: ["rapport"] });
    expect(order.summary.extrasNet).toBe(2 * PUMP.price * 14 + RAPPORT.price);
  });
});

describe("gratis reserveren bij een afhaling", () => {
  const net = pickupSummary(DROGERS, 14).net;

  test("er staat niets vooruit, en het hele bedrag blijft openstaan", () => {
    const totals = pickupTotals(net, "afhaling", 0, true);
    expect(totals.payableGross).toBe(0);
    expect(totals.balance).toBe(totals.gross);
    // Geen onlinekorting: die hoort bij vooraf betalen.
    expect(totals.discount).toBe(0);
  });

  test("bij een levering blijft het voorschot staan", () => {
    const totals = pickupTotals(net, "afhaling", 40);
    expect(totals.payableGross).toBeGreaterThan(0);
    expect(totals.balance).toBe(Math.round((totals.gross - totals.payableGross) * 100) / 100);
  });

  test("volledig online betalen geeft de korting, ook op de extra's", () => {
    const metExtra = pickupSummary(DROGERS, 14, { pumps: 1, keuzes: [] }).net;
    const online = pickupTotals(metExtra, "online");
    const bij = pickupTotals(metExtra, "afhaling", 0, true);
    expect(online.discount).toBeGreaterThan(0);
    expect(online.gross).toBeLessThan(bij.gross);
  });
});
