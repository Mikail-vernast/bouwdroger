import type { Copy } from "@/i18n/useTaal";

/** De keuzes van de waterschade-aanvraag. De sleutels gaan als tekst naar het portaal. */
export interface Keuze {
  oorzaak: "lek" | "overstroming" | "dak" | "bluswater" | "anders";
  jaNee: "ja" | "nee";
  jaNeeWeet: "ja" | "nee" | "weet_niet";
  plek: "kelder" | "gelijkvloers" | "verdieping" | "zolder";
  /** How much of the storey is wet: all of it, or one, two or more rooms. */
  omvang: "verdieping" | "een" | "twee" | "meer";
  /** An open attic is one storage room; a converted one has rooms with walls. */
  zolder: "open" | "ingericht";
  /** How big the wet rooms are (not asked when the whole storey is wet). */
  grootte: "klein" | "middel" | "groot";
  nat: "vloer" | "muren" | "plafond" | "isolatie";
  sinds: "48u" | "week" | "langer";
  levering: "vandaag" | "morgen" | "later";
  verzekering: "ja" | "nee" | "nog_niet";
  klant: "particulier" | "bedrijf";
}

/** The causes with something to repair (a pipe, a roof); a flood or a fire has none. */
export type HerstelOorzaak = "lek" | "dak" | "anders";
export const heeftHerstel = (o: Keuze["oorzaak"] | null): o is HerstelOorzaak => o === "lek" || o === "dak" || o === "anders";

export interface Antwoorden {
  oorzaak: Keuze["oorzaak"] | null;
  waterStaat: Keuze["jaNee"] | null;
  hersteld: Keuze["jaNeeWeet"] | null;
  plekken: Keuze["plek"][];
  /**
   * How much is wet, as the panel asks it: a number of rooms (1–4, 4 = "4 or more"; null with the
   * whole storey) and a surface in m², estimated until the visitor moves the slider (m2Gezet).
   * `omvang` and `grootte` follow from these (see metM2) for the 3D scene and the old message.
   */
  kamers: number | null;
  m2: number | null;
  m2Gezet: boolean;
  /** Asked only when the attic is wet: an open attic has no rooms to count. */
  zolder: Keuze["zolder"] | null;
  /** A converted attic: how many rooms it has (storage room counted, the landing not). */
  zolderKamers: number | null;
  omvang: Keuze["omvang"] | null;
  grootte: Keuze["grootte"] | null;
  nat: Keuze["nat"][];
  sinds: Keuze["sinds"] | null;
  schimmel: boolean;
  straat: string;
  nr: string;
  postcode: string;
  gemeente: string;
  levering: Keuze["levering"] | null;
  verzekering: Keuze["verzekering"] | null;
  dossier: string;
  stroom: Keuze["jaNeeWeet"] | null;
  voornaam: string;
  achternaam: string;
  telefoon: string;
  email: string;
  klant: Keuze["klant"];
  btw: string;
  opmerking: string;
}

export interface WaterschadeCopy {
  s0Kop: string;
  oorzaken: Record<Keuze["oorzaak"], string>;
  oorzaakSub: Record<Keuze["oorzaak"], string>;
  andersLink: string;
  waterStaatVraag: string;
  waterStaatTip: string;
  /** One line under Ja/Nee on the standing-water cards. */
  waterStaatSub: Record<Keuze["jaNee"], string>;
  /** Only for a cause that can be repaired: a flood or a fire has nothing to fix. */
  hersteldVraag: Record<HerstelOorzaak, string>;
  hersteldTip: string;
  jaNee: Record<Keuze["jaNee"], string>;
  jaNeeWeet: Record<Keuze["jaNeeWeet"], string>;
  s1Kop: string;
  /** Screen 3: standing water and whether the cause is fixed. */
  toestandKop: string;
  waarVraag: string;
  /** Step 2a as its own screen (design B1): heading, hint and a line under each storey. */
  waarKop: string;
  waarHint: string;
  plekSub: Record<Keuze["plek"], string>;
  /** A line under "whole floor" and "three or more", and the m² under each size. */
  omvangSub: Partial<Record<Keuze["omvang"], string>>;
  grootteM2: Record<Keuze["grootte"], string>;
  /** Joins the last two of a list: "kelder en gelijkvloers". */
  en: string;
  /** "How much": first a number of rooms, then a slider in m² with furniture as reference points. */
  kamersVraag: string;
  plekVoorzetsel: Record<Keuze["plek"], string>;
  omvangContext: (plekken: string) => string;
  omvangHint: string;
  of: string;
  heleVerdieping: string;
  heleVerdiepingSub: string;
  m2Uitleg: string;
  /** The attic: open (one room, no count) or converted (rooms with walls, counted). */
  zolderVraag: string;
  zolderSoort: Record<Keuze["zolder"], string>;
  zolderSub: Record<Keuze["zolder"], string>;
  /** An open attic: part of it or all of it. */
  zolderDeel: string;
  zolderDeelSub: string;
  heleZolder: string;
  heleZolderSub: string;
  /** With a converted attic only: the rooms are counted. */
  natteKamersVraag: string;
  zolderKamersVraag: string;
  zolderKamersNoot: string;
  /** Screen 5, while the drying film plays: what goes in, and replay. */
  aanpakKop: string;
  aanpakDrogers: (n: number) => string;
  aanpakVentilatoren: (n: number) => string;
  aanpakPomp: string;
  aanpakSchimmel: string;
  aanpakNoot: string;
  aanpakOpnieuw: string;
  kamerWoord: (n: number) => string;
  m2Vraag: string;
  m2Samen: string;
  m2Geschat: string;
  m2Gezet: string;
  m2Label: string;
  ijk: { bad: string; bed: string; zetel: string; dubbel: string };
  zoGroot: (wat: string) => string;
  kleiner: (wat: string) => string;
  groter: (wat: string) => string;
  heleVerdiepingZin: string;
  weetNiet: string;
  plekken: Record<Keuze["plek"], string>;
  /** Why some storeys are greyed out for this cause. */
  plekNoot: Partial<Record<Keuze["oorzaak"], string>>;
  omvangVraag: string;
  omvang: Record<Keuze["omvang"], string>;
  /** "How big is that room" (one room) or "those rooms" (more). */
  grootteVraag: { een: string; meer: string };
  grootte: Record<Keuze["grootte"], string>;
  grootteSub: Record<Keuze["grootte"], string>;
  natVraag: string;
  natOpties: Record<Keuze["nat"], string>;
  /** Short labels for the tiles; the rest of the long label goes in `natSub`. */
  natKort: Record<Keuze["nat"], string>;
  natSub: Partial<Record<Keuze["nat"], string>>;
  /** Under the screen title: why we ask. */
  natLead: string;
  natWaar: string;
  meerdere: string;
  sindsVraag: string;
  sindsOpties: Record<Keuze["sinds"], string>;
  /** What the time does: under each "since when" tile. */
  sindsSub: Record<Keuze["sinds"], string>;
  schimmel: string;
  schimmelSub: string;
  snelTip: string;
  s2Kop: string;
  straat: string;
  nr: string;
  postcode: string;
  gemeente: string;
  leveringVraag: string;
  leveringOpties: Record<Keuze["levering"], string>;
  verzekeringVraag: string;
  verzekeringOpties: Record<Keuze["verzekering"], string>;
  dossier: string;
  rapportNoot: string;
  stroomVraag: string;
  fotosVraag: string;
  optioneel: string;
  fotosKies: string;
  fotosGekozen: (n: number) => string;
  fotosGeweigerd: (namen: string) => string;
  s3Kop: string;
  s3Sub: string;
  voornaam: string;
  achternaam: string;
  telefoon: string;
  email: string;
  klantOpties: Record<Keuze["klant"], string>;
  btw: string;
  opmerking: string;
  terug: string;
  volgende: string;
  verstuur: string;
  bezig: string;
  schermVan: (nr: number, totaal: number) => string;
  fout: (tel: string) => string;
  klaarKop: (voornaam: string) => string;
  klaarTekst: string;
  klaarDringend: string;
  bel: (tel: string) => string;
  naarBegin: string;
}

export const COPY: Copy<WaterschadeCopy> = {
  nl: {
    s0Kop: "Wat is er gebeurd?",
    oorzaken: { lek: "Lek of leiding", overstroming: "Overstroming", dak: "Dak of regen", bluswater: "Bluswater", anders: "Iets anders" },
    oorzaakSub: { lek: "Badkamer, buis, boiler", overstroming: "Kelder of grondwater", dak: "Via dak of gevel", bluswater: "Na een brand", anders: "Vertel het ons straks" },
    andersLink: "Iets anders gebeurd? →",
    waterStaatVraag: "Staat er nog water?",
    waterStaatSub: { ja: "Een plas of een laag water", nee: "Weggezogen of opgedroogd" },
    waterStaatTip: "Dan brengen we ook een waterzuiger of pomp mee: eerst het water weg, dan drogen.",
    hersteldVraag: { lek: "Is het lek hersteld?", dak: "Is het dak al hersteld?", anders: "Is de oorzaak hersteld?" },
    hersteldTip: "Drogen heeft pas zin als het water niet meer bijkomt. We helpen u graag met wie u daarvoor belt.",
    jaNee: { ja: "Ja", nee: "Nee" },
    jaNeeWeet: { ja: "Ja", nee: "Nee", weet_niet: "Weet niet" },
    s1Kop: "Waar is het nat?",
    toestandKop: "Hoe staat het er nu voor?",
    waarVraag: "Op welke verdieping?",
    waarKop: "Op welke verdieping is het nat?",
    waarHint: "Vink alles aan wat nat is.",
    plekSub: { kelder: "onder de grond", gelijkvloers: "waar u binnenkomt", verdieping: "waar u slaapt", zolder: "onder het dak" },
    omvangSub: { verdieping: "alle kamers op deze verdieping", meer: "maar niet alles" },
    grootteM2: { klein: "tot 10 m²", middel: "10–20 m²", groot: "20+ m²" },
    en: "en",
    plekVoorzetsel: { kelder: "in de", gelijkvloers: "op het", verdieping: "op de", zolder: "op de" },
    omvangContext: (plekken) => `Het is nat ${plekken}.`,
    omvangHint: "Zo weten we hoeveel toestellen u nodig hebt.",
    of: "of",
    heleVerdieping: "Alle kamers zijn nat",
    heleVerdiepingSub: "niet tellen, wij schatten de oppervlakte",
    kamersVraag: "Hoeveel kamers zijn nat?",
    zolderVraag: "Wat voor zolder?",
    zolderSoort: { open: "Open zolder", ingericht: "Ingerichte zolder" },
    zolderSub: { open: "bergruimte, één ruimte", ingericht: "met kamers en muren" },
    zolderDeel: "Een deel",
    zolderDeelSub: "rond waar het binnenkomt",
    heleZolder: "De hele zolder is nat",
    heleZolderSub: "overal nat",
    natteKamersVraag: "Hoeveel daarvan zijn nat?",
    zolderKamersVraag: "Hoeveel kamers heeft de zolder?",
    zolderKamersNoot: "Bergruimte en badkamer tellen mee, de overloop niet.",
    aanpakKop: "Zo pakken wij het aan",
    aanpakDrogers: (n) => `${n} ${n === 1 ? "bouwdroger" : "bouwdrogers"}`,
    aanpakVentilatoren: (n) => `${n} ${n === 1 ? "ventilator" : "ventilatoren"}`,
    aanpakPomp: "eerst een waterzuiger voor het staande water",
    aanpakSchimmel: "daarna ontschimmeling: drogen alleen haalt schimmel niet weg",
    aanpakNoot: "Ter illustratie: de technieker bepaalt ter plaatse hoeveel toestellen er nodig zijn.",
    aanpakOpnieuw: "Opnieuw afspelen",
    kamerWoord: (n) => (n === 1 ? "kamer" : "kamers"),
    m2Vraag: "Hoe groot is het natte deel ongeveer?",
    m2Samen: "Alle natte kamers samen.",
    m2Uitleg: "Wij hebben het geschat. Schuif als het groter of kleiner is.",
    m2Geschat: "schatting",
    m2Gezet: "door u aangepast",
    m2Label: "Oppervlakte in m²",
    ijk: { bad: "een badkamer", bed: "een slaapkamer", zetel: "een woonkamer", dubbel: "twee woonkamers" },
    zoGroot: (wat) => `Ongeveer zo groot als ${wat}.`,
    kleiner: (wat) => `Iets kleiner dan ${wat}.`,
    groter: (wat) => `Iets groter dan ${wat}.`,
    heleVerdiepingZin: "Geschat voor een hele verdieping — pas aan als het groter of kleiner is.",
    weetNiet: "Geen idee? Geen probleem — de technieker meet het ter plaatse.",
    plekken: { kelder: "Kelder", gelijkvloers: "Gelijkvloers", verdieping: "Verdieping", zolder: "Zolder" },
    plekNoot: { overstroming: "Bij een overstroming komt het water van onderen binnen.", dak: "Bij een daklek komt het water binnen onder het dak.", bluswater: "Bluswater komt via de ramen binnen, niet in de kelder." },
    omvangVraag: "Hoeveel is er nat?",
    omvang: { verdieping: "Hele verdieping", een: "Eén kamer", twee: "Twee kamers", meer: "Drie of meer" },
    grootteVraag: { een: "Hoe groot is die kamer?", meer: "Hoe groot zijn die kamers?" },
    grootte: { klein: "Klein", middel: "Middel", groot: "Groot" },
    grootteSub: { klein: "tot 10 m² · badkamer", middel: "10–20 m² · slaapkamer", groot: "20+ m² · woonkamer" },
    natVraag: "Wat is er nat?",
    natOpties: { vloer: "Vloer", muren: "Muren", plafond: "Plafond", isolatie: "Onder de vloer of vloerverwarming" },
    natKort: { vloer: "Vloer", muren: "Muren", plafond: "Plafond", isolatie: "Onder de vloer" },
    natSub: { vloer: "tegels, parket, chape", muren: "pleister, behang", plafond: "vlekken of druppels", isolatie: "isolatie, vloerverwarming" },
    natLead: "Zo weten we welke toestellen u nodig hebt.",
    natWaar: "Waar ziet u vocht?",
    meerdere: "meerdere mogelijk",
    sindsVraag: "Sinds wanneer is het nat?",
    sindsOpties: { "48u": "< 2 dagen", week: "2–7 dagen", langer: "Langer" },
    sindsSub: { "48u": "nog vers", week: "trekt in", langer: "schimmelkans" },
    schimmel: "Ik zie al schimmel",
    schimmelSub: "zwarte of groene vlekken",
    snelTip: "Goed dat u er snel bij bent: wie binnen 48 uur droogt, voorkomt meestal schimmel.",
    s2Kop: "Waar en wanneer leveren?",
    straat: "Straat",
    nr: "Nr.",
    postcode: "Postcode",
    gemeente: "Gemeente",
    leveringVraag: "Wanneer moeten de toestellen er zijn?",
    leveringOpties: { vandaag: "Vandaag", morgen: "Morgen", later: "Later deze week" },
    verzekeringVraag: "Hebt u het aangegeven bij uw verzekeraar?",
    verzekeringOpties: { ja: "Ja", nee: "Nee", nog_niet: "Nog niet" },
    dossier: "Dossiernummer (als u het hebt)",
    rapportNoot: "U krijgt van ons een droograpport met metingen voor uw verzekeraar.",
    stroomVraag: "Is er stroom in de natte ruimtes?",
    fotosVraag: "Foto's van de schade",
    optioneel: "niet verplicht",
    fotosKies: "Foto's toevoegen",
    fotosGekozen: (n) => `${n} ${n === 1 ? "foto" : "foto's"} gekozen · meer toevoegen`,
    fotosGeweigerd: (namen) => `Niet toegevoegd (te groot of geen foto): ${namen}`,
    s3Kop: "Hoe bereiken we u?",
    s3Sub: "We bellen u terug om de levering af te spreken.",
    voornaam: "Voornaam",
    achternaam: "Achternaam",
    telefoon: "Telefoon",
    email: "E-mail",
    klantOpties: { particulier: "Particulier", bedrijf: "Bedrijf of syndicus" },
    btw: "Btw-nummer",
    opmerking: "Nog iets dat we moeten weten?",
    terug: "← Terug",
    volgende: "Volgende →",
    verstuur: "Verstuur aanvraag →",
    bezig: "Versturen…",
    schermVan: (nr, totaal) => `Vraag ${nr} van ${totaal}`,
    fout: (tel) => `Versturen lukte niet. Probeer het opnieuw of bel ons op ${tel}.`,
    klaarKop: (voornaam) => (voornaam ? `Bedankt, ${voornaam}.` : "Bedankt."),
    klaarTekst: "Uw aanvraag is binnen. U krijgt binnen het uur bevestiging, en we leveren en installeren binnen 24 uur.",
    klaarDringend: "Staat het water hoog of komt het nog bij? Bel ons meteen.",
    bel: (tel) => `Bel ${tel}`,
    naarBegin: "← Naar het begin",
  },
  fr: {
    s0Kop: "Que s'est-il passé ?",
    oorzaken: { lek: "Fuite ou conduite", overstroming: "Inondation", dak: "Toit ou pluie", bluswater: "Eau d'extinction", anders: "Autre chose" },
    oorzaakSub: { lek: "Salle de bain, tuyau, boiler", overstroming: "Cave ou nappe phréatique", dak: "Par le toit ou la façade", bluswater: "Après un incendie", anders: "Expliquez-le-nous ensuite" },
    andersLink: "Autre chose ? →",
    waterStaatVraag: "Y a-t-il encore de l'eau ?",
    waterStaatSub: { ja: "Une flaque ou une couche d'eau", nee: "Aspirée ou séchée" },
    waterStaatTip: "Nous apportons alors aussi un aspirateur à eau ou une pompe : d'abord évacuer l'eau, ensuite sécher.",
    hersteldVraag: { lek: "La fuite est-elle réparée ?", dak: "Le toit est-il déjà réparé ?", anders: "La cause est-elle réparée ?" },
    hersteldTip: "Sécher n'a de sens que si l'eau n'arrive plus. Nous vous aidons volontiers à trouver qui appeler.",
    jaNee: { ja: "Oui", nee: "Non" },
    jaNeeWeet: { ja: "Oui", nee: "Non", weet_niet: "Je ne sais pas" },
    s1Kop: "Où est-ce humide ?",
    toestandKop: "Où en est-on maintenant ?",
    waarVraag: "À quel niveau ?",
    waarKop: "À quel niveau est-ce mouillé ?",
    waarHint: "Cochez tout ce qui est mouillé.",
    plekSub: { kelder: "sous le sol", gelijkvloers: "là où vous entrez", verdieping: "là où vous dormez", zolder: "sous le toit" },
    omvangSub: { verdieping: "toutes les pièces de cet étage", meer: "mais pas tout" },
    grootteM2: { klein: "jusqu'à 10 m²", middel: "10–20 m²", groot: "20+ m²" },
    en: "et",
    plekVoorzetsel: { kelder: "dans la", gelijkvloers: "au", verdieping: "à l’", zolder: "dans le" },
    omvangContext: (plekken) => `C’est mouillé ${plekken}.`,
    omvangHint: "Cela nous aide à déterminer le nombre d’appareils nécessaires.",
    of: "ou",
    heleVerdieping: "Toutes les pièces sont mouillées",
    heleVerdiepingSub: "inutile de compter, nous estimons la surface",
    kamersVraag: "Combien de pièces sont mouillées ?",
    zolderVraag: "Quel type de grenier ?",
    zolderSoort: { open: "Grenier ouvert", ingericht: "Grenier aménagé" },
    zolderSub: { open: "rangement, un seul espace", ingericht: "avec pièces et murs" },
    zolderDeel: "Une partie",
    zolderDeelSub: "autour de l'infiltration",
    heleZolder: "Tout le grenier est mouillé",
    heleZolderSub: "mouillé partout",
    natteKamersVraag: "Combien sont mouillées ?",
    zolderKamersVraag: "Combien de pièces compte le grenier ?",
    zolderKamersNoot: "Débarras et salle de bain comptent, le palier non.",
    aanpakKop: "Voici notre approche",
    aanpakDrogers: (n) => `${n} ${n === 1 ? "déshumidificateur" : "déshumidificateurs"}`,
    aanpakVentilatoren: (n) => `${n} ${n === 1 ? "ventilateur" : "ventilateurs"}`,
    aanpakPomp: "d'abord un aspirateur à eau pour l'eau stagnante",
    aanpakSchimmel: "ensuite un traitement anti-moisissures : sécher ne suffit pas à les éliminer",
    aanpakNoot: "À titre indicatif : le technicien détermine sur place le nombre d'appareils.",
    aanpakOpnieuw: "Rejouer",
    kamerWoord: (n) => (n === 1 ? "pièce" : "pièces"),
    m2Vraag: "Quelle est la surface mouillée environ ?",
    m2Samen: "Toutes les pièces mouillées ensemble.",
    m2Uitleg: "Nous avons estimé la surface. Déplacez le curseur si elle est plus grande ou plus petite.",
    m2Geschat: "estimation",
    m2Gezet: "ajusté par vous",
    m2Label: "Surface en m²",
    ijk: { bad: "une salle de bain", bed: "une chambre", zetel: "un séjour", dubbel: "deux séjours" },
    zoGroot: (wat) => `Environ la taille ${wat.startsWith("deux") ? "de " : "d'"}${wat}.`,
    kleiner: (wat) => `Un peu plus petit ${wat.startsWith("deux") ? "que " : "qu'"}${wat}.`,
    groter: (wat) => `Un peu plus grand ${wat.startsWith("deux") ? "que " : "qu'"}${wat}.`,
    heleVerdiepingZin: "Estimé pour un étage entier — ajustez si c'est plus grand ou plus petit.",
    weetNiet: "Vous ne savez pas ? Aucun souci — le technicien mesurera sur place.",
    plekken: { kelder: "Cave", gelijkvloers: "Rez-de-chaussée", verdieping: "Étage", zolder: "Grenier" },
    plekNoot: { overstroming: "Lors d'une inondation, l'eau entre par le bas.", dak: "Avec une fuite de toiture, l'eau entre sous le toit.", bluswater: "L'eau d'extinction entre par les fenêtres, pas dans la cave." },
    omvangVraag: "Quelle surface est mouillée ?",
    omvang: { verdieping: "Tout l'étage", een: "Une pièce", twee: "Deux pièces", meer: "Trois ou plus" },
    grootteVraag: { een: "Quelle taille fait cette pièce ?", meer: "Quelle taille font ces pièces ?" },
    grootte: { klein: "Petite", middel: "Moyenne", groot: "Grande" },
    grootteSub: { klein: "jusqu'à 10 m² · salle de bain", middel: "10–20 m² · chambre", groot: "20+ m² · séjour" },
    natVraag: "Qu'est-ce qui est mouillé ?",
    natOpties: { vloer: "Sol", muren: "Murs", plafond: "Plafond", isolatie: "Sous le sol ou chauffage par le sol" },
    natKort: { vloer: "Sol", muren: "Murs", plafond: "Plafond", isolatie: "Sous le sol" },
    natSub: { vloer: "carrelage, parquet, chape", muren: "plâtre, papier peint", plafond: "taches ou gouttes", isolatie: "isolation, chauffage par le sol" },
    natLead: "Ainsi, nous savons de quels appareils vous avez besoin.",
    natWaar: "Où voyez-vous de l'humidité ?",
    meerdere: "plusieurs choix possibles",
    sindsVraag: "Depuis quand est-ce mouillé ?",
    sindsOpties: { "48u": "< 2 jours", week: "2–7 jours", langer: "Plus longtemps" },
    sindsSub: { "48u": "encore frais", week: "pénètre", langer: "risque de moisissure" },
    schimmel: "Je vois déjà de la moisissure",
    schimmelSub: "taches noires ou vertes",
    snelTip: "Bien d'agir vite : sécher dans les 48 heures évite généralement la moisissure.",
    s2Kop: "Où et quand livrer ?",
    straat: "Rue",
    nr: "N°",
    postcode: "Code postal",
    gemeente: "Commune",
    leveringVraag: "Quand les appareils doivent-ils être là ?",
    leveringOpties: { vandaag: "Aujourd'hui", morgen: "Demain", later: "Plus tard cette semaine" },
    verzekeringVraag: "L'avez-vous déclaré à votre assureur ?",
    verzekeringOpties: { ja: "Oui", nee: "Non", nog_niet: "Pas encore" },
    dossier: "Numéro de dossier (si vous l'avez)",
    rapportNoot: "Vous recevez de notre part un rapport de séchage avec mesures pour votre assureur.",
    stroomVraag: "Y a-t-il du courant dans les pièces humides ?",
    fotosVraag: "Photos des dégâts",
    optioneel: "facultatif",
    fotosKies: "Ajouter des photos",
    fotosGekozen: (n) => `${n} photo${n === 1 ? "" : "s"} choisie${n === 1 ? "" : "s"} · en ajouter`,
    fotosGeweigerd: (namen) => `Non ajouté (trop lourd ou pas une photo) : ${namen}`,
    s3Kop: "Comment vous joindre ?",
    s3Sub: "Nous vous rappelons pour convenir de la livraison.",
    voornaam: "Prénom",
    achternaam: "Nom",
    telefoon: "Téléphone",
    email: "E-mail",
    klantOpties: { particulier: "Particulier", bedrijf: "Entreprise ou syndic" },
    btw: "Numéro de TVA",
    opmerking: "Autre chose à savoir ?",
    terug: "← Retour",
    volgende: "Suivant →",
    verstuur: "Envoyer la demande →",
    bezig: "Envoi…",
    schermVan: (nr, totaal) => `Question ${nr} sur ${totaal}`,
    fout: (tel) => `L'envoi a échoué. Réessayez ou appelez-nous au ${tel}.`,
    klaarKop: (voornaam) => (voornaam ? `Merci, ${voornaam}.` : "Merci."),
    klaarTekst: "Votre demande est bien arrivée. Vous recevez une confirmation dans l'heure, et nous livrons et installons dans les 24 heures.",
    klaarDringend: "L'eau est haute ou continue d'arriver ? Appelez-nous tout de suite.",
    bel: (tel) => `Appeler le ${tel}`,
    naarBegin: "← Retour au début",
  },
  en: {
    s0Kop: "What happened?",
    oorzaken: { lek: "Leak or pipe", overstroming: "Flooding", dak: "Roof or rain", bluswater: "Firefighting water", anders: "Something else" },
    oorzaakSub: { lek: "Bathroom, pipe, boiler", overstroming: "Basement or groundwater", dak: "Through roof or wall", bluswater: "After a fire", anders: "Tell us later on" },
    andersLink: "Something else? →",
    waterStaatVraag: "Is there still standing water?",
    waterStaatSub: { ja: "A puddle or a layer of water", nee: "Vacuumed up or dried" },
    waterStaatTip: "Then we also bring a water vacuum or pump: first the water out, then drying.",
    hersteldVraag: { lek: "Has the leak been fixed?", dak: "Has the roof been repaired?", anders: "Has the cause been fixed?" },
    hersteldTip: "Drying only makes sense once no more water comes in. We're happy to tell you who to call.",
    jaNee: { ja: "Yes", nee: "No" },
    jaNeeWeet: { ja: "Yes", nee: "No", weet_niet: "Not sure" },
    s1Kop: "Where is it wet?",
    toestandKop: "How do things stand now?",
    waarVraag: "On which floor?",
    waarKop: "Which floor is wet?",
    waarHint: "Tick everything that is wet.",
    plekSub: { kelder: "below ground", gelijkvloers: "where you come in", verdieping: "where you sleep", zolder: "under the roof" },
    omvangSub: { verdieping: "all rooms on this floor", meer: "but not all" },
    grootteM2: { klein: "up to 10 m²", middel: "10–20 m²", groot: "20+ m²" },
    en: "and",
    plekVoorzetsel: { kelder: "in the", gelijkvloers: "on the", verdieping: "on the", zolder: "in the" },
    omvangContext: (plekken) => `It is wet ${plekken}.`,
    omvangHint: "This helps us work out how many machines you need.",
    of: "or",
    heleVerdieping: "All rooms are wet",
    heleVerdiepingSub: "no need to count, we estimate the area",
    kamersVraag: "How many rooms are wet?",
    zolderVraag: "What kind of attic?",
    zolderSoort: { open: "Open attic", ingericht: "Converted attic" },
    zolderSub: { open: "storage, one space", ingericht: "with rooms and walls" },
    zolderDeel: "Part of it",
    zolderDeelSub: "around where it comes in",
    heleZolder: "The whole attic is wet",
    heleZolderSub: "wet everywhere",
    natteKamersVraag: "How many of them are wet?",
    zolderKamersVraag: "How many rooms does the attic have?",
    zolderKamersNoot: "Storage and bathroom count, the landing doesn't.",
    aanpakKop: "This is how we tackle it",
    aanpakDrogers: (n) => `${n} ${n === 1 ? "dehumidifier" : "dehumidifiers"}`,
    aanpakVentilatoren: (n) => `${n} ${n === 1 ? "fan" : "fans"}`,
    aanpakPomp: "first a water vacuum for the standing water",
    aanpakSchimmel: "then mould treatment: drying alone does not remove mould",
    aanpakNoot: "For illustration: the technician decides on site how many devices are needed.",
    aanpakOpnieuw: "Play again",
    kamerWoord: (n) => (n === 1 ? "room" : "rooms"),
    m2Vraag: "Roughly how big is the wet area?",
    m2Samen: "All wet rooms together.",
    m2Uitleg: "We have estimated the area. Move the slider if it is bigger or smaller.",
    m2Geschat: "estimate",
    m2Gezet: "adjusted by you",
    m2Label: "Area in m²",
    ijk: { bad: "a bathroom", bed: "a bedroom", zetel: "a living room", dubbel: "two living rooms" },
    zoGroot: (wat) => `About the size of ${wat}.`,
    kleiner: (wat) => `A little smaller than ${wat}.`,
    groter: (wat) => `A little bigger than ${wat}.`,
    heleVerdiepingZin: "Estimated for a whole floor — adjust if it is bigger or smaller.",
    weetNiet: "No idea? No problem — the technician will measure it on site.",
    plekken: { kelder: "Basement", gelijkvloers: "Ground floor", verdieping: "Upper floor", zolder: "Attic" },
    plekNoot: { overstroming: "In a flood, the water comes in from below.", dak: "With a roof leak, the water comes in under the roof.", bluswater: "Firefighting water comes in through the windows, not in the cellar." },
    omvangVraag: "How much is wet?",
    omvang: { verdieping: "Whole floor", een: "One room", twee: "Two rooms", meer: "Three or more" },
    grootteVraag: { een: "How big is that room?", meer: "How big are those rooms?" },
    grootte: { klein: "Small", middel: "Medium", groot: "Large" },
    grootteSub: { klein: "up to 10 m² · bathroom", middel: "10–20 m² · bedroom", groot: "20+ m² · living room" },
    natVraag: "What is wet?",
    natOpties: { vloer: "Floor", muren: "Walls", plafond: "Ceiling", isolatie: "Under the floor or underfloor heating" },
    natKort: { vloer: "Floor", muren: "Walls", plafond: "Ceiling", isolatie: "Under the floor" },
    natSub: { vloer: "tiles, parquet, screed", muren: "plaster, wallpaper", plafond: "stains or drips", isolatie: "insulation, underfloor heating" },
    natLead: "So we know which machines you need.",
    natWaar: "Where do you see damp?",
    meerdere: "choose all that apply",
    sindsVraag: "How long has it been wet?",
    sindsOpties: { "48u": "< 2 days", week: "2–7 days", langer: "Longer" },
    sindsSub: { "48u": "still fresh", week: "soaking in", langer: "mould risk" },
    schimmel: "I can already see mould",
    schimmelSub: "black or green spots",
    snelTip: "Good that you're quick: drying within 48 hours usually prevents mould.",
    s2Kop: "Where and when to deliver?",
    straat: "Street",
    nr: "No.",
    postcode: "Postcode",
    gemeente: "Town",
    leveringVraag: "When do you need the units?",
    leveringOpties: { vandaag: "Today", morgen: "Tomorrow", later: "Later this week" },
    verzekeringVraag: "Have you reported it to your insurer?",
    verzekeringOpties: { ja: "Yes", nee: "No", nog_niet: "Not yet" },
    dossier: "Claim number (if you have it)",
    rapportNoot: "You'll get a drying report with measurements for your insurer from us.",
    stroomVraag: "Is there power in the wet rooms?",
    fotosVraag: "Photos of the damage",
    optioneel: "optional",
    fotosKies: "Add photos",
    fotosGekozen: (n) => `${n} photo${n === 1 ? "" : "s"} chosen · add more`,
    fotosGeweigerd: (namen) => `Not added (too large or not a photo): ${namen}`,
    s3Kop: "How can we reach you?",
    s3Sub: "We'll call you back to arrange the delivery.",
    voornaam: "First name",
    achternaam: "Last name",
    telefoon: "Phone",
    email: "Email",
    klantOpties: { particulier: "Private", bedrijf: "Company or property manager" },
    btw: "VAT number",
    opmerking: "Anything else we should know?",
    terug: "← Back",
    volgende: "Next →",
    verstuur: "Send request →",
    bezig: "Sending…",
    schermVan: (nr, totaal) => `Question ${nr} of ${totaal}`,
    fout: (tel) => `Sending failed. Try again or call us on ${tel}.`,
    klaarKop: (voornaam) => (voornaam ? `Thank you, ${voornaam}.` : "Thank you."),
    klaarTekst: "Your request is in. You'll get confirmation within the hour, and we deliver and install within 24 hours.",
    klaarDringend: "Is the water high or still coming in? Call us right away.",
    bel: (tel) => `Call ${tel}`,
    naarBegin: "← Back to the start",
  },
};
