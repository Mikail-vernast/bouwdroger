import DienstVoorbeelden from "@/components/verhuur/DienstVoorbeelden";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { alleenCalculatorPakketten } from "@/data/packages";
import { packageFor } from "@/lib/vastPakket";
import { Head } from "vite-react-ssg";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import {
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  DropletPinIcon,
  FileCheckIcon,
  RefreshIcon,
  TruckIcon,
} from "@/components/verhuur/icons";
import { catInTaal, productInTaal, packageGalleryAltsInTaal, packageSpecLineInTaal, roleInTaal, specsInTaal } from "@/data/verhuur.fr";
import { useCopy, useLokaalPad, useTaal, useToonBedrag, type Copy } from "@/i18n/useTaal";
import { extraNaarQuery, extraUitQuery } from "@/lib/booking";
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
  afbeelding: (n: number) => string;
  usps: Usp[];
  noot: string;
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
    afbeelding: (n) => `Afbeelding ${n}`,
    usps: [
      ["Gratis levering en plaatsing*", " door onze technicus"],
      ["Vochtmeting vóór en na", ", zwart op wit"],
      ["Verlengen of vroeger stoppen", " met één klik"],
    ],
    noot: `* Binnen ${GRATIS_TOT_KM} km van Aartselaar. Daarbuiten vanaf € ${LAAGSTE_TARIEF} excl. btw, u ziet het bedrag in de boeking.`,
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
    afbeelding: (n) => `Image ${n}`,
    usps: [
      ["Livraison et installation gratuites*", " par notre technicien"],
      ["Mesure d'humidité avant et après", ", noir sur blanc"],
      ["Prolonger ou arrêter plus tôt", " en un clic"],
    ],
    noot: `* Dans un rayon de ${GRATIS_TOT_KM} km d'Aartselaar. Au-delà, à partir de ${LAAGSTE_TARIEF} € HTVA, montant exact dans la réservation.`,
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
    afbeelding: (n) => `Image ${n}`,
    usps: [
      ["Free delivery and setup*", " by our technician"],
      ["Moisture reading before and after", ", in black and white"],
      ["Extend or stop early", " with one click"],
    ],
    noot: `* Within ${GRATIS_TOT_KM} km of Aartselaar. Beyond that from €${LAAGSTE_TARIEF} excl. VAT, shown in the booking.`,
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
  const prijsLabel = leverzone && transport === null ? t.transportOpMaat : t.inbegrepen;
  const bookingHref = `${lp("/verhuur/boeking")}?${configToQuery(config)}${extraNaarQuery(extra)}${leverzoneNaarQuery(leverzone?.land ?? null, leverzone?.postcode ?? null)}`;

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
          <span className="pchip">{t.chip}</span>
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
              </div>
              <div className="gth">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={i === shot ? "on" : undefined}
                    onClick={() => setShot(i)}
                    aria-label={`${t.afbeelding(i + 1)}: ${galleryAlts[i]}`}
                    aria-pressed={i === shot}
                  >
                    <img src={src} alt={galleryAlts[i]} loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            </div>

            {/*
              Titel, prijs en boekknop bovenaan de kaart, de voordelen eronder.
              Op gsm volgt de kaart ná de foto's: label, pakketfoto, dan prijs
              en boekknop. Het kruimelpad en de vier kerncijfers die hier vroeger boven
              stonden, duwden die prijs onder de vouw; de cijfers staan ook in
              "Uw pakket" verderop.
            */}
            <div className="pinfo">
              <h1>{t.h1}</h1>
              <p className="psub">{packageSpecLineInTaal(config, taal)}</p>
              {/*
                Transport zit sinds 04-12-2026 wél in dit bedrag, zolang er een
                postcode in de adresbalk staat. Hier stond eerder dat het er
                juist niet in hoorde, "anders wijst hij twee keer zijn adres
                aan" — dat argument verviel toen de simulator de postcode als
                eerste vraag kreeg: hij geeft hem nu één keer, vooraan, en ziet
                de rit overal daarna meegerekend in plaats van pas in de boeking.
              */}
              <div className="pprice">
                <div className="pv">{toon(total).tekst}</div>
                <div className="pl">
                  {t.voor(huurDagen)} · {prijsLabel} · {toon(total).label}
                </div>
              </div>
              <div className="jump" ref={jumpRef}>
                <Link className="btn btn-g" to={bookingHref}>
                  {t.doorgaan}
                  <ArrowRightIcon />
                </Link>
              </div>
              {/*
                "Levering binnen 24 uur" stond hier voor elk adres, van Boom tot
                Aarlen. Direct beschikbaar gaat over voorraad en klopt overal;
                wanneer wij rijden en wat dat kost hangt aan de postcode, en dat
                rekent de boeking uit. Beloof hier dus de voorraad, niet de rit.
              */}
              <div className="avail">
                <span className="d" /> {t.avail}
              </div>
              <div className="usp">
                {t.usps.map(([vet, rest]) => (
                  <div key={vet}>
                    <CheckIcon />
                    <span>
                      <b>{vet}</b>
                      {rest}
                    </span>
                  </div>
                ))}
              </div>
              {/* De asterisk uit de eerste regel; zonder noot leest hij als kleine
                  lettertjes die nergens staan. */}
              <p className="uspnoot">{t.noot}</p>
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
          <b>{toon(total).tekst}</b>
          <span>
            {t.voor(huurDagen)} · {toon(total).label}
          </span>
        </div>
        <Link className="btn btn-g" to={bookingHref} tabIndex={toonBalk ? undefined : -1}>
          {t.boek}
          <ArrowRightIcon />
        </Link>
      </div>

      <V3Footer />
    </div>
  );
};

export default VerhuurPakketPage;
