import { describe, expect, it } from "vitest";
import {
  AFWERKINGEN,
  AFWERKING_ROUTE,
  RESTVOCHT_DOEL,
  VERWARMINGEN,
  beoordeel,
  droogdoelNaarQuery,
  droogdoelNotitie,
  droogdoelUitQuery,
  verwarmingTelt,
} from "../lib/droogdoel";
import { normalizeOptions } from "../lib/booking";
import { simResultaat, type SimAnswers } from "../lib/droogSimulator";

/*
  Calculator V3: afwerking, vier verwarmingen en de beoordeling van het plan.
  De ID's (F07, R02, …) verwijzen naar de testmatrix in de opdracht.
*/

describe("de keuzes zelf", () => {
  it("kent precies zes afwerkingen en vier verwarmingen, in de volgorde van de kaarten (F06, F09)", () => {
    expect(AFWERKINGEN).toEqual(["ceramic_tiles", "parquet", "laminate", "pvc_vinyl", "resin_floor", "other_unknown"]);
    expect(VERWARMINGEN).toEqual(["radiators", "underfloor", "electric", "none"]);
  });

  it("verzint geen restvochtgrenzen: zolang Vernast er geen valideerde, staan ze leeg", () => {
    for (const a of AFWERKINGEN) expect(RESTVOCHT_DOEL[a]).toBeNull();
  });
});

describe("telt de bestaande verwarming mee?", () => {
  it("radiatoren en elektrische verwarming tellen: geen kachels nodig (R03)", () => {
    expect(verwarmingTelt("radiators", true)).toBe(true);
    expect(verwarmingTelt("electric", false)).toBe(true);
  });

  it("vloerverwarming onder een natte chape telt niet als warmtebron (R02)", () => {
    expect(verwarmingTelt("underfloor", true)).toBe(false);
  });

  it("vloerverwarming bij alleen pleisterwerk telt wel", () => {
    expect(verwarmingTelt("underfloor", false)).toBe(true);
  });

  it("zonder verwarming, of zonder antwoord, komen de kachels mee (R08)", () => {
    expect(verwarmingTelt("none", false)).toBe(false);
    expect(verwarmingTelt(null, true)).toBe(false);
  });
});

describe("de beoordeling van het plan", () => {
  it("de gewone route blijft boekbaar zonder technische controle", () => {
    expect(beoordeel({ chapeNat: true, afwerking: "ceramic_tiles", verwarming: "radiators" }).status).toBe("klaar");
    expect(beoordeel({ chapeNat: false, afwerking: null, verwarming: "none" }).status).toBe("klaar");
  });

  it("'Andere / nog onbekend' valt niet stil terug op tegels maar vraagt een controle (F07)", () => {
    expect(AFWERKING_ROUTE.other_unknown).toBe("controle");
    const b = beoordeel({ chapeNat: true, afwerking: "other_unknown", verwarming: "none" });
    expect(b.status).toBe("controle");
    expect(b.redenen).toContain("afwerking_onbekend");
  });

  it("een achtergebleven afwerking telt niet zodra er geen chape meer gedroogd wordt (F08)", () => {
    expect(beoordeel({ chapeNat: false, afwerking: "other_unknown", verwarming: "none" }).status).toBe("klaar");
  });

  it("elektrische verwarming: haar onbekende last is geen nul (R04, R05)", () => {
    const b = beoordeel({ chapeNat: false, afwerking: null, verwarming: "electric" });
    expect(b.status).toBe("controle");
    expect(b.redenen).toEqual(["elektrische_last_onbekend"]);
    // Ze verwarmt wel, dus er komen geen kachels bovenop: geen dubbele warmte.
    expect(b.verwarmt).toBe(true);
  });
});

describe("de keuze verandert het pakket echt", () => {
  const basis: SimAnswers = {
    woning: "halfopen", verdiepingen: 2, dak: "zadeldak", size: "140", wat: "chape", pd: "2", cd: "6", fase: "chape", verwarmt: true,
  };

  it("zonder bruikbare verwarming komen de kachels uit de catalogus mee (P01)", () => {
    const met = simResultaat({ ...basis, verwarmt: verwarmingTelt("radiators", true) });
    const zonder = simResultaat({ ...basis, verwarmt: verwarmingTelt("underfloor", true) });
    expect(met?.items.some((it) => it.k === "kachel")).toBe(false);
    expect(zonder?.items.some((it) => it.k === "kachel")).toBe(true);
    expect((zonder?.prijs ?? 0)).toBeGreaterThan(met?.prijs ?? 0);
  });
});

describe("meereizen naar pakket, boeking en portaal", () => {
  it("de query gaat heen en terug zonder iets te verliezen", () => {
    const d = { afwerking: "parquet", verwarming: "radiators" } as const;
    expect(droogdoelUitQuery(new URLSearchParams(droogdoelNaarQuery(d).slice(1)))).toEqual(d);
  });

  it("een oude link met alleen heat=1 levert geen verzonnen verwarming of afwerking op (P04)", () => {
    expect(droogdoelUitQuery(new URLSearchParams("size=140&wat=chape&cd=6&heat=1"))).toEqual({
      afwerking: null, verwarming: null,
    });
  });

  it("de boeking laat alleen geldige waarden door", () => {
    expect(normalizeOptions({ droogdoel: { afwerking: "marmer", verwarming: "kolen" } }).droogdoel).toBeUndefined();
    expect(normalizeOptions({ droogdoel: { afwerking: "laminate", verwarming: "kolen" } }).droogdoel).toEqual({
      afwerking: "laminate", verwarming: null,
    });
    expect(normalizeOptions({}).droogdoel).toBeUndefined();
  });

  it("schrijft voor het portaal een leesbare regel", () => {
    expect(droogdoelNotitie({ afwerking: "pvc_vinyl", verwarming: "electric" })).toBe(
      "Vloerafwerking: PVC / vinyl · Verwarming: elektrische verwarming",
    );
    expect(droogdoelNotitie({ afwerking: null, verwarming: "none" })).toBe("Verwarming: geen verwarming");
  });
});
