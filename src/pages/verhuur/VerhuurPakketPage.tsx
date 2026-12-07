import DienstVoorbeelden from "@/components/verhuur/DienstVoorbeelden";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { alleenCalculatorPakketten } from "@/data/packages";
import { packageFor } from "@/lib/vastPakket";
import { Head } from "vite-react-ssg";
import PageMeta from "@/components/PageMeta";
import { GOOGLE_SCORE_PAKKETPAGINA, REVIEWS } from "@/lib/site";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  CrossIcon,
  DropletPinIcon,
  FileCheckIcon,
  RefreshIcon,
  TruckIcon,
} from "@/components/verhuur/icons";
import { catInTaal, productInTaal, packageGalleryAltsInTaal, roleInTaal, specsInTaal } from "@/data/verhuur.fr";
import { formatEuro, useCopy, useKlant, useLokaalPad, useTaal, useToonBedrag, type Copy } from "@/i18n/useTaal";
import { DEPOSIT_GROSS, extraNaarQuery, extraUitQuery, onlineKorting } from "@/lib/booking";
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
  configDays,
  parseConfig,
  packageImage,
  totalAirflow,
  totalCapacity,
} from "@/lib/verhuur";
import { breadcrumbSchema } from "@/lib/schema";
import { FUNNEL_STEP_PAKKET } from "@/lib/funnel";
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
  reserveer: (voorschot: string) => string;
  usps: Usp[];
  avail: string;
  /*
    In dagen, niet in weken: "voor 3 weken" leest als een afronding terwijl de
    termijn exact is, en het droogplan ervoor telt ook in dagen. Zelfde getal,
    dezelfde taal door de hele funnel.
  */
  /** Het aantal huurdagen van het pakket. */
  voor: (dagen: number) => string;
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
  inbegrepenToestellen: string;
  uwPakketSub: string;
  perTweeWeken: string;
  spxAfvoer: string;
  spxLucht: string;
  spxDagen: string;
  rolH: string;
  rolStep: string;
  rolSub: string;
  inUwPakket: (q: number) => string;
  incH: string;
  incSpan: string;
  incP: string;
  inc: Kaart[];
  rbChip: string;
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
    voor: (dagen) => `voor ${dagen} dagen`,
    inbegrepen: "alles inbegrepen",
    transportOpMaat: "alles inbegrepen · transport op maat",
    doorgaan: "Boek dit pakket",
    boek: "Boeken",
    uwPakket: "Uw pakket",
    inbegrepenToestellen: "Inbegrepen toestellen",
    uwPakketSub:
      "Automatisch berekend op basis van uw oppervlakte, pleister- en chapedikte. Een kant-en-klaar pakket: exact wat uw droging nodig heeft, niets meer.",
    perTweeWeken: "/ 2 wk",
    spxAfvoer: "Vochtafvoer per 24 u",
    spxLucht: "m³/u luchtverzet",
    spxDagen: "Dagen verwachte droogtijd",
    rolH: "Wat doet elk toestel?",
    rolStep: "Uw pakket uitgelegd",
    rolSub:
      "Drogen is een samenspel van capaciteit, circulatie en temperatuur. Ontbreekt er één, dan loopt de droogtijd op, daarom stellen wij pakketten samen in plaats van losse toestellen te verhuren.",
    inUwPakket: (q) => `${q}× in uw pakket`,
    incH: "Bij levering inbegrepen",
    incSpan: "Zonder meerkost",
    incP: "De huurprijs is een alles-in-prijs. Dit zit standaard bij elk pakket, zonder dat u er iets voor moet aanvragen.",
    inc: [
      [
        "Gratis vochtmeting bij levering én ophaling",
        "Onze technicus meet bij plaatsing de vochtwaarden van chape, pleisterwerk en lucht, en meet opnieuw bij ophaling. Zo weet u zwart op wit dat de ruimte droog is voor u afwerkt. Altijd inbegrepen, een ondertekend meetrapport voor uw verzekeraar of dossier kunt u optioneel bijnemen.",
      ],
      [
        "Levering, plaatsing en ophaling, op de dag die u kiest",
        `Wij brengen alle toestellen naar de werf in het gekozen tijdslot en halen ze weer op zodra de droging klaar is. Binnen ${GRATIS_TOT_KM} km van ons magazijn in Aartselaar zit dat in de pakketprijs; daarbuiten komt er een transportvergoeding bij vanaf € ${LAAGSTE_TARIEF} excl. btw voor de heenrit en de ophaling samen. U geeft uw postcode op bij de eerste vraag van de simulator, en ziet het exacte bedrag vanaf dan overal meegerekend.`,
      ],
      [
        "Plaatsing, aansluiting en afstelling",
        "Elk toestel komt op de juiste positie, de condensafvoer wordt aangesloten en de streefvochtigheid ingesteld. U hoeft niets te sjouwen of te programmeren.",
      ],
      [
        "Uitleg ter plaatse en bereikbare helpdesk",
        "De technicus legt uit hoe de toestellen werken en welke streefwaarde u mag verwachten. Tijdens de volledige huurperiode zijn onze vochtexperts telefonisch bereikbaar.",
      ],
      [
        "Flexibel verlengen of vroeger stoppen",
        "Duurt de droging langer, dan verlengt u online met één klik. Bent u vroeger klaar, dan stopt u de huur en betaalt u enkel de dagen die u effectief gebruikt hebt.",
      ],
    ],
    rbChip: "Waarom een pakket werkt",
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
    reserveer: (v) => `Réserver maintenant ${v}`,
    usps: [
      ["Livraison et installation gratuites", ` dans un rayon de ${GRATIS_TOT_KM} km d'Aartselaar`],
      ["100 % sec garanti", ""],
      ["Mesure d'humidité avant et après", ", noir sur blanc"],
      ["Prolonger ou arrêter plus tôt", " en un clic"],
    ],
    avail: "Disponible immédiatement · vous choisissez le jour",
    voor: (dagen) => `pour ${dagen} jours`,
    inbegrepen: "tout compris",
    transportOpMaat: "tout compris · transport sur mesure",
    doorgaan: "Réserver ce pack",
    boek: "Réserver",
    uwPakket: "Votre pack",
    inbegrepenToestellen: "Appareils inclus",
    uwPakketSub:
      "Calculé automatiquement selon votre superficie et l'épaisseur du plafonnage et de la chape. Un pack clé en main : exactement ce dont votre séchage a besoin, rien de plus.",
    perTweeWeken: "/ 2 sem.",
    spxAfvoer: "Humidité évacuée par 24 h",
    spxLucht: "m³/h de débit d'air",
    spxDagen: "Jours de séchage prévus",
    rolH: "Que fait chaque appareil ?",
    rolStep: "Votre pack expliqué",
    rolSub:
      "Sécher, c'est une combinaison de capacité, de circulation et de température. S'il en manque une, le temps de séchage s'allonge ; c'est pourquoi nous composons des packs au lieu de louer des appareils séparés.",
    inUwPakket: (q) => `${q}× dans votre pack`,
    incH: "Compris à la livraison",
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
    reserveer: (v) => `Reserve now ${v}`,
    usps: [
      ["Free delivery and setup", ` within ${GRATIS_TOT_KM} km of Aartselaar`],
      ["100% dry guaranteed", ""],
      ["Moisture reading before and after", ", in black and white"],
      ["Extend or stop early", " with one click"],
    ],
    avail: "Available now · you choose the delivery day",
    voor: (dagen) => `for ${dagen} days`,
    inbegrepen: "all included",
    transportOpMaat: "all included · transport quoted separately",
    doorgaan: "Book this package",
    boek: "Book",
    uwPakket: "Your package",
    inbegrepenToestellen: "Included units",
    uwPakketSub:
      "Calculated automatically from your floor area and plaster and screed thickness. A ready-made package: exactly what your drying needs, nothing more.",
    perTweeWeken: "/ 2 wks",
    spxAfvoer: "Moisture extraction per 24 h",
    spxLucht: "m³/h airflow",
    spxDagen: "Days expected drying time",
    rolH: "What does each unit do?",
    rolStep: "Your package explained",
    rolSub:
      "Drying is an interplay of capacity, circulation and temperature. If one is missing, the drying time goes up, which is why we put together packages instead of hiring out individual units.",
    inUwPakket: (q) => `${q}× in your package`,
    incH: "Included with delivery",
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

const INC_ICONS = [DropletPinIcon, TruckIcon, FileCheckIcon, ChatIcon, RefreshIcon];

const VerhuurPakketPage = () => {
  useFunnelMeting({ step: FUNNEL_STEP_PAKKET, stepKey: "Pakket" });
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
    const knop = jumpRef.current;
    if (!knop || typeof IntersectionObserver === "undefined") return;
    // Alleen tonen als de knop bóven het scherm verdwenen is, niet als hij er
    // nog onder moet komen.
    const observer = new IntersectionObserver(([entry]) =>
      setToonBalk(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(knop);
    return () => observer.disconnect();
  }, []);
  const [tab, setTab] = useState(SPECS[0].k);

  const cap = totalCapacity(items);
  const air = totalAirflow(items);
  const days = dryingDays(config);
  /*
    De huurtermijn komt uit het pakket, niet uit de querystring: de shop verkoopt
    elk pakket voor één termijn en leidt die af uit de materiaaldikte. Stond hier
    nog `config.weeks`, dan toonde een pakket van vier weken de prijs van twee.
  */
  const huurDagen = configDays(config);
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
  const bookingHref = `${lp("/verhuur/boeking")}?${configToQuery(config)}${extraNaarQuery(extra)}${leverzoneNaarQuery(leverzone?.land ?? null, leverzone?.postcode ?? null)}`;
  /*
    Twee prijzen, zoals de boeking ze ook aanbiedt: volledig online met korting,
    of een vast voorschot nu en de rest bij de installatie. Stond hier alleen de
    volle prijs, dan zag de klant de korting pas in de checkout — en wie ze niet
    zag, koos ze ook niet. De korting komt uit `onlineKorting`, dezelfde functie
    die het bedrag voor Stripe uitrekent. De besparing is het verschil van de
    twee getoonde bedragen, zodat ze op het scherm altijd op de cent sluit.
  */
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
  const scoreTekst = REVIEWS ? REVIEWS.display : GOOGLE_SCORE_PAKKETPAGINA;
  const score = scoreTekst ? Number(scoreTekst.replace(",", ".")) : null;
  /*
    Eerst kiezen, dan één knop — zoals Sixt. Gekozen uit vijf voorstellen
    (05-12-2026): rijen onder elkaar lezen als een lijst met de prijs rechts,
    en dat vergelijkt sneller dan twee kaarten naast elkaar met elk een knop.
    Online staat voorgeselecteerd, net als in de boeking zelf.
  */
  const [betaal, setBetaal] = useState<"online" | "levering">("online");
  const doorHref = `${bookingHref}&betaal=${betaal}`;
  const gekozenPrijs = betaal === "online" ? onlinePrijs : volPrijs;

  /*
    Zonder vaste pakketten heeft niet elke combinatie een pakket (waterschade,
    of een dikte die de calculator niet kent). Dan naar de waterschadesimulator
    of terug naar de calculator,
    nooit een boeking zonder toestellen.
  */
  if (alleenCalculatorPakketten() && !packageFor(config)) {
    return <Navigate to={lp(config.wat === "waterschade" ? "/verhuur/waterschade-simulator" : "/verhuur/calculator")} replace />;
  }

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
                De kop belooft het resultaat, niet het product: "droog in 28 dagen"
                zegt de klant meer dan "Volledig droogpakket". Het getal is
                `dryingDays`, dezelfde termijn waarvoor het pakket gehuurd wordt,
                dus het verspringt mee per pakket. De productnaam blijft erboven.
              */}
              {/*
                Sterren alleen met een echt cijfer: REVIEWS staat bewust op null
                tot het Google Business Profile er is (zie site.ts).
              */}
              {/*
                Op de plek van het label "Volledig droogpakket": de kop zegt al wat
                het is, de sterren zeggen of het werkt.
              */}
              {score !== null && (
                /*
                  Opgebouwd als de bekende Google-ratingwidgets: logo, label, score
                  met sterren. Bewust zonder slogan ("meest gezochte service…"):
                  een bewering die we niet kunnen aantonen, maakt het badge net
                  minder geloofwaardig.
                */
                <div className="prating" aria-label={`${t.googleRating}: ${scoreTekst} / 5`}>
                  <svg className="glogo" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
                    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
                    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
                    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
                  </svg>
                  <span className="gtekst">
                    <small>{t.googleRating}</small>
                    <span className="gscore">
                      <b>{scoreTekst}</b>
                      <span className="gsterren" style={{ ["--vul" as string]: `${(score / 5) * 100}%` }} aria-hidden="true" />
                    </span>
                  </span>
                </div>
              )}
              <h1>{t.kop(days)}</h1>
              {/*
                De voordelen direct onder de kop, vóór de keuze: ze beantwoorden
                "wat krijg ik" voordat de klant aan betalen denkt. Een versie met
                iconentegels onderaan de kaart viel tegen; vinkjes lezen rustiger.
              */}
              <div className="usp usp-kop">
                {/* Alleen het vette deel: korter en sneller te scannen (05-12-2026, op vraag). */}
                {t.usps.map(([vet]) => (
                  <div key={vet}>
                    <CheckIcon />
                    <b>{vet}</b>
                  </div>
                ))}
              </div>
              {/*
                Transport zit sinds 04-12-2026 wél in dit bedrag, zolang er een
                postcode in de adresbalk staat. Hier stond eerder dat het er
                juist niet in hoorde, "anders wijst hij twee keer zijn adres
                aan" — dat argument verviel toen de simulator de postcode als
                eerste vraag kreeg: hij geeft hem nu één keer, vooraan, en ziet
                de rit overal daarna meegerekend in plaats van pas in de boeking.
              */}
              {/* Geen zichtbare kop "Kies hoe u betaalt": de rondjes zeggen het al. Voor schermlezers blijft hij als aria-label. */}
              <div className="prijen" role="radiogroup" aria-label={t.kiesBetaal}>
                {/*
                  Geen bedrag in de rijen: het totaal eronder en de knop tonen al
                  de prijs van de gekozen rij, drie keer dezelfde € 1.131 was ruis.
                  De besparing blijft wel staan, als argument in de online rij.
                */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={betaal === "online"}
                  className={`prij${betaal === "online" ? " on" : ""}`}
                  onClick={() => setBetaal("online")}
                >
                  <span className="pradio" aria-hidden="true" />
                  <span className="prt">
                    <b>{t.nuOnline}</b>
                    {/* Het voordeel zelf als label, niet "Voordeligst": een bedrag overtuigt meer dan een superlatief. */}
                    {besparing > 0 && <span className="plbl">{t.bespaar(rond(besparing))}</span>}
                  </span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={betaal === "levering"}
                  className={`prij${betaal === "levering" ? " on" : ""}`}
                  onClick={() => setBetaal("levering")}
                >
                  <span className="pradio" aria-hidden="true" />
                  <span className="prt">
                    <b>{t.bijInstallatie}</b>
                  </span>
                </button>
              </div>
              <div className="ptotaal">
                <div>
                  <div className="pvrij">
                    <div className="pv">{rond(gekozenPrijs.bedrag)}</div>
                    {/*
                      Naast de prijs de doorgestreepte prijs bij installatie. Zonder
                      "−€ 60" en "i.p.v." (05-12-2026, op vraag): het label
                      "Bespaar € 60" in de gekozen rij geeft de context, en voor
                      schermlezers staat erbij dat het de prijs bij installatie is.
                    */}
                    {betaal === "online" && besparing > 0 && (
                      <s className="pipv">
                        <span className="sr-only">{t.bijInstallatie}: </span>
                        {rond(volPrijs.bedrag)}
                      </s>
                    )}
                  </div>
                  {/*
                    Geen regel "Totaal voor 28 dagen · alles inbegrepen · incl. btw"
                    meer: de kop noemt de termijn al. Twee uitzonderingen blijven:
                    "excl. btw" in de bedrijfsweergave (anders leest een bedrijf een
                    nettobedrag als eindprijs) en "transport op maat" wanneer de rit
                    nog niet in het bedrag zit (anders oogt de boeking duurder).
                  */}
                  {(klant === "bedrijf" || transportOpMaat) && (
                    <div className="pl">
                      {[transportOpMaat ? t.transportOpMaat : null, klant === "bedrijf" ? gekozenPrijs.label : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  )}
                </div>
              </div>
              <div className="jump" ref={jumpRef}>
                <Link className="btn btn-g pboek" to={doorHref}>
                  {betaal === "online" ? t.boekOnline : t.reserveer(rond(DEPOSIT_GROSS))}
                </Link>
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

      <section className="build" id="afrekenen">
        <div className="shell">
          <div className="bgrid">
            <div className="bcol">
              <div className="blk">
                <div className="blkh">
                  <h2>{t.uwPakket}</h2>
                  <span className="step">{t.inbegrepenToestellen}</span>
                </div>
                <p className="bsub">{t.uwPakketSub}</p>
                <div>
                  {items.map((it) => (
                    <div className="dev" key={it.k}>
                      <span className="dq">{it.q}×</span>
                      <img src={toestelBeeld(it.k).src} alt={toestelBeeld(it.k).alt} loading="lazy" decoding="async" />
                      <span className="dn">
                        <b>{CAT[it.k].name}</b>
                        <small>{CAT[it.k].sub}</small>
                      </span>
                      <span className="dp">
                        {toon(CAT[it.k].w2 * it.q).tekst} {t.perTweeWeken}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="spx">
                  <div className="s">
                    <div className="n">
                      {cap}
                      <small> L</small>
                    </div>
                    <div className="l">{t.spxAfvoer}</div>
                  </div>
                  <div className="s">
                    <div className="n">
                      {/* Engels schrijft een decimale punt; Nederlands en Frans een komma. */}
                      {taal === "en" ? (air / 1000).toFixed(1) : (air / 1000).toFixed(1).replace(".", ",")}
                      <small>k</small>
                    </div>
                    <div className="l">{t.spxLucht}</div>
                  </div>
                  <div className="s">
                    <div className="n">{days}</div>
                    <div className="l">{t.spxDagen}</div>
                  </div>
                </div>
              </div>

              <div className="blk">
                <div className="blkh">
                  <h2>{t.rolH}</h2>
                  <span className="step">{t.rolStep}</span>
                </div>
                <p className="bsub">{t.rolSub}</p>
                <div className="role">
                  {items.map((it) => (
                    <div className="rrow" key={it.k}>
                      <span className="ri">
                        <img src={toestelBeeld(it.k).src} alt={toestelBeeld(it.k).alt} loading="lazy" decoding="async" />
                      </span>
                      <span className="rc2">
                        <span className="rtag">
                          {ROLE[it.k].tag} · {t.inUwPakket(it.q)}
                        </span>
                        <h3>{CAT[it.k].name}</h3>
                        <p>{ROLE[it.k].txt}</p>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DienstVoorbeelden toonOpstellingen={String(config.size) === "220" && config.wat === "pleister"} />

      <section className="incsec">
        <div className="shell">
          <div className="incwrap">
            <div className="ih">
              <h2>{t.incH}</h2>
              <span>{t.incSpan}</span>
            </div>
            <p>{t.incP}</p>
            <div className="inclist">
              {t.inc.map(([titel, tekst], i) => {
                const Icon = INC_ICONS[i];
                return (
                  <div className={i === 0 ? "ii wide" : "ii"} key={titel}>
                    <span className="ic2">
                      <Icon />
                    </span>
                    <div>
                      <b>{titel}</b>
                      <p>{tekst}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="redband">
        <div className="shell">
          <div className="rb">
            <span className="rb-lz1" />
            <span className="rb-lz2" />
            <div className="rb-in">
              <div className="rb-head">
                <span className="rb-chip">{t.rbChip}</span>
                <h2>{t.rbH}</h2>
                <p>{t.rbP}</p>
              </div>
              <div className="rb-grid">
                {t.rb.map(([titel, tekst], i) => (
                  <div className="rb-c" key={titel}>
                    <div className="rb-n">{String(i + 1).padStart(2, "0")}</div>
                    <h3>{titel}</h3>
                    <p>{tekst}</p>
                  </div>
                ))}
              </div>
              <div className="rb-stats">
                {t.stats.map(([cijfer, tekst]) => (
                  <div className="rb-s" key={cijfer}>
                    <b>{cijfer}</b>
                    <span>{tekst}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="specs">
        <div className="shell">
          <div className="stabs">
            {SPECS.map((s) => (
              <button
                key={s.k}
                type="button"
                className={`stab${s.k === tab ? " on" : ""}`}
                onClick={() => setTab(s.k)}
              >
                {s.tab}
              </button>
            ))}
          </div>
          <div>
            {SPECS.map((s) => (
              <div className={`spane${s.k === tab ? " on" : ""}`} key={s.k}>
                <div>
                  <h3>{s.h}</h3>
                  {s.p.map((paragraph, i) => (
                    <div key={paragraph.slice(0, 24)}>
                      {i === 1 && <div className="sh4">{s.h4}</div>}
                      {/* Vaste designtekst met <b>-accenten — geen invoer van buitenaf. */}
                      <p className="sp" dangerouslySetInnerHTML={{ __html: paragraph }} />
                    </div>
                  ))}
                  <div className="sbtns">
                    <a className="btn btn-r" href="#afrekenen">
                      {t.watInbegrepen}
                    </a>
                    <a className="btn btn-r" href="tel:+3236899065">
                      {t.hulp}
                    </a>
                  </div>
                </div>
                <div className="sgrid">
                  {s.g.map(([groupName, rows]) => (
                    <div className="sgrp2" key={groupName}>
                      <h4>{groupName}</h4>
                      <div className="stbl">
                        {rows.map(([label, value]) => (
                          <div key={label}>
                            <span>{label}</span>
                            <span>{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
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
          {/* Dezelfde keuze als bovenaan de kaart: de aanrader, met zijn korting. */}
          {/* Volgt de keuze in de kaart. */}
          <b>{rond(gekozenPrijs.bedrag)}</b>
          <span>
            {t.voor(huurDagen)} · {(betaal === "online" ? t.nuOnline : t.bijInstallatie).toLowerCase()} · {gekozenPrijs.label}
          </span>
        </div>
        <Link className="btn btn-g" to={doorHref} tabIndex={toonBalk ? undefined : -1}>
          {t.boek}
          <ArrowRightIcon />
        </Link>
      </div>

      <V3Footer />
    </div>
  );
};

export default VerhuurPakketPage;
