import DienstVoorbeelden from "@/components/verhuur/DienstVoorbeelden";
import OptieInfo from "@/components/verhuur/OptieInfo";
import { useEffect, useMemo, useRef, useState } from "react";
import { CONTACT } from "@/lib/site";
import { Link, useSearchParams } from "react-router-dom";
import { Head } from "vite-react-ssg";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CrossIcon,
  MailIcon,
} from "@/components/verhuur/icons";
import { catInTaal, productInTaal, packageGalleryAltsInTaal, roleInTaal, specsInTaal } from "@/data/verhuur.fr";
import { formatEuro, useCopy, useKlant, useLokaalPad, useTaal, useToonBedrag, type Copy } from "@/i18n/useTaal";
import { DEPOSIT_GROSS, extraNaarQuery, extraUitQuery, onlineKorting, toegangNaarQuery, toegangUitQuery } from "@/lib/booking";
import { droogdoelNaarQuery, droogdoelUitQuery } from "@/lib/droogdoel";
import {
  GRATIS_TOT_KM,
  LAAGSTE_TARIEF,
  leverzoneNaarQuery,
  leverzoneUitQuery,
  transportTarief,
} from "@/lib/levering";
import {
  allItems,
  configToQuery,
  dryingDays,
  configPrice,
  configWeeks,
  parseConfig,
  packageImage,
  totalAirflow,
  totalCapacity,
} from "@/lib/verhuur";
import { droogplan, invoerUitPakketconfig } from "@/lib/droogplan";
import { breadcrumbSchema } from "@/lib/schema";
import { FUNNEL_STEP_PAKKET, pakketDetail } from "@/lib/funnel";
import { useFunnelMeting } from "@/hooks/useFunnelMeting";
import "@/styles/verhuur.css";
import "@/styles/verhuur-fixes.css";

type Usp = [vet: string, rest: string];
type Kaart = [titel: string, tekst: string];

interface PakketCopy {
  title: string;
  description: string;
  home: string;
  crumbDroging: string;
  crumbPakket: string;
  chip: string;
  h1: string;
  kop: (dagen: number) => string;
  opGoogle: (aantal: number) => string;
  googleRating: string;
  rijOnline: string;
  rijInstallatie: (voorschot: string) => string;
  opBron: (bron: string) => string;
  afbeelding: (n: number) => string;
  vorige: string;
  volgende: string;
  vergroot: string;
  sluit: string;
  nuOnline: string;
  bespaar: (bedrag: string) => string;
  bijInstallatie: string;
  voorschot: (bedrag: string) => string;
  verder: string;
  voordeligst: string;
  kiesBetaal: string;
  boekOnline: string;
  prijsLabel: string;
  onlineRegel: (bedrag: string) => string;
  installatieOok: string;
  verderPakket: string;
  berekeningKlaar: string;
  idealeKop: string;
  totM2: (m2: string) => string;
  oppervlakte: string;
  dagen: (n: number) => string;
  droogtijd: string;
  toepassing: string;
  toepassingNaam: Record<string, string>;
  toestellenTotaal: (n: number) => string;
  soort: { drogers: (n: number) => string; ventilatoren: (n: number) => string; kachels: (n: number) => string };
  inbegrepenLijst: string[];
  voordeelOnline: (bedrag: string) => string;
  mailLink: string;
  mailPlaceholder: string;
  mailVerstuur: string;
  mailBezig: string;
  mailVerstuurd: (adres: string) => string;
  mailFout: string;
  geenBetaling: string;
  metOnlineVoordeel: string;
  reserveer: (voorschot: string) => string;
  usps: Usp[];
  avail: string;
  /*
    In dagen, niet in weken: "voor 3 weken" leest als een afronding terwijl de
    termijn exact is, en het droogplan ervoor telt ook in dagen. Zelfde getal,
    dezelfde taal door de hele funnel.
  */
  voor: (weeks: number) => string;
  inbegrepen: string;
  /*
    Eén all-in bedrag, en het label zegt niet dát er transport in zit (keuze
    Brent, 04-12-2026). "Incl. transport" stond het juist uit te lichten als
    eigen post, en dan gaat de bezoeker zich afvragen hoeveel dat dan wel is —
    terwijl de rit gewoon in de prijs verwerkt is en hij niets bijbetaalt.
    Alleen waar we géén vast tarief hebben, staat er een voorbehoud.
  */
  transportOpMaat: string;
  doorgaan: string;
  boek: string;
  uwPakket: string;
  belKop: string;
  belTekst: string;
  belKnop: string;
  belKicker: string;
  pakketIntro: (n: number) => string;
  soortEnkel: Record<"small" | "medium" | "axiaal" | "kachel", string>;
  doel: Record<"small" | "medium" | "axiaal" | "kachel", string>;
  inbegrepenToestellen: string;
  spxAfvoer: string;
  spxToestellen: string;
  spxDagen: string;
  infoToestel: (naam: string) => string;
  sluiten: string;
  alleSpecs: string;
  inUwPakket: (q: number) => string;
  incH: string;
  incSpan: string;
  incP: string;
  inc: Kaart[];
  rbChip: string;
  /** Eén korte zin per pijler voor de kaarten; `rb` houdt de lange uitleg. */
  rbKort: [string, string, string];
  rbH: string;
  rbP: string;
  rb: Kaart[];
  stats: [string, string][];
  watInbegrepen: string;
  hulp: string;
}

const COPY = {
  nl: {
    title: "Uw droogpakket: toestellen, droogtijd en prijs | Vernast",
    description:
      "Droogpakket op maat van uw woning: de juiste bouwdrogers, ventilatoren en kachels, met verwachte droogtijd en totaalprijs, geleverd binnen 24 uur.",
    home: "Home",
    crumbDroging: "Bouwdroging",
    crumbPakket: "Uw droogpakket",
    chip: "Alles in één Droogservice",
    h1: "Volledig droogpakket",
    kop: (d) => `Uw woning droog in ${d} dagen`,
    opGoogle: (n) => `op Google · ${n} reviews`,
    googleRating: "Google-beoordeling",
    rijOnline: "Volledig bedrag nu",
    rijInstallatie: (v) => `Reserveer nu voor ${v}, rest bij plaatsing`,
    opBron: (b) => `op ${b}`,
    afbeelding: (n) => `Afbeelding ${n}`,
    vorige: "Vorige foto",
    volgende: "Volgende foto",
    vergroot: "Foto vergroten",
    sluit: "Sluiten",
    nuOnline: "Nu online betalen",
    bespaar: (b) => `Bespaar ${b}`,
    bijInstallatie: "Betalen bij installatie",
    voorschot: (b) => `Reserveer voor ${b}`,
    verder: "Doorgaan",
    voordeligst: "Voordeligst",
    kiesBetaal: "Kies hoe u betaalt",
    boekOnline: "Boek nu",
    prijsLabel: "Totale pakketprijs",
    onlineRegel: (b) => `${b} bij volledige online betaling`,
    installatieOok: "Ook betalen bij installatie mogelijk.",
    verderPakket: "Verder met dit pakket",
    berekeningKlaar: "Berekening voltooid",
    idealeKop: "Uw ideale droogpakket",
    totM2: (m2) => `${m2}\u00a0m²`,
    oppervlakte: "Oppervlakte",
    dagen: (n) => `${n} dagen`,
    droogtijd: "Droogtijd",
    toepassing: "Toepassing",
    toepassingNaam: { pleister: "Pleisterwerk", chape: "Chape", beide: "Chape + pleister", waterschade: "Waterschade" },
    toestellenTotaal: (n) => `${n} toestellen`,
    soort: {
      drogers: (n: number): string => (n === 1 ? "bouwdroger" : "bouwdrogers"),
      ventilatoren: (n: number): string => (n === 1 ? "ventilator" : "ventilatoren"),
      kachels: (n: number): string => (n === 1 ? "kachel" : "kachels"),
    },
    inbegrepenLijst: [
      "Levering, installatie en ophaling inbegrepen",
      "100% drooggarantie volgens de voorwaarden",
      "Professionele begeleiding",
    ],
    voordeelOnline: (b) => `${b} voordeel bij volledige online betaling`,
    mailLink: "Ontvang mijn pakket per e-mail",
    mailPlaceholder: "Uw e-mailadres",
    mailVerstuur: "Versturen",
    mailBezig: "Bezig…",
    mailVerstuurd: (a) => `Verstuurd naar ${a}. Kijk ook even in uw spam.`,
    mailFout: "Versturen lukte niet. Probeer opnieuw of bel 03 689 90 65.",
    geenBetaling: "Vrijblijvend verder · nog geen betaling",
    metOnlineVoordeel: "met online betaalvoordeel",
    reserveer: (v) => `Reserveer nu ${v}`,
    usps: [
      ["Gratis levering en plaatsing", ` binnen ${GRATIS_TOT_KM} km van Aartselaar`],
      // Dezelfde garantie als op /drooggarantie, daar staan de voorwaarden.
      ["100% drooggarantie", ""],
      ["Vochtmeting vóór en na", ", zwart op wit"],
      ["Verlengen of vroeger stoppen", " met één klik"],
    ],
    /*
      "Levering binnen 24 uur" stond hier voor elk adres, van Boom tot Aarlen.
      Direct beschikbaar gaat over voorraad en klopt overal; wanneer wij rijden
      hangt aan de postcode.
    */
    avail: "Direct beschikbaar · u kiest zelf uw leverdag",
    voor: (weeks) => `voor ${weeks * 7} dagen`,
    inbegrepen: "alles inbegrepen",
    transportOpMaat: "alles inbegrepen · transport op maat",
    doorgaan: "Boek dit pakket",
    boek: "Boeken",
    uwPakket: "Uw pakket",
    belKop: "Vragen? Wij helpen u graag telefonisch verder.",
    belTekst: "Een technieker van onze dienst denkt met u mee over de toestellen, de levering en de planning op uw werf.",
    belKnop: "Bel ons direct",
    belKicker: "Klantenservice",
    pakketIntro: (n) =>
      `${n} professionele toestellen die samenwerken: drogen, lucht in beweging houden en verwarmen. Tik op i voor de technische fiche.`,
    soortEnkel: { small: "Bouwdroger", medium: "Bouwdroger", axiaal: "Ventilator", kachel: "Kachel" },
    doel: {
      small: "haalt het vocht uit de lucht",
      medium: "extra droogkracht voor grote volumes",
      axiaal: "brengt droge lucht tot tegen muur en vloer",
      kachel: "houdt de ruimte warm genoeg om te drogen",
    },
    inbegrepenToestellen: "Inbegrepen toestellen",
    spxAfvoer: "liter water uit de lucht per dag",
    spxToestellen: "Toestellen in uw pakket",
    spxDagen: "Dagen verwachte droogtijd",
    infoToestel: (n) => `Meer over ${n}`,
    sluiten: "Sluiten",
    alleSpecs: "Alle specificaties",
    inUwPakket: (q) => `${q}× in uw pakket`,
    incH: "Alles inbegrepen in de prijs",
    incSpan: "Zonder meerkost",
    incP: "De huurprijs is een alles-in-prijs. Dit zit standaard bij elk pakket, zonder dat u er iets voor moet aanvragen.",
    inc: [
      [
        "Vochtmeting bij levering en ophaling",
        "Onze technicus meet bij plaatsing de vochtwaarden van chape, pleisterwerk en lucht, en meet opnieuw bij ophaling. Zo weet u zwart op wit dat de ruimte droog is voor u afwerkt. Altijd inbegrepen, een ondertekend meetrapport voor uw verzekeraar of dossier kunt u optioneel bijnemen.",
      ],
      [
        "Levering en ophaling op uw dag",
        `Wij brengen alle toestellen naar de werf in het gekozen tijdslot en halen ze weer op zodra de droging klaar is. Binnen ${GRATIS_TOT_KM} km van ons magazijn in Aartselaar zit dat in de pakketprijs; daarbuiten komt er een transportvergoeding bij vanaf € ${LAAGSTE_TARIEF} excl. btw voor de heenrit en de ophaling samen. U geeft uw postcode op bij de eerste vraag van de simulator, en ziet het exacte bedrag vanaf dan overal meegerekend.`,
      ],
      [
        "Plaatsing en afstelling",
        "Elk toestel komt op de juiste positie, de condensafvoer wordt aangesloten en de streefvochtigheid ingesteld. U hoeft niets te sjouwen of te programmeren.",
      ],
      [
        "Uitleg ter plaatse en helpdesk",
        "De technicus legt uit hoe de toestellen werken en welke streefwaarde u mag verwachten. Tijdens de volledige huurperiode zijn onze vochtexperts telefonisch bereikbaar.",
      ],
      [
        "Verlengen of vroeger stoppen",
        "Duurt de droging langer, dan verlengt u online met één klik. Bent u vroeger klaar, dan stopt u de huur en betaalt u enkel de dagen die u effectief gebruikt hebt.",
      ],
    ],
    rbChip: "Waarom een pakket werkt",
    rbKort: ["Bouwdrogers halen het vocht uit de lucht.", "Ventilatoren houden de lucht in beweging.", "Kachels houden de ruimte warm genoeg om te drogen."],
    rbH: "Drogen is capaciteit, circulatie én temperatuur.",
    rbP: "Ontbreekt er één van de drie, dan loopt de droogtijd op, of stopt het proces zelfs helemaal. Daarom stellen wij complete pakketten samen in plaats van losse toestellen te verhuren.",
    rb: [
      [
        "Capaciteit",
        "De bouwdrogers bepalen hoeveel liter vocht er per dag uit de lucht kan. Wij dimensioneren op uw werkelijke volume, niet te klein, niet te groot.",
      ],
      [
        "Circulatie",
        "Zonder luchtbeweging vormt zich een verzadigd laagje tegen chape en muur, daar stopt de droging. De ventilatoren doorbreken dat en winnen dagen.",
      ],
      [
        "Temperatuur",
        "Onder 15 °C neemt lucht nauwelijks vocht op. De kachel brengt koude ruimtes op werkingstemperatuur, zodat de drogers op volle kracht werken.",
      ],
    ],
    stats: [
      ["60 %", "sneller droog dan natuurlijke droging"],
      ["48 u", "voor schimmel begint te groeien, snel starten loont"],
      ["≤ 2 %", "restvocht vereist voor u mag afwerken"],
      ["24 u", "geleverd, geplaatst en afgesteld"],
    ],
    watInbegrepen: "Wat is inbegrepen?",
    hulp: "Hulp nodig? Bel ons",
  },
  fr: {
    title: "Votre pack de séchage : appareils, durée et prix | Vernast",
    description:
      "Pack de séchage sur mesure pour votre habitation : les bons déshumidificateurs, ventilateurs et chauffages, avec durée de séchage prévue et prix total, livré sous 24 heures.",
    home: "Accueil",
    crumbDroging: "Séchage de chantier",
    crumbPakket: "Votre pack de séchage",
    chip: "Service de séchage tout compris",
    h1: "Pack de séchage complet",
    kop: (d) => `Votre habitation sèche en ${d} jours`,
    opGoogle: (n) => `sur Google · ${n} avis`,
    googleRating: "Note Google",
    rijOnline: "Montant total maintenant",
    rijInstallatie: (v) => `Réservez maintenant pour ${v}, le reste à l'installation`,
    opBron: (b) => `sur ${b}`,
    afbeelding: (n) => `Image ${n}`,
    vorige: "Photo précédente",
    volgende: "Photo suivante",
    vergroot: "Agrandir la photo",
    sluit: "Fermer",
    nuOnline: "Payer en ligne maintenant",
    bespaar: (b) => `Économisez ${b}`,
    bijInstallatie: "Payer à l'installation",
    voorschot: (b) => `Réservez pour ${b}`,
    verder: "Continuer",
    voordeligst: "Le plus avantageux",
    kiesBetaal: "Choisissez comment payer",
    boekOnline: "Réserver maintenant",
    prijsLabel: "Prix total du pack",
    onlineRegel: (b) => `${b} en payant entièrement en ligne`,
    installatieOok: "Paiement à l'installation également possible.",
    verderPakket: "Continuer avec ce pack",
    berekeningKlaar: "Calcul terminé",
    idealeKop: "Votre pack de séchage idéal",
    totM2: (m2) => `${m2}\u00a0m²`,
    oppervlakte: "Surface",
    dagen: (n) => `${n} jours`,
    droogtijd: "Séchage",
    toepassing: "Application",
    toepassingNaam: { pleister: "Plafonnage", chape: "Chape", beide: "Chape + plafonnage", waterschade: "Dégât des eaux" },
    toestellenTotaal: (n) => `${n} appareils`,
    soort: {
      drogers: (n: number): string => (n === 1 ? "déshumidificateur" : "déshumidificateurs"),
      ventilatoren: (n: number): string => (n === 1 ? "ventilateur" : "ventilateurs"),
      kachels: (n: number): string => (n === 1 ? "chauffage" : "chauffages"),
    },
    inbegrepenLijst: [
      "Livraison, installation et enlèvement inclus",
      "Garantie de séchage 100 % selon les conditions",
      "Accompagnement professionnel",
    ],
    voordeelOnline: (b) => `${b} d'avantage en payant entièrement en ligne`,
    mailLink: "Recevoir mon pack par e-mail",
    mailPlaceholder: "Votre adresse e-mail",
    mailVerstuur: "Envoyer",
    mailBezig: "Envoi…",
    mailVerstuurd: (a) => `Envoyé à ${a}. Vérifiez aussi vos spams.`,
    mailFout: "L'envoi a échoué. Réessayez ou appelez le 03 689 90 65.",
    geenBetaling: "Sans engagement · aucun paiement maintenant",
    metOnlineVoordeel: "avec l'avantage du paiement en ligne",
    reserveer: (v) => `Réserver maintenant ${v}`,
    usps: [
      ["Livraison et installation gratuites", ` dans un rayon de ${GRATIS_TOT_KM} km d'Aartselaar`],
      ["100 % sec garanti", ""],
      ["Mesure d'humidité avant et après", ", noir sur blanc"],
      ["Prolonger ou arrêter plus tôt", " en un clic"],
    ],
    avail: "Disponible immédiatement · vous choisissez le jour",
    voor: (weeks) => `pour ${weeks * 7} jours`,
    inbegrepen: "tout compris",
    transportOpMaat: "tout compris · transport sur mesure",
    doorgaan: "Réserver ce pack",
    boek: "Réserver",
    uwPakket: "Votre pack",
    belKop: "Des questions ? Nous vous aidons volontiers par téléphone.",
    belTekst: "Un doute sur le pack ou la livraison ? Notre service technique vous conseille, en semaine de 8 h à 17 h.",
    belKnop: "Appelez-nous",
    belKicker: "Service client",
    pakketIntro: (n) =>
      `${n} appareils professionnels qui travaillent ensemble : sécher, faire circuler l'air et chauffer. Touchez i pour la fiche technique.`,
    soortEnkel: { small: "Déshumidificateur", medium: "Déshumidificateur", axiaal: "Ventilateur", kachel: "Chauffage" },
    doel: {
      small: "retire l'humidité de l'air",
      medium: "puissance en plus pour les grands volumes",
      axiaal: "amène l'air sec contre murs et sols",
      kachel: "garde la pièce assez chaude pour sécher",
    },
    inbegrepenToestellen: "Appareils inclus",
    spxAfvoer: "litres d'eau retirés de l'air par jour",
    spxToestellen: "Appareils dans votre pack",
    spxDagen: "Jours de séchage prévus",
    infoToestel: (n) => `En savoir plus sur ${n}`,
    sluiten: "Fermer",
    alleSpecs: "Toutes les caractéristiques",
    inUwPakket: (q) => `${q}× dans votre pack`,
    incH: "Tout est inclus dans le prix",
    incSpan: "Sans supplément",
    incP: "Le prix de location est un prix tout compris. Tout ceci est inclus d'office dans chaque pack, sans que vous deviez le demander.",
    inc: [
      [
        "Mesure d'humidité gratuite à la livraison et à la reprise",
        "Lors du placement, notre technicien mesure l'humidité de la chape, du plafonnage et de l'air, puis il mesure à nouveau à la reprise. Vous savez ainsi noir sur blanc que la pièce est sèche avant la finition. Toujours compris ; un rapport de mesure signé pour votre assureur ou votre dossier est disponible en option.",
      ],
      [
        "Livraison, placement et reprise, le jour que vous choisissez",
        `Nous apportons tous les appareils sur le chantier dans le créneau choisi et les reprenons dès que le séchage est terminé. Dans un rayon de ${GRATIS_TOT_KM} km de notre entrepôt à Aartselaar, c'est compris dans le prix du pack ; au-delà s'ajoute une indemnité de transport à partir de ${LAAGSTE_TARIEF} € HTVA pour l'aller et la reprise ensemble. Vous indiquez votre code postal à la première question du simulateur et voyez dès lors le montant exact partout inclus.`,
      ],
      [
        "Placement, raccordement et réglage",
        "Chaque appareil est placé au bon endroit, l'évacuation des condensats est raccordée et l'humidité visée est réglée. Vous n'avez rien à porter ni à programmer.",
      ],
      [
        "Explications sur place et assistance joignable",
        "Le technicien vous explique le fonctionnement des appareils et la valeur cible à laquelle vous pouvez vous attendre. Pendant toute la période de location, nos experts en humidité sont joignables par téléphone.",
      ],
      [
        "Prolonger ou arrêter plus tôt en toute souplesse",
        "Le séchage prend plus de temps ? Vous prolongez en ligne en un clic. Vous avez terminé plus tôt ? Vous arrêtez la location et ne payez que les jours réellement utilisés.",
      ],
    ],
    rbChip: "Pourquoi un pack fonctionne",
    rbKort: ["Les déshumidificateurs retirent l’humidité de l’air.", "Les ventilateurs gardent l’air en mouvement.", "Les chauffages gardent la pièce assez chaude pour sécher."],
    rbH: "Sécher, c'est capacité, circulation et température.",
    rbP: "S'il manque l'une des trois, le temps de séchage s'allonge, voire le processus s'arrête complètement. C'est pourquoi nous composons des packs complets au lieu de louer des appareils séparés.",
    rb: [
      [
        "Capacité",
        "Les déshumidificateurs déterminent combien de litres d'humidité peuvent être retirés de l'air chaque jour. Nous dimensionnons selon votre volume réel, ni trop petit, ni trop grand.",
      ],
      [
        "Circulation",
        "Sans mouvement d'air, une fine couche saturée se forme contre la chape et le mur, et le séchage s'y arrête. Les ventilateurs la brisent et font gagner des jours.",
      ],
      [
        "Température",
        "Sous 15 °C, l'air n'absorbe presque pas d'humidité. Le chauffage amène les pièces froides à température de fonctionnement, pour que les déshumidificateurs travaillent à pleine puissance.",
      ],
    ],
    stats: [
      ["60 %", "plus rapide que le séchage naturel"],
      ["48 h", "avant que les moisissures commencent à se développer : démarrer vite, ça paie"],
      ["≤ 2 %", "d'humidité résiduelle requise avant la finition"],
      ["24 h", "livré, placé et réglé"],
    ],
    watInbegrepen: "Qu'est-ce qui est compris ?",
    hulp: "Besoin d'aide ? Appelez-nous",
  },
  en: {
    title: "Your drying package: units, drying time and price | Vernast",
    description:
      "A drying package tailored to your home: the right construction dehumidifiers, fans and heaters, with expected drying time and total price, delivered within 24 hours.",
    home: "Home",
    crumbDroging: "Construction drying",
    crumbPakket: "Your drying package",
    chip: "All-in-one drying service",
    h1: "Complete drying package",
    kop: (d) => `Your home dry in ${d} days`,
    opGoogle: (n) => `on Google · ${n} reviews`,
    googleRating: "Google Rating",
    rijOnline: "Full amount now",
    rijInstallatie: (v) => `Reserve now for ${v}, the rest at installation`,
    opBron: (b) => `on ${b}`,
    afbeelding: (n) => `Image ${n}`,
    vorige: "Previous photo",
    volgende: "Next photo",
    vergroot: "Enlarge photo",
    sluit: "Close",
    nuOnline: "Pay online now",
    bespaar: (b) => `Save ${b}`,
    bijInstallatie: "Pay at installation",
    voorschot: (b) => `Reserve for ${b}`,
    verder: "Continue",
    voordeligst: "Best value",
    kiesBetaal: "Choose how to pay",
    boekOnline: "Book now",
    prijsLabel: "Total package price",
    onlineRegel: (b) => `${b} when paying in full online`,
    installatieOok: "Paying at installation is also possible.",
    verderPakket: "Continue with this package",
    berekeningKlaar: "Calculation complete",
    idealeKop: "Your ideal drying package",
    totM2: (m2) => `${m2}\u00a0m²`,
    oppervlakte: "Floor area",
    dagen: (n) => `${n} days`,
    droogtijd: "Drying time",
    toepassing: "Application",
    toepassingNaam: { pleister: "Plaster", chape: "Screed", beide: "Screed + plaster", waterschade: "Water damage" },
    toestellenTotaal: (n) => `${n} units`,
    soort: {
      drogers: (n: number): string => (n === 1 ? "dehumidifier" : "dehumidifiers"),
      ventilatoren: (n: number): string => (n === 1 ? "fan" : "fans"),
      kachels: (n: number): string => (n === 1 ? "heater" : "heaters"),
    },
    inbegrepenLijst: [
      "Delivery, installation and collection included",
      "100% drying guarantee under the terms",
      "Professional guidance",
    ],
    voordeelOnline: (b) => `${b} saving when paying in full online`,
    mailLink: "Email me my package",
    mailPlaceholder: "Your email address",
    mailVerstuur: "Send",
    mailBezig: "Sending…",
    mailVerstuurd: (a) => `Sent to ${a}. Check your spam folder too.`,
    mailFout: "Sending failed. Try again or call +32 3 689 90 65.",
    geenBetaling: "No obligation · no payment yet",
    metOnlineVoordeel: "with the online payment discount",
    reserveer: (v) => `Reserve now ${v}`,
    usps: [
      ["Free delivery and setup", ` within ${GRATIS_TOT_KM} km of Aartselaar`],
      ["100% dry guaranteed", ""],
      ["Moisture reading before and after", ", in black and white"],
      ["Extend or stop early", " with one click"],
    ],
    avail: "Available now · you choose the delivery day",
    voor: (weeks) => `for ${weeks * 7} days`,
    inbegrepen: "all included",
    transportOpMaat: "all included · transport quoted separately",
    doorgaan: "Book this package",
    boek: "Book",
    uwPakket: "Your package",
    belKop: "Questions? We are happy to help you by phone.",
    belTekst: "Unsure about the package or the delivery? Our technical team is happy to help, weekdays 8:00 to 17:00.",
    belKnop: "Call us now",
    belKicker: "Customer service",
    pakketIntro: (n) =>
      `${n} professional units working together: drying, moving the air and heating. Tap i for the technical sheet.`,
    soortEnkel: { small: "Dehumidifier", medium: "Dehumidifier", axiaal: "Fan", kachel: "Heater" },
    doel: {
      small: "pulls the moisture out of the air",
      medium: "extra drying power for large volumes",
      axiaal: "pushes dry air against walls and floors",
      kachel: "keeps the room warm enough to dry",
    },
    inbegrepenToestellen: "Included units",
    spxAfvoer: "litres of water out of the air per day",
    spxToestellen: "Units in your package",
    spxDagen: "Days expected drying time",
    infoToestel: (n) => `More about ${n}`,
    sluiten: "Close",
    alleSpecs: "All specifications",
    inUwPakket: (q) => `${q}× in your package`,
    incH: "Everything included in the price",
    incSpan: "At no extra cost",
    incP: "The hire price is an all-in price. All of this comes as standard with every package, without you having to ask for it.",
    inc: [
      [
        "Free moisture reading at delivery and collection",
        "When setting up, our technician measures the moisture levels of the screed, plaster and air, and measures again at collection. That way you know in black and white that the room is dry before you finish it. Always included; a signed measurement report for your insurer or file is available as an option.",
      ],
      [
        "Delivery, placement and collection, on the day you choose",
        `We bring all the units to the site in the time slot you choose and collect them again as soon as the drying is done. Within ${GRATIS_TOT_KM} km of our warehouse in Aartselaar that is included in the package price; beyond it a transport charge applies from €${LAAGSTE_TARIEF} excl. VAT for the outbound trip and the collection together. You give your postcode at the simulator's first question and see the exact amount included everywhere from then on.`,
      ],
      [
        "Positioning, connection and adjustment",
        "Every unit goes in the right position, the condensate drain is connected and the target humidity is set. You don't have to carry or programme anything.",
      ],
      [
        "On-site explanation and a helpdesk you can reach",
        "The technician explains how the units work and what target value you can expect. Throughout the hire period, our moisture experts are available by phone.",
      ],
      [
        "Extend or stop early, flexibly",
        "If the drying takes longer, you extend online with one click. If you're done sooner, you stop the hire and only pay for the days you actually used.",
      ],
    ],
    rbChip: "Why a package works",
    rbKort: ["Dehumidifiers pull the moisture out of the air.", "Fans keep the air moving.", "Heaters keep the room warm enough to dry."],
    rbH: "Drying is capacity, circulation and temperature.",
    rbP: "If one of the three is missing, the drying time goes up, or the process even stops altogether. That's why we put together complete packages instead of hiring out individual units.",
    rb: [
      [
        "Capacity",
        "The construction dehumidifiers determine how many litres of moisture can be taken out of the air each day. We size to your actual volume, not too small, not too big.",
      ],
      [
        "Circulation",
        "Without air movement, a saturated layer forms against the screed and walls, and that's where the drying stops. The fans break it up and win you days.",
      ],
      [
        "Temperature",
        "Below 15 °C, air barely absorbs any moisture. The heater brings cold rooms up to working temperature, so the dehumidifiers run at full power.",
      ],
    ],
    stats: [
      ["60%", "faster drying than natural drying"],
      ["48 h", "before mould starts to grow, so starting quickly pays off"],
      ["≤ 2%", "residual moisture required before you can finish"],
      ["24 h", "delivered, positioned and adjusted"],
    ],
    watInbegrepen: "What's included?",
    hulp: "Need help? Call us",
  },
} satisfies Copy<PakketCopy>;


const VerhuurPakketPage = () => {
  const t = useCopy(COPY);
  const taal = useTaal();
  const lp = useLokaalPad();
  const toon = useToonBedrag();
  const klant = useKlant();
  const CAT = catInTaal(taal);
  const ROLE = roleInTaal(taal);
  const SPECS = specsInTaal(taal);
  const [searchParams] = useSearchParams();
  const config = useMemo(() => parseConfig(searchParams), [searchParams]);

  // Extra toestellen uit de droogsimulator (bv. een droger extra bij "snel"):
  // ze tellen hier mee in prijs en lijst, en gaan door naar de boeking.
  const extra = useMemo(() => extraUitQuery(searchParams), [searchParams]);
  const items = useMemo(() => allItems(config, extra), [config, extra]);
  const productSleutels = { small: "ttk170", medium: "ttk350", axiaal: "ttv4500", kachel: "teddh30" };
  // Dezelfde actuele productfoto in de galerij en beide toestellijsten.
  const toestelBeeld = (key: keyof typeof productSleutels) => {
    const toestel = productInTaal(productSleutels[key], taal);
    return { src: toestel?.img[0] ?? CAT[key].img, alt: toestel?.imgAlt[0] ?? CAT[key].name };
  };
  const gekozen = items.filter(item => item.q > 0);
  const toestelFotos = gekozen.map(item => toestelBeeld(item.k));
  const drogers = gekozen.filter(item => item.k === "small" || item.k === "medium");
  // Eerst een werfsituatie per inbegrepen droger, daarna een extra vooraanzicht.
  const extraFotos = [/werf-keuken/, /vooraanzicht/].flatMap(patroon =>
    drogers.flatMap(item => {
      const toestel = productInTaal(productSleutels[item.k], taal);
      const index = toestel?.img.findIndex(src => patroon.test(src)) ?? -1;
      return index >= 0 ? [{ src: toestel.img[index], alt: toestel.imgAlt[index] ?? CAT[item.k].name }] : [];
    }),
  );
  const pakketBeeld = packageImage(config, items);
  const pakketAlt = packageGalleryAltsInTaal(config, items, [pakketBeeld], taal)[0];
  // Maximaal acht foto's; de miniaturen blijven vier per rij en behouden hun formaat.
  const productFotos = [{ src: pakketBeeld, alt: pakketAlt }, ...toestelFotos, ...extraFotos]
    .filter((foto, index, fotos) => fotos.findIndex(ander => ander.src === foto.src) === index)
    .slice(0, 8);
  const gallery = productFotos.map((foto) => foto.src);
  const galleryAlts = productFotos.map((foto) => foto.alt);
  const lead = gallery[0];

  const [shot, setShot] = useState(0);
  // Rondlopend: na de laatste foto weer de eerste, zodat "verder" nooit doodloopt.
  const blader = (stap: number) => setShot((nu) => (nu + stap + gallery.length) % gallery.length);
  const veegStart = useRef<number | null>(null);
  // Na een veeg vuurt de browser nog een klik af; die mag de popup niet openen.
  const geveegd = useRef(false);
  const [groot, setGroot] = useState(false);
  // Op gsm past niet elke miniatuur op de rij: wie met de pijltjes bladert,
  // ziet de gekozen foto anders uit de strook verdwijnen.
  const miniRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const strook = miniRef.current;
    const gekozen = strook?.children[shot] as HTMLElement | undefined;
    if (!strook || !gekozen) return;
    strook.scrollTo({ left: gekozen.offsetLeft - strook.clientWidth / 2 + gekozen.clientWidth / 2, behavior: "smooth" });
  }, [shot]);
  useEffect(() => {
    if (!groot) return;
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGroot(false);
      else if (e.key === "ArrowLeft") blader(-1);
      else if (e.key === "ArrowRight") blader(1);
    };
    const vorigeOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", toets);
    return () => {
      document.body.style.overflow = vorigeOverflow;
      window.removeEventListener("keydown", toets);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- blader leest alleen gallery.length
  }, [groot]);
  const jumpRef = useRef<HTMLDivElement>(null);
  const [toonBalk, setToonBalk] = useState(false);
  useEffect(() => {
    /*
      Alleen tonen als de knop bóven het scherm verdwenen is, niet als hij er
      nog onder moet komen. Met een scrollluisteraar i.p.v. een
      IntersectionObserver op `jumpRef` (07-12-2026): die observer hing aan het
      element van de eerste render; werd de prijskaart daarna opnieuw
      opgebouwd, dan keek hij naar een los element en verscheen de balk nooit.
    */
    const kijk = () => {
      const knop = jumpRef.current;
      setToonBalk(!!knop && knop.getBoundingClientRect().bottom < 0);
    };
    kijk();
    window.addEventListener("scroll", kijk, { passive: true });
    window.addEventListener("resize", kijk);
    return () => {
      window.removeEventListener("scroll", kijk);
      window.removeEventListener("resize", kijk);
    };
  }, []);

  const cap = totalCapacity(items);
  const air = totalAirflow(items);
  /*
    Twee verschillende dingen, die hier jarenlang één getal waren.

    `dryingDays()` geeft de huurtermijn van het pakket: die komt uit een
    diktetabel (5 cm → 2 weken, 6 → 3, 7 → 4) en beweegt niet mee met de
    oppervlakte, waardoor 100 en 300 m² allebei 21 dagen kregen. Dat getal stond
    onder het label "Droogtijd" — en dat is het niet. Tegen de eigen bronnen van
    het droogplan is het ook niet vol te houden: de CFA-richtlijn geeft 50 dagen
    bij 5 cm waar Vernast er 27 rekent.

    De droogtijd komt nu uit `src/lib/droogplan`, dat rekent met het water dat
    werkelijk in de laag zit. De huurtermijn blijft wat de shop verkoopt; loopt
    de droging langer, dan verlengt de klant online — dat stond er al.

    Waterschade kent de kern niet (daar ligt geen verse laag maar opgenomen
    water), dus daar blijft de catalogustermijn staan.
  */
  const days = dryingDays(config);
  const berekend = useMemo(() => {
    const invoer = invoerUitPakketconfig(config);
    return invoer ? droogplan(invoer) : null;
  }, [config]);
  const droogdagen = berekend?.voorstel?.droogdagen ?? days;
  /*
    De huurtermijn komt uit het pakket, niet uit de querystring: de shop verkoopt
    elk pakket voor één termijn en leidt die af uit de materiaaldikte. Stond hier
    nog `config.weeks`, dan toonde een pakket van vier weken de prijs van twee.
  */
  const weeks = configWeeks(config);
  /*
    De werf is al bekend: de simulator vraagt de postcode vóór alle andere
    vragen en geeft hem door als `&land=&pc=`. Daarmee hoort de rit hier in het
    bedrag te staan — stond hij er niet, dan sprong er in de boeking een
    transportvergoeding bij die op deze pagina nog niet bestond, en dat las als
    een meerprijs achteraf. Komt iemand hier zonder postcode (een gedeelde link,
    een zoekresultaat), dan blijft het bedrag wat het was.

    `transportTarief` is dezelfde functie die `booking.ts` gebruikt, dus het
    bedrag hier en het bedrag bij Stripe komen uit één bron. Een `null` betekent
    "prijs op maat": die telt niet mee, want we weten hem nog niet.
  */
  const leverzone = useMemo(() => leverzoneUitQuery(searchParams), [searchParams]);
  const transport = leverzone ? transportTarief(leverzone.zone) : null;
  const total = configPrice(config, items) + (transport ?? 0);
  const transportOpMaat = Boolean(leverzone) && transport === null;
  // De toegang uit de simulator reist mee, zodat de boeking ze niet opnieuw vraagt.
  const toegang = toegangUitQuery(searchParams);
  const bookingHref = `${lp("/verhuur/boeking")}?${configToQuery(config)}${extraNaarQuery(extra)}${leverzoneNaarQuery(leverzone?.land ?? null, leverzone?.postcode ?? null)}${toegangNaarQuery(toegang)}${droogdoelNaarQuery(droogdoelUitQuery(searchParams))}`;
  /*
    Twee prijzen, zoals de boeking ze ook aanbiedt: volledig online met korting,
    of een vast voorschot nu en de rest bij de installatie. Stond hier alleen de
    volle prijs, dan zag de klant de korting pas in de checkout — en wie ze niet
    zag, koos ze ook niet. De korting komt uit `onlineKorting`, dezelfde functie
    die het bedrag voor Stripe uitrekent. De besparing is het verschil van de
    twee getoonde bedragen, zodat ze op het scherm altijd op de cent sluit.
  */
  // Vernast › Conversies › Bezoekers: welk pakket en voor hoeveel, ook als er nooit besteld wordt.
  useFunnelMeting({
    step: FUNNEL_STEP_PAKKET,
    stepKey: "Pakket",
    detail: pakketDetail({ size: config.size, wat: config.wat, weken: weeks, prijs: total }),
  });
  const volPrijs = toon(total);
  const onlinePrijs = toon(total - onlineKorting(total, transport ?? 0));
  /*
    Afgerond op hele euro's: "€ 1.131" leest sneller dan "€ 1.131,34" en
    twee prijzen naast elkaar vragen om een snelle vergelijking. Het exacte
    bedrag staat in de boeking en bij Stripe. De besparing is het verschil van
    de twee afgeronde bedragen, anders klopt de rekensom op het scherm niet.
  */
  const rond = (bedrag: number) => formatEuro(Math.round(bedrag), taal, 0);
  const besparing = Math.round(volPrijs.bedrag) - Math.round(onlinePrijs.bedrag);
  /*
    Eerst kiezen, dan één knop — zoals Sixt. Gekozen uit vijf voorstellen
    (05-12-2026): rijen onder elkaar lezen als een lijst met de prijs rechts,
    en dat vergelijkt sneller dan twee kaarten naast elkaar met elk een knop.
    Online staat voorgeselecteerd, net als in de boeking zelf.
  */
  /*
    Geen betaalkeuze meer op de pakketpagina (07-12-2026): de klant komt net
    uit de calculator en wil weten of het pakket past, wat het kost en wanneer
    het kan starten — nog niet hoe hij betaalt. Die keuze staat nu in de
    laatste stap van de boeking. De prijs blijft wel volledig zichtbaar, met
    het voordeel van online betalen erbij.
  */
  const doorHref = bookingHref;
  const [mailOpen, setMailOpen] = useState(false);
  const [mailAdres, setMailAdres] = useState("");
  const [mailStatus, setMailStatus] = useState<"" | "bezig" | "ok" | "fout">("");
  const mailPakket = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMailStatus("bezig");
    const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch("/api/pakket-mail", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          query: `${configToQuery(config)}${extraNaarQuery(extra)}${leverzoneNaarQuery(leverzone?.land ?? null, leverzone?.postcode ?? null)}`,
          email: mailAdres,
          website,
        }),
      });
      setMailStatus(res.ok ? "ok" : "fout");
    } catch {
      setMailStatus("fout");
    }
  };
  const gekozenPrijs = volPrijs;

  return (
    <div className="vh-pkg">
      <PageMeta
        title={t.title}
        description={t.description}
        // Het pakket wordt bepaald door de querystring; die varianten zijn
        // configuratie van dezelfde pagina, geen aparte URL's om te indexeren.
        path={lp("/verhuur/pakket")}
        image={lead}
        ogType="product"
        jsonLd={breadcrumbSchema([
          { name: t.home, path: lp("/") },
          { name: t.crumbDroging, path: lp("/verhuur/simulator") },
          { name: t.crumbPakket, path: lp("/verhuur/pakket") },
        ])}
      />
      <V3Header lightAfter={-1} />

      <section className="phero">
        <div className="shell">
          {/* Het label "Alles in één Droogservice" stond hier boven de foto, maar de pakketfoto draagt dezelfde kop al. */}
          <div className="pgrid">
            <div className="gal">
              <div className="gmain">
                {/* LCP-beeld: eager en met voorrang. Op lazy stond het achteraan in de rij — 9,2 s op mobiel (Lighthouse, 02-11-2026). */}
                <Head>
                  {/* De foto's staan op Supabase Storage: de verbinding daarheen vooraf openen. */}
                  <link rel="preconnect" href="https://zqzrdzpfxqlwrojxsqdl.supabase.co" />
                  <link rel="preload" href={gallery[0]} as="image" fetchPriority="high" />
                </Head>
                <img src={gallery[shot] ?? gallery[0]} alt={galleryAlts[shot] ?? galleryAlts[0]} fetchPriority="high" decoding="async" />
                {/*
                  Geen rij miniaturen meer onder de foto: acht tegels duwden de pagina
                  een scherm lager zonder dat iemand ze nodig had om te boeken. De klant
                  bladert met de pijltjes of veegt op gsm.
                */}
                <button
                  type="button"
                  className="gveeg"
                  aria-label={t.vergroot}
                  onClick={() => {
                    if (geveegd.current) { geveegd.current = false; return; }
                    setGroot(true);
                  }}
                  onTouchStart={(e) => { veegStart.current = e.touches[0].clientX; geveegd.current = false; }}
                  onTouchEnd={(e) => {
                    if (veegStart.current === null) return;
                    const dx = e.changedTouches[0].clientX - veegStart.current;
                    veegStart.current = null;
                    if (Math.abs(dx) > 40) { geveegd.current = true; blader(dx < 0 ? 1 : -1); }
                  }}
                />
              </div>
              {/*
                Pijltjes onder de foto, niet erop: midden op de foto bedekten ze
                toestellen en tekst. Ernaast alle foto's als kleine miniaturen op
                één rij — de oude rij van twee keer vier grote tegels duwde de
                pagina een scherm lager, deze strook is even hoog als de pijltjes.
              */}
              {gallery.length > 1 && (
                <div className="gbar">
                  <div className="gmini" ref={miniRef}>
                    {gallery.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        className={i === shot ? "on" : undefined}
                        onClick={() => setShot(i)}
                        aria-label={`${t.afbeelding(i + 1)}: ${galleryAlts[i]}`}
                        aria-pressed={i === shot}
                      >
                        <img src={src} alt="" loading="lazy" decoding="async" />
                      </button>
                    ))}
                  </div>
                  <button type="button" className="gnav" onClick={() => blader(-1)} aria-label={t.vorige}>
                    <ArrowLeftIcon size={16} />
                  </button>
                  <button type="button" className="gnav" onClick={() => blader(1)} aria-label={t.volgende}>
                    <ArrowRightIcon size={16} />
                  </button>
                </div>
              )}
              {/*
                Popup met de foto op schermgrootte. Pas na een klik in de DOM, dus
                niet in de geprerenderde HTML: wie geen JavaScript draait, ziet de
                foto gewoon in de pagina.
              */}
              {groot && (
                <div className="glight" role="dialog" aria-modal="true" aria-label={galleryAlts[shot]} onClick={() => setGroot(false)}>
                  <img src={gallery[shot]} alt={galleryAlts[shot]} onClick={(e) => e.stopPropagation()} />
                  <button type="button" className="gsluit" onClick={() => setGroot(false)} aria-label={t.sluit} autoFocus>
                    <CrossIcon size={18} />
                  </button>
                  {gallery.length > 1 && (
                    <>
                      <button type="button" className="gnav prev" onClick={(e) => { e.stopPropagation(); blader(-1); }} aria-label={t.vorige}>
                        <ArrowLeftIcon size={20} />
                      </button>
                      <button type="button" className="gnav next" onClick={(e) => { e.stopPropagation(); blader(1); }} aria-label={t.volgende}>
                        <ArrowRightIcon size={20} />
                      </button>
                      <div className="gteller">{shot + 1} / {gallery.length}</div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/*
              Titel, prijs en boekknop bovenaan de kaart, de voordelen eronder.
              Op gsm volgt de kaart ná de foto's: label, pakketfoto, dan prijs
              en boekknop. Het kruimelpad en de vier kerncijfers die hier vroeger boven
              stonden, duwden die prijs onder de vouw; de cijfers staan ook in
              "Uw pakket" verderop.
            */}
            <div className="pinfo">
              {/*
                Opgebouwd als het resultaat van de calculator (07-12-2026, op
                vraag): eerst wat de klant ingaf (oppervlakte, droogtijd,
                toepassing), dan wat erin zit, dan één prijs en één knop. De
                Google-badge en de voordelenlijst bovenaan zijn weg; de drie
                beloftes staan nu onder "inbegrepen", waar ze over gaan.
              */}
              <div className="pk-top">
                <span className="pk-ok">
                  <CheckIcon size={14} />
                  {t.berekeningKlaar}
                </span>
              </div>
              <h1 className="pk-kop">{t.idealeKop}</h1>
              <div className="pk-tegels">
                <div>
                  <svg className="pk-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /></svg>
                  <b>{t.dagen(droogdagen)}</b>
                  <small>{t.droogtijd}</small>
                </div>
                <div>
                  <svg className="pk-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></svg>
                  <b>{t.totM2(config.size)}</b>
                  <small>{t.oppervlakte}</small>
                </div>
                <div>
                  <svg className="pk-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 9 4.5-9 4.5-9-4.5z" /><path d="m3 12 9 4.5 9-4.5" /><path d="m3 16.5 9 4.5 9-4.5" /></svg>
                  <b>{t.toepassingNaam[config.wat] ?? config.wat}</b>
                  <small>{t.toepassing}</small>
                </div>
              </div>
              <div className="pk-blok">
                {/* Het aantal toestellen als rustige eerste regel, niet als grote kop (07-12-2026). */}
                <ul className="pk-inc">
                  <li className="pk-toestellen">
                    <svg className="" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="15" rx="2" /><path d="M9 7h6M9 11h6" /><path d="M8 18v3M16 18v3" /></svg>
                    <span>
                      <b>{t.toestellenTotaal(items.reduce((som, it) => som + it.q, 0))}</b>
                      <small>
                    {[
                      [items.filter((it) => it.k === "small" || it.k === "medium").reduce((s2, it) => s2 + it.q, 0), t.soort.drogers],
                      [items.filter((it) => it.k === "axiaal").reduce((s2, it) => s2 + it.q, 0), t.soort.ventilatoren],
                      [items.filter((it) => it.k === "kachel").reduce((s2, it) => s2 + it.q, 0), t.soort.kachels],
                    ]
                      .filter(([n]) => (n as number) > 0)
                      .map(([n, naam]) => `${n} ${(naam as (n: number) => string)(n as number)}`)
                      .join(" · ")}
                  </small>
                    </span>
                  </li>
                  {t.inbegrepenLijst.map((regel) => (
                    <li key={regel}>
                      <CheckIcon size={14} />
                      {regel}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pprijs">
                <span className="pprijs-l">{t.prijsLabel}</span>
                {/* Eerst de prijs die telt, de doorgestreepte erachter (07-12-2026, op vraag). */}
                <span className="pprijs-rij">
                  <b className="pprijs-b">{rond(besparing > 0 ? onlinePrijs.bedrag : volPrijs.bedrag)}</b>
                  {besparing > 0 && <s>{rond(volPrijs.bedrag)}</s>}
                </span>
                {/* De twee betaalwijzen als twee rustige regels, niet als groene koptekst. */}
                <ul className="pk-betaal">
                  {besparing > 0 && (
                    <li className="groen">
                      <CheckIcon size={13} />
                      {t.voordeelOnline(rond(besparing))}
                    </li>
                  )}
                  <li>
                    <CheckIcon size={13} />
                    {t.installatieOok}
                  </li>
                </ul>
              </div>
              {/*
                "excl. btw" in de bedrijfsweergave (anders leest een bedrijf een
                nettobedrag als eindprijs) en "transport op maat" wanneer de rit
                nog niet in het bedrag zit (anders oogt de boeking duurder).
              */}
              {(klant === "bedrijf" || transportOpMaat) && (
                <div className="pl pnoot">
                  {[transportOpMaat ? t.transportOpMaat : null, klant === "bedrijf" ? gekozenPrijs.label : null]
                    .filter(Boolean)
                    .join(" · ")}
                </div>
              )}
              <div className="jump" ref={jumpRef}>
                <Link className="btn btn-g pboek" to={doorHref}>
                  {t.verderPakket}
                  <ArrowRightIcon />
                </Link>
                <p className="pgeen">{t.geenBetaling}</p>
              </div>
              {/*
                Wie nog niet beslist, krijgt zijn pakket als offerte in de
                mailbox — met een link terug naar precies dit pakket. Het bedrag
                rekent `api/pakket-mail.ts` zelf opnieuw uit.
              */}
              <div className="pk-mail">
                {mailStatus === "ok" ? (
                  <p className="pk-mail-ok">
                    <CheckIcon size={14} />
                    {t.mailVerstuurd(mailAdres)}
                  </p>
                ) : !mailOpen ? (
                  <button type="button" className="pk-mail-link" onClick={() => setMailOpen(true)}>
                    <MailIcon size={15} />
                    {t.mailLink}
                  </button>
                ) : (
                  <form className="pk-mail-form" onSubmit={mailPakket}>
                    <input
                      type="email"
                      required
                      autoFocus
                      autoComplete="email"
                      placeholder={t.mailPlaceholder}
                      aria-label={t.mailPlaceholder}
                      value={mailAdres}
                      onChange={(e) => setMailAdres(e.target.value)}
                    />
                    {/* Honeypot: mensen zien dit veld niet, bots vullen het in. */}
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="pk-hp" aria-hidden="true" />
                    <button type="submit" className="btn btn-d" disabled={mailStatus === "bezig"}>
                      {mailStatus === "bezig" ? t.mailBezig : t.mailVerstuur}
                    </button>
                    {mailStatus === "fout" && <p className="pk-mail-fout">{t.mailFout}</p>}
                  </form>
                )}
              </div>
              {/* De asterisk uit de eerste regel; zonder noot leest hij als kleine
                  lettertjes die nergens staan. */}
              {/*
                De voetnoot onder de voordelen is weg; de 50 km staat nu in de
                regel zelf. Zonder die grens beloofde "gratis levering" iets wat
                buiten de zone niet klopt — wat het daar kost, toont de boeking.
              */}
            </div>
          </div>
        </div>
      </section>

      {/*
        Een belblok tussen het pakket en de details (08-12-2026, op vraag): wie
        twijfelt, belt liever dan dat hij afhaakt. Het nummer is voorlopig het
        algemene; een rechtstreeks nummer van de technische dienst volgt.
      */}
      <section className="pk-bel" aria-label={t.belKop}>
        <div className="shell">
          <div className="pk-bel-kaart">
            <img className="pk-bel-team" src="/vernast/man-zen-crop.webp" alt="" width={1225} height={1440} loading="lazy" decoding="async" />
            <div className="pk-bel-tekst">
              <div className="pk-bel-kicker">{t.belKicker}</div>
              <h3>{t.belKop}</h3>
              <p>{t.belTekst}</p>
            </div>
            <div className="pk-bel-knoppen">
              <a className="pk-bel-knop" href={`tel:${CONTACT.phoneE164}`}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
                {t.belKnop}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="build" id="afrekenen">
        <div className="shell">
          <div className="bgrid">
            <div className="bcol">
              <div className="blk">
                <div className="blkh">
                  <h2>{t.uwPakket}</h2>
                </div>
                {/* Eén zin die zegt waarom deze mix, in plaats van het rode label "Inbegrepen toestellen" (07-12-2026). */}
                <p className="dev-intro">{t.pakketIntro(items.reduce((som, it) => som + it.q, 0))}</p>
                {/*
                  Eenvoudiger (07-12-2026, op vraag): geen inleiding, geen prijs
                  per toestel en geen apart blok "Wat doet elk toestel?". Wat een
                  toestel doet en zijn specificaties staan achter het i'tje; de
                  prijs staat al één keer, in de prijskaart bovenaan.
                */}
                <div>
                  {items.map((it) => (
                    <div className="dev" key={it.k}>
                      {/* Eerst de foto, dan het aantal (07-12-2026): het toestel herken je, het getal lees je. */}
                      <img src={toestelBeeld(it.k).src} alt={toestelBeeld(it.k).alt} loading="lazy" decoding="async" />
                      <span className="dq">{it.q}×</span>
                      {/*
                        Soort + model als titel ("Bouwdroger Boost"), daaronder
                        de capaciteit en wat het toestel doet. Alleen "Boost, 50 l"
                        zei een klant niet wat het ding is.
                      */}
                      {(() => {
                        const [model, ...spec] = CAT[it.k].name.split(", ");
                        const titel = it.k === "kachel" ? model : `${t.soortEnkel[it.k]} ${model}`;
                        return (
                          <span className="dn">
                            <b>{titel}</b>
                            <small>{[spec.join(", "), t.doel[it.k]].filter(Boolean).join(" · ")}</small>
                          </span>
                        );
                      })()}
                      <OptieInfo
                        knopLabel={t.infoToestel(CAT[it.k].name)}
                        titel={CAT[it.k].name}
                        foto={toestelBeeld(it.k).src}
                        fotoAlt={toestelBeeld(it.k).alt}
                        sluiten={t.sluiten}
                        variant="fiche"
                      >
                        <p className="oi-rol">
                          {ROLE[it.k].tag} · {t.inUwPakket(it.q)}
                        </p>
                        {(() => {
                          /*
                            De technische fiche zat in een apart tabblok onderaan
                            de pagina (07-12-2026 weg, op vraag). Ze hoort bij het
                            toestel zelf: één klik op het i'tje, geen zoeken.
                          */
                          const fiche = SPECS.find((s) => s.k === it.k);
                          if (!fiche) return <p>{ROLE[it.k].txt}</p>;
                          return (
                            <>
                              {/* Vaste designtekst met <b>-accenten — geen invoer van buitenaf. */}
                              <p dangerouslySetInnerHTML={{ __html: fiche.p[0] }} />
                              {/* Het eerste cijfer van elke groep als tegel: wat een klant vergelijkt. */}
                              <div className="oi-kern">
                                {fiche.g
                                  .map(([groep, rijen]) => [groep, rijen.find(([, w]) => /\d/.test(w))] as const)
                                  .filter(([, rij]) => rij)
                                  .map(([groep, [label, waarde]]) => (
                                    <div key={groep}>
                                      <b>{waarde}</b>
                                      <span>{label}</span>
                                    </div>
                                  ))}
                              </div>
                              {/* De volledige tabel voor wie het wil weten, ingeklapt. */}
                              <details className="oi-alles">
                                <summary>{t.alleSpecs}</summary>
                                <div className="oi-fiche">
                                  {fiche.g.map(([groep, rijen]) => (
                                    <div key={groep}>
                                      <h4>{groep}</h4>
                                      {rijen.map(([label, waarde]) => (
                                        <div className="oi-rij" key={label}>
                                          <span>{label}</span>
                                          <b>{waarde}</b>
                                        </div>
                                      ))}
                                    </div>
                                  ))}
                                </div>
                              </details>
                            </>
                          );
                        })()}
                      </OptieInfo>
                    </div>
                  ))}
                </div>
                <div className="spx">
                  <div className="s">
                    <div className="n">
                      {/* "260 L · vochtafvoer per 24 u" las als jargon (07-12-2026, op vraag): het label zegt nu zelf "liter water per dag". */}
                      {cap}
                    </div>
                    <div className="l">{t.spxAfvoer}</div>
                  </div>
                  <div className="s">
                    {/* Aantal toestellen i.p.v. "21,2k m³/u luchtverzet" (07-12-2026, op vraag): zegt een klant meer. */}
                    <div className="n">{items.reduce((som, it) => som + it.q, 0)}</div>
                    <div className="l">{t.spxToestellen}</div>
                  </div>
                  <div className="s">
                    <div className="n">{droogdagen}</div>
                    <div className="l">{t.spxDagen}</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Geen opstellingsfoto's (twee verdiepingen, condenspompen) meer onder de galerij (07-12-2026, op vraag). */}
      <DienstVoorbeelden />

      {/*
        "Waarom een pakket werkt" opnieuw (07-12-2026, op vraag): licht in plaats
        van een donkerrood vlak met glaskaartjes. Elke pijler toont het toestel
        dat hem invult — capaciteit = bouwdroger, circulatie = ventilator,
        temperatuur = kachel — zodat de uitleg aansluit op "Uw pakket" erboven.
      */}
      <section className="redband waarom">
        <div className="shell">
          <div className="wp">
            <div className="wp-kop">
              <h2>{t.rbH}</h2>
            </div>
            <div className="wp-pijlers">
              {t.rb.map(([titel], i) => {
                const beeld = toestelBeeld((["small", "axiaal", "kachel"] as const)[i] ?? "small");
                return (
                  <div className="wp-p" key={titel}>
                    <img src={beeld.src} alt="" loading="lazy" decoding="async" />
                    <h3>{titel}</h3>
                    <p>{t.rbKort[i]}</p>
                  </div>
                );
              })}
            </div>
            <div className="wp-cijfers">
              {t.stats.map(([cijfer, tekst]) => (
                <div key={cijfer}>
                  <b>{cijfer}</b>
                  <span>{tekst}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/*
        Op gsm is de pagina zo'n 12.000 px lang en stond de enige boekknop
        helemaal bovenaan. Deze balk komt pas als die knop uit beeld is
        geschoven, en staat er alleen op smalle schermen (verhuur-fixes.css).
        Zonder JavaScript blijft hij verborgen: de knop in de kaart volstaat.
      */}
      <div className={`pbar${toonBalk ? " on" : ""}`} aria-hidden={!toonBalk}>
        <div className="pbar-p">
          {/* Het laagste bedrag, met erbij waarvoor het geldt. */}
          <b>{rond(onlinePrijs.bedrag)}</b>
          <span>{t.metOnlineVoordeel}</span>
        </div>
        <Link className="btn btn-g" to={doorHref} tabIndex={toonBalk ? undefined : -1}>
          {t.verder}
          <ArrowRightIcon />
        </Link>
      </div>

      <V3Footer />
    </div>
  );
};

export default VerhuurPakketPage;

