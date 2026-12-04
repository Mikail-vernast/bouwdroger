import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import IsoHouse from "@/components/simulator/IsoHouse";
import IsoHouseAuto from "@/components/simulator/IsoHouseAuto";
import WaterschadeAanvraag from "@/components/simulator/WaterschadeAanvraag";
import { COPY as WS_COPY, type Antwoorden as WsAntwoorden } from "@/components/simulator/WaterschadeAanvraag.copy";
import { BLUS_OPEN, DAK_OPEN, lekKamer, OVERSTROMING_OPEN } from "@/components/simulator/waterschade/plaatsing";
import { passend, verdiepingVan, wsBreedte, wsScene, type Plek as WsPlek } from "@/components/simulator/waterschadeScene";

// The cause animation lives in the 3D chunk (it pulls in three.js): only loaded once a cause is picked.
const OorzaakEffect = lazy(() => import("@/components/simulator/waterschade/OorzaakEffect"));
import { materiaalVoor } from "@/huis3d/materiaal";
import { voorlaadToestellen } from "@/huis3d/3d/modellen";
import { budget3D, heeftStraat, straatBeelden, voorlaad } from "@/huis3d/3d/bestanden";
import { type Tempo } from "@/lib/droogTempo";
import { Bouwfilm, FaseKnoppen, FaseRegels } from "@/components/simulator/Bouwfilm";
import { DROOG_DUUR, FILM_START, FILM_WACHT, filmStatus, plaatsDuur, voortgangNa, type FilmPlan } from "@/huis3d/film";
import { fotoSrcSet, fotoVoor, huisFoto, type FotoSleutel } from "@/components/simulator/fotos";
import {
  FASE,
  dakTekst,
  faseInTaal,
  watTekst,
  woningTekst,
  kamerNaam,
  maxKamers,
  maxKamersBijOppervlakte,
  MAX_VERDIEPINGEN,
  BREEDTES,
  MIN_KAMERS,
  LAGEN_PER_FASE,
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
import { CAT } from "@/data/verhuur";
import { catInTaal } from "@/data/verhuur.fr";
import { extraNaarQuery } from "@/lib/booking";
import { CONTACT } from "@/lib/site";
import { useSeo } from "@/data/seo";
import { NUMBER_LOCALE } from "@/i18n/taal";
import { useCopy, useLokaalPad, useTaal, useToonBedrag } from "@/i18n/useTaal";
import { COPY, type SimCopy } from "./VerhuurSimulatorPage.copy";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import "@/styles/verhuur.css";
import "@/styles/verhuur-fixes.css";
import "@/styles/droogsimulator.css";
import { useFunnelMeting } from "@/hooks/useFunnelMeting";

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
  // De bovenste verdieping droogt meteen daarna op dezelfde plek: daar geen extra kijkpauze.
  for (let v = 0; v < lagen; v++) uit.push({ v, modus: "plaatsen", van: 0, tot: 0, duur: plaatsDuur(perLaag[v] ?? 0, v < lagen - 1), toestellen: perLaag[v] ?? 0, dagVan: 0, dagTot: 0 });
  const klaarOp = (v: number) => (lagen === 1 ? dagen : Math.round(dagen * (0.6 + (0.4 * (lagen - 1 - v)) / (lagen - 1))));
  let vorige = 0;
  for (let v = lagen - 1; v >= 0; v--) {
    const dag = klaarOp(v);
    // Een verdieping boven het gelijkvloers blijft even droog in beeld; de laatste
    // beëindigt de film op het moment dat ze droog is, samen met de laatste dag.
    // Elke verdieping begint nat in beeld (van 0), zodat je ze allemaal ziet drogen; de dagteller
    // loopt wel door (dagVan), want de verdiepingen drogen in werkelijkheid tegelijk.
    uit.push({ v, modus: "drogen", van: 0, tot: 1, duur: DROOG_DUUR, naloop: v > 0 ? 0.5 : 0, dagVan: vorige, dagTot: dag });
    vorige = dag;
  }
  return uit;
}
/** Vaste lege lijst: een nieuwe [] bij elke render zou de film telkens herstarten. */
const GEEN_PLAATSINGEN: Plaatsing[] = [];

// Bouwfase vóór Materiaal: hoe ver de werf staat, bepaalt welke lagen nog nat kunnen zijn.
// De namen staan in de COPY (`stappen`), in dezelfde volgorde.
const WONINGEN: Woning[] = ["rijwoning", "halfopen", "open", "appartement"];
const DAKEN: Dak[] = ["zadeldak", "plat", "lessenaar"];
/**
 * Echte foto's voor het dakscherm: een bestaande woning herkent de bezoeker sneller dan het
 * gerenderde huis, dat bij elk dak hetzelfde blijft. Zonder eigen foto: de render van de simulator.
 */
const DAK_FOTO: Partial<Record<Dak, string>> = {
  zadeldak: "/simulator/dakfoto-zadeldak.webp",
  plat: "/simulator/dakfoto-plat.webp",
};
// Korte daknamen voor de keuzeknoppen (drie op een half paneel): `dakKort` in de COPY.
const MATEN = SIZE_VALUES.map(Number);
/**
 * The slider steps: only the catalogue sizes. The werf simulator has no "more than the
 * largest" stop, so every answer ends on a package that exists (see werfSimulator.test.ts).
 */
const OPP_STAPPEN = MATEN.map(String);
/** Vaste Nederlandse stapnamen voor de meting in Vernast, los van de taal van de pagina. */
const FUNNEL_STAPPEN = ["Woning", "Verdiepingen", "Bouwfase", "Materiaal", "Droogplan"];
const GROOTSTE = MATEN[MATEN.length - 1] ?? 300;

interface State extends Omit<SimAnswers, "woning" | "wat" | "fase" | "verwarmt" | "tempo" | "ruimtes"> {
  woning: Woning | null;
  fase: Fase | null;
  verwarmt: boolean | null;
  tempo: Tempo | null;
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
  verwarmt: null,
  tempo: null,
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
    verwarmt: s.verwarmt ?? FASE[fase].verwarmtWaarschijnlijk,
    tempo: s.tempo ?? "gemiddeld",
  };
}

/**
 * De droogsimulator, in twee varianten met elk een eigen pagina (Brent, 27-11-2026):
 * "werf" droogt een werf en eindigt op een pakket uit de catalogus, "water" is de
 * waterschade-aanvraag in hetzelfde 3D-huis. Ze deelden eerst één pagina met een
 * keuzescherm vooraf.
 */
export function DroogSimulator({ soort }: { soort: "werf" | "water" }) {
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
  /** The m² last let go of on the water-damage slider: the house width follows this, not the drag. */
  const [wsLosM2, setWsLosM2] = useState<number | null>(null);
  const [ws, setWs] = useState<Pick<WsAntwoorden, "plekken" | "nat" | "oorzaak" | "hersteld" | "waterStaat" | "omvang" | "grootte" | "kamers" | "m2" | "m2Gezet" | "zolder" | "zolderKamers" | "schimmel" | "sinds"> | null>(null);
  /** Telt op bij "naar het begin" na een verstuurde aanvraag: de aanvraag begint dan opnieuw. */
  const [wsRonde, setWsRonde] = useState(0);
  /** Het scherm van de aanvraag: vanaf het droogplan (5) speelt de droogfilm in het huis. */
  const [wsScherm, setWsScherm] = useState(0);
  /** De ronde van de droogfilm: "opnieuw afspelen" telt op, en de film begint van voren. */
  const [wsFilm, setWsFilm] = useState(1);
  /** Wat de droogfilm neerzet, voor de samenvatting in het paneel. */
  const [wsPlan, setWsPlan] = useState<{ drogers: number; ventilatoren: number; pomp: boolean } | null>(null);
  const [stap, setStap] = useState(0);
  // Marketing › Conversies in Vernast: de werfsimulator is de ingang van de huurflow
  // ("Bouwdroger huren — droogsimulator"). De waterschadesimulator eindigt op een
  // aanvraag, niet op een boeking, en telt hier niet mee.
  useFunnelMeting({ step: stap, stepKey: FUNNEL_STAPPEN[stap], flow: "simulator", enabled: soort === "werf" });
  const [actief, setActief] = useState(0);
  const [handmatig, setHandmatig] = useState(false);
  /** where the drying film is: an index into `droogfilm(...)` */
  const [seg, setSeg] = useState(0);
  /** De droogfilm is helemaal afgespeeld: de woning staat droog en leeg. */
  const [filmKlaar, setFilmKlaar] = useState(false);
  /** Telt op bij "opnieuw afspelen", zodat de film van vooraf aan begint. */
  const [ronde, setRonde] = useState(0);
  /** de fase waar de bezoeker in stap 3 naar wijst; de film toont ze al voor ze gekozen is */
  const [faseToon, setFaseToon] = useState<Fase | null>(null);
  // Stap 2: het huis gaat open zodra de bezoeker aan de indeling werkt, en
  // weer dicht bij bouwlagen of dak — dan wil hij de woning zien.
  const [toonPlan, setToonPlan] = useState(false);
  /** Stap 2 heeft twee schermen: eerst het dak (foto's), dan de opbouw van de woning. */
  const [deel, setDeel] = useState<0 | 1>(0);
  const root = useRef<HTMLDivElement>(null);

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
  const dak = antwoorden.dak;
  // The floor area sets the facade width: a bigger house is drawn wider, not just labelled bigger.
  // Water damage: the wet m² sets it instead, so the slider grows the house and its rooms. Only
  // once the visitor moved the slider: picking a number of rooms changes the estimate, and the
  // house must not jump with it (Brent 01-12-2026).
  // And only on release (wsLosM2): every width has its own street render, so following the drag
  // made the street, driveway and car jump several times in a row (Brent 04-12-2026).
  // The attic is a storey on top, not a reason to draw the house narrower: the width is that of
  // the house without it (woningBreedte spreads the area over the storeys; Brent 01-12-2026).
  const breedte = soort === "water" && wsLosM2 && ws?.m2Gezet ? wsBreedte(wsLosM2, BREEDTES[woning]) : woningBreedte(woning, huis.size, soort === "water" ? 2 : lagen);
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
    // Op een aanraakscherm niet allemaal vooraf: wie een tegel aanraakt, haalt die ene straat al
    // binnen vóór de tik verwerkt is (onPointerDown). Dat scheelt een gsm ± 180 kB bij het openen.
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const b = budget3D();
    if (b === "geen" || b === "zuinig") return;
    const haal = () => (Object.keys(WONING) as Woning[]).forEach(laadStraatVan);
    let t = 0;
    const na = () => { t = window.setTimeout(haal, 2500); };
    if (document.readyState === "complete") na();
    else window.addEventListener("load", na, { once: true });
    return () => { window.removeEventListener("load", na); window.clearTimeout(t); };
  }, [soort, stap, laadStraatVan]);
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
    [wat, s.size, s.pd, s.cd, s.fase, s.verwarmt, s.tempo, woning, lagen, sleutelPlan],
  );
  const aantalToestellen = resultaat ? resultaat.items.reduce((n, it) => n + it.q, 0) : 0;
  const plaatsingen = useMemo(
    () => (resultaat && stap === 4 ? plaatsToestellen(resultaat.items, kamers, plan.trappen) : []),
    [resultaat, kamers, plan.trappen, stap],
  );

  // Waterschade toont een bewoonde, afgewerkte woning; nat zodra er een plek aangevinkt is.
  const materiaal = soort === "water"
    ? materiaalVoor(wsPlekken.length ? "waterschade" : null, "afgewerkt", 1)
    // Opbouw en kamers (stap 2): een afgewerkte, ingerichte woning, zodat de bezoeker zijn kamers
    // herkent terwijl hij ze telt. Vanaf de bouwfase toont het huis de werf van die fase. Niet al bij
    // de woningvraag: daar is het huis dicht, en "afgewerkt" laat de 3D het meubelmodel (± 650 kB)
    // binnenhalen terwijl de vragen nog moeten laden.
    : materiaalVoor(stap >= 3 ? wat : null, stap >= 2 ? s.fase : stap === 1 ? "afgewerkt" : null, FASE[antwoorden.fase].vocht);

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

  const naar = (n: number) => {
    // Terug naar stap 2 komt op de opbouw uit, niet opnieuw op het dak.
    setDeel(n === 1 && stap > 1 ? 1 : 0);
    setStap(n);
    setToonPlan(false);
    setActief(0);
    setSeg(0);
    setHandmatig(false);
    setFilmKlaar(false);
  };

  // Een andere fase kan lagen toevoegen of wegnemen: wat volgt vanzelf (watVoor).
  const kiesFase = (f: Fase) => setS((p) => ({ ...p, fase: f }));

  const kiesWoning = (w: Woning) =>
    setS((prev) => {
      // Hetzelfde type opnieuw aanklikken verandert niets: de keuzes van stap 2 blijven staan.
      if (w === prev.woning) return prev;
      // Niet meer bouwlagen dan dit type toelaat: open bebouwing met vier lagen past in geen pakket.
      const verdiepingen = w === "appartement" ? 1 : Math.min(maxBouwlagen(w), Math.max(2, prev.verdiepingen));
      // Een ander woningtype begint met zijn eigen standaarddak (zadeldak, plat bij
      // een appartement); anders bleef het platte dak van een appartement hangen op
      // elk huis dat je daarna koos. Hetzelfde type opnieuw kiezen houdt het dak.
      const d = w === prev.woning ? prev.dak : WONING[w].dakToegelaten[0];
      // Een ander woningtype heeft een andere indeling: de kamers beginnen opnieuw.
      return { ...prev, woning: w, verdiepingen, dak: d, kamers: [], size: pakketMaat(geschatteOppervlakte(w, verdiepingen)) };
    });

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
    setToonPlan(false);
    setActief((a) => Math.min(a, n - 1));
    setS((prev) => ({
      ...prev,
      verdiepingen: n,
      kamers: herschik(prev, n, prev.dak),
      size: pakketMaat(geschatteOppervlakte(prev.woning ?? "halfopen", n)),
    }));
  };

  const zetDak = (d: Dak) => {
    setToonPlan(false);
    setS((prev) => ({ ...prev, dak: d, kamers: herschik(prev, prev.verdiepingen, d) }));
  };

  const zetAantal = (v: number, n: number) => {
    setToonPlan(true);
    setActief(v);
    setS((prev) => {
      const k = Array.from({ length: lagen }, (_, i) => prev.kamers[i] ?? standaardProgramma(woning, i, lagen, dak, breedte));
      k[v] = programmaVan(laagSoort(woning, v, lagen, dak), n, lagen);
      return { ...prev, kamers: k };
    });
  };

  /** Dak kiezen gaat na een korte pauze vanzelf door, zodat de keuze nog even zichtbaar is. */
  const kiesDak = (d: Dak) => {
    zetDak(d);
    window.setTimeout(() => setDeel(1), 320);
  };

  const kiesVerdieping = (v: number) => {
    setToonPlan(true);
    setActief(v);
  };

  const verd = Math.min(actief, lagen - 1);
  // In the drying plan the film picks the floor, unless the visitor chose one.
  const handSeg = segmenten.find((sg) => sg.modus === "drogen" && sg.v === verd);
  const filmSeg = stap === 4 ? (handmatig ? handSeg : segment) : undefined;
  const toonVerd = stap === 4 && filmSeg ? filmSeg.v : verd;
  const maxLagen = maxBouwlagen(woning);
  const maatwerk = isMaatwerk(antwoorden);
  const totaalKamers = aantallen.reduce((a, b) => a + b, 0);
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
  const toonDak = deel === 0 && WONING[woning].dakToegelaten.length > 1;
  const maat = maatwerk ? `${GROOTSTE}+ m²` : `± ${s.size} m²`;
  const schatting = geschatteOppervlakte(woning, lagen);
  const opIk = Math.max(0, OPP_STAPPEN.indexOf(maatwerk ? "custom" : s.size));
  const opSchat = Math.max(0, OPP_STAPPEN.indexOf(pakketMaat(schatting)));
  // Before a phase is chosen, neither answer is shown as picked.
  const verwarmd = s.verwarmt ?? (s.fase ? FASE[s.fase].verwarmtWaarschijnlijk : null);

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
  const faseLagen = s.fase ? LAGEN_PER_FASE[s.fase] : (["pd", "cd"] as const);
  const zonderLagen = faseLagen.length === 0;
  const verder = stap === 2 && zonderLagen ? 4 : stap + 1;
  const zichtbareStappen = STAPPEN.map((naam, i) => ({ naam, i })).filter(({ i }) => !(zonderLagen && i === 3));
  const stapNr = zichtbareStappen.findIndex(({ i }) => i === stap) + 1;
  const terug = stap === 4 && zonderLagen ? 2 : Math.max(0, stap - 1);

  /* ── de volgende-knop per stap ── */
  const volgende: { ok: boolean; label: string; melding?: string } =
    stap === 0 ? { ok: !!s.woning, label: t.volgende }
    /*
      Alleen de fase is verplicht. Het tempo wordt niet meer gevraagd, en de
      verwarmingsvraag heeft al een antwoord: `verwarmd` valt terug op wat bij
      die fase hoort (bij gepleisterd draait de verwarming meestal al). Eisen
      dat de bezoeker dat nóg eens bevestigt gaf een uitgeschakelde knop naast
      een kaart die groen stond — wie niets doet, heeft hier het juiste antwoord.
    */
    : stap === 2 ? { ok: !!s.fase, label: zonderLagen ? t.toonPlan : t.volgende }
    : stap === 3 ? { ok: !!wat, label: t.toonPlan, melding: wat ? undefined : faseLagen.length > 1 ? t.minstensEen : t.nietsNat }
    : { ok: true, label: t.volgende };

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

  return (
    <div className="vh-calc ds-sim" data-stap={stap} data-soort={soort} ref={root}>
      <PageMeta
        {...seo}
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
      {soort !== "werf" && (
        /* A round button instead of a wide bar: the bar covered the legend in the drawing.
           The number only rolls out on hover/focus. */
        <a className="ds-bellen" href={`tel:${CONTACT.phoneE164}`} aria-label={`${t.funnel.lieverBellen} ${CONTACT.phoneLocal}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
          <span className="ds-bellen-t" aria-hidden="true"><span>{t.funnel.lieverBellen} <b>{CONTACT.phoneLocal}</b></span></span>
        </a>
      )}
      <div className="ds-app">

        <main className="ds-main">
          <h1 className="sr-only">{soort === "water" ? t.h1Ws : t.h1}</h1>

          {/* ───────────── vraagpaneel ───────────── */}
          <section className="ds-panel" aria-label={t.vragen}>
            {/* The brand sits bottom-left in the drawing (.ds-vlag), not above the question:
                the question is read first, and on a phone the header took a tenth of the panel.
                Same layout as the redesign on simulator-herontwerp-v2. */}

            {soort === "water" ? (
              // Terug vanaf de eerste vraag (of na het versturen): naar de waterschadepagina.
              <WaterschadeAanvraag
                key={wsRonde}
                onTerug={() => navigate(lp("/waterschade"))}
                onOpnieuw={() => { setWs(null); setWsLosM2(null); setWsRonde((r) => r + 1); }}
                onM2Los={setWsLosM2}
                onScherm={setWsScherm}
                droogplan={wsScherm >= 5 ? wsPlan : null}
                onFilmOpnieuw={() => setWsFilm((r) => r + 1)}
                onWijzig={(a) => setWs({ plekken: a.plekken, nat: a.nat, oorzaak: a.oorzaak, hersteld: a.hersteld, waterStaat: a.waterStaat, omvang: a.omvang, grootte: a.grootte, kamers: a.kamers, m2: a.m2, m2Gezet: a.m2Gezet, zolder: a.zolder, zolderKamers: a.zolderKamers, schimmel: a.schimmel, sinds: a.sinds })}
              />
            ) : (
            <>
            <div className="ds-body" key={`${stap}-${toonDak ? 0 : 1}`}>
              {stap === 0 && (
                <>
                  <h2>{t.s1Kop}</h2>
                  <p className="ds-sub">{t.s1Sub}</p>
                  {/* Waterschade heeft een eigen simulator; wie hier verkeerd binnenkomt, vindt hem meteen. */}
                  <Link className="ds-naar-ws" to={lp("/verhuur/waterschade-simulator")}>{t.naarWaterschade}</Link>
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
                          {/*
                            Het aantal gemene muren bepaalt hoeveel muuroppervlak er nat
                            staat, dus dát is waar deze vraag over gaat. Het stond in
                            grijze 11,5 px onder de naam, terwijl de vier gevelfoto's
                            allemaal dezelfde rode baksteen tonen: aan de foto zie je het
                            verschil niet en aan het bijschrift las je eroverheen. Het
                            plattegrondje zet het ernaast — jouw woning zwart, de gemene
                            muren rood.
                          */}
                          <small className="ds-muren"><MuurSchema woning={w} />{woningTekst(w, taal).sub}</small>
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {stap === 1 && toonDak && (
                <>
                  <h2>{t.s2DakKop}</h2>
                  <p className="ds-sub">{t.s2DakSub}</p>
                  <div className="ds-daken" role="radiogroup" aria-label={t.daktype}>
                    {DAKEN.map((d) => {
                      const eigen = DAK_FOTO[d];
                      const foto = eigen ?? huisFoto(woning, d, lagen);
                      return (
                        <button key={d} type="button" role="radio" aria-checked={dak === d} className={`ds-dak${dak === d ? " sel" : ""}`} onClick={() => kiesDak(d)}>
                          <img src={foto} srcSet={eigen ? undefined : fotoSrcSet(foto)} sizes="(max-width: 899px) 100vw, 30vw" alt="" loading="lazy" decoding="async" />
                          <span className="ds-dak-t">
                            <b>{dakTekst(d, taal).label}</b>
                            <small>{t.dakHint[d]}</small>
                          </span>
                          <i className="ds-dak-v" aria-hidden="true">
                            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.2l2.3 2.3 4.7-5" /></svg>
                          </i>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {stap === 1 && !toonDak && (
                <>
                  <h2>{t.s2Kop}</h2>
                  <div className="ds-kaart">
                    <div className="ds-kaart-kop ds-kaart-kop--lagen">{t.verdiepen}</div>
                    <div className="ds-lagenkeuze" role="radiogroup" aria-label={t.verdiepen}>
                      {Array.from({ length: MAX_VERDIEPINGEN }, (_, i) => i + 1).map((n) => (
                        <button key={n} type="button" role="radio" aria-checked={lagen === n} aria-label={woningLagen(n, dak, t)} disabled={n > maxLagen} className={`ds-laagtegel${lagen === n ? " on" : ""}`} onClick={() => zetLagen(n)}>
                          <HuisIcoon dak={dak} lagen={n} />
                          {n === 1 ? <b>{t.gelijkvloers}</b> : <b>+{n - 1}<small>{t.verdiepKort(n - 1)}</small></b>}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="ds-kaart ds-opp">
                    <div className="ds-opp-kop">
                      <span>
                        <b>{t.vloeroppervlakte}</b>
                        {/* Per bouwlaag, want dat is wat de bezoeker in de tekening ziet. Geen gevelmaat: de
                            tekening kent maar drie breedtes, dus 40 m² zou "6,5 × 10 m" (65 m²) tonen. */}
                        <small>{maatwerk ? t.maatwerkKlein : t.oppPerLaag(Math.round(Number(s.size) / lagen).toLocaleString(NUMBER_LOCALE[taal]))}</small>
                      </span>
                      <span className="ds-opp-getal">{maatwerk ? `${GROOTSTE}+` : s.size}<small>m²</small></span>
                    </div>
                    <div className="ds-opp-schuif" style={{ "--pos": `${(opIk / (OPP_STAPPEN.length - 1)) * 100}%`, "--schat": `${(opSchat / (OPP_STAPPEN.length - 1)) * 100}%` } as CSSProperties}>
                      <input
                        type="range"
                        min={0}
                        max={OPP_STAPPEN.length - 1}
                        step={1}
                        value={opIk}
                        aria-label={t.vloeroppervlakte}
                        aria-valuetext={maatwerk ? t.meerDan(GROOTSTE) : t.tot(s.size)}
                        onChange={(e) => setS((p) => ({ ...p, size: OPP_STAPPEN[Number(e.target.value)] }))}
                      />
                      <i className="ds-opp-tick" aria-hidden="true" />
                      <span className="ds-opp-schaal" aria-hidden="true"><span>{MATEN[0]} m²</span><span>{GROOTSTE} m²</span></span>
                    </div>
                    {!maatwerk && opIk !== opSchat && (
                      <button type="button" className="ds-opp-terug" onClick={() => setS((p) => ({ ...p, size: OPP_STAPPEN[opSchat] }))}>
                        {t.geschat(schatting)}
                      </button>
                    )}
                  </div>

                  <div className="ds-kaart ds-ruimtes">
                    <div className="ds-kaart-kop ds-kaart-kop--rij">
                      {t.kamersPerVerdieping}
                      <span>{t.inTotaal(totaalKamers)}</span>
                    </div>
                    <small className="ds-ruimtes-uitleg">{t.kamersUitleg}</small>
                    {/* Bovenste verdieping bovenaan, zoals in het huis. Een tik op een rij toont die verdieping in de tekening. */}
                    <ul className="ds-laagrijen">
                      {programmas.map((p, v) => ({ p, v })).reverse().map(({ p, v }) => {
                        const naam = verdiepingNaam(v, lagen, dak, taal);
                        const toont = toonPlan && verd === v;
                        return (
                          <li key={v} className={`ds-laagrij${toont ? " on" : ""}`}>
                            <button type="button" className="ds-laagrij-naam" aria-pressed={toont} aria-label={t.toonInTekening(naam)} onClick={() => kiesVerdieping(v)}>
                              <b>{naam}</b>
                              <small>{ruimtesVan(p)}</small>
                            </button>
                            <span className="ds-kteller">
                              <button type="button" aria-label={t.minderKamers(naam)} disabled={aantallen[v] <= MIN_KAMERS} onClick={() => zetAantal(v, aantallen[v] - 1)}>−</button>
                              <output aria-live="polite">{aantallen[v]}</output>
                              <button type="button" aria-label={t.meerKamers(naam)} disabled={aantallen[v] >= maxPer[v]} onClick={() => zetAantal(v, aantallen[v] + 1)}>+</button>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                    {volDoorOpp && <small className="ds-ruimtes-hint">{t.meerRuimtes}</small>}
                  </div>
                </>
              )}

              {stap === 2 && (
                <>
                  <h2>{t.s3Kop}</h2>
                  <p className="ds-sub">{t.s3Sub}</p>
                  <Bouwfilm fase={s.fase} toon={faseToon} onKies={kiesFase} />
                  <div>
                    <div className="ds-lbl">{t.kiesFase}</div>
                    <FaseKnoppen fase={s.fase} onKies={kiesFase} onToon={setFaseToon} />
                  </div>
                  {s.fase && <FaseRegels key={s.fase} fase={s.fase} />}
                  {/*
                    De verwarmingsvraag als twee situaties met een bewegend
                    beeld: een flakkerende vlam en een draaiend ijsblokje.
                    Ja/Nee verzwijgt waarom de vraag gesteld wordt — zonder
                    verwarming komen er kachels in het pakket en dat kost geld,
                    dus koos de bezoeker blind. Nu staat het gevolg in het
                    antwoord zelf, en het beeld zegt het nog voor je leest.

                    "Hoe snel moet het droog zijn?" stond hier ook. Weg: niemand
                    kan dat vooraf beantwoorden, want de gewone termijn staat
                    nergens — "snel" of "rustig" betekent dan niets. In het
                    droogplan staat de termijn er wél. `volledig()` rekent
                    intussen met "gemiddeld".
                  */}
                  <div className="ds-warm">
                    <div className="ds-lbl">{t.warmKop}</div>
                    <div className="ds-warmset" role="radiogroup" aria-label={t.warmKop}>
                      <button type="button" role="radio" aria-checked={verwarmd === true} className={`ds-warmk${verwarmd === true ? " on" : ""}`} onClick={() => setS((p) => ({ ...p, verwarmt: true }))}>
                        <Vlam />
                        <span><b>{t.warmJa[0]}</b><small>{t.warmJa[1]}</small></span>
                      </button>
                      <button type="button" role="radio" aria-checked={verwarmd === false} className={`ds-warmk${verwarmd === false ? " on" : ""}`} onClick={() => setS((p) => ({ ...p, verwarmt: false }))}>
                        <IJsblok />
                        <span><b>{t.warmNee[0]}</b><small>{t.warmNee[1]}</small></span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              {stap === 3 && (
                <>
                  <h2>{t.s4Kop}</h2>
                  <p className="ds-sub">
                    {faseLagen.length > 1 ? t.perLaag : t.eenLaag}{t.weetNiet}
                  </p>
                  {/* Alleen de lagen die er in deze fase al liggen: bij een chape is er nog geen pleister. */}
                  {faseLagen.map((laag) => (
                    <LaagKaart
                      key={laag}
                      laag={laag}
                      solo={faseLagen.length === 1}
                      gekozen={s[laag]}
                      onKies={(v) => setS((p) => ({ ...p, [laag]: v }))}
                    />
                  ))}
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
                  <b className="ds-plan-titel">{t.planKop}</b>
                  <small className="ds-plan-sub">
                    {woningTekst(woning, taal).label} · {woningLagen(lagen, dak, t).toLowerCase()} · {t.kamers(totaalKamers)} · {maat}
                  </small>
                  <ul className="ds-plan-lijst">
                    {resultaat.items
                      .filter((it) => it.q > 0)
                      .map((it) => (
                        <li key={it.k}>
                          <img src={CAT[it.k].img.replace(/\.png$/, ".webp")} alt="" loading="lazy" decoding="async" />
                          <span>{t.toestelKort[it.k]}</span>
                          <b>{it.q} ×</b>
                        </li>
                      ))}
                    <li>
                      <span className="ds-plan-geenbeeld" />
                      <span>{t.planDroogIn}</span>
                      <b>{t.weekOfWeken(resultaat.weken)}</b>
                    </li>
                    <li>
                      <span className="ds-plan-geenbeeld" />
                      <span>{t.planLevering}</span>
                      <b className="ds-plan-ok">{t.planInbegrepen}</b>
                    </li>
                  </ul>
                  <Link className="ds-plan-knop" to={lp(`/verhuur/pakket?${configToQuery(resultaat.config)}${extraNaarQuery(resultaat.extra)}`)}>
                    {t.planKnop} <span aria-hidden="true">→</span>
                  </Link>
                  <small className="ds-plan-knopsub">{t.planKnopSub}</small>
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
                      <Link className="ds-book" to={lp("/verhuur/calculator")}>{t.naarCalculator}</Link>
                    )}
                    <a className="ds-chip" href={`tel:${CONTACT.phoneE164}`}>{t.bel(CONTACT.phoneLocal)}</a>
                  </div>
                </>
              )}
            </div>

            <div className="ds-foot">
              <button className={stap === 4 && resultaat ? "ds-rond" : "ds-back"} type="button" aria-label={t.terug}
                // De eerste vraag heeft geen vorige: de knop houdt zijn plaats, zodat de balk niet verspringt.
                style={stap === 0 ? { visibility: "hidden" } : undefined}
                onClick={() => (stap === 0 ? undefined : stap === 1 && !toonDak && WONING[woning].dakToegelaten.length > 1 ? setDeel(0) : naar(terug))}>
                {stap === 4 && resultaat ? (
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg>
                ) : (
                  t.terugKnop
                )}
              </button>
              {volgende.melding && <p className="ds-melding" role="status">{volgende.melding}</p>}
              {/* De voortgang staat tussen Terug en Volgende, zoals in het ontwerp; in het droogplan is daar de boekknop. */}
              {stap < 4 && !volgende.melding && (
                <ol className="ds-bar" aria-label={t.stapVan(stapNr, zichtbareStappen.length, STAPPEN[stap])}>
                  {zichtbareStappen.map(({ naam, i }) => (
                    <li key={naam} className={i < stap ? "done" : i === stap ? "on" : undefined} aria-current={i === stap ? "step" : undefined} />
                  ))}
                </ol>
              )}
              {stap < 4 ? (
                <button className="ds-next" type="button" disabled={!volgende.ok} onClick={() => (stap === 1 && toonDak ? setDeel(1) : naar(verder))}>
                  {volgende.label}
                </button>
              ) : resultaat ? (
                /* De knop naar het pakket staat in het droogplan zelf; hier blijft
                   alleen "opnieuw". Op een gsm past hij daar niet onder de lijst: dan
                   staat hij hier, tussen Terug en Opnieuw (CSS toont er telkens één). */
                <>
                <Link className="ds-plan-knop ds-plan-knop--voet" to={lp(`/verhuur/pakket?${configToQuery(resultaat.config)}${extraNaarQuery(resultaat.extra)}`)}>
                  {t.planKnop} <span aria-hidden="true">→</span>
                </Link>
                <button className="ds-rond ds-rond--rechts" type="button" aria-label={t.opnieuwBeginnen} title={t.opnieuw} onClick={() => { setS(START); naar(0); }}>
                  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 10a6 6 0 1 0 2-4.5M4 3v3.5h3.5" /></svg>
                </button>
                </>
              ) : (
                <button
                  className="ds-back ds-back--rechts"
                  type="button"
                  onClick={() => {
                    setS(START);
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

          {/* ───────────── tekening ───────────── */}
          <section className="ds-stage" aria-label={t.tekening}>
            <div className="ds-shead">
              {/* The drawing carries no text: the title plate repeated the question in the
                  panel. Only the legend, top-right. */}
              <div className="ds-shead-rechts">
                <div className="ds-legend">
                  <p>{t.legende}</p>
                  <div>
                    <span><i className="ds-l-droger" />{t.droger}</span>
                    <span><i className="ds-l-fan" />{t.ventilator}</span>
                    <span><i className="ds-l-kachel" />{t.kachel}</span>
                    <span><i className="ds-l-nat" />{t.vocht}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="ds-canvas">
              <IsoHouseAuto
                startBeeld={s === START && stap === 0 && wsPlekken.length === 0}
                woning={woning}
                breedte={breedte}
                verdiepingen={lagen}
                dak={dak}
                kamers={kamers}
                openingen={plan.openingen}
                trappen={plan.trappen}
                ramen={plan.ramen}
                open={soort === "water" ? (buitenEerst !== null ? stormOpen : wsPassend.length > 0 || wsOorzaak === "lek") : (stap >= 2 && !(stap === 4 && filmKlaar)) || (stap === 1 && toonPlan)}
                actief={soort === "water" ? wsToonVerd : stap === 4 ? toonVerd : stap === 1 ? verd : 0}
                kelder={soort === "water" && scene.kelder}
                plaatsingen={filmKlaar ? GEEN_PLAATSINGEN : plaatsingen}
                werkend={stap === 4 && !!resultaat && !filmKlaar}
                materiaal={stap === 4 && filmKlaar ? { ...materiaal, vocht: 0 } : materiaal}
                cyclus={CYCLUS}
                filmPlan={filmSeg}
                filmRonde={ronde}
              >
                {(metEffect || (soort === "water" && (ws?.nat.length ?? 0) > 0)) && (
                  <Suspense fallback={null}>
                    <OorzaakEffect oorzaak={wsOorzaak} hersteld={ws?.hersteld === "ja"} droog={ws?.waterStaat === "nee"} dak={dak} nat={ws?.nat ?? []} omvang={ws?.omvang ?? null} grootte={ws?.grootte ?? null} kamers={ws?.kamers ?? null} m2={ws?.m2 ?? null} water={ws?.waterStaat !== "nee"} droogfilm={soort === "water" && wsScherm >= 5 ? wsFilm : 0} onDroogplan={setWsPlan} schimmel={ws?.schimmel ?? false} sinds={ws?.sinds ?? null} heelOpen={ws?.zolder === "ingericht"} />
                  </Suspense>
                )}
              </IsoHouseAuto>
              {/* The storm over the whole picture, street included: OverstromingEffect and DakEffect set --storm and --flits. */}
              {(wsOorzaak === "overstroming" || wsOorzaak === "dak") && <div className="ds-storm" aria-hidden="true" />}
              {/* Smoke, firelight and the blue lights over the whole picture: BluswaterEffect sets --rook, --gloed and --zwaai. */}
              {wsOorzaak === "bluswater" && <div className="ds-brand" aria-hidden="true" />}
              {stap === 3 && wat && <Doorsnede wat={wat} pd={antwoorden.pd} cd={antwoorden.cd} />}
              {stap === 4 && resultaat && (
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
              {stap === 4 && resultaat && filmKlaar && (
                <button type="button" className="ds-herhaal" onClick={opnieuwAfspelen}>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5v3h3" /></svg>
                  {t.opnieuwAfspelen}
                </button>
              )}
            </div>

            <div className="ds-sfoot">
              <span className="ds-vlag"><img src="/simulator/merk-v.webp" alt="Vernast" width={159} height={140} /></span>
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
              {stap === 4 && lagen > 1 && (
                <div className="ds-tabs" role="tablist" aria-label={t.verdieping}>
                  {Array.from({ length: lagen }, (_, v) => {
                    const n = perLaag[v] ?? 0;
                    return (
                      <button
                        key={v}
                        type="button"
                        role="tab"
                        aria-selected={!filmKlaar && toonVerd === v}
                        className={!filmKlaar && toonVerd === v ? "on" : undefined}
                        onClick={() => {
                          setActief(v);
                          setHandmatig(true);
                          setFilmKlaar(false);
                          // Een tweede klik op dezelfde verdieping speelt haar film opnieuw.
                          setRonde((r) => r + 1);
                        }}
                      >
                        {verdiepingNaam(v, lagen, dak, taal)}
                        <small>{t.toestelTel(n)}</small>
                      </button>
                    );
                  })}
                </div>
              )}
              {/* The price only in the drying plan; without a price no empty frame either. */}
              {stap === 4 && (
                <div className="ds-cart">
                  <div className="ds-cart-prijs">
                    <p>{t.uwPakket}</p>
                    {prijs ? <b>{prijs.tekst}</b> : <b className="dim">{t.kop.maatwerk}</b>}
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

    </div>
  );
}

const VerhuurSimulatorPage = () => <DroogSimulator soort="werf" />;

/*
  Het verschil tussen rijwoning, halfopen en open bebouwing is het aantal
  gemene muren, en net dát zie je op een gevelfoto nauwelijks: drie van de vier
  foto's tonen dezelfde rode baksteen. Dit plaatje is een plattegrond van
  bovenaf — jouw woning in het midden, de gemene muren rood — zodat de keuze te
  zien is in plaats van te lezen.
*/
function MuurSchema({ woning }: { woning: Woning }) {
  // Appartement krijgt bouwlagen in plaats van gemene muren: het bijschrift
  // ernaast zegt "één of twee bouwlagen", en een plaatje dat iets anders
  // beweert dan de tekst maakt het juist troebeler.
  if (woning === "appartement") {
    return (
      <svg className="ds-muurschema" viewBox="0 0 60 30" aria-hidden="true">
        <rect className="buur" x={14} y={2} width={32} height={11} rx={1.5} />
        <rect className="mijn" x={14} y={17} width={32} height={11} rx={1.5} />
      </svg>
    );
  }
  const links = woning === "rijwoning";
  const rechts = woning === "rijwoning" || woning === "halfopen";
  return (
    <svg className="ds-muurschema" viewBox="0 0 60 30" aria-hidden="true">
      {links && <rect className="buur" x={1} y={6} width={17} height={22} rx={1.5} />}
      {rechts && <rect className="buur" x={42} y={6} width={17} height={22} rx={1.5} />}
      <rect className="mijn" x={20} y={6} width={20} height={22} rx={1.5} />
      {/* De gemene muur loopt door tot boven de blokken uit: zo valt de rode
          streep op als de muur die gedeeld wordt, niet als een voeg. */}
      {links && <line className="gemeen" x1={19} x2={19} y1={3} y2={29} />}
      {rechts && <line className="gemeen" x1={41} x2={41} y1={3} y2={29} />}
    </svg>
  );
}

/** Foto uit Astra als die er is, anders de tekening (`children`). Decoratief: de knop draagt de naam. */
function Foto({ sleutel, children }: { sleutel: FotoSleutel; children: ReactNode }) {
  const src = fotoVoor(sleutel);
  // De woningkaarten zijn het eerste wat je ziet: niet lazy (dat stelt ze uit tot na de
  // layout, met lage prioriteit) maar meteen en met voorrang. React 18 kent
  // fetchPriority nog niet als prop, vandaar de attribuutnaam in kleine letters.
  return src ? <img className="ds-foto" src={src.replace(/\.webp$/, "-640.webp")} srcSet={fotoSrcSet(src)} sizes="(max-width: 899px) 45vw, 22vw" alt="" decoding="async" {...{ fetchpriority: "high" }} /> : <>{children}</>;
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

/*
  Vuur en ijs voor de verwarmingsvraag. Geen bibliotheek en geen videobestand:
  drie gestapelde vlamlagen en een kubus van zes vlakken, alles in CSS (zie
  `.ds-vlam` en `.ds-ijs` in droogsimulator.css). Blijft scherp op elk scherm en
  staat stil zodra de bezoeker beweging uitzet.
*/
const Vlam = () => (
  <span className="ds-vlam" aria-hidden="true"><i /><i /><i /></span>
);

const IJsblok = () => (
  <span className="ds-ijs" aria-hidden="true"><span><i /><i /><i /><i /><i /><i /></span></span>
);

const Vink = ({ grootte = 10 }: { grootte?: number }) => (
  <svg width={grootte} height={grootte} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 6.3l2.3 2.3 4.7-5" />
  </svg>
);

/**
 * Eén laag (pleisterwerk of chape): foto, de gekozen dikte op ware grootte, en
 * de keuzes Geen / de catalogusmaten / weet niet. "Geen" is een antwoord, geen
 * uitgeschakelde kaart: de laag is droog en telt niet mee.
 */
function LaagKaart({ laag, gekozen, onKies, solo = false }: { laag: "pd" | "cd"; gekozen: string; onKies: (v: string) => void; solo?: boolean }) {
  const t = useCopy(COPY);
  const L = { ...LAAG[laag], ...t.laag[laag] };
  const droog = gekozen === "geen";
  const onbekend = gekozen === "onbekend";
  const cm = droog ? 0 : Number(onbekend ? L.standaard : gekozen);
  const foto = L.fotos[cm] ?? L.fotoStandaard;
  const fotoKlein = foto.replace(/\.webp$/, "-360.webp");
  const max = Math.max(...L.waarden.map(Number));
  const keuzes: { v: string; groot: ReactNode; klein: string }[] = [
    { v: "geen", groot: t.geen, klein: droog ? t.droogKlein : t.nietNat },
    ...L.waarden.map((v) => ({ v, groot: <>{v}<small> cm</small></>, klein: v === L.standaard ? t.meest : "" })),
    { v: "onbekend", groot: "?", klein: t.weetNietKlein },
  ];
  const dikte = droog ? <span className="ok">{t.droog}</span> : <>{onbekend ? "± " : ""}{cm}<small> cm</small></>;
  // Solo (maar één laag in deze fase): de foto wordt een banner over de volle breedte die de vrije
  // hoogte opneemt, met naam en dikte erop; anders rekt één kaart uit tot gaten.
  return (
    <section className={`ds-laagk${droog ? " uit" : ""}${solo ? " ds-laagk--solo" : ""}`} aria-label={L.titel}>
      <figure className="ds-laagk-foto">
        <img src={fotoKlein} srcSet={`${fotoKlein} 360w, ${foto.replace(/\.webp$/, "-640.webp")} 640w, ${foto} ${L.fotoBreedte}w`} sizes={solo ? "(max-width: 899px) 92vw, 640px" : "(max-width: 899px) 30vw, 260px"} alt="" style={{ objectPosition: L.fotoPositie }} loading="lazy" decoding="async" />
        {droog && <span className="ds-laagk-badge">{t.nietNatBadge}</span>}
        {solo ? (
          <figcaption className="ds-laagk-band">
            <span><h3>{L.titel}</h3>{L.onderschrift}</span>
            <output>{dikte}</output>
          </figcaption>
        ) : <figcaption><b>{L.titel}</b>{L.onderschrift}</figcaption>}
      </figure>
      <div className="ds-laagk-inh">
        {!solo && (
          <div className="ds-laagk-kop">
            <h3>{L.titel}</h3>
            <output>{dikte}</output>
          </div>
        )}
        <p className="ds-laagk-wat">{L.wat}</p>
        <div className="ds-ware" style={{ "--max": max } as CSSProperties}>
          <em>{t.dikteSleep}</em>
          <div className="ds-ware-lat">
            <i style={{ width: `${(cm / max) * 100}%` }} />
            <WareSchuif laag={laag} cm={cm} max={max} onKies={onKies} />
          </div>
          <div className="ds-ware-schaal">{Array.from({ length: max + 1 }, (_, i) => <span key={i}>{i}</span>)}</div>
          <div className="ds-ware-droog" aria-hidden={!droog}>
            <span className="bol"><Vink grootte={14} /></span>
            <span><b>{t.laagDroog(L.titel)}</b><small>{t.telNiet}</small></span>
          </div>
        </div>
        <div className="ds-dk" role="radiogroup" aria-label={t.dikte(L.titel)}>
          {keuzes.map((k) => (
            <button key={k.v} type="button" role="radio" aria-checked={gekozen === k.v} className={`${k.v === "geen" ? "geen" : ""}${gekozen === k.v ? " on" : ""}`} onClick={() => onKies(k.v)}>
              {k.v === "geen" && <span className="vink"><Vink /></span>}
              <b>{k.groot}</b>
              <i>{k.klein || "\u00a0"}</i>
            </button>
          ))}
        </div>
        <div className="ds-laagk-info" aria-live="polite">
          <span className="tip">{L.tip}</span>
        </div>
      </div>
    </section>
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
  const stops: { cm: number; v: string }[] = [{ cm: 0, v: "geen" }, ...L.waarden.map((v) => ({ cm: Number(v), v }))];
  const dichtst = (x: number) => stops.reduce((b, s) => (Math.abs(s.cm - x) < Math.abs(b.cm - x) ? s : b), stops[0]);
  const huidig = stops.findIndex((s) => s.cm === cm);
  const naar = (i: number) => onKies(stops[Math.max(0, Math.min(stops.length - 1, i))].v);
  return (
    <input
      type="range"
      className="ds-ware-schuif"
      min={0}
      max={max}
      step={0.05}
      value={cm}
      aria-label={t.dikteCm(L.titel)}
      aria-valuetext={cm === 0 ? t.nietNat : `${cm} cm`}
      onChange={(e) => {
        const s = dichtst(Number(e.target.value));
        if (s.cm !== cm) onKies(s.v);
      }}
      onKeyDown={(e) => {
        // Pijltjes: naar de vorige of volgende maat, niet per 0,05 cm.
        const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        naar((huidig < 0 ? stops.indexOf(dichtst(cm)) : huidig) + d);
      }}
    />
  );
}

/** Detail A: een doorsnede van muur en vloer op schaal, met maatlijnen. */
function Doorsnede({ wat, pd, cd }: { wat: Wat; pd: string; cd: string }) {
  const t = useCopy(COPY);
  const p = Number(pd.replace(",", ".")) || 2;
  const c = Number(cd.replace(",", ".")) || 6;
  const muur = wat !== "chape";
  const vloer = wat !== "pleister";
  const k = 4; // px per cm, overdreven zodat 1 cm zichtbaar blijft
  return (
    <figure className="ds-detail" aria-label={t.doorsnede}>
      <figcaption>{t.detailA}</figcaption>
      <svg viewBox="0 0 150 110">
        <rect x="20" y="8" width="30" height="72" fill="#c9bfb2" />
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1="20" x2="50" y1={8 + i * 12} y2={8 + i * 12} stroke="#a89c8d" strokeWidth="0.6" />
        ))}
        <rect x="50" y="8" width={p * k} height="72" fill={muur ? "#6f8fab" : "#ddd6cb"} />
        <rect x="20" y="88" width="125" height="14" fill="#b9b0a3" />
        <rect x="20" y={88 - c * k * 0.5} width="125" height={c * k * 0.5} fill={vloer ? "#6f8fab" : "#c9c2b6"} />
        {muur && (
          <g className="ds-maat">
            <line x1="50" x2={50 + p * k} y1="4" y2="4" />
            <text x={52 + p * k} y="6">{t.cmPleister(pd.replace(".", ","))}</text>
          </g>
        )}
        {vloer && (
          <g className="ds-maat">
            <line x1="140" x2="140" y1={88 - c * k * 0.5} y2="88" />
            <text x="138" y={84 - c * k * 0.5} textAnchor="end">{t.cmChape(cd)}</text>
          </g>
        )}
      </svg>
    </figure>
  );
}

/**
 * Teller bij de film. Tijdens het plaatsen: hoeveel toestellen op deze
 * verdieping. Tijdens het drogen: "dag x van y" over de hele woning (de
 * verdiepingen lopen na elkaar door, van boven naar beneden), de liters die al
 * weg zijn, en een stempel zodra deze verdieping droog is.
 */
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
