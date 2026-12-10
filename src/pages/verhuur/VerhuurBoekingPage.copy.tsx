/**
 * Teksten van de boekingswizard (`VerhuurBoekingPage`), per taal.
 *
 * De Nederlandse teksten zijn letterlijk die van vóór de vertaling. Bedragen
 * komen als opgemaakte tekst binnen (`eur(…)` in de pagina): de copy rekent
 * niets uit, ze zet alleen woorden rond wat de pagina al berekende.
 */
import type { ReactNode } from "react";
import type { Copy } from "@/i18n/useTaal";
import { vertaalPortaal } from "@/data/verhuur.fr";
import type { Taal } from "@/i18n/taal";

export interface BoekingTeksten {
  verder: string;
  beschikbaarheidLaden: string;
  geannuleerd: string;
  nietTeruggevonden: string;
  statusNietOpgehaald: string;
  nietGestart: string;
  geenVerbinding: string;
  teVeel: string;
  /* Stap 1 */
  dekkingKop: string;
  dekkingSub: string;
  inbegrepen: string;
  eenmalig: string;
  inPakketprijs: string;
  gekozen: string;
  selecteer: string;
  terugNaarPakket: string;
  /* Stap 2 */
  extrasKop: string;
  extrasSub: ReactNode;
  vochtmetingKop: string;
  vochtmetingSub: string;
  inbegrepenTag: string;
  toegevoegd: string;
  toevoegen: string;
  monitoringKop: string;
  binnenkort: string;
  monitoringSub: string;
  fotoVergroten: string;
  mistPlaats: string;
  fotoSluiten: string;
  pompKop: string;
  pompSub: ReactNode;
  pompNaam: string;
  pompAantal: (pompen: number, bouwdrogers: number) => ReactNode;
  pompUit: (bouwdrogers: number) => ReactNode;
  pompToegevoegd: (pompen: number) => string;
  perPompDag: string;
  pompInfoKnop: string;
  pompInfoTitel: string;
  pompInfo: ReactNode;
  pompFotoAlt: string;
  pompMeerLink: string;
  /** Aria-label van het i'tje naast een optie. */
  infoKnop: (optie: string) => string;
  /** Uitleg in de popup achter het i'tje, per optie. */
  optieInfo: Record<"vochtmeting" | "rapport" | "stroom" | "monitoring" | "verdieping", { titel: string; alt: string; tekst: ReactNode }>;
  verdiepingKop: string;
  verdiepingSub: (ladderFee: string, voorzienFee: string) => ReactNode;
  verdiepingenKop: string;
  verdiepingenSub: string;
  verdiepingMinder: string;
  verdiepingMeer: string;
  hoeBoven: string;
  verdiepingenUitSimulator: (n: number) => string;
  toegangKeuzes: Record<"trap" | "lift" | "ladder" | "geen", { label: string; sub: string; alt: string }>;
  /** Uitleg achter het i'tje bij de betalende toegangskeuzes. */
  toegangInfo: Record<"ladder" | "geen", { titel: string; tekst: (fee: string) => ReactNode }>;
  viaTrap: string;
  viaLadder: string;
  ladderEenmalig: (ladderFee: string) => string;
  terug: string;
  verderDatum: string;
  /* Stap 3 */
  leverdatumKop: string;
  leverdatumSub: string;
  leverdatum: string;
  tijdslotLevering: string;
  tijdslotLaatOptie: (slot: string) => string;
  tijdslotLaatNoot: string;
  huurperiodeVast: string;
  huurperiodeDagen: (dagen: number) => string;
  huurperiodeInbegrepen: string;
  huurperiodeWaarde: (dagen: number) => string;
  datumVol: (datum: string, binnenHorizon: boolean, horizon: number) => ReactNode;
  datumVerschoven: (van: string, naar: string) => ReactNode;
  planning: (p: { start: string; slot: string; dagen: number; einde: string; droogtijd: number }) => ReactNode;
  teKort: string;
  ophaaldatum: string;
  zelfdeSlot: string;
  ophaalNa: (dagen: number) => string;
  tijdslotOphaling: string;
  verderGegevens: string;
  /** De stappenrij bovenaan (05-12-2026). Volgorde: zie `Deel` in de pagina. */
  stappen: { datum: string; dekking: string; extras: string; toegang: string; gegevens: string; betalen: string; betaling: string };
  verderNaarGegevens: string;
  verderNaarExtras: string;
  verderNaarBetaling: string;
  boekenBetalen: (bedrag: string) => string;
  bijnaKlaar: string;
  kiesBetaalwijze: string;
  bespaarPct: (bedrag: string) => string;
  allesGeregeld: string;
  betalenBijInstallatie: string;
  reserveerVandaag: (bedrag: string) => ReactNode;
  vandaagBetalen: string;
  bijInstallatieRest: string;
  besteloverzicht: string;
  totaleBestelling: string;
  vandaagTeBetalen: string;
  akkoordVoor: string;
  akkoordLink: string;
  akkoordNa: string;
  veiligBetalen: string;
  stappenLabel: string;
  gegevensOnvolledig: string;
  /** Onder het formulier: we bewaren e-mail en telefoon ook zonder bestelling (10-12-2026). */
  gegevensBewaren: string;
  stapVan: (n: number, totaal: number) => string;
  vorige: string;
  /* Stap 4 */
  gegevensKop: string;
  gegevensSub: string;
  particulier: string;
  professioneel: string;
  naam: string;
  naamPlaceholder: string;
  telefoon: string;
  email: string;
  emailPlaceholder: string;
  bedrijfsnaam: string;
  bedrijfPlaceholder: string;
  btwNummer: string;
  adresWerf: string;
  /** Voor een professional: de werf heet vaak een project. */
  adresWerfPro: string;
  adresPlaceholder: string;
  huisnummer: string;
  postcode: string;
  postcodePlaceholder: string;
  gemeente: string;
  gemeentePlaceholder: string;
  /** Onder het telefoonveld zodra wat er staat geen bestaand nummer kan zijn. */
  telOngeldig: string;
  mailBestaatNiet: string;
  mailNep: string;
  mailBedoelt: string;
  betalenKop: string;
  korting: string;
  volledigOnline: string;
  volledigOnlineUitleg: string;
  uBespaart: (bedrag: string) => string;
  voorschotKop: (bedrag: string) => string;
  voorschotUitleg: (bedrag: string) => string;
  factuurNaBetaling: string;
  akkoord: string;
  voorbereiden: string;
  naarBetaling: (bedrag: string) => string;
  /* Stap 5 */
  betaalKop: string;
  betaalSub: (bedrag: string) => ReactNode;
  vastgelegd: (datum: string, slot: string) => ReactNode;
  terugGegevens: string;
  /* Controle en bevestiging */
  geduldKop: string;
  geduldSub: string;
  /** Bancontact op een computer: het betaalpaneel met de QR. */
  bcKop: string;
  bcTeBetalen: string;
  bcStappen: [string, string, string];
  bcGeldigTot: (uur: string) => string;
  bcVerlopen: string;
  bcWacht: string;
  toonDetails: string;
  verbergDetails: string;
  /** Computer checkout (08-12-2026): the KBC QR above the Stripe form. */
  qrKop: string;
  qrOf: string;
  /** One sentence next to the QR, instead of three numbered steps. */
  qrUitleg: string;
  /** Title of the payment step: the amount itself. */
  betaalTitel: (bedrag: string) => string;
  /** Under "Vandaag te betalen" when only the deposit is paid now. */
  restBijLevering: (bedrag: string) => ReactNode;
  qrVerlopen: string;
  qrBetaald: string;
  bcTest: string;
  bcQrAlt: string;
  bcKaartKop: string;
  bcKaartSub: string;
  bcKaartKnop: string;
  bcKaartBezig: string;
  bcKaartAlBetaald: string;
  bcKaartNogBezig: string;
  /** Betalen via overschrijving (vanuit het Bancontact-paneel). */
  ovKnop: string;
  ovSub: string;
  ovTeSnel: string;
  /** Pc: online (Stripe) of overschrijving. Gsm: alleen Bancontact, zonder keuze. */
  mKop: string;
  mOnline: string;
  mOnlineSub: string;
  mOverschrijving: string;
  mOverschrijvingSub: string;
  mOverschrijvingNoot: string;
  /** Variant A (08-12-2026): label, voetregels en wat de klant bij overschrijving krijgt. */
  mSnelst: string;
  mOnlineNoot: string;
  mOverschrijvingNee: string;
  mOvRekening: string;
  mOvMededeling: string;
  mOvQr: string;
  knopBancontact: string;
  knopOverschrijven: string;
  ovBezig: string;
  ovKop: string;
  ovLead: (bedrag: string, uiterlijk: string) => string;
  ovBedrag: string;
  ovRekening: string;
  ovMededeling: string;
  ovMededelingNoot: string;
  ovKopieer: string;
  ovGekopieerd: string;
  ovMail: string;
  ovReferentie: string;
  ovTest: string;
  ovMislukt: string;
  ovOntvangen: string;
  ovSchrijf: (bedrag: string) => string;
  ovVast: string;
  ovBegunstigde: string;
  ovUiterlijk: string;
  ovScan: string;
  ovScanSub: string;
  vastKop: string;
  vastSub: (voorschot: string) => string;
  referentie: string;
  levering: string;
  huurperiode: string;
  tem: string;
  dagen: string;
  betaald: string;
  nogTeBetalen: string;
  naarHome: string;
  offerteVraag: string;
  offerteVersturen: string;
  offerteVerstuurd: string;
  /* Samenvatting */
  uwDroogpakket: string;
  uwPakket: string;
  pakketRegel: (toestellen: number, weken: number) => string;
  leveringRegel: string;
  plaatsingRegel: string;
  transportRegel: (band: string) => string;
  opMaat: string;
  huurprijsExcl: string;
  kortingOnline: string;
  btw: string;
  totaalIncl: string;
  noot: string;
}

const nl: BoekingTeksten = {
  verder: "Verder",
  beschikbaarheidLaden: "Beschikbaarheid nakijken…",
  geannuleerd: "De betaling is geannuleerd. Uw keuzes staan nog klaar.",
  nietTeruggevonden:
    "We konden deze betaling niet terugvinden bij Stripe. Uw keuzes staan nog klaar, probeer gerust opnieuw af te rekenen, of bel ons op 03 689 90 65.",
  statusNietOpgehaald: "De betaalstatus kon niet opgehaald worden. Probeer opnieuw.",
  nietGestart: "De betaling kon niet gestart worden.",
  geenVerbinding: "Geen verbinding met de betaalserver. Probeer het opnieuw.",
  teVeel: "Te veel aanvragen. Probeer het over een minuut opnieuw.",

  dekkingKop: "Kies uw dekking",
  dekkingSub:
    "Werfmateriaal loopt risico op schade, diefstal of vertraging. Kies hoeveel u zelf wilt dragen, net zoals bij een huurwagen.",
  inbegrepen: "Inbegrepen",
  eenmalig: "eenmalig, voor de volledige huur",
  inPakketprijs: "zit in uw pakketprijs",
  gekozen: "Gekozen",
  selecteer: "Selecteer",
  terugNaarPakket: "Terug",

  extrasKop: "Standaard inbegrepen & extra zekerheid",
  extrasSub: (
    <>
      De professionele vochtmeting vóór de start én bij oplevering zit <b>standaard</b> bij elke huur,
      zo weet u zeker dat alles droog is. Heeft u daar een officieel document van nodig, dan stellen wij
      dat op.
    </>
  ),
  vochtmetingKop: "Vochtmeting voor & na",
  vochtmetingSub:
    "Meting van muren, chape en luchtvochtigheid bij levering en bij oplevering, bij elk pakket.",
  inbegrepenTag: "✓ Inbegrepen",
  toegevoegd: "Toegevoegd",
  toevoegen: "Toevoegen",
  monitoringKop: "Digitale monitoring",
  binnenkort: "Binnenkort",
  monitoringSub:
    "Al onze toestellen krijgen digitale opvolging: u volgt de luchtvochtigheid en droogvoortgang binnenkort live online op, zonder meerkost, automatisch op elk toestel.",
  fotoVergroten: "Foto van uw pakket vergroten",
  mistPlaats: "Vul eerst in waar we leveren: typ uw gemeente of postcode en kies ze in de lijst.",
  fotoSluiten: "Sluiten",
  pompKop: "Automatische waterafvoer",
  /*
    Kort en positief (05-12-2026): drie zinnen uitleg las niemand, en "nooit
    zelf water legen" deed de klant net schrikken van wat hem zonder pomp
    te wachten stond. Zeg wat de pomp doet, niet wat er misloopt zonder.
  */
  pompSub: (
    <>
      Het water loopt vanzelf weg, uw bouwdrogers drogen <b>non-stop</b> door.
    </>
  ),
  pompNaam: "Automatische waterafvoer",
  /*
    Herschreven 07-12-2026: de pomp staat nu als gewone extra in de lijst.
    Naam = wat het oplevert; uitleg = hoe, in één zin, positief.
  */
  pompAantal: (pompen, bouwdrogers) => (
    <>
      Condenspomp op{" "}
      <b>{pompen === bouwdrogers ? (bouwdrogers === 1 ? "uw bouwdroger" : `alle ${bouwdrogers} bouwdrogers`) : `${pompen} van de ${bouwdrogers} bouwdrogers`}</b>
      : het water loopt vanzelf weg, dag en nacht.
    </>
  ),
  pompUit: (bouwdrogers) => (
    <>
      Een condenspomp op {bouwdrogers === 1 ? "uw bouwdroger" : `elk van uw ${bouwdrogers} bouwdrogers`} voert het water
      continu af. Geen opvangbak legen: uw toestellen drogen <b>dag en nacht</b> door.
    </>
  ),
  pompToegevoegd: (pompen) => `✓ ${pompen}× toegevoegd`,
  perPompDag: "per toestel per dag",
  pompInfoKnop: "Meer uitleg over de condenspomp",
  pompInfoTitel: "Zo werkt de condenspomp",
  pompInfo: (
    <>
      <p>
        Een bouwdroger vangt het water uit de lucht op in zijn reservoir. Is dat vol, dan schakelt
        hij zichzelf uit en staat hij stil tot iemand het leegmaakt, <b>gemiddeld twee keer per
        dag</b>. Een weekend zonder legen is een weekend droogtijd kwijt.
      </p>
      <p>
        De condenspomp hangt aan de bouwdroger en pompt het water via een slang naar een afvoer,
        gootsteen of putje, ook als die hoger ligt. Het is zuiver condenswater en mag gewoon in de
        afvoer. Onze technieker legt de slang bij de plaatsing.
      </p>
    </>
  ),
  pompFotoAlt: "Condenspomp op een bouwdroger, met de afvoerslang naar een putje",
  pompMeerLink: "Alles over de condenspomp",
  infoKnop: (optie) => `Meer uitleg over ${optie}`,
  optieInfo: {
    vochtmeting: {
      titel: "Wat meten we, en waarom?",
      alt: "Vochtmeter van Vernast tegen een gepleisterde muur, met een meetwaarde op het scherm",
      tekst: (
        <>
          <p>
            Bij de levering meet onze technieker het vocht in de muren, de chape en de lucht. Zo weten
            we hoe nat de werf is en stellen we de toestellen juist in.
          </p>
          <p>
            Bij de ophaling meten we opnieuw. Zo ziet u zwart op wit dat alles droog is, vóór u
            tegels legt, parket plaatst of schildert. Dit zit <b>altijd inbegrepen</b>, u hoeft niets
            toe te voegen.
          </p>
        </>
      ),
    },
    rapport: {
      titel: "Wanneer heeft u een officieel vochtrapport nodig?",
      alt: "Voorbeeld van een vochtrapport op een tablet, met meetpunten en het verloop van het vochtgehalte",
      tekst: (
        <>
          <p>
            De metingen bij levering en ophaling doen we altijd. Met het rapport krijgt u ze ook op
            papier: alle meetwaarden, de data en onze handtekening.
          </p>
          <p>
            Handig voor uw <b>verzekeraar</b> na waterschade, voor een <b>huisbaas</b> of voor het
            bouwdossier, of als uw vloerder of tegelzetter een bewijs vraagt dat de chape droog is.
          </p>
        </>
      ),
    },
    stroom: {
      titel: "Wat is een werfstroomkast?",
      alt: "Zwarte werfstroomkast op een stalen onderstel, met blauwe stopcontacten en rode hoofdschakelaar",
      tekst: (
        <>
          <p>
            Een werfstroomkast, ook paddestoel genoemd, is een verdeelkast met stopcontacten en eigen
            zekeringen. U heeft er één nodig als er op de werf <b>nog geen elektriciteitskast</b> is,
            of als de bestaande kast niet genoeg groepen heeft voor alle toestellen.
          </p>
          <p>
            Bouwdrogers draaien dag en nacht. Op één gewoon stopcontact springt de zekering, en dan
            staat alles stil. Wij sluiten de kast aan bij de plaatsing.
          </p>
        </>
      ),
    },
    monitoring: {
      titel: "Wat is digitale monitoring?",
      alt: "Smartphone in een hand met luchtvochtigheid, temperatuur en droogverloop",
      tekst: (
        <>
          <p>
            Een sensor op de toestellen meet continu de luchtvochtigheid en de temperatuur. U volgt de
            droging dan zelf online op, van thuis of vanop kantoor, zonder naar de werf te rijden.
          </p>
          <p>
            Loopt er iets mis, staat een toestel stil of daalt het vocht niet, dan zien wij dat ook
            en komen we kijken. Dit komt er <b>binnenkort</b>, zonder meerkost.
          </p>
        </>
      ),
    },
    verdieping: {
      titel: "Hoe leveren we op een verdieping?",
      alt: "Betonnen trap op een werf naar de bovenverdieping",
      tekst: <p>Het aantal verdiepingen nemen we over uit uw simulator. Geef hier aan of er een trap, lift of ladder beschikbaar is. Is er niets voorzien? Kies dan die optie, zodat Vernast de toegang kan voorzien.</p>,
    },
  },
  verdiepingKop: "Hoe bereiken we de verdiepingen?",
  verdiepingSub: (ladderFee, voorzienFee) => (
    <>
      Via de trap of lift is <b>inbegrepen</b>. Via een aanwezige ladder betaalt u eenmalig {ladderFee} voor het dragen. Is er niets voorzien? Dan brengen wij een ladder mee en dragen we de toestellen naar boven voor eenmalig {voorzienFee}.
    </>
  ),
  verdiepingenKop: "Aantal verdiepingen",
  verdiepingenSub:
    "Gelijkvloers = 0. Wij dragen en plaatsen alle toestellen op de juiste verdieping.",
  verdiepingMinder: "Eén verdieping minder",
  verdiepingMeer: "Eén verdieping meer",
  hoeBoven: "Hoe bereiken we de verdiepingen?",
  verdiepingenUitSimulator: (n) => n === 0 ? "Gelijkvloers · overgenomen uit de simulator" : `Gelijkvloers + ${n} ${n === 1 ? "verdieping" : "verdiepingen"} · overgenomen uit de simulator`,
  toegangKeuzes: {
    trap: { label: "Trap", sub: "Trap aanwezig op de werf", alt: "Betonnen trap op een werf" },
    lift: { label: "Lift", sub: "Lift beschikbaar voor de toestellen", alt: "Open lift in een gebouw in afwerking" },
    ladder: { label: "Ladder", sub: "Ladder aanwezig op de werf", alt: "Aluminium ladder naar de bovenverdieping" },
    geen: { label: "Niets voorzien", sub: "Wij brengen een ladder mee en dragen de toestellen", alt: "Technieker brengt een ladder mee naar de werf" },
  },
  toegangInfo: {
    ladder: {
      titel: "Levering via een ladder",
      tekst: (fee) => (
        <>
          <p>Is er op de werf nog geen trap, maar staat er wel een stevige ladder? Dan dragen onze techniekers de toestellen via die ladder naar boven, en bij de ophaling weer naar beneden.</p>
          <p>Dat is zwaarder en duurt langer dan via een trap of lift. Daarom rekenen we eenmalig <b>{fee}</b>, voor levering en ophaling samen.</p>
          <p>Zorg dat de ladder vast staat en tot op de verdieping reikt. Is dat niet zo, kies dan <b>Niets voorzien</b>.</p>
        </>
      ),
    },
    geen: {
      titel: "Niets voorzien? Wij regelen het",
      tekst: (fee) => (
        <>
          <p>Geen trap, geen lift en geen ladder op de werf? Geen probleem: wij brengen zelf een ladder mee en dragen de toestellen naar de juiste verdieping.</p>
          <p>Daarvoor rekenen we eenmalig <b>{fee}</b>, voor levering en ophaling samen. U hoeft niets te voorzien.</p>
        </>
      ),
    },
  },
  viaTrap: "Via de trap",
  viaLadder: "Via een ladder",
  ladderEenmalig: (ladderFee) => `+ ${ladderFee} eenmalig`,
  terug: "Terug",
  verderDatum: "Verder naar datum",
  leverdatumKop: "Kies uw leverdatum",
  leverdatumSub:
    "Kies een dag in onze agenda. Op basis van de droogtijd van dit pakket plannen wij de ophaling automatisch mee in, u hoeft daar niets voor te doen.",
  leverdatum: "Leverdatum",
  tijdslotLevering: "Tijdslot levering",
  tijdslotLaatOptie: (slot) => `${slot} · op aanvraag`,
  tijdslotLaatNoot: "Een avonduur plannen we per rit in; wij bevestigen het uur bij het telefoontje na uw order.",
  huurperiodeVast: "Huurperiode (vast per pakket)",
  huurperiodeDagen: (dagen) => `${dagen} dagen`,
  huurperiodeInbegrepen: "inbegrepen in de pakketprijs",
  huurperiodeWaarde: (dagen) => `${dagen} dagen, inbegrepen in de pakketprijs`,
  datumVol: (datum, binnenHorizon, horizon) => (
    <>
      Op <b>{datum}</b> staan onze toestellen voor dit pakket al ingepland
      {binnenHorizon ? `, en de komende ${horizon} dagen komt er niets vrij` : ""}
      . Kies een andere dag hierboven, of bel ons op 03 689 90 65, vaak kunnen we schuiven.
    </>
  ),
  datumVerschoven: (van, naar) => (
    <>
      Op <b>{van}</b> staan onze toestellen voor dit pakket al ingepland. Wij hebben uw leverdatum
      daarom verzet naar de eerstvolgende vrije dag: <b>{naar}</b>. Een andere dag kiezen kan gewoon
      hierboven.
    </>
  ),
  planning: ({ start, slot, dagen, einde }) => (
    <>
      Wij brengen alles mee, plaatsen het en stellen het af op <b>{start}</b> tussen <b>{slot}</b>,
      en halen het na <b>{dagen} dagen</b> weer op, op <b>{einde}</b>. Na uw order bellen wij u op
      om alles praktisch af te stemmen.
    </>
  ),
  teKort: "Korter dan de verwachte droogtijd, verlengen kan later met één klik.",
  ophaaldatum: "Ophaaldatum (automatisch)",
  zelfdeSlot: "zelfde tijdslot als de levering",
  ophaalNa: (dagen) => `${dagen} dagen na de levering, automatisch`,
  tijdslotOphaling: "Tijdslot ophaling",
  verderGegevens: "Verder naar gegevens",
  stappen: { datum: "Levering", dekking: "Dekking", extras: "Extra's", toegang: "Verdiepingen", gegevens: "Gegevens", betalen: "Betalen", betaling: "Betaling" },
  verderNaarGegevens: "Verder naar uw gegevens",
  verderNaarExtras: "Verder naar extra's",
  verderNaarBetaling: "Verder naar betaling",
  boekenBetalen: () => "Boeken",
  bijnaKlaar: "Bijna klaar!",
  kiesBetaalwijze: "Kies hoe u uw droogpakket wilt betalen.",
  bespaarPct: (b) => `Bespaar ${b}`,
  allesGeregeld: "Alles geregeld vóór de levering.",
  betalenBijInstallatie: "Betalen bij installatie",
  reserveerVandaag: (b) => <>Reserveer vandaag voor <b>{b}</b>.</>,
  vandaagBetalen: "Vandaag betalen",
  bijInstallatieRest: "Bij installatie",
  besteloverzicht: "Uw besteloverzicht",
  totaleBestelling: "Totale bestelling incl. btw",
  vandaagTeBetalen: "Vandaag te betalen",
  akkoordVoor: "Ik ga akkoord met de",
  akkoordLink: "algemene huurvoorwaarden",
  akkoordNa: " en Vernast mag mij over deze boeking contacteren.",
  veiligBetalen: "Veilig betalen via Stripe · Bancontact · Visa · Mastercard",
  stappenLabel: "Stappen van uw boeking",
  gegevensOnvolledig: "Vul uw naam, telefoon, e-mail en het volledige adres van de werf in.",
  gegevensBewaren: "We bewaren uw e-mailadres en telefoonnummer om u te kunnen helpen met uw boeking.",
  stapVan: (n, totaal) => `Stap ${n} van ${totaal}`,
  vorige: "Terug",

  gegevensKop: "Uw gegevens",
  gegevensSub: "Wij gebruiken dit om de levering te plannen en u de bevestiging te sturen.",
  particulier: "Particulier",
  professioneel: "Professioneel",
  naam: "Voornaam en naam",
  naamPlaceholder: "Jan Peeters",
  telefoon: "Telefoon",
  email: "E-mailadres",
  emailPlaceholder: "jan@voorbeeld.be",
  bedrijfsnaam: "Bedrijfsnaam",
  bedrijfPlaceholder: "Bouwbedrijf bv",
  btwNummer: "Btw-nummer",
  adresWerf: "Adres werf",
  adresWerfPro: "Werf- of projectadres",
  adresPlaceholder: "Straat en nummer",
  huisnummer: "Nr.",
  postcode: "Postcode",
  postcodePlaceholder: "2630",
  gemeente: "Gemeente",
  gemeentePlaceholder: "Gemeente",
  telOngeldig: "Dit nummer klopt niet. Bv. 0470 18 52 96 of +32 470 18 52 96.",
  mailBestaatNiet: "Op dit e-mailadres kan geen mail aankomen. Controleer het even.",
  mailNep: "Vul uw echte e-mailadres in: daar sturen we uw bevestiging en factuur naartoe.",
  mailBedoelt: "Bedoelt u",
  betalenKop: "Hoe wilt u betalen?",
  korting: "5% korting",
  volledigOnline: "Volledig online betalen",
  volledigOnlineUitleg:
    "Betaal nu met Bancontact, kaart, Apple Pay of iDEAL. U krijgt 5% korting op uw volledige pakket en uw factuur staat meteen in uw mailbox.",
  uBespaart: (bedrag) => `U bespaart ${bedrag}`,
  voorschotKop: (bedrag) => `${bedrag} nu, rest bij levering`,
  voorschotUitleg: (bedrag) =>
    `Bevestig uw boeking met ${bedrag}. Het saldo scant en betaalt u ter plaatse bij levering: Bancontact, kaart of Apple Pay.`,
  factuurNaBetaling: "Factuur na volledige betaling",
  akkoord:
    "Ik ga akkoord met de algemene voorwaarden en geef Vernast toestemming om mij over deze boeking te contacteren.",
  voorbereiden: "Betaling voorbereiden…",
  naarBetaling: (bedrag) => `Naar de betaling · ${bedrag}`,

  betaalKop: "Betaal uw boeking",
  betaalSub: (bedrag) => (
    <>
      U betaalt <b>{bedrag}</b> met Apple Pay, Bancontact, kaart, iDEAL of Klarna. De betaling loopt
      beveiligd via Stripe, wij zien uw kaartgegevens nooit.
    </>
  ),
  vastgelegd: (datum, slot) => (
    <>
      Uw levering op <b>{datum}</b> tussen <b>{slot}</b> wordt vastgelegd zodra de betaling bevestigd
      is.
    </>
  ),
  terugGegevens: "Terug",

  geduldKop: "Even geduld",
  geduldSub: "We bevestigen uw betaling. Sluit dit venster niet.",
  bcKop: "Betaal met Bancontact op uw gsm",
  bcTeBetalen: "Te betalen",
  bcStappen: [
    "Open de Bancontact-app of de app van uw bank op uw gsm.",
    "Scan de code hiernaast.",
    "Bevestig de betaling. Deze pagina gaat vanzelf verder.",
  ],
  bcGeldigTot: (uur) => `Toestellen gereserveerd tot ${uur}`,
  bcVerlopen: "De reservatie is verlopen. Ga terug en start de betaling opnieuw.",
  bcWacht: "Veilig betalen via uw bank",
  toonDetails: "Bekijk details",
  verbergDetails: "Verberg details",
  qrKop: "Scan met uw gsm",
  qrOf: "of betaal op deze computer",
  qrUitleg: "Open de Bancontact-app of de app van uw bank, scan de code en bevestig. Deze pagina gaat vanzelf verder.",
  betaalTitel: (bedrag) => `Betaal ${bedrag}`,
  restBijLevering: (bedrag) => <>Rest <b>{bedrag}</b> bij levering</>,
  qrVerlopen: "Deze code is verlopen. Betaal hieronder op deze computer.",
  qrBetaald: "Betaald via Bancontact. We bevestigen uw boeking.",
  bcTest: "Testomgeving: scan met de Bancontact-test-app, er wordt geen echt geld afgeschreven.",
  bcQrAlt: "Bancontact-betaalcode",
  bcKaartKop: "Liever op deze computer betalen?",
  bcKaartSub: "Met de kaart (Visa, Mastercard, Bancontact) of via overschrijving. Zelfde bedrag.",
  bcKaartKnop: "Betaal met kaart",
  bcKaartBezig: "Even wisselen…",
  bcKaartAlBetaald: "Uw betaling met Bancontact is al binnen. We bevestigen uw boeking.",
  bcKaartNogBezig: "Uw Bancontact-betaling is nog bezig. Rond ze af in de app, of probeer het zo meteen opnieuw.",
  ovKnop: "Betaal via overschrijving",
  ovSub: "Vanuit uw bank op de computer, zonder app of kaart.",
  ovTeSnel: "Voor een levering binnen 3 werkdagen is een overschrijving te traag.",
  mKop: "Hoe betaalt u?",
  mOnline: "Online betalen",
  mOnlineSub: "Met de Bancontact-app, uw bankkaart, Visa of Mastercard.",
  mOverschrijving: "Overschrijving",
  mOverschrijvingSub: "Vanuit uw eigen bank. U krijgt alles op het scherm en per mail.",
  mOverschrijvingNoot: "Bevestigd zodra uw betaling binnen is",
  mSnelst: "Snelst",
  mOnlineNoot: "Uw levering ligt meteen vast",
  mOverschrijvingNee: "Kan niet: uw levering is binnen 3 werkdagen",
  mOvRekening: "Rekeningnummer",
  mOvMededeling: "Mededeling",
  mOvQr: "QR-code",
  knopBancontact: "Betaal met Bancontact",
  knopOverschrijven: "Boeken, ik schrijf over",
  ovBezig: "Even geduld…",
  ovKop: "Uw boeking staat klaar",
  ovLead: (bedrag, uiterlijk) => `Schrijf ${bedrag} over vóór ${uiterlijk}. Zodra het geld binnen is, ligt uw levering vast en krijgt u een bevestiging.`,
  ovBedrag: "Bedrag",
  ovRekening: "Rekening",
  ovMededeling: "Gestructureerde mededeling",
  ovMededelingNoot: "Gebruik exact deze mededeling: zo koppelen we uw betaling automatisch aan uw boeking.",
  ovKopieer: "Kopieer",
  ovGekopieerd: "Gekopieerd",
  ovMail: "U krijgt deze gegevens ook per mail, met een knop om toch meteen online te betalen.",
  ovReferentie: "Uw referentie",
  ovTest: "Testomgeving: dit is een TEST-boeking, er wordt niets geleverd.",
  ovMislukt: "Uw boeking kon niet bewaard worden. Probeer het opnieuw of bel ons op 03 689 90 65.",
  ovOntvangen: "Boeking ontvangen",
  ovSchrijf: (b) => `Schrijf ${b} over`,
  ovVast: "Uw toestellen liggen vast. Zodra uw betaling binnen is, bevestigen we uw levering. U kreeg deze gegevens ook per mail.",
  ovBegunstigde: "Begunstigde",
  ovUiterlijk: "Betaal uiterlijk",
  ovScan: "Scan met uw bank-app",
  ovScanSub: "KBC, Belfius, ING, BNP Paribas Fortis, Argenta … vullen alles zelf in.",
  vastKop: "Uw boeking staat vast",
  vastSub: (voorschot) =>
    `Wij bevestigen uw levering telefonisch binnen één werkdag. Betaalde u volledig online, dan staat uw factuur meteen in uw mailbox, met 5% korting. Koos u voor ${voorschot} bevestiging, dan betaalt u het saldo bij levering.`,
  referentie: "Referentie",
  levering: "Levering",
  huurperiode: "Huurperiode",
  tem: "t.e.m.",
  dagen: "dagen",
  betaald: "Betaald",
  nogTeBetalen: "Nog te betalen bij levering",
  naarHome: "Naar de homepage",

  offerteVraag: "Vraag uw transportprijs aan",
  offerteVersturen: "Aanvraag versturen…",
  offerteVerstuurd: "Aanvraag verstuurd",

  uwDroogpakket: "Uw droogpakket",
  uwPakket: "Uw pakket",
  pakketRegel: (toestellen, weken) => `Pakket · ${toestellen} toestellen · ${weken} weken`,
  leveringRegel: "Levering, installatie & ophaling",
  plaatsingRegel: "Plaatsing & afstelling ter plaatse",
  transportRegel: (band) => `Transport ${band}`,
  opMaat: "Op maat",
  huurprijsExcl: "Huurprijs excl. btw",
  kortingOnline: "Korting online betalen",
  btw: "Btw 21%",
  totaalIncl: "Totaal incl. btw",
  noot: "5% korting bij online betalen · dagelijks opzegbaar",
};

const fr: BoekingTeksten = {
  verder: "Continuer",
  beschikbaarheidLaden: "Vérification des disponibilités…",
  geannuleerd: "Le paiement a été annulé. Vos choix sont toujours enregistrés.",
  nietTeruggevonden:
    "Nous n'avons pas retrouvé ce paiement chez Stripe. Vos choix sont toujours enregistrés : vous pouvez réessayer de payer, ou appelez-nous au 03 689 90 65.",
  statusNietOpgehaald: "Le statut du paiement n'a pas pu être récupéré. Réessayez.",
  nietGestart: "Le paiement n'a pas pu démarrer.",
  geenVerbinding: "Pas de connexion avec le serveur de paiement. Réessayez.",
  teVeel: "Trop de demandes. Réessayez dans une minute.",

  dekkingKop: "Choisissez votre couverture",
  dekkingSub:
    "Le matériel de chantier court un risque de dégâts, de vol ou de retard. Choisissez la part que vous voulez assumer vous-même, comme pour une voiture de location.",
  inbegrepen: "Inclus",
  eenmalig: "une seule fois, pour toute la location",
  inPakketprijs: "compris dans le prix de votre pack",
  gekozen: "Choisi",
  selecteer: "Choisir",
  terugNaarPakket: "Retour",

  extrasKop: "Inclus d'office & sécurité supplémentaire",
  extrasSub: (
    <>
      La mesure d'humidité professionnelle avant le début et à la fin est <b>incluse d'office</b> dans
      chaque location : vous êtes ainsi certain que tout est sec. Si vous avez besoin d'un document
      officiel, nous l'établissons pour vous.
    </>
  ),
  vochtmetingKop: "Mesure d'humidité avant & après",
  vochtmetingSub:
    "Mesure des murs, de la chape et de l'humidité de l'air à la livraison et à la fin, avec chaque pack.",
  inbegrepenTag: "✓ Inclus",
  toegevoegd: "Ajouté",
  toevoegen: "Ajouter",
  monitoringKop: "Suivi numérique",
  binnenkort: "Bientôt",
  monitoringSub:
    "Tous nos appareils seront bientôt suivis numériquement : vous suivrez l'humidité de l'air et l'avancement du séchage en direct en ligne, sans supplément, automatiquement sur chaque appareil.",
  fotoVergroten: "Agrandir la photo de votre pack",
  mistPlaats: "Indiquez d'abord où nous livrons : tapez votre commune ou code postal et choisissez-la dans la liste.",
  fotoSluiten: "Fermer",
  pompKop: "Évacuation automatique de l'eau",
  pompSub: (
    <>
      L'eau s'évacue toute seule, vos déshumidificateurs sèchent <b>sans interruption</b>.
    </>
  ),
  pompNaam: "Évacuation automatique de l'eau",
  pompAantal: (pompen, bouwdrogers) => (
    <>
      Pompe à condensats sur{" "}
      <b>{pompen === bouwdrogers ? (bouwdrogers === 1 ? "votre déshumidificateur" : `les ${bouwdrogers} déshumidificateurs`) : `${pompen} des ${bouwdrogers} déshumidificateurs`}</b>
      : l'eau s'évacue toute seule, jour et nuit.
    </>
  ),
  pompUit: (bouwdrogers) => (
    <>
      Une pompe à condensats sur {bouwdrogers === 1 ? "votre déshumidificateur" : `chacun de vos ${bouwdrogers} déshumidificateurs`} évacue
      l'eau en continu. Plus de bac à vider : vos appareils sèchent <b>jour et nuit</b>.
    </>
  ),
  pompToegevoegd: (pompen) => `✓ ${pompen}× ajoutée${pompen === 1 ? "" : "s"}`,
  perPompDag: "par appareil par jour",
  pompInfoKnop: "Plus d'explications sur la pompe à condensats",
  pompInfoTitel: "Comment fonctionne la pompe à condensats",
  pompInfo: (
    <>
      <p>
        Un déshumidificateur recueille l'eau de l'air dans son réservoir. Quand celui-ci est plein, il
        s'arrête jusqu'à ce que quelqu'un le vide, <b>en moyenne deux fois par jour</b>. Un week-end
        sans vidange, c'est un week-end de séchage perdu.
      </p>
      <p>
        La pompe se fixe au déshumidificateur et évacue l'eau par un tuyau vers une évacuation, un
        évier ou un siphon de sol, même situé plus haut. C'est de l'eau de condensation pure, elle
        peut aller à l'égout. Notre technicien pose le tuyau lors de l'installation.
      </p>
    </>
  ),
  pompFotoAlt: "Pompe à condensats sur un déshumidificateur, avec le tuyau vers un siphon",
  pompMeerLink: "Tout sur la pompe à condensats",
  infoKnop: (optie) => `Plus d'explications : ${optie}`,
  optieInfo: {
    vochtmeting: {
      titel: "Que mesurons-nous, et pourquoi ?",
      alt: "Humidimètre Vernast contre un mur enduit, avec une mesure à l'écran",
      tekst: (
        <>
          <p>
            À la livraison, notre technicien mesure l'humidité des murs, de la chape et de l'air. Nous
            savons ainsi à quel point le chantier est humide et réglons correctement les appareils.
          </p>
          <p>
            À la reprise, nous mesurons à nouveau. Vous voyez noir sur blanc que tout est sec avant de
            carreler, poser le parquet ou peindre. C'est <b>toujours inclus</b>, rien à ajouter.
          </p>
        </>
      ),
    },
    rapport: {
      titel: "Quand avez-vous besoin d'un rapport d'humidité officiel ?",
      alt: "Exemple de rapport d'humidité sur une tablette, avec les points de mesure et l'évolution",
      tekst: (
        <>
          <p>
            Les mesures à la livraison et à la reprise sont toujours faites. Le rapport vous les donne
            aussi sur papier : toutes les valeurs, les dates et notre signature.
          </p>
          <p>
            Utile pour votre <b>assureur</b> après un dégât des eaux, pour un <b>propriétaire</b> ou
            le dossier de construction, ou si votre carreleur demande la preuve que la chape est sèche.
          </p>
        </>
      ),
    },
    stroom: {
      titel: "Qu'est-ce qu'un coffret de chantier ?",
      alt: "Coffret de chantier noir sur un support en acier, avec prises bleues et interrupteur principal rouge",
      tekst: (
        <>
          <p>
            Un coffret de chantier est un tableau avec prises et fusibles propres. Il vous en faut un
            s'il n'y a <b>pas encore de tableau électrique</b> sur le chantier, ou si le tableau
            existant n'a pas assez de circuits pour tous les appareils.
          </p>
          <p>
            Les déshumidificateurs tournent jour et nuit. Sur une seule prise, le fusible saute et tout
            s'arrête. Nous raccordons le coffret lors de l'installation.
          </p>
        </>
      ),
    },
    monitoring: {
      titel: "Qu'est-ce que le suivi numérique ?",
      alt: "Smartphone en main affichant l’humidité, la température et le suivi du séchage",
      tekst: (
        <>
          <p>
            Un capteur sur les appareils mesure en continu l'humidité de l'air et la température. Vous
            suivez le séchage en ligne, de chez vous ou du bureau, sans vous rendre sur le chantier.
          </p>
          <p>
            Si un appareil s'arrête ou si l'humidité ne baisse pas, nous le voyons aussi et passons
            voir. Disponible <b>bientôt</b>, sans supplément.
          </p>
        </>
      ),
    },
    verdieping: {
      titel: "Comment livrons-nous à l’étage ?",
      alt: "Escalier en béton sur un chantier vers l’étage",
      tekst: <p>Le nombre d’étages est repris du simulateur. Indiquez si un escalier, un ascenseur ou une échelle est disponible. Si rien n’est prévu, choisissez cette option pour que Vernast prévoie l’accès.</p>,
    },
  },
  verdiepingKop: "Comment accédons-nous aux étages ?",
  verdiepingSub: (ladderFee, voorzienFee) => (
    <>
      L’accès par un escalier ou un ascenseur est <b>compris</b>. Avec une échelle déjà sur place, le portage coûte {ladderFee} une seule fois. Si rien n’est prévu, nous apportons une échelle et portons les appareils pour {voorzienFee} une seule fois.
    </>
  ),
  verdiepingenKop: "Nombre d'étages",
  verdiepingenSub:
    "Rez-de-chaussée = 0. Nous portons et installons tous les appareils au bon étage.",
  verdiepingMinder: "Un étage de moins",
  verdiepingMeer: "Un étage de plus",
  hoeBoven: "Comment accédons-nous aux étages ?",
  verdiepingenUitSimulator: (n) => n === 0 ? "Rez-de-chaussée · repris du simulateur" : `Rez-de-chaussée + ${n} ${n === 1 ? "étage" : "étages"} · repris du simulateur`,
  toegangKeuzes: {
    trap: { label: "Escalier", sub: "Escalier présent sur le chantier", alt: "Escalier en béton sur un chantier" },
    lift: { label: "Ascenseur", sub: "Ascenseur disponible pour les appareils", alt: "Ascenseur ouvert dans un bâtiment en finition" },
    ladder: { label: "Échelle", sub: "Échelle présente sur le chantier", alt: "Échelle en aluminium vers l’étage" },
    geen: { label: "Rien de prévu", sub: "Nous apportons une échelle et portons les appareils", alt: "Technicien apportant une échelle sur le chantier" },
  },
  toegangInfo: {
    ladder: {
      titel: "Livraison par une échelle",
      tekst: (fee) => (
        <>
          <p>Pas encore d'escalier sur le chantier, mais une échelle solide ? Nos techniciens montent alors les appareils par cette échelle, et les redescendent à l'enlèvement.</p>
          <p>C'est plus lourd et plus long que par un escalier ou un ascenseur. Nous facturons donc <b>{fee}</b> une seule fois, livraison et enlèvement compris.</p>
          <p>L'échelle doit être stable et atteindre l'étage. Sinon, choisissez <b>Rien de prévu</b>.</p>
        </>
      ),
    },
    geen: {
      titel: "Rien de prévu ? Nous nous en chargeons",
      tekst: (fee) => (
        <>
          <p>Ni escalier, ni ascenseur, ni échelle sur le chantier ? Pas de souci : nous apportons notre propre échelle et montons les appareils à l'étage.</p>
          <p>Nous facturons <b>{fee}</b> une seule fois, livraison et enlèvement compris. Vous n'avez rien à prévoir.</p>
        </>
      ),
    },
  },
  viaTrap: "Par l'escalier",
  viaLadder: "Par une échelle",
  ladderEenmalig: (ladderFee) => `+ ${ladderFee} une seule fois`,
  terug: "Retour",
  verderDatum: "Continuer vers la date",
  leverdatumKop: "Choisissez votre date de livraison",
  leverdatumSub:
    "Choisissez un jour dans notre agenda. Sur la base du temps de séchage de ce pack, nous planifions automatiquement l'enlèvement : vous n'avez rien à faire.",
  leverdatum: "Date de livraison",
  tijdslotLevering: "Créneau de livraison",
  tijdslotLaatOptie: (slot) => `${slot} · sur demande`,
  tijdslotLaatNoot: "Un créneau en soirée se planifie par tournée ; nous confirmons l’heure lors de l’appel après votre commande.",
  huurperiodeVast: "Période de location (fixe par pack)",
  huurperiodeDagen: (dagen) => `${dagen} jours`,
  huurperiodeInbegrepen: "compris dans le prix du pack",
  huurperiodeWaarde: (dagen) => `${dagen} jours, compris dans le prix du pack`,
  datumVol: (datum, binnenHorizon, horizon) => (
    <>
      Le <b>{datum}</b>, nos appareils pour ce pack sont déjà planifiés
      {binnenHorizon ? `, et rien ne se libère dans les ${horizon} prochains jours` : ""}
      . Choisissez un autre jour ci-dessus ou appelez-nous au 03 689 90 65 : nous pouvons souvent nous
      arranger.
    </>
  ),
  datumVerschoven: (van, naar) => (
    <>
      Le <b>{van}</b>, nos appareils pour ce pack sont déjà planifiés. Nous avons donc déplacé votre
      livraison au premier jour libre : <b>{naar}</b>. Vous pouvez toujours choisir un autre jour
      ci-dessus.
    </>
  ),
  planning: ({ start, slot, dagen, einde }) => (
    <>
      Nous apportons tout, l'installons et le réglons le <b>{start}</b> entre <b>{slot}</b>, et nous
      reprenons tout après <b>{dagen} jours</b>, le <b>{einde}</b>. Après votre commande, nous vous
      appelons pour régler les détails pratiques.
    </>
  ),
  teKort: "Plus court que le temps de séchage prévu : vous pourrez prolonger plus tard en un clic.",
  ophaaldatum: "Date d'enlèvement (automatique)",
  zelfdeSlot: "même créneau que la livraison",
  ophaalNa: (dagen) => `${dagen} jours après la livraison, automatiquement`,
  tijdslotOphaling: "Créneau d'enlèvement",
  verderGegevens: "Continuer vers vos coordonnées",
  stappen: { datum: "Livraison", dekking: "Couverture", extras: "Options", toegang: "Étages", gegevens: "Coordonnées", betalen: "Paiement", betaling: "Paiement" },
  verderNaarGegevens: "Continuer vers vos coordonnées",
  verderNaarExtras: "Continuer vers les options",
  verderNaarBetaling: "Continuer vers le paiement",
  boekenBetalen: () => "Réserver",
  bijnaKlaar: "Presque terminé !",
  kiesBetaalwijze: "Choisissez comment payer votre pack de séchage.",
  bespaarPct: (b) => `Économisez ${b}`,
  allesGeregeld: "Tout est réglé avant la livraison.",
  betalenBijInstallatie: "Payer à l'installation",
  reserveerVandaag: (b) => <>Réservez aujourd'hui pour <b>{b}</b>.</>,
  vandaagBetalen: "À payer aujourd'hui",
  bijInstallatieRest: "À l'installation",
  besteloverzicht: "Récapitulatif de votre commande",
  totaleBestelling: "Total de la commande TVAC",
  vandaagTeBetalen: "À payer aujourd'hui",
  akkoordVoor: "J'accepte les",
  akkoordLink: "conditions générales de location",
  akkoordNa: " et Vernast peut me contacter au sujet de cette réservation.",
  veiligBetalen: "Paiement sécurisé via Stripe · Bancontact · Visa · Mastercard",
  stappenLabel: "Étapes de votre réservation",
  gegevensOnvolledig: "Indiquez votre nom, téléphone, e-mail et l'adresse complète du chantier.",
  gegevensBewaren: "Nous conservons votre e-mail et votre numéro de téléphone pour pouvoir vous aider avec votre réservation.",
  stapVan: (n, totaal) => `Étape ${n} sur ${totaal}`,
  vorige: "Retour",

  gegevensKop: "Vos coordonnées",
  gegevensSub: "Nous les utilisons pour planifier la livraison et vous envoyer la confirmation.",
  particulier: "Particulier",
  professioneel: "Professionnel",
  naam: "Prénom et nom",
  naamPlaceholder: "Jean Dupont",
  telefoon: "Téléphone",
  email: "Adresse e-mail",
  emailPlaceholder: "jean@exemple.be",
  bedrijfsnaam: "Nom de la société",
  bedrijfPlaceholder: "Construction srl",
  btwNummer: "Numéro de TVA",
  adresWerf: "Adresse du chantier",
  adresWerfPro: "Adresse du chantier ou du projet",
  adresPlaceholder: "Rue et numéro",
  huisnummer: "N°",
  postcode: "Code postal",
  postcodePlaceholder: "1300",
  gemeente: "Commune",
  gemeentePlaceholder: "Commune",
  telOngeldig: "Ce numéro n'est pas valide. P. ex. 0470 18 52 96 ou +32 470 18 52 96.",
  mailBestaatNiet: "Aucun e-mail ne peut arriver à cette adresse. Vérifiez-la.",
  mailNep: "Indiquez votre vraie adresse e-mail : nous y envoyons votre confirmation et votre facture.",
  mailBedoelt: "Vouliez-vous dire",
  betalenKop: "Comment souhaitez-vous payer ?",
  korting: "5 % de réduction",
  volledigOnline: "Tout payer en ligne",
  volledigOnlineUitleg:
    "Payez maintenant par Bancontact, carte, Apple Pay ou iDEAL. Vous recevez 5 % de réduction sur l'ensemble de votre pack et votre facture arrive tout de suite dans votre boîte mail.",
  uBespaart: (bedrag) => `Vous économisez ${bedrag}`,
  voorschotKop: (bedrag) => `${bedrag} maintenant, le reste à la livraison`,
  voorschotUitleg: (bedrag) =>
    `Confirmez votre réservation avec ${bedrag}. Vous scannez et payez le solde sur place à la livraison : Bancontact, carte ou Apple Pay.`,
  factuurNaBetaling: "Facture après paiement complet",
  akkoord:
    "J'accepte les conditions générales et j'autorise Vernast à me contacter au sujet de cette réservation.",
  voorbereiden: "Préparation du paiement…",
  naarBetaling: (bedrag) => `Vers le paiement · ${bedrag}`,

  betaalKop: "Payez votre réservation",
  betaalSub: (bedrag) => (
    <>
      Vous payez <b>{bedrag}</b> par Apple Pay, Bancontact, carte, iDEAL ou Klarna. Le paiement est
      sécurisé par Stripe : nous ne voyons jamais les données de votre carte.
    </>
  ),
  vastgelegd: (datum, slot) => (
    <>
      Votre livraison le <b>{datum}</b> entre <b>{slot}</b> est fixée dès que le paiement est
      confirmé.
    </>
  ),
  terugGegevens: "Retour",

  geduldKop: "Un instant",
  geduldSub: "Nous confirmons votre paiement. Ne fermez pas cette fenêtre.",
  bcKop: "Payez avec Bancontact sur votre smartphone",
  bcTeBetalen: "À payer",
  bcStappen: [
    "Ouvrez l'app Bancontact ou l'app de votre banque sur votre smartphone.",
    "Scannez le code ci-contre.",
    "Confirmez le paiement. Cette page continue automatiquement.",
  ],
  bcGeldigTot: (uur) => `Appareils réservés jusqu'à ${uur}`,
  bcVerlopen: "La réservation a expiré. Revenez en arrière et relancez le paiement.",
  bcWacht: "Paiement sécurisé via votre banque",
  toonDetails: "Voir le détail",
  verbergDetails: "Masquer le détail",
  qrKop: "Scannez avec votre smartphone",
  qrOf: "ou payez sur cet ordinateur",
  qrUitleg: "Ouvrez l'app Bancontact ou celle de votre banque, scannez le code et confirmez. Cette page continue automatiquement.",
  betaalTitel: (bedrag) => `Payer ${bedrag}`,
  restBijLevering: (bedrag) => <>Solde <b>{bedrag}</b> à la livraison</>,
  qrVerlopen: "Ce code a expiré. Payez ci-dessous sur cet ordinateur.",
  qrBetaald: "Payé via Bancontact. Nous confirmons votre réservation.",
  bcTest: "Environnement de test : scannez avec l'app de test Bancontact, aucun argent réel n'est débité.",
  bcQrAlt: "Code de paiement Bancontact",
  bcKaartKop: "Vous préférez payer sur cet ordinateur ?",
  bcKaartSub: "Par carte (Visa, Mastercard, Bancontact) ou par virement. Même montant.",
  bcKaartKnop: "Payer par carte",
  bcKaartBezig: "Un instant…",
  bcKaartAlBetaald: "Votre paiement Bancontact est déjà reçu. Nous confirmons votre réservation.",
  bcKaartNogBezig: "Votre paiement Bancontact est encore en cours. Terminez-le dans l'app, ou réessayez dans un instant.",
  ovKnop: "Payer par virement",
  ovSub: "Depuis votre banque sur l'ordinateur, sans app ni carte.",
  ovTeSnel: "Pour une livraison dans les 3 jours ouvrables, un virement est trop lent.",
  mKop: "Comment payez-vous ?",
  mOnline: "Payer en ligne",
  mOnlineSub: "Avec l'app Bancontact, votre carte bancaire, Visa ou Mastercard.",
  mOverschrijving: "Virement",
  mOverschrijvingSub: "Depuis votre propre banque. Vous recevez tout à l'écran et par e-mail.",
  mOverschrijvingNoot: "Confirmé dès réception de votre paiement",
  mSnelst: "Le plus rapide",
  mOnlineNoot: "Votre livraison est confirmée immédiatement",
  mOverschrijvingNee: "Impossible : votre livraison a lieu dans les 3 jours ouvrables",
  mOvRekening: "Numéro de compte",
  mOvMededeling: "Communication",
  mOvQr: "Code QR",
  knopBancontact: "Payer avec Bancontact",
  knopOverschrijven: "Réserver, je fais un virement",
  ovBezig: "Un instant…",
  ovKop: "Votre réservation est prête",
  ovLead: (bedrag, uiterlijk) => `Virez ${bedrag} avant le ${uiterlijk}. Dès réception, votre livraison est confirmée et vous recevez une confirmation.`,
  ovBedrag: "Montant",
  ovRekening: "Compte",
  ovMededeling: "Communication structurée",
  ovMededelingNoot: "Utilisez exactement cette communication : nous relions ainsi automatiquement votre paiement à votre réservation.",
  ovKopieer: "Copier",
  ovGekopieerd: "Copié",
  ovMail: "Vous recevez aussi ces données par e-mail, avec un bouton pour payer en ligne immédiatement.",
  ovReferentie: "Votre référence",
  ovTest: "Environnement de test : réservation TEST, rien ne sera livré.",
  ovMislukt: "Votre réservation n'a pas pu être enregistrée. Réessayez ou appelez-nous au 03 689 90 65.",
  ovOntvangen: "Réservation reçue",
  ovSchrijf: (b) => `Virez ${b}`,
  ovVast: "Vos appareils sont réservés. Dès réception de votre paiement, nous confirmons votre livraison. Vous avez aussi reçu ces données par e-mail.",
  ovBegunstigde: "Bénéficiaire",
  ovUiterlijk: "Payer au plus tard",
  ovScan: "Scannez avec votre app bancaire",
  ovScanSub: "KBC, Belfius, ING, BNP Paribas Fortis, Argenta … remplissent tout automatiquement.",
  vastKop: "Votre réservation est confirmée",
  vastSub: (voorschot) =>
    `Nous confirmons votre livraison par téléphone dans un délai d'un jour ouvrable. Si vous avez tout payé en ligne, votre facture se trouve déjà dans votre boîte mail, avec 5 % de réduction. Si vous avez choisi la confirmation de ${voorschot}, vous payez le solde à la livraison.`,
  referentie: "Référence",
  levering: "Livraison",
  huurperiode: "Période de location",
  tem: "au",
  dagen: "jours",
  betaald: "Payé",
  nogTeBetalen: "Reste à payer à la livraison",
  naarHome: "Vers la page d'accueil",

  offerteVraag: "Demandez votre prix de transport",
  offerteVersturen: "Envoi de la demande…",
  offerteVerstuurd: "Demande envoyée",

  uwDroogpakket: "Votre pack de séchage",
  uwPakket: "Votre pack",
  pakketRegel: (toestellen, weken) => `Pack · ${toestellen} appareils · ${weken} semaines`,
  leveringRegel: "Livraison, installation & enlèvement",
  plaatsingRegel: "Placement & réglage sur place",
  transportRegel: (band) => `Transport ${band}`,
  opMaat: "Sur mesure",
  huurprijsExcl: "Prix de location HTVA",
  kortingOnline: "Réduction paiement en ligne",
  btw: "TVA 21 %",
  totaalIncl: "Total TVAC",
  noot: "5 % de réduction en cas de paiement en ligne · résiliable chaque jour",
};

const en: BoekingTeksten = {
  verder: "Continue",
  beschikbaarheidLaden: "Checking availability…",
  geannuleerd: "The payment was cancelled. Your choices are still saved.",
  nietTeruggevonden:
    "We couldn't find this payment at Stripe. Your choices are still saved, so feel free to try paying again, or call us on 03 689 90 65.",
  statusNietOpgehaald: "The payment status could not be retrieved. Please try again.",
  nietGestart: "The payment could not be started.",
  geenVerbinding: "No connection to the payment server. Please try again.",
  teVeel: "Too many requests. Please try again in a minute.",

  dekkingKop: "Choose your cover",
  dekkingSub:
    "Site equipment is at risk of damage, theft or delay. Choose how much you want to bear yourself, just as with a hire car.",
  inbegrepen: "Included",
  eenmalig: "one-off, for the entire hire",
  inPakketprijs: "included in your package price",
  gekozen: "Selected",
  selecteer: "Select",
  terugNaarPakket: "Back",

  extrasKop: "Included as standard & extra peace of mind",
  extrasSub: (
    <>
      The professional moisture reading before the start and at handover is included{" "}
      <b>as standard</b> with every hire, so you know for certain that everything is dry. If you need an
      official document of it, we will draw one up.
    </>
  ),
  vochtmetingKop: "Moisture reading before & after",
  vochtmetingSub:
    "Readings of walls, screed and air humidity at delivery and at handover, with every package.",
  inbegrepenTag: "✓ Included",
  toegevoegd: "Added",
  toevoegen: "Add",
  monitoringKop: "Digital monitoring",
  binnenkort: "Coming soon",
  monitoringSub:
    "All our units are getting digital monitoring: you will soon be able to follow the air humidity and drying progress live online, at no extra cost, automatically on every unit.",
  fotoVergroten: "Enlarge the photo of your package",
  mistPlaats: "First tell us where to deliver: type your town or postcode and pick it from the list.",
  fotoSluiten: "Close",
  pompKop: "Automatic water drainage",
  pompSub: (
    <>
      The water drains away by itself, so your dehumidifiers keep drying <b>non-stop</b>.
    </>
  ),
  pompNaam: "Automatic water drainage",
  pompAantal: (pompen, bouwdrogers) => (
    <>
      Condensate pump on{" "}
      <b>{pompen === bouwdrogers ? (bouwdrogers === 1 ? "your dehumidifier" : `all ${bouwdrogers} dehumidifiers`) : `${pompen} of the ${bouwdrogers} dehumidifiers`}</b>
      : the water drains by itself, day and night.
    </>
  ),
  pompUit: (bouwdrogers) => (
    <>
      A condensate pump on {bouwdrogers === 1 ? "your dehumidifier" : `each of your ${bouwdrogers} dehumidifiers`} drains the
      water continuously. No tank to empty: your units keep drying <b>day and night</b>.
    </>
  ),
  pompToegevoegd: (pompen) => `✓ ${pompen}× added`,
  perPompDag: "per unit per day",
  pompInfoKnop: "More about the condensate pump",
  pompInfoTitel: "How the condensate pump works",
  pompInfo: (
    <>
      <p>
        A dehumidifier collects the water from the air in its tank. When the tank is full it switches
        itself off and stays off until someone empties it, <b>about twice a day on average</b>. A
        weekend without emptying is a weekend of drying lost.
      </p>
      <p>
        The pump attaches to the dehumidifier and pumps the water through a hose to a drain, sink or
        floor gully, even one at a higher level. It is pure condensate and can go down the drain. Our
        technician lays the hose during set-up.
      </p>
    </>
  ),
  pompFotoAlt: "Condensate pump on a dehumidifier, with the hose to a floor drain",
  pompMeerLink: "All about the condensate pump",
  infoKnop: (optie) => `More about ${optie}`,
  optieInfo: {
    vochtmeting: {
      titel: "What do we measure, and why?",
      alt: "Vernast moisture meter against a plastered wall, with a reading on screen",
      tekst: (
        <>
          <p>
            At delivery our technician measures the moisture in the walls, the screed and the air. That
            tells us how wet the site is, so we set the machines up correctly.
          </p>
          <p>
            At collection we measure again, so you see in black and white that everything is dry before
            you tile, lay parquet or paint. This is <b>always included</b>; nothing to add.
          </p>
        </>
      ),
    },
    rapport: {
      titel: "When do you need an official moisture report?",
      alt: "Example moisture report on a tablet, with measuring points and the trend",
      tekst: (
        <>
          <p>
            We always take the measurements at delivery and collection. The report puts them on paper:
            every reading, the dates and our signature.
          </p>
          <p>
            Useful for your <b>insurer</b> after water damage, for a <b>landlord</b> or the building
            file, or when your flooring contractor asks for proof that the screed is dry.
          </p>
        </>
      ),
    },
    stroom: {
      titel: "What is a site power box?",
      alt: "Black site power cabinet on a steel stand, with blue sockets and a red main switch",
      tekst: (
        <>
          <p>
            A site power box is a distribution unit with its own sockets and fuses. You need one when
            there is <b>no consumer unit on site yet</b>, or when the existing one has too few circuits
            for all the machines.
          </p>
          <p>
            Dehumidifiers run day and night. On a single socket the fuse trips and everything stops. We
            connect the box during installation.
          </p>
        </>
      ),
    },
    monitoring: {
      titel: "What is digital monitoring?",
      alt: "Hand holding a smartphone displaying humidity, temperature and drying progress",
      tekst: (
        <>
          <p>
            A sensor on the machines continuously measures humidity and temperature. You follow the
            drying online, from home or the office, without driving to the site.
          </p>
          <p>
            If a machine stops or the moisture doesn't drop, we see it too and come by. Coming{" "}
            <b>soon</b>, at no extra cost.
          </p>
        </>
      ),
    },
    verdieping: {
      titel: "How do we deliver upstairs?",
      alt: "Concrete staircase leading to the upper floor on a construction site",
      tekst: <p>We take the number of floors from your simulator. Select whether stairs, a lift or a ladder are available. If nothing is available, select that option so Vernast can arrange access.</p>,
    },
  },
  verdiepingKop: "How do we reach the upper floors?",
  verdiepingSub: (ladderFee, voorzienFee) => (
    <>
      Access by stairs or lift is <b>included</b>. Carrying via a ladder already on site costs a one-off {ladderFee}. If nothing is available, we bring a ladder and carry the equipment upstairs for a one-off {voorzienFee}.
    </>
  ),
  verdiepingenKop: "Number of floors",
  verdiepingenSub:
    "Ground floor = 0. We carry and install all units on the right floor.",
  verdiepingMinder: "One floor fewer",
  verdiepingMeer: "One floor more",
  hoeBoven: "How do we reach the upper floors?",
  verdiepingenUitSimulator: (n) => n === 0 ? "Ground floor · taken from the simulator" : `Ground floor + ${n} ${n === 1 ? "floor" : "floors"} · taken from the simulator`,
  toegangKeuzes: {
    trap: { label: "Stairs", sub: "Staircase available on site", alt: "Concrete staircase on a construction site" },
    lift: { label: "Lift", sub: "Lift available for the equipment", alt: "Open lift in a building under construction" },
    ladder: { label: "Ladder", sub: "Ladder available on site", alt: "Aluminium ladder leading upstairs" },
    geen: { label: "Nothing available", sub: "We bring a ladder and carry the equipment", alt: "Technician bringing a ladder to the site" },
  },
  toegangInfo: {
    ladder: {
      titel: "Delivery by ladder",
      tekst: (fee) => (
        <>
          <p>No stairs on site yet, but a sturdy ladder? Our technicians carry the units up that ladder, and back down at collection.</p>
          <p>That is heavier and slower than stairs or a lift, so we charge a one-off <b>{fee}</b> for delivery and collection together.</p>
          <p>Make sure the ladder is stable and reaches the floor. If not, choose <b>Nothing in place</b>.</p>
        </>
      ),
    },
    geen: {
      titel: "Nothing in place? We handle it",
      tekst: (fee) => (
        <>
          <p>No stairs, lift or ladder on site? No problem: we bring our own ladder and carry the units to the right floor.</p>
          <p>We charge a one-off <b>{fee}</b> for delivery and collection together. You don't need to arrange anything.</p>
        </>
      ),
    },
  },
  viaTrap: "By the stairs",
  viaLadder: "By ladder",
  ladderEenmalig: (ladderFee) => `+ ${ladderFee} one-off`,
  terug: "Back",
  verderDatum: "Continue to date",
  leverdatumKop: "Choose your delivery date",
  leverdatumSub:
    "Choose a day in our diary. Based on the drying time of this package, we automatically schedule the collection too; you don't need to do anything.",
  leverdatum: "Delivery date",
  tijdslotLevering: "Delivery time slot",
  tijdslotLaatOptie: (slot) => `${slot} · on request`,
  tijdslotLaatNoot: "An evening slot is planned per round; we confirm the time in the call after your order.",
  huurperiodeVast: "Hire period (fixed per package)",
  huurperiodeDagen: (dagen) => `${dagen} days`,
  huurperiodeInbegrepen: "included in the package price",
  huurperiodeWaarde: (dagen) => `${dagen} days, included in the package price`,
  datumVol: (datum, binnenHorizon, horizon) => (
    <>
      On <b>{datum}</b> our units for this package are already booked
      {binnenHorizon ? `, and nothing comes free in the next ${horizon} days` : ""}
      . Choose another day above, or call us on 03 689 90 65; we can often move things around.
    </>
  ),
  datumVerschoven: (van, naar) => (
    <>
      On <b>{van}</b> our units for this package are already booked. We have therefore moved your
      delivery date to the next free day: <b>{naar}</b>. You can still choose another day above.
    </>
  ),
  planning: ({ start, slot, dagen, einde }) => (
    <>
      We bring everything, install it and set it up on <b>{start}</b> between <b>{slot}</b>, and
      collect it again after <b>{dagen} days</b>, on <b>{einde}</b>. After your order we call you to
      arrange the practical details.
    </>
  ),
  teKort: "Shorter than the expected drying time; you can extend later with one click.",
  ophaaldatum: "Collection date (automatic)",
  zelfdeSlot: "same time slot as the delivery",
  ophaalNa: (dagen) => `${dagen} days after delivery, automatically`,
  tijdslotOphaling: "Collection time slot",
  verderGegevens: "Continue to your details",
  stappen: { datum: "Delivery", dekking: "Cover", extras: "Extras", toegang: "Floors", gegevens: "Details", betalen: "Payment", betaling: "Payment" },
  verderNaarGegevens: "Continue to your details",
  verderNaarExtras: "Continue to extras",
  verderNaarBetaling: "Continue to payment",
  boekenBetalen: () => "Book",
  bijnaKlaar: "Almost done!",
  kiesBetaalwijze: "Choose how you want to pay for your drying package.",
  bespaarPct: (b) => `Save ${b}`,
  allesGeregeld: "Everything settled before delivery.",
  betalenBijInstallatie: "Pay at installation",
  reserveerVandaag: (b) => <>Reserve today for <b>{b}</b>.</>,
  vandaagBetalen: "Pay today",
  bijInstallatieRest: "At installation",
  besteloverzicht: "Your order summary",
  totaleBestelling: "Order total incl. VAT",
  vandaagTeBetalen: "Due today",
  akkoordVoor: "I agree to the",
  akkoordLink: "general rental terms",
  akkoordNa: " and Vernast may contact me about this booking.",
  veiligBetalen: "Secure payment via Stripe · Bancontact · Visa · Mastercard",
  stappenLabel: "Steps of your booking",
  gegevensOnvolledig: "Fill in your name, phone, email and the full site address.",
  gegevensBewaren: "We keep your email address and phone number so we can help you with your booking.",
  stapVan: (n, totaal) => `Step ${n} of ${totaal}`,
  vorige: "Back",

  gegevensKop: "Your details",
  gegevensSub: "We use these to schedule the delivery and send you the confirmation.",
  particulier: "Private customer",
  professioneel: "Business",
  naam: "First name and surname",
  naamPlaceholder: "John Smith",
  telefoon: "Phone",
  email: "Email address",
  emailPlaceholder: "john@example.be",
  bedrijfsnaam: "Company name",
  bedrijfPlaceholder: "Construction Ltd",
  btwNummer: "VAT number",
  adresWerf: "Site address",
  adresWerfPro: "Site or project address",
  adresPlaceholder: "Street and number",
  huisnummer: "No.",
  postcode: "Postcode",
  postcodePlaceholder: "2630",
  gemeente: "Town",
  gemeentePlaceholder: "Town",
  telOngeldig: "This number doesn't look right. E.g. 0470 18 52 96 or +32 470 18 52 96.",
  mailBestaatNiet: "No email can arrive at this address. Please check it.",
  mailNep: "Enter your real email address: we send your confirmation and invoice there.",
  mailBedoelt: "Did you mean",
  betalenKop: "How would you like to pay?",
  korting: "5% discount",
  volledigOnline: "Pay in full online",
  volledigOnlineUitleg:
    "Pay now with Bancontact, card, Apple Pay or iDEAL. You get a 5% discount on your entire package and your invoice lands in your inbox straight away.",
  uBespaart: (bedrag) => `You save ${bedrag}`,
  voorschotKop: (bedrag) => `${bedrag} now, the rest on delivery`,
  voorschotUitleg: (bedrag) =>
    `Confirm your booking with ${bedrag}. You scan and pay the balance on site at delivery: Bancontact, card or Apple Pay.`,
  factuurNaBetaling: "Invoice after payment in full",
  akkoord:
    "I agree to the terms and conditions and give Vernast permission to contact me about this booking.",
  voorbereiden: "Preparing payment…",
  naarBetaling: (bedrag) => `Go to payment · ${bedrag}`,

  betaalKop: "Pay for your booking",
  betaalSub: (bedrag) => (
    <>
      You pay <b>{bedrag}</b> with Apple Pay, Bancontact, card, iDEAL or Klarna. The payment is
      processed securely via Stripe; we never see your card details.
    </>
  ),
  vastgelegd: (datum, slot) => (
    <>
      Your delivery on <b>{datum}</b> between <b>{slot}</b> will be confirmed as soon as the payment
      is confirmed.
    </>
  ),
  terugGegevens: "Back",

  geduldKop: "One moment",
  geduldSub: "We are confirming your payment. Please don't close this window.",
  bcKop: "Pay with Bancontact on your phone",
  bcTeBetalen: "To pay",
  bcStappen: [
    "Open the Bancontact app or your banking app on your phone.",
    "Scan the code shown here.",
    "Confirm the payment. This page continues by itself.",
  ],
  bcGeldigTot: (uur) => `Equipment reserved until ${uur}`,
  bcVerlopen: "The reservation has expired. Go back and start the payment again.",
  bcWacht: "Pay securely with your bank",
  toonDetails: "Show details",
  verbergDetails: "Hide details",
  qrKop: "Scan with your phone",
  qrOf: "or pay on this computer",
  qrUitleg: "Open the Bancontact app or your banking app, scan the code and confirm. This page continues by itself.",
  betaalTitel: (bedrag) => `Pay ${bedrag}`,
  restBijLevering: (bedrag) => <>Remaining <b>{bedrag}</b> on delivery</>,
  qrVerlopen: "This code has expired. Pay below on this computer.",
  qrBetaald: "Paid via Bancontact. We are confirming your booking.",
  bcTest: "Test environment: scan with the Bancontact test app, no real money is charged.",
  bcQrAlt: "Bancontact payment code",
  bcKaartKop: "Rather pay on this computer?",
  bcKaartSub: "By card (Visa, Mastercard, Bancontact) or by bank transfer. Same amount.",
  bcKaartKnop: "Pay by card",
  bcKaartBezig: "Switching…",
  bcKaartAlBetaald: "Your Bancontact payment has already arrived. We are confirming your booking.",
  bcKaartNogBezig: "Your Bancontact payment is still in progress. Finish it in the app, or try again in a moment.",
  ovKnop: "Pay by bank transfer",
  ovSub: "From your bank on the computer, no app or card needed.",
  ovTeSnel: "For a delivery within 3 working days a bank transfer is too slow.",
  mKop: "How would you like to pay?",
  mOnline: "Pay online",
  mOnlineSub: "With the Bancontact app, your bank card, Visa or Mastercard.",
  mOverschrijving: "Bank transfer",
  mOverschrijvingSub: "From your own bank. You get everything on screen and by email.",
  mOverschrijvingNoot: "Confirmed once your payment arrives",
  mSnelst: "Fastest",
  mOnlineNoot: "Your delivery is confirmed right away",
  mOverschrijvingNee: "Not possible: your delivery is within 3 working days",
  mOvRekening: "Account number",
  mOvMededeling: "Reference",
  mOvQr: "QR code",
  knopBancontact: "Pay with Bancontact",
  knopOverschrijven: "Book, I will pay by transfer",
  ovBezig: "One moment…",
  ovKop: "Your booking is ready",
  ovLead: (bedrag, uiterlijk) => `Transfer ${bedrag} before ${uiterlijk}. Once the money arrives, your delivery is confirmed and you receive a confirmation.`,
  ovBedrag: "Amount",
  ovRekening: "Account",
  ovMededeling: "Structured reference",
  ovMededelingNoot: "Use exactly this reference: that is how we link your payment to your booking automatically.",
  ovKopieer: "Copy",
  ovGekopieerd: "Copied",
  ovMail: "You also receive these details by e-mail, with a button to pay online right away.",
  ovReferentie: "Your reference",
  ovTest: "Test environment: this is a TEST booking, nothing will be delivered.",
  ovMislukt: "Your booking could not be saved. Please try again or call us on 03 689 90 65.",
  ovOntvangen: "Booking received",
  ovSchrijf: (b) => `Transfer ${b}`,
  ovVast: "Your equipment is reserved. As soon as your payment arrives, we confirm your delivery. You also received these details by email.",
  ovBegunstigde: "Beneficiary",
  ovUiterlijk: "Pay by",
  ovScan: "Scan with your banking app",
  ovScanSub: "KBC, Belfius, ING, BNP Paribas Fortis, Argenta … fill in everything for you.",
  vastKop: "Your booking is confirmed",
  vastSub: (voorschot) =>
    `We will confirm your delivery by phone within one working day. If you paid in full online, your invoice is already in your inbox, with a 5% discount. If you chose the ${voorschot} confirmation, you pay the balance on delivery.`,
  referentie: "Reference",
  levering: "Delivery",
  huurperiode: "Hire period",
  tem: "to",
  dagen: "days",
  betaald: "Paid",
  nogTeBetalen: "Still to pay on delivery",
  naarHome: "Go to the homepage",

  offerteVraag: "Request your transport price",
  offerteVersturen: "Sending request…",
  offerteVerstuurd: "Request sent",

  uwDroogpakket: "Your drying package",
  uwPakket: "Your package",
  pakketRegel: (toestellen, weken) => `Package · ${toestellen} units · ${weken} weeks`,
  leveringRegel: "Delivery, installation & collection",
  plaatsingRegel: "On-site placement & setup",
  transportRegel: (band) => `Transport ${band}`,
  opMaat: "On request",
  huurprijsExcl: "Hire price excl. VAT",
  kortingOnline: "Online payment discount",
  btw: "VAT 21%",
  totaalIncl: "Total incl. VAT",
  noot: "5% discount when paying online · cancellable daily",
};

export const BOEKING_COPY = { nl, fr, en } satisfies Copy<BoekingTeksten>;

/**
 * Een regel uit `bookingSummary` in de taal van de pagina.
 *
 * De regels zelf blijven Nederlands: ze gaan ook als metadata naar Stripe en
 * het portaal (`regels`). Hier vertalen we enkel wat er op het scherm staat;
 * een regel die we niet herkennen blijft Nederlands staan in plaats van te
 * verdwijnen.
 */
const REGEL_WOORDEN: Record<
  Exclude<Taal, "nl">,
  {
    vast: Record<string, string>;
    dekking: (naam: string) => string;
    pomp: (aantal: string, dagen: string) => string;
    extra: (naam: string, weken: string) => string;
  }
> = {
  fr: {
    vast: {
      "Standaard dekking": "Couverture standard",
      "Vochtmeting bij start & oplevering": "Mesure d'humidité au début & à la fin",
      "Plaatsing verdieping via ladder": "Installation à l'étage par une échelle",
      "Plaatsing op verdieping (trap)": "Installation à l'étage (escalier)",
      "Plaatsing op verdieping (lift)": "Installation à l’étage (ascenseur)",
      "Toegang voorzien door Vernast": "Accès prévu par Vernast",
      "Zelf afhalen": "Enlèvement par vos soins",
    },
    dekking: (naam) => `Couverture ${naam}`,
    pomp: (aantal, dagen) => `${aantal}× pompe à condensats · ${dagen} jours`,
    extra: (naam, weken) => `${naam} · ${weken} sem.`,
  },
  en: {
    vast: {
      "Standaard dekking": "Standard cover",
      "Vochtmeting bij start & oplevering": "Moisture reading at start & handover",
      "Plaatsing verdieping via ladder": "Upper-floor installation by ladder",
      "Plaatsing op verdieping (trap)": "Upper-floor installation (stairs)",
      "Plaatsing op verdieping (lift)": "Upper-floor installation (lift)",
      "Toegang voorzien door Vernast": "Access arranged by Vernast",
      "Zelf afhalen": "Self-collection",
    },
    dekking: (naam) => `${naam} cover`,
    pomp: (aantal, dagen) => `${aantal}× condensate pump · ${dagen} days`,
    extra: (naam, weken) => `${naam} · ${weken} wk`,
  },
};

export function regelInTaal(regel: string, taal: Taal): string {
  if (taal === "nl") return regel;
  const w = REGEL_WOORDEN[taal];
  if (w.vast[regel]) return w.vast[regel];
  const verdieping = /^Plaatsing tot verdieping (\d+)$/.exec(regel);
  if (verdieping) return taal === "fr" ? `Installation jusqu’à l’étage ${verdieping[1]}` : `Installation up to floor ${verdieping[1]}`;
  const dekking = /^Dekking (.+)$/.exec(regel);
  if (dekking) return w.dekking(vertaalPortaal(dekking[1], taal));
  const pomp = /^(\d+)× condenspomp · (\d+) dagen$/.exec(regel);
  if (pomp) return w.pomp(pomp[1], pomp[2]);
  const extra = /^(.+) · (\d+) wk$/.exec(regel);
  if (extra) return w.extra(vertaalPortaal(extra[1], taal), extra[2]);
  return vertaalPortaal(regel, taal);
}
