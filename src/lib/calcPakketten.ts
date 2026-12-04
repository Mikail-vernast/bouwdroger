/* ============================================================
   De calculator-pakketten: het vaste raster van woningen dat de
   pakketbouwer doorrekent tot verhuurbare pakketten.

   Raster (keuze Brent, 04-12-2026: "fijner raster", calculator
   ongewijzigd overgenomen):
     · oppervlakte 40–400 m² per 20 m²
     · chape (cementchape) 3–8 cm per halve cm
     · pleister (gipspleister) 0,5–4 cm per halve cm
     · chape + pleister: chape 4–8 cm × pleister 1–3 cm, per hele cm
     · met en zonder eigen verwarming
     · aansluiting: gemiddelde woning (40 A), de beginstand van de calculator
     · ventilatoren: 1 per 50 m², minstens 1 per verdieping — de enige
       afwijking van de calculator (zie woningVoor)
   De woning zelf volgt standaardWoning(): rijwoning, 2,6 m hoog,
   verdiepingen en ruimtes uit de oppervlakte, pleister-m² geschat.

   Waterschade zit er niet in: de calculator rekent met lagen (chape,
   pleister) en kent geen waterschade. Daarvoor blijven de vaste
   pakketten gelden.

   Deze pakketten staan náást bouwdroger_fixed_packages, nooit in de
   plaats ervan. Hun id begint altijd met "calc-".
   ============================================================ */

import {
  PAKKETBOUWER_VERSIE, STANDAARD_WONING, bereken, standaardWoning,
  type Catalogus, type Woning,
} from "./pakketbouwer.js";

export type CalcWerk = "chape" | "pleister" | "beide";

export interface CalcPakket {
  id: string;
  workType: CalcWerk;
  sqm: number;
  chapeCm: number | null;
  pleisterCm: number | null;
  /** Eigen verwarming van de woning staat aan (20 °C); anders ±12 °C. */
  heated: boolean;
  connection: "huis40";
  title: string;
  boost: number;
  performance: number;
  fans: number;
  heaters: number;
  /** Temperatuur waarop onze kachels stoken; null = geen kachels. */
  heaterTemp: number | null;
  /** Huurtermijn in dagen = exacte droogtijd naar boven afgerond. */
  rentalDays: number;
  exactDays: number;
  rhStart: number;
  /** Dagprijs op de cent. */
  pricePerDay: number;
  /** Pakketprijs op de euro, zoals de calculator hem toont (dagprijs × dagen, onafgerond, dan afgerond). */
  totalPrice: number;
  powerKw: number;
  waterL: number;
  energyKwh: number;
  engineVersion: string;
}

const stappen = (van: number, tot: number, stap: number) => {
  const uit: number[] = [];
  for (let i = 0; van + i * stap <= tot + 1e-9; i++) uit.push(Math.round((van + i * stap) * 10) / 10);
  return uit;
};

export const RASTER = {
  sqm: stappen(40, 400, 20),
  chape: stappen(3, 8, 0.5),
  pleister: stappen(0.5, 4, 0.5),
  beideChape: stappen(4, 8, 1),
  beidePleister: stappen(1, 3, 1),
  verwarmd: [true, false] as const,
};

/** cm → mm, voor een id zonder punt of komma: 5,5 cm → "c55". */
const mm = (cm: number) => String(Math.round(cm * 10));
const cmTekst = (cm: number) => String(cm).replace(".", ",");

export function calcPakketId(werk: CalcWerk, sqm: number, cd: number | null, pd: number | null, verwarmd: boolean): string {
  return ["calc", werk, `${sqm}m2`, cd != null ? `c${mm(cd)}` : null, pd != null ? `p${mm(pd)}` : null, verwarmd ? "verwarmd" : "onverwarmd"]
    .filter(Boolean).join("-");
}

export function calcPakketTitel(werk: CalcWerk, sqm: number, cd: number | null, pd: number | null, verwarmd: boolean): string {
  const lagen = werk === "chape" ? `chape ${cmTekst(cd!)} cm`
    : werk === "pleister" ? `pleisterwerk ${cmTekst(pd!)} cm`
    : `chape ${cmTekst(cd!)} cm en pleisterwerk ${cmTekst(pd!)} cm`;
  return `Gebouw tot ${sqm} m², ${lagen}, ${verwarmd ? "verwarmd" : "onverwarmd"}`;
}

export interface RasterPunt { werk: CalcWerk; sqm: number; cd: number | null; pd: number | null; verwarmd: boolean }

export function rasterPunten(): RasterPunt[] {
  const uit: RasterPunt[] = [];
  for (const sqm of RASTER.sqm)
    for (const verwarmd of RASTER.verwarmd) {
      for (const cd of RASTER.chape) uit.push({ werk: "chape", sqm, cd, pd: null, verwarmd });
      for (const pd of RASTER.pleister) uit.push({ werk: "pleister", sqm, cd: null, pd, verwarmd });
      for (const cd of RASTER.beideChape)
        for (const pd of RASTER.beidePleister) uit.push({ werk: "beide", sqm, cd, pd, verwarmd });
    }
  return uit;
}

export function woningVoor(p: RasterPunt): Woning {
  return {
    ...standaardWoning(p.sqm, STANDAARD_WONING),
    chape: p.cd != null ? "cement" : "geen",
    cd: p.cd ?? STANDAARD_WONING.cd,
    pleister: p.pd != null ? "gips" : "geen",
    pd: p.pd ?? STANDAARD_WONING.pd,
    cv: p.verwarmd ? 1 : 0,
    stroom: "huis40",
    /* Ventilatoren: 1 per 50 m², minstens 1 per verdieping (keuze Brent 04-12-2026),
       niet de ⅔ per ruimte van de calculator. In het model versnelt een ventilator de
       droging niet; extra exemplaren kostten alleen geld en stroom, en op 40 A soms
       een droger (300 m²: 12 i.p.v. 6 ventilatoren → 62 i.p.v. 54 dagen, € 1.235 duurder). */
    vent: "zuinig",
  };
}

/** Rekent één rasterpunt door tot een pakket; null als geen opstelling past. */
export function maakCalcPakket(p: RasterPunt, cat: Catalogus): CalcPakket | null {
  const r = bereken(woningVoor(p), cat);
  const b = r.beste;
  if (!b) return null;
  return {
    id: calcPakketId(p.werk, p.sqm, p.cd, p.pd, p.verwarmd),
    workType: p.werk,
    sqm: p.sqm,
    chapeCm: p.cd,
    pleisterCm: p.pd,
    heated: p.verwarmd,
    connection: "huis40",
    title: calcPakketTitel(p.werk, p.sqm, p.cd, p.pd, p.verwarmd),
    boost: b.n[0],
    performance: b.n[1],
    fans: b.nV,
    heaters: b.h.nK,
    heaterTemp: b.h.nK ? b.h.temp : null,
    rentalDays: b.dagen,
    exactDays: Math.round(b.exact * 100) / 100,
    rhStart: Math.round(b.rv * 10) / 10,
    pricePerDay: Math.round(b.dagprijs * 100) / 100,
    totalPrice: Math.round(b.totaal),
    powerKw: Math.round(b.kw * 100) / 100,
    waterL: Math.round(r.water),
    energyKwh: Math.round(b.kWh),
    engineVersion: PAKKETBOUWER_VERSIE,
  };
}

export function maakCalcPakketten(cat: Catalogus): { pakketten: CalcPakket[]; zonder: RasterPunt[] } {
  const pakketten: CalcPakket[] = [], zonder: RasterPunt[] = [];
  for (const p of rasterPunten()) {
    const k = maakCalcPakket(p, cat);
    if (k) pakketten.push(k); else zonder.push(p);
  }
  return { pakketten, zonder };
}
