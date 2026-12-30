import type { Dak, Fase, Woning } from "@/lib/droogSimulator";

/*
  Wanneer de simulator de vaste 3D-straat toont, en vanuit welke camera.

  Die straat is één vaste rijwoning (twee bouwlagen met een schuin dak, een ingericht
  gelijkvloers): ze volgt de keuzes van de bezoeker niet. Daarom alleen waar het beeld klopt
  met wat hij koos. In al de rest blijft het bestaande huis (IsoHouseAuto) staan, dat wel meebuigt.
*/
export type StraatStand = "straat" | "huis" | "binnen" | "woonkamer" | "keuken";

export interface StraatVraag {
  soort: string;
  woning: Woning;
  /** false zolang de bezoeker nog geen woningtype koos: `woning` is dan een standaard. */
  gekozen: boolean;
  nieuwbouw: boolean;
  lagen: number;
  dak: Dak;
  stap: number;
  bouwScherm: boolean;
  /** De bezoeker telt zijn kamers: die moet hij in het beeld terugzien. */
  toonPlan: boolean;
  fase: Fase | null;
  /** Hij vroeg in het droogplan zelf naar de plattegrond met de droogfilm. */
  plattegrond: boolean;
}

/** De camerastand, of null = het bestaande huis. */
export function straatStand(v: StraatVraag): StraatStand | null {
  if (v.soort !== "werf") return null;
  // Het eerste beeld is de straat (Brent 30-12-2026), ook op het startscherm, tot er een woning gekozen is.
  if (!v.gekozen) return v.stap === 0 ? "straat" : null;
  if (v.woning !== "rijwoning") return null;
  if (v.nieuwbouw || v.lagen !== 2 || v.dak !== "zadeldak") return null;
  if (v.stap === 0) return v.bouwScherm ? "huis" : "straat";
  if (v.stap === 1) return v.toonPlan ? null : "huis";
  // Een werf in ruwbouw heeft geen zetel: zodra er een andere fase gekozen is, het bestaande huis.
  if (v.stap === 2 || v.stap === 3) return v.fase === null || v.fase === "afgewerkt" ? "binnen" : null;
  /*
    Het droogplan toont de straat wel, ook bij chape of pleister: de fase volgt sinds de
    materiaalvraag altijd uit "wat drogen" (nooit null of "afgewerkt"), dus met de regel van
    stap 2 en 3 zou niemand de toestellen in de woning zien. De droogfilm per verdieping,
    met de natte lagen, staat achter de knop.
  */
  if (v.stap === 4) return v.plattegrond ? null : "binnen";
  return null;
}
