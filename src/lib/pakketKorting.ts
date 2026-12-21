/**
 * De pakketkorting: wat een vast pakket goedkoper is dan dezelfde toestellen
 * los gehuurd voor dezelfde termijn.
 *
 * Sinds de pakketten het droogplan volgen (Droogplan 35.51, december 2026)
 * draagt hun dagprijs een staffelkorting op het aantal toestellen — tot 30%.
 * Zonder vermelding leek een pakket van € 1.338,75 gewoon de prijs, en zag niemand
 * dat dezelfde toestellen los € 1.785 kosten. De korting wordt daarom getoond.
 *
 * Het bedrag "vóór korting" is bewust geen bijgehouden getal en geen
 * teruggerekend percentage: het is de echte losse huur aan de weekprijzen van
 * `weekprijs`, waartegen iedereen dezelfde toestellen kan huren. Een
 * referentieprijs die niemand ooit betaalt, mag op een prijsaanduiding niet
 * staan. Daarom ook geen korting zodra één toestel geen weekprijs heeft:
 * dan bestaat er geen losse prijs om tegen af te zetten.
 *
 * Eigen module en niet in `vastPakket.ts`: `afhalen.ts` importeert
 * `verhuur.ts`, dat op zijn beurt `vastPakket.ts` importeert — een cyclus die
 * bij de prerender pas opvalt.
 */
import type { Package } from "../data/packages.js";
import type { DeviceKey } from "../data/verhuur.js";
import { weekprijs } from "./afhalen.js";
import { packageItems, packageTotal, packageWeeks } from "./vastPakket.js";

/**
 * Welk los toestel bij een pakketsleutel hoort. Dezelfde modellen als in de
 * pakketfiche (TTK-170, TTK-350, TTV-4500); kachels zijn in een pakket altijd
 * optie en tellen dus niet mee.
 */
const LOS_TOESTEL: Record<DeviceKey, string | null> = {
  small: "ttk170",
  medium: "ttk350",
  axiaal: "ttv4500",
  kachel: null,
};

export interface PakketKorting {
  /** Dezelfde toestellen los gehuurd voor de pakkettermijn, excl. btw. */
  los: number;
  /** Het verschil met de pakketprijs, excl. btw. */
  korting: number;
  /** Afgerond op een heel procent. */
  procent: number;
}

const rond = (n: number) => Math.round(n * 100) / 100;

/** De pakketkorting, of `null` als het pakket niet goedkoper is dan losse huur. */
export function pakketKorting(pkg: Package): PakketKorting | null {
  const dagen = packageWeeks(pkg) * 7;
  let los = 0;
  for (const { k, q } of packageItems(pkg)) {
    const sleutel = LOS_TOESTEL[k];
    const prijs = sleutel ? weekprijs(sleutel, dagen) : null;
    if (prijs === null) return null;
    los += prijs * q;
  }
  los = rond(los);
  const korting = rond(los - packageTotal(pkg));
  // Minder dan een euro is afronding, geen korting om mee uit te pakken.
  if (korting < 1) return null;
  return { los, korting, procent: Math.round((korting / los) * 100) };
}
