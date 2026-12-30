import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useSearchParams } from "react-router-dom";
import { CheckoutElementsProvider } from "@stripe/react-stripe-js/checkout";
import type { Stripe as StripeJs } from "@stripe/stripe-js";
import PageMeta from "@/components/PageMeta";
import BancontactPaneel from "@/components/verhuur/BancontactPaneel";
import BetaalQr, { type QrPaneel } from "@/components/verhuur/BetaalQr";
import OverschrijvingPaneel, { type OverschrijvingGegevens } from "@/components/verhuur/OverschrijvingPaneel";
import { overschrijvingMogelijk } from "@/lib/overschrijvingDatum";
import BoekingBetaalformulier from "@/components/verhuur/BoekingBetaalformulier";
import LeverplaatsZoeker from "@/components/verhuur/LeverplaatsZoeker";
import LeverKalender from "@/components/verhuur/LeverKalender";
import OptieInfo from "@/components/verhuur/OptieInfo";
import { STRIPE_APPEARANCE, STRIPE_FONTS } from "@/lib/stripeAppearance";
import { isValidEmail, isValidPhone, maskBedrijf, maskBtw, maskEmail, maskName, maskPhone, maskStreet } from "@/lib/inputMask";
import { controleerEmail, nepEmail, type MailOordeel } from "@/lib/emailControle";
import { EVENTS, meldConversie } from "@/lib/gtm";
import { leesVoorstelKlant, vulLegeVelden, VOORSTEL_KLANT_EVENT } from "@/lib/voorstelKlant";
import {
  ArrowRightIcon,
  BoltIcon,
  CalendarCheckIcon,
  TruckIcon,
  CheckIcon,
  CrossIcon,
  PulseIcon,
  ReportIcon,
  WarnIcon,
} from "@/components/verhuur/icons";
import {
  DELIVERY,
  LADDER_FEE,
  ACCESS_PROVISION_FEE,
  PUMP,
  type DeviceKey,
} from "@/data/verhuur";
import {
  addDays,
  configToQuery,
  configWeeks,
  dryingDays,
  euro,
  formatLongDate,
  isoDate,
  allItems,
  packageImage,
  packageTitle,
  parseConfig,
} from "@/lib/verhuur";
import {
  normalizeOptions,
  toegangNaarQuery,
  toegangUitQuery,
  extraNaarQuery,
  extraUitQuery,
  bookingFingerprint,
  bookingSummary,
  type Access,
  type BookingOptions,
  type PaymentChoice,
  DEPOSIT_GROSS,
  ONLINE_DISCOUNT,
  withVat,
} from "@/lib/booking";
import { droogdoelNaarQuery, droogdoelUitQuery } from "@/lib/droogdoel";
import {
  GRATIS_LEVERING_VOETNOOT,
  leverzoneNaarQuery,
  leverzoneUitQuery,
  zoneVoor,
  type Land,
} from "@/lib/levering";
import { plaatsenOpPostcode, type Plaats } from "@/lib/plaatsZoeker";
import { CONTACT } from "@/lib/site";
import { useSeo } from "@/data/seo";
import { coverInTaal, extrasInTaal, packageSpecLineInTaal } from "@/data/verhuur.fr";
import { formatEuro, useCopy, useLokaalPad, useTaal } from "@/i18n/useTaal";
import { NUMBER_LOCALE, type Taal } from "@/i18n/taal";
import { BOEKING_COPY, regelInTaal } from "./VerhuurBoekingPage.copy";
import "@/styles/verhuur.css";
import "@/styles/verhuur-fixes.css";
import "@/styles/verhuur-betaling.css";
import { reportBookingEvent } from "@/lib/reportBookingEvent";
import { herkomstVoorCheckout } from "@/lib/herkomstBrowser";
import { boekingStap } from "@/lib/funnel";
import { bewaarGegevensContact, leesContact } from "@/lib/contactVooraf";
import { useFunnelMeting } from "@/hooks/useFunnelMeting";

/** De extra's uit data/verhuur.ts, gekoppeld aan hun icoon uit het design. */
/*
  Welke uitleg en foto achter het i'tje van een extra hangt. De extra's zelf
  komen uit het portaal; een extra die hier niet staat, krijgt gewoon geen i.
*/
/*
  Een foto in plaats van een icoon, waar er een is (08-12-2026): de klant
  herkent een werfstroomkast sneller aan het toestel dan aan een bliksem.
  Een extra zonder foto houdt zijn icoon.
*/
const EXTRA_FOTO: Record<string, string> = {
  stroom: "/vernast/werfstroomkast-thumb.webp",
  rapport: "/vernast/vochtrapport-thumb.webp",
};
const EXTRA_INFO: Record<string, { sleutel: "rapport" | "stroom"; foto: string }> = {
  rapport: { sleutel: "rapport", foto: "/vernast/vochtrapport-vernast-v5.webp" },
  stroom: { sleutel: "stroom", foto: "/vernast/werfstroomkast-zwart-vernast-v4.webp" },
};

const ACCESS_PHOTOS: Record<Access, string> = {
  trap: "/vernast/betonnen-trap-werf.webp",
  lift: "/vernast/toegang-lift.webp",
  ladder: "/vernast/toegang-ladder.webp",
  geen: "/vernast/toegang-vernast-v3.webp",
};

const EXTRA_ICONS: Record<string, (props: { size?: number }) => JSX.Element> = {
  rapport: ReportIcon,
  stroom: BoltIcon,
};

/**
 * 1 dekking & extra's · 2 datum · 3 gegevens · 4 betaling · 5 bevestiging.
 *
 * De dekking had tot 04-12-2026 een eigen eerste stap, samen met de vraag waar
 * we leveren. Die werf komt sinds de droogsimulator al uit de postcodevraag
 * vóór het pakket, en wat er dan overbleef was één keuzerij die de bezoeker
 * tegenhield zonder iets nieuws te vragen. De dekking staat nu boven de
 * extra's en de stap zelf is weg.
 *
 * Sinds 04-12-2026 staat ook de leverdatum in stap 1, helemaal bovenaan: de
 * klant kiest eerst zijn dag en scrolt dan door dekking en extra's. Nummer 2
 * wordt daarom niet meer gebruikt. De trechter in Vernast telt niet met deze
 * nummers maar met de delen (zie `boekingStap`).
 */
const STEP_OPTIONS = 1;
const STEP_DETAILS = 3;
const STEP_PAY = 4;
const STEP_DONE = 5;
/**
 * Terug van Stripe, terwijl we bij Stripe navragen of er effectief betaald is.
 *
 * Geen echte stap in de wizard — vandaar het nummer buiten de reeks — maar hij
 * moet er wel zijn. Zonder deze tussenstand kwam de bezoeker na het betalen
 * eerst op stap 1 terecht ("Kies uw dekking"), omdat de wizard nu eenmaal daar
 * start en de bevestiging pas volgt als het antwoord van Stripe binnen is. Wie
 * net afgerekend heeft, ziet dan een halve seconde lang de vraag of hij een
 * dekking wil kiezen — precies het moment waarop je twijfelt of je betaling wel
 * door is.
 */
const STEP_VERIFY = 0;
/**
 * De delen van stap 1, één tegelijk op het scherm (05-12-2026).
 *
 * Alles stond onder elkaar op één lange pagina: kalender, dekking, extra's,
 * condenspomp en verdiepingen. Wie onderaan de knop zocht, scrolde langs vijf
 * vragen tegelijk. Nu toont de pagina één vraag; de stappenrij bovenaan zegt
 * hoeveel er nog komen. Dit is een indeling binnen stap 1; elk deel is wel een
 * eigen stap in de Vernast-trechter (zie `boekingStap`).
 *
 * Sinds 05-12-2026 in deze volgorde: eerst de gegevens (met de vraag hoe we
 * boven geraken), dan de leverdatum, dan de extra's met meteen de betaalknop.
 * De aparte gegevensstap (`STEP_DETAILS`) toont nog alleen de bevestiging van
 * een transportofferte.
 */
type Deel = "gegevens" | "datum" | "extras" | "betaling" | "dekking";

/*
  De avondslots staan erbij omdat werven die overdag dichtzitten anders afhaken,
  maar ze liggen buiten de vaste ronde: die plannen we per rit in. Vandaar het
  `laat`-vlag — de keuze mag gewoon doorgaan, met één regel eronder dat wij het
  uur nog bevestigen. De waarde die naar de order gaat blijft het kale tijdslot.
*/
const SLOTS: { k: string; laat?: boolean }[] = [
  { k: "08:00 – 10:00" },
  { k: "10:00 – 12:00" },
  { k: "13:00 – 15:00" },
  { k: "15:00 – 17:00" },
  { k: "17:00 – 19:00", laat: true },
  { k: "19:00 – 21:00", laat: true },
];
const LATE_SLOTS = SLOTS.filter((s) => s.laat).map((s) => s.k);
/** Moet gelijk lopen met `HORIZON_DAYS` in `api/availability.ts`. */
const AVAILABILITY_HORIZON_DAYS = 60;


type CustomerType = "part" | "pro";

/** Wat de bezoeker koos, bewaard over de omweg langs Stripe heen. */
interface StoredBooking {
  options: BookingOptions;
  customer: Customer;
  customerType: CustomerType;
  startDate: string;
  slot: string;
  /** Het tijdslot van de ophaling; stond eerst vast op dat van de levering. */
  endSlot?: string;
  /**
   * De Stripe-sessie van de vorige poging, en dus de hold die daarbij hoort.
   *
   * Dit stond eerst alleen in React-state, en dat was precies één pagina-lading
   * te kort. Wie via Bancontact, iDEAL of Apple Pay betaalt, verlaat de pagina
   * en komt terug op een verse React-boom: het sessie-ID was dan weg, ging niet
   * meer mee als `previousSessionId`, en dus liet de server de oude hold staan.
   * De beschikbaarheidscontrole zag daarop zijn eigen reservatie, gaf een 409,
   * en de wizard schoof de bezoeker terug naar de datumstap — een half uur lang,
   * tot de hold vanzelf verliep. Hetzelfde gold na een refresh of een klik op
   * "terug" in de browser.
   */
  sessionId?: string;
}

const STORAGE_KEY = "vernast-boeking";
/** Het betaalpaneel van een lopende Bancontact-betaling (desktop), voor na een herlaadbeurt. */
const BC_STORAGE_KEY = "vernast-boeking-bc";

/** Wat het Bancontact-paneel op een computer toont. */
interface BcPaneel {
  /** De QR-afbeelding van Bancontact. */
  qr: string;
  /** Het bedrag dat Bancontact vraagt, in centen (van de server, nooit herberekend). */
  cents: number;
  /** Tot wanneer de toestellen vastliggen (ms sinds epoch). */
  tot: number;
}

function leesBcPaneel(raw: string | null): BcPaneel | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Partial<BcPaneel>;
    if (typeof p.qr === "string" && p.qr.startsWith("https://") && typeof p.cents === "number" && typeof p.tot === "number") {
      return { qr: p.qr, cents: p.cents, tot: p.tot };
    }
  } catch {
    // Oude vorm of iets onleesbaars: geen paneel, de navraag loopt gewoon door.
  }
  return null;
}

function readStored(): StoredBooking | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredBooking) : null;
  } catch {
    return null;
  }
}

function writeStored(booking: StoredBooking): void {
  if (typeof sessionStorage === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
  } catch {
    // Privémodus zonder sessionStorage: de betaling kan gewoon doorgaan.
  }
}

interface Customer {
  name: string;
  tel: string;
  mail: string;
  company: string;
  vat: string;
  addr: string;
  post: string;
  /**
   * Het land van de werf. Zonder dit veld is een postcode dubbelzinnig — 4000
   * is Luik én Tiel — en de transportvergoeding hangt eraan. Staat daarom
   * samen met de postcode in stap 1, vóór de prijs op het scherm komt.
   */
  land: Land;
  /**
   * De gemeente van de werf. Stond er lang niet bij, omdat het portaal genoeg
   * had aan straat en postcode. De bevestigingsmail toont het leveradres wél
   * volledig, en een adres zonder gemeente leest daar als een fout.
   */
  city: string;
  ok: boolean;
}

/**
 * De bestelling zoals `api/checkout-session` ze samenvat: wat er geleverd wordt
 * en wanneer, zonder wie het besteld heeft. Alles kan leeg zijn — een sessie van
 * vóór deze samenvatting draagt de metadata niet die ze uitleest.
 */
interface OrderSummary {
  package: string;
  devices: string[];
  deliveryDate: string;
  deliverySlot: string;
  rentalStart: string;
  rentalEnd: string;
  rentalDays: number | null;
  total: number | null;
  /** Hetzelfde totaal excl. btw: de conversiewaarde voor Google Ads. */
  totalExcl: number | null;
  paid: number | null;
  balance: number | null;
}

const EMPTY_CUSTOMER: Customer = {
  name: "",
  tel: "",
  mail: "",
  company: "",
  vat: "",
  addr: "",
  post: "",
  land: "BE",
  city: "",
  ok: false,
};

/**
 * "donderdag 10 september" uit een ISO-datum uit de sessie.
 *
 * Middaguur erbij: een kale datum leest als UTC-middernacht, en dat is in
 * Brussel de dag ervoor — de klant zou zijn levering een dag te vroeg zien
 * staan. Wat geen datum blijkt, tonen we onveranderd; onleesbaar is beter dan
 * "Invalid Date" op een bevestiging.
 */
function longDate(iso: string, taal: Taal): string {
  const date = new Date(`${iso}T12:00:00`);
  return Number.isNaN(date.getTime()) ? iso : langeDatum(date, taal);
}

/** `formatLongDate` in de taal van de pagina; Nederlands blijft exact het oude. */
function langeDatum(date: Date, taal: Taal): string {
  return taal === "nl"
    ? formatLongDate(date)
    : date.toLocaleDateString(NUMBER_LOCALE[taal], { weekday: "long", day: "numeric", month: "long" });
}

/**
 * Mag de boeking afgerekend worden?
 *
 * `leverbaar` hoort hierbij en niet alleen in `api/checkout.ts`: zonder
 * bruikbare postcode staat er een totaal zónder transportvergoeding op het
 * scherm, en boven 200 km rijden we helemaal niet. Dat moet tegengehouden
 * worden vóór de betaling, niet erna.
 */
function isComplete(c: Customer, type: CustomerType, leverbaar: boolean): boolean {
  const proOk = type !== "pro" || (c.company.trim().length > 1 && c.vat.trim().length > 8);
  return (
    leverbaar &&
    c.name.trim().length > 1 &&
    isValidEmail(c.mail) &&
    !nepEmail(c.mail) &&
    isValidPhone(c.tel) &&
    c.addr.trim().length > 3 &&
    c.post.trim().length === 4 &&
    c.city.trim().length > 1 &&
    proOk &&
    c.ok
  );
}

const VerhuurBoekingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const taal = useTaal();
  const t = useCopy(BOEKING_COPY);
  const lp = useLokaalPad();
  const seo = useSeo("verhuurBoeking");
  /*
    Alleen weergave. Nederlands houdt `euro()` ("€ 29,00"), zodat die pagina
    tekst-identiek blijft; Frans krijgt "29,00 €". Wat Stripe int, rekent
    `api/checkout.ts` zelf uit.
  */
  const eur = (n: number) => (taal === "nl" ? euro(n) : formatEuro(n, taal));
  const datumLang = (d: Date) => langeDatum(d, taal);
  const cover_ = useMemo(() => coverInTaal(taal), [taal]);
  const extras_ = useMemo(() => extrasInTaal(taal), [taal]);
  const ladderFee = taal === "nl" ? `€ ${LADDER_FEE}` : formatEuro(LADDER_FEE, taal, 0);
  const voorzienFee = taal === "nl" ? `€ ${ACCESS_PROVISION_FEE}` : formatEuro(ACCESS_PROVISION_FEE, taal, 0);
  const config = useMemo(() => parseConfig(searchParams), [searchParams]);

  // Na de omweg langs Stripe is de React-state weg; wat de bezoeker koos komt
  // dan terug uit sessionStorage.
  const stored = useMemo(readStored, []);

  /*
    Staat er een `session_id` in de adresbalk, dan komt de bezoeker net van de
    betaalpagina en start de wizard op de controlestand in plaats van op stap 1.
    Bewust in de initializer: één render later is te laat, dan heeft hij de
    dekkingsstap al zien staan.
  */
  const [step, setStep] = useState(() =>
    searchParams.get("session_id") || searchParams.get("bc") ? STEP_VERIFY : STEP_OPTIONS,
  );
  const [deel, setDeel] = useState<Deel>("datum");
  const [toonGegevensFout, setToonGegevensFout] = useState(false);
  /* Telefoonfout pas na het verlaten van het veld, niet bij het eerste cijfer. */
  const [telGezien, setTelGezien] = useState(false);
  /*
    Elk deel van stap 1 is een eigen trechterstap, in de volgorde waarin het voorbijkomt
    (datum → gegevens → extra's → betaling, zie `boekingStap`). Tot 08-12-2026 hielden de
    delen een oud nummer (13 → 14 → 12 → 15) en las Vernast wie bij de extra's zat als
    gestopt vóór de datum die hij al gekozen had.
  */
  const funnelStep =
    // De dekking staat boven de extra's en telt als dezelfde stap.
    step === STEP_OPTIONS ? boekingStap(deel === "dekking" ? "extras" : deel)
      : step === STEP_DETAILS ? boekingStap("gegevens")
      : step === STEP_PAY ? boekingStap("betaling")
      : null;
  const { trackSubmit } = useFunnelMeting({ step: funnelStep?.index ?? null, stepKey: funnelStep?.key });
  /*
    De dekkingsstap is voorlopig weg (05-12-2026): de keuze riep twijfel op —
    schade, diefstal — net voor het boeken. Zonder keuze geldt de dekking die
    bij elke huur zit, `basis`, € 0. Níét de oude standaard "comfort": dan
    betaalde de klant € 29 voor iets wat hij nooit te zien kreeg. Ook een
    bewaarde keuze uit een eerdere sessie telt daarom niet mee.
  */
  const [cover, setCover] = useState("basis");
  const [toonStap1Fouten, setToonStap1Fouten] = useState(false);
  const [extras, setExtras] = useState<Record<string, boolean>>(() =>
    Object.fromEntries((stored?.options.extras ?? []).map((k) => [k, true]))
  );
  // Extra toestellen die de bezoeker op de pakketpagina al zag (uit de
  // droogsimulator) gaan voor; anders wat er na Stripe bewaard was.
  const [dev] = useState<Record<DeviceKey, number>>(() => {
    const uitLink = extraUitQuery(searchParams);
    const bron = Object.keys(uitLink).length > 0 ? uitLink : (stored?.options.dev ?? {});
    return { small: bron.small ?? 0, medium: bron.medium ?? 0, axiaal: bron.axiaal ?? 0, kachel: bron.kachel ?? 0 };
  });
  // null = de klant liet het standaardaantal staan: één pomp per bouwdroger.
  const [pumps, setPumps] = useState<number | null>(stored?.options.pumps ?? null);
  const floors = config.floors ?? normalizeOptions(stored?.options).floors;
  /*
    Komt de toegang uit de simulator (`&toegang=`), dan is ze beantwoord en
    vragen we ze hier niet opnieuw tussen de contactgegevens.
  */
  const toegangUitLink = useMemo(() => toegangUitQuery(searchParams), [searchParams]);
  /*
    Het droogdoel uit de simulator (calculator V3): afwerking en verwarming reizen
    mee in de link en gaan met de order naar het portaal, zodat Vernast bij de
    eindmeting weet naar welk doel er gedroogd werd. De server filtert opnieuw.
  */
  const droogdoelUitLink = useMemo(() => {
    const d = droogdoelUitQuery(searchParams);
    return d.afwerking || d.verwarming ? d : null;
  }, [searchParams]);
  const [access, setAccess] = useState<Access>(() => toegangUitLink ?? normalizeOptions(stored?.options).access);
  /*
    Vast op de enige leverwijze uit `DELIVERY`: de keuzekaart is weg, maar de
    waarde blijft meereizen naar de order en de prijsberekening.
  */
  const [delivery] = useState(stored?.options.delivery ?? DELIVERY[0].k);
  /*
    De standaarddatum (morgen) komt pas na mount: bij de prerender is "morgen"
    de dag na de build, in de browser de dag na vandaag. Uit de initializer gaf
    dat een hydratatiefout waarna React de hele pagina opnieuw opbouwde.
  */
  const [startDate, setStartDate] = useState(() => stored?.startDate ?? "");
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(isoDate(new Date()));
    setStartDate((current) => current || isoDate(addDays(new Date(), 1)));
  }, []);
  const [slot, setSlot] = useState(stored?.slot ?? SLOTS[1].k);
  /*
    De ophaling kreeg altijd het tijdslot van de levering. Dat klopt zelden: wie
    's ochtends laat leveren omdat de werf dan open is, is bij het ophalen vaak
    net niet ter plaatse. Eigen keuze dus, met het leverslot als startwaarde —
    dat blijft het meest voorkomende antwoord. Het raakt de prijs niet: de
    huurtermijn komt uit het pakket en verandert hier niet.
  */
  /*
    Het ophaaluur kiest de klant niet meer (05-12-2026): de keuzelijst stond er
    naast een ophaaldag die hij evenmin kiest. Het slot gaat wel nog mee in de
    order, als vertrekpunt voor de planning.
  */
  const [endSlot] = useState(stored?.endSlot ?? stored?.slot ?? SLOTS[1].k);
  const [customerType, setCustomerType] = useState<CustomerType>(stored?.customerType ?? "part");
  /*
    De pakketpagina laat al kiezen tussen online betalen en betalen bij de
    installatie (`&betaal=`). Die klik weegt zwaarder dan een opgeslagen poging
    van eerder: wie net "betalen bij installatie" aanklikte, moet hier niet
    opnieuw online voorgeselecteerd zien staan.
  */
  const [payment, setPayment] = useState<PaymentChoice>(() => {
    const gekozen = searchParams.get("betaal");
    if (gekozen === "online" || gekozen === "levering") return gekozen;
    return stored?.options.payment ?? "online";
  });
  /*
    Samengevoegd en niet zomaar overgenomen: wie tijdens een betaling in
    sessionStorage staat met een boeking van vóór het gemeenteveld, mist die
    sleutel. Zonder deze merge komt dat veld als `undefined` terug — een input
    die van ongecontroleerd naar gecontroleerd springt, en een `.trim()` die
    eruit klapt.
  */
  /*
    De postcode die de calculator in de adresbalk zette. Alleen als beginwaarde:
    wat er al in sessionStorage staat wint, anders overschrijft een gedeelde
    link het adres dat de bezoeker zelf net getypt heeft.
  */
  const uitQuery = useMemo(() => leverzoneUitQuery(searchParams), [searchParams]);
  /*
    Vraagt de wizard nog waar we leveren? Alleen wanneer de bezoeker zonder
    werf binnenkomt. De droogsimulator vraagt de postcode vóór het pakket en
    geeft ze door in de adresbalk; wie daar vandaan komt kreeg hier dezelfde
    vraag een tweede keer. Eén keer vastgelegd bij het openen, niet afgeleid van
    `leverzone`: anders verdwijnt het veld onder de handen van wie het net
    invult.
  */
  const [werfOnbekend] = useState(
    () => !leverzoneUitQuery(searchParams) && !zoneVoor(stored?.customer?.land ?? "BE", stored?.customer?.post ?? ""),
  );
  const [customer, setCustomer] = useState<Customer>(() => {
    const basis: Customer = {
      ...EMPTY_CUSTOMER,
      ...(uitQuery ? { post: uitQuery.postcode, land: uitQuery.land } : {}),
      // Wat de bezoeker op het startscherm van de simulator al gaf (zie contactVooraf.ts).
      ...(typeof window !== "undefined" ? leesContact() : {}),
      ...stored?.customer,
    };
    // De klant uit een pakketvoorstel van Vernast (zie voorstelKlant.ts): enkel wat nog leeg is.
    return typeof window !== "undefined" ? vulLegeVelden(basis, leesVoorstelKlant()) : basis;
  });
  // Kwam het voorstel pas binnen na het openen van deze pagina: lege velden aanvullen.
  useEffect(() => {
    const vul = () => setCustomer((c) => vulLegeVelden(c, leesVoorstelKlant()));
    window.addEventListener(VOORSTEL_KLANT_EVENT, vul);
    return () => window.removeEventListener(VOORSTEL_KLANT_EVENT, vul);
  }, []);
  /*
    Terug naar het pakket mét de werf (09-12-2026): zonder postcode en toegang
    in de adresbalk vroeg de pakketpagina — en daarna de boeking — de postcode
    opnieuw, terwijl de bezoeker ze in de simulator al gaf.
  */
  const terugWerf = `${leverzoneNaarQuery(
    uitQuery?.land ?? (customer.land || null),
    uitQuery?.postcode ?? (customer.post || null),
  )}${toegangNaarQuery(toegangUitLink ?? null)}${droogdoelUitLink ? droogdoelNaarQuery(droogdoelUitLink) : ""}`;
  /*
    De werf zoals de zoeker ze toont. De postcode blijft de waarheid voor het
    tarief; de gemeente gaat mee naar het leveradres in stap 3, zodat de
    bezoeker ze daar niet nog eens hoeft te typen.
  */
  const leverplaats = useMemo<Plaats | null>(
    () =>
      /^\d{4}$/.test(customer.post)
        ? { land: customer.land, postcode: customer.post, naam: customer.city }
        : null,
    [customer.land, customer.post, customer.city],
  );
  const kiesLand = useCallback((land: Land) => {
    setCustomer((c) => ({ ...c, land }));
  }, []);
  /*
    De betaalde boeking naar Google Tag Manager, naast de `submit` die naar
    Vernast gaat. Eén functie voor de drie wegen die hier op "betaald"
    uitkomen — Stripe, Bancontact Pro en de QR op het scherm — zodat de
    conversie niet aan één betaalmethode hangt.

    `transactie_id` is de referentie van de order: deze pagina is herlaadbaar
    (de bezoeker komt met `?session_id=` terug van Stripe en kan verversen), en
    daarop ontdubbelt Google. De gegevens van de klant gaan mee voor verbeterde
    conversies; `meldConversie` laat ze vallen zonder toestemming voor marketing.
  */
  const meldBetaaldeBoeking = useCallback(
    (referentie: string, order: OrderSummary | null) => {
      meldConversie(
        EVENTS.boekingBetaald,
        {
          waarde: order?.totalExcl ?? null,
          transactie_id: referentie,
          wat: order?.package ?? null,
          huurdagen: order?.rentalDays ?? undefined,
          nu_betaald: order?.paid ?? undefined,
          saldo: order?.balance ?? undefined,
        },
        {
          email: customer.mail,
          telefoon: customer.tel,
          naam: customer.name,
          postcode: customer.post,
          land: customer.land,
        },
      );
    },
    [customer.mail, customer.tel, customer.name, customer.post, customer.land],
  );
  const kiesLeverplaats = useCallback((p: Plaats | null) => {
    setCustomer((c) =>
      p
        ? { ...c, land: p.land, post: p.postcode, city: p.naam || c.city }
        : { ...c, post: "" },
    );
  }, []);
  /*
    Gemeente uit de postcode (07-12-2026, op vraag): de simulator geeft alleen
    de postcode door, dus het veld stond leeg terwijl we de plaats al kennen.
    Eén plaats → meteen ingevuld; meerdere deelgemeenten → keuzelijst.
  */
  const [gemeenten, setGemeenten] = useState<string[]>([]);
  useEffect(() => {
    if (!/^\d{4}$/.test(customer.post)) {
      setGemeenten([]);
      return;
    }
    let weg = false;
    void import("@/data/plaatsen").then(({ PLAATSEN }) => {
      if (weg) return;
      // De gemeente zelf eerst (2500 → Lier, niet Koningshooikt), deelgemeenten erna.
      const lijst = plaatsenOpPostcode(PLAATSEN, customer.land === "NL" ? "NL" : "BE", customer.post);
      setGemeenten(lijst);
      if (lijst.length) setCustomer((c) => (c.city.trim() ? c : { ...c, city: lijst[0] }));
    });
    return () => {
      weg = true;
    };
  }, [customer.post, customer.land]);

  const telFout = (telGezien || toonGegevensFout) && customer.tel.trim() !== "" && !isValidPhone(customer.tel);
  /*
    Is de gemeente uit de postcode bekend? Dan geen gemeenteveld meer (07-12-2026,
    op vraag): ze staat bij het adres. `gemeenten` bevat ze, en de stad in het
    formulier is er een van — tik je zelf iets anders, dan blijft het veld.
  */
  const gemeenteBekend = gemeenten.length > 0 && gemeenten.includes(customer.city);

  /*
    Straatvoorstellen via api/straten (OpenStreetMap), zolang er nog geen
    huisnummer staat: daarna weet de klant zijn straat al.
  */
  const [straten, setStraten] = useState<string[]>([]);
  useEffect(() => {
    const q = customer.addr.trim();
    if (q.length < 3 || /\d/.test(q) || !/^\d{4}$/.test(customer.post)) {
      setStraten([]);
      return;
    }
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => {
      const qs = new URLSearchParams({ q, pc: customer.post, gem: customer.city, land: customer.land === "NL" ? "NL" : "BE" });
      fetch(`/api/straten?${qs}`, { signal: ctrl.signal })
        .then((r) => (r.ok ? r.json() : { straten: [] }))
        .then((d: { straten?: unknown }) => {
          const lijst = Array.isArray(d.straten) ? d.straten.filter((s): s is string => typeof s === "string") : [];
          // Staat de volledige straatnaam er al, dan hoeft de lijst niet meer.
          setStraten(lijst.some((s) => s.toLowerCase() === q.toLowerCase()) ? [] : lijst);
        })
        .catch(() => undefined);
    }, 220);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [customer.addr, customer.post, customer.city, customer.land]);

  const [fotoGroot, setFotoGroot] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [overzOpen, setOverzOpen] = useState(false);
  // Escape sluit de vergrote foto, en de pagina scrolt er niet onder mee.
  useEffect(() => {
    if (!fotoGroot) return;
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFotoGroot(false);
    };
    const vorig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", toets);
    return () => {
      document.body.style.overflow = vorig;
      window.removeEventListener("keydown", toets);
    };
  }, [fotoGroot]);
  const [reference, setReference] = useState("");
  /*
    Wat er effectief betaald is, zoals `api/checkout-session` het teruggeeft.
    Niet af te leiden uit `config`: die staat in de adresbalk en is een wens,
    geen bestelling. Blijft leeg zolang niemand van Stripe of uit de
    bevestigingsmail terugkomt.
  */
  const [ordered, setOrdered] = useState<OrderSummary | null>(null);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  /*
    De transportofferte: boven 200 km rekent de bezoeker niet online af maar
    laat hij zijn gegevens achter. `verstuurd` schakelt het formulier om naar de
    bevestiging — in dezelfde stap, want een aparte bevestigingsstap zou langs
    de betaalstap moeten die er voor hem niet is.
  */
  const [offerteVerstuurd, setOfferteVerstuurd] = useState(false);

  /*
    Het betaalformulier van Stripe leeft in stap 4. De sleutel wordt pas
    opgehaald wanneer de bezoeker daar aankomt, zodat stripe.js niet meelaadt
    voor wie enkel aan het configureren is.

    De sessie blijft bewaard wanneer hij terugkeert naar zijn gegevens, samen met
    een vingerafdruk van de boeking waarvoor ze gemaakt is. Verandert er niets,
    dan gaat hij terug naar dezelfde sessie in plaats van een tweede aan te
    maken — zie `bookingFingerprint` voor waarom dat belangrijk is.

    Na een pagina-lading — terug van Bancontact, een refresh, de terugknop — komt
    alleen het ID terug uit sessionStorage. Het betaalformulier is dan niet meer
    te heropenen (`clientSecret` leeg), maar het ID is genoeg om de server de
    bijbehorende hold te laten lossen voor hij opnieuw kijkt wat vrij is. Zonder
    dat blokkeert de bezoeker zijn eigen leverdatum; zie `StoredBooking`.
  */
  const [session, setSession] = useState<{
    id: string;
    clientSecret: string;
    fingerprint: string;
  } | null>(() => (stored?.sessionId ? { id: stored.sessionId, clientSecret: "", fingerprint: "" } : null));
  const [stripeJs, setStripeJs] = useState<Promise<StripeJs | null> | null>(null);

  const options: BookingOptions = useMemo(
    () => ({
      cover,
      // Gesorteerd: anders leest het om- en weer aanzetten van een extra als een
      // gewijzigde boeking, puur door de volgorde in het object.
      extras: Object.keys(extras).filter((k) => extras[k]).sort(),
      pumps,
      dev,
      floors,
      access,
      delivery,
      payment,
      land: customer.land,
      postcode: customer.post,
      /*
        De wizard verkoopt geen spoed: de klant plant zijn eigen datum en betaalt
        het tarief van zijn zone. Een losse rit buiten onze ronde regelen we aan
        de telefoon, met het bedrag uit `ZONES[].spoed` erbij.
      */
      spoed: false,
      ...(droogdoelUitLink ? { droogdoel: droogdoelUitLink } : {}),
    }),
    [cover, extras, pumps, dev, floors, access, delivery, payment, customer.land, customer.post, droogdoelUitLink]
  );

  const summary = useMemo(() => bookingSummary(config, options), [config, options]);
  /*
    Beide betaalwijzen naast elkaar in de stap Betaling: elk zijn eigen bedrag,
    uit dezelfde berekening als Stripe — geen eigen 5% hier.
  */
  /* Wat de pompen samen kosten als ze op elke bouwdroger staan — zelfde som als de orderregel. */
  const pompTotaal = useMemo(() => {
    const met = bookingSummary(config, { ...options, pumps: 99 });
    return met.lines.filter((r) => r.l.includes("condenspomp")).reduce((som, r) => som + r.v, 0);
  }, [config, options]);
    const totaalOnline = useMemo(() => bookingSummary(config, { ...options, payment: "online" }).grossTotal, [config, options]);
  const totaalLevering = useMemo(() => bookingSummary(config, { ...options, payment: "levering" }).grossTotal, [config, options]);
  const {
    base: pakketPrijs,
    lines: alleRegels,
    total,
    discount,
    netTotal,
    dryerCount,
    pumps: pumpCount,
    leverzone,
    leverbaar,
  } = summary;
  /*
    Het transport staat niet als aparte regel in beeld (07-12-2026, op vraag),
    maar zit in het bedrag van het pakket. Verbergen zonder meetellen zou een
    optelsom geven die niet klopt; zo blijft het totaal tot op de cent gelijk aan
    wat Stripe int. De berekening zelf (en de Stripe-metadata) verandert niet.
  */
  const isTransport = (r: { l: string }) => r.l.startsWith("Transport zone");
  const base = pakketPrijs + alleRegels.filter(isTransport).reduce((som, r) => som + r.v, 0);
  const rows = alleRegels.filter((r) => !isTransport(r));

  /*
    Boven 200 km ligt er geen vast tarief. De bezoeker wordt daar niet
    weggestuurd: hij stelt zijn pakket gewoon samen en ziet de huurprijs, alleen
    rekent hij niet online af — wij zetten er een vervoersprijs bij en bellen
    terug. Zie `api/transport-offerte.ts`.
  */
  const offerte = leverzone !== null && !leverbaar;

  const goTo = (n: number) => setStep(n);

  /*
    Zonder werf geen transport en dus geen juist totaal. Alleen wie het veld te
    zien krijgt wordt hier tegengehouden (zie `werfOnbekend`); wie uit de
    simulator komt heeft zijn postcode al in de adresbalk. De dekking staat
    standaard op "Eigen risico € 250" (comfort) — daar rekent de samenvatting al
    mee, dus een lege keuze zou het totaal tegenspreken. De knop blijft klikbaar
    maar wijst aan wat ontbreekt; een grijze knop zonder uitleg leest als een
    kapotte wizard.
  */
  /*
    Volgorde sinds 07-12-2026: eerst wanneer (levering), dan wie, dan de
    extra's en pas op het einde hoe er betaald wordt. De klant beslist zo
    eerst over de oplossing en de beschikbaarheid, en pas als laatste over geld.
  */
  const delen: Deel[] = ["datum", "gegevens", "extras", "betaling"];
  const deelIndex = Math.max(0, delen.indexOf(deel));
  // De stap Betaling heeft zijn eigen besteloverzicht; de zijkolom alleen nog bij het betaalformulier.
  const toonOverzicht = step === STEP_PAY;

  const naarDeel = (d: Deel) => setDeel(d);

  /*
    Elke stap begint bovenaan (07-12-2026). Het zachte scrollen gebeurde vóór
    de nieuwe stap er stond: de pagina werd intussen korter of langer, de
    animatie brak af en op gsm landde "Verder naar betaling" halverwege. Nu
    springt het meteen, ná de render en vóór de paint. Wie naar een fout
    gestuurd wordt (`naarDeelEnScroll`) scrolt 60 ms later alsnog door.
  */
  const eersteRender = useRef(true);
  useLayoutEffect(() => {
    if (eersteRender.current) {
      eersteRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [deel, step]);

  /*
    Het blok met de fout staat misschien niet op het scherm: eerst terug naar
    dat deel, dan pas scrollen — na de render, anders bestaat het element nog niet.
  */
  const naarDeelEnScroll = (d: Deel, id: string, block: ScrollLogicalPosition) => {
    setDeel(d);
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block }), 60);
  };

  /*
    De gegevens zonder het akkoord met de voorwaarden: dat vinkje staat sinds
    05-12-2026 bij de betaalknop, op het einde. De werf (postcode) wordt
    sinds 07-12-2026 in de stap Leverdatum gecontroleerd, waar ze gevraagd wordt.
  */
  // De postcode telt hier niet mee: die komt uit de calculator of uit de
  // werfvraag in de stap Leverdatum. Bij het afrekenen controleert
  // `isComplete` haar wel.
  const gegevensOk = isComplete({ ...customer, ok: true, post: customer.post || "0000" }, customerType, true);

  /*
    Het oordeel over het e-mailadres (zie emailControle.ts): bij het verlaten
    van het veld, en nog eens bij "Verder" als dat nog niet gebeurde. Het hoort
    bij één adres; wie het aanpast, wist het.
  */
  const [mailOordeel, setMailOordeel] = useState<{ voor: string; oordeel: MailOordeel } | null>(null);
  const mailFout = mailOordeel && mailOordeel.voor === customer.mail && !mailOordeel.oordeel.ok ? mailOordeel.oordeel : null;
  const controleerMail = useCallback(async (mail: string): Promise<boolean> => {
    if (!isValidEmail(mail)) return false;
    const oordeel = await controleerEmail(mail);
    setMailOordeel({ voor: mail, oordeel });
    return oordeel.ok;
  }, []);

  /** "Verder" onder een deel: controleer alleen wat dat deel vroeg. */
  const verderNaDeel = () => {
    if (deel === "gegevens" && !gegevensOk) {
      setToonGegevensFout(true);
      return;
    }
    if (deel === "gegevens" && !(mailOordeel?.voor === customer.mail && mailOordeel.oordeel.ok)) {
      void controleerMail(customer.mail).then((ok) => {
        if (!ok) return;
        bewaarGegevensContact(customer.mail, customer.tel);
        naarDeel(delen[deelIndex + 1]);
      });
      return;
    }
    // Vóór de overgang: het trechterevent van de extra's neemt het contact mee.
    if (deel === "gegevens") bewaarGegevensContact(customer.mail, customer.tel);
    // Zonder werf geen transport en geen juist totaal: eerst de plaats kiezen.
    if (deel === "datum" && !leverzone) {
      setToonStap1Fouten(true);
      naarDeelEnScroll("datum", "stap1-plaats", "center");
      return;
    }
    if (deel === "datum" && nextBlocked === "vol") {
      naarDeelEnScroll("datum", "stap1-datum", "start");
      return;
    }
    const volgende = delen[deelIndex + 1];
    if (volgende) naarDeel(volgende);
  };

  /*
    Afrekenen staat onder de extra's. Een dag die intussen vol raakte stuurt
    terug naar de kalender, in plaats van een knop die niets doet.
  */
  const afrekenen = () => {
    if (!leverzone) {
      setToonStap1Fouten(true);
      naarDeelEnScroll("datum", "stap1-plaats", "center");
      return;
    }
    if (nextBlocked === "vol") {
      naarDeelEnScroll("datum", "stap1-datum", "start");
      return;
    }
    if (!bancontact) {
      void payAndConfirm();
      return;
    }
    if (gsm) {
      void payAndConfirm();
      return;
    }
    if (methode === "overschrijving" && overschrijvingMogelijk(startDate)) {
      void betaalViaOverschrijving();
      return;
    }
    void payAndConfirm("kaart");
  };

  /*
    Eén keuze, dus één klik: wie een dekking kiest gaat meteen door naar de
    extra's. Even wachten, zodat de gekozen kaart nog zichtbaar oplicht.
  */
  const kiesDekking = (k: typeof cover) => {
    setCover(k);
    window.setTimeout(() => naarDeel("extras"), 260);
  };

  /*
    Deze pagina is opnieuw geladen terwijl er nog een betaalpoging openstond:
    een refresh, de terugknop, of een omweg langs Bancontact die niet op een
    betaling uitliep. De bezoeker staat dus niet meer op het betaalscherm, en de
    toestellen die daarvoor apart lagen horen terug in de pot.

    Zonder dit botst hij op zijn eigen reservatie: de datumstap ziet zijn hold
    als een volle dag en schuift zijn levering weken vooruit, en het afrekenen
    loopt op een 409 vast — een half uur lang, tot de hold vanzelf verliep.

    Niet wanneer Stripe hem terugstuurt met een `session_id`: dan gaat het net
    om die sessie en kan er zelfs betaald zijn. De server weigert een betaalde
    sessie los te laten, maar we hoeven er ook niet naar te vragen.
  */
  useEffect(() => {
    const staleId = stored?.sessionId;
    const email = stored?.customer.mail;
    if (!staleId || !email || searchParams.get("session_id")) return;
    void fetch("/api/booking-release", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId: staleId, email }),
    }).catch(() => {
      // Lukt het niet, dan valt de bezoeker terug op het oude gedrag: de hold
      // verloopt binnen het half uur vanzelf.
    });
    // Eén keer, bij het laden van de pagina: `stored` komt uit een useMemo zonder
    // afhankelijkheden en verandert dus niet meer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
    Stripe.js alvast binnenhalen zodra de bezoeker zijn gegevens invult.

    Zonder dit liep het serieel: eerst `POST /api/checkout` (ruim een seconde,
    want daar zitten de beschikbaarheidscontrole en het aanmaken van de sessie
    in), en pas als die terug was begon js.stripe.com te downloaden. Gemeten op
    productie duurde het daardoor bijna vier seconden voor de betaalknoppen
    bruikbaar waren.

    Het gewone ingangspunt van `@stripe/stripe-js` injecteert het script als
    neveneffect van de import — `loadStripe` hoeft daar niet voor aangeroepen te
    worden, en de sleutel is hier dus nog niet nodig. Wie het formulier invult,
    heeft die tijd toch nodig; tegen de tijd dat hij op betalen klikt staat
    Stripe klaar. (`/pure` zou dit juist uitschakelen — niet gebruiken.)
  */
  useEffect(() => {
    if (step !== STEP_DETAILS) return;
    void import("@stripe/stripe-js");
  }, [step]);

  const days = dryingDays(config);
  /*
    De huurperiode is niet meer voor elk pakket twee weken: bij een vast pakket
    ligt ze in de catalogus, afgeleid uit de materiaaldikte. Stond hier nog de
    vaste `FIXED_WEEKS`, dan beloofde de boekingspagina veertien dagen terwijl er
    eenentwintig aangerekend werden.
  */
  const rentalWeeks = configWeeks(config);
  const rentalDays = rentalWeeks * 7;
  const start = startDate ? new Date(startDate) : null;
  const end = start ? addDays(start, rentalDays) : null;
  const tooShort = rentalDays < days;

  /*
    Volle leverdatums. Wordt opgehaald zodra de bezoeker bij de datumstap komt,
    zodat een dag waarop de toestellen al ingepland staan meteen zichtbaar is in
    plaats van pas bij het afrekenen. De harde controle staat in
    `api/checkout.ts`; dit is er om die 409 te voorkomen, niet om hem te vervangen.
  */
  const [horizonDates, setHorizonDates] = useState<string[]>([]);
  /*
    Alleen een vlag, geen boodschap meer. Toen de beschikbaarheid even onbereikbaar
    was stond hier een waarschuwing in beeld die de bezoeker vooral deed twijfelen;
    hij kan gewoon verder en wij bevestigen toch. Wat de vlag wél moet blijven doen:
    het automatisch verzetten naar de eerstvolgende vrije dag tegenhouden, want
    zonder lijst weten we niet welke dag dat is.
  */
  const [datesUnknown, setDatesUnknown] = useState(false);
  const [loadingDates, setLoadingDates] = useState(false);

  /*
    Datums die `api/checkout` hard heeft afgewezen. Die horen apart van de lijst
    hierboven: die reikt maar 60 dagen ver, en de fetch bij het terugkeren naar
    deze stap overschreef de afwijzing meteen. Gevolg: de bezoeker belandde na een
    409 op de datumstap zonder één woord uitleg, met de knop gewoon open — en liep
    zo opnieuw tegen dezelfde volle dag aan.
  */
  const [rejectedDates, setRejectedDates] = useState<string[]>([]);

  const blockedDates = useMemo(
    () => [...new Set([...horizonDates, ...rejectedDates])],
    [horizonDates, rejectedDates]
  );

  useEffect(() => {
    if (step !== STEP_OPTIONS) return;
    let active = true;
    setLoadingDates(true);
    setDatesUnknown(false);

    fetch("/api/availability", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ config, options }),
    })
      .then(async (r) => {
        const data = (await r.json()) as { blocked_start_dates?: string[]; error?: string };
        if (!r.ok) throw new Error(data.error ?? "onbereikbaar");
        return data;
      })
      .then((data) => {
        if (!active) return;
        setHorizonDates(data.blocked_start_dates ?? []);
      })
      .catch(() => {
        if (!active) return;
        /*
          Wel zeggen dat we het niet weten, niet de stap sluiten. Dat laatste
          stond hier eerst, en op 13-08-2026 lag de boeking daardoor plat toen
          de pooler aan de Vernast-kant een minuut hikte: de wizard had een lege
          lijst, dus geen enkele datum kon nog verder. De harde controle in
          `api/checkout.ts` staat er nog steeds en stuurt de bezoeker met een
          409 terug naar deze stap — die mag deze route dus doorlaten, precies
          zoals `usePickupAvailability` dat op de afhaalpagina doet.
        */
        setHorizonDates([]);
        reportBookingEvent({ code: "wizard_beschikbaarheid_onbereikbaar", config, options });
        setDatesUnknown(true);
      })
      .finally(() => {
        if (active) setLoadingDates(false);
      });

    return () => {
      active = false;
    };
  }, [step, config, options]);

  const dateBlocked = blockedDates.includes(startDate);

  /*
    Kan er op deze dag geleverd worden? Alleen volle dagen vallen af.

    Deze kalender zet géén dagen dicht omdat het onze ritdag niet is: de klant
    plant zijn levering zelf. Dat wij per corridor op een vaste dag rijden is
    onze planning en staat nergens op het scherm; de bundeling waar het tarief
    op steunt komt uit de dispatch en uit de telefonische bevestiging.
  */
  const datumKan = useCallback((iso: string) => !blockedDates.includes(iso), [blockedDates]);

  /**
   * Waarom de stap naar de gegevens dicht blijft — of `null` als hij open mag.
   *
   * Eén bron voor beide "Verder"-knoppen. Ze liepen uiteen: onderaan ging de
   * stap op slot zodra de beschikbaarheid ook maar hikte, terwijl dezelfde knop
   * in de samenvatting rechts álles doorliet, ook een dag die vol stond. Wie de
   * rechtse nam, kwam pas bij het afrekenen tegen een 409 aan.
   */
  const nextBlocked = step !== STEP_OPTIONS ? null : loadingDates ? "laden" : dateBlocked ? "vol" : null;

  /**
   * Ligt de gekozen dag binnen het bereik dat `api/availability` nakijkt? Zo niet,
   * dan weten we alleen wat de harde controle bij het afrekenen ons vertelde en
   * kunnen we niets zeggen over de dagen eromheen.
   */
  const withinHorizon = useMemo(
    () => startDate <= isoDate(addDays(new Date(), AVAILABILITY_HORIZON_DAYS)),
    [startDate]
  );

  /**
   * Eerstvolgende dag waarop dit pakket wél vrij is. Zoekt niet verder dan de
   * horizon van `api/availability`: daarbuiten staat een datum niet in de lijst
   * omdat we het niet weten, niet omdat hij vrij is.
   */
  const nextFreeDate = useMemo(() => {
    if (!startDate || datumKan(startDate)) return null;
    const from = new Date(startDate);
    const horizon = isoDate(addDays(new Date(), AVAILABILITY_HORIZON_DAYS));
    for (let i = 1; i <= AVAILABILITY_HORIZON_DAYS; i++) {
      const candidate = isoDate(addDays(from, i));
      if (candidate > horizon) return null;
      if (datumKan(candidate)) return candidate;
    }
    return null;
  }, [startDate, datumKan]);

  /*
    Een volle dag hoeft de bezoeker niet zelf op te lossen: we schuiven de
    levering meteen naar de eerstvolgende vrije dag en zeggen dat erbij. Alleen
    als er binnen de horizon niets vrij is blijft de stap dicht — dan valt er
    niets te kiezen en moet er gebeld worden.
  */
  const [shiftedDate, setShiftedDate] = useState<{ from: string; to: string } | null>(null);

  useEffect(() => {
    if (step !== STEP_OPTIONS || loadingDates || datesUnknown) return;
    if (!dateBlocked) return;
    if (!nextFreeDate) {
      // Niets vrij binnen de horizon: de stap blijft dicht en de klant moet bellen.
      reportBookingEvent({
        code: "wizard_geen_vrije_datum",
        config,
        options,
        start: startDate,
        blocked: blockedDates.length,
      });
      return;
    }
    reportBookingEvent({
      code: "wizard_datum_verschoven",
      config,
      options,
      start: startDate,
      blocked: blockedDates.length,
    });
    setShiftedDate({ from: startDate, to: nextFreeDate });
    setStartDate(nextFreeDate);
  }, [step, loadingDates, datesUnknown, dateBlocked, nextFreeDate, startDate, config, options, blockedDates]);

  const sessionId = searchParams.get("session_id");
  const cancelled = searchParams.get("betaling") === "geannuleerd";
  /** Terug van de betaalpagina van Bancontact Pro (sandbox): het ondertekende token. */
  const bcToken = searchParams.get("bc");

  /*
    Bancontact Pro (zie `src/lib/bancontactPro.ts`): op een productiedomein de
    echte omgeving, elders de sandbox. De server zegt of ze hier aanstaat; dan
    gaat "betalen" langs Bancontact, met Stripe als keuze "betaal met kaart".
  */
  const [bancontact, setBancontact] = useState(false);
  const [bcTest, setBcTest] = useState(false);
  /** Op een computer: het betaalpaneel met de QR, op onze eigen pagina. */
  const [bcPaneel, setBcPaneel] = useState<BcPaneel | null>(null);
  /** "Betaal met kaart": bezig met wisselen, of waarom het niet lukte. */
  const [bcKaart, setBcKaart] = useState<"" | "bezig" | "betaald" | "nogBezig">("");
  /** "Betaal via overschrijving": bezig, mislukt, of de gegevens om over te schrijven. */
  const [ov, setOv] = useState<"" | "bezig" | "fout">("");
  const [ovGegevens, setOvGegevens] = useState<OverschrijvingGegevens | null>(null);
  /**
   * De klant wisselt van Bancontact naar kaart of overschrijving. De server annuleert
   * dan zelf de Bancontact-betaling; de navraag mag die annulering niet als "de klant
   * heeft geannuleerd" lezen, anders springt de pagina terug terwijl de order er al is.
   */
  const wisselRef = useRef(false);
  /*
    Hoe betaald wordt. Op gsm geen keuze: één knop "Betaal met Bancontact", die de
    bank-app opent (Bancontact Pro). Op een computer twee tegels: online via
    Stripe (Bancontact-kaart met QR of kaartnummer, Visa, Mastercard) of
    overschrijving.
  */
  const [methode] = useState<"online" | "overschrijving">("online");
  /**
   * Computer checkout (08-12-2026): the KBC Bancontact QR above the Stripe form.
   * No choice beforehand; whichever is paid first wins (see `api/checkout.ts`).
   */
  const [qrPaneel, setQrPaneel] = useState<QrPaneel | null>(null);
  // Pas na het laden: de pagina wordt vooraf gerenderd, zonder `window`.
  const [gsm, setGsm] = useState(false);
  useEffect(() => {
    setGsm(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  /** Klok voor "gereserveerd tot": om de halve minuut opnieuw tekenen. */
  const [nu, setNu] = useState(() => Date.now());
  useEffect(() => {
    if (!bcPaneel) return;
    const id = window.setInterval(() => setNu(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, [bcPaneel]);
  useEffect(() => {
    let active = true;
    fetch("/api/bancontact-checkout")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { enabled?: boolean; test?: boolean | null } | null) => {
        if (!active) return;
        setBancontact(Boolean(data?.enabled));
        setBcTest(data?.test === true);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  /*
    Terug van Bancontact: om de twee seconden navragen tot de betaling vastligt.
    Bancontact meldt het ook via de callback, maar die bereikt localhost niet en
    kan laat komen; deze navraag erkent en bevestigt dan zelf.
  */
  useEffect(() => {
    if (!bcToken) return;
    // Een nieuwe Bancontact-betaling: een eerdere wissel telt niet meer.
    wisselRef.current = false;
    let active = true;
    let pogingen = 0;
    const stop = (fout: string) => {
      setBcPaneel(null);
      sessionStorage.removeItem(BC_STORAGE_KEY);
      setStep(STEP_OPTIONS);
      setDeel("extras");
      setPayError(fout);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete("bc");
        return next;
      }, { replace: true });
    };
    // Na een herlaadbeurt op de computer: het paneel terug op het scherm.
    const bewaard = leesBcPaneel(sessionStorage.getItem(BC_STORAGE_KEY));
    if (bewaard) setBcPaneel(bewaard);
    const vraag = () => {
      fetch(`/api/bancontact-status?t=${encodeURIComponent(bcToken)}`)
        .then((r) => {
          // Onbekend token of boeking verlopen: niet blijven vragen.
          if (r.status === 404) throw new Error("niet gevonden");
          return r;
        })
        .then((r) => r.json())
        .then((data: { status?: string; reference?: string; order?: OrderSummary }) => {
          if (!active) return;
          if (data.status === "betaald" && data.reference) {
            setReference(data.reference);
            setOrdered(data.order ?? null);
            setStep(STEP_DONE);
            setBcPaneel(null);
            trackSubmit();
            meldBetaaldeBoeking(data.reference, data.order ?? null);
            sessionStorage.removeItem(STORAGE_KEY);
            sessionStorage.removeItem(BC_STORAGE_KEY);
            setSearchParams((prev) => {
              const next = new URLSearchParams(prev);
              next.delete("bc");
              return next;
            }, { replace: true });
            return;
          }
          if (data.status === "mislukt" && wisselRef.current) {
            window.setTimeout(vraag, 2000);
            return;
          }
          if (data.status === "mislukt") {
            sessionStorage.removeItem(BC_STORAGE_KEY);
            stop(t.geannuleerd);
            return;
          }
          // Twintig minuten: zo lang blijft een Bancontact-betaling geldig.
          if (++pogingen >= 600) {
            stop(t.statusNietOpgehaald);
            return;
          }
          window.setTimeout(vraag, 2000);
        })
        .catch((e: unknown) => {
          if (!active) return;
          if (e instanceof Error && e.message === "niet gevonden") stop(t.nietTeruggevonden);
          else if (++pogingen >= 600) stop(t.statusNietOpgehaald);
          else window.setTimeout(vraag, 2000);
        });
    };
    vraag();
    return () => {
      active = false;
    };
    // Zie het Stripe-effect hierboven: `t` hoort bij de URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bcToken]);

  /*
    Computer checkout: while the payment step shows the KBC QR, ask every two
    seconds whether it was scanned and paid. Paid with Stripe instead? Then the
    page leaves this step and the server cancels the QR.
  */
  const qrToken = step === STEP_PAY && qrPaneel?.status === "wacht" ? qrPaneel.token : null;
  useEffect(() => {
    if (!qrToken) return;
    let active = true;
    let timer = 0;
    const vraag = () => {
      fetch(`/api/bancontact-status?t=${encodeURIComponent(qrToken)}`)
        .then(async (r) => {
          if (!active) return;
          if (r.status === 404) {
            setQrPaneel(null);
            return;
          }
          const data = (await r.json().catch(() => ({}))) as { status?: string; reference?: string; order?: OrderSummary };
          if (!active) return;
          if (data.status === "betaald" && data.reference) {
            setQrPaneel((prev) => (prev ? { ...prev, status: "betaald" } : prev));
            setReference(data.reference);
            setOrdered(data.order ?? null);
            trackSubmit();
            meldBetaaldeBoeking(data.reference, data.order ?? null);
            sessionStorage.removeItem(STORAGE_KEY);
            window.setTimeout(() => setStep(STEP_DONE), 900);
            return;
          }
          if (data.status === "mislukt") {
            setQrPaneel((prev) => (prev ? { ...prev, status: "verlopen" } : prev));
            return;
          }
          timer = window.setTimeout(vraag, 2000);
        })
        .catch(() => {
          if (active) timer = window.setTimeout(vraag, 4000);
        });
    };
    timer = window.setTimeout(vraag, 2000);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qrToken]);

  /**
   * Haalt `session_id` en `betaling` uit de adresbalk zodra we ze verwerkt
   * hebben. Blijven ze staan, dan draait deze hele afhandeling opnieuw bij elke
   * refresh of terugknop — en een sessie die intussen vervallen is, of die uit
   * een andere Stripe-omgeving komt, zet de bezoeker dan telkens weer op de
   * gegevensstap met een foutmelding die nergens meer op slaat.
   */
  const clearReturnParams = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("session_id");
        next.delete("betaling");
        return next;
      },
      { replace: true }
    );
  }, [setSearchParams]);

  // Terug van Stripe: pas de bevestiging tonen als Stripe zegt dat er betaald is.
  useEffect(() => {
    if (!sessionId) {
      if (cancelled) {
        setStep(STEP_OPTIONS);
        setDeel("betaling");
        setPayError(t.geannuleerd);
        clearReturnParams();
      }
      return;
    }
    let active = true;
    fetch(`/api/checkout-session?id=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json())
      .then((data: { paid?: boolean; reference?: string; order?: OrderSummary; error?: string }) => {
        if (!active) return;
        if (data.paid && data.reference) {
          setReference(data.reference);
          setOrdered(data.order ?? null);
          setStep(STEP_DONE);
          // Betaald: dit is de conversie. Bij een herladen bevestiging telt de
          // database hem niet dubbel (één submit per sessie).
          trackSubmit();
          meldBetaaldeBoeking(data.reference, data.order ?? null);
          sessionStorage.removeItem(STORAGE_KEY);
        } else {
          /*
            De reden van Stripe hoort in de console, niet op het scherm: "Sessie
            niet gevonden" zegt een klant niets en klinkt alsof zijn boeking weg
            is, terwijl zijn keuzes gewoon klaarstaan. Dit overkomt onder meer
            wie een oude boekings-URL uit zijn geschiedenis opent.
          */
          if (data.error) console.warn(`[boeking] betaalstatus: ${data.error}`);
          setStep(STEP_OPTIONS);
          setDeel("betaling");
          setPayError(t.nietTeruggevonden);
        }
        clearReturnParams();
      })
      .catch(() => {
        if (!active) return;
        setStep(STEP_OPTIONS);
        setDeel("betaling");
        setPayError(t.statusNietOpgehaald);
        clearReturnParams();
      });
    return () => {
      active = false;
    };
    // Zie hierboven: `t` hoort bij de URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, cancelled, clearReturnParams]);

  /**
   * De sessie is niet meer bruikbaar om naar terug te keren — de server kan haar
   * bij deze poging al hebben laten vervallen. Het ID blijft wel staan, zodat een
   * volgende poging de bijbehorende hold alsnog kan laten opruimen.
   */
  const staleSession = () =>
    setSession((prev) => (prev ? { ...prev, clientSecret: "", fingerprint: "" } : null));

  /**
   * Stuurt de volledige configuratie door als transportofferte.
   *
   * Hetzelfde payload-formaat als `payAndConfirm`, zodat de route de huurprijs
   * met dezelfde functies kan herrekenen als de checkout. Wat de browser als
   * bedrag meestuurt telt ook hier nergens mee.
   */
  const vraagOfferte = async () => {
    setPaying(true);
    setPayError("");
    try {
      const response = await fetch("/api/transport-offerte", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          config: Object.fromEntries(new URLSearchParams(configToQuery(config))),
          options,
          customer: { ...customer, type: customerType },
          delivery: { date: startDate, slot, endSlot },
          page_url: typeof window === "undefined" ? "" : window.location.href,
          website: "",
        }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setPayError(data.error ?? "Verzenden lukte niet. Probeer het opnieuw of bel 03 689 90 65.");
        return;
      }
      /*
        Een transportofferte is een lead: de werf ligt buiten de zones, wij
        rekenen de rit door en bellen terug. Geen bedrag — dat bestaat nu nog niet.
      */
      meldConversie(
        EVENTS.offerte,
        { bron: "transport", wat: customer.post || null },
        { email: customer.mail, telefoon: customer.tel, naam: customer.name, postcode: customer.post, land: customer.land },
      );
      setOfferteVerstuurd(true);
      // De bevestiging staat op de vroegere gegevensstap, die verder niets meer toont.
      goTo(STEP_DETAILS);
    } catch {
      setPayError(
        "Wij konden uw aanvraag niet versturen. Controleer uw verbinding, of bel ons op 03 689 90 65.",
      );
    } finally {
      setPaying(false);
    }
  };

  /** Maakt een Stripe-sessie aan en toont het betaalformulier in stap 5. */
  const payAndConfirm = async (via: "standaard" | "kaart" = "standaard", stripeMethode?: "bancontact" | "card") => {
    const metBancontact = bancontact && via !== "kaart";
    setPaying(true);
    setPayError("");
    const booking: StoredBooking = {
      options,
      customer,
      customerType,
      startDate,
      slot,
      endSlot,
      sessionId: session?.id,
    };
    writeStored(booking);

    const payload = {
      config: Object.fromEntries(new URLSearchParams(configToQuery(config))),
      options,
      customer: { ...customer, type: customerType },
      delivery: { date: startDate, slot, endSlot },
    };
    // Een andere methode (Bancontact ↔ kaart) is een andere Stripe-sessie.
    const fingerprint = `${bookingFingerprint(payload)}|${stripeMethode ?? ""}`;

    /*
      Niets gewijzigd sinds de vorige keer: terug naar het betaalformulier dat er
      al staat. Een tweede sessie zou een tweede hold op dezelfde toestellen
      leggen, en dan blokkeert de bezoeker zijn eigen leverdatum.
    */
    if (session && session.fingerprint === fingerprint && stripeJs) {
      setPaying(false);
      goTo(STEP_PAY);
      return;
    }

    try {
      const response = await fetch(
        metBancontact
          ? "/api/bancontact-checkout"
          : `/api/checkout${stripeMethode ? `?methode=${stripeMethode}` : bancontact && !gsm ? "?qr=1" : ""}`,
        {
        method: "POST",
        headers: { "content-type": "application/json" },
        // De vorige sessie gaat mee zodat de server haar laat vervallen en de
        // toestellen teruggeeft vóór hij opnieuw kijkt wat er vrij is.
        // `taal` bepaalt de taal van Stripe en de terugkeer-URL, nooit het
        // bedrag; hij zit bewust niet in de vingerafdruk van de boeking.
        // `herkomst`: hoe deze bezoeker binnenkwam, voor de SEO-cijfers in het
        // portaal. Niet in de vingerafdruk — het verandert niets aan de boeking.
        body: JSON.stringify({ ...payload, previousSessionId: session?.id, taal, herkomst: herkomstVoorCheckout() }),
        },
      );
      const data = (await response.json()) as {
        clientSecret?: string;
        sessionId?: string;
        publishableKey?: string;
        error?: string;
        code?: string;
        blocked_start_dates?: string[];
        /** Alleen Bancontact: de betaalpagina waar de browser heen gaat. */
        checkoutUrl?: string;
        qrcode?: string | null;
        paymentId?: string;
        token?: string;
        cents?: number;
        geldigTot?: number;
        /** Computer checkout: the KBC QR shown above the Stripe form. */
        qr?: { qrcode: string; token: string; cents: number } | null;
      };
      /*
        Iemand is ons voor geweest tussen het kiezen van de datum en het klikken
        op betalen. Terug naar de datumstap met de verse lijst, anders staat de
        bezoeker naar een foutmelding te kijken zonder te zien wat hij eraan kan
        doen.
      */
      if (response.status === 409 && data.code === "niet_beschikbaar") {
        /*
          Onthouden dat déze dag geweigerd is, los van de horizonlijst — die wordt
          bij het terugkeren naar stap 3 opnieuw opgehaald en zou de afwijzing
          anders meteen wegvegen. Zo ziet de bezoeker wél waarom hij terug is, en
          schuift de wizard hem naar de eerstvolgende vrije dag.
        */
        const geweigerd = data.blocked_start_dates?.length
          ? data.blocked_start_dates
          : [startDate];
        setRejectedDates((prev) => [...new Set([...prev, ...geweigerd])]);
        setPayError("");
        setPaying(false);
        staleSession();
        setDeel("datum");
        goTo(STEP_OPTIONS);
        return;
      }
      if (metBancontact) {
        if (!response.ok || !data.checkoutUrl || !data.paymentId) {
          setPayError(response.status === 429 ? t.teVeel : (data.error ?? t.nietGestart));
          setPaying(false);
          return;
        }
        /*
          Op gsm naar de betaalpagina, die opent de app en stuurt terug. Op een
          computer laadt die pagina in preprod geen QR; dan tonen wij de QR hier
          en vraagt dezelfde navraag als na de terugkeer om de twee seconden of
          er betaald is (het `bc`-token in de adresbalk start ze).
        */
        const gsm = window.matchMedia("(pointer: coarse)").matches;
        if (gsm || !data.qrcode || !data.token) {
          window.location.assign(data.checkoutUrl);
          return;
        }
        const bc = data.token;
        const paneel: BcPaneel = {
          qr: data.qrcode,
          cents: data.cents ?? 0,
          tot: data.geldigTot ?? Date.now() + 30 * 60_000,
        };
        sessionStorage.setItem(BC_STORAGE_KEY, JSON.stringify(paneel));
        setBcPaneel(paneel);
        setBcKaart("");
        setNu(Date.now());
        setPaying(false);
        goTo(STEP_VERIFY);
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          next.set("bc", bc);
          return next;
        });
        return;
      }
      if (!response.ok || !data.clientSecret || !data.publishableKey || !data.sessionId) {
        // Een 429 valt vóór de server de taal kent; die tekst vertalen we hier.
        setPayError(response.status === 429 ? t.teVeel : (data.error ?? t.nietGestart));
        setPaying(false);
        staleSession();
        return;
      }
      // Stripe.js pas hier binnenhalen: het is een externe bundel die niets
      // toevoegt zolang er geen betaalformulier op het scherm staat.
      const { loadStripe } = await import("@stripe/stripe-js");
      // `locale`: de velden en foutmeldingen van het formulier in de taal van de pagina.
      setStripeJs(loadStripe(data.publishableKey, { locale: taal }));
      setSession({ id: data.sessionId, clientSecret: data.clientSecret, fingerprint });
      setQrPaneel(
        data.qr ? { qr: data.qr.qrcode, token: data.qr.token, cents: data.qr.cents, status: "wacht" } : null,
      );
      // Meteen wegschrijven, niet pas bij een volgende poging: vanaf hier ligt er
      // een hold, en na de omweg langs Stripe is dit ID de enige weg om die weer
      // los te krijgen.
      writeStored({ ...booking, sessionId: data.sessionId });
      setPaying(false);
      goTo(STEP_PAY);
    } catch {
      setPayError(t.geenVerbinding);
      setPaying(false);
    }
  };

  /**
   * "Betaal met kaart" vanuit het Bancontact-paneel. Eerst de Bancontact-betaling
   * annuleren: zo komt de hold vrij en kan de Stripe-sessie dezelfde toestellen
   * vastleggen (anders weigert ze de eigen datum van de klant), en kan de klant
   * nooit twee keer betalen. Was er intussen toch al betaald, dan blijft de
   * navraag lopen en volgt de bevestiging vanzelf.
   */
  const betaalMetKaart = async () => {
    if (!bcToken || bcKaart === "bezig") return;
    wisselRef.current = true;
    setBcKaart("bezig");
    let status = "";
    try {
      const r = await fetch(`/api/bancontact-checkout?t=${encodeURIComponent(bcToken)}`, { method: "DELETE" });
      status = ((await r.json().catch(() => ({}))) as { status?: string }).status ?? "";
    } catch {
      status = "";
    }
    if (status === "betaald") {
      setBcKaart("betaald");
      return;
    }
    if (status !== "geannuleerd") {
      wisselRef.current = false;
      setBcKaart("nogBezig");
      return;
    }
    sessionStorage.removeItem(BC_STORAGE_KEY);
    setBcPaneel(null);
    setBcKaart("");
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("bc");
      return next;
    }, { replace: true });
    // Terug naar de laatste stap: lukt Stripe niet, dan staat de fout naast de betaalknop.
    setStep(STEP_OPTIONS);
    setDeel("extras");
    await payAndConfirm("kaart");
  };

  /**
   * "Betaal via overschrijving" vanuit het Bancontact-paneel. De server annuleert
   * eerst de Bancontact-betaling (al betaald? dan niets), zet de order onbetaald
   * in het portaal en geeft rekening + mededeling terug. Het portaal mailt ze ook.
   */
  const betaalViaOverschrijving = async () => {
    if (ov === "bezig" || bcKaart === "bezig") return;
    wisselRef.current = true;
    setOv("bezig");
    const payload = {
      config: Object.fromEntries(new URLSearchParams(configToQuery(config))),
      options,
      customer: { ...customer, type: customerType },
      delivery: { date: startDate, slot, endSlot },
      taal,
      herkomst: herkomstVoorCheckout(),
    };
    try {
      const r = await fetch(`/api/overschrijving${bcToken ? `?t=${encodeURIComponent(bcToken)}` : ""}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await r.json().catch(() => ({}))) as Partial<OverschrijvingGegevens> & { status?: string };
      if (data.status === "betaald") {
        setOv("");
        setBcKaart("betaald");
        return;
      }
      if (!r.ok || data.status !== "aangemaakt" || !data.reference || !data.mededeling) {
        wisselRef.current = false;
        setOv("fout");
        return;
      }
      setOvGegevens({
        reference: data.reference,
        cents: data.cents ?? 0,
        iban: data.iban ?? "",
        bic: data.bic ?? "",
        mededeling: data.mededeling,
        betaalUiterlijk: data.betaalUiterlijk ?? startDate,
        test: data.test === true,
      });
      /*
        De boeking ligt vast maar is nog niet betaald: een aanvraag dus, geen
        omzet. Het bedrag gaat mee als `bedrag_aanvraag` en niet als `waarde`,
        net als bij /booking — of de overschrijving ook echt binnenkomt, weet
        alleen het portaal. Een test-order telt niet mee.
      */
      if (data.test !== true) {
        meldConversie(
          EVENTS.boekingAangevraagd,
          {
            bron: "overschrijving",
            transactie_id: data.reference,
            bedrag_aanvraag: typeof data.cents === "number" ? data.cents / 100 : undefined,
          },
          { email: customer.mail, telefoon: customer.tel, naam: customer.name, postcode: customer.post, land: customer.land },
        );
      }
      setOv("");
      setBcPaneel(null);
      goTo(STEP_VERIFY);
      sessionStorage.removeItem(BC_STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete("bc");
        return next;
      }, { replace: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      wisselRef.current = false;
      setOv("fout");
    }
  };

  /**
   * Terug naar de gegevens. De sessie blijft staan: komt de bezoeker zonder
   * wijzigingen terug, dan gebruikt `payAndConfirm` haar opnieuw in plaats van
   * een tweede reservatie op hetzelfde materieel te leggen.
   */
  const cancelPayment = () => {
    // Back to the details: the QR must not stay payable while the customer changes things.
    if (qrPaneel?.status === "wacht") {
      void fetch(`/api/bancontact-checkout?t=${encodeURIComponent(qrPaneel.token)}`, { method: "DELETE" }).catch(
        () => undefined,
      );
    }
    setQrPaneel(null);
    // A new attempt needs a new Stripe session (and a new QR).
    setSession((prev) => (prev ? { ...prev, fingerprint: "" } : null));
    setDeel("betaling");
    goTo(STEP_OPTIONS);
  };

  return (
    <div className="vh-book">
      <PageMeta {...seo} path={lp("/verhuur/boeking")} />
      {/*
        Geen menu en geen footer meer in de boeking (07-12-2026, op vraag): wie
        een pakket koos, blijft in de stappen. Alleen het logo, en dat is
        bewust geen link. Terug kan nog met de knoppen van de stappen zelf.
      */}
      <header className="vb-kop">
        <img src="/vernast/logo-horizontal-black.webp" alt="Vernast" width={1600} height={268} decoding="async" />
      </header>

      {/*
        Genummerde stappen in plaats van de dunne rode voortgangsbalk
        (05-12-2026): die zei hoe ver je was, niet wat er nog kwam. Afgeronde
        stappen zijn klikbaar zolang er nog geen betaling openstaat.
      */}
      {step !== STEP_DONE && step !== STEP_DETAILS && (() => {
        const rij = [
          ...delen.map((d) => ({ sleutel: d, label: t.stappen[d] })),
        ];
        // Het betaalformulier van Stripe hoort bij de laatste stap, Betaling.
        const huidig = step === STEP_OPTIONS ? deelIndex : delen.length - 1;
        const kanTerug = step === STEP_OPTIONS || step === STEP_PAY;
        return (
          <nav className="vstappen" aria-label={t.stappenLabel}>
            {/*
              De rode laadbalk is terug (07-12-2026, op vraag), nu mét de stappen
              erop: hij loopt vol tot de stap waar de klant staat, en de nummers
              zeggen wat er nog komt.
            */}
            <ol className="wrap" style={{ ["--vol" as string]: `${(huidig / Math.max(1, rij.length - 1)) * 100}%` }}>
              <li className="vrail" aria-hidden="true">
                <i />
              </li>
              {rij.map((r, i) => {
                const klaar = i < huidig;
                const nu = i === huidig;
                const inhoud = (
                  <>
                    <span className="vsn">{klaar ? <CheckIcon size={13} strokeWidth={3} /> : i + 1}</span>
                    <span className="vsl">{r.label}</span>
                  </>
                );
                return (
                  <li key={r.sleutel} className={`${klaar ? "klaar" : ""}${nu ? " nu" : ""}`} aria-current={nu ? "step" : undefined}>
                    {klaar && kanTerug ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (step !== STEP_OPTIONS) setStep(STEP_OPTIONS);
                          naarDeel(delen[i]);
                        }}
                      >
                        {inhoud}
                      </button>
                    ) : (
                      <span className="vsi">{inhoud}</span>
                    )}
                  </li>
                );
              })}
            </ol>
            <p className="vsmob">{t.stapVan(huidig + 1, rij.length)} · {rij[huidig]?.label}</p>
          </nav>
        );
      })()}

      <section className="main">
        {/*
          Geen samenvatting naast Levering, Gegevens en Extra's (07-12-2026, op
          vraag): de klant zag er pakket, foto en prijs opnieuw en dat zorgde
          voor verwarring. Pas bij Betaling verschijnt een licht besteloverzicht,
          zonder de pakketfoto — dan is het overzicht wat hij nodig heeft.
        */}
        <div className={`wrap mgrid${toonOverzicht ? "" : " zonder-sum"}`}>
          <div>
            {/* STAP 1 — dekking, extra's en toegang */}
            <div className={`pane${step === STEP_OPTIONS ? " on" : ""}`}>
              {/*
                Wie uit de droogsimulator komt gaf zijn postcode al vóór het
                pakket; ze daar nog eens vragen las als een stap terug. Alleen
                wie rechtstreeks op /verhuur/boeking landt — via de koptekst of
                een oude link — krijgt het veld nog te zien. Zonder werf is er
                geen transportvergoeding, is het totaal rechts onvolledig en
                staat de kalender van de volgende stap te ruim open.
              */}
              {/*
                Sinds 07-12-2026 in de stap Leverdatum, niet meer bij de
                gegevens: waar geleverd wordt hoort bij wanneer. De gegevens
                blijven zo puur naam, telefoon, e-mail en adres.
              */}
              {deel === "datum" && werfOnbekend && (
                <div className="blk">
                  <div className="blkh">
                    <h2>Waar wilt u de bouwdrogers geleverd?</h2>
                  </div>
                  <p className="bsub">
                    De huurprijs is overal dezelfde. Buiten onze eigen regio komt er een
                    transportvergoeding bij voor de rit heen en de ophaling terug.
                  </p>
                  <div id="stap1-plaats" />
                  <LeverplaatsZoeker
                    waarde={leverplaats}
                    land={customer.land}
                    onLand={kiesLand}
                    onKies={kiesLeverplaats}
                  />
                  {toonStap1Fouten && !leverzone && (
                    <p className="stap1fout" role="alert">
                      {t.mistPlaats}
                    </p>
                  )}

                  {customer.post.length === 4 && leverzone && leverbaar && (
                    <div className="pcz ja">
                      <span className="pczd" />
                      <div>
                        <b>
                          {leverzone.zone.tarief === 0
                            ? "Gratis levering*"
                            : "Levering met transportvergoeding"}
                        </b>
                        <small>
                          {leverzone.zone.tarief === 0
                            ? "Levering, plaatsing en ophaling zijn inbegrepen. U kiest zelf uw leverdag in de agenda."
                            : "Plaatsing en ophaling blijven inbegrepen. Voor de rit heen en de ophaling terug komt er één vaste vergoeding bij. U kiest zelf uw leverdag in de agenda."}
                        </small>
                        {/*
                          Het bedrag incl. btw staat vooraan en niet als voetnoot.
                          De catalogus rekent excl. btw, maar wie hier zijn postcode
                          intypt wil weten wat hij betaalt — en voor een particulier
                          scheelt dat 21%.
                        */}
                        <span className="pczp">
                          {leverzone.zone.tarief === 0 ? (
                            <>
                              Levering, plaatsing en ophaling <b>inbegrepen</b>
                              <span className="pcznoot">{GRATIS_LEVERING_VOETNOOT}</span>
                            </>
                          ) : (
                            <>
                              Transportvergoeding <b>{euro(withVat(leverzone.zone.tarief ?? 0))}</b>{" "}
                              incl. btw <span className="excl">({euro(leverzone.zone.tarief ?? 0)}{" "}
                              excl. btw)</span> — levering en ophaling samen
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  )}

                  {/*
                    Boven 200 km rijden we niet zelf: een kostendekkend tarief landt
                    daar rond € 400 en dat verkoopt niemand. Het afhaalpunt is daar
                    het eerlijke aanbod, dus dat zegt dit blok ook.
                  */}
                  {customer.post.length === 4 && offerte && leverzone && (
                    <div className="pcz offerte">
                      <span className="pczd" />
                      <div>
                        <b>Levering met transportprijs op maat</b>
                        <small>
                          Plaatsing en ophaling blijven inbegrepen. De vervoerskost naar postcode{" "}
                          {leverzone.postcode} maken wij per order: zo ver loopt ze te veel uiteen voor
                          één vast bedrag.
                        </small>
                        <span className="pczp">
                          <b>Stel uw pakket gewoon verder samen.</b> U ziet de volledige huurprijs; het
                          transport staat er apart bij. Op het einde laat u uw gegevens achter en
                          bezorgen wij u binnen één werkdag een vaste prijs. Afhalen in Aartselaar kan
                          ook — <Link to="/verhuur/machines">bekijk de afhaalprijzen</Link>.
                        </span>
                      </div>
                    </div>
                  )}

                  {customer.post.length === 4 && !leverzone && (
                    <div className="pcz nee">
                      <span className="pczd" />
                      <div>
                        <b>Deze postcode kennen wij niet</b>
                        <small>
                          Controleer of het land klopt — een Belgische en een Nederlandse postcode van
                          vier cijfers kunnen op elkaar lijken.
                        </small>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {deel === "gegevens" && (
              <>
              {/*
                Een echt <form> met `name`-attributen (07-12-2026, op vraag): Safari
                biedt automatisch invullen met Face ID pas aan in een formulier
                waarvan het de velden herkent. Verzenden doet het nooit — de
                knoppen zijn type="button" en Enter wordt hier opgevangen.
              */}
              <form className="blk" autoComplete="on" noValidate onSubmit={(e) => e.preventDefault()}>
                <div className="blkh">
                  <h2>{t.gegevensKop}</h2>
                </div>
                <p className="bsub">{t.gegevensSub}</p>

                <div className="ktype">
                  <button
                    type="button"
                    className={customerType === "part" ? "active" : undefined}
                    onClick={() => setCustomerType("part")}
                  >
                    {t.particulier}
                  </button>
                  <button
                    type="button"
                    className={customerType === "pro" ? "active" : undefined}
                    onClick={() => setCustomerType("pro")}
                  >
                    {t.professioneel}
                  </button>
                </div>

                <div className="frow two">
                  <div className="fld">
                    <label htmlFor="fName">{t.naam}</label>
                    <input
                      type="text"
                      id="fName"
                      name="name"
                      autoComplete="name"
                      placeholder={t.naamPlaceholder}
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: maskName(e.target.value) })}
                    />
                  </div>
                  <div className="fld">
                    <label htmlFor="fTel">{t.telefoon}</label>
                    <input
                      type="tel"
                      id="fTel"
                      name="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="0470 18 52 96"
                      aria-invalid={telFout || undefined}
                      aria-describedby={telFout ? "fTelFout" : undefined}
                      value={customer.tel}
                      onBlur={() => setTelGezien(true)}
                      onChange={(e) => setCustomer({ ...customer, tel: maskPhone(e.target.value) })}
                    />
                    {telFout && (
                      <small id="fTelFout" className="veldfout" role="alert">
                        {t.telOngeldig}
                      </small>
                    )}
                  </div>
                </div>

                <div className="frow two" style={{ marginTop: 14 }}>
                  <div className="fld" style={{ gridColumn: "span 2" }}>
                    <label htmlFor="fMail">{t.email}</label>
                    <input
                      type="email"
                      id="fMail"
                      name="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      placeholder={t.emailPlaceholder}
                      value={customer.mail}
                      aria-invalid={mailFout ? true : undefined}
                      aria-describedby={mailFout ? "fMailFout" : undefined}
                      onBlur={() => {
                        if (isValidEmail(customer.mail)) void controleerMail(customer.mail);
                      }}
                      onChange={(e) => setCustomer({ ...customer, mail: maskEmail(e.target.value) })}
                    />
                    {(mailFout || (toonGegevensFout && customer.mail && nepEmail(customer.mail))) && (
                      <small id="fMailFout" className="veldfout" role="alert">
                        {mailFout?.suggestie ? (
                          <>
                            {t.mailBedoelt}{" "}
                            <button
                              type="button"
                              className="veldsuggestie"
                              onClick={() => setCustomer({ ...customer, mail: mailFout.suggestie ?? customer.mail })}
                            >
                              {mailFout.suggestie}
                            </button>
                            ?
                          </>
                        ) : mailFout?.reden === "domein" ? (
                          t.mailBestaatNiet
                        ) : (
                          t.mailNep
                        )}
                      </small>
                    )}
                  </div>
                </div>

                {customerType === "pro" && (
                  <div className="frow two" style={{ marginTop: 14 }}>
                    <div className="fld">
                      <label htmlFor="fComp">{t.bedrijfsnaam}</label>
                      <input
                        type="text"
                        id="fComp"
                        name="organization"
                        autoComplete="organization"
                        placeholder={t.bedrijfPlaceholder}
                        value={customer.company}
                        onChange={(e) => setCustomer({ ...customer, company: maskBedrijf(e.target.value) })}
                      />
                    </div>
                    <div className="fld">
                      <label htmlFor="fBtw">{t.btwNummer}</label>
                      <input
                        type="text"
                        id="fBtw"
                        placeholder="BE 0123.456.789"
                        value={customer.vat}
                        onChange={(e) => setCustomer({ ...customer, vat: maskBtw(e.target.value) })}
                      />
                    </div>
                  </div>
                )}

                <div className="frow" style={{ marginTop: 14 }}>
                  <div className="fld" style={{ gridColumn: "span 3" }}>
                    <label htmlFor="fAddr">
                      {customerType === "pro" ? t.adresWerfPro : t.adresWerf}
                      {/* De gemeente staat er al bij: wie een postcode gaf, hoeft ze niet opnieuw te typen. */}
                      {gemeenteBekend ? ` · ${customer.post} ${customer.city}` : ""}
                    </label>
                    <input
                      type="text"
                      id="fAddr"
                      name="address-line1"
                      autoComplete="address-line1"
                      list={straten.length ? "fAddrLijst" : undefined}
                      placeholder={t.adresPlaceholder}
                      value={customer.addr}
                      onChange={(e) => setCustomer({ ...customer, addr: maskStreet(e.target.value) })}
                    />
                    {straten.length > 0 && (
                      <datalist id="fAddrLijst">
                        {straten.map((s) => (
                          <option key={s} value={`${s} `} />
                        ))}
                      </datalist>
                    )}
                  </div>
                </div>
                {/*
                  Geen postcodeveld meer (07-12-2026): de postcode komt uit de
                  calculator of de simulator, of uit de werfvraag hierboven, en
                  bepaalt het transporttarief. Ze hier nog eens laten typen was
                  dubbel werk — en een andere waarde dan die van het tarief.
                  Ze staat wel bij de gemeente, zodat de klant ziet welke het is.
                */}
                {/* Meerdere deelgemeenten op één postcode: één tik in een keuzelijst. */}
                {gemeenteBekend && gemeenten.length > 1 && (
                  <div className="frow" style={{ marginTop: 14 }}>
                    <div className="fld" style={{ gridColumn: "span 3" }}>
                      <label htmlFor="fCityKies">{t.gemeente} · {customer.post}</label>
                      <select
                        id="fCityKies"
                        value={customer.city}
                        onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                      >
                        {gemeenten.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
                {/* Voor de browser die met Face ID invult: de gemeente bestaat als veld, ook als ze verborgen is. */}
                {gemeenteBekend && (
                  <input type="hidden" name="address-level2" autoComplete="address-level2" value={customer.city} readOnly />
                )}
                {!gemeenteBekend && (
                <div className="frow" style={{ marginTop: 14 }}>
                  <div className="fld" style={{ gridColumn: "span 3" }}>
                    <label htmlFor="fCity">
                      {t.gemeente}
                      {customer.post ? ` · ${customer.post}` : ""}
                    </label>
                    <input
                      type="text"
                      id="fCity"
                      name="address-level2"
                      autoComplete="address-level2"
                      list={gemeenten.length > 1 ? "fCityLijst" : undefined}
                      placeholder={t.gemeentePlaceholder}
                      value={customer.city}
                      onChange={(e) => setCustomer({ ...customer, city: maskName(e.target.value) })}
                    />
                    {/* Meerdere deelgemeenten op één postcode: kies er een in plaats van te typen. */}
                    {gemeenten.length > 1 && (
                      <datalist id="fCityLijst">
                        {gemeenten.map((g) => (
                          <option key={g} value={g} />
                        ))}
                      </datalist>
                    )}
                  </div>
                </div>
                )}

                {toonGegevensFout && !gegevensOk && (
                  <p className="stap1fout" role="alert">
                    {t.gegevensOnvolledig}
                  </p>
                )}
                <p className="gegevens-bewaren">{t.gegevensBewaren}</p>
              </form>
              {/*
                Een woning die volgens de simulator alleen een gelijkvloers
                heeft, krijgt de vraag niet: er valt niets naar boven te dragen,
                en een kaart met "+ € 39" die het totaal niet beweegt leest als
                een defect.
              */}
              {config.floors !== 0 && !toegangUitLink && (
                <div className="blk toegang-klein">
                  <div className="blkh toegang-kop">
                    <h2>{t.verdiepingKop}</h2>
                    <OptieInfo
                      knopLabel={t.infoKnop(t.verdiepingKop)}
                      titel={t.optieInfo.verdieping.titel}
                      foto={ACCESS_PHOTOS[access]}
                      fotoAlt={t.toegangKeuzes[access].alt}
                      sluiten={t.fotoSluiten}
                    >
                      {t.optieInfo.verdieping.tekst}
                      <p>{t.verdiepingSub(ladderFee, voorzienFee)}</p>
                    </OptieInfo>
                  </div>
                  {config.floors !== undefined && (
                    <p className="toegang-verdiepingen">{t.verdiepingenUitSimulator(floors)}</p>
                )}
                {/* Compact (05-12-2026): de prijzen staan op de kaartjes zelf, de uitleg zat dubbel. */}
                <div className="toegang-keuzes" role="group" aria-label={t.hoeBoven}>
                  {(["trap", "lift", "ladder", "geen"] as const).map((keuze) => (
                    /*
                      Bij de twee betalende keuzes een i (08-12-2026, op vraag):
                      wat de toeslag dekt en wat de klant zelf moet voorzien. Het
                      i'tje staat naast de kaart, niet erin: een knop in een
                      knop is geen geldige HTML.
                    */
                    <div key={keuze} className="toegang-keuze-wrap">
                      <button
                        type="button"
                        className={`toegang-keuze${access === keuze ? " on" : ""}`}
                        aria-pressed={access === keuze}
                        onClick={() => setAccess(keuze)}
                      >
                        <img src={ACCESS_PHOTOS[keuze]} alt="" loading="lazy" decoding="async" />
                        <span className="toegang-keuze-tekst">
                          <b>{t.toegangKeuzes[keuze].label}</b>
                          {(keuze === "ladder" || keuze === "geen") && <small>{t.ladderEenmalig(keuze === "geen" ? voorzienFee : ladderFee)}</small>}
                          {(keuze === "trap" || keuze === "lift") && <small>{t.inbegrepen}</small>}
                        </span>
                      </button>
                      {(keuze === "ladder" || keuze === "geen") && (
                        <OptieInfo
                          knopLabel={t.infoKnop(t.toegangKeuzes[keuze].label)}
                          titel={t.toegangInfo[keuze].titel}
                          foto={ACCESS_PHOTOS[keuze]}
                          fotoAlt={t.toegangKeuzes[keuze].alt}
                          sluiten={t.fotoSluiten}
                        >
                          {t.toegangInfo[keuze].tekst(keuze === "geen" ? voorzienFee : ladderFee)}
                        </OptieInfo>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              )}

              </>
              )}

              {/*
                De leverdatum stond tot 04-12-2026 op een eigen stap ná de dekking en
                de extra's. Nu komt ze eerst: de dag is wat de klant het meest wil
                vastleggen, en daarna scrolt hij in dezelfde stap verder.
              */}
              {deel === "datum" && (
              <div className="blk" id="stap1-datum">
                <div className="blkh">
                  <h2>{t.leverdatumKop}</h2>
                </div>
                <LeverKalender
                  waarde={startDate}
                  onKies={setStartDate}
                  vanaf={today}
                  huurDagen={rentalDays}
                  isVol={(iso) => !datumKan(iso)}
                />
                <div className="frow two" style={{ marginTop: 18 }}>
                  <div className="fld">
                    <label htmlFor="dSlot">{t.tijdslotLevering}</label>
                    <select id="dSlot" value={slot} onChange={(e) => setSlot(e.target.value)}>
                      {SLOTS.map((s) => (
                        <option key={s.k} value={s.k}>
                          {s.laat ? t.tijdslotLaatOptie(s.k) : s.k}
                        </option>
                      ))}
                    </select>
                    {LATE_SLOTS.includes(slot) && (
                      <small className="fldn">{t.tijdslotLaatNoot}</small>
                    )}
                  </div>
                  {/*
                    Geen invoerveld: de huurtermijn volgt uit het pakket. Een
                    readonly-input zag eruit als iets wat je kon aanpassen, kreeg
                    een cursor bij een klik en kapte de tekst af.
                  */}
                  <div className="fld">
                    <span className="fldl" id="dWeeks">{t.huurperiodeVast}</span>
                    <div className="vast" aria-labelledby="dWeeks">
                      <b>{t.huurperiodeDagen(rentalDays)}</b>
                      <small>{t.huurperiodeInbegrepen}</small>
                    </div>
                  </div>
                </div>

                {dateBlocked && (
                  <div className="plan pw" role="status">
                    <WarnIcon />
                    <div className="pt2">
                      {/*
                        Alleen zeggen dat er niets vrijkomt wanneer we dat ook echt
                        nagekeken hebben (`withinHorizon`). Buiten de horizon van
                        `api/availability` weten we het niet, en dan is "er komt
                        niets vrij" gewoon onwaar — zeker voor een datum een jaar verderop.
                      */}
                      {t.datumVol(start ? datumLang(start) : startDate, withinHorizon, AVAILABILITY_HORIZON_DAYS)}
                    </div>
                  </div>
                )}

                {/*
                  Geen melding meer dat de datum verzet werd (07-12-2026, op vraag): de
                  kalender toont de eerstvolgende vrije dag al als gekozen, en een
                  waarschuwingsblok over "al ingepland" schrikte klanten af.
                */}

                {/*
                  De zin "wij brengen alles mee, plaatsen het en halen het na X
                  dagen weer op" stond hier het pakket te herhalen: levering,
                  plaatsing en ophaling staan al als "inbegrepen" in de
                  samenvatting ernaast. Wat blijft is de waarschuwing die iets
                  nieuws zegt — dat de gekozen termijn korter is dan de
                  berekende droogtijd.
                */}
                {start && end && !dateBlocked && tooShort && (
                  <div className="plan">
                    <WarnIcon />
                    <div className="pt2">
                      <span className="pw">{t.teKort}</span>
                    </div>
                  </div>
                )}

                {/*
                  Geen apart ophaalveld meer (05-12-2026): de ophaaldag kiest de
                  klant niet, en de kalender toont hem al in het zwart.
                */}
              </div>
              )}

              {/*
                De dekking stond tot 04-12-2026 op een eigen eerste stap. Met de
                werfvraag weg bleef daar één keuzerij over, en een stap die
                niets anders vraagt leest als een tussenscherm. Ze staat nu
                boven de extra's, compacter gezet — zie `.dek-klein` in
                verhuur-fixes.css.
              */}
              {/* Staat voorlopig niet in `delen` (05-12-2026); terugzetten = "dekking" weer in die lijst. */}
              {deel === "dekking" && (
              <div className="blk dek-klein">
                <div className="blkh">
                  <h2>{t.dekkingKop}</h2>
                </div>
                <div className="cvs klein">
                  {cover_.map((c) => (
                    <div
                      key={c.k}
                      className={`cv${c.k === cover ? " sel" : ""}`}
                      onClick={() => kiesDekking(c.k)}
                      role="radio"
                      aria-checked={c.k === cover}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          kiesDekking(c.k);
                        }
                      }}
                    >
                      {c.badge && <span className="cvb">{c.badge}</span>}
                      <div className="cvn">{c.name}</div>
                      {/* De uitleg onder de naam is weg (05-12-2026): de lijst eronder zegt hetzelfde. */}
                      <div className="cvp">{c.price ? eur(c.price) : t.inbegrepen}</div>
                      <div className="cvd">{c.price ? t.eenmalig : t.inPakketprijs}</div>
                      <ul>
                        {c.inc.map((i) => (
                          <li key={i}>
                            <CheckIcon size={13} strokeWidth={3} />
                            {i}
                          </li>
                        ))}
                        {c.off.map((i) => (
                          <li className="off" key={i}>
                            <CrossIcon />
                            {i}
                          </li>
                        ))}
                      </ul>
                      {/*
                        De knop selecteert, meer niet. Hij schoof vroeger meteen
                        door naar de extra's, maar die staan nu ónder de dekking
                        in dezelfde stap: doorschuiven zou de halve stap
                        overslaan. Het kaartlichaam selecteert ook, zodat
                        vergelijken kan.
                      */}
                      <button
                        className="cvpick"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          kiesDekking(c.k);
                        }}
                      >
                        {c.k === cover ? t.gekozen : t.selecteer}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              )}

              {/* Extra zekerheid en de condenspomp samen: allebei "wilt u er iets bij?". */}
              {deel === "extras" && (
              <>
              <div className="blk">
                <div className="blkh">
                  <h2>{t.extrasKop}</h2>
                </div>
                {/* Geen inleiding meer (05-12-2026): de rij "Vochtmeting voor & na · inbegrepen" eronder zegt het al. */}

                <div className="inc-row">
                  <span className="exi foto">
                    <img src="/vernast/vochtmeting-thumb.webp" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="ext">
                    <b className="ext-naam">
                      {t.vochtmetingKop}
                      <OptieInfo
                        knopLabel={t.infoKnop(t.vochtmetingKop)}
                        titel={t.optieInfo.vochtmeting.titel}
                        foto="/vernast/vochtmeting-vernast-v5.webp"
                        fotoAlt={t.optieInfo.vochtmeting.alt}
                        sluiten={t.fotoSluiten}
                      >
                        {t.optieInfo.vochtmeting.tekst}
                      </OptieInfo>
                    </b>
                    {/* Geen uitleg meer onder de naam (07-12-2026, op vraag): de i-knop vertelt het. */}
                  </span>
                  <span className="inc-tag">{t.inbegrepenTag}</span>
                </div>

                {/*
                  De condenspomp als gewone extra (07-12-2026), niet meer als
                  apart blok: zo staan alle opties op één lijst. Naam en uitleg
                  zeggen wat het oplevert — water loopt vanzelf weg — en niet
                  welk onderdeel het is.
                */}
                <div className="ex">
                  <span className="exi foto">
                    <img src="/vernast/condenspomp-product-v2.webp" alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="ext">
                    <b className="ext-naam">
                      {t.pompNaam}
                      <OptieInfo
                        knopLabel={t.pompInfoKnop}
                        titel={t.pompInfoTitel}
                        foto="/vernast/condenspomp-slangopstelling.webp"
                        fotoOnderkant
                        fotoAlt={t.pompFotoAlt}
                        sluiten={t.fotoSluiten}
                        link={{ to: lp("/verhuur/toebehoren/condenspomp"), tekst: t.pompMeerLink }}
                      >
                        {t.pompInfo}
                      </OptieInfo>
                    </b>
                    {/* Geen uitlegregels meer bij de extra's (07-12-2026, op vraag): de i-knop vertelt het. */}
                  </span>
                  <span className="exp">
                    {/*
                      Het volledige bedrag voor de hele huurtermijn bovenaan, het
                      dagtarief eronder (08-12-2026, op vraag): "€ 2" las als de
                      prijs, terwijl de klant voor drie toestellen en vier weken
                      betaalt. Uit dezelfde berekening als het besteloverzicht.
                    */}
                    {eur(pompTotaal)}
                    <small>
                      {Number.isInteger(PUMP.price)
                        ? taal === "nl"
                          ? `€ ${PUMP.price}`
                          : formatEuro(PUMP.price, taal, 0)
                        : eur(PUMP.price)}{" "}
                      {t.perPompDag}
                    </small>
                  </span>
                  {/*
                    Eén knop zoals bij de andere extra's, geen teller: een pomp
                    hoort bij elke bouwdroger, dus "Toevoegen" zet ze op alle
                    bouwdrogers uit het pakket en toont meteen hoeveel.
                  */}
                  <button
                    type="button"
                    className={`exadd${pumpCount > 0 ? " on" : ""}`}
                    aria-pressed={pumpCount > 0}
                    onClick={() => setPumps(pumpCount > 0 ? 0 : dryerCount)}
                  >
                    {pumpCount > 0 ? t.pompToegevoegd(pumpCount) : t.toevoegen}
                  </button>
                </div>
                <div>
                  {extras_.map((x) => {
                    const Icon = EXTRA_ICONS[x.k];
                    return (
                      <div className="ex" key={x.k}>
                        {EXTRA_FOTO[x.k] ? (
                          <span className="exi foto">
                            <img src={EXTRA_FOTO[x.k]} alt="" loading="lazy" decoding="async" />
                          </span>
                        ) : (
                          <span className="exi">{Icon && <Icon />}</span>
                        )}
                        <span className="ext">
                          <b className="ext-naam">
                            {x.name}
                            {EXTRA_INFO[x.k] && (
                              <OptieInfo
                                knopLabel={t.infoKnop(x.name)}
                                titel={t.optieInfo[EXTRA_INFO[x.k].sleutel].titel}
                                foto={EXTRA_INFO[x.k].foto}
                                fotoAlt={t.optieInfo[EXTRA_INFO[x.k].sleutel].alt}
                                sluiten={t.fotoSluiten}
                              >
                                {t.optieInfo[EXTRA_INFO[x.k].sleutel].tekst}
                              </OptieInfo>
                            )}
                          </b>
                        </span>
                        <span className="exp">
                          {eur(x.price)}
                          <small>{x.unit}</small>
                        </span>
                        <button
                          type="button"
                          className={`exadd${extras[x.k] ? " on" : ""}`}
                          onClick={() => setExtras((p) => ({ ...p, [x.k]: !p[x.k] }))}
                        >
                          {extras[x.k] ? t.toegevoegd : t.toevoegen}
                        </button>
                      </div>
                    );
                  })}

                  {/* "Digitale monitoring · binnenkort" weg (07-12-2026, op vraag): het bestaat nog niet. */}
                </div>
              </div>

              </>
              )}

              {/*
                Betaling, de laatste stap (07-12-2026): pas hier kiest de klant
                hoe hij betaalt. Hij heeft dan zijn pakket, levermoment,
                gegevens en extra's vastgelegd; het online-voordeel weegt op dit
                moment het zwaarst. Geen keuze bij een offerte: er wordt dan
                niets afgerekend.
              */}
              {deel === "betaling" && (
              <>
              <div className="blk betaal">
                <div className="blkh">
                  <h2>{t.bijnaKlaar}</h2>
                </div>
                {!offerte && (
                  <>
                    <p className="bsub">{t.kiesBetaalwijze}</p>
                    <div className="bopts" role="radiogroup" aria-label={t.betalenKop}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={payment === "online"}
                        className={`bopt${payment === "online" ? " on" : ""}`}
                        onClick={() => setPayment("online")}
                      >
                        <span className="bradio" aria-hidden="true" />
                        <span className="bopt-t">
                          <b>{t.volledigOnline}</b>
                          {totaalLevering > totaalOnline && (
                            <span className="bopt-groen">
                              {/* Op de euro, zoals "Bespaar € 60" op de pakketpagina: geen € 59,54 op de ene en € 60 op de andere. */}
                              {t.bespaarPct(
                                taal === "nl"
                                  ? `€ ${Math.round(totaalLevering) - Math.round(totaalOnline)}`
                                  : formatEuro(Math.round(totaalLevering) - Math.round(totaalOnline), taal, 0),
                              )}
                            </span>
                          )}
                          {/* "Alles geregeld vóór de levering" en "(5%)" weg (07-12-2026, op vraag): het bedrag dat u bespaart zegt genoeg. */}
                        </span>
                        <span className="bopt-p">
                          {totaalLevering > totaalOnline && <s>{eur(totaalLevering)}</s>}
                          <b>{eur(totaalOnline)}</b>
                        </span>
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={payment === "levering"}
                        className={`bopt${payment === "levering" ? " on" : ""}`}
                        onClick={() => setPayment("levering")}
                      >
                        <span className="bradio" aria-hidden="true" />
                        <span className="bopt-t">
                          <b>{t.betalenBijInstallatie}</b>
                          {/* Het voorschot in een eigen groen vak (08-12-2026, op vraag): dat is wat vandaag betaald wordt. */}
                          <small className="bopt-voorschot">{t.reserveerVandaag(eur(DEPOSIT_GROSS))}</small>
                        </span>
                        <span className="bopt-p">
                          <b>{eur(totaalLevering)}</b>
                        </span>
                        {payment === "levering" && (
                          <span className="bopt-split">
                            <span>
                              {t.vandaagBetalen}
                              <b>{eur(DEPOSIT_GROSS)}</b>
                            </span>
                            <span>
                              {t.bijInstallatieRest}
                              <b>{eur(Math.max(0, totaalLevering - DEPOSIT_GROSS))}</b>
                            </span>
                          </span>
                        )}
                      </button>
                    </div>
                  </>
                )}

                {/*
                  Het besteloverzicht in de stap zelf (07-12-2026), niet meer in
                  een donkere zijkolom: wie gaat betalen wil zien waarvoor, op
                  de plek waar hij beslist. Zelfde volgorde als de mail: huur,
                  korting, btw, totaal.
                */}
                <div className="boverz">
                  {/*
                    Pakketfoto en naam bovenaan, de regels ingeklapt (09-12-2026,
                    op vraag): het totaal en wat vandaag betaald wordt blijven
                    staan, de rest is voor wie het wil nakijken.
                  */}
                  <div className="boverz-kop">
                    <img src={packageImage(config, allItems(config, dev))} alt="" loading="lazy" decoding="async" />
                    <div>
                      <span>{t.besteloverzicht}</span>
                      <h3>{taal === "nl" ? packageTitle(config) : packageSpecLineInTaal(config, taal)}</h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`boverz-detail${overzOpen ? " open" : ""}`}
                    aria-expanded={overzOpen}
                    onClick={() => setOverzOpen((o) => !o)}
                  >
                    {overzOpen ? t.verbergDetails : t.toonDetails}
                    <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
                  </button>
                  <div className="boverz-regels" hidden={!overzOpen}>
                  {/* Levering bovenaan (07-12-2026, op vraag): ze is inbegrepen, dus dat mag men eerst lezen. */}
                  {!offerte && summary.transport === 0 && (
                    <div className="brij">
                      <span>{t.leveringRegel}</span>
                      <b className="groen">{t.inbegrepen}</b>
                    </div>
                  )}
                  <div className="brij">
                    <span>{t.pakketRegel(summary.deviceCount, summary.weeks)}</span>
                    <b>{eur(base)}</b>
                  </div>
                  {rows
                    .filter((r) => !r.inc)
                    .map((r) => (
                      <div className="brij" key={r.l}>
                        <span>{regelInTaal(r.l, taal)}</span>
                        <b>{eur(r.v)}</b>
                      </div>
                    ))}
                  {discount > 0 && (
                    <div className="brij groen">
                      <span>{t.kortingOnline}</span>
                      <b>− {eur(discount)}</b>
                    </div>
                  )}
                  <div className="brij">
                    <span>{t.btw}</span>
                    <b>{eur(summary.vat)}</b>
                  </div>
                  </div>
                  <div className="brij btot">
                    <span>{t.totaleBestelling}</span>
                    <b>{eur(summary.grossTotal)}</b>
                  </div>
                  {!offerte && (
                    <div className="brij bnu">
                      <span>{t.vandaagTeBetalen}</span>
                      <b>{eur(summary.payableGross)}</b>
                    </div>
                  )}
                </div>

                {/* Het akkoord als duidelijk vak met een link naar de voorwaarden, niet als kleine lettertjes. */}
                <label className={`bakkoord${customer.ok ? " on" : ""}`}>
                  <input
                    type="checkbox"
                    checked={customer.ok}
                    onChange={(e) => setCustomer({ ...customer, ok: e.target.checked })}
                  />
                  <span>
                    {t.akkoordVoor}{" "}
                    <Link to={lp("/algemene-voorwaarden")} target="_blank" rel="noopener">
                      {t.akkoordLink}
                    </Link>
                    {t.akkoordNa}
                  </span>
                </label>

                {/*
                  Waarom de betaalknop dicht blijft. Een uitgeschakelde knop
                  zonder uitleg is de snelste manier om een boeking kwijt te
                  spelen; het ontbrekende of onleverbare adres staat in stap 1.
                */}
                {/*
                  Waarom de knop dicht blijft. Een uitgeschakelde knop zonder
                  uitleg is de snelste manier om een boeking kwijt te spelen.
                */}
                {!leverbaar && !offerte && (
                  <p className="perr">
                    Vul eerst de plaats van de werf in bij de stap Levering, die bepaalt
                    de transportvergoeding.
                  </p>
                )}

                {/*
                  De offertezone: geen betaalknop maar een aanvraag. Alles wat
                  hieronder verstuurd wordt heeft de bezoeker al ingevuld — hij
                  hoeft niets over te typen in een los contactformulier.
                */}
                {offerte && leverzone && !offerteVerstuurd && (
                  <div className="offbox">
                    <b>Transportprijs op maat</b>
                    <p>
                      Uw werf ligt {leverzone.zone.band.toLowerCase()} van ons magazijn. Het pakket
                      hierboven — <b>{euro(summary.grossTotal)} incl. btw</b> — staat vast; het
                      transport berekenen wij apart en bevestigen we binnen één werkdag. Wij sturen
                      uw volledige samenstelling mee, u hoeft niets opnieuw in te vullen.
                    </p>
                  </div>
                )}

                {payError && <p className="perr">{payError}</p>}
                {ov === "fout" && !bcPaneel && <p className="perr">{t.ovMislukt}</p>}
                {!offerte && <p className="bveilig">{t.veiligBetalen}</p>}
              </div>
              </>
              )}

              <div className="fnav">
                {deelIndex === 0 ? (
                  <Link className="btn btn-o" to={lp(`/verhuur/pakket?${configToQuery(config)}${extraNaarQuery(dev)}${terugWerf}`)}>
                    {t.terugNaarPakket}
                  </Link>
                ) : (
                  <button className="btn btn-o" type="button" onClick={() => naarDeel(delen[deelIndex - 1])}>
                    {t.vorige}
                  </button>
                )}
                {/* Groen, zoals de boekknop op de pakketpagina: dezelfde handeling, dezelfde kleur. */}
                {deel !== "betaling" ? (
                  <button className="btn btn-g" type="button" onClick={verderNaDeel}>
                    {deel === "datum" ? t.verderNaarGegevens : deel === "gegevens" ? t.verderNaarExtras : t.verderNaarBetaling}
                    <ArrowRightIcon />
                  </button>
                ) : offerte ? (
                  <button
                    className="btn btn-g"
                    type="button"
                    disabled={!isComplete(customer, customerType, true) || paying || offerteVerstuurd}
                    onClick={vraagOfferte}
                  >
                    {offerteVerstuurd ? t.offerteVerstuurd : paying ? t.offerteVersturen : t.offerteVraag}
                    <ArrowRightIcon />
                  </button>
                ) : (
                  <button
                    className="btn btn-g"
                    type="button"
                    /* De betaalknop wacht op de beschikbaarheid: een volle dag stuurt `afrekenen` terug. */
                    disabled={!isComplete(customer, customerType, leverbaar) || paying || ov === "bezig" || nextBlocked === "laden"}
                    onClick={afrekenen}
                  >
                    {nextBlocked === "laden"
                      ? t.beschikbaarheidLaden
                      : paying || ov === "bezig"
                        ? t.voorbereiden
                        : bancontact && gsm
                          ? t.knopBancontact
                          : bancontact && methode === "overschrijving" && overschrijvingMogelijk(startDate)
                            ? t.knopOverschrijven
                            : t.boekenBetalen(eur(summary.payableGross))}
                    <ArrowRightIcon />
                  </button>
                )}
              </div>
            </div>

            {/* STAP 4 — alleen nog de bevestiging van een transportofferte (zie `Deel`) */}
            <div className={`pane${step === STEP_DETAILS ? " on" : ""}`}>
              {offerteVerstuurd && leverzone && (
                /*
                  De aanvraag is binnen. Geen aparte stap hiervoor: die zou langs
                  de betaalstap moeten die voor deze bezoeker niet bestaat, en de
                  voortgangsbalk bovenaan zou dan een betaling beloven die er
                  niet komt.
                */
                <div className="blk">
                  <div className="blkh">
                    <h2>Uw aanvraag staat genoteerd</h2>
                  </div>
                  <p className="bsub">
                    Wij hebben uw volledige pakketsamenstelling ontvangen, samen met het werfadres in{" "}
                    <b>
                      {customer.post} {customer.city}
                    </b>
                    .
                  </p>
                  <div className="plan">
                    <CalendarCheckIcon />
                    <div className="pt2">
                      Een collega berekent de transportprijs voor{" "}
                      {leverzone.zone.band.toLowerCase()} en belt of mailt u{" "}
                      <b>binnen één werkdag</b> met een vaste prijs. De huurprijs van uw pakket ligt
                      al vast op <b>{euro(summary.grossTotal)} incl. btw</b> en verandert daar niet
                      door. Pas wanneer u de transportprijs aanvaardt, boeken wij de toestellen voor
                      u in — er is nu dus nog niets vastgelegd op{" "}
                      {start ? formatLongDate(start) : "uw gekozen datum"}.
                    </div>
                  </div>
                  <div className="plan">
                    <TruckIcon />
                    <div className="pt2">
                      Liever meteen weg? U kunt de toestellen ook zelf afhalen in Aartselaar, aan de
                      lagere afhaalprijs en zonder vervoerskost —{" "}
                      <Link to="/verhuur/machines" style={{ fontWeight: 600 }}>
                        bekijk afhalen
                      </Link>
                      . Vragen in tussentijd:{" "}
                      <a href={`tel:${CONTACT.phoneE164}`} style={{ fontWeight: 600 }}>
                        {CONTACT.phoneLocal}
                      </a>
                      .
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* STAP 5 — betaling, formulier van Stripe binnen onze eigen pagina */}
            <div className={`pane${step === STEP_PAY ? " on" : ""}`}>
              <div className="blk">
                {/* The amount is the title: no list of methods, the form shows them (08-12-2026). */}
                <div className="blkh">
                  <h2>{t.betaalTitel(eur(summary.payableGross))}</h2>
                </div>

                {step === STEP_PAY && qrPaneel && <BetaalQr paneel={qrPaneel} test={bcTest} t={t} />}

                <div className={`paybox${qrPaneel ? " paybox--qr" : ""}`}>
                  {step === STEP_PAY && session?.clientSecret && stripeJs && (
                    <CheckoutElementsProvider
                      key={session.clientSecret}
                      stripe={stripeJs}
                      options={{
                        clientSecret: session.clientSecret,
                        elementsOptions: { appearance: STRIPE_APPEARANCE, fonts: STRIPE_FONTS },
                      }}
                    >
                      <BoekingBetaalformulier bedrag={eur(summary.payableGross)} />
                    </CheckoutElementsProvider>
                  )}
                </div>

              </div>
              <div className="fnav">
                <button className="btn btn-o" type="button" onClick={cancelPayment}>
                  {t.terugGegevens}
                </button>
              </div>
            </div>

            {/* STAP 6 — bevestiging */}
            {/*
              De tussenstand tussen betalen en bevestigd. Ze duurt zolang de
              navraag bij Stripe duurt — meestal een fractie van een seconde —
              maar ze moet iets zeggen, want de bezoeker heeft net geld
              overgemaakt en kijkt naar een scherm dat nog niets bevestigt.
            */}
            <div className={`pane${step === STEP_VERIFY ? " on" : ""}`}>
              <div className="done">
                {ovGegevens ? (
                  <OverschrijvingPaneel g={ovGegevens} taal={taal} t={t} />
                ) : bcPaneel ? (
                  <BancontactPaneel
                    paneel={bcPaneel}
                    nu={nu}
                    test={bcTest}
                    taal={taal}
                    t={t}
                    kaart={bcKaart}
                    onKaart={() => void betaalMetKaart()}
                    ovMogelijk={overschrijvingMogelijk(startDate)}
                    ov={ov}
                    onOverschrijving={() => void betaalViaOverschrijving()}
                  />
                ) : (
                  <>
                    <h2>{t.geduldKop}</h2>
                    <p>{t.geduldSub}</p>
                  </>
                )}
              </div>
            </div>

            <div className={`pane${step === STEP_DONE ? " on" : ""}`}>
              <div className="done">
                <div className="dic">
                  <CheckIcon size={30} strokeWidth={2.6} />
                </div>
                <h2>{t.vastKop}</h2>
                <p>{t.vastSub(eur(DEPOSIT_GROSS))}</p>
                <div className="dref">
                  <span>{t.referentie}</span>
                  <span>{reference}</span>
                </div>

                {/*
                  Wat er geleverd wordt, uit de betaalde sessie. De knop in de
                  bevestigingsmail brengt de klant hier dagen later terug; zonder
                  dit blok stond er alleen een referentie en moest hij de mail er
                  weer bij zoeken om te zien hoeveel drogers er komen.
                */}
                {ordered && (
                  <div className="dord">
                    {ordered.package && <h3>{ordered.package}</h3>}

                    {ordered.devices.length > 0 && (
                      <ul>
                        {ordered.devices.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    )}

                    <dl>
                      {ordered.deliveryDate && (
                        <>
                          <dt>{t.levering}</dt>
                          <dd>
                            {longDate(ordered.deliveryDate, taal)}
                            {ordered.deliverySlot ? ` · ${ordered.deliverySlot}` : ""}
                          </dd>
                        </>
                      )}
                      {ordered.rentalStart && ordered.rentalEnd && (
                        <>
                          <dt>{t.huurperiode}</dt>
                          <dd>
                            {longDate(ordered.rentalStart, taal)} {t.tem} {longDate(ordered.rentalEnd, taal)}
                            {ordered.rentalDays ? ` · ${ordered.rentalDays} ${t.dagen}` : ""}
                          </dd>
                        </>
                      )}
                      {ordered.paid !== null && (
                        <>
                          <dt>{t.betaald}</dt>
                          <dd>{eur(ordered.paid)}</dd>
                        </>
                      )}
                      {/*
                        Enkel bij een orderbevestiging: wie alles online betaalde
                        heeft hier een nul staan, en "nog te betalen € 0,00" laat
                        een afgeronde boeking lezen als een openstaande rekening.
                      */}
                      {ordered.balance !== null && ordered.balance > 0 && (
                        <>
                          <dt>{t.nogTeBetalen}</dt>
                          <dd>{eur(ordered.balance)}</dd>
                        </>
                      )}
                    </dl>
                  </div>
                )}

                <div className="fnav" style={{ justifyContent: "center" }}>
                  <Link className="btn btn-o" to={lp(`/verhuur/pakket?${configToQuery(config)}${extraNaarQuery(dev)}${terugWerf}`)}>
                    {t.terugNaarPakket}
                  </Link>
                  <Link className="btn btn-d" to={lp("/")}>
                    {t.naarHome}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* SAMENVATTING — alleen bij Betaling en het betaalformulier */}
          {toonOverzicht && (
          <div>
            <div className="sum licht">
              {/* De pakketfoto weer bovenaan (08-12-2026, op vraag): de klant ziet wat hij betaalt. */}
              <div className="sh">
                {/* Met de bijgezette toestellen erbij: de banner draagt zijn
                    tellingen in het beeld, dus die moet meebewegen. */}
                {/*
                  De banner draagt de tellingen en de toestellen in het beeld,
                  en is in deze smalle kolom nauwelijks te lezen. Een klik zet
                  hem op volle grootte.
                */}
                <button
                  type="button"
                  className="sh-zoom"
                  onClick={() => setFotoGroot(true)}
                  aria-label={t.fotoVergroten}
                >
                  <img
                    src={packageImage(config, allItems(config, dev))}
                    alt={t.uwDroogpakket}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sh-zoom-i" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M11 8v6M8 11h6" /></svg>
                  </span>
                </button>
                {/*
                  Via een portal op <body>: de samenvatting is sticky en maakt
                  een eigen stapelcontext, waardoor een fixed overlay erin onder
                  de header bleef hangen.
                */}
                {fotoGroot && createPortal(
                  <div
                    className="sh-groot"
                    role="dialog"
                    aria-modal="true"
                    aria-label={t.uwDroogpakket}
                    onClick={() => setFotoGroot(false)}
                  >
                    <img src={packageImage(config, allItems(config, dev))} alt={t.uwDroogpakket} />
                    <button
                      type="button"
                      className="sh-groot-x"
                      aria-label={t.fotoSluiten}
                      onClick={() => setFotoGroot(false)}
                      autoFocus
                    >
                      ×
                    </button>
                  </div>,
                  document.body,
                )}
              </div>
              <div className="st">
                <div className="sl">{t.uwPakket}</div>
                {/* `packageTitle` blijft Nederlands (Stripe-productnaam, portaal); in het
                    Frans tonen we dezelfde opsomming uit verhuur.fr.ts. */}
                <h3>{taal === "nl" ? packageTitle(config) : packageSpecLineInTaal(config, taal)}</h3>
              </div>
              {/*
                Ingeklapt tot een klik op het pijltje (08-12-2026, op vraag): het
                totaal en wat vandaag betaald wordt blijven altijd staan; de
                regels erachter zijn voor wie ze wil nakijken.
              */}
              <button
                type="button"
                className={`sdetail${detailsOpen ? " open" : ""}`}
                aria-expanded={detailsOpen}
                onClick={() => setDetailsOpen((o) => !o)}
              >
                {detailsOpen ? t.verbergDetails : t.toonDetails}
                <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8l5 5 5-5" /></svg>
              </button>
              <div className="sb" hidden={!detailsOpen}>
                {/*
                  Deze regel ging over het plaatsen en afstellen, niet over de
                  rit — maar naast een transportregel las "Inbegrepen" als een
                  tegenspraak, en in een offertezone zelfs als een belofte. Nu
                  zegt ze wat er wél in zit.
                */}
                <div className="sline inc">
                  <span>
                    {offerte || summary.transport > 0 ? t.plaatsingRegel : t.leveringRegel}
                  </span>
                  <b>{t.inbegrepen}</b>
                </div>
                {/*
                  Eerst wat er in de pakketprijs zit, dan pas wat er bij komt.
                  Door elkaar las de lijst als een reeks losse kosten waarvan de
                  helft toevallig nul was; zo zien de twee groepen eruit als wat
                  ze zijn — de inhoud van het pakket, en de keuzes erbovenop.
                */}
                <div>
                  {/*
                    Van het inbegrepene blijft alleen de vochtmeting staan, naast
                    de leveringsregel hierboven. Plaatsing per verdieping, de
                    standaarddekking en een tweede leveringsregel maakten de lijst
                    lang zonder dat er één euro bij kwam (04-12-2026).
                  */}
                  {rows
                    .filter((r) => r.inc && r.l === "Vochtmeting bij start & oplevering")
                    .map((r) => (
                      <div className="sline inc" key={r.l}>
                        <span>{regelInTaal(r.l, taal)}</span>
                        <b>{t.inbegrepen}</b>
                      </div>
                    ))}
                  {/*
                    De toestellen komen ná het inbegrepene: eerst leest de
                    bezoeker wat er sowieso bij zit, dan pas wat er aangerekend
                    wordt. Daarvoor opende de lijst met het grootste bedrag en
                    las alles eronder als meerwerk.
                  */}
                  <div className="sline">
                    <span>{t.pakketRegel(summary.deviceCount, summary.weeks)}</span>
                    <b>{eur(base)}</b>
                  </div>
                  {rows
                    .filter((r) => !r.inc)
                    .map((r) => (
                      <div className="sline" key={r.l}>
                        <span>{regelInTaal(r.l, taal)}</span>
                        <b>{eur(r.v)}</b>
                      </div>
                    ))}
                  {/*
                    Zonder deze regel leest het totaal als de volledige prijs,
                    terwijl het transport er nog bij komt. Liever één regel te
                    veel dan een klant die zich achteraf bekocht voelt.
                  */}
                  {offerte && (
                    <div className="sline opmaat">
                      <span>{t.transportRegel(leverzone?.zone.band ?? "")}</span>
                      <b>{t.opMaat}</b>
                    </div>
                  )}
                </div>
                {/*
                  Zelfde volgorde als de bevestigingsmail: huurprijs, dan de
                  korting eraf, dan de btw over wat overblijft. Stond de korting
                  boven een subtotaal dat ze al bevatte, dan leek ze twee keer
                  afgetrokken.
                */}
                <div className="stot">
                  {detailsOpen && (<>
                  <div className="tl" style={{ fontSize: 13 }}>
                    <span className="tll" style={{ fontWeight: 400 }}>
                      {t.huurprijsExcl}
                    </span>
                    <span className="tlv" style={{ fontSize: 14 }}>{eur(total)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="tl" style={{ fontSize: 13 }}>
                      <span className="tll" style={{ fontWeight: 400 }}>
                        {t.kortingOnline}
                      </span>
                      <span className="tlv" style={{ fontSize: 14, color: "#2e9e5b" }}>
                        − {eur(discount)}
                      </span>
                    </div>
                  )}
                  <div className="tl" style={{ fontSize: 13 }}>
                    <span className="tll" style={{ fontWeight: 400 }}>
                      {t.btw}
                    </span>
                    <span className="tlv" style={{ fontSize: 14 }}>{eur(summary.vat)}</span>
                  </div>
                  </>)}
                  {/*
                    Het brutobedrag is wat er effectief afgerekend wordt, dus dat
                    is het bedrag dat groot mag staan. Stond hier lang het bedrag
                    excl. btw, terwijl een particulier de prijs incl. btw hoort te
                    zien — en Stripe rekende datzelfde te lage bedrag af.
                  */}
                  <div className="tl totaal">
                    <span className="tll">{t.totaalIncl}</span>
                    <span className="tlv">{eur(summary.grossTotal)}</span>
                  </div>
                  {/*
                    On the payment step the amount that is charged now stands
                    here too, so title, button and summary always agree. With a
                    deposit that differs from the total (08-12-2026).
                  */}
                  {step === STEP_PAY && summary.payableGross < summary.grossTotal && (
                    <>
                      <div className="tl vandaag">
                        <span className="tll">{t.vandaagTeBetalen}</span>
                        <span className="tlv">{eur(summary.payableGross)}</span>
                      </div>
                      <div className="rest">{t.restBijLevering(eur(summary.grossTotal - summary.payableGross))}</div>
                    </>
                  )}
                  {/*
                    Geen bedrag per week onder het totaal: een pakket huurt u
                    voor zijn vaste termijn, en een weekprijs naast het totaal
                    las als een tweede, lagere prijs.
                  */}
                  {offerte && (
                    <div className="vat opmaat">
                      Transport komt hier nog bij — wij bezorgen u binnen één werkdag een vaste prijs.
                    </div>
                  )}
                </div>
              </div>
              <div className="sf">
                {/*
                  Geen tweede "Verder" hier. Elke stap heeft die knop al in zijn
                  eigen voet, en twee knoppen met dezelfde tekst — één in de
                  zwarte samenvatting, één onder de vraag — lieten de bezoeker
                  kiezen welke "de echte" was (keuze Brent, 04-12-2026). De
                  samenvatting telt op; doorgaan doe je onder de stap.
                */}
                {/* "Geen voorschot" stond hier naast een betaalstap die om
                    precies dat voorschot vraagt. */}
                {step === STEP_PAY && start ? (
                  <p className="sum-lever">
                    <CheckIcon size={13} strokeWidth={3} />
                    <span>{t.vastgelegd(datumLang(start), slot)}</span>
                  </p>
                ) : (
                  <div className="note">{t.noot}</div>
                )}
              </div>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* Geen footer meer in de boeking (07-12-2026, op vraag): wie een pakket
          koos, krijgt alleen nog de stappen, geen uitwegen naar de rest van de site. */}
    </div>
  );
};

export default VerhuurBoekingPage;
