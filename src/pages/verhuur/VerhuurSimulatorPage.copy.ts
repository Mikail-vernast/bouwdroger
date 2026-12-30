import type { Copy } from "@/i18n/useTaal";
import type { DeviceKey } from "@/data/verhuur";
import type { Dak } from "@/lib/droogSimulator";

/**
 * Teksten van de droogsimulator. De Nederlandse staan letterlijk zoals ze in
 * de pagina stonden; de rekenkern (`lib/droogSimulator.ts`) levert zijn eigen
 * labels via `woningTekst`, `faseInTaal` enz.
 */

const meervoud = (n: number, een: string, meer: string) => (n === 1 ? een : meer);

export interface SimCopy {
  stappen: string[];
  dakKort: { zadeldak: string; plat: string; lessenaar: string };
  toestelKort: Record<DeviceKey, string>;
  kop: {
    stap1: string;
    welkeWoning: string;
    stap2: string;
    lagenKamers: (lagen: string, kamers: number) => string;
    stap3: string;
    hoeVer: string;
    stap4: string;
    nogNat: (wat: string) => string;
    watNat: string;
    planKlaar: string;
    plan: (modus: "plaatsen" | "drogen", verdieping: string) => string;
    maatwerk: string;
    droogKlaar: string;
    geplaatst: string;
    aanHetWerk: (n: number) => string;
  };
  volgende: string;
  toonPlan: string;
  minstensEen: string;
  nietsNat: string;
  totaal: string;
  voorHuur: (weken: number) => string;
  service: { name: string; description: string; serviceType: string };
  kruimelHome: string;
  kruimel: string;
  h1: string;
  /** De waterschadesimulator: eigen pagina, eigen schema en kruimel. */
  serviceWs: { name: string; description: string; serviceType: string };
  kruimelWs: string;
  h1Ws: string;
  /** Link op de eerste vraag van de werfsimulator naar de waterschadesimulator. */
  naarWaterschade: string;
  vragen: string;
  stapVan: (nr: number, totaal: number, naam: string) => string;
  vraagVan: (nr: number, totaal: number) => string;
  droogplan: string;
  /*
    De postcode staat vóór alle andere vragen (keuze Brent, 04-12-2026). Niet
    omdat de berekening hem nodig heeft — het pakket hangt aan de woning — maar
    omdat de prijs op de pakketpagina anders zonder transport stond en de
    boeking er later een bedrag bij optelde. Dat las als een meerprijs achteraf.
    Nu rekent de pakketpagina de rit meteen mee en staat er "incl. transport".
  */
  pcKop: string;
  pcSub: string;
  /** De vertrouwensbalk boven de vraag, naar het model van /gratis-vochtinspectie. */
  pcGoogleAantal: (n: number) => string;
  pcGoogleLabel: (score: string, n: number) => string;
  /** Drie korte beloftes onder de vraag. */
  pcVoet: [string, string, string];
  /*
    De kolom naast de kaart, alleen op desktop: daar is de ruimte en daar valt
    nog iets te overtuigen vóór iemand zijn postcode afstaat. Op een gsm staat
    de kaart alleen — die tekst eronder zou de vraag onder de vouw duwen.
    Geen sterren of reviewcijfer: `REVIEWS` in src/lib/site.ts staat op null,
    en een cijfer dat nergens vandaan komt hoort hier niet.
  */
  /** De knop onder het veld. Stond even op automatisch doorgaan — te snel. */
  pcKnop: string;
  /** Startscherm (07-12-2026): vier beloftes en het contactveld onder de postcode. */
  pcVinkjes: [string, string, string, string];
  pcPlaatsLabel: string;
  pcContactLabel: string;
  pcContactPh: string;
  /** Onder het contactveld van het startscherm. */
  contactOngeldig: string;
  /** Lege invoer na een klik op de startknop. */
  contactLeeg: string;
  /** Te vroeg op Volgende, op een vraag zonder eigen melding. */
  maakKeuze: string;
  /** Klein rood label boven een leeg blok. */
  vulDitIn: string;
  mailBestaatNiet: string;
  mailNep: string;
  mailBedoelt: string;
  mailControleren: string;
  pcGeenVerplichting: string;
  /** Onder het contactveld: dat we het contact bewaren, met een link naar de privacyverklaring. */
  pcBewaren: string;
  pcPrivacyLink: string;
  /** De postcodevraag vlak vóór het droogplan. */
  pcWerfSub: string;
  /** De kop van het postcodevak in de extra stap. */
  pcVulIn: string;
  /** Het voorbeeld in het postcodeveld. */
  pcVoorbeeld: string;
  /** De toegangsvraag onder de postcode, alleen met verdiepingen. */
  toegangKop: string;
  toegang: Record<"trap" | "lift" | "ladder" | "geen", [string, string]>;
  toegangIncl: string;
  toegangEenmalig: (bedrag: string) => string;
  pcStap: string;
  pcTerug: string;
  pcH1: string;
  pcH1Sub: string;
  pcCijfers: [groot: string, klein: string][];
  /*
    Geen bedrag op dit scherm (keuze Brent, 04-12-2026). Een transportkost van
    € 139 vlak nadat iemand zijn gemeente intypt, nog vóór hij één pakket heeft
    gezien, leest als een drempel in plaats van als een service. Hij zit in de
    pakketprijs verrekend en staat daar als "incl. transport".
  */
  pcGratis: string;
  pcOpMaat: string;
  /* stap 1 */
  s1Kop: string;
  s1Sub: string;
  typeWoning: string;
  /* stap 2 */
  s2Kop: string;
  /** Eigen scherm op gsm: de ruimtes per verdieping. */
  s2RuimtesKop: string;
  s2DakKop: string;
  /*
    De drie vragen van stap 2 hebben alle drie een startwaarde, dus zag de
    bezoeker een ingevuld scherm en klikte hij door op onze schatting. Daarom
    laat de knop pas door als hij ze zelf heeft bevestigd, en zegt de melding
    welke van de drie nog open staat.
  */
  nogOpp: string;
  nogLagen: string;
  nogKamers: string;
  keuzeKop: string;
  keuzeSub: string;
  keuzeTag: string;
  keuze: Record<"werf" | "water", { label: string; sub: string }>;
  wsStage: { eyebrow: string; keuzeEyebrow: string; leeg: string; nat: (waar: string) => string; plek: Record<"kelder" | "gelijkvloers" | "verdieping" | "zolder", string> };
  funnel: {
    /** de drie beloftes onder de keuze werf/waterschade */
    beloftes: string[];
  };
  s2DakSub: string;
  droogsimulator: string;
  /** "Stap" en "van" rond de cijfers in de teller bovenaan: Stap 2 van 4 */
  stapTeller: [string, string];
  dakHint: Record<Dak, string>;
  meerRuimtes: string;
  /** de zolder zelf, als ruimte op de zolderverdieping */
  openZolder: string;
  kamers: (n: number) => string;
  dak: string;
  dakAppartement: string;
  daktype: string;
  verdiepen: string;
  gelijkvloers: string;
  kamersPerVerdieping: string;
  /** De tegel zelf: "1 verdiep", "2 verdiepen" — zonder plus, zie VerhuurSimulatorPage. */
  tegelVerdiep: (n: number) => string;
  inTotaal: (n: number) => string;
  toonInTekening: (naam: string) => string;
  /** Knop naast de getallenrij: zelf een aantal typen. */
  zelfInvullen: string;
  minderKamers: (naam: string) => string;
  meerKamers: (naam: string) => string;
  vloeroppervlakte: string;
  maatwerkKlein: string;
  geschat: (m2: number) => string;
  meerDan: (m2: number) => string;
  tot: (m2: string) => string;
  /** de gekozen oppervlakte gedeeld over de bouwlagen */
  oppPerLaag: (m2: string) => string;
  /* stap 3 */
  s3Kop: string;
  /** De drie dingen die nat kunnen zijn, met hun bijschrift. */
  drogen: { chape: [string, string]; pleister: [string, string]; beide: [string, string] };
  kiesFase: string;
  verwarming: string;
  /*
    De verwarmingsvraag als twee situaties in plaats van ja/nee (23-11-2026).
    "Is er verwarming?" met Ja/Nee verzwijgt waarom hij gesteld wordt: zonder
    verwarming komen er kachels in het pakket, en dat kost geld. De klant koos
    dus blind. Nu staat het gevolg in het antwoord zelf.
  */
  warmKop: string;
  /** Stroom op de werf: de laatste vraag voor het droogplan. */
  stroomKop: string;
  stroom: { stopcontact: [string, string]; werfkast: [string, string]; verdeelkast: [string, string]; geen: [string, string] };
  stroomWaarschuwing: string;
  warmJa: [titel: string, gevolg: string];
  warmNee: [titel: string, gevolg: string];
  /**
    Calculator V3 (11-12-2026): de vloerafwerking na de chapedikte, de vier
    verwarmingen op een eigen scherm en de samenvatting van het droogdoel in het
    droogplan. De kaartlabels staan vast in de opdracht; de waarden zelf staan in
    src/lib/droogdoel.ts.
  */
  v3: {
    afwKop: string;
    afwSub: string;
    afwerking: Record<"ceramic_tiles" | "parquet" | "laminate" | "pvc_vinyl" | "resin_floor" | "other_unknown", string>;
    warmKop: string;
    warmSub: string;
    verwarming: Record<"radiators" | "underfloor" | "electric" | "none", [titel: string, uitleg: string]>;
    kiesAfw: string;
    kiesWarm: string;
    controleKop: string;
    controleReden: Record<"afwerking_onbekend" | "elektrische_last_onbekend", string>;
    controleKnop: string;
    stapAfw: string;
    stapWarm: string;
    stapStroom: string;
    bouwKop: string;
    bouwSub: string;
    bouw: Record<"bestaand" | "renovatie" | "nieuwbouw", [titel: string, uitleg: string]>;
    stapBouw: string;
  };
  ja: string;
  nee: string;
  kachelsErbij: [vet: string, rest: string];
  hoeSnel: [kort: string, lang: string];
  hoeSnelVol: string;
  plusDroger: string;
  weken: (n: number) => string;
  /* stap 5 */
  planKop: string;
  planDroogIn: string;
  planLevering: string;
  planInbegrepen: string;
  planKnop: string;
  planKnopSub: string;
  /*
    Het droogplan beantwoordt één vraag: wanneer kan ik verder? Dat getal staat
    daarom bovenaan en groot, in dagen — "± 3 weken" is vager dan de berekening
    is. De toestellen komen eronder als chips, één voor één, in de maat waarin
    de film ze plaatst (ontwerp 2, keuze Brent, 04-12-2026).
  */
  planDagen: string;
  planTotaal: string;
  planOpenen: string;
  /* stap 4 */
  s4Kop: string;
  /** Kop boven de laagkaarten als ze onder de keuze staan (desktop). */
  diktesKop: string;
  perLaag: string;
  eenLaag: string;
  weetNiet: string;
  /* droogplan */
  droogIn: string;
  weekOfWeken: (n: number) => string;
  toestellen: (n: number) => string;
  ontvochtiging: string;
  lucht: string;
  m3u: string;
  l24u: string;
  letOp: string;
  maatwerkKop: string;
  geenPakketKop: string;
  maatwerkTekst: (m2: number) => string;
  geenPakketTekst: string;
  maatwerkKnop: string;
  /** Geen vast pakket: de bezoeker vraagt de boeking aan en wij stellen het pakket samen. */
  naarBoeking: string;
  bel: (nr: string) => string;
  terug: string;
  terugKnop: string;
  boek: string;
  opnieuwBeginnen: string;
  opnieuw: string;
  /* tekening */
  tekening: string;
  lagen: (n: number) => string;
  opnieuwAfspelen: string;
  toonPlattegrond: string;
  toonStraat: string;
  verdieping: string;
  toestelTel: (n: number) => string;
  legende: string;
  droger: string;
  ventilator: string;
  kachel: string;
  vocht: string;
  uwPakket: string;
  /* lagen in huis */
  alleenGelijkvloers: string;
  gelijkvloersMet: (uitleg: string) => string;
  plusVerdiep: (n: number) => string;
  plusZolder: string;
  laag: {
    /** `gangbaar`: wat de meeste werven hebben — het antwoord voor wie moet gokken. */
    pd: { titel: string; wat: string; onderschrift: string; tip: string; gangbaar: string };
    cd: { titel: string; wat: string; onderschrift: string; tip: string; gangbaar: string };
  };
  /** Melding bij een onbeantwoorde dikte; "ik weet het nog niet" telt als antwoord. */
  kiesDikte: string;
  /** Wie de kamers niet aanraakte, kan nog niet verder. */
  pasKamersAan: string;
  kiesWarm: string;
  kiesStroom: string;
  /** Aria-label van het i-knopje naast een laag of een keuze. */
  dikteUitleg: (titel: string) => string;
  /** Wat er achter de i bij de verwarmingsvraag staat. */
  warmUitleg: [ja: string, nee: string];
  geen: string;
  droogKlein: string;
  nietNat: string;
  meest: string;
  weetNietKlein: string;
  /** Onder de diktes: de uitweg voor wie het niet weet. */
  weetNietLang: string;
  /** Vierde maat bij de chape: dikker dan de catalogus, dus op maat. */
  dikkerKnop: string;
  dikkerSub: string;
  droog: string;
  nietNatBadge: string;
  dikteSleep: string;
  laagDroog: (titel: string) => string;
  telNiet: string;
  dikte: (titel: string) => string;
  dikteCm: (titel: string) => string;
  geenPleister: string;
  geenChape: string;
  zonderDroger: (weken: number) => string;
  gerekendMet: (cm: number) => string;
  doorsnede: string;
  detailA: string;
  cmPleister: (v: string) => string;
  cmChape: (v: string) => string;
  /* teller */
  vanGeplaatst: (n: number) => string;
  dag: string;
  van: (n: number) => string;
  allesDroog: string;
  droogt: (naam: string) => string;
  afgevoerd: string;
  stempel: string;
  stempelDag: (naam: string, dag: number) => string;
}

export const COPY: Copy<SimCopy> = {
  nl: {
    stappen: ["Woning", "Verdiepingen", "Bouwfase", "Materiaal", "Droogplan"],
    dakKort: { zadeldak: "Zadeldak", plat: "Plat", lessenaar: "Lessenaar" },
    toestelKort: { small: "Small bouwdroger", medium: "Medium bouwdroger", axiaal: "Ventilator", kachel: "Kachel" },
    kop: {
      stap1: "Stap 1 · Woning",
      welkeWoning: "Welke woning droogt u?",
      stap2: "Stap 2 · Verdiepingen",
      lagenKamers: (lagen, kamers) => `${lagen}, ${kamers} ruimtes`,
      stap3: "Stap 3 · Bouwfase",
      hoeVer: "Hoe ver staat de werf?",
      stap4: "Stap 4 · Materiaal",
      nogNat: (wat) => `${wat}: nog nat`,
      watNat: "Wat is er nat?",
      planKlaar: "Droogplan · klaar",
      plan: (modus, verdieping) => `Droogplan · ${modus === "plaatsen" ? "plaatsen" : "drogen"} · ${verdieping}`,
      maatwerk: "Maatwerk",
      droogKlaar: "Droog en klaar om af te werken",
      geplaatst: "De toestellen worden geplaatst",
      aanHetWerk: (n) => `${n} toestellen aan het werk`,
    },
    volgende: "Volgende →",
    toonPlan: "Droogplan →",
    kiesDikte: "Kies een dikte, of zeg dat u het nog niet weet.",
    pasKamersAan: "Stel eerst het aantal ruimtes in.",
    kiesWarm: "Kies of er verwarming is.",
    kiesStroom: "Kies hoe de stroom geregeld is.",
    dikteUitleg: (titel) => `Meer uitleg over ${titel.toLowerCase()}`,
    warmUitleg: [
      "Staat de verwarming aan, dan neemt de lucht al vocht op en volstaan drogers en ventilatoren. Reken op een ruimte van minstens 15 °C.",
      "Onder 15 °C neemt lucht nauwelijks vocht op: de droging stopt zo goed als. Daarom zetten wij kachels bij — die staan mee in uw pakket, u hoeft niets te regelen.",
    ],
    minstensEen: "Kies minstens één laag die nat is.",
    nietsNat: "Niets nat? Dan hoeft er niets te drogen.",
    totaal: "Totaal, alles inbegrepen",
    voorHuur: (w) => `voor ${w} ${w === 1 ? "week" : "weken"} huur`,
    service: {
      name: "Droogsimulator",
      description:
        "Zie in vijf stappen welke bouwdrogers uw woning nodig heeft, waar ze komen te staan en wat het pakket kost.",
      serviceType: "Bouwdroging",
    },
    kruimelHome: "Home",
    kruimel: "Droogsimulator",
    serviceWs: {
      name: "Waterschade droogsimulator",
      description: "Duid aan waar het nat is en vraag hulp aan: wij plannen de bouwdrogers voor uw waterschade.",
      serviceType: "Waterschade drogen",
    },
    kruimelWs: "Waterschade droogsimulator",
    h1Ws: "Waterschade droogsimulator: duid aan waar het nat is",
    naarWaterschade: "Waterschade in een bewoonde woning? Naar de waterschadesimulator →",
    h1: "Droogsimulator: zie welke bouwdrogers uw woning nodig heeft",
    vragen: "Vragen",
    stapVan: (nr, totaal, naam) => `Stap ${nr} van ${totaal}: ${naam}`,
    vraagVan: (nr, totaal) => `Vraag ${nr} van ${totaal}`,
    droogplan: "Droogplan",
    s1Kop: "Welk type woning heeft u?",
    pcKop: "Bereken in 1 minuut uw droogplan",
    pcSub: "Droogtijd, toestellen en prijs: alles in één.",
    pcVinkjes: [
      "Zuinige eco-bouwdrogers",
      "Transparante prijs, alles inclusief",
      "Meteen uw droogtijd",
      "100% vrijblijvend",
    ],
    pcPlaatsLabel: "Postcode of gemeente van de werf",
    pcContactLabel: "E-mailadres of telefoonnummer",
    pcContactPh: "Uw e-mailadres of telefoonnummer",
    contactOngeldig: "Vul een geldig e-mailadres of telefoonnummer in, bv. 0470 18 52 96.",
    contactLeeg: "Vul uw e-mailadres of telefoonnummer in om te starten.",
    maakKeuze: "Maak eerst een keuze.",
    vulDitIn: "Vul dit in",
    mailBestaatNiet: "Op dit e-mailadres kan geen mail aankomen. Controleer het even.",
    mailNep: "Vul uw echte e-mailadres in, dan sturen we u uw droogplan.",
    mailBedoelt: "Bedoelt u",
    mailControleren: "Even controleren…",
    pcVulIn: "Waar ligt uw werf?",
    pcVoorbeeld: "Gemeente of postcode, bv. Boom of 2850",
    toegangKop: "Hoe bereiken we de verdiepingen?",
    toegang: {
      trap: ["Trap", "aanwezig op de werf"],
      lift: ["Lift", "beschikbaar voor de toestellen"],
      ladder: ["Ladder", "aanwezig op de werf"],
      geen: ["Niets voorzien", "wij brengen een ladder mee"],
    },
    toegangIncl: "inbegrepen",
    toegangEenmalig: (b) => `+ ${b} eenmalig`,
    pcStap: "Postcode",
    pcWerfSub: "Laatste vraag: zo rekenen we levering en ophaling meteen mee in uw prijs.",
    pcTerug: "Terug",
    pcGeenVerplichting: "Geen aankoopverplichting",
    pcBewaren: "We bewaren uw e-mailadres of telefoonnummer om u uw droogplan te bezorgen en u op te volgen.",
    pcPrivacyLink: "Privacyverklaring",
    pcGoogleAantal: (n) => `${n} Google-reviews`,
    pcGoogleLabel: (score, n) => `Vernast krijgt ${score} op 5 uit ${n} Google-reviews (opent Google Maps in een nieuw tabblad)`,
    pcVoet: ["Incl. levering & ophaling", "Vaste prijs", "Drooggarantie"],
    pcKnop: "Start mijn droogplan",
    pcH1: "Uw droogplan in één minuut",
    pcH1Sub: "Een paar vragen over uw woning en u weet welke toestellen u nodig hebt, hoeveel dagen het duurt en wat het kost. Eén vaste prijs, incl. levering & ophaling.",
    pcCijfers: [["2.500+", "Gebouwen gedroogd"], ["100%", "Drooggarantie"], ["24 uur", "Tot aan de levering"]],
    pcGratis: "Levering en ophaling zitten in uw prijs.",
    pcOpMaat: "Voor deze postcode maken wij een prijs op maat.",
    s1Sub: "Zo weten we hoe de ruimtes liggen en waar de toestellen komen.",
    typeWoning: "Type woning",
    s2Kop: "Hoeveel m² vloeroppervlakte?",
    s2RuimtesKop: "Hoeveel ruimtes per verdieping?",
    s2DakKop: "Welk dak heeft uw woning?",
    nogOpp: "Zet eerst uw vloeroppervlakte",
    nogLagen: "Kies daarna het aantal verdiepingen",
    nogKamers: "Vul tot slot het aantal ruimtes in",
    keuzeKop: "Wat moet er drogen?",
    keuzeSub: "Zo sturen we u meteen de juiste kant op.",
    keuzeTag: "Levering binnen 24 uur",
    keuze: {
      werf: { label: "Een werf", sub: "Nieuwbouw of renovatie: chape, pleister of metselwerk" },
      water: { label: "Waterschade", sub: "Lek, overstroming of bluswater" },
    },
    wsStage: { eyebrow: "Waterschade", keuzeEyebrow: "Droogsimulator", leeg: "Waar is het nat?", nat: (waar) => `Nat: ${waar}`, plek: { kelder: "kelder", gelijkvloers: "gelijkvloers", verdieping: "verdieping", zolder: "zolder" } },
    funnel: {
      beloftes: ["Levering binnen 24 uur", "Gratis advies", "Geen spam"],
    },
    s2DakSub: "Kies het dak dat het meest op het uwe lijkt.",
    droogsimulator: "Droogsimulator",
    stapTeller: ["Stap", "van"],
    dakHint: { zadeldak: "Schuin, met een nok", plat: "Vlak, met een dakrand", lessenaar: "Schuin, naar één kant" },
    zelfInvullen: "Zelf invullen",
    meerRuimtes: "Meer ruimtes? Kies een grotere oppervlakte.",
    openZolder: "Open ruimte",
    kamers: (n) => `${n} ruimtes`,
    dak: "Dak",
    dakAppartement: " · bij een appartement altijd plat",
    daktype: "Daktype",
    verdiepen: "Hoeveel verdiepingen heeft uw woning?",
    gelijkvloers: "Gelijkvloers",
    kamersPerVerdieping: "Hoeveel ruimtes?",
    tegelVerdiep: (n) => `${n} ${n === 1 ? "verdiep" : "verdiepen"}`,
    inTotaal: (n) => `samen ${n} ${n === 1 ? "ruimte" : "ruimtes"}`,
    toonInTekening: (naam) => `Toon ${naam.toLowerCase()} in de tekening`,
    minderKamers: (naam) => `Eén ruimte minder: ${naam.toLowerCase()}`,
    meerKamers: (naam) => `Eén ruimte meer: ${naam.toLowerCase()}`,
    vloeroppervlakte: "Vloeroppervlakte",
    maatwerkKlein: "maatwerk",
    geschat: (m2) => `geschat ± ${m2} m²`,
    meerDan: (m2) => `meer dan ${m2} m²`,
    tot: (m2) => `tot ${m2} m²`,
    oppPerLaag: (m2) => `± ${m2} m² per bouwlaag`,
    s3Kop: "Wat wilt u drogen?",
    drogen: { chape: ["Chape", "vloer"], pleister: ["Pleister", "muren"], beide: ["Allebei", "vloer én muren"] },
    kiesFase: "Kies uw fase",
    verwarming: "Is er verwarming?",
    warmKop: "Is er verwarming in uw woning?",
    stroomKop: "Welke elektrische voorziening is er?",
    stroom: {
      stopcontact: ["Stopcontact", "gewoon 230 V"],
      werfkast: ["Werfkast", "tijdelijke aansluiting"],
      verdeelkast: ["Verdeelkast", "de paddenstoel"],
      geen: ["Geen stroom", "nog niets aanwezig"],
    },
    stroomWaarschuwing: "Zonder stroom kunnen de toestellen niet draaien. We bekijken samen met u wat er mogelijk is.",
    warmJa: ["Ja, de verwarming werkt", "Drogers en ventilatoren doen de rest"],
    warmNee: ["Nee, nog niet", "Wij nemen kachels mee, in uw pakket inbegrepen"],
    v3: {
      afwKop: "Welke vloerafwerking gaat u plaatsen?",
      afwSub: "Zo bepalen we hoe droog uw chape moet zijn.",
      afwerking: {
        ceramic_tiles: "Keramische tegels",
        parquet: "Parket",
        laminate: "Laminaat",
        pvc_vinyl: "PVC / vinyl",
        resin_floor: "Gietvloer (epoxy of PU)",
        other_unknown: "Andere / nog onbekend",
      },
      warmKop: "Welke verwarming heeft uw woning?",
      warmSub: "Zo weten we of bijkomende verwarming nodig is voor uw droogpakket.",
      verwarming: {
        radiators: ["Radiatoren (chauffage)", "Centrale verwarming met radiatoren"],
        underfloor: ["Vloerverwarming", "Verwarming in de vloer"],
        electric: ["Elektrische verwarming", "Elektrische kachels of elektrische radiatoren"],
        none: ["Geen verwarming", "Er is geen verwarming beschikbaar"],
      },
      kiesAfw: "Kies de vloerafwerking, of 'Andere / nog onbekend'.",
      kiesWarm: "Kies welke verwarming er is.",
      controleKop: "Voorlopig plan: eerst een technische controle",
      controleReden: {
        afwerking_onbekend: "De vloerafwerking is nog niet gekend. Een technieker legt het droogdoel vast vóór we een pakket bevestigen.",
        elektrische_last_onbekend: "Uw elektrische verwarming gebruikt dezelfde stroom als de drogers. Een technieker kijkt na of de aansluiting dat aankan.",
      },
      controleKnop: "Vraag een technische controle aan →",
      stapAfw: "Vloerafwerking",
      stapWarm: "Verwarming",
      stapStroom: "Stroom",
      bouwKop: "Bestaande woning, renovatie of nieuwbouw?",
      bouwSub: "Zo weten we hoeveel bouwvocht er in de woning zit.",
      bouw: {
        bestaand: ["Bestaande woning", "Afgewerkt en bewoond, geen werken bezig"],
        renovatie: ["Renovatie", "Nieuwe chape of pleister in een bestaand huis"],
        nieuwbouw: ["Nieuwbouw", "Ruwbouw: de hele woning moet nog drogen"],
      },
      stapBouw: "Bestaand of nieuw",
    },
    ja: "Ja",
    nee: "Nee",
    kachelsErbij: ["Kachels", " erbij in uw pakket."],
    hoeSnel: ["Hoe snel", " moet het droog zijn"],
    hoeSnelVol: "Hoe snel moet het droog zijn?",
    plusDroger: "+1 droger",
    weken: (n) => `${n} weken`,
    planKop: "Uw droogplan",
    planDroogIn: "Droog in",
    planLevering: "Levering & ophaling",
    planInbegrepen: "Inbegrepen",
    planKnop: "Bekijk uw pakket",
    planKnopSub: "Daar ziet u de prijs, de huurduur en de leverdatum.",
    planDagen: "dagen tot droog",
    planTotaal: "Totaal",
    planOpenen: "Uw pakket wordt berekend…",
    s4Kop: "Hoe dik is het nat?",
    diktesKop: "Selecteer de dikte van het materiaal",
    perLaag: "Kies per laag de dikte.",
    eenLaag: "Kies de dikte.",
    weetNiet: " Weet u het niet, dan rekenen wij met de gangbare maat.",
    droogIn: "Droog in",
    weekOfWeken: (n) => `± ${n} ${meervoud(n, "week", "weken")}`,
    toestellen: (n) => `${n} toestellen`,
    ontvochtiging: "Ontvochtiging",
    lucht: "Lucht",
    m3u: "m³/u",
    l24u: "l/24u",
    letOp: "Let op",
    maatwerkKop: "Groot project? Dan maken we het droogplan op maat.",
    geenPakketKop: "Voor deze combinatie hebben we geen vast pakket.",
    maatwerkTekst: (m2) =>
      `Boven ${m2} m² stellen wij het droogplan persoonlijk samen, met plaatsbezoek indien nodig. Wij nemen binnen één werkdag contact op.`,
    geenPakketTekst: "Vraag uw boeking aan of bel ons: wij stellen het pakket voor u samen.",
    maatwerkKnop: "Vraag uw maatwerkofferte aan →",
    naarBoeking: "Vraag uw boeking aan →",
    bel: (nr) => `Bel ${nr}`,
    terug: "Terug",
    terugKnop: "← Terug",
    boek: "Boek dit pakket →",
    opnieuwBeginnen: "Opnieuw beginnen",
    opnieuw: "Opnieuw",
    tekening: "Tekening van uw woning",
    lagen: (n) => `${n} ${n === 1 ? "laag" : "lagen"}`,
    opnieuwAfspelen: "Opnieuw afspelen",
    toonPlattegrond: "Toon de droogfilm per verdieping",
    toonStraat: "Toon de woning in de straat",
    verdieping: "Verdieping",
    toestelTel: (n) => `${n} ${n === 1 ? "toestel" : "toestellen"}`,
    legende: "Legende",
    droger: "Droger",
    ventilator: "Ventilator",
    kachel: "Kachel",
    vocht: "Vocht",
    uwPakket: "Uw pakket",
    alleenGelijkvloers: "Alleen gelijkvloers",
    gelijkvloersMet: (uitleg) => `Gelijkvloers ${uitleg}`,
    plusVerdiep: (n) => `+ ${n} ${n === 1 ? "verdiep" : "verdiepen"}`,
    plusZolder: "+ zolder",
    laag: {
      pd: {
        titel: "Pleisterwerk",
        wat: "De gladde laag gips op uw muren en plafonds. Vers aangebracht zit ze vol water.",
        onderschrift: "Gips op de muur, nog vochtig",
        tip: "Zelf nameten? Kijk in een inbouwdoos of naast een deurlijst.",
        gangbaar: "Een binnenmuur wordt meestal 1 à 2 cm gepleisterd.",
      },
      cd: {
        titel: "Chape",
        wat: "De dekvloer van zand en cement onder uw tegels of parket.",
        onderschrift: "Zandcement op de isolatie",
        tip: "Zelf nameten? Kijk aan de dorpel, of vraag het aan uw chapeur.",
        gangbaar: "Een chape ligt meestal 6 cm dik, soms 5 of 7.",
      },
    },
    geen: "Geen",
    droogKlein: "droog",
    nietNat: "niet nat",
    meest: "meest",
    weetNietKlein: "weet niet",
    weetNietLang: "Ik weet het nog niet",
    dikkerKnop: "8 cm+",
    dikkerSub: "op maat",
    droog: "Droog",
    nietNatBadge: "Niet nat",
    dikteSleep: "Dikte in cm · sleep of kies",
    laagDroog: (titel) => `${titel}: droog`,
    telNiet: "Deze laag telt niet mee in uw droogplan.",
    dikte: (titel) => `Dikte ${titel.toLowerCase()}`,
    dikteCm: (titel) => `Dikte ${titel.toLowerCase()} in cm`,
    geenPleister: "Geen nat pleisterwerk: niets te drogen.",
    geenChape: "Geen natte chape: niets te drogen.",
    zonderDroger: (w) => `± ${w} ${w === 1 ? "week" : "weken"} drogen zonder droger`,
    gerekendMet: (cm) => ` · gerekend met ${cm} cm`,
    doorsnede: "Doorsnede van muur en vloer",
    detailA: "Detail A · doorsnede",
    cmPleister: (v) => `${v} cm pleister`,
    cmChape: (v) => `${v} cm chape`,
    vanGeplaatst: (n) => ` van ${n} geplaatst`,
    dag: "Dag",
    van: (n) => ` van ${n}`,
    allesDroog: "Alles droog",
    droogt: (naam) => `${naam} droogt`,
    afgevoerd: " l water afgevoerd",
    stempel: "Droog",
    stempelDag: (naam, dag) => `${naam} · dag ${dag}`,
  },
  fr: {
    stappen: ["Logement", "Étages", "Phase du chantier", "Matériau", "Plan de séchage"],
    dakKort: { zadeldak: "Deux pans", plat: "Plat", lessenaar: "Appentis" },
    // Zacht afbreekstreepje (\u00ad): op een gsm-tegel past het woord niet in één stuk.
    toestelKort: { small: "Petit déshumi\u00addificateur", medium: "Déshumi\u00addificateur moyen", axiaal: "Ventilateur", kachel: "Chauffage" },
    kop: {
      stap1: "Étape 1 · Logement",
      welkeWoning: "Quel logement séchez-vous ?",
      stap2: "Étape 2 · Étages",
      lagenKamers: (lagen, kamers) => `${lagen}, ${kamers} pièces`,
      stap3: "Étape 3 · Phase du chantier",
      hoeVer: "Où en est le chantier ?",
      stap4: "Étape 4 · Matériau",
      nogNat: (wat) => `${wat} : encore humide`,
      watNat: "Qu'est-ce qui est humide ?",
      planKlaar: "Plan de séchage · terminé",
      plan: (modus, verdieping) =>
        `Plan de séchage · ${modus === "plaatsen" ? "installation" : "séchage"} · ${verdieping}`,
      maatwerk: "Sur mesure",
      droogKlaar: "Sec et prêt pour la finition",
      geplaatst: "Les appareils sont installés",
      aanHetWerk: (n) => `${n} appareils au travail`,
    },
    volgende: "Suivant →",
    toonPlan: "Plan de séchage →",
    kiesDikte: "Choisissez une épaisseur, ou dites que vous ne le savez pas encore.",
    pasKamersAan: "Indiquez d'abord le nombre de pièces.",
    kiesWarm: "Indiquez s'il y a du chauffage.",
    kiesStroom: "Indiquez comment l'électricité est prévue.",
    dikteUitleg: (titel) => `Plus d'infos sur ${titel.toLowerCase()}`,
    warmUitleg: [
      "Si le chauffage fonctionne, l'air absorbe déjà l'humidité et les déshumidificateurs et ventilateurs suffisent. Comptez sur une pièce d'au moins 15 °C.",
      "En dessous de 15 °C, l'air n'absorbe presque plus d'humidité : le séchage s'arrête. Nous ajoutons donc des chauffages — ils sont compris dans votre pack.",
    ],
    minstensEen: "Choisissez au moins une couche humide.",
    nietsNat: "Rien d'humide ? Alors il n'y a rien à sécher.",
    totaal: "Total, tout compris",
    voorHuur: (w) => `pour ${w} ${w === 1 ? "semaine" : "semaines"} de location`,
    service: {
      name: "Simulateur de séchage",
      description:
        "Découvrez en cinq étapes de quels déshumidificateurs de chantier votre logement a besoin, où ils seront placés et ce que coûte le pack.",
      serviceType: "Séchage de chantier",
    },
    kruimelHome: "Accueil",
    kruimel: "Simulateur de séchage",
    serviceWs: {
      name: "Simulateur de séchage dégâts des eaux",
      description: "Indiquez où c'est mouillé et demandez de l'aide : nous planifions les déshumidificateurs pour votre dégât des eaux.",
      serviceType: "Séchage après dégât des eaux",
    },
    kruimelWs: "Simulateur dégâts des eaux",
    h1Ws: "Simulateur de séchage dégâts des eaux : indiquez où c'est mouillé",
    naarWaterschade: "Un dégât des eaux dans une maison habitée ? Vers le simulateur dégâts des eaux →",
    h1: "Simulateur de séchage : découvrez de quels déshumidificateurs votre logement a besoin",
    vragen: "Questions",
    stapVan: (nr, totaal, naam) => `Étape ${nr} sur ${totaal} : ${naam}`,
    vraagVan: (nr, totaal) => `Question ${nr} sur ${totaal}`,
    droogplan: "Plan de séchage",
    s1Kop: "Quel type de logement avez-vous ?",
    pcKop: "Calculez votre plan de séchage en 1 minute",
    pcSub: "Durée de séchage, appareils et prix : tout en un.",
    pcVinkjes: [
      "Déshumidificateurs éco économes",
      "Prix transparent, tout compris",
      "Votre durée de séchage tout de suite",
      "100 % sans engagement",
    ],
    pcPlaatsLabel: "Code postal ou commune du chantier",
    pcContactLabel: "E-mail ou téléphone",
    pcContactPh: "Votre e-mail ou numéro de téléphone",
    contactOngeldig: "Indiquez une adresse e-mail ou un numéro de téléphone valide, p. ex. 0470 18 52 96.",
    contactLeeg: "Indiquez votre adresse e-mail ou votre numéro de téléphone pour commencer.",
    maakKeuze: "Faites d'abord un choix.",
    vulDitIn: "À compléter",
    mailBestaatNiet: "Aucun e-mail ne peut arriver à cette adresse. Vérifiez-la.",
    mailNep: "Indiquez votre vraie adresse e-mail pour recevoir votre plan de séchage.",
    mailBedoelt: "Vouliez-vous dire",
    mailControleren: "Vérification…",
    pcVulIn: "Où se trouve votre chantier ?",
    pcVoorbeeld: "Commune ou code postal, p. ex. Boom ou 2850",
    toegangKop: "Comment accédons-nous aux étages ?",
    toegang: {
      trap: ["Escalier", "présent sur le chantier"],
      lift: ["Ascenseur", "disponible pour les appareils"],
      ladder: ["Échelle", "présente sur le chantier"],
      geen: ["Rien de prévu", "nous apportons une échelle"],
    },
    toegangIncl: "compris",
    toegangEenmalig: (b) => `+ ${b} une fois`,
    pcStap: "Code postal",
    pcWerfSub: "Dernière question : ainsi la livraison et l'enlèvement sont directement compris dans votre prix.",
    pcTerug: "Retour",
    pcGeenVerplichting: "Sans obligation d'achat",
    pcBewaren: "Nous conservons votre e-mail ou numéro de téléphone pour vous envoyer votre plan de séchage et assurer le suivi.",
    pcPrivacyLink: "Politique de confidentialité",
    pcGoogleAantal: (n) => `${n} avis Google`,
    pcGoogleLabel: (score, n) => `Vernast obtient ${score} sur 5 selon ${n} avis Google (ouvre Google Maps dans un nouvel onglet)`,
    pcVoet: ["Livraison et reprise incluses", "Prix fixe", "Garantie de séchage"],
    pcKnop: "Lancer mon plan de séchage",
    pcH1: "Votre plan de séchage en une minute",
    pcH1Sub: "Quelques questions sur votre logement et vous savez quels appareils il vous faut, combien de jours cela prend et ce que cela coûte. Un prix fixe, livraison et reprise comprises.",
    pcCijfers: [["2.500+", "Bâtiments séchés"], ["100 %", "Garantie de séchage"], ["24 h", "Jusqu'à la livraison"]],
    pcGratis: "La livraison et la reprise sont comprises dans votre prix.",
    pcOpMaat: "Pour ce code postal, nous établissons un prix sur mesure.",
    s1Sub: "Nous savons ainsi comment les pièces sont disposées et où placer les appareils.",
    typeWoning: "Type de logement",
    s2Kop: "Quelle surface au sol ?",
    s2RuimtesKop: "Combien de pièces par étage ?",
    s2DakKop: "Quel toit a votre logement ?",
    nogOpp: "Indiquez d'abord votre surface au sol",
    nogLagen: "Choisissez ensuite le nombre d'étages",
    nogKamers: "Indiquez enfin le nombre de pièces",
    keuzeKop: "Que faut-il sécher ?",
    keuzeSub: "Nous vous orientons ainsi directement dans la bonne direction.",
    keuzeTag: "Livraison dans les 24 heures",
    keuze: {
      werf: { label: "Un chantier", sub: "Construction ou rénovation : chape, plâtre ou maçonnerie" },
      water: { label: "Dégât des eaux", sub: "Fuite, inondation ou eau d'extinction" },
    },
    wsStage: { eyebrow: "Dégât des eaux", keuzeEyebrow: "Simulateur de séchage", leeg: "Où est-ce humide ?", nat: (waar) => `Humide : ${waar}`, plek: { kelder: "cave", gelijkvloers: "rez-de-chaussée", verdieping: "étage", zolder: "grenier" } },
    funnel: {
      beloftes: ["Livraison dans les 24 h", "Conseil gratuit", "Pas de spam"],
    },
    s2DakSub: "Choisissez le toit qui ressemble le plus au vôtre.",
    droogsimulator: "Simulateur de séchage",
    stapTeller: ["Étape", "sur"],
    dakHint: { zadeldak: "En pente, avec un faîte", plat: "Plat, avec un acrotère", lessenaar: "En pente, d'un seul côté" },
    zelfInvullen: "Saisir soi-même",
    meerRuimtes: "Plus de pièces ? Choisissez une surface plus grande.",
    openZolder: "Espace ouvert",
    kamers: (n) => `${n} pièces`,
    dak: "Toit",
    dakAppartement: " · toujours plat pour un appartement",
    daktype: "Type de toit",
    verdiepen: "Combien d'étages a votre logement ?",
    gelijkvloers: "Rez-de-chaussée",
    kamersPerVerdieping: "Combien de pièces ?",
    tegelVerdiep: (n) => `${n} étage${n === 1 ? "" : "s"}`,
    inTotaal: (n) => `${n} ${n === 1 ? "pièce" : "pièces"} au total`,
    toonInTekening: (naam) => `Afficher ${naam.toLowerCase()} dans le dessin`,
    minderKamers: (naam) => `Une pièce de moins : ${naam.toLowerCase()}`,
    meerKamers: (naam) => `Une pièce de plus : ${naam.toLowerCase()}`,
    vloeroppervlakte: "Surface au sol",
    maatwerkKlein: "sur mesure",
    geschat: (m2) => `estimation ± ${m2} m²`,
    meerDan: (m2) => `plus de ${m2} m²`,
    tot: (m2) => `jusqu'à ${m2} m²`,
    oppPerLaag: (m2) => `± ${m2} m² par niveau`,
    s3Kop: "Que faut-il sécher ?",
    drogen: { chape: ["Chape", "sol"], pleister: ["Enduit", "murs"], beide: ["Les deux", "sol et murs"] },
    kiesFase: "Choisissez votre phase",
    verwarming: "Y a-t-il du chauffage ?",
    warmKop: "Y a-t-il du chauffage dans votre logement ?",
    stroomKop: "Quelle alimentation électrique y a-t-il ?",
    stroom: {
      stopcontact: ["Prise", "230 V ordinaire"],
      werfkast: ["Coffret de chantier", "raccordement temporaire"],
      verdeelkast: ["Coffret de distribution", "le champignon"],
      geen: ["Pas de courant", "rien sur place"],
    },
    stroomWaarschuwing: "Sans courant, les appareils ne tournent pas. Nous examinons avec vous ce qui est possible.",
    warmJa: ["Oui, le chauffage fonctionne", "Déshumidificateurs et ventilateurs font le reste"],
    warmNee: ["Non, pas encore", "Nous apportons des chauffages, compris dans votre pack"],
    v3: {
      afwKop: "Quel revêtement de sol allez-vous poser ?",
      afwSub: "Cela détermine à quel point votre chape doit être sèche.",
      afwerking: {
        ceramic_tiles: "Carrelage céramique",
        parquet: "Parquet",
        laminate: "Stratifié",
        pvc_vinyl: "PVC / vinyle",
        resin_floor: "Sol coulé (époxy ou PU)",
        other_unknown: "Autre / pas encore connu",
      },
      warmKop: "Quel chauffage a votre logement ?",
      warmSub: "Ainsi nous savons si un chauffage d'appoint est nécessaire pour votre pack.",
      verwarming: {
        radiators: ["Radiateurs (chauffage central)", "Chauffage central avec radiateurs"],
        underfloor: ["Chauffage par le sol", "Chauffage intégré au sol"],
        electric: ["Chauffage électrique", "Convecteurs ou radiateurs électriques"],
        none: ["Pas de chauffage", "Aucun chauffage disponible"],
      },
      kiesAfw: "Choisissez le revêtement, ou « Autre / pas encore connu ».",
      kiesWarm: "Choisissez le chauffage présent.",
      controleKop: "Plan provisoire : d'abord un contrôle technique",
      controleReden: {
        afwerking_onbekend: "Le revêtement n'est pas encore connu. Un technicien fixe l'objectif de séchage avant de confirmer un pack.",
        elektrische_last_onbekend: "Votre chauffage électrique utilise le même courant que les déshumidificateurs. Un technicien vérifie que le raccordement le supporte.",
      },
      controleKnop: "Demander un contrôle technique →",
      stapAfw: "Revêtement",
      stapWarm: "Chauffage",
      stapStroom: "Électricité",
      bouwKop: "Logement existant, rénovation ou construction neuve ?",
      bouwSub: "Nous saurons ainsi quelle quantité d'humidité de construction se trouve dans le logement.",
      bouw: {
        bestaand: ["Logement existant", "Fini et habité, aucun chantier en cours"],
        renovatie: ["Rénovation", "Nouvelle chape ou nouvel enduit dans un logement existant"],
        nieuwbouw: ["Construction neuve", "Gros œuvre : tout le logement doit encore sécher"],
      },
      stapBouw: "Existant ou neuf",
    },
    ja: "Oui",
    nee: "Non",
    kachelsErbij: ["Chauffages", " ajoutés à votre pack."],
    hoeSnel: ["Délai", " pour que ce soit sec"],
    hoeSnelVol: "En combien de temps cela doit-il être sec ?",
    plusDroger: "+1 déshumidificateur",
    weken: (n) => `${n} semaines`,
    planKop: "Votre plan de séchage",
    planDroogIn: "Sec en",
    planLevering: "Livraison & enlèvement",
    planInbegrepen: "Inclus",
    planKnop: "Voir votre formule",
    planKnopSub: "Vous y trouvez le prix, la durée de location et la date de livraison.",
    planDagen: "jours jusqu'au séchage",
    planTotaal: "Total",
    planOpenen: "Calcul de votre formule…",
    s4Kop: "Quelle épaisseur est humide ?",
    diktesKop: "Sélectionnez l'épaisseur du matériau",
    perLaag: "Choisissez l'épaisseur de chaque couche.",
    eenLaag: "Choisissez l'épaisseur.",
    weetNiet: " Vous ne savez pas ? Nous calculons avec l'épaisseur courante.",
    droogIn: "Sec en",
    weekOfWeken: (n) => `± ${n} ${meervoud(n, "semaine", "semaines")}`,
    toestellen: (n) => `${n} appareils`,
    ontvochtiging: "Déshumidification",
    lucht: "Air",
    m3u: "m³/h",
    l24u: "l/24 h",
    letOp: "Attention",
    maatwerkKop: "Grand projet ? Nous établissons alors le plan de séchage sur mesure.",
    geenPakketKop: "Pour cette combinaison, nous n'avons pas de pack standard.",
    maatwerkTekst: (m2) =>
      `Au-delà de ${m2} m², nous composons le plan de séchage personnellement, avec une visite sur place si nécessaire. Nous vous contactons dans un délai d'un jour ouvrable.`,
    geenPakketTekst: "Demandez votre réservation ou appelez-nous : nous composons le pack pour vous.",
    maatwerkKnop: "Demandez votre devis sur mesure →",
    naarBoeking: "Demandez votre réservation →",
    bel: (nr) => `Appelez le ${nr}`,
    terug: "Retour",
    terugKnop: "← Retour",
    boek: "Réserver ce pack →",
    opnieuwBeginnen: "Recommencer",
    opnieuw: "Recommencer",
    tekening: "Dessin de votre logement",
    lagen: (n) => `${n} ${n === 1 ? "niveau" : "niveaux"}`,
    opnieuwAfspelen: "Rejouer",
    toonPlattegrond: "Voir le séchage par étage",
    toonStraat: "Voir la maison dans la rue",
    verdieping: "Étage",
    toestelTel: (n) => `${n} ${n === 1 ? "appareil" : "appareils"}`,
    legende: "Légende",
    droger: "Déshumidificateur",
    ventilator: "Ventilateur",
    kachel: "Chauffage",
    vocht: "Humidité",
    uwPakket: "Votre pack",
    alleenGelijkvloers: "Rez-de-chaussée seul",
    gelijkvloersMet: (uitleg) => `Rez-de-chaussée ${uitleg}`,
    plusVerdiep: (n) => `+ ${n} ${n === 1 ? "étage" : "étages"}`,
    plusZolder: "+ grenier",
    laag: {
      pd: {
        titel: "Plafonnage",
        wat: "La couche lisse de plâtre sur vos murs et plafonds. Fraîchement appliquée, elle est pleine d'eau.",
        onderschrift: "Plâtre sur le mur, encore humide",
        tip: "Mesurer vous-même ? Regardez dans une boîte d'encastrement ou à côté d'un chambranle.",
        gangbaar: "Un mur intérieur reçoit généralement 1 à 2 cm d'enduit.",
      },
      cd: {
        titel: "Chape",
        wat: "La chape de sable et de ciment sous votre carrelage ou votre parquet.",
        onderschrift: "Mortier sable-ciment sur l'isolation",
        tip: "Mesurer vous-même ? Regardez au seuil de porte, ou demandez à votre chapiste.",
        gangbaar: "Une chape fait généralement 6 cm, parfois 5 ou 7.",
      },
    },
    geen: "Aucune",
    droogKlein: "sèche",
    nietNat: "pas humide",
    meest: "courant",
    weetNietKlein: "je ne sais pas",
    weetNietLang: "Je ne le sais pas encore",
    dikkerKnop: "8 cm+",
    dikkerSub: "sur mesure",
    droog: "Sèche",
    nietNatBadge: "Pas humide",
    dikteSleep: "Épaisseur en cm · faites glisser ou choisissez",
    laagDroog: (titel) => `${titel} : sec`,
    telNiet: "Cette couche n'est pas prise en compte dans votre plan de séchage.",
    dikte: (titel) => `Épaisseur ${titel.toLowerCase()}`,
    dikteCm: (titel) => `Épaisseur ${titel.toLowerCase()} en cm`,
    geenPleister: "Pas de plafonnage humide : rien à sécher.",
    geenChape: "Pas de chape humide : rien à sécher.",
    zonderDroger: (w) => `± ${w} ${w === 1 ? "semaine" : "semaines"} de séchage sans déshumidificateur`,
    gerekendMet: (cm) => ` · calculé avec ${cm} cm`,
    doorsnede: "Coupe du mur et du sol",
    detailA: "Détail A · coupe",
    cmPleister: (v) => `${v} cm de plafonnage`,
    cmChape: (v) => `${v} cm de chape`,
    vanGeplaatst: (n) => ` sur ${n} installés`,
    dag: "Jour",
    van: (n) => ` sur ${n}`,
    allesDroog: "Tout est sec",
    droogt: (naam) => `${naam} sèche`,
    afgevoerd: " l d'eau évacués",
    stempel: "Sec",
    stempelDag: (naam, dag) => `${naam} · jour ${dag}`,
  },
  en: {
    stappen: ["Property", "Floors", "Build stage", "Material", "Drying plan"],
    dakKort: { zadeldak: "Pitched", plat: "Flat", lessenaar: "Mono-pitch" },
    // Zacht afbreekstreepje (­), net als in het Frans: smalle tegels op een gsm.
    toestelKort: { small: "Small dehumi­difier", medium: "Medium dehumi­difier", axiaal: "Fan", kachel: "Heater" },
    kop: {
      stap1: "Step 1 · Property",
      welkeWoning: "Which property are you drying?",
      stap2: "Step 2 · Floors",
      lagenKamers: (lagen, kamers) => `${lagen}, ${kamers} rooms`,
      stap3: "Step 3 · Build stage",
      hoeVer: "How far along is the site?",
      stap4: "Step 4 · Material",
      nogNat: (wat) => `${wat}: still wet`,
      watNat: "What is wet?",
      planKlaar: "Drying plan · done",
      plan: (modus, verdieping) => `Drying plan · ${modus === "plaatsen" ? "setting up" : "drying"} · ${verdieping}`,
      maatwerk: "Bespoke",
      droogKlaar: "Dry and ready for finishing",
      geplaatst: "The units are being set up",
      aanHetWerk: (n) => `${n} units at work`,
    },
    volgende: "Next →",
    toonPlan: "Drying plan →",
    kiesDikte: "Choose a thickness, or say you don't know yet.",
    pasKamersAan: "First set the number of rooms.",
    kiesWarm: "Choose whether there is heating.",
    kiesStroom: "Choose how power is arranged.",
    dikteUitleg: (titel) => `More about ${titel.toLowerCase()}`,
    warmUitleg: [
      "With the heating on, the air already takes up moisture and dehumidifiers and fans are enough. Count on a room of at least 15 °C.",
      "Below 15 °C air barely absorbs moisture, so drying all but stops. That is why we add heaters — they are part of your package.",
    ],
    minstensEen: "Choose at least one layer that is wet.",
    nietsNat: "Nothing wet? Then there is nothing to dry.",
    totaal: "Total, all inclusive",
    voorHuur: (w) => `for ${w} ${w === 1 ? "week" : "weeks"} of hire`,
    service: {
      name: "Drying simulator",
      description:
        "See in five steps which construction dehumidifiers your home needs, where they will stand and what the package costs.",
      serviceType: "Construction drying",
    },
    kruimelHome: "Home",
    kruimel: "Drying simulator",
    serviceWs: {
      name: "Water damage drying simulator",
      description: "Show where it is wet and ask for help: we plan the dehumidifiers for your water damage.",
      serviceType: "Water damage drying",
    },
    kruimelWs: "Water damage simulator",
    h1Ws: "Water damage drying simulator: show where it is wet",
    naarWaterschade: "Water damage in a lived-in home? Go to the water damage simulator →",
    h1: "Drying simulator: see which construction dehumidifiers your home needs",
    vragen: "Questions",
    stapVan: (nr, totaal, naam) => `Step ${nr} of ${totaal}: ${naam}`,
    vraagVan: (nr, totaal) => `Question ${nr} of ${totaal}`,
    droogplan: "Drying plan",
    s1Kop: "What type of property do you have?",
    pcKop: "Get your drying plan in 1 minute",
    pcSub: "Drying time, equipment and price: all in one.",
    pcVinkjes: [
      "Energy-saving eco dehumidifiers",
      "Transparent price, all-inclusive",
      "Your drying time straight away",
      "100% no obligation",
    ],
    pcPlaatsLabel: "Postcode or town of the site",
    pcContactLabel: "Email or phone number",
    pcContactPh: "Your email or phone number",
    contactOngeldig: "Enter a valid email address or phone number, e.g. 0470 18 52 96.",
    contactLeeg: "Enter your email address or phone number to start.",
    maakKeuze: "Make a choice first.",
    vulDitIn: "Please fill in",
    mailBestaatNiet: "No email can arrive at this address. Please check it.",
    mailNep: "Enter your real email address and we'll send you your drying plan.",
    mailBedoelt: "Did you mean",
    mailControleren: "Checking…",
    pcVulIn: "Where is your site?",
    pcVoorbeeld: "Town or postcode, e.g. Boom or 2850",
    toegangKop: "How do we reach the upper floors?",
    toegang: {
      trap: ["Stairs", "on site"],
      lift: ["Lift", "available for the equipment"],
      ladder: ["Ladder", "on site"],
      geen: ["Nothing in place", "we bring a ladder"],
    },
    toegangIncl: "included",
    toegangEenmalig: (b) => `+ ${b} one-off`,
    pcStap: "Postcode",
    pcWerfSub: "Last question: that way delivery and collection are included in your price straight away.",
    pcTerug: "Back",
    pcGeenVerplichting: "No obligation to buy",
    pcBewaren: "We keep your email or phone number to send you your drying plan and follow up.",
    pcPrivacyLink: "Privacy policy",
    pcGoogleAantal: (n) => `${n} Google reviews`,
    pcGoogleLabel: (score, n) => `Vernast is rated ${score} out of 5 from ${n} Google reviews (opens Google Maps in a new tab)`,
    pcVoet: ["Delivery & collection included", "Fixed price", "Drying guarantee"],
    pcKnop: "Start my drying plan",
    pcH1: "Your drying plan in one minute",
    pcH1Sub: "A few questions about your home and you know which units you need, how many days it takes and what it costs. One fixed price, delivery and collection included.",
    pcCijfers: [["2,500+", "Buildings dried"], ["100%", "Drying guarantee"], ["24 hours", "Until delivery"]],
    pcGratis: "Delivery and collection are included in your price.",
    pcOpMaat: "For this postcode we draw up a tailored price.",
    s1Sub: "That tells us how the rooms are laid out and where the units will go.",
    typeWoning: "Type of property",
    s2Kop: "How much floor area?",
    s2RuimtesKop: "How many rooms per floor?",
    s2DakKop: "What roof does your home have?",
    nogOpp: "First set your floor area",
    nogLagen: "Then choose the number of floors",
    nogKamers: "Finally, enter the number of rooms",
    keuzeKop: "What needs drying?",
    keuzeSub: "That way we send you the right way straight away.",
    keuzeTag: "Delivery within 24 hours",
    keuze: {
      werf: { label: "A building site", sub: "New build or renovation: screed, plaster or masonry" },
      water: { label: "Water damage", sub: "Leak, flooding or firefighting water" },
    },
    wsStage: { eyebrow: "Water damage", keuzeEyebrow: "Drying simulator", leeg: "Where is it wet?", nat: (waar) => `Wet: ${waar}`, plek: { kelder: "basement", gelijkvloers: "ground floor", verdieping: "upper floor", zolder: "attic" } },
    funnel: {
      beloftes: ["Delivery within 24 h", "Free advice", "No spam"],
    },
    s2DakSub: "Pick the roof that looks most like yours.",
    droogsimulator: "Drying simulator",
    stapTeller: ["Step", "of"],
    dakHint: { zadeldak: "Sloped, with a ridge", plat: "Flat, with a parapet", lessenaar: "Sloped to one side" },
    zelfInvullen: "Enter it yourself",
    meerRuimtes: "More rooms? Choose a larger floor area.",
    openZolder: "Open space",
    kamers: (n) => `${n} rooms`,
    dak: "Roof",
    dakAppartement: " · always flat for an apartment",
    daktype: "Roof type",
    verdiepen: "How many floors does your home have?",
    gelijkvloers: "Ground floor",
    kamersPerVerdieping: "How many rooms?",
    tegelVerdiep: (n) => `${n} floor${n === 1 ? "" : "s"}`,
    inTotaal: (n) => `${n} ${n === 1 ? "room" : "rooms"} in total`,
    toonInTekening: (naam) => `Show ${naam.toLowerCase()} in the drawing`,
    minderKamers: (naam) => `One room fewer: ${naam.toLowerCase()}`,
    meerKamers: (naam) => `One more room: ${naam.toLowerCase()}`,
    vloeroppervlakte: "Floor area",
    maatwerkKlein: "bespoke",
    geschat: (m2) => `estimated ± ${m2} m²`,
    meerDan: (m2) => `more than ${m2} m²`,
    tot: (m2) => `up to ${m2} m²`,
    oppPerLaag: (m2) => `± ${m2} m² per floor`,
    s3Kop: "What needs drying?",
    drogen: { chape: ["Screed", "floor"], pleister: ["Plaster", "walls"], beide: ["Both", "floor and walls"] },
    kiesFase: "Choose your stage",
    verwarming: "Is there heating?",
    warmKop: "Is there heating in your home?",
    stroomKop: "What power supply is available?",
    stroom: {
      stopcontact: ["Wall socket", "ordinary 230 V"],
      werfkast: ["Site box", "temporary connection"],
      verdeelkast: ["Distribution box", "the mushroom"],
      geen: ["No power", "nothing on site yet"],
    },
    stroomWaarschuwing: "Without power the units cannot run. We will look at the options with you.",
    warmJa: ["Yes, the heating works", "Dehumidifiers and fans do the rest"],
    warmNee: ["No, not yet", "We bring heaters, included in your package"],
    v3: {
      afwKop: "Which floor finish will you install?",
      afwSub: "This determines how dry your screed needs to be.",
      afwerking: {
        ceramic_tiles: "Ceramic tiles",
        parquet: "Parquet",
        laminate: "Laminate",
        pvc_vinyl: "PVC / vinyl",
        resin_floor: "Poured floor (epoxy or PU)",
        other_unknown: "Other / not known yet",
      },
      warmKop: "What heating does your home have?",
      warmSub: "So we know whether extra heating is needed for your drying package.",
      verwarming: {
        radiators: ["Radiators (central heating)", "Central heating with radiators"],
        underfloor: ["Underfloor heating", "Heating in the floor"],
        electric: ["Electric heating", "Electric heaters or electric radiators"],
        none: ["No heating", "No heating is available"],
      },
      kiesAfw: "Choose the floor finish, or 'Other / not known yet'.",
      kiesWarm: "Choose which heating there is.",
      controleKop: "Provisional plan: technical check first",
      controleReden: {
        afwerking_onbekend: "The floor finish isn't known yet. A technician sets the drying goal before we confirm a package.",
        elektrische_last_onbekend: "Your electric heating uses the same power supply as the dehumidifiers. A technician checks that the connection can handle it.",
      },
      controleKnop: "Request a technical check →",
      stapAfw: "Floor finish",
      stapWarm: "Heating",
      stapStroom: "Power",
      bouwKop: "Existing home, renovation or new build?",
      bouwSub: "That tells us how much building moisture is in the home.",
      bouw: {
        bestaand: ["Existing home", "Finished and lived in, no works under way"],
        renovatie: ["Renovation", "New screed or new plaster in a home that already stands"],
        nieuwbouw: ["New build", "Shell: the whole home still has to dry"],
      },
      stapBouw: "Existing or new",
    },
    ja: "Yes",
    nee: "No",
    kachelsErbij: ["Heaters", " added to your package."],
    hoeSnel: ["How fast", " does it need to be dry"],
    hoeSnelVol: "How fast does it need to be dry?",
    plusDroger: "+1 dehumidifier",
    weken: (n) => `${n} weeks`,
    planKop: "Your drying plan",
    planDroogIn: "Dry in",
    planLevering: "Delivery & collection",
    planInbegrepen: "Included",
    planKnop: "View your package",
    planKnopSub: "There you will find the price, the rental period and the delivery date.",
    planDagen: "days until dry",
    planTotaal: "Total",
    planOpenen: "Calculating your package…",
    s4Kop: "How thick is the wet layer?",
    diktesKop: "Select the material thickness",
    perLaag: "Choose the thickness of each layer.",
    eenLaag: "Choose the thickness.",
    weetNiet: " Not sure? Then we calculate with the usual thickness.",
    droogIn: "Dry in",
    weekOfWeken: (n) => `± ${n} ${meervoud(n, "week", "weeks")}`,
    toestellen: (n) => `${n} units`,
    ontvochtiging: "Dehumidification",
    lucht: "Air",
    m3u: "m³/h",
    l24u: "l/24h",
    letOp: "Please note",
    maatwerkKop: "Large project? Then we tailor the drying plan.",
    geenPakketKop: "We have no standard package for this combination.",
    maatwerkTekst: (m2) =>
      `Above ${m2} m² we put the drying plan together personally, with a site visit if needed. We will be in touch within one working day.`,
    geenPakketTekst: "Request your booking or call us: we'll put the package together for you.",
    maatwerkKnop: "Request your bespoke quote →",
    naarBoeking: "Request your booking →",
    bel: (nr) => `Call ${nr}`,
    terug: "Back",
    terugKnop: "← Back",
    boek: "Book this package →",
    opnieuwBeginnen: "Start again",
    opnieuw: "Start again",
    tekening: "Drawing of your home",
    lagen: (n) => `${n} ${n === 1 ? "storey" : "storeys"}`,
    opnieuwAfspelen: "Replay",
    toonPlattegrond: "Show the drying plan per floor",
    toonStraat: "Show the house in the street",
    verdieping: "Floor",
    toestelTel: (n) => `${n} ${n === 1 ? "unit" : "units"}`,
    legende: "Key",
    droger: "Dehumidifier",
    ventilator: "Fan",
    kachel: "Heater",
    vocht: "Moisture",
    uwPakket: "Your package",
    alleenGelijkvloers: "Ground floor only",
    gelijkvloersMet: (uitleg) => `Ground floor ${uitleg}`,
    plusVerdiep: (n) => `+ ${n} ${n === 1 ? "floor" : "floors"}`,
    plusZolder: "+ attic",
    laag: {
      pd: {
        titel: "Plasterwork",
        wat: "The smooth layer of plaster on your walls and ceilings. Freshly applied, it is full of water.",
        onderschrift: "Plaster on the wall, still damp",
        tip: "Measuring yourself? Look in a flush-mounted box or next to a door frame.",
        gangbaar: "An interior wall usually gets 1 to 2 cm of plaster.",
      },
      cd: {
        titel: "Screed",
        wat: "The sand and cement floor screed under your tiles or parquet.",
        onderschrift: "Sand-cement on the insulation",
        tip: "Measuring yourself? Look at the threshold, or ask your screed layer.",
        gangbaar: "A screed is usually 6 cm thick, sometimes 5 or 7.",
      },
    },
    geen: "None",
    droogKlein: "dry",
    nietNat: "not wet",
    meest: "most common",
    weetNietKlein: "don't know",
    weetNietLang: "I don't know yet",
    dikkerKnop: "8 cm+",
    dikkerSub: "tailored",
    droog: "Dry",
    nietNatBadge: "Not wet",
    dikteSleep: "Thickness in cm · drag or choose",
    laagDroog: (titel) => `${titel}: dry`,
    telNiet: "This layer does not count towards your drying plan.",
    dikte: (titel) => `${titel} thickness`,
    dikteCm: (titel) => `${titel} thickness in cm`,
    geenPleister: "No wet plasterwork: nothing to dry.",
    geenChape: "No wet screed: nothing to dry.",
    zonderDroger: (w) => `± ${w} ${w === 1 ? "week" : "weeks"} drying without a dehumidifier`,
    gerekendMet: (cm) => ` · calculated with ${cm} cm`,
    doorsnede: "Cross-section of wall and floor",
    detailA: "Detail A · cross-section",
    cmPleister: (v) => `${v} cm plaster`,
    cmChape: (v) => `${v} cm screed`,
    vanGeplaatst: (n) => ` of ${n} set up`,
    dag: "Day",
    van: (n) => ` of ${n}`,
    allesDroog: "All dry",
    droogt: (naam) => `${naam} drying`,
    afgevoerd: " l of water removed",
    stempel: "Dry",
    stempelDag: (naam, dag) => `${naam} · day ${dag}`,
  },
};
