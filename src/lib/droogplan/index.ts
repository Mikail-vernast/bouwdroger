/**
 * Het droogplan: wat de klant invult gaat erin, toestellen, termijn en prijs
 * komen eruit.
 *
 * De rekenregels zijn overgenomen uit het interne gereedschap "Vernast ·
 * Droogplan" versie 35.32; de modules hiernaast volgen de naden van dat
 * gereedschap, zodat een volgende versie ernaast te leggen valt. Dit bestand is
 * de enige toegevoegde laag: het zet de uitkomst om in wat de pagina toont en
 * in wat alleen Vernast ziet.
 *
 * Twee dingen zitten bewust níét in deze kopie:
 *  - de reservatiekalender (`stockSchedule`, `replacementSearch`): die hoort bij
 *    het portaal, en de harde beschikbaarheidscontrole loopt al via
 *    `api/availability.ts`. Wat hier staat is de voorraaddrempel uit de fiche.
 *  - de interne vergelijkingstabbladen (stresstest, ventilatorlab, bronoverzicht):
 *    dat is gereedschap voor Vernast, geen rekenregel.
 */
// Relatief met .js, zoals alles in src/lib: api/ draait buiten de Vite-alias.
import { bookedDays, reserveDays } from "./basis.js";
import { solve, dryerPlacement, type Uitkomst } from "./plan.js";
import { roomContactGeometry, fanPlacementByLevel, fanPerLevel, floorFanMinimum } from "./ventilatoren.js";
import { zoneSurface, type Meetkunde, type RuimteDetail } from "./meetkunde.js";
import { afwerkKalender, type Laag, type Profiel } from "./lagen.js";
import { heatVolumeProfile } from "./klimaat.js";
import { vloot } from "./vloot.js";
import type { Opstellingsplan } from "./droging.js";
import type { Invoer } from "./invoer.js";
import type { Toestel } from "./toestellen.js";

export * from "./invoer.js";
export { FLEET, type Toestel } from "./toestellen.js";
export { vloot, PORTAAL_PRODUCT } from "./vloot.js";
export { solve, sheetOutcome, type Uitkomst } from "./plan.js";
export { layers, target, afwerkKalender, type Laag, type Grenswaarde } from "./lagen.js";
export { geometry, packageGeometry, TTK_MIN_AREA, type Meetkunde } from "./meetkunde.js";
export { powerSurvey, netFor, type Net } from "./stroom.js";
export { selectCustomerPackage, commercialValues } from "./pakket.js";
export { bookedDays, reserveDays, offerLimit, targetLimit, MAX_OFFER_DAYS, STANDARD_FLOOR_LIMIT } from "./basis.js";
export { fanLevelTargets, fanCount } from "./ventilatoren.js";

/**
 * De uitgangswaarden van het gereedschap (`CASE` in 35.32), aangevuld met de
 * bevestiging die de eenvoudige stroomkeuze nodig heeft.
 *
 * `feedStatus: "free"` staat hier omdat de site die vraag wél stelt ("is die
 * kring vrij?"); zonder antwoord weigert `powerSurvey` te rekenen, en terecht —
 * 16 A op papier is geen 16 A op de werf.
 */
export const STANDAARD_INVOER: Invoer = {
  type: "rij",
  area: 100,
  height: 2.6,
  levels: [
    { name: "Gelijkvloers", rooms: 3 },
    { name: "+1", rooms: 3 },
  ],
  work: "both",
  surface: "both",
  wall: null,
  ceiling: null,
  chape: "cement",
  plaster: "gips",
  cd: 6,
  pd: 2,
  floorGoal: "tegel",
  wallGoal: "verf",
  under: "nee",
  floorHeatMode: "uit",
  floorHeatDay: 0,
  floorHeatTemp: 20,
  hireHeat: "nee",
  weather: "ja",
  heat: "ja",
  baseTemp: 20,
  maxTemp: 25,
  powerType: "stop",
  net: "single",
  feedStatus: "free",
  access: "trap",
  place: "",
  energyPrice: 0.35,
  startOK: "ja",
  wallFactor: null,
};

export interface BouwlaagPost {
  /** het toestel zoals de klant het leest */
  naam: string;
  aantal: number;
}

export interface Bouwlaag {
  naam: string;
  drogers: BouwlaagPost[];
  ventilatoren: number;
}

/**
 * De toestellen per bouwlaag.
 *
 * Dezelfde regel als in het gereedschap: met een huurkachel in het pakket blijft
 * de verdeling open tot Vernast de gescheiden plaatsing en de luchtweg ter
 * plaatse heeft gecontroleerd — een droger en een kachel mogen nooit in dezelfde
 * kamer staan, en welke kamer dat wordt, beslist niemand vanachter een scherm.
 */
export function toestellenPerBouwlaag(s: Invoer, g: Meetkunde, plan: Opstellingsplan): { lagen: Bouwlaag[]; open: string } {
  if (!plan.items.length || g.issue) return { lagen: [], open: "" };
  if (plan.items.some((e) => e.d.kind === "kachel"))
    return { lagen: [], open: "De verdeling over de kamers blijft open tot Vernast de gescheiden plaatsing en luchtweg heeft gecontroleerd." };
  const local = s.fanRoute ?? (s.roomContact?.route as string);
  if (local === "remote")
    return { lagen: [], open: "Opstelling met centrale bouwdrogers. Vernast controleert de luchtweg van elke behandelde ruimte naar de centrale drogers." };
  const rooms =
    (s.work === "chape" || g.plaster === 0) && Array.isArray(g.details)
      ? (g.details as RuimteDetail[])
          .map((d) => ({ name: d.name, level: d.level, floor: d.floor, area: zoneSurface(s, d), volume: d.floor * d.h }))
          .filter((d) => d.area > 0)
      : roomContactGeometry(s, g);
  if (!rooms?.length || rooms.length > 1500) return { lagen: [], open: "" };
  const layout = dryerPlacement(s, g, plan, rooms, false);
  const fans = plan.items.filter((e) => e.d.kind === "ventilator");
  const model = fans[0]?.d;
  const perLevel = model
    ? fanPlacementByLevel(
        g.distribution,
        rooms,
        fans.reduce((n, e) => n + e.n, 0),
        model.flow as number,
        "spread",
        layout.flow,
        g.distribution.map((level) => floorFanMinimum(s, level.name) ?? 1),
        fanPerLevel(s, g, model.flow as number)
      )
    : null;
  const lagen = g.distribution
    .filter((f) => (g.details ? (g.details as RuimteDetail[]).some((d) => d.level === f.name && zoneSurface(s, d) > 0) : rooms.some((room) => room.level === f.name)))
    .map((f) => {
      const perNaam = new Map<string, number>();
      for (const unit of layout.units.filter((u) => u.floor === f.name)) {
        const naam = unit.name.replace(/ #\d+$/, "");
        perNaam.set(naam, (perNaam.get(naam) ?? 0) + 1);
      }
      return {
        naam: f.name,
        drogers: [...perNaam].map(([naam, aantal]) => ({ naam, aantal })),
        ventilatoren: perLevel?.groups.find((group) => group.name === f.name)?.count ?? 0,
      };
    });
  return { lagen, open: "" };
}

export interface Voorstel {
  /** de actieve droogdagen die de berekening oplevert */
  droogdagen: number;
  /** de eerste huurperiode in dagen, zoals ze aangerekend wordt */
  huurdagen: number;
  /** de huur van die periode, exclusief btw */
  huur: number | null;
  toestellen: { naam: string; aantal: number; stand: string }[];
  bouwlagen: Bouwlaag[];
  /** staat er een toelichting in plaats van een verdeling */
  verdelingOpen: string;
  /** per laag de grenswaarde en de wachttijd van het afwerksysteem */
  lagen: { laag: string; grens: string; kalender: string; voorwaarden: string[] }[];
  /** wie de vrijgave geeft — Vernast niet */
  vrijgave: string;
}

export interface InternBeeld {
  /** de technisch snelste opstelling, ook buiten het beleid */
  technischeRaming: { dagen: number; huur: number | null } | null;
  /** de huur plus de planningsmarge, voor de reservatie */
  reservatieDagen: number | null;
  /** de aanname over de isolatie die in de warmteberekening zit */
  warmteAanname: string;
  /** moet de verwarming bij het plaatsbezoek bevestigd worden */
  verwarmingBevestigen: boolean;
  /** de stroomverdeling per kring, of de melding dat ze nagekeken moet worden */
  stroom: unknown;
  stroomOnvolledig: boolean;
  /** de zoektocht liep tegen haar grens aan: niet alle combinaties getoetst */
  onvolledigeZoektocht: boolean;
  /** hoeveel opstellingen er doorgerekend zijn */
  getoetst: number;
  /** de premiegrens waarbinnen de winnaar gekozen is */
  beleid: unknown;
}

export const VRIJGAVE =
  "De vloerder of de schilder controleert zelf of de ondergrond droog genoeg is vóór hij begint. Vernast meet en droogt, maar geeft geen vrijgave voor de afwerking.";

function laagLabel(l: Laag): string {
  return l.side === "floor" ? "Chape" : "Pleisterwerk";
}

function grensTekst(l: Laag): string {
  if (!l.goal) return "Grenswaarde op maat van het gekozen product";
  return l.goal.operator + " " + l.goal.value.toString().replace(".", ",") + " " + l.goal.unit + " · " + l.goal.name;
}

export interface Opties {
  /** gemeten doelprofielen per afwerking, zoals het gereedschap ze bewaart */
  profielen?: Record<string, Profiel>;
  /**
   * Dwing één grote bouwdroger per bouwlaag af.
   *
   * Standaard doet het droogplan dit niet. De harde eis is dat de drogers samen
   * het volume van de droogzone dekken; waar ze staan beslist `distributeDryers`
   * op volume en capaciteit. Eén Ultimate dekt 735 m³, en dus tot ongeveer
   * 280 m² op 2,6 m — die staat dan op één bouwlaag en de verdieping krijgt
   * alleen een ventilator. Wie "elke bouwlaag een eigen droger" als belofte wil,
   * zet dit aan; het gereedschap gebruikt het als interne vergelijking
   * (`requireLargePerLevel`), niet als standaard.
   */
  grootPerBouwlaag?: boolean;
}

export interface Droogplan {
  /** de ruwe uitkomst van de zoektocht */
  uitkomst: Uitkomst;
  /** het voorstel voor de klant, of `null` wanneer er een vraag openstaat */
  voorstel: Voorstel | null;
  intern: InternBeeld;
  /** de vraag of de reden waarom er geen standaardvoorstel is */
  waarom: string;
  /** boven de bovengrens: droging op maat in plaats van een pakket */
  opMaat: boolean;
}

/**
 * Het droogplan voor deze werf.
 *
 * Levert altijd allebei: wat de klant te zien krijgt en wat alleen Vernast
 * ziet. Is er geen standaardvoorstel, dan staat in `waarom` de vraag die eerst
 * beantwoord moet worden — dat is met opzet een vraag en geen pakket met een
 * geraden termijn.
 */
export function droogplan(invoer: Partial<Invoer>, opties: Opties = {}, fleet: Toestel[] = vloot()): Droogplan {
  const s: Invoer = { ...STANDAARD_INVOER, ...invoer };
  const uitkomst = solve(s, fleet, opties.profielen ?? {}, {}, opties.grootPerBouwlaag === true);
  const plan = uitkomst.business ?? uitkomst.extended ?? null;
  const verdeling = plan ? toestellenPerBouwlaag(s, uitkomst.g, plan) : { lagen: [], open: "" };
  const voorstel: Voorstel | null = plan
    ? {
        droogdagen: plan.days,
        huurdagen: plan.billDays ?? bookedDays(plan.days),
        huur: plan.rent,
        toestellen: plan.items.map(({ d, n }) => ({ naam: d.name, aantal: n, stand: d.setting ?? "" })),
        bouwlagen: verdeling.lagen,
        verdelingOpen: verdeling.open,
        lagen: uitkomst.ls.map((l) => ({
          laag: laagLabel(l),
          grens: grensTekst(l),
          kalender: afwerkKalender(l),
          voorwaarden: l.restrictions,
        })),
        vrijgave: VRIJGAVE,
      }
    : null;
  const intern: InternBeeld = {
    technischeRaming: uitkomst.technicalFast ? { dagen: uitkomst.technicalFast.days, huur: uitkomst.technicalFast.rent } : null,
    reservatieDagen: plan ? Math.ceil(reserveDays(s, plan.billDays ?? bookedDays(plan.days))) : null,
    warmteAanname: heatVolumeProfile(s).label,
    // Een onbevestigde verwarming is geen rekenfout maar een werfvraag: de
    // berekening gaat door met het koudescenario en Vernast kijkt het na.
    verwarmingBevestigen: s.heat !== "ja" || s.hireHeat === "ja",
    stroom: plan?.powerAllocation ?? null,
    stroomOnvolledig: Boolean(uitkomst.electricLimited),
    onvolledigeZoektocht: Boolean(uitkomst.truncated),
    getoetst: uitkomst.tested,
    beleid: uitkomst.offerPolicy ?? null,
  };
  return { uitkomst, voorstel, intern, waarom: uitkomst.why, opMaat: Boolean(uitkomst.largeSite) };
}

export { droogplanMetAannames, meerkostRegel, AANNAMES, type Meerkost } from "./onzeker.js";
export { euroKort, toestellenZin } from "./tekst.js";
export {
  zonesVoorKamers,
  niveausVoorKamers,
  invoerVoorRuimtes,
  laagNaam,
  isCirculatie,
  woningtypeVoor,
  WONINGTYPE,
  type Plankamer,
  type RuimteKeuze,
} from "./ruimtes.js";
export {
  vrijeOpstellingen,
  vrijPerToestel,
  agendaVoorAlles,
  stockFits,
  stockRank,
  lockedEconomics,
  replacementCandidates,
  quoteValid,
  stockDay,
  stockEnd,
  stockCount,
  type AgendaAntwoord,
  type Vervangvraag,
  type Vervanguitkomst,
  type Vervangkandidaat,
} from "./voorraad.js";
export {
  invoerUitPakketconfig,
  niveausVoorVerdiepingen,
  werksoortVoor,
  FLOW_AANNAMES,
  KAMERS_PER_LAAG,
  type Pakketconfig,
} from "./pakketconfig.js";
