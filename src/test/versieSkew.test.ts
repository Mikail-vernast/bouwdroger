import { beforeEach, describe, expect, it, vi } from "vitest";
import { herstelNaDeploy, isModuleLaadfout } from "../lib/versieSkew.js";

describe("isModuleLaadfout", () => {
  it("herkent de melding van elke browser", () => {
    const meldingen = [
      "Failed to fetch dynamically imported module: https://vernast-bouwdrogers.be/assets/VerhuurToestelPage-a1b2c3.js",
      "error loading dynamically imported module: https://vernast-bouwdrogers.be/assets/MachinesPage-d4e5.js",
      "Importing a module script failed.",
      "Unable to preload CSS for /assets/machines-f6a7.css",
    ];
    for (const m of meldingen) expect(isModuleLaadfout(new Error(m))).toBe(true);
  });

  it("laat een echte bug in de pagina met rust", () => {
    expect(isModuleLaadfout(new TypeError("Cannot read properties of null (reading 'useRef')"))).toBe(
      false
    );
    expect(isModuleLaadfout(null)).toBe(false);
    expect(isModuleLaadfout({ status: 404 })).toBe(false);
  });
});

describe("herstelNaDeploy", () => {
  beforeEach(() => sessionStorage.clear());

  it("herlaadt de pagina waar de chunk ontbrak", () => {
    const herlaad = vi.fn();
    expect(herstelNaDeploy("/verhuur/bouwdroger/50-liter", herlaad)).toBe(true);
    expect(herlaad).toHaveBeenCalledTimes(1);
  });

  it("doet dat hoogstens één keer per pad, zodat een stukke chunk geen lus wordt", () => {
    const herlaad = vi.fn();
    herstelNaDeploy("/verhuur/pakket", herlaad);
    expect(herstelNaDeploy("/verhuur/pakket", herlaad)).toBe(false);
    expect(herlaad).toHaveBeenCalledTimes(1);
  });

  it("houdt de paden uit elkaar", () => {
    const herlaad = vi.fn();
    herstelNaDeploy("/verhuur/pakket", herlaad);
    expect(herstelNaDeploy("/machines", herlaad)).toBe(true);
    expect(herlaad).toHaveBeenCalledTimes(2);
  });

  it("herlaadt niet wanneer er geen opslag is — een lus is dan niet uit te sluiten", () => {
    const herlaad = vi.fn();
    /*
      Het hele object vervangen en niet `setItem` bespioneren: jsdom zet
      `sessionStorage` achter een Proxy die de methode altijd van het prototype
      haalt, dus een spy op de instantie wordt nooit aangeroepen.
    */
    const echt = window.sessionStorage;
    Object.defineProperty(window, "sessionStorage", {
      configurable: true,
      value: {
        getItem: () => null,
        setItem: () => {
          throw new Error("geen opslag");
        },
      },
    });

    expect(herstelNaDeploy("/machines", herlaad)).toBe(false);
    expect(herlaad).not.toHaveBeenCalled();

    Object.defineProperty(window, "sessionStorage", { configurable: true, value: echt });
  });
});
