import { Fragment, lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useNavigate, useNavigationType } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import NatteMuur from "@/components/simulator/NatteMuur";
import { useStartOvergang } from "./startOvergang";
import IsoHouse from "@/components/simulator/IsoHouse";
import IsoHouseAuto, { StartBeeld } from "@/components/simulator/IsoHouseAuto";
import StraatLaag from "@/components/simulator/straat3d/StraatLaag";
import { straatStand } from "@/components/simulator/straat3d/straatKeuze";
import WaterschadeAanvraag from "@/components/simulator/WaterschadeAanvraag";
import { COPY as WS_COPY, type Antwoorden as WsAntwoorden } from "@/components/simulator/WaterschadeAanvraag.copy";
import { BLUS_OPEN, DAK_OPEN, lekKamer, OVERSTROMING_OPEN } from "@/components/simulator/waterschade/plaatsing";
import { passend, verdiepingVan, wsBreedte, wsScene, type Plek as WsPlek } from "@/components/simulator/waterschadeScene";

// De oorzaakanimatie zit in de 3D-chunk (die trekt three.js mee): pas laden zodra er een oorzaak gekozen is.
const OorzaakEffect = lazy(() => import("@/components/simulator/waterschade/OorzaakEffect"));
import { type Materiaal, materiaalVoor } from "@/huis3d/materiaal";
import { voorlaadToestellen } from "@/huis3d/3d/modellen";
import { budget3D, heeftStraat, straatBeelden, voorlaad } from "@/huis3d/3d/bestanden";
import { DROOG_DUUR, FILM_START, FILM_WACHT, filmStatus, plaatsDuur, voortgangNa, type FilmPlan } from "@/huis3d/film";
import { fotoSrcSet, fotoVoor, huisFoto, type FotoSleutel } from "@/components/simulator/fotos";
import {
  FASE,
  faseInTaal,
  watTekst,
  woningTekst,
  kamerNaam,
  maxKamers,
  maxKamersBijOppervlakte,
  MAX_VERDIEPINGEN,
  BREEDTES,
  MIN_KAMERS,
  WONING,
  geschatteOppervlakte,
  isMaatwerk,
  aantalKamers,
  isZolder,
  laagSoort,
  planVoor,
  woningBreedte,
  programmaVan,
  plaatsToestellen,
  simResultaat,
  laagWaarde,
  maxBouwlagen,
  pakketMaat,
  watVoor,
  standaardProgramma,
  verdiepingNaam,
  type Dak,
  type Fase,
  type Plaatsing,
  type Programma,
  type SimAnswers,
  type Wat,
  type Woning,
} from "@/lib/droogSimulator";
import { CD_VALUES, DEFAULT_CD, DEFAULT_PD, PD_VALUES, SIZE_VALUES, configToQuery } from "@/lib/verhuur";
import {
  AFWERKINGEN,
  VERWARMINGEN,
  beoordeel,
  droogdoelNaarQuery,
  isAfwerking,
  isVerwarming,
  verwarmingTelt,
  type Afwerking,
  type Verwarming,
} from "@/lib/droogdoel";
import { leverzoneNaarQuery, transportTarief, zoneVoor, type Leverzone } from "@/lib/levering";
import { toegangNaarQuery, type Access } from "@/lib/booking";
import { ACCESS_PROVISION_FEE, LADDER_FEE } from "@/data/verhuur";
import LeverplaatsZoeker from "@/components/verhuur/LeverplaatsZoeker";
import { bewaarContact, splitsContact } from "@/lib/contactVooraf";
import { controleerEmail, type MailOordeel } from "@/lib/emailControle";
import type { Plaats } from "@/lib/plaatsZoeker";
import { CAT } from "@/data/verhuur";
import { catInTaal } from "@/data/verhuur.fr";
import { CONTACT, GOOGLE_VERNAST } from "@/lib/site";
import { GoogleIcon } from "@/components/home-v3/icons";
import { useSeo } from "@/data/seo";
import { NUMBER_LOCALE } from "@/i18n/taal";
import { useCopy, useLokaalPad, useTaal, useToonBedrag } from "@/i18n/useTaal";
import { COPY, type SimCopy } from "./VerhuurSimulatorPage.copy";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import "@/styles/verhuur.css";
import "@/styles/verhuur-fixes.css";
import "@/styles/droogsimulator.css";
import { useFunnelMeting } from "@/hooks/useFunnelMeting";
import { simulatorDetail, simulatorStap } from "@/lib/funnel";

/** Waar de simulator zijn antwoorden bewaart tot de bezoeker van het pakket terugkeert. */
const STAND_SLEUTEL = "vernast-simulator-stand";

/** The ground floor of the water damage house: four rooms you can see wet, no toilet. */
const WS_GELIJKVLOERS: Programma = { Leefruimte: 1, Keuken: 1, Bureau: 1, Slaapkamer: 1 };
/**
 * A converted attic by its number of rooms (the storage attic at the back counted, the landing
 * not). On a narrow facade the study of five does not fit and is left out.
 */
const WS_ZOLDER_INGERICHT: Record<number, Programma> = {
  2: { Zolder: 1, Slaapkamer: 1 },
  3: { Zolder: 1, Slaapkamer: 1, Badkamer: 1 },
  4: { Zolder: 1, Slaapkamer: 2, Badkamer: 1 },
  5: { Zolder: 1, Slaapkamer: 2, Bureau: 1, Badkamer: 1 },
};

/*
  De simulator past altijd op één scherm onder de site-header — gsm, tablet en
  desktop. Daarom keuzeknoppen in plaats van linialen en de Volgende-knop vast
  onderaan het paneel. De header is op desktop vast (161 px) en scrolt op gsm
  mee (96 px); de pagina meet hem en geeft de rest van het scherm aan de
  simulator. De footer staat onder de vouw: niemand hoeft erheen om de
  simulator af te maken, maar de links blijven er voor wie wil.
*/

/** Eén droogcyclus in de animatie, in seconden. */
const CYCLUS = 12;

/**
 * The whole drying film lasts about this long, in seconds (Brent 07-12-2026: "maar 7 à 8
 * seconden"). It was 6 s of drying per floor plus the placing: 15 to 20 s of waiting.
 */
const FILM_BUDGET = 7.5;
/** Shortest drying per floor: below this a floor flicks from wet to dry. */
const DROOG_MIN = 1.2;

/** One step of the drying film: which floor, placing or drying, and the days it covers. */
interface Segment extends FilmPlan { v: number; dagVan: number; dagTot: number }

/**
 * De droogfilm: eerst gaan de toestellen erin, verdieping per verdieping van onder
 * naar boven; daarna droogt de woning van boven naar beneden. De bovenste verdieping
 * is klaar op 60 % van de termijn, het gelijkvloers op het einde, de tussenliggende
 * gelijk verdeeld. De dagteller loopt daardoor door over de verdiepingen; in beeld
 * begint elke verdieping wel nat, zodat je ze allemaal ziet drogen.
 */
function droogfilm(lagen: number, dagen: number, perLaag: number[]): Segment[] {
  const uit: Segment[] = [];
  // No look-around pause after a floor is placed: the camera glides on while the last device settles.
  for (let v = 0; v < lagen; v++) uit.push({ v, modus: "plaatsen", van: 0, tot: 0, duur: plaatsDuur(perLaag[v] ?? 0, false), toestellen: perLaag[v] ?? 0, dagVan: 0, dagTot: 0 });
  // The whole film fits FILM_BUDGET: placing keeps its pace (the 3D drops devices on a fixed
  // clock), drying gets what is left, split over the floors.
  const plaatsTot = uit.reduce((n, sg) => n + sg.duur, 0);
  const droogDuur = Math.min(DROOG_DUUR, Math.max(DROOG_MIN, (FILM_BUDGET - plaatsTot) / Math.max(1, lagen)));
  const klaarOp = (v: number) => (lagen === 1 ? dagen : Math.round(dagen * (0.6 + (0.4 * (lagen - 1 - v)) / (lagen - 1))));
  let vorige = 0;
  for (let v = lagen - 1; v >= 0; v--) {
    const dag = klaarOp(v);
    // Een verdieping boven het gelijkvloers blijft even droog in beeld; de laatste
    // beëindigt de film op het moment dat ze droog is, samen met de laatste dag.
    // Elke verdieping begint nat in beeld (van 0), zodat je ze allemaal ziet drogen; de dagteller
    // loopt wel door (dagVan), want de verdiepingen drogen in werkelijkheid tegelijk.
    uit.push({ v, modus: "drogen", van: 0, tot: 1, duur: droogDuur, naloop: v > 0 ? Math.min(0.3, droogDuur * 0.2) : 0, dagVan: vorige, dagTot: dag });
    vorige = dag;
  }
  return uit;
}
/** Vaste lege lijst: een nieuwe [] bij elke render zou de film telkens herstarten. */
const GEEN_PLAATSINGEN: Plaatsing[] = [];

// Bouwfase vóór Materiaal: hoe ver de werf staat, bepaalt welke lagen nog nat kunnen zijn.
// De namen staan in de COPY (`stappen`), in dezelfde volgorde.
const WONINGEN: Woning[] = ["rijwoning", "halfopen", "open", "appartement"];
// Korte daknamen voor de keuzeknoppen (drie op een half paneel): `dakKort` in de COPY.
const MATEN = SIZE_VALUES.map(Number);
/**
 * De grenzen van de schuif: de kleinste en de grootste catalogusmaat. Daartussen
 * loopt ze per 10 m² — het antwoord valt altijd in een pakket dat bestaat, want
 * `pakketMaat` rondt naar boven af naar de eerstvolgende maat (zie werfSimulator.test.ts).
 */
/** De kamers blijven ingericht zichtbaar, ook in een werffase die zelf nog geen inrichting heeft. */
const metIndeling = (m: Materiaal, aan: boolean): Materiaal => (aan ? { ...m, meubels: true, inrichting: true } : m);
/**
 * Materiaalstap en de vragen erna: het huis als de werf van wat de bezoeker droogt. Chape is een
 * donkere dekvloer tussen kale bakstenen muren, pleister natte muren op de ruwe vloerplaat, allebei
 * beide. Zonder meubels: hun afwerking per kamer (tegels, parket, behang) dekte net die vloer en muren af.
 */
const WERF_BEELD: Record<"chape" | "pleister" | "beide", Pick<Materiaal, "muurTegel" | "muur" | "vloerTegel" | "vloer">> = {
  chape: { muurTegel: "baksteen", muur: "#f3e2d8", vloerTegel: "chape", vloer: "#8d877e" },
  pleister: { muurTegel: "pleisternat", muur: "#d9cdc1", vloerTegel: "vloerplaat", vloer: "#c9c4bc" },
  beide: { muurTegel: "pleisternat", muur: "#d9cdc1", vloerTegel: "chape", vloer: "#8d877e" },
};
/** Vaste Nederlandse stapnamen voor de meting in Vernast, los van de taal van de pagina. */
/* Dezelfde foto's als in de boeking, waar de vraag vroeger stond. */
const TOEGANG_FOTO: Record<Access, string> = {
  trap: "/vernast/betonnen-trap-werf.webp",
  lift: "/vernast/toegang-lift.webp",
  ladder: "/vernast/toegang-ladder.webp",
  geen: "/vernast/toegang-vernast-v3.webp",
};

type Bouw = "bestaand" | "renovatie" | "nieuwbouw";
const BOUWEN: Bouw[] = ["bestaand", "renovatie", "nieuwbouw"];
/*
  Drie foto's die samen één reeks zijn: dezelfde kamer, afgewerkt → in renovatie
  → ruwbouw. `bouw-renovatie.webp` stond bij Renovatie, maar toont een bewoonde
  woonkamer: dat is "bestaand" (Brent, 15-12-2026). Renovatie krijgt de verse
  pleister, met de kuip en de truweel erin.
*/
const BOUW_FOTO: Record<Bouw, string> = {
  bestaand: "/simulator/bouw-renovatie.webp",
  renovatie: "/simulator/fase-pleister.webp",
  nieuwbouw: "/simulator/bouw-nieuwbouw.webp",
};
/*
  De gevelbreedtes waarvoor er een witte straat (periode na1990) gerenderd is. Een
  straat die er niet is kost het hele beeld (StraatVangnet in bestanden.ts), dus
  krijgt een nieuwbouw de dichtstbijzijnde breedte uit deze lijst. De breedte is
  alleen tekening: het pakket hangt aan de m², niet aan de gevel. Een appartement
  staat na 1990 in het moderne blok (witte crepi, straat.py MODERN), dat er alleen
  op 9 m is.
*/
const NIEUWBOUW_BREEDTES: Partial<Record<Woning, readonly number[]>> = {
  rijwoning: [6, 7.5],
  halfopen: [8],
  open: [10],
  appartement: [9],
};
function nieuwbouwBreedte(woning: Woning, b: number): number {
  const lijst = NIEUWBOUW_BREEDTES[woning];
  if (!lijst) return b;
  return lijst.reduce((best, x) => (Math.abs(x - b) < Math.abs(best - b) ? x : best), lijst[0]);
}

/** Eén scherm binnen stap 3: een laagdikte (gsm), de afwerking, de verwarming of de stroom. */
type Deelscherm = { k: "dikte"; laag: "pd" | "cd" } | { k: "afwerking" } | { k: "warm" } | { k: "stroom" };

/*
  De foto's van de tien nieuwe kaarten, onder de namen uit de opdracht (V3 §7.2).
  Zolang de definitieve foto's er niet zijn, staat op elk pad een lichte
  placeholder met een lijntekening, in dezelfde verhouding: geen kapotte link en
  geen verspringende kaart. Vervangen = het bestand overschrijven.
*/
const AFWERKING_FOTO: Record<Afwerking, string> = {
  ceramic_tiles: "/simulator/floor-ceramic-tiles.webp",
  parquet: "/simulator/floor-parquet.webp",
  laminate: "/simulator/floor-laminate.webp",
  pvc_vinyl: "/simulator/floor-pvc-vinyl.webp",
  resin_floor: "/simulator/floor-resin.webp",
  other_unknown: "/simulator/floor-other-unknown.webp",
};
const VERWARMING_FOTO: Record<Verwarming, string> = {
  radiators: "/simulator/heating-radiators.webp",
  underfloor: "/simulator/heating-underfloor.webp",
  electric: "/simulator/heating-electric.webp",
  none: "/simulator/heating-none.webp",
};

const GROOTSTE = MATEN[MATEN.length - 1] ?? 300;
const KLEINSTE = MATEN[0] ?? 40;

interface State extends Omit<SimAnswers, "woning" | "wat" | "fase" | "verwarmt" | "ruimtes"> {
  woning: Woning | null;
  fase: Fase | null;
  /*
    Calculator V3: de vier verwarmingen in plaats van ja/nee. `verwarmt` (wel of
    geen kachels) volgt daaruit, zie `verwarmingTelt` in src/lib/droogdoel.ts.
    Een oude stand met alleen `verwarmt` vult hier niets in: uit "ja" valt niet
    af te leiden of het radiatoren, vloerverwarming of elektrisch is.
  */
  verwarming: Verwarming | null;
  /** De vloerafwerking op de chape; alleen relevant zolang er chape gedroogd wordt. */
  afwerking: Afwerking | null;
  /**
    Renovatie of nieuwbouw (12-12-2026, op vraag), meteen na het woningtype.
    Alleen voor het beeld: nieuwbouw tekent het huis wit gecrepied, zoals de
    vochtsimulator een woning van na 1990. Het pakket verandert er niet door.
  */
  bouw: Bouw | null;
  /** welke ruimtes per bouwlaag; een lege plek = de standaardindeling */
  kamers: (Programma | undefined)[];
}

const START: State = {
  woning: null,
  verdiepingen: 2,
  dak: "zadeldak",
  size: pakketMaat(geschatteOppervlakte("halfopen", 2)),
  pd: DEFAULT_PD,
  cd: DEFAULT_CD,
  fase: null,
  verwarming: null,
  afwerking: null,
  bouw: null,
  kamers: [],
};


/** Antwoorden aanvullen tot een volledige set voor de rekenkern. */
function volledig(s: State, wat: Wat | null): SimAnswers {
  const fase = s.fase ?? "chape";
  return {
    woning: s.woning ?? "halfopen",
    verdiepingen: s.verdiepingen,
    dak: s.dak,
    size: s.size,
    wat: wat ?? "beide",
    // "geen" = die laag is droog; wat laat ze al weg, de waarde moet alleen geldig zijn.
    pd: laagWaarde(s.pd, DEFAULT_PD),
    cd: laagWaarde(s.cd, DEFAULT_CD),
    fase,
    // Nog geen verwarming gekozen (de film draait al mee): wat bij die fase hoort.
    verwarmt: s.verwarming
      ? verwarmingTelt(s.verwarming, wat === "chape" || wat === "beide")
      : FASE[fase].verwarmtWaarschijnlijk,
  };
}

/**
 * De droogsimulator, in twee varianten met elk een eigen pagina (Brent, 27-11-2026):
 * "werf" droogt een werf en eindigt op een pakket uit de catalogus, "water" is de
 * waterschade-aanvraag in hetzelfde 3D-huis. Ze deelden eerst één pagina met een
 * keuzescherm vooraf.
 */
/**
 * `straat3d`: de V2 op /verhuur/simulator/v2. Een rijwoning staat daar als het echte huis in de
 * 3D-straat (straat3d/), met de camera van straat naar huis naar binnen. Zonder die vlag blijft
 * alles zoals op de live simulator.
 */
export function DroogSimulator({ soort, straat3d = false }: { soort: "werf" | "water"; straat3d?: boolean }) {
  const t = useCopy(COPY);
  const taal = useTaal();
  const lp = useLokaalPad();
  const toon = useToonBedrag();
  const seo = useSeo(soort === "water" ? "verhuurWaterschadeSimulator" : "verhuurSimulator");
  const navigate = useNavigate();
  const pad = soort === "water" ? "/verhuur/waterschade-simulator" : "/verhuur/simulator";
  const dienst = soort === "water" ? t.serviceWs : t.service;
  const cat = catInTaal(taal);
  const STAPPEN = t.stappen;
  const [s, setS] = useState<State>(START);
  /** Wat de bezoeker bij waterschade aanvinkte: de natte verdiepingen kleuren in het 3D-huis. */
  const [ws, setWs] = useState<Pick<WsAntwoorden, "plekken" | "nat" | "oorzaak" | "hersteld" | "waterStaat" | "omvang" | "grootte" | "kamers" | "m2" | "m2Gezet" | "zolder" | "zolderKamers" | "schimmel" | "sinds"> | null>(null);
  /** Telt op bij "naar het begin" na een verstuurde aanvraag: de aanvraag begint dan opnieuw. */
  const [wsRonde, setWsRonde] = useState(0);
  /** Het scherm van de aanvraag: vanaf het adres (5) speelt de droogfilm in het huis. */
  const [wsScherm, setWsScherm] = useState(0);
  /** De ronde van de droogfilm: "opnieuw afspelen" telt op, en de film begint van voren. */
  const [wsFilm, setWsFilm] = useState(1);
  /** Wat de droogfilm neerzet, voor de samenvatting in het paneel. */
  const [wsPlan, setWsPlan] = useState<{ drogers: number; ventilatoren: number; pomp: boolean } | null>(null);
  const [stap, setStap] = useState(0);
  /*
    Geen grijze knop meer (08-12-2026, op vraag): "Volgende" en de startknop
    blijven aanklikbaar. Wie te vroeg klikt, ziet in het rood wat er nog
    ontbreekt — een uitgeschakelde knop zegt niet wát er mist. Pas na zo'n
    klik kleurt de melding rood; daarvoor staat ze er rustig grijs.
  */
  const [teVroeg, setTeVroeg] = useState(false);
  const [contactGeprobeerd, setContactGeprobeerd] = useState(false);
  const [actief, setActief] = useState(0);
  /*
    De postcode van de werf, vóór elke andere vraag. Ze verandert het pakket
    niet — dat hangt aan de woning — maar ze bepaalt de transportvergoeding, en
    die hoort in de prijs te staan die de bezoeker als eerste ziet. Stond ze pas
    in de boeking, dan sprong er daar een bedrag bij dat op de pakketpagina nog
    niet bestond, en dat las als een meerprijs. `zone` is null tot er een
    geldige postcode staat; zolang toont de simulator alleen dat ene veld.
  */
  const [zone, setZone] = useState<Leverzone | null>(null);
  /*
    Hetzelfde veld als in de boeking (`LeverplaatsZoeker`): wie zijn werf kent
    als "Hemiksem" hoeft geen postcode op te zoeken, en wie "28" typt krijgt de
    gemeenten die daarmee beginnen. Hier zonder landkeuze (`landKeuze={false}`):
    één vraag op dit scherm, en de gekozen gemeente draagt haar land al mee —
    de suggestie toont de postcode, dus wie "4000" typt wijst zelf Luik of Tiel
    aan. In de boeking blijft die keuze wél staan, zie LeverplaatsZoeker.
  */
  const [plaats, setPlaats] = useState<Plaats | null>(null);
  const [contact, setContact] = useState("");
  /*
    Nieuwe volgorde (07-12-2026, op vraag): eerst het startscherm met het
    contact, dan de vragen over de woning, en de postcode pas vlak vóór het
    droogplan — na verwarming en stroom. Wie al zoveel heeft ingevuld, geeft
    die ene vraag er nog bij; vooraan stond ze tussen de bezoeker en de
    calculator. `vraagPc` toont dat scherm, `gestart` sluit het startscherm.
  */
  const [gestart, setGestart] = useState(false);
  const [vraagPc, setVraagPc] = useState(false);
  /* Hoe we boven geraken; alleen gevraagd met verdiepingen, zie de postcodestap. */
  const [toegang, setToegang] = useState<Access | null>(null);
  const contactOk = (() => {
    const c = splitsContact(contact);
    return Boolean(c.mail || c.tel);
  })();
  /* Het oordeel over het e-mailadres na "Start" (zie emailControle.ts); weg zodra men verder typt. */
  const [mailOordeel, setMailOordeel] = useState<MailOordeel | "bezig" | null>(null);
  const [contactGezien, setContactGezien] = useState(false);
  const [handmatig, setHandmatig] = useState(false);
  /** where the drying film is: an index into `droogfilm(...)` */
  const [seg, setSeg] = useState(0);
  /** De droogfilm is helemaal afgespeeld: de woning staat droog en leeg. */
  const [filmKlaar, setFilmKlaar] = useState(false);
  /** Telt op bij "opnieuw afspelen", zodat de film van vooraf aan begint. */
  const [ronde, setRonde] = useState(0);
  /** de fase waar de bezoeker in stap 3 naar wijst; de film toont ze al voor ze gekozen is */
  // Stap 2: het huis gaat open zodra de bezoeker aan de indeling werkt, en
  // weer dicht bij bouwlagen of dak — dan wil hij de woning zien.
  const [toonPlan, setToonPlan] = useState(false);
  /*
    Wat de bezoeker in het veld typt staat even los van `size`: tussen "1" en "140"
    door zou elk tussengetal al op een pakketmaat springen en het veld onder zijn
    vingers veranderen. Pas bij blur of Enter wordt het de dichtstbijzijnde maat.
  */
  /*
    De schuif liep over de catalogusmaten (40, 60, 100, 140, …): tussen 100 en 140
    zat niets, terwijl een bezoeker "ongeveer 120" wil kunnen zetten. Nu loopt ze
    per 10 m². Het exacte getal staat in `m2` en in beeld; `size` blijft de maat
    van het pakket waarin dat getal past (snapOppervlakte), want dát rekent.
  */
  const [m2, setM2] = useState(() => Number(START.size));
  const [getypt, setGetypt] = useState<string | null>(null);
  /** De lagen waarvan de bezoeker de dikte zelf zette: hun keuze wordt groen. */
  const [laagGezet, setLaagGezet] = useState<string[]>([]);
  /** 8 cm chape staat wel op het scherm maar niet in de catalogus — zie LaagKaart. */
  const [achtCm, setAchtCm] = useState(false);
  /*
    De stroom op de werf. Ze verandert het pakket niet — drogers draaien op 230 V —
    maar zonder aansluiting draait er niets, en dat weten we liever vóór de levering
    dan erna. Het antwoord staat voorlopig alleen in de simulator; zodra het portaal
    er een veld voor heeft, reist het mee met de order.
  */
  const [stroom, setStroom] = useState<Stroom | null>(null);
  /** Gsm: welk deelscherm van stap 4 — per laag één, daarna verwarming en stroom. */
  const [deel3, setDeel3] = useState(0);
  /*
    Stap 2 vraagt drie dingen (oppervlakte, verdiepingen, ruimtes). Op een gsm past
    dat niet onder elkaar: de ruimtelijst stond er als een naamloze strook onderaan.
    Daar krijgt ze een eigen scherm met een eigen kop; op desktop blijft alles samen.
  */
  const [gsm, setGsm] = useState(false);
  const [deel, setDeel] = useState<0 | 1>(0);
  /** Stap 0, tweede scherm: renovatie of nieuwbouw, na het woningtype. */
  const [bouwScherm, setBouwScherm] = useState(false);
  /** Droogplan van een rijwoning: de plattegrond met de film in plaats van de 3D-straat. */
  const [plattegrond, setPlattegrond] = useState(false);
  /** De 3D-straat vult het beeld (geladen en getoond). */
  const [straatAan, setStraatAan] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px)");
    const kijk = () => setGsm(mq.matches);
    kijk();
    mq.addEventListener("change", kijk);
    return () => mq.removeEventListener("change", kijk);
  }, []);
  const ruimteScherm = gsm && stap === 1 && deel === 1;
  const root = useRef<HTMLDivElement>(null);
  const { vertrek, start: overgang } = useStartOvergang(root);

  const wat = s.fase ? watVoor(s.fase, s.pd, s.cd) : null;
  // Bij waterschade is er geen woningvraag: het huis is een gewone halfopen woning, met een
  // zolder erbij als die nat is. De keuzes van de werf-flow blijven onaangeroerd.
  const wsPlekken = soort === "water" ? ws?.plekken ?? [] : [];
  // Only the storeys that fit the cause count (waterschadeScene.ts): the form greys out the rest.
  const wsPassend = soort === "water" ? passend(ws?.oorzaak ?? null, wsPlekken) : [];
  const huis: State = soort === "water"
    ? { ...s, woning: "halfopen", dak: "zadeldak", verdiepingen: wsPassend.includes("zolder") ? 3 : 2, kamers: [] }
    : s;
  const antwoorden = volledig(huis, wat);
  const woning = antwoorden.woning;
  const lagen = antwoorden.verdiepingen;
  /** Alleen met een verdieping boven het gelijkvloers vragen we hoe we er geraken. */
  const metToegang = lagen > 1;
  const dak = antwoorden.dak;
  // The floor area sets the facade width: a bigger house is drawn wider, not just labelled bigger.
  // Water damage: the wet m² sets it instead, so the slider grows the house and its rooms. Only
  // once the visitor moved the slider: picking a number of rooms changes the estimate, and the
  // house must not jump with it (Brent 01-12-2026).
  // The attic is a storey on top, not a reason to draw the house narrower: the width is that of
  // the house without it (woningBreedte spreads the area over the storeys; Brent 01-12-2026).
  const breedteBasis = soort === "water" && ws?.m2 && ws.m2Gezet ? wsBreedte(ws.m2, BREEDTES[woning]) : woningBreedte(woning, huis.size, soort === "water" ? 2 : lagen);
  const nieuwbouw = soort === "werf" && s.bouw === "nieuwbouw";
  const breedte = nieuwbouw ? nieuwbouwBreedte(woning, breedteBasis) : breedteBasis;
  // Bij de woningvraag de mini-straat van de andere types al ophalen, in de breedte waarop
  // een wissel uitkomt (kiesWoning zet de geschatte oppervlakte van dat type). Zonder dit
  // stond er na een wissel even geen straat, tot het beeld binnen was.
  // Pas na het laden en een korte pauze: bij de eerste vraag moeten eerst de 3D en de
  // eigen straat binnen, deze beelden zijn voor de klik daarna.
  /** De mini-straat waar een wissel naar type `w` op uitkomt (dezelfde maat als kiesWoning). */
  const laadStraatVan = useCallback(
    (w: Woning) => {
      if (!heeftStraat(w) || budget3D() === "geen") return;
      const l = w === "appartement" ? 1 : Math.max(2, lagen);
      voorlaad(straatBeelden(w, woningBreedte(w, pakketMaat(geschatteOppervlakte(w, l)), l), "mini"), "image");
    },
    [lagen],
  );
  useEffect(() => {
    // Alleen de werf kiest een woningtype; de waterschade toont altijd dezelfde halfopen woning.
    if (soort !== "werf" || stap !== 0) return;
    const b = budget3D();
    if (b === "geen" || b === "zuinig") return;
    /*
      Zolang de postcodevraag openstaat, halen we de straten al binnen — ook op
      een aanraakscherm. Die seconden staat de bezoeker toch te typen, en het is
      precies de tijd die we nodig hebben: wie daarna doorging zag eerst een
      halve gevel en dan de rest inklappen. Pas als de vraag beantwoord is geldt
      de oude afweging weer (op touch niet alles vooraf, dat scheelt ± 180 kB),
      want dan is het beeld al in beeld en kost voorladen alleen nog data.
    */
    const wacht = zone ? 2500 : 300;
    if (zone && window.matchMedia("(pointer: coarse)").matches) return;
    const haal = () => (Object.keys(WONING) as Woning[]).forEach(laadStraatVan);
    let t = 0;
    const na = () => { t = window.setTimeout(haal, wacht); };
    if (document.readyState === "complete") na();
    else window.addEventListener("load", na, { once: true });
    return () => { window.removeEventListener("load", na); window.clearTimeout(t); };
  }, [soort, stap, zone, laadStraatVan]);
  // Wat de bezoeker koos, maar nooit meer kamers dan er op die bouwlaag passen: naast
  // elkaar langs de gevel (bv. na een wissel van open bebouwing naar rijwoning), en
  // binnen de gekozen oppervlakte (40 m² over twee lagen heeft geen acht kamers).
  const gevelMax = Array.from({ length: lagen }, (_, v) => maxKamers(woning, v, lagen, dak, breedte));
  const oppMax = maxKamersBijOppervlakte(huis.size, lagen);
  const maxPer = gevelMax.map((n) => Math.min(n, oppMax));
  const programma = (v: number) => {
    // Water damage: four big rooms downstairs and no toilet. A wet toilet of 1 m² was counted as
    // one of the wet rooms and could not be seen (Brent, 01-12-2026). Fits every halfopen width.
    if (soort === "water" && v === 0) return WS_GELIJKVLOERS;
    // A converted attic: rooms with walls under the roof, so a number of wet rooms means something.
    // An open attic stays one room (Brent 01-12-2026).
    if (soort === "water" && isZolder(v, lagen, dak)) return ws?.zolder === "ingericht" ? WS_ZOLDER_INGERICHT[Math.min(5, Math.max(2, ws.zolderKamers ?? 5))] : { Zolder: 1 };
    const p = huis.kamers[v] ?? standaardProgramma(woning, v, lagen, dak, breedte);
    return aantalKamers(p) > maxPer[v] ? programmaVan(laagSoort(woning, v, lagen, dak), maxPer[v], lagen) : p;
  };
  const programmas = Array.from({ length: lagen }, (_, v) => programma(v));
  const aantallen = programmas.map(aantalKamers);
  const sleutelPlan = JSON.stringify(programmas);

  const plan = useMemo(
    () => planVoor(woning, lagen, dak, programmas, breedte),
    // programmas is elke render een nieuwe array; de inhoud telt.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [woning, lagen, dak, sleutelPlan, breedte],
  );
  const kamers = plan.kamers;
  const resultaat = useMemo(
    () => (wat ? simResultaat({ ...antwoorden, ruimtes: aantallen.reduce((a, b) => a + b, 0) }) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [wat, s.size, s.pd, s.cd, s.fase, s.verwarming, woning, lagen, sleutelPlan],
  );
  const aantalToestellen = resultaat ? resultaat.items.reduce((n, it) => n + it.q, 0) : 0;
  /*
    Marketing › Conversies in Vernast: de werfsimulator is de ingang van de huurflow
    ("Bouwdroger huren — droogsimulator"). De waterschadesimulator eindigt op een
    aanvraag, niet op een boeking, en telt hier niet mee. Het startscherm is stap 0 en de
    postcode een eigen stap (zie `simulatorStap`); bij het droogplan gaan de antwoorden en
    de prijs mee, zodat Vernast per bezoeker ziet wat hij koos.
  */
  const funnelStap = simulatorStap(gestart, stap, vraagPc);
  useFunnelMeting({
    step: funnelStap?.index ?? null,
    stepKey: funnelStap?.key,
    flow: "simulator",
    enabled: soort === "werf",
    detail: resultaat && funnelStap?.index === 6
      ? simulatorDetail({ woning: s.woning, verdiepingen: s.verdiepingen, fase: s.fase, wat, size: s.size, weken: resultaat.weken, prijs: resultaat.prijs })
      : null,
  });
  const plaatsingen = useMemo(
    () => (resultaat && stap === 4 ? plaatsToestellen(resultaat.items, kamers, plan.trappen) : []),
    [resultaat, kamers, plan.trappen, stap],
  );

  // Waterschade toont een bewoonde, afgewerkte woning; nat zodra er een plek aangevinkt is.
  const materiaal = soort === "water"
    ? materiaalVoor(wsPlekken.length ? "waterschade" : null, "afgewerkt", 1)
    // Opbouw en kamers (stap 2): een afgewerkte, ingerichte woning, zodat de bezoeker zijn kamers
    // herkent terwijl hij ze telt. Vanaf de bouwfase toont het huis de werf van die fase, maar de
    // inrichting blijft staan: zonder meubels lazen de kamers die hij net koos als verdwenen. Niet al
    // bij de woningvraag: daar is het huis dicht, en de meubels laten de 3D het meubelmodel (± 650 kB)
    // binnenhalen terwijl de vragen nog moeten laden.
    : (stap === 2 || stap === 3) && wat && wat !== "waterschade"
      ? { ...materiaalVoor(stap >= 3 ? wat : null, s.fase, FASE[antwoorden.fase].vocht), ...WERF_BEELD[wat], glas: true, parket: false, meubels: false, inrichting: false }
      : metIndeling(materiaalVoor(stap >= 3 ? wat : null, stap >= 2 ? s.fase : stap === 1 ? "afgewerkt" : null, FASE[antwoorden.fase].vocht), stap >= 1);

  // Het droogplan speelt als film (zie droogfilm): eerst plaatsen van onder naar
  // boven, dan drogen van boven naar beneden, en daarna staat de woning droog en
  // leeg (filmKlaar). Elk stuk telt vanaf het echte begin van de 3D-film (die meldt
  // FILM_START na het laden van de modellen); zonder 3D vanaf nu. Kiest de
  // bezoeker zelf een verdieping, dan toont die haar droogstuk en blijft ze staan.
  // Terwijl de bezoeker de laatste vraag (materiaal) beantwoordt, de modellen van zijn pakket alvast laden.
  useEffect(() => {
    // Ook in stap 2: zonder lagen (ruwbouw, ramen) springt die meteen naar het droogplan.
    if ((stap === 2 || stap === 3) && resultaat) voorlaadToestellen([...new Set(resultaat.items.map((it) => it.k))]);
  }, [stap, resultaat]);

  // Waterschade: bij "wat is nat" al de toestellen van de droogfilm binnenhalen (die speelt vanaf het adres).
  useEffect(() => {
    if (soort === "water" && wsScherm >= 4) voorlaadToestellen(["small", "medium", "axiaal"]);
  }, [soort, wsScherm]);

  // Toestellen per verdieping, één keer geteld: voor de film (plaatsen duurt zo lang
  // als de valpartijen), de teller en de verdiepingsknoppen.
  const perLaag = useMemo(() => {
    const verdiepVan = new Map(kamers.map((k) => [k.id, k.verdieping]));
    return Array.from({ length: lagen }, (_, v) => plaatsingen.filter((p) => verdiepVan.get(p.kamer) === v).length);
  }, [kamers, plaatsingen, lagen]);
  const segmenten = useMemo(() => (resultaat ? droogfilm(lagen, resultaat.dagen, perLaag) : []), [resultaat, lagen, perLaag]);
  useEffect(() => setSeg(0), [segmenten]);
  const segment = segmenten[Math.min(seg, segmenten.length - 1)];

  /*
    Het droogplan loopt mee met de film in plaats van met een eigen klokje:
    `geplaatstNu` is het aantal toestellen dat in de tekening al geland is, en
    `dagNu` de dag waar de droging op staat. Een chip verschijnt dus precies
    wanneer dát toestel in huis gezet wordt, en het grote getal telt op van 1
    naar de volle termijn. Vaste vertragingen deden alsof ze meeliepen; zodra de
    3D op zijn modellen wachtte (FILM_WACHT) stonden de twee los van elkaar.
  */
  const [geplaatstNu, setGeplaatstNu] = useState(0);
  const [dagNu, setDagNu] = useState(0);
  /** How far the whole film is, 0..1, on the same clock: it fills the "Bekijk uw pakket" button. */
  const [filmDeel, setFilmDeel] = useState(0);
  useEffect(() => {
    if (stap !== 4 || !resultaat || !segmenten.length) {
      setGeplaatstNu(0);
      setDagNu(0);
      setFilmDeel(0);
      return;
    }
    if (filmKlaar || handmatig || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGeplaatstNu(aantalToestellen);
      setDagNu(resultaat.dagen);
      setFilmDeel(1);
      return;
    }
    // Alles wat vóór dit segment al stond, telt gewoon mee.
    const voor = segmenten.slice(0, seg).reduce((n, sg) => n + (sg.toestellen ?? 0), 0);
    const totaal = segmenten.reduce((n, sg) => n + sg.duur, 0);
    const voorTijd = segmenten.slice(0, seg).reduce((n, sg) => n + sg.duur, 0);
    if (!segment) return;
    // Zelfde klok als de 3D (zie DagTeller): wacht die op zijn modellen, dan staan wij ook stil.
    let start = filmStatus.wacht ? Infinity : performance.now();
    const opStart = (e: Event) => { start = (e as CustomEvent<number>).detail; };
    const opWacht = () => { start = Infinity; };
    window.addEventListener(FILM_START, opStart);
    window.addEventListener(FILM_WACHT, opWacht);
    const tik = () => {
      const sec = Math.max(0, (performance.now() - start) / 1000);
      const k = voortgangNa(segment, sec);
      setFilmDeel(totaal > 0 ? Math.min(1, (voorTijd + Math.min(sec, segment.duur)) / totaal) : 1);
      setGeplaatstNu(voor + (segment.modus === "plaatsen" ? Math.floor(k * (segment.toestellen ?? 0) + 1e-6) : 0));
      setDagNu(Math.max(0, Math.floor(segment.dagVan + (segment.dagTot - segment.dagVan) * k + 1e-6)));
    };
    tik();
    const id = window.setInterval(tik, 120);
    return () => {
      window.clearInterval(id);
      window.removeEventListener(FILM_START, opStart);
      window.removeEventListener(FILM_WACHT, opWacht);
    };
  }, [stap, resultaat, segmenten, seg, segment, filmKlaar, handmatig, aantalToestellen]);

  /*
    De chips: per toesteltype het aantal dat er nú staat. De volgorde is die van
    de film — verdieping voor verdieping, van onder naar boven — zodat de chip
    van een ventilator op de eerste verdieping pas opkomt als de film daar is.
  */
  const planToestellen = useMemo(() => {
    if (!resultaat) return [];
    const verdiepVan = new Map(kamers.map((k) => [k.id, k.verdieping]));
    const volgorde = [...plaatsingen].sort(
      (a, b) => (verdiepVan.get(a.kamer) ?? 0) - (verdiepVan.get(b.kamer) ?? 0),
    );
    const tot = new Map<string, number>();
    for (const pl of volgorde.slice(0, geplaatstNu)) tot.set(pl.k, (tot.get(pl.k) ?? 0) + 1);
    return resultaat.items
      .filter((it) => it.q > 0)
      .map((it) => ({ k: it.k, nu: tot.get(it.k) ?? 0, totaal: it.q }));
  }, [resultaat, plaatsingen, kamers, geplaatstNu]);
  useEffect(() => {
    if (stap !== 4 || handmatig || filmKlaar || !segment) return;
    let id = 0;
    const stop = () => window.clearTimeout(id);
    // Zolang de 3D op zijn modellen wacht (FILM_WACHT) loopt de timer niet.
    const volgende = (e?: Event) => {
      stop();
      if (filmStatus.wacht) return;
      const start = e ? (e as CustomEvent<number>).detail : performance.now();
      id = window.setTimeout(() => {
        if (seg + 1 < segmenten.length) setSeg(seg + 1);
        else setFilmKlaar(true);
      }, Math.max(0, segment.duur * 1000 - (performance.now() - start)));
    };
    volgende();
    window.addEventListener(FILM_START, volgende);
    window.addEventListener(FILM_WACHT, stop);
    return () => {
      stop();
      window.removeEventListener(FILM_START, volgende);
      window.removeEventListener(FILM_WACHT, stop);
    };
  }, [stap, handmatig, filmKlaar, seg, segment, segmenten, ronde]);

  const opnieuwAfspelen = () => {
    setFilmKlaar(false);
    setHandmatig(false);
    setSeg(0);
    setActief(0);
    setRonde((r) => r + 1);
  };

  const naar = (n: number, metZone = false, deelNa = 0) => {
    // Het droogplan rekent de rit mee: zonder werf eerst de postcodevraag.
    if (n === 4 && soort === "werf" && !metZone) {
      setVraagPc(true);
      return;
    }
    setVraagPc(false);
    setBouwScherm(false);
    setStap(n);
    setDeel(0);
    setDeel3(deelNa);
    setToonPlan(false);
    // De verdieping die de bezoeker bij de ruimtes koos, blijft in beeld tot het droogplan;
    // daar kiest de film. Terug naar het gelijkvloers liet zijn kamers boven verdwenen lijken.
    if (n === 0 || n === 4) setActief(0);
    setSeg(0);
    setHandmatig(false);
    setFilmKlaar(false);
  };

  // Een andere fase kan lagen toevoegen of wegnemen: wat volgt vanzelf (watVoor).
  /*
    Wat er nat is, vertaald naar wat de rekenkern kent: de chape is de laag `cd`,
    de pleister `pd`. De fase blijft eronder bestaan — hij voedt het vochtbeeld in
    de tekening en het droogplan — maar de bezoeker krijgt hem niet meer te zien.
  */
  type Drogen = "chape" | "pleister" | "beide";
  const [drogen, setDrogen] = useState<Drogen | null>(null);
  const kiesDrogen = (k: Drogen) =>
    setS((p) => {
      setDrogen(k);
      return {
        ...p,
        fase: k === "chape" ? "chape" : "gepleisterd",
        pd: k === "chape" ? "geen" : p.pd === "geen" ? DEFAULT_PD : p.pd,
        cd: k === "pleister" ? "geen" : p.cd === "geen" ? DEFAULT_CD : p.cd,
        /*
          Zonder chape is er geen afwerking om naar te drogen: de waarde gaat weg,
          en wie daarna toch weer chape aanduidt kiest opnieuw (opdracht F08) —
          niet stil de vorige keuze terug.
        */
        afwerking: k === "pleister" ? null : p.afwerking,
      };
    });

  /*
    De oppervlakte zetten: afgerond op 10 m², binnen wat de catalogus dekt.
    `eigen` zegt of de bezoeker ze zelf zette. Zo ja, dan laat een wissel van
    bouwlagen ze staan — anders schreef de schatting net uit over wat hij
    zonet zelf had ingevuld.
  */
  /** De verdiepingen waarvan de bezoeker het aantal zelf zette: hun blokjes worden groen. */
  const [geraakt, setGeraakt] = useState<number[]>([]);
  const [kamerTekst, setKamerTekst] = useState<{ v: number; tekst: string } | null>(null);
  const [zelfOpp, setZelfOpp] = useState(false);
  /* Of de bezoeker het aantal verdiepingen zelf koos: de standaard telt niet als antwoord. */
  const [lagenGezet, setLagenGezet] = useState(false);

  /*
    De antwoorden onthouden voor wie van het pakket terugkeert (09-12-2026, op
    vraag). De simulator hield alles in het geheugen van de pagina: wie op het
    pakket "terug" drukte, begon van nul en moest zelfs zijn postcode opnieuw
    geven. Bij de klik naar het pakket gaat de stand naar sessionStorage; komt
    de bezoeker via de terugknop (POP) terug, dan staat zijn droogplan er weer.
    Wie de simulator via een link opent (PUSH), begint gewoon opnieuw.
  */
  const navType = useNavigationType();
  const bewaarStand = () => {
    try {
      sessionStorage.setItem(STAND_SLEUTEL, JSON.stringify({
        s, zone, plaats, contact, toegang, m2, laagGezet, achtCm, stroom, drogen, geraakt, zelfOpp, lagenGezet,
      }));
    } catch { /* privémodus of vol: dan begint men opnieuw, zoals voorheen */ }
  };
  useEffect(() => {
    if (soort !== "werf" || navType !== "POP") return;
    let st: Record<string, unknown> | null = null;
    try { st = JSON.parse(sessionStorage.getItem(STAND_SLEUTEL) ?? "null"); } catch { st = null; }
    if (!st || typeof st !== "object" || !st.s || !st.zone) return;
    /*
      Calculator V3: een stand van vóór de nieuwe vragen heeft geen verwarmingstype
      (alleen `verwarmt`) en geen afwerking. Die verzinnen we niet — "ja" zegt niet
      welke verwarming het is, en een oude chape heeft geen impliciete tegels.
      Alles wat geldig is blijft staan; de bezoeker landt op de eerste vraag die
      nog open is, in plaats van op een droogplan dat er niet mee rekent.
    */
    const oud = st.s as Partial<State> & Record<string, unknown>;
    const drog = st.drogen === "chape" || st.drogen === "pleister" || st.drogen === "beide" ? st.drogen : null;
    const metChape = drog === "chape" || drog === "beide";
    const verwarming = isVerwarming(oud.verwarming) ? oud.verwarming : null;
    const afwerking = metChape && isAfwerking(oud.afwerking) ? oud.afwerking : null;
    const { verwarmt: _oudVerwarmt, ...rest } = oud;
    void _oudVerwarmt;
    setS({ ...START, ...(rest as Partial<State>), verwarming, afwerking });
    setZone(st.zone as Leverzone);
    setPlaats((st.plaats as Plaats) ?? null);
    setContact(typeof st.contact === "string" ? st.contact : "");
    setToegang((st.toegang as Access) ?? null);
    if (typeof st.m2 === "number") setM2(st.m2);
    setLaagGezet(Array.isArray(st.laagGezet) ? (st.laagGezet as string[]) : []);
    setAchtCm(st.achtCm === true);
    setStroom((st.stroom as Stroom) ?? null);
    setDrogen((st.drogen as Drogen) ?? null);
    setGeraakt(Array.isArray(st.geraakt) ? (st.geraakt as number[]) : []);
    setZelfOpp(st.zelfOpp === true);
    setLagenGezet(st.lagenGezet === true);
    setGestart(true);
    setVraagPc(false);
    const stroomOk = typeof st.stroom === "string";
    const open = (metChape && !afwerking) ? "afwerking" : !verwarming ? "warm" : !stroomOk ? "stroom" : null;
    if (open) {
      // Dezelfde volgorde als `deelSchermen`: op gsm eerst één diktescherm per laag.
      const opGsm = window.matchMedia("(max-width: 899px)").matches;
      const lagenVoor = opGsm ? (drog === "beide" ? 2 : 1) : 0;
      const plek = open === "afwerking" ? lagenVoor : lagenVoor + (metChape ? 1 : 0) + (open === "stroom" ? 1 : 0);
      setStap(3);
      setDeel3(plek);
      return;
    }
    setStap(4);
    setFilmKlaar(true);
    // Alleen bij het openen: een latere wijziging van de navigatie mag de stand niet terugzetten.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const zetOpp = (n: number, eigen = false) => {
    const g = Math.min(GROOTSTE, Math.max(KLEINSTE, Math.round(n / 10) * 10));
    setM2(g);
    setZelfOpp(eigen);
    setS((p) => ({ ...p, size: pakketMaat(g) }));
  };

  /** Wat de bezoeker typt pas bij blur of Enter vastleggen. */
  const legVast = () => {
    const n = Number(getypt);
    if (getypt !== null && n > 0) zetOpp(n, true);
    setGetypt(null);
  };

  /*
    Kiezen is hier het antwoord: er valt na een woningtype niets meer in te vullen
    op dit scherm. Daarom gaat de simulator zelf door — met een korte pauze, zodat
    het groene vinkje nog te zien is vóór het scherm wisselt. De knop "Volgende"
    staat op deze stap dan ook niet meer (zie .ds-sim[data-stap="0"] .ds-next).
  */
  const kiesWoning = (w: Woning) => {
    // Eerst nog renovatie of nieuwbouw, dan pas de oppervlakte.
    window.setTimeout(() => setBouwScherm(true), 340);
    // Hetzelfde type opnieuw aanklikken verandert niets: de keuzes van stap 2 blijven staan.
    if (w === s.woning) return;
    // Niet meer bouwlagen dan dit type toelaat: open bebouwing met vier lagen past in geen pakket.
    const verdiepingen = w === "appartement" ? 1 : Math.min(maxBouwlagen(w), Math.max(2, s.verdiepingen));
    // Een ander woningtype begint met zijn eigen standaarddak (zadeldak, plat bij een
    // appartement); anders bleef het platte dak van een appartement hangen op elk huis
    // dat je daarna koos. En de oppervlakte begint op de schatting voor dít type.
    zetOpp(geschatteOppervlakte(w, verdiepingen));
    setLagenGezet(false);
    setGeraakt([]);
    // Een ander woningtype heeft een andere indeling: de kamers beginnen opnieuw.
    setS((prev) => ({ ...prev, woning: w, verdiepingen, dak: WONING[w].dakToegelaten[0], kamers: [] }));
  };

  /** Renovatie of nieuwbouw: ook dit is het enige antwoord van zijn scherm, dus zelf door. */
  const kiesBouw = (b: Bouw) => {
    setS((p) => ({ ...p, bouw: b }));
    window.setTimeout(() => naar(1), 340);
  };

  /** Bouwlagen of dak gewijzigd: een laag die van soort verandert (zolder wordt verdieping) begint opnieuw. */
  const herschik = (prev: State, n: number, d: Dak) =>
    prev.kamers.slice(0, n).map((k, v) =>
      laagSoort(prev.woning ?? "halfopen", v, n, d) === laagSoort(prev.woning ?? "halfopen", v, prev.verdiepingen, prev.dak) &&
      // naar of van één bouwlaag: het gelijkvloers krijgt (of verliest) de slaapkamers
      !(v === 0 && (n === 1) !== (prev.verdiepingen === 1))
        ? k
        : undefined,
    );

  const zetLagen = (n: number) => {
    setLagenGezet(true);
    setToonPlan(false);
    setActief((a) => Math.min(a, n - 1));
    // De schatting hoort bij het nieuwe aantal bouwlagen, maar nooit over een maat
    // die de bezoeker zelf heeft ingevuld.
    if (!zelfOpp) zetOpp(geschatteOppervlakte(s.woning ?? "halfopen", n));
    setS((prev) => ({ ...prev, verdiepingen: n, kamers: herschik(prev, n, prev.dak) }));
    /*
      Op een gsm is dit de laatste keuze van het scherm: dan gaat de simulator zelf
      door naar de ruimtes, net als bij de woningkaart. Op desktop staat de
      ruimtelijst op hetzelfde scherm — daar zou doorspringen een vraag overslaan.
    */
    if (gsm && stap === 1 && deel === 0) window.setTimeout(() => setDeel(1), 340);
  };

  const zetDak = (d: Dak) => {
    setToonPlan(false);
    setS((prev) => ({ ...prev, dak: d, kamers: herschik(prev, prev.verdiepingen, d) }));
  };

  const zetAantal = (v: number, n: number) => {
    setToonPlan(true);
    setActief(v);
    setGeraakt((g) => (g.includes(v) ? g : [...g, v]));
    setS((prev) => {
      const k = Array.from({ length: lagen }, (_, i) => prev.kamers[i] ?? standaardProgramma(woning, i, lagen, dak, breedte));
      k[v] = programmaVan(laagSoort(woning, v, lagen, dak), n, lagen);
      return { ...prev, kamers: k };
    });
  };

  /** Dak kiezen gaat na een korte pauze vanzelf door, zodat de keuze nog even zichtbaar is. */
  const kiesVerdieping = (v: number) => {
    setToonPlan(true);
    setActief(v);
  };

  const verd = Math.min(actief, lagen - 1);
  // In the drying plan the film picks the floor, unless the visitor chose one.
  const handSeg = segmenten.find((sg) => sg.modus === "drogen" && sg.v === verd);
  const filmSeg = stap === 4 ? (handmatig ? handSeg : segment) : undefined;
  const toonVerd = stap === 4 && filmSeg ? filmSeg.v : verd;
  // De vaste 3D-straat, waar ze klopt met de antwoorden (straatKeuze.ts); anders het huis dat meebuigt.
  const straatVraag = { soort, woning, gekozen: s.woning !== null, nieuwbouw, lagen, dak, stap, bouwScherm, toonPlan, fase: s.fase };
  const straat = !straat3d ? null : straatStand({ ...straatVraag, plattegrond });
  // Kan de straat hier staan? Zo niet, dan geen knop "toon de woning in de straat" die niets doet.
  const straatKan = straat3d && straatStand({ ...straatVraag, plattegrond: false }) !== null;
  // Wie het droogplan verlaat, krijgt er de volgende keer weer de straat.
  useEffect(() => {
    if (stap !== 4) setPlattegrond(false);
  }, [stap]);
  const straatToestellen = useMemo(() => {
    const beneden = new Set(kamers.filter((k) => k.verdieping === 0).map((k) => k.id));
    return plaatsingen.filter((p) => beneden.has(p.kamer)).map((p) => p.k);
  }, [kamers, plaatsingen]);
  const maxLagen = maxBouwlagen(woning);
  const maatwerk = isMaatwerk(antwoorden);
  // Staat een bouwlaag op haar maximum door de oppervlakte (niet door de gevel), dan zeggen we hoe het meer wordt.
  const volDoorOpp = !maatwerk && aantallen.some((n, v) => n >= maxPer[v] && maxPer[v] < gevelMax[v]);
  /** De ruimtes van een bouwlaag, kort: "Leefruimte, keuken, toilet" of "3× slaapkamer, badkamer". */
  const ruimtesVan = (p: Programma) =>
    Object.entries(p)
      .map(([naam, n]) => {
        // De zolder heet al "Zolder" in de rij; de ruimte zelf is de open zolder.
        const k = (naam === "Zolder" ? t.openZolder : kamerNaam(naam, taal)).toLowerCase();
        return n > 1 ? `${n}× ${k}` : k;
      })
      .join(", ")
      .replace(/^\p{Ll}/u, (c) => c.toUpperCase());
  // Een appartement heeft altijd een plat dak: dan valt het dakscherm weg.
  const maat = maatwerk ? `${GROOTSTE}+ m²` : `± ${s.size} m²`;
  const schatting = geschatteOppervlakte(woning, lagen);
  /** Standen op de balk, in procent: wat de bezoeker zet en wat wij schatten. */
  const opIk = ((m2 - KLEINSTE) / (GROOTSTE - KLEINSTE)) * 100;
  const opSchat = ((Math.min(GROOTSTE, Math.max(KLEINSTE, schatting)) - KLEINSTE) / (GROOTSTE - KLEINSTE)) * 100;

  /**
   * Waterschade: the house opens on the storey the visitor ticked last, and the cause plays there
   * (waterschadeScene.ts). Without a tick, the cause's own storey: a leak in the bathroom's storey,
   * a flood and a fire on the ground floor, a roof under the roof. Ticking the cellar gives the
   * house its cellar.
   */
  const wsOorzaak = soort === "water" ? ws?.oorzaak ?? null : null;
  const metEffect = wsOorzaak === "lek" || wsOorzaak === "overstroming" || wsOorzaak === "bluswater" || wsOorzaak === "dak";
  const wsStandaard = wsOorzaak === "lek" ? lekKamer(kamers)?.verdieping ?? 0 : 0;
  // Several wet storeys: the house can only cut one open, so tabs under the drawing switch
  // between them (review 01-12-2026: kelder + gelijkvloers showed one wet storey, the last
  // ticked). wsScene shows the last of the list, so the one looked at goes last. Ticking or
  // unticking a storey hands the view back to the last ticked one.
  const [wsKijk, setWsKijk] = useState<WsPlek | null>(null);
  const wsPassendSleutel = wsPassend.join(",");
  useEffect(() => setWsKijk(null), [wsPassendSleutel]);
  const wsTabs = wsOorzaak !== "dak" && wsPassend.length > 1;
  const wsVolgorde = wsTabs && wsKijk && wsPassend.includes(wsKijk) ? [...wsPassend.filter((p) => p !== wsKijk), wsKijk] : wsPassend;
  const scene = wsScene(wsOorzaak, wsVolgorde, wsStandaard);
  const wsToonVerd = scene.verdieping;
  // A flood, a fire and a storm start outside with the house closed (the rising water; the fire
  // and the fire brigade; the tiles blowing off), then the house opens on the damage. The effect
  // follows the same clock. Ticking a storey meanwhile does not open it early: that cut the fire
  // off before the engine arrived (Brent 01-12-2026, review).
  const buitenEerst = wsOorzaak === "overstroming" ? OVERSTROMING_OPEN : wsOorzaak === "bluswater" ? BLUS_OPEN : wsOorzaak === "dak" ? DAK_OPEN : null;
  const [stormOpen, setStormOpen] = useState(false);
  useEffect(() => {
    setStormOpen(false);
    if (buitenEerst === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = window.setTimeout(() => setStormOpen(true), reduced ? 0 : buitenEerst * 1000);
    return () => window.clearTimeout(id);
  }, [wsOorzaak, buitenEerst]);

  /** De lagen van deze fase; zonder lagen valt de diktevraag (stap 4) weg. */
  const faseLagen: readonly ("pd" | "cd")[] =
    drogen === "chape" ? ["cd"] : drogen === "pleister" ? ["pd"] : ["pd", "cd"];
  /** Op desktop staan de keuze en de dikte op één scherm; de verwarming volgt erna. */
  const samen = !gsm;
  /*
    De deelschermen van stap 3, als lijst in plaats van tellers (calculator V3,
    11-12-2026). Op gsm eerst één diktescherm per laag; dan — alleen met chape —
    de vloerafwerking, direct na de chapedikte; dan verwarming en stroom, elk op
    een eigen scherm. Op desktop stond de dikte al bij "wat wilt u drogen", en
    stonden verwarming en stroom samen op één scherm: dat zijn er nu twee.
    Volgende, Terug en de voortgangsbalk lezen allemaal deze lijst, zodat een
    andere materiaalkeuze nooit een lege of overgeslagen pagina oplevert.
  */
  const chapeNat = faseLagen.includes("cd");
  const deelSchermen: Deelscherm[] = [
    ...(samen ? [] : faseLagen.map((laag): Deelscherm => ({ k: "dikte", laag }))),
    ...(chapeNat ? [{ k: "afwerking" } as const] : []),
    { k: "warm" },
    { k: "stroom" },
  ];
  const deelNu = deelSchermen[Math.min(deel3, deelSchermen.length - 1)];
  const laatsteDeel = deel3 >= deelSchermen.length - 1;
  const oordeel = beoordeel({
    chapeNat,
    afwerking: chapeNat ? s.afwerking : null,
    verwarming: s.verwarming,
  });
  const controle = oordeel.status === "controle";
  const deelNaam = (d: Deelscherm) =>
    d.k === "afwerking" ? t.v3.stapAfw : d.k === "warm" ? t.v3.stapWarm : d.k === "stroom" ? t.v3.stapStroom : STAPPEN[3];
  /** Waar de bezoeker staat op de balk: stappen 0–2, de deelschermen van 3, de postcode. */
  const balkTotaal = 1 + 3 + deelSchermen.length + 1;
  const balkNu = stap === 0 ? (bouwScherm ? 2 : 1) : stap < 3 ? stap + 2 : vraagPc ? balkTotaal : 4 + Math.min(deel3, deelSchermen.length - 1) + 1;
  const balkNaam = stap === 0 && bouwScherm ? t.v3.stapBouw : stap < 3 ? STAPPEN[stap] : vraagPc ? t.pcStap : deelNaam(deelNu);
  const verder = stap + 1;
  const zichtbareStappen = STAPPEN.map((naam, i) => ({ naam, i }));
  const stapNr = zichtbareStappen.findIndex(({ i }) => i === stap) + 1;
  const terug = Math.max(0, stap - 1);

  /*
    De diktevraag staat op desktop ónder de keuze "wat wilt u drogen": wie chape
    aanduidt, ziet de centimeters meteen op hetzelfde scherm. Op een gsm past dat
    niet onder elkaar — daar blijft het een eigen stap. Hetzelfde stuk scherm,
    twee plaatsen, dus staat het hier één keer.
  */
  const diktePaneel = (
    <>
                  {/* Alleen de lagen die de bezoeker aanduidde. De bannervorm (foto over de
                      volle breedte) is voor het eigen scherm op gsm; onder de keuze op
                      desktop blijft elke laag een rij. */}
                  {(samen ? faseLagen : faseLagen.slice(deel3, deel3 + 1)).map((laag) => (
                    <LaagKaart
                      key={laag}
                      laag={laag}
                      solo={!samen && faseLagen.length === 1}
                      gezet={laagGezet.includes(laag)}
                      mist={teVroeg && !laagGezet.includes(laag)}
                      gekozen={laag === "cd" && achtCm ? "8" : s[laag]}
                      onKies={(v) => {
                        setLaagGezet((g) => (g.includes(laag) ? g : [...g, laag]));
                        // 8 cm bestaat niet in de catalogus: in beeld 8, in de berekening het zwaarste pakket.
                        if (laag === "cd") setAchtCm(v === "8");
                        setS((p) => ({ ...p, [laag]: v === "8" ? ZWAARSTE_CD : v }));
                      }}
                    />
                  ))}
    </>
  );

  // De postcodestap (vlak vóór het droogplan) kijkt hiermee of de plaats gekend is.
  const pcProef = plaats ? zoneVoor(plaats.land, plaats.postcode) : null;
  const pcTarief = pcProef ? transportTarief(pcProef.zone) : null;

  /* ── de volgende-knop per stap ── */
  /*
    Welke blokken nog leeg zijn (08-12-2026, op vraag): na een klik op Volgende
    krijgen die een rode rand met "Vul dit in", in plaats van één regel onderaan
    waar men niet keek. Oppervlakte en verdiepingen tellen pas als de bezoeker ze
    zelf aanraakte — de schatting staat er al, maar is zijn antwoord niet.
  */
  const mistStap1 = [
    ...(!(gsm && deel === 1) && !zelfOpp ? ["opp"] : []),
    ...(!(gsm && deel === 1) && !lagenGezet ? ["lagen"] : []),
    /* Elke verdieping zelf aanpassen, niet één (09-12-2026, op vraag): bij twee
       bouwlagen gaf het 1e verdiep alleen al groen licht, en het gelijkvloers
       stond dan nog op onze schatting. */
    ...(!(gsm && deel === 0) && programmas.some((_, v) => !geraakt.includes(v)) ? ["kamers"] : []),
  ];
  const volgende: { ok: boolean; label: string; melding?: string; mist?: string[] } =
    stap === 0 ? (bouwScherm ? { ok: !!s.bouw, label: t.volgende } : { ok: !!s.woning, label: t.volgende })
    /*
      De kamers moeten aangeraakt zijn (07-12-2026, op vraag): met de
      standaardindeling klikte men door zonder te kijken, en het aantal kamers
      bepaalt mee hoeveel toestellen er komen. Op gsm geldt dat pas op het
      kamerscherm; het eerste deelscherm (oppervlakte, verdiepingen) mag door.
    */
    : stap === 1
      ? { ok: mistStap1.length === 0, label: t.volgende, mist: mistStap1 }
    /*
      Alleen de fase is verplicht. De verwarmingsvraag heeft al een antwoord: `verwarmd` valt terug op wat bij
      die fase hoort (bij gepleisterd draait de verwarming meestal al). Eisen
      dat de bezoeker dat nóg eens bevestigt gaf een uitgeschakelde knop naast
      een kaart die groen stond — wie niets doet, heeft hier het juiste antwoord.
    */
    /*
      Op desktop staat de diktevraag ónder "wat wilt u drogen" — op hetzelfde
      scherm, zie `samen`. De eis dat elke natte laag een dikte draagt hoort
      daarom hier, niet pas bij stap 3: die is op desktop de verwarmingsvraag.
      Stond ze alleen daar, dan kon je op een groot scherm doorklikken naar het
      droogplan met onze schatting in plaats van jouw maat.
    */
    : stap === 2 ? (() => {
        const diktesGezet = !samen || faseLagen.every((l) => laagGezet.includes(l));
        return {
          ok: samen ? !!drogen && !!wat && diktesGezet : !!drogen,
          label: t.volgende,
          /* Ook hier een rode kader i.p.v. alleen een regel onderaan (09-12-2026, op vraag). */
          mist: [...(!drogen ? ["drogen"] : []), ...(samen && !!drogen && !diktesGezet ? ["dikte"] : [])],
          melding: samen && !!drogen && !!wat && !diktesGezet ? t.kiesDikte : undefined,
        };
      })()
    /* Op gsm heeft stap 4 deelschermen: pas op het laatste staat "toon mijn droogplan". */
    : stap === 3 && vraagPc ? {
        ok: !!pcProef && (!metToegang || !!toegang),
        label: t.toonPlan,
        mist: [...(metToegang && !toegang ? ["toegang"] : []), ...(!pcProef ? ["pc"] : [])],
      }
    : stap === 3 ? (() => {
        /*
          Elk deelscherm vraagt zijn eigen antwoord. De dikte moet gezegd zijn,
          ook als ze "ik weet het nog niet" is: elke laag opent op een gangbare
          maat, en zonder `laagGezet` klikte men door op ónze schatting.
          Afwerking, verwarming en stroom staan nooit voorgeselecteerd
          (07-12-2026 en opdracht V3 §3.2/§4.1): wie niets kiest, kan niet door.
        */
        const diktesGezet = deelNu.k !== "dikte" || laagGezet.includes(deelNu.laag);
        const afwGezet = deelNu.k !== "afwerking" || s.afwerking !== null;
        const warmGezet = deelNu.k !== "warm" || s.verwarming !== null;
        const stroomGezet = deelNu.k !== "stroom" || stroom !== null;
        return {
          mist: [
            ...(!diktesGezet ? ["dikte"] : []),
            ...(!afwGezet ? ["afw"] : []),
            ...(!warmGezet ? ["warm"] : []),
            ...(!stroomGezet ? ["stroom"] : []),
          ],
          ok: !!wat && diktesGezet && afwGezet && warmGezet && stroomGezet,
          /* Nooit al "Droogplan" op het laatste deelscherm: bij een werf komt
             daarna eerst de postcode (zie `naar`), en pas op dát scherm staat
             het droogplan achter de knop (Brent, 15-12-2026). */
          label: laatsteDeel && soort !== "werf" ? t.toonPlan : t.volgende,
          melding: !wat
            ? (faseLagen.length > 1 ? t.minstensEen : t.nietsNat)
            : !diktesGezet
              ? t.kiesDikte
              : !afwGezet
                ? t.v3.kiesAfw
                : !warmGezet
                  ? t.v3.kiesWarm
                  : !stroomGezet
                      ? t.kiesStroom
                      : undefined,
        };
      })()
    : { ok: true, label: t.volgende };

  /* De knop naar het pakket staat in de kaart (desktop) én in de voet (gsm): één adres, één toestand. */
  const planKlaar = filmKlaar || filmDeel >= 1;
  const planHref = resultaat
    ? lp(`/verhuur/pakket?${configToQuery(resultaat.config)}${leverzoneNaarQuery(zone?.land ?? null, zone?.postcode ?? null)}${toegangNaarQuery(metToegang ? toegang : null)}${droogdoelNaarQuery({ afwerking: chapeNat ? s.afwerking : null, verwarming: s.verwarming })}`)
    : "";
  /*
    Een plan dat technische controle vraagt, gaat niet naar het pakket en de
    betaling: daar zou het als gewone, gegarandeerde boeking verder lopen
    (opdracht V3 §6.4). Het gaat naar de boekingsaanvraag zonder online
    betaling — dezelfde weg als een combinatie zonder vast pakket.
  */
  const ctaHref = controle ? lp("/booking") : planHref;
  const ctaTekst = controle ? t.v3.controleKnop : t.planKnop;

  // Weergave volgens de klant (TVAC/HTVA); de prijs zelf blijft die van de catalogus.
  const prijs = resultaat ? toon(resultaat.prijs) : null;

  const totaal = resultaat && (
    <div className="ds-tot">
      <div>
        <span>{t.totaal}</span>
        <small>{t.voorHuur(resultaat.weken)} · {prijs?.label}</small>
      </div>
      <b>{prijs?.tekst}</b>
    </div>
  );

  /*
    Het startscherm (alleen contact) staat vóór de simulator, niet als stap 0
    erin: de hele opmaak hangt aan `data-stap="0"` t/m `"4"`. Om dezelfde reden
    is de postcode geen eigen `data-stap` maar een deelscherm van stap 3
    (`vraagPc`), met een eigen punt in de voortgangsbalk. De
    waterschadesimulator slaat beide over: die vraagt het adres in haar eigen
    formulier.
  */
  // Een nieuwe vraag begint weer rustig; een ingevulde vraag hoeft niet meer rood.
  useEffect(() => setTeVroeg(false), [stap, deel, deel3, vraagPc, volgende.ok]);
  const rood = (k: string) => teVroeg && !!volgende.mist?.includes(k);
  const mistLabel = (k: string) => rood(k) ? <span className="ds-mist-label" role="alert">{t.vulDitIn}</span> : null;
  // Staat het rood al op een blok, dan hoeft er onderaan niets meer bij.
  const blokRood = teVroeg && (volgende.mist?.length ?? 0) > 0;
  /*
    Geen grijze uitleg onderaan vóór er geklikt is (09-12-2026, op vraag): "Kies
    een dikte, of zeg dat u het nog niet weet" stond er al terwijl de bezoeker
    nog aan het kiezen was. Pas na een te vroege klik, en alleen als er geen
    blok rood staat.
  */
  const melding = teVroeg && !blokRood && !volgende.ok ? volgende.melding ?? t.maakKeuze : undefined;

  /*
    Het startscherm staat in dezelfde schil als de vragen (15-12-2026, op vraag): links het
    contact, rechts meteen de woning in 3D, zoals op de vochtsimulator van vernast.be. De
    woning blijft zo staan als de bezoeker start, in plaats van dan pas te laden.

    De kaart is een natte muur met een bouwdroger ervoor: die begint te draaien bij het
    eerste teken, en de muur is droog zodra het contact klopt.
  */
  const opStart = soort === "werf" && !gestart;
  // De foto's van de eerste vraag alvast ophalen: ze vallen meteen na "Start" in beeld.
  useEffect(() => {
    if (!opStart || !contactOk) return;
    const breed = window.matchMedia("(min-width: 900px)").matches;
    for (const w of WONINGEN) {
      const img = new Image();
      img.sizes = breed ? "22vw" : "45vw";
      img.srcset = fotoSrcSet(`/simulator/woning-${w}-${breed ? "panorama-v1" : "foto-v2"}.webp`);
    }
  }, [opStart, contactOk]);
  const googleScore = GOOGLE_VERNAST.score.toLocaleString(NUMBER_LOCALE[taal], { minimumFractionDigits: 1 });
  const droogte = contactOk ? 1 : Math.min(contact.trim().length / 12, 1) * 0.7;
  const startscherm = (
    <>
      <div className="ds-start-top">
        <Link to={lp("/")}><img src="/vernast/logo-horizontal-black.webp" alt="Vernast" /></Link>
        <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneLocal}</a>
      </div>
      <div className="ds-start-midden">
        <div className="ds-start-kolom">
          <a
            className="ds-start-google"
            href={GOOGLE_VERNAST.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.pcGoogleLabel(googleScore, GOOGLE_VERNAST.aantal)}
          >
            <GoogleIcon size={20} />
            <b>{googleScore}</b>
            <span className="ds-start-sterren" style={{ "--score": `${GOOGLE_VERNAST.score * 20}%` } as CSSProperties} aria-hidden="true" />
            <span>{t.pcGoogleAantal(GOOGLE_VERNAST.aantal)}</span>
          </a>
          <h2>{t.pcKop}</h2>
          <p className="ds-start-sub">{t.pcSub}</p>
          <form
            className="ds-start-vak"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setContactGezien(true);
              setContactGeprobeerd(true);
              if (!contactOk || mailOordeel === "bezig") {
                document.getElementById("ds-pc-contact")?.focus();
                return;
              }
              const { mail } = splitsContact(contact);
              if (!mail) {
                bewaarContact(contact);
                vertrek();
                setGestart(true);
                return;
              }
              // Een e-mailadres moet echt mail kunnen ontvangen: daar gaat het droogplan naartoe.
              setMailOordeel("bezig");
              void controleerEmail(mail).then((oordeel) => {
                setMailOordeel(oordeel);
                if (oordeel.ok) {
                  bewaarContact(contact);
                  vertrek();
                  setGestart(true);
                }
              });
            }}
          >
            <label className="ds-start-lbl" htmlFor="ds-pc-contact">{t.pcContactLabel}</label>
            <div className="ds-start-pil">
              <input
                id="ds-pc-contact"
                className="ds-start-in"
                type="text"
                inputMode="email"
                autoComplete="email"
                placeholder={t.pcContactPh}
                value={contact}
                aria-invalid={(contactGeprobeerd && contact.trim() === "") || (contactGezien && contact.trim() !== "" && !contactOk) || (mailOordeel !== null && mailOordeel !== "bezig" && !mailOordeel.ok) || undefined}
                aria-describedby="ds-pc-fout"
                onBlur={() => setContactGezien(true)}
                onChange={(e) => {
                  setContact(e.target.value);
                  setMailOordeel(null);
                }}
              />
              <button className="ds-start-knop" type="submit" disabled={mailOordeel === "bezig"}>
                {mailOordeel === "bezig" ? t.mailControleren : t.pcKnop} <span aria-hidden="true">→</span>
              </button>
            </div>
            <p id="ds-pc-fout" className="ds-start-fout" role="alert">
              {mailOordeel && mailOordeel !== "bezig" && !mailOordeel.ok ? (
                mailOordeel.suggestie ? (
                  <>
                    {t.mailBedoelt}{" "}
                    <button
                      type="button"
                      className="ds-start-suggestie"
                      onClick={() => {
                        setContact(mailOordeel.suggestie ?? "");
                        setMailOordeel(null);
                      }}
                    >
                      {mailOordeel.suggestie}
                    </button>
                    ?
                  </>
                ) : mailOordeel.reden === "domein" ? (
                  t.mailBestaatNiet
                ) : (
                  t.mailNep
                )
              ) : contactGeprobeerd && contact.trim() === "" ? (
                t.contactLeeg
              ) : contactGezien && contact.trim() !== "" && !contactOk ? (
                t.contactOngeldig
              ) : null}
            </p>
          </form>
          {/* Het contact gaat naar Vernast en hangt aan deze sessie (08-12-2026): dat staat er dus ook. */}
          <p className="ds-start-klein">
            {t.pcGeenVerplichting}. {t.pcBewaren} <Link to={lp("/privacy")}>{t.pcPrivacyLink}</Link>
          </p>
          <ul className="ds-start-vink">
            {t.pcVinkjes.map((regel) => <li key={regel}><Vink grootte={13} />{regel}</li>)}
          </ul>
        </div>
      </div>
      <div className="ds-start-kamer">
        <div className="ds-start-vloer" aria-hidden="true" />
        <NatteMuur droogte={droogte} aan={contact.trim() !== ""} />
      </div>
    </>
  );

  return (
    <div className="vh-calc ds-sim" data-stap={stap} data-soort={soort} data-bouw={stap === 0 && bouwScherm ? "" : undefined} data-start={opStart ? "" : undefined} ref={root}>
      <PageMeta
        {...seo}
        {...(straat3d ? { noindex: true } : {})}
        jsonLd={[
          serviceSchema({
            name: dienst.name,
            description: dienst.description,
            path: lp(pad),
            serviceType: dienst.serviceType,
          }),
          breadcrumbSchema([
            { name: t.kruimelHome, path: lp("/") },
            { name: soort === "water" ? t.kruimelWs : t.kruimel, path: lp(pad) },
          ]),
        ]}
      />
      {/* Conversiepagina: geen sitemenu en geen footer, het hele scherm is de simulator. */}
      <div className="ds-app">

        <main className="ds-main">
          <h1 className="sr-only">{soort === "water" ? t.h1Ws : opStart ? t.pcH1 : t.h1}</h1>

          {/* ───────────── vraagpaneel ───────────── */}
          {/* Het startscherm blijft nog even staan terwijl het wegschuift (startOvergang.ts). */}
          {(opStart || overgang) && (
            <section
              key="start"
              className="ds-panel ds-start"
              data-droog={contactOk}
              aria-label={t.vragen}
              {...(overgang && {
                inert: "",
                "aria-hidden": true,
                "data-weg": "",
                style: { left: overgang.kaart.x, top: overgang.kaart.y, width: overgang.kaart.w, height: overgang.kaart.h },
              })}
            >
              {startscherm}
            </section>
          )}
          {!opStart && (
          <section key="vragen" className="ds-panel" aria-label={t.vragen}>
            {/* Het merk staat niet meer boven de vraag maar linksonder in de tekening
                (zie .ds-merk--vlag): de vraag mag als eerste gelezen worden, en op een
                gsm nam de kop met merk én stapteller een tiende van het paneel. */}
            {soort === "water" ? (
              // Terug vanaf de eerste vraag (of na het versturen): naar de waterschadepagina.
              <WaterschadeAanvraag
                key={wsRonde}
                onTerug={() => navigate(lp("/waterschade"))}
                onOpnieuw={() => { setWs(null); setWsRonde((r) => r + 1); }}
                onScherm={setWsScherm}
                droogplan={wsScherm >= 6 ? wsPlan : null}
                onFilmOpnieuw={() => setWsFilm((r) => r + 1)}
                onWijzig={(a) => setWs({ plekken: a.plekken, nat: a.nat, oorzaak: a.oorzaak, hersteld: a.hersteld, waterStaat: a.waterStaat, omvang: a.omvang, grootte: a.grootte, kamers: a.kamers, m2: a.m2, m2Gezet: a.m2Gezet, zolder: a.zolder, zolderKamers: a.zolderKamers, schimmel: a.schimmel, sinds: a.sinds })}
              />
            ) : (
            <>
            {/* De sleutel noemt elk scherm, niet alleen de stap (12-12-2026, op vraag): de
                tussenschermen (renovatie/nieuwbouw, afwerking, verwarming, stroom, postcode)
                verschenen anders zonder de inloop die een nieuwe stap wel kreeg. */}
            <div className="ds-body" key={`${stap}-${bouwScherm ? "b" : ""}${deel}-${deel3}-${vraagPc ? "pc" : ""}`}>
              {stap === 0 && bouwScherm && (
                <div className="ds-kaart ds-stroom ds-v3">
                  <div className="ds-dikte-kop" id="ds-bouw-kop">{t.v3.bouwKop}</div>
                  <p className="ds-v3-sub">{t.v3.bouwSub}</p>
                  {/*
                    Dezelfde kaarten als de woningkeuze ervoor (`ds-cards`/`ds-card`):
                    op desktop brede fotostroken die het paneel vullen, op gsm dezelfde
                    compacte stroken als daar. Eerst stond hier een eigen rijtje met een
                    foto van 74 px; naast de blokken van het scherm ervoor viel die weg
                    (Brent, 15-12-2026).
                  */}
                  <div className="ds-cards" role="radiogroup" aria-labelledby="ds-bouw-kop">
                    {BOUWEN.map((b) => (
                      <button key={b} type="button" role="radio" aria-checked={s.bouw === b}
                        className={`ds-card${s.bouw === b ? " sel" : ""}`} onClick={() => kiesBouw(b)}>
                        <span className="ds-art ds-art--foto">
                          <img className="ds-foto" src={BOUW_FOTO[b]} alt="" loading="lazy" decoding="async" />
                        </span>
                        <span className="ds-t"><b>{t.v3.bouw[b][0]}</b><small>{t.v3.bouw[b][1]}</small></span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {stap === 0 && !bouwScherm && (
                <>
                  <h2>{t.s1Kop}</h2>
                  <div className="ds-cards" role="radiogroup" aria-label={t.typeWoning}>
                    {WONINGEN.map((w) => (
                      <button key={w} type="button" role="radio" aria-checked={s.woning === w} className={`ds-card${s.woning === w ? " sel" : ""}`} onClick={() => kiesWoning(w)}
                        // Wie de muis op een tegel zet of hem aanraakt, kiest hem meestal: dan
                        // de straat al ophalen, zodat de wissel er bij de klik meteen is.
                        onPointerEnter={() => laadStraatVan(w)} onPointerDown={() => laadStraatVan(w)} onFocus={() => laadStraatVan(w)}>
                        <span className={`ds-art${fotoVoor(`woning-${w}`) ? " ds-art--foto" : ""}`}>
                          <Foto sleutel={`woning-${w}`}>
                            <IsoHouse mini woning={w} verdiepingen={w === "appartement" ? 1 : 2} dak={w === "appartement" ? "plat" : "zadeldak"} kamers={[]} open={false} actief={0} />
                          </Foto>
                        </span>
                        <span className="ds-t">
                          <b>{woningTekst(w, taal).label}</b>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {stap === 1 && (
                <>
                  {!ruimteScherm && (
                  <>
                  {/*
                    De oppervlakte staat bovenaan: ze bepaalt het pakket, en het is de
                    enige vraag van dit scherm die de bezoeker uit het hoofd kent.
                    Invullen én schuiven — wie zijn maat kent zoekt ze niet op een balk,
                    wie ze niet kent heeft aan de balk met maten meer dan aan een leeg veld.
                  */}
                  <div className={`ds-kaart ds-opp${zelfOpp ? " ds-opp--gezet" : ""}${rood("opp") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("opp")}
                    <div className="ds-opp-kop">
                      <span><b>{t.s2Kop}</b></span>
                      <label className="ds-opp-invul">
                        <input
                          type="text"
                          inputMode="numeric"
                          value={getypt ?? String(m2)}
                          aria-label={t.vloeroppervlakte}
                          onFocus={(e) => e.currentTarget.select()}
                          onChange={(e) => setGetypt(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
                          onBlur={legVast}
                          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
                        />
                        <span>m²</span>
                      </label>
                    </div>
                    <div className="ds-opp-schuif" style={{ "--pos": `${opIk}%`, "--schat": `${opSchat}%` } as CSSProperties}>
                      {/*
                        De gevulde baan is een eigen element, niet de achtergrond van de
                        schuifbalk: alleen zo kan het verloop blijven stromen terwijl de
                        grens op de stand van de bol blijft staan.
                      */}
                      <span className="ds-opp-baan" aria-hidden="true"><i /></span>
                      {/* De bol is ook een eigen element: de native thumb werd door Chrome
                          afgeknipt op de hoogte van de balk, en een bol die niet rond is
                          nodigt niet uit om te slepen. De input blijft erboven liggen. */}
                      <span className="ds-opp-bolbaan" aria-hidden="true"><i /></span>
                      <input
                        type="range"
                        min={KLEINSTE}
                        max={GROOTSTE}
                        step={10}
                        value={m2}
                        aria-label={t.vloeroppervlakte}
                        aria-valuetext={t.tot(s.size)}
                        onChange={(e) => { setGetypt(null); zetOpp(Number(e.target.value), true); }}
                      />
                      <i className="ds-opp-tick" aria-hidden="true" />
                      {/* Maten op de lat: om de 50 m², precies waar de scheiding tussen twee vakken staat. */}
                      <span className="ds-opp-schaal" aria-hidden="true">
                        {[KLEINSTE, 90, 140, 190, 240, GROOTSTE].map((x) => (
                          <span key={x} style={{ left: `${((x - KLEINSTE) / (GROOTSTE - KLEINSTE)) * 100}%` }}>{x}</span>
                        ))}
                        <small>m²</small>
                      </span>
                    </div>
                  </div>

                  <div className={`ds-kaart${rood("lagen") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("lagen")}
                    <div className="ds-kaart-kop ds-kaart-kop--lagen">{t.verdiepen}</div>
                    <div className="ds-lagenkeuze" role="radiogroup" aria-label={t.verdiepen}>
                      {Array.from({ length: MAX_VERDIEPINGEN }, (_, i) => i + 1).map((n) => (
                        <button key={n} type="button" role="radio" aria-checked={lagenGezet && lagen === n} aria-label={woningLagen(n, dak, t)} disabled={n > maxLagen} className={`ds-laagtegel${lagenGezet && lagen === n ? " on" : ""}${n === 1 ? " ds-laagtegel--gv" : ""}`} onClick={() => zetLagen(n)}>
                          <TrapIcoon lagen={n} />
                          {/*
                            "+1" naast "+2": de plus las als een ordinaal — wie "+1"
                            zag dacht aan het eerste verdiep, niet aan één verdiep
                            boven het gelijkvloers (Brent, 15-12-2026). Nu het aantal
                            voluit, zonder plus. Lang genoeg om te kloppen, kort genoeg
                            voor de tegel: "+1 verdiep" naast "+2 verdiepen" las eerder
                            als vier verschillende vragen.
                          */}
                          <b>{n === 1 ? t.gelijkvloers : t.tegelVerdiep(n - 1)}</b>
                        </button>
                      ))}
                    </div>
                  </div>

                  </>
                  )}

                  {/* De ruimtes: op gsm een eigen scherm (zie ruimteScherm), op desktop gewoon de derde kaart. */}
                  {(!gsm || deel === 1) && (
                  <div className={`ds-kaart ds-ruimtes${rood("kamers") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("kamers")}
                    {/* Zonder "samen 4 ruimtes" (Brent, 15-12-2026): het totaal
                        stond er als een tweede antwoord op dezelfde vraag, terwijl
                        de bezoeker per verdieping telt. */}
                    <div className="ds-kaart-kop ds-kaart-kop--rij">
                      <span>{t.kamersPerVerdieping}</span>
                    </div>
                    {/* Bovenste verdieping bovenaan, zoals in het huis. Een tik op een rij toont die verdieping in de tekening. */}
                    <ul className="ds-laagrijen">
                      {programmas.map((p, v) => ({ p, v })).reverse().map(({ p, v }) => {
                        const naam = verdiepingNaam(v, lagen, dak, taal);
                        const toont = toonPlan && verd === v;
                        return (
                          <li key={v} className={`ds-laagrij${toont ? " on" : ""}${geraakt.includes(v) ? " gezet" : ""}${rood("kamers") && !geraakt.includes(v) ? " ds-laagrij--mist" : ""}`}>
                            {/*
                              Geen verzonnen kamernamen meer ("Leefruimte, keuken, toilet"):
                              de simulator weet niet wat er in uw huis staat, en dat voorstel
                              las als een bewering. Alleen de verdieping en het aantal.
                            */}
                            <button type="button" className="ds-laagrij-naam" aria-pressed={toont} aria-label={t.toonInTekening(naam)} onClick={() => kiesVerdieping(v)}>
                              <b>{naam}</b>
                            </button>
                            {/* Blokjes: zoveel als er kamers zijn. Op gsm maakt de tegel ze overbodig. */}
                            <span className="ds-kamervakjes" aria-hidden="true">
                              {Array.from({ length: Math.max(6, aantallen[v]) }, (_, i) => (
                                <i key={i} className={i < aantallen[v] ? undefined : "leeg"} />
                              ))}
                            </span>
                            <span className="ds-kteller">
                              {/* Tekens als tekst stonden een haar boven het midden van hun knop: de plus
                                  van dit font zit op de wiskundige as, niet in het midden van de regel. */}
                              <button type="button" aria-label={t.minderKamers(naam)} disabled={aantallen[v] <= MIN_KAMERS} onClick={() => zetAantal(v, aantallen[v] - 1)}>
                                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M3.5 8h9" /></svg>
                              </button>
                              {/* Het getal is ook een veld: wie er acht heeft, tikt niet vijf keer op +. */}
                              <input
                                type="text"
                                inputMode="numeric"
                                className="ds-kamergetal"
                                value={kamerTekst?.v === v ? kamerTekst.tekst : String(aantallen[v])}
                                aria-label={t.zelfInvullen}
                                onFocus={(e) => e.currentTarget.select()}
                                onChange={(e) => setKamerTekst({ v, tekst: e.target.value.replace(/[^0-9]/g, "").slice(0, 2) })}
                                onBlur={() => { if (kamerTekst?.v === v) { const g = Number(kamerTekst.tekst);
                                  if (g > 0) zetAantal(v, Math.min(maxPer[v], Math.max(MIN_KAMERS, g))); } setKamerTekst(null); }}
                                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
                              />
                              <button type="button" aria-label={t.meerKamers(naam)} disabled={aantallen[v] >= maxPer[v]} onClick={() => zetAantal(v, aantallen[v] + 1)}>
                                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M8 3.5v9M3.5 8h9" /></svg>
                              </button>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    {volDoorOpp && <small className="ds-ruimtes-hint">{t.meerRuimtes}</small>}
                  </div>
                  )}
                </>
              )}

              {/*
                Niet meer "hoe ver staat de werf" met zes bouwfases: die volgorde
                is ons verhaal, niet dat van de klant. Hij weet wat er nat is —
                de chape, de pleister of allebei — en in de stap erna hoeveel
                centimeter. De foto's van de bouwfases blijven: ze tonen waar het
                vocht zit, en de keuze bepaalt nog altijd dezelfde lagen.
              */}
              {stap === 2 && (
                <>
                  {/*
                    De vraag staat onder de foto, vlak boven de knoppen waar ze
                    over gaat: boven de foto las ze als een titel bij het beeld.
                    Eén foto, klein gehouden — ze toont waar het over gaat, ze is
                    niet het antwoord. de drie foto's naast elkaar
                    waren drie kleine beelden waarop je het verschil tussen een
                    chape en een pleistermuur juist niet zag. Nu toont één groot
                    beeld wat je aanduidt — bij "allebei" de twee helften naast
                    elkaar, tot er een foto is waar beide op staan.
                  */}
                  <div className={`ds-drogen-beeld ds-drogen-beeld--${drogen ?? "chape"}`} aria-hidden="true">
                    {drogen === "beide" ? (
                      <>
                        <img src={FASE.chape.foto} alt="" decoding="async" />
                        <img src={FASE.gepleisterd.foto} alt="" decoding="async" />
                      </>
                    ) : (
                      <img src={drogen === "pleister" ? FASE.gepleisterd.foto : FASE.chape.foto} alt="" decoding="async" />
                    )}
                  </div>
                  {/* Vraag en keuze in één gebroken wit vak, zoals de kaarten van stap 2:
                      de vraag hoort bij de knoppen eronder, niet bij de foto erboven. */}
                  <div className={`ds-kaart ds-drogen-vak${rood("drogen") ? " ds-kaart--mist" : ""}`}>
                  {mistLabel("drogen")}
                  <div className="ds-drogen-vraag">
                    <h2>{t.s3Kop}</h2>
                  </div>
                  <div className="ds-drogen" role="radiogroup" aria-label={t.s3Kop}>
                    {(["chape", "pleister", "beide"] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        role="radio"
                        aria-checked={drogen === k}
                        className={`ds-drogen-k${drogen === k ? " on" : ""}`}
                        onClick={() => kiesDrogen(k)}
                      >
                        <i className="ds-drogen-ic" aria-hidden="true"><DroogIcoon wat={k} /></i>
                        <b>{t.drogen[k][0]}</b>
                        <small>{t.drogen[k][1]}</small>
                      </button>
                    ))}
                  </div>
                  </div>
                  {/* Desktop: de centimeters verschijnen hier zodra er een keuze is. */}
                  {samen && drogen && (
                    <div className="ds-kaart ds-drogen-dikte">
                      {/* Geen rode kader rond het geheel: elke laag die nog open staat kleurt zelf
                          rood (LaagKaart), anders stond er kader in kader met twee labels. */}
                      {/* Eigen klasse: `.ds-lbl` wordt op deze stap door een containerregel
                          verborgen, en die regel hoort bij de oude fasevraag. */}
                      <div className="ds-dikte-kop">{t.diktesKop}</div>
                      {diktePaneel}
                    </div>
                  )}
                </>
              )}

              {stap === 3 && vraagPc && (
                <>
                  {/*
                    De postcode als eigen stap tussen verwarming/stroom en het
                    droogplan, in hetzelfde grijze vak als de stroomvraag. Een apart
                    scherm buiten de simulator voelde als een andere site.
                  */}
                  {/*
                    Geen kop erboven en geen uitlegzin eronder (07-12-2026, op
                    vraag): het vak zegt het zelf, zoals bij de stroomvraag. Een
                    gekozen plaats (klik of Enter) start meteen het droogplan.
                  */}
                  {/*
                    De toegang hoort bij de werf, niet bij de contactgegevens
                    (07-12-2026, op vraag): ze stond in de boeking tussen naam en
                    adres. Zelfde kaartjes als de stroomvraag. Zonder verdiepingen
                    valt er niets naar boven te dragen, dus dan geen vraag.
                  */}
                  {metToegang && (
                  <div className={`ds-kaart ds-stroom ds-toegang${rood("toegang") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("toegang")}
                    <div className="ds-dikte-kop">{t.toegangKop}</div>
                    <div className="ds-stroomset" role="radiogroup" aria-label={t.toegangKop}>
                      {(["trap", "lift", "ladder", "geen"] as const).map((k) => (
                        <button key={k} type="button" role="radio" aria-checked={toegang === k}
                          className={`ds-stroomk${toegang === k ? " on" : ""}`}
                          onClick={() => {
                            setToegang(k);
                            // Postcode al gekend: even de keuze tonen, dan door naar het droogplan.
                            if (pcProef) window.setTimeout(() => { setZone(pcProef); naar(4, true); }, 280);
                          }}>
                          <span className="ds-stroom-beeld" aria-hidden="true">
                            <img src={TOEGANG_FOTO[k]} alt="" loading="lazy" decoding="async" />
                          </span>
                          <span className="ds-stroom-t">
                            <b>{t.toegang[k][0]}</b>
                            <small>{k === "ladder" || k === "geen" ? t.toegangEenmalig(`€ ${k === "geen" ? ACCESS_PROVISION_FEE : LADDER_FEE}`) : t.toegangIncl}</small>
                          </span>
                          <i className="ds-stroom-v" aria-hidden="true"><Vink grootte={13} /></i>
                        </button>
                      ))}
                    </div>
                  </div>
                  )}
                  <div className={`ds-kaart ds-stroom ds-pcstap${rood("pc") ? " ds-kaart--mist" : ""}`}
                    onInput={(e) => {
                      // Op gsm hangt de lijst met plaatsen onder het veld: schuif mee zodat ze zichtbaar is.
                      const el = e.currentTarget;
                      window.setTimeout(() => el.scrollIntoView({ block: "end", behavior: "smooth" }), 60);
                    }}>
                    {mistLabel("pc")}
                    <div className="ds-dikte-kop">{t.pcVulIn}</div>
                    <div className="ds-pc-veld">
                      <LeverplaatsZoeker
                        waarde={plaats}
                        land={plaats?.land ?? "BE"}
                        onLand={() => {}}
                        onKies={setPlaats}
                        landKeuze={false}
                        placeholder={t.pcVoorbeeld}
                        onGekozen={(p) => {
                          // Met verdiepingen volgt eerst de toegang; anders meteen door.
                          const z = zoneVoor(p.land, p.postcode);
                          if (!z || (metToegang && !toegang)) return;
                          setZone(z);
                          naar(4, true);
                        }}
                      />
                    </div>
                    {pcProef && pcTarief === null && (
                      <p className="ds-pc-uitslag" role="status">{t.pcOpMaat}</p>
                    )}
                  </div>
                </>
              )}
              {stap === 3 && !vraagPc && (
                <>
                  {/*
                    Op gsm staat de dikte hier, één laag per scherm: wie chape én
                    pleister droogt, zet eerst de chape en gaat dan door naar de
                    pleister. Samen op één scherm werd een lijst om door te scrollen.
                    Op desktop stond de dikte al bij de keuze.
                  */}
                  {deelNu.k === "dikte" && (
                    <>
                      <h2>{t.s4Kop}</h2>
                      {diktePaneel}
                    </>
                  )}
                  {/*
                    De vloerafwerking: een eigen scherm direct na de chapedikte, alleen
                    als er chape gedroogd wordt (opdracht V3 §3). Dezelfde fotorijen als
                    de stroomvraag. Niets voorgeselecteerd: tegels als standaard zou een
                    droogdoel aannemen dat de klant niet koos. De foto's staan in
                    public/simulator/ onder de namen uit de opdracht (§7.2); vervang het
                    bestand en de kaart volgt, zonder codewijziging.
                  */}
                  {deelNu.k === "afwerking" && (
                  <div className={`ds-kaart ds-stroom ds-v3${rood("afw") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("afw")}
                    <div className="ds-dikte-kop" id="ds-afw-kop">{t.v3.afwKop}</div>
                    <p className="ds-v3-sub">{t.v3.afwSub}</p>
                    <div className="ds-stroomset" role="radiogroup" aria-labelledby="ds-afw-kop">
                      {AFWERKINGEN.map((k) => (
                        <button key={k} type="button" role="radio" aria-checked={s.afwerking === k}
                          className={`ds-stroomk${s.afwerking === k ? " on" : ""}`}
                          onClick={() => setS((p) => ({ ...p, afwerking: k }))}>
                          <span className="ds-stroom-beeld" aria-hidden="true">
                            <img src={AFWERKING_FOTO[k]} alt="" width={148} height={116} loading="lazy" decoding="async" />
                          </span>
                          <span className="ds-stroom-t"><b>{t.v3.afwerking[k]}</b></span>
                          <i className="ds-stroom-v" aria-hidden="true"><Vink grootte={13} /></i>
                        </button>
                      ))}
                    </div>
                  </div>
                  )}
                  {/*
                    De verwarming: vier fotokaarten op een eigen scherm, vóór de stroom
                    (opdracht V3 §4). Ze vervangen "ja, de verwarming werkt / nee, nog
                    niet". De vervolgvraag "mag ze draaien tijdens het drogen?" is er
                    op 12-12-2026 op vraag weer uit: wie een verwarming aanduidt, zegt
                    dat ze werkt. Een ander type kiezen laat de stroomkeuze staan.
                  */}
                  {deelNu.k === "warm" && (
                  <div className={`ds-kaart ds-stroom ds-v3${rood("warm") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("warm")}
                    <div className="ds-dikte-kop" id="ds-warm-kop">{t.v3.warmKop}</div>
                    <p className="ds-v3-sub">{t.v3.warmSub}</p>
                    <div className="ds-stroomset" role="radiogroup" aria-labelledby="ds-warm-kop">
                      {VERWARMINGEN.map((k) => (
                        <button key={k} type="button" role="radio" aria-checked={s.verwarming === k}
                          className={`ds-stroomk${s.verwarming === k ? " on" : ""}`}
                          onClick={() => setS((p) => ({ ...p, verwarming: k }))}>
                          <span className="ds-stroom-beeld" aria-hidden="true">
                            <img src={VERWARMING_FOTO[k]} alt="" width={148} height={116} loading="lazy" decoding="async" />
                          </span>
                          <span className="ds-stroom-t"><b>{t.v3.verwarming[k][0]}</b><small>{t.v3.verwarming[k][1]}</small></span>
                          <i className="ds-stroom-v" aria-hidden="true"><Vink grootte={13} /></i>
                        </button>
                      ))}
                    </div>
                  </div>
                  )}
                  {deelNu.k === "stroom" && (
                  <div className={`ds-kaart ds-stroom${rood("stroom") ? " ds-kaart--mist" : ""}`}>
                    {mistLabel("stroom")}
                    <div className="ds-dikte-kop">{t.stroomKop}</div>
                    {/*
                      Vier rijen met een foto: een werfkast en een paddenstoel herkent
                      een aannemer aan het beeld, niet aan het woord. De foto's horen in
                      public/simulator/ als stroom-<sleutel>.webp; zolang er geen staat,
                      valt de rij terug op een tekening (zie onError).
                    */}
                    <div className="ds-stroomset" role="radiogroup" aria-label={t.stroomKop}>
                      {STROOM.map((k) => (
                        <button key={k} type="button" role="radio" aria-checked={stroom === k}
                          className={`ds-stroomk${stroom === k ? " on" : ""}`} onClick={() => setStroom(k)}>
                          <span className="ds-stroom-beeld" aria-hidden="true">
                            <img
                              src={`/simulator/stroom-${k}.webp`}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              onError={(e) => { e.currentTarget.style.display = "none"; }}
                            />
                            <i className="ds-stroom-ic"><StroomIcoon wat={k} /></i>
                          </span>
                          <span className="ds-stroom-t"><b>{t.stroom[k][0]}</b><small>{t.stroom[k][1]}</small></span>
                          <i className="ds-stroom-v" aria-hidden="true"><Vink grootte={13} /></i>
                        </button>
                      ))}
                    </div>
                  </div>
                  )}
                </>
              )}

              {stap === 4 && resultaat && (
                /*
                  Het droogplan beantwoordt "wat heb ik nodig" — niet "wat kost
                  het". Vandaar geen bedrag: de prijs hoort op de pakketpagina,
                  waar ook de huurduur, de korting en de btw staan. Eén bedrag
                  zonder die context nodigt uit tot vergelijken met iets anders
                  dan wat er geleverd wordt.

                  Ontvochtiging in l/24u en luchtverplaatsing in m³/u stonden
                  hier ook: getallen voor een technieker, niet voor iemand die
                  wil weten wanneer hij verder kan. "Huurduur" is daarom
                  "droog in ± x weken" geworden — hoe lang wij het toestel
                  uitlenen is ons probleem.
                */
                <div className="ds-plan">
                  {/*
                    Ontwerp 2 (keuze Brent, 04-12-2026): het getal waar het om
                    draait staat bovenaan en groot, in dagen. Niet meer "± 3
                    weken" — dat is vager dan de berekening werkelijk is, en
                    "wanneer kan ik verder" is de enige vraag die hier leeft.
                    De toestellen staan eronder als chips, en ze komen één voor
                    één op, in het tempo waarin de film ze in huis zet.
                  */}
                  <div className="ds-plan-teller">
                    <b>{Math.max(1, dagNu)}</b>
                    <small>{t.planDagen}</small>
                  </div>
                  {/*
                    De toestellen onder elkaar, als een rekensom met een totaal
                    (07-12-2026, op vraag): een rij chips las als losse labels,
                    niet als "zoveel van dit plus zoveel van dat". De rijen komen
                    nog altijd op in het tempo waarin de film ze plaatst.
                  */}
                  <ul className="ds-plan-lijst">
                    {planToestellen
                      .filter((it) => it.nu > 0)
                      .map((it) => (
                        <li key={it.k}>
                          <span>{t.toestelKort[it.k]}</span>
                          <b>{it.nu}×</b>
                        </li>
                      ))}
                    <li className="ds-plan-totaal">
                      <span>{t.planTotaal}</span>
                      <b>{t.toestelTel(geplaatstNu || aantalToestellen)}</b>
                    </li>
                  </ul>
                  {controle && (
                    <div className="ds-plan-controle" role="note">
                      <b>{t.v3.controleKop}</b>
                      {oordeel.redenen.map((r) => <p key={r}>{t.v3.controleReden[r]}</p>)}
                    </div>
                  )}
                  {/*
                    De knop staat er vanaf de eerste seconde (Brent 07-12-2026):
                    wie zijn antwoord al ziet, hoeft de film niet uit te kijken.
                    De knop is zelf de voortgangsbalk: hij vult zich in het tempo
                    van de film en staat helemaal groen zodra die uit is. Eén
                    plek, dus niets verspringt. Het scherm springt nog altijd
                    niet zelf door: de stap naar de prijs blijft een eigen keuze.
                  */}
                  {(() => {
                    const klaar = planKlaar;
                    return (
                      <div className="ds-plan-actie">
                        <small className="ds-plan-status" role="status">{klaar ? t.planKnopSub : t.planOpenen}</small>
                        <Link
                          className={`ds-plan-knop${klaar ? " klaar" : ""}`}
                          style={{ "--v": klaar ? 1 : filmDeel } as CSSProperties}
                          to={ctaHref}
                          onClick={bewaarStand}
                        >
                          <span>{ctaTekst}</span> <span className="ds-plan-pijl" aria-hidden="true">→</span>
                        </Link>
                      </div>
                    );
                  })()}
                </div>
              )}

              {stap === 4 && !resultaat && (
                <>
                  <h2>{maatwerk ? t.maatwerkKop : t.geenPakketKop}</h2>
                  <p className="ds-sub ds-sub--altijd">
                    {maatwerk ? t.maatwerkTekst(GROOTSTE) : t.geenPakketTekst}
                  </p>
                  <div className="ds-chips">
                    {maatwerk ? (
                      <a className="ds-book" href="https://survey.typeform.com/to/QJgaZgHX" target="_blank" rel="noopener">
                        {t.maatwerkKnop}
                      </a>
                    ) : (
                      /* Zonder berekend pakket valt er niets voor te vullen: de boekingsaanvraag, en wij stellen het samen. */
                      <Link className="ds-book" to={lp("/booking")}>{t.naarBoeking}</Link>
                    )}
                    <a className="ds-chip" href={`tel:${CONTACT.phoneE164}`}>{t.bel(CONTACT.phoneLocal)}</a>
                  </div>
                </>
              )}
            </div>

            <div className="ds-foot">
              <button className={stap === 4 && resultaat ? "ds-rond" : "ds-back"} type="button" aria-label={t.terug}
                // De eerste vraag heeft geen vorige: de knop houdt zijn plaats, zodat de balk niet verspringt.
                style={stap === 0 && !bouwScherm ? { visibility: "hidden" } : undefined}
                onClick={() =>
                  stap === 0 ? (bouwScherm ? setBouwScherm(false) : undefined)
                  : vraagPc ? setVraagPc(false)
                  : ruimteScherm ? setDeel(0)
                  // Terug uit de oppervlakte: naar renovatie/nieuwbouw, het scherm dat er net voor kwam.
                  : stap === 1 ? (naar(0), setBouwScherm(true))
                  : stap === 3 && deel3 > 0 ? setDeel3(deel3 - 1)
                  // Terug uit het droogplan: naar het laatste deelscherm (de stroom), niet naar het eerste.
                  : stap === 4 ? naar(3, false, deelSchermen.length - 1)
                  : naar(terug)
                }>
                {stap === 4 && resultaat ? (
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg>
                ) : (
                  t.terugKnop
                )}
              </button>
              {melding && <p className={`ds-melding${teVroeg ? " ds-melding--fout" : ""}`} role={teVroeg ? "alert" : "status"}>{melding}</p>}
              {/* De voortgang staat tussen Terug en Volgende, zoals in het ontwerp; in het droogplan is daar de boekknop. */}
              {stap < 4 && !melding && (
                /*
                  Eén punt per scherm van de werkelijke route (calculator V3): stap 3
                  telt zoveel punten als ze deelschermen heeft — met chape één meer
                  (de afwerking), op gsm ook de diktes. Zo klopt de voortgang voor
                  alleen pleister, alleen chape en allebei, zonder vaste nummers.
                */
                <ol className="ds-bar" aria-label={soort === "werf"
                  ? t.stapVan(balkNu, balkTotaal, balkNaam)
                  : t.stapVan(stapNr, zichtbareStappen.length, STAPPEN[stap])}>
                  {zichtbareStappen.map(({ naam, i }) => {
                    if (soort === "werf" && i === 0) {
                      return (
                        <Fragment key={naam}>
                          <li className={stap > 0 || bouwScherm ? "done" : "on"} aria-current={stap === 0 && !bouwScherm ? "step" : undefined} />
                          <li className={stap > 0 ? "done" : bouwScherm ? "on" : undefined} aria-current={stap === 0 && bouwScherm ? "step" : undefined} />
                        </Fragment>
                      );
                    }
                    if (soort === "werf" && i === 3) {
                      return (
                        <Fragment key={naam}>
                          {deelSchermen.map((d, j) => {
                            const klaar = stap > 3 || vraagPc || (stap === 3 && j < deel3);
                            const nu = stap === 3 && !vraagPc && j === deel3;
                            return <li key={`${d.k}-${j}`} className={klaar ? "done" : nu ? "on" : undefined} aria-current={nu ? "step" : undefined} />;
                          })}
                          {/* De postcode is een eigen stap vlak vóór het droogplan. */}
                          <li className={vraagPc ? "on" : stap > 3 ? "done" : undefined} aria-current={vraagPc ? "step" : undefined} />
                        </Fragment>
                      );
                    }
                    const klaar = i < stap;
                    const nu = i === stap;
                    return <li key={naam} className={klaar ? "done" : nu ? "on" : undefined} aria-current={nu ? "step" : undefined} />;
                  })}
                </ol>
              )}
              {/* De knop blijft staan, ook op de eerste stap: de keuze stuurt zelf door,
                  maar wie de knop zoekt moet hem op elke stap op dezelfde plek vinden. */}
              {stap < 4 ? (
                <button className={`ds-next${volgende.ok ? "" : " ds-next--mist"}`} type="button"
                  onClick={() =>
                    !volgende.ok ? setTeVroeg(true)
                    : vraagPc ? (pcProef && (setZone(pcProef), naar(4, true)))
                    : stap === 0 && !bouwScherm ? setBouwScherm(true)
                    : gsm && stap === 1 && deel === 0 ? setDeel(1)
                    : stap === 3 && !laatsteDeel ? setDeel3(deel3 + 1)
                    : naar(verder)
                  }>
                  {volgende.label}
                </button>
              ) : resultaat ? (
                /* De knop naar het pakket staat in het droogplan zelf; hier blijft
                   alleen "opnieuw". Op een gsm past hij daar niet onder de lijst: dan
                   staat hij hier, tussen Terug en Opnieuw (CSS toont er telkens één). */
                <>
                {/*
                  Gsm: de knop naar het pakket staat hier, tussen terug en
                  opnieuw (07-12-2026, op vraag). In de kaart viel hij half onder
                  de voet en las hij als een blok in een blok.
                */}
                <Link
                  className={`ds-plan-knop ds-plan-knop--voet${planKlaar ? " klaar" : ""}`}
                  style={{ "--v": planKlaar ? 1 : filmDeel } as CSSProperties}
                  to={ctaHref}
                  onClick={bewaarStand}
                >
                  <span>{ctaTekst}</span> <span className="ds-plan-pijl" aria-hidden="true">→</span>
                </Link>
                <button className="ds-rond ds-rond--rechts" type="button" aria-label={t.opnieuwBeginnen} title={t.opnieuw} onClick={() => { try { sessionStorage.removeItem(STAND_SLEUTEL); } catch { /* niets te wissen */ } setS(START); setDrogen(null); setLaagGezet([]); naar(0); }}>
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" /></svg>
                </button>
                </>
              ) : (
                <button
                  className="ds-back ds-back--rechts"
                  type="button"
                  onClick={() => {
                    setS(START);
                    setDrogen(null);
                    setLaagGezet([]);
                    naar(0);
                  }}
                >
                  {t.opnieuw}
                </button>
              )}
            </div>
            </>
            )}
          </section>
          )}

          {/* ───────────── tekening ───────────── */}
          <section className="ds-stage" data-schuift={overgang ? "" : undefined} aria-label={t.tekening}>
            {/*
              Geen legende meer in de rechterbovenhoek (04-12-2026). Vier
              kleurvakjes met "Droger, Ventilator, Kachel, Vocht" stonden er op
              elke stap, ook op de vragen waar nog geen enkel toestel in beeld
              was — en wie de tekening ziet, herkent een ventilator zonder
              bijschrift. De badge erboven was om dezelfde reden al verdwenen.
            */}

            <div className="ds-canvas">
              {/* Dezelfde scène als foto: vult de randen die de 3D tijdens het meegroeien niet dekt. */}
              {overgang && <StartBeeld />}
              <IsoHouseAuto
                startBeeld={s === START && stap === 0 && wsPlekken.length === 0}
                woning={woning}
                breedte={breedte}
                // Nieuwbouw: wit gecrepied, met de straat van na 1990 (periode.ts).
                periode={nieuwbouw ? "na1990" : undefined}
                verdiepingen={lagen}
                dak={dak}
                kamers={kamers}
                openingen={plan.openingen}
                trappen={plan.trappen}
                ramen={plan.ramen}
                open={soort === "water" ? (buitenEerst !== null ? stormOpen : wsPassend.length > 0 || wsOorzaak === "lek") : (stap >= 2 && !(stap === 4 && filmKlaar)) || (stap === 1 && toonPlan)}
                /* Vanaf de ruimtes blijft de verdieping in beeld die de bezoeker het laatst aanpaste of
                   bekeek; terug naar het gelijkvloers liet zijn kamers boven verdwenen lijken. */
                actief={soort === "water" ? wsToonVerd : stap === 4 ? toonVerd : stap >= 1 ? verd : 0}
                kelder={soort === "water" && scene.kelder}
                plaatsingen={filmKlaar ? GEEN_PLAATSINGEN : plaatsingen}
                // Onder de 3D-straat speelt de film niet: anders tekenen twee 3D-scènes tegelijk.
                werkend={stap === 4 && !!resultaat && !filmKlaar && !straatAan}
                materiaal={stap === 4 && filmKlaar ? { ...materiaal, vocht: 0 } : materiaal}
                cyclus={CYCLUS}
                filmPlan={filmSeg}
                filmRonde={ronde}
              >
                {(metEffect || (soort === "water" && (ws?.nat.length ?? 0) > 0)) && (
                  <Suspense fallback={null}>
                    <OorzaakEffect oorzaak={wsOorzaak} hersteld={ws?.hersteld === "ja"} droog={ws?.waterStaat === "nee"} dak={dak} nat={ws?.nat ?? []} omvang={ws?.omvang ?? null} grootte={ws?.grootte ?? null} kamers={ws?.kamers ?? null} m2={ws?.m2 ?? null} water={ws?.waterStaat !== "nee"} droogfilm={soort === "water" && wsScherm >= 6 ? wsFilm : 0} onDroogplan={setWsPlan} schimmel={ws?.schimmel ?? false} sinds={ws?.sinds ?? null} heelOpen={ws?.zolder === "ingericht"} />
                  </Suspense>
                )}
              </IsoHouseAuto>
              <StraatLaag stand={straat} toestellen={straatToestellen} onZichtbaar={setStraatAan} />
              {/* The storm over the whole picture, street included: OverstromingEffect and DakEffect set --storm and --flits. */}
              {(wsOorzaak === "overstroming" || wsOorzaak === "dak") && <div className="ds-storm" aria-hidden="true" />}
              {/* Smoke, firelight and the blue lights over the whole picture: BluswaterEffect sets --rook, --gloed and --zwaai. */}
              {wsOorzaak === "bluswater" && <div className="ds-brand" aria-hidden="true" />}
              {/* "Detail A — doorsnede" weg (07-12-2026, op vraag): het leidde af van de woning zelf. */}
              {stap === 4 && resultaat && !straatAan && (
                <DagTeller
                  key={`${filmSeg?.modus}-${toonVerd}-${resultaat.dagen}-${ronde}-${filmKlaar}-${handmatig}`}
                  segment={filmSeg}
                  naam={verdiepingNaam(toonVerd, lagen, dak, taal)}
                  geplaatst={perLaag[toonVerd] ?? 0}
                  dagen={resultaat.dagen}
                  water={resultaat.water}
                  klaar={filmKlaar}
                />
              )}
              {stap === 4 && resultaat && (straatAan || (plattegrond && straatKan)) && (
                <button type="button" className="ds-straat3d-knop" onClick={() => { if (straatAan) opnieuwAfspelen(); setPlattegrond(straatAan); }}>
                  {straatAan ? t.toonPlattegrond : t.toonStraat}
                </button>
              )}
              {stap === 4 && resultaat && filmKlaar && !straatAan && (
                <button type="button" className="ds-herhaal" onClick={opnieuwAfspelen}>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5v3h3" /></svg>
                  {t.opnieuwAfspelen}
                </button>
              )}
            </div>

            <div className="ds-sfoot">
              {/* Alleen het rode merkteken linksonder: het woordmerk met "DROOGSIMULATOR"
                  eronder werd een tweede kop in een hoek waar niets te lezen valt. */}
              <span className="ds-vlag"><img src="/simulator/merk-v.webp" alt="Vernast" width={159} height={140} /></span>
              {/* Meerdere natte verdiepingen: het huis kan er maar één opensnijden,
                  dus wisselen tabs eronder tussen de verdiepingen (van main). */}
              {soort === "water" && wsTabs && (
                <div className="ds-tabs ds-tabs-ws" role="tablist" aria-label={t.verdieping}>
                  {[...wsPassend].sort((a, b) => verdiepingVan(a, scene.lagen) - verdiepingVan(b, scene.lagen)).map((p) => {
                    const v = verdiepingVan(p, scene.lagen);
                    return (
                      <button key={p} type="button" role="tab" aria-selected={wsToonVerd === v} className={wsToonVerd === v ? "on" : undefined} onClick={() => setWsKijk(p)}>
                        {WS_COPY[taal].plekken[p]}
                      </button>
                    );
                  })}
                </div>
              )}
              {/*
                Geen verdiepingstabs meer op het droogplan (07-12-2026, op vraag):
                "Gelijkvloers · 4 toestellen" herhaalde wat de lijst in de kaart
                al optelt, en lag over de tekening.
              */}
              {/*
                Geen bedrag op het droogplan (keuze Brent, 04-12-2026). Het plan
                zegt wat er komt en hoe lang het duurt; de prijs hoort op de
                pakketpagina, waar de huurduur, de korting en de btw erbij
                staan. Eén bedrag zonder die context nodigt uit tot vergelijken
                met iets anders dan wat er geleverd wordt — en het scherm gaat
                daar toch vanzelf naartoe.
              */}
            </div>
          </section>
        </main>
      </div>

    </div>
  );
}

/*
  Eén tekening van een hoek van een kamer, drie keer: bij chape licht de vloer op,
  bij pleister de twee muren, bij allebei alles. Losse symbooltjes (een balk, een
  vlak) vertelden niet waar ze zaten; hier zie je meteen welk deel van de kamer
  nat is.
*/
function DroogIcoon({ wat }: { wat: "chape" | "pleister" | "beide" }) {
  const vloerAan = wat !== "pleister";
  const muurAan = wat !== "chape";
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      {/* linkermuur, rechtermuur, vloer — in die volgorde, zodat de vloer vooraan ligt */}
      <path d="M3 16V7l9-5v9z" fill={muurAan ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" opacity={muurAan ? 1 : 0.35} />
      <path d="M21 16V7l-9-5v9z" fill={muurAan ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" opacity={muurAan ? 0.72 : 0.35} />
      <path d="M12 11l9 5-9 5-9-5z" fill={vloerAan ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" opacity={vloerAan ? 1 : 0.35} />
    </svg>
  );
}

/*
  Vier tekens voor wat er op de werf hangt. Foto's zouden hier beter zijn — die
  van een werfkast en een paddenstoel herkent een aannemer meteen — maar zolang
  ze er niet zijn tekenen we ze: een stopcontact, een kast op pootjes, een
  verdeelkast op een statief, en een stekker met een streep erdoor.
*/
function StroomIcoon({ wat }: { wat: Stroom }) {
  const g = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (wat === "stopcontact") return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...g}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" /><circle cx="9" cy="12" r="1.3" /><circle cx="15" cy="12" r="1.3" />
    </svg>
  );
  if (wat === "werfkast") return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...g}>
      <rect x="4.5" y="3.5" width="15" height="13" rx="2" /><path d="M7 17v3M17 17v3M8 7h3M8 11h3M15 7h1.5M15 11h1.5" />
    </svg>
  );
  if (wat === "verdeelkast") return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...g}>
      <rect x="6" y="3.5" width="12" height="8" rx="2" /><path d="M12 11.5V20M8 20h8M9 7h2M14 7h1" />
    </svg>
  );
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...g}>
      <path d="M9 7V4M15 7V4M7.5 7h9v4a4.5 4.5 0 0 1-9 0zM12 15.5V20M4 4l16 16" />
    </svg>
  );
}

const VerhuurSimulatorPage = () => <DroogSimulator soort="werf" />;

function Foto({ sleutel, children }: { sleutel: FotoSleutel; children: ReactNode }) {
  const src = sleutel.startsWith("woning-") ? `/simulator/${sleutel}-foto-v2.webp` : fotoVoor(sleutel);
  const desktopSrc = sleutel.startsWith("woning-") ? `/simulator/${sleutel}-panorama-v1.webp` : null;
  // De woningkaarten zijn het eerste wat je ziet: niet lazy (dat stelt ze uit tot na de
  // layout, met lage prioriteit) maar meteen en met voorrang. React 18 kent
  // fetchPriority nog niet als prop, vandaar de attribuutnaam in kleine letters.
  return src ? (
    <picture>
      {desktopSrc && <source media="(min-width: 900px)" srcSet={fotoSrcSet(desktopSrc)} sizes="22vw" />}
      <img className="ds-foto" src={src.replace(/\.webp$/, "-640.webp")} srcSet={fotoSrcSet(src)} sizes="(max-width: 899px) 45vw, 22vw" alt="" decoding="async" {...{ fetchpriority: "high" }} />
    </picture>
  ) : <>{children}</>;
}

/** "Gelijkvloers", "+ 1 verdiep", "+ 2 verdiepen + zolder" — what n bouwlagen mean under this roof. */
/** "Alleen gelijkvloers", "Gelijkvloers + 1 verdiep + zolder" — the whole house in words. */
function woningLagen(n: number, dak: Dak, t: SimCopy): string {
  return n === 1 ? t.alleenGelijkvloers : t.gelijkvloersMet(lagenUitleg(n, dak, t));
}

function lagenUitleg(n: number, dak: Dak, t: SimCopy): string {
  if (n === 1) return t.gelijkvloers;
  const zolder = isZolder(n - 1, n, dak);
  const verd = n - 1 - (zolder ? 1 : 0);
  return [verd > 0 ? t.plusVerdiep(verd) : "", zolder ? t.plusZolder : ""].filter(Boolean).join(" ");
}

/**
 * Icon of the same house as the photo: `lagen` storeys under roof `dak`,
 * door on the left, two windows per storey. It carries the choice, so the
 * tile reads without its label.
 */
/*
  De verdiepingstegels droegen een huisje met ramen — vier keer hetzelfde huis in
  34 px, waarop alleen de hoogte verschilde. Een trap zegt het in één blik: elke
  trede is een verdieping, de vlakke plaat is een gelijkvloers.
*/
function TrapIcoon({ lagen }: { lagen: number }) {
  const treden = Math.max(0, lagen - 1);
  // Vaste trede en optrede, gecentreerd in het vak: zo groeit de trap mee met het
  // aantal verdiepingen in plaats van telkens even hoog uitgerekt te worden.
  const TREDE = 11, OPTREDE = 8, GROND = 38;
  const x0 = (48 - treden * TREDE) / 2;
  const d = treden === 0
    ? `M10 ${GROND}V${GROND - 5}H38V${GROND}Z`
    : `M${x0} ${GROND}${Array.from({ length: treden }, (_, i) => `V${GROND - (i + 1) * OPTREDE}H${x0 + (i + 1) * TREDE}`).join("")}V${GROND}Z`;
  return (
    <svg className="ds-hk-ico" viewBox="0 0 48 42" aria-hidden="true">
      <path d={d} fill="currentColor" />
      <line x1={3} x2={45} y1={37.4} y2={37.4} stroke="currentColor" strokeWidth={1.2} opacity={0.35} />
    </svg>
  );
}

function HuisIcoon({ dak, lagen }: { dak: Dak; lagen: number }) {
  const W = 36, x = 6, lh = 8, y1 = 38, y0 = y1 - lagen * lh;
  return (
    <svg className="ds-hk-ico" viewBox="0 0 48 42" aria-hidden="true">
      <rect className="muur" x={x} y={y0} width={W} height={lagen * lh} rx={1} />
      {Array.from({ length: lagen - 1 }, (_, i) => (
        <line key={`v${i}`} className="vloer" x1={x} x2={x + W} y1={y1 - (i + 1) * lh} y2={y1 - (i + 1) * lh} />
      ))}
      {Array.from({ length: lagen }, (_, i) => {
        const y = y1 - (i + 1) * lh + 2.5;
        return (
          <g key={`r${i}`}>
            {i === 0 ? <rect className="raam" x={x + 5} y={y - 0.5} width={4} height={lh - 2} /> : <rect className="raam" x={x + 5} y={y} width={5} height={3.5} />}
            <rect className="raam" x={x + 15} y={y} width={5} height={3.5} />
            <rect className="raam" x={x + 25} y={y} width={5} height={3.5} />
          </g>
        );
      })}
      {dak === "zadeldak" && <path className="dak" d={`M${x - 3} ${y0}L${x + W / 2} ${y0 - 11}L${x + W + 3} ${y0}Z`} />}
      {dak === "plat" && <rect className="dak" x={x - 2} y={y0 - 3} width={W + 4} height={3} />}
      {dak === "lessenaar" && <path className="dak" d={`M${x - 3} ${y0}L${x - 3} ${y0 - 10}L${x + W + 3} ${y0 - 2}L${x + W + 3} ${y0}Z`} />}
      <line className="grond" x1={2} x2={46} y1={y1 + 0.8} y2={y1 + 0.8} />
    </svg>
  );
}

/** Wat de bezoeker per laag te zien krijgt: een echte foto, wat het is, waar hij het ziet. De teksten staan in de COPY (`laag`). */
/** 8 cm chape: wel te kiezen, maar rekent met het pakket van 7 cm. */
type Stroom = "stopcontact" | "werfkast" | "verdeelkast" | "geen";
const STROOM: Stroom[] = ["stopcontact", "werfkast", "verdeelkast", "geen"];

const ACHT = "8";
/** Het zwaarste chapepakket dat de catalogus wél kent. */
const ZWAARSTE_CD = CD_VALUES[CD_VALUES.length - 1];

const LAAG = {
  pd: {
    waarden: PD_VALUES,
    standaard: DEFAULT_PD,
    fotos: {
      0: "/simulator/pleister-0cm-v3.webp",
      1: "/simulator/pleister-1cm-v3.webp",
      2: "/simulator/pleister-2cm-v3.webp",
      3: "/simulator/pleister-3cm-v3.webp",
    } as Record<number, string>,
    fotoStandaard: "/simulator/pleister-2cm-v3.webp",
    fotoBreedte: 1024,
    fotoPositie: "50% 50%",
    // Vuistregel: ± 1 week per cm zonder droger.
    weken: (cm: number) => cm,
  },
  cd: {
    waarden: CD_VALUES,
    standaard: DEFAULT_CD,
    // Nieuwe bestandsnaam, niet de oude overschreven: zie VERSIE in fotos.ts.
    fotos: {
      0: "/simulator/chape-0cm-v3.webp",
      5: "/simulator/chape-5cm-v3.webp",
      6: "/simulator/chape-6cm-v3.webp",
      7: "/simulator/chape-7cm-v3.webp",
    } as Record<number, string>,
    fotoStandaard: "/simulator/chape-6cm-v3.webp",
    // Staand 1024×1536: scherp genoeg voor de banner over de volle breedte als chape de enige laag is.
    fotoBreedte: 1024,
    fotoPositie: "50% 50%",
    // Vuistregel: 1 week per cm tot 4 cm, daarboven 2 weken per extra cm.
    weken: (cm: number) => (cm <= 4 ? cm : 4 + 2 * (cm - 4)),
  },
} as const;

const Vink = ({ grootte = 10 }: { grootte?: number }) => (
  <svg width={grootte} height={grootte} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 6.3l2.3 2.3 4.7-5" />
  </svg>
);

/**
 * De foto die het dichtst bij `cm` ligt zonder dikker te zijn; is er geen
 * dunnere, dan de dunste die er is. Zo klopt de volgorde op het scherm ook voor
 * een maat waarvoor nog geen foto gerenderd is.
 */
function dichtsteFoto(fotos: Record<number, string>, cm: number): string | undefined {
  const maten = Object.keys(fotos).map(Number).sort((a, b) => a - b);
  const onder = maten.filter((m) => m <= cm);
  const m = onder.length ? onder[onder.length - 1] : maten[0];
  return m === undefined ? undefined : fotos[m];
}

/**
 * Eén laag (pleisterwerk of chape): foto, de gekozen dikte op ware grootte, en
 * de keuzes Geen / de catalogusmaten / weet niet. "Geen" is een antwoord, geen
 * uitgeschakelde kaart: de laag is droog en telt niet mee.
 */
function LaagKaart({ laag, gekozen, onKies, solo = false, gezet = false, mist = false }: { laag: "pd" | "cd"; gekozen: string; onKies: (v: string) => void; solo?: boolean; gezet?: boolean; mist?: boolean }) {
  const t = useCopy(COPY);
  const [getypt, setGetypt] = useState<string | null>(null);
  const L = { ...LAAG[laag], ...t.laag[laag] };
  const droog = gekozen === "geen";
  const onbekend = gekozen === "onbekend";
  // De lat loopt bij de chape tot 8, want die maat staat wel op het scherm.
  const max = Math.max(...L.waarden.map(Number), laag === "cd" ? Number(ACHT) : 0);
  // 8 cm staat op de lat op haar eigen plek, maar rekent met de zwaarste maat.
  const cm = droog ? 0 : gekozen === ACHT ? Number(ACHT) : Number(onbekend ? L.standaard : gekozen);
  /*
    8 cm chape heeft geen eigen foto en viel terug op `fotoStandaard` — die van
    6 cm. Op het scherm werd 8 cm daardoor dúnner dan 7 cm (Brent, 15-12-2026).
    Nu zakt een onbekende maat naar de dikste foto die er wél is, zodat dikker
    kiezen nooit een dunnere laag toont.
  */
  const foto = L.fotos[cm] ?? dichtsteFoto(L.fotos, cm) ?? L.fotoStandaard;
  const fotoKlein = foto.replace(/\.webp$/, "-360.webp");
  /*
    Geen "niet nat"-knop meer: wát er nat is, zegt de bezoeker een stap eerder.
    Stond die hier toch, dan kon hij een laag kiezen en ze hier weer uitzetten —
    twee plaatsen voor dezelfde vraag.
  */
  /*
    De catalogus kent chape tot 7 cm, maar 8 cm wordt gegoten en de bezoeker moet
    dat kunnen zeggen (keuze Brent, 30-11-2026). Die knop rekent met het pakket
    van 7 cm: er bestaat geen zwaarder chapepakket. Publiceert het portaal er ooit
    een met dikte 8, dan staat hij hier vanzelf en vervalt deze uitzondering.
  */
  const keuzes: { v: string; groot: ReactNode; klein: string }[] = [
    ...L.waarden.map((v) => ({ v, groot: <>{v}<small> cm</small></>, klein: "" })),
    ...(laag === "cd" ? [{ v: ACHT, groot: <>8<small> cm</small></>, klein: "" }] : []),
  ];
  /*
    De dikte is ook een veld: wie weet dat zijn chape 7 cm is, typt dat liever dan
    hem van de lat te plukken. Wat getypt wordt springt bij blur naar de
    dichtstbijzijnde maat die de catalogus kent — 0 of minder betekent "niet nat".
  */
  const dichtbij = (n: number) =>
    L.waarden.reduce((a, b) => (Math.abs(Number(b) - n) < Math.abs(Number(a) - n) ? b : a));
  const dikte = (
    <label className={`ds-laagk-veld${droog ? " uit" : ""}`}>
      <input
        type="text"
        inputMode="numeric"
        value={getypt ?? (droog ? "0" : String(cm))}
        aria-label={t.dikte(L.titel)}
        onFocus={(e) => e.currentTarget.select()}
        onChange={(e) => setGetypt(e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
        onBlur={() => {
          if (getypt !== null && getypt !== "") {
            const n = Number(getypt);
            onKies(n <= 0 ? "geen" : dichtbij(n));
          }
          setGetypt(null);
        }}
        onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
      />
      <span>cm</span>
    </label>
  );
  // Solo (maar één laag in deze fase): de foto wordt een banner over de volle breedte die de vrije
  // hoogte opneemt, met naam en dikte erop; anders rekt één kaart uit tot gaten.
  return (
    <section className={`ds-laagk${droog ? " uit" : ""}${solo ? " ds-laagk--solo" : ""}${gezet ? " gezet" : ""}${mist ? " ds-laagk--mist" : ""}`} aria-label={L.titel}>
      {mist && <span className="ds-mist-label" role="alert">{t.vulDitIn}</span>}
      <figure className="ds-laagk-foto">
        <img src={fotoKlein} srcSet={`${fotoKlein} 360w, ${foto.replace(/\.webp$/, "-640.webp")} 640w, ${foto} ${L.fotoBreedte}w`} sizes={solo ? "(max-width: 899px) 92vw, 640px" : "(max-width: 899px) 30vw, 260px"} alt="" style={{ objectPosition: L.fotoPositie }} loading="lazy" decoding="async" />
        {droog && <span className="ds-laagk-badge">{t.nietNatBadge}</span>}
        {solo ? (
          <figcaption className="ds-laagk-band">
            <span><h3>{L.titel}</h3>{L.onderschrift}</span>
            <InfoKnop gangbaar={L.gangbaar} tip={L.tip} titel={L.titel} />
            <output>{dikte}</output>
          </figcaption>
        ) : null}
      </figure>
      <div className="ds-laagk-inh">
        {!solo && (
          <div className="ds-laagk-kop">
            <h3>{L.titel}</h3>
            <InfoKnop gangbaar={L.gangbaar} tip={L.tip} titel={L.titel} />
            <output>{dikte}</output>
          </div>
        )}
        <p className="ds-laagk-wat">{L.wat}</p>
        <div className="ds-ware" style={{ "--max": max } as CSSProperties}>
          <em>{t.dikteSleep}</em>
          <div className="ds-ware-lat">
            <WareSchuif laag={laag} cm={cm} max={max} onKies={onKies} />
          </div>
          <div className="ds-ware-schaal">{Array.from({ length: max + 1 }, (_, i) => <span key={i}>{i}</span>)}</div>
        </div>
        <div className="ds-dk" role="radiogroup" aria-label={t.dikte(L.titel)}>
          {keuzes.map((k) => (
            <button key={k.v} type="button" role="radio" aria-checked={gekozen === k.v} className={`${k.v === "geen" ? "geen" : ""}${gekozen === k.v ? " on" : ""}`} onClick={() => onKies(k.v)}>
              {k.v === "geen" && <span className="vink"><Vink /></span>}
              <b>{k.groot}</b>
              {k.klein ? <i>{k.klein}</i> : null}
            </button>
          ))}
        </div>
        {/*
          Wie de dikte niet weet hoeft niet te gokken: een eigen knop onder de
          maten, niet als vierde knop ertussen — daar las "weet niet" als een
          lege maat. Hij telt wél als antwoord: de knop "volgende" gaat er mee
          aan, want "ik weet het nog niet" is iets zeggen, niets doen niet.
        */}
        <button type="button" className={`ds-dk-niet${onbekend ? " on" : ""}`} aria-pressed={onbekend} onClick={() => onKies("onbekend")}>
          <span className="vink"><Vink grootte={12} /></span>
          {t.weetNietLang}
        </button>

      </div>
    </section>
  );
}

/**
 * Het i-knopje naast de naam van een laag: wat gangbaar is, en waar je het kunt
 * aflezen. Stond eerst als twee zinnen onder de diktekeuze, maar dat maakte de
 * kaart een regel of drie te lang — en wie de dikte wél weet, leest het nooit.
 * Nu is het een knop die je indrukt: dicht standaard, open op verzoek.
 */
function InfoKnop({ gangbaar, tip, titel }: { gangbaar: string; tip?: string; titel: string }) {
  const t = useCopy(COPY);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const dicht = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", dicht);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", dicht);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <span className="ds-info" ref={wrap}>
      <button type="button" className={`ds-info-k${open ? " on" : ""}`} aria-expanded={open}
        aria-label={t.dikteUitleg(titel)} onClick={() => setOpen((o) => !o)}>
        i
      </button>
      {open && (
        <span className="ds-info-pop" role="dialog" aria-label={t.dikteUitleg(titel)}>
          <b>{gangbaar}</b>
          {tip ? <span>{tip}</span> : null}
        </span>
      )}
    </span>
  );
}

/**
 * De lat op ware grootte als schuif: een onzichtbare native range erover, zodat
 * slepen, toetsenbord en schermlezer gewoon werken. Hij springt naar "geen" of
 * naar een catalogusmaat: andere diktes kent de berekening niet.
 */
function WareSchuif({ laag, cm, max, onKies }: { laag: "pd" | "cd"; cm: number; max: number; onKies: (v: string) => void }) {
  const t = useCopy(COPY);
  const L = { ...LAAG[laag], ...t.laag[laag] };
  // 8 cm chape is geen catalogusmaat, maar wel een knop (die rekent met het zwaarste pakket):
  // zonder stop op de schuif snapte slepen altijd terug naar 7.
  const extra = laag === "cd" && !L.waarden.includes(ACHT) ? [{ cm: Number(ACHT), v: ACHT }] : [];
  const stops: { cm: number; v: string }[] = [{ cm: 0, v: "geen" }, ...L.waarden.map((v) => ({ cm: Number(v), v })), ...extra];
  const dichtst = (x: number) => stops.reduce((b, s) => (Math.abs(s.cm - x) < Math.abs(b.cm - x) ? s : b), stops[0]);
  const huidig = stops.findIndex((s) => s.cm === cm);
  const naar = (i: number) => onKies(stops[Math.max(0, Math.min(stops.length - 1, i))].v);
  /*
    Tijdens het slepen beweegt alleen de lat zelf mee; de maat wordt pas gekozen bij
    loslaten. Koos elke tussenstand al een maat, dan renderden foto, kaart en 3D
    midden in de sleep opnieuw, verloor Chrome de pointer (lostpointercapture) en
    bleef de schuif één maat verder hangen: 8 cm was niet te bereiken.
  */
  const [sleep, setSleep] = useState<number | null>(null);
  const drukt = useRef(false);
  const kies = (x: number) => {
    const s = dichtst(x);
    if (s.cm !== cm) onKies(s.v);
  };
  const los = () => {
    if (!drukt.current) return;
    drukt.current = false;
    if (sleep !== null) kies(sleep);
    setSleep(null);
  };
  const toon = sleep ?? cm;
  return (
    <>
    <i style={{ width: `${(toon / max) * 100}%`, transition: sleep !== null ? "none" : undefined }} />
    <input
      type="range"
      className="ds-ware-schuif"
      min={0}
      max={max}
      step={0.05}
      value={toon}
      aria-label={t.dikteCm(L.titel)}
      aria-valuetext={cm === 0 ? t.nietNat : `${cm} cm`}
      onPointerDown={() => { drukt.current = true; }}
      onChange={(e) => {
        const x = Number(e.target.value);
        // Schermlezer of andere invoer zonder muis: meteen kiezen.
        if (drukt.current) setSleep(x);
        else kies(x);
      }}
      onPointerUp={los}
      onPointerCancel={los}
      onLostPointerCapture={los}
      onKeyDown={(e) => {
        // Pijltjes: naar de vorige of volgende maat, niet per 0,05 cm.
        const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        naar((huidig < 0 ? stops.indexOf(dichtst(cm)) : huidig) + d);
      }}
    />
    </>
  );
}

function DagTeller({ segment, naam, geplaatst, dagen, water, klaar }: {
  segment?: Segment; naam: string; geplaatst: number; dagen: number; water: number; klaar: boolean;
}) {
  const t = useCopy(COPY);
  const taal = useTaal();
  const [k, setK] = useState(klaar || !segment ? 1 : 0);
  useEffect(() => {
    if (klaar || !segment || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setK(1);
      return;
    }
    // Zelfde klok als de 3D: die meldt wanneer zijn film echt begint; wacht hij nog
    // op zijn modellen, dan staat de teller stil; zonder 3D telt hij vanaf nu.
    let start = filmStatus.wacht ? Infinity : performance.now();
    const opStart = (e: Event) => { start = (e as CustomEvent<number>).detail; };
    const opWacht = () => { start = Infinity; };
    window.addEventListener(FILM_START, opStart);
    window.addEventListener(FILM_WACHT, opWacht);
    const id = window.setInterval(() => setK(voortgangNa(segment, Math.max(0, (performance.now() - start) / 1000))), 120);
    return () => {
      window.clearInterval(id);
      window.removeEventListener(FILM_START, opStart);
      window.removeEventListener(FILM_WACHT, opWacht);
    };
  }, [segment, klaar]);

  if (!klaar && segment?.modus === "plaatsen") {
    return (
      <div className="ds-kteller">
        <span>
          <b>{Math.floor(k * geplaatst + 1e-6)}</b>{t.vanGeplaatst(geplaatst)}
        </span>
        <div className="ds-meter ds-meter--plaats" aria-hidden="true">
          <i style={{ width: `${Math.max(3, k * 100)}%` }} />
        </div>
        <small>{naam}</small>
      </div>
    );
  }
  const dag = klaar || !segment ? dagen : Math.max(1, Math.floor(segment.dagVan + (segment.dagTot - segment.dagVan) * k + 1e-6));
  const alles = dag >= dagen;
  const laagDroog = !klaar && !!segment && k >= 1;
  return (
    <div className="ds-kteller">
      <span>
        {t.dag} <b>{dag}</b>{t.van(dagen)}
      </span>
      {/* Blue = moisture left in the house; once dry the bar turns full and green. */}
      <div className={alles ? "ds-meter ds-meter--droog" : "ds-meter"} aria-hidden="true">
        <i style={{ width: alles ? "100%" : `${Math.max(3, (1 - dag / dagen) * 100)}%` }} />
      </div>
      <small>{alles ? t.allesDroog : t.droogt(naam)}</small>
      {/* Litres pulled out of the house so far, on the same clock as the days. */}
      <p className="ds-liter">
        <b>{Math.round((dag / dagen) * water).toLocaleString(NUMBER_LOCALE[taal])}</b>{t.afgevoerd}
      </p>
      {laagDroog && (
        <div className="ds-stempel" aria-hidden="true">
          {t.stempel}
          <small>{t.stempelDag(naam, segment.dagTot)}</small>
        </div>
      )}
    </div>
  );
}


export default VerhuurSimulatorPage;
