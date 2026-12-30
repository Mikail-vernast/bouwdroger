import { describe, expect, it } from "vitest";
import { TARIEVEN } from "@/data/tarieven";
import { FLEET, PORTAAL_PRODUCT, vloot } from "@/lib/droogplan";

/**
 * De fiches komen uit het droogplan-gereedschap, de bedragen uit het portaal.
 * Zodra die twee iets anders zeggen hoort dát hier te breken, en niet stil een
 * andere prijs op de site te zetten dan in de offerte staat.
 */
describe("de vloot van het droogplan", () => {
  it("rekent met de dagtarieven die het portaal publiceert", () => {
    const products = TARIEVEN.products as unknown as Record<string, { day: number }>;
    for (const [id, key] of Object.entries(PORTAAL_PRODUCT)) {
      const toestel = vloot().find((d) => d.id === id);
      expect(toestel, id + " staat niet in de vloot").toBeTruthy();
      expect(toestel?.cost, "dagtarief van " + id).toBe(products[key].day);
    }
  });

  it("loopt gelijk met de fiches uit het gereedschap", () => {
    // Loopt een tarief in het portaal vooruit op het gereedschap, dan faalt deze
    // test. Werk dan eerst het gereedschap bij: dat is de bron van de berekening.
    for (const [id] of Object.entries(PORTAAL_PRODUCT)) {
      const fiche = FLEET.find((d) => d.id === id);
      const gebruikt = vloot().find((d) => d.id === id);
      expect(gebruikt?.cost, "tarief van " + id + " week af van de fiche").toBe(fiche?.cost);
    }
  });

  it("koppelt de TEH-kachels bewust niet aan de TEddH-reeks van het portaal", () => {
    // Twee verschillende toestellen. Een koppeling zou het tarief van een kachel
    // op dat van een ander model zetten.
    expect(PORTAAL_PRODUCT.heat33).toBeUndefined();
    expect(PORTAAL_PRODUCT.heat25).toBeUndefined();
    expect(vloot().find((d) => d.id === "heat33")?.cost).toBe(4);
  });

  it("draagt per bouwdroger het ruimtebereik waarop de toestelkeuze steunt", () => {
    // De twee ECO-drogers horen hier bij. Ze stonden er niet in toen deze test
    // geschreven werd en braken hem dus zodra ze in de vloot kwamen -- terwijl ze
    // er bewust in zitten: ze dragen hun eigen fiche (`origin`) en staan op
    // `ecoPending`, omdat het portaal ze nog niet publiceert. Dat laatste is ook
    // waarom `PORTAAL_PRODUCT` ze niet koppelt; hun tarief blijft dat van de fiche.
    const bereik = Object.fromEntries(vloot().filter((d) => d.kind === "droger").map((d) => [d.id, d.volume]));
    expect(bereik).toEqual({ boost: 225, perf: 450, ult: 735, eco170: 230, eco380: 500 });
  });
});
