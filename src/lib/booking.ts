/**
 * Prijsopbouw van één boeking. Zowel de boekingspagina als de serverless functie
 * die de Stripe-sessie aanmaakt rekenen hiermee, zodat het bedrag op het scherm
 * en het bedrag dat afgerekend wordt per definitie hetzelfde zijn. De functie
 * begrenst zijn eigen invoer, want de payload komt van de browser en mag niet
 * vertrouwd worden.
 */
import {
  COVER,
  DELIVERY,
  EXTRAS,
  LADDER_FEE,
  ACCESS_PROVISION_FEE,
  MAX_FLOORS,
  PUMP,
  type DeviceKey,
} from "../data/verhuur.js";
import { TARIEVEN } from "../data/tarieven.js";
import { isAfwerking, isVerwarming, type Afwerking, type Verwarming } from "./droogdoel.js";
import {
  isLand,
  normaliseerPostcode,
  transportLabel,
  transportTarief,
  zoneVoor,
  type Land,
  type Leverzone,
} from "./levering.js";
import {
  DEVICE_KEYS,
  allItems,
  configPrice,
  configWeeks,
  deviceCount,
  type PackageConfig,
  type PackageItem,
} from "./verhuur.js";

export const MAX_EXTRA_DEVICES = Number(TARIEVEN.pricing.max_extra_devices);

export const ACCESS_TYPES = ["trap", "lift", "ladder", "geen"] as const;
export type Access = (typeof ACCESS_TYPES)[number];

/*
  De toegang wordt sinds 07-12-2026 in de simulator gevraagd, naast de
  postcode, en reist via de adresbalk mee naar pakket en boeking. Zo staat de
  vraag niet meer tussen de contactgegevens. Het tarief blijft server-side
  herrekend uit `options.access`; dit is alleen de voorinvulling.
*/
/** `&toegang=ladder`, of niets zonder keuze. */
export function toegangNaarQuery(toegang: Access | null): string {
  return toegang ? `&toegang=${toegang}` : "";
}

/** Leest `toegang` terug; `null` als er niets geldigs staat. */
export function toegangUitQuery(qs: URLSearchParams): Access | null {
  const v = qs.get("toegang");
  return (ACCESS_TYPES as readonly string[]).includes(v ?? "") ? (v as Access) : null;
}

/**
 * Betalen kan volledig online — dat levert 5% korting op en de factuur volgt
 * meteen — of met een vaste orderbevestiging waarna het saldo bij levering betaald
 * wordt. De keuze bepaalt dus zowel de korting als het bedrag dat nú door
 * Stripe gaat.
 */
export type PaymentChoice = "online" | "levering";

/** Korting bij volledig online betalen. */
export const ONLINE_DISCOUNT = Number(TARIEVEN.pricing.online_discount);

/**
 * Orderbevestiging wanneer de klant de rest bij levering betaalt. Dit bedrag
 * is inclusief btw en staat vast: bij elk pakket rekent de klant exact dit af,
 * niet een percentage en niet het bedrag plus btw.
 */
export const DEPOSIT_GROSS = Number(TARIEVEN.pricing.deposit);

/**
 * De korting bij volledig online betalen, excl. btw. Losgetrokken uit de
 * berekening hieronder omdat de pakketpagina hem vóór de boeking al toont
 * ("bespaar € …"): staat de formule op twee plaatsen, dan belooft die pagina
 * vroeg of laat een ander bedrag dan Stripe int. Alleen over de huur, niet
 * over het transport — zie de uitleg bij `discount`.
 */
export function onlineKorting(total: number, transport: number): number {
  return Math.round((total - transport) * ONLINE_DISCOUNT * 100) / 100;
}

/** Btw-tarief op verhuur in België. */
export const VAT_RATE = 0.21;

/** Een bedrag excl. btw naar het bedrag dat de klant effectief betaalt. */
export function withVat(amount: number): number {
  return Math.round(amount * (1 + VAT_RATE) * 100) / 100;
}

export interface BookingOptions {
  /** sleutel uit COVER */
  cover: string;
  /** sleutels uit EXTRAS die aangevinkt zijn */
  extras: string[];
  /** aantal condenspompen; null = niet gekozen, dus geen */
  pumps: number | null;
  /** handmatig bijgezette toestellen */
  dev: Partial<Record<DeviceKey, number>>;
  floors: number;
  access: Access;
  /** sleutel uit DELIVERY */
  delivery: string;
  payment: PaymentChoice;
  /**
   * Het land en de postcode van de werf. Die bepalen de transportvergoeding en
   * de dagen waarop we daar leveren, dus staan ze in stap 1 van de wizard en
   * niet pas bij de contactgegevens.
   *
   * Zonder land is een postcode dubbelzinnig: 4000 is Luik én Tiel, 3500 is
   * Hasselt én Veenendaal.
   */
  land: Land | null;
  postcode: string | null;
  /** Leveren buiten de vaste ritdag van de zone, tegen een toeslag. */
  spoed: boolean;
  /**
   * Wat de simulator vroeg over het droogdoel (calculator V3): de vloerafwerking
   * op de chape en de verwarming. Het verandert de prijs niet — die volgt uit
   * het pakket in `config` — maar Vernast moet bij de eindmeting weten naar welk
   * droogdoel er gedroogd werd. Optioneel: een boeking zonder simulator heeft het niet.
   */
  droogdoel?: { afwerking: Afwerking | null; verwarming: Verwarming | null };
}

export interface BookingLine {
  l: string;
  v: number;
  /** true = zit in de pakketprijs, wordt als "Inbegrepen" getoond */
  inc?: boolean;
}

export interface BookingSummary {
  items: PackageItem[];
  deviceCount: number;
  dryerCount: number;
  /** aantal pompen na begrenzing op het aantal bouwdrogers */
  pumps: number;
  base: number;
  lines: BookingLine[];
  /** som van pakket en opties, vóór de kortingen */
  total: number;
  /**
   * De transportvergoeding die in `total` zit, apart bijgehouden: de korting
   * gaat er niet over, en het portaal moet omzet van transport kunnen scheiden.
   */
  transport: number;
  /** De zone van de werf, of `null` zolang er geen geldige postcode is. */
  leverzone: Leverzone | null;
  /**
   * `false` wanneer we op dit adres niet zelf leveren: geen geldige postcode,
   * of een zone boven 200 km. De wizard toont dan het afhaalpunt en
   * `api/checkout.ts` weigert de boeking — een transport van € 0 is hier geen
   * geldig antwoord.
   */
  leverbaar: boolean;
  /** `true` wanneer de spoedtoeslag effectief aangerekend is. */
  spoed: boolean;
  /** korting bij volledig online betalen; 0 bij betalen bij levering */
  discount: number;
  /** het totaal zoals de samenvatting het toont */
  netTotal: number;
  /**
   * Het netto equivalent van wat er nú door Stripe gaat. Bij een voorschot is
   * dat `DEPOSIT_GROSS` zonder btw — Stripe int `payableGross`.
   */
  payable: number;
  /** btw over `netTotal`, dus over het bedrag ná korting */
  vat: number;
  /** `netTotal` mét btw — wat een particulier uiteindelijk betaalt */
  grossTotal: number;
  /**
   * `payable` mét btw: het bedrag dat effectief door Stripe gaat.
   *
   * De prijzen in de catalogus staan excl. btw en dat is jarenlang ook zo
   * afgerekend — de klant betaalde dus 21% te weinig en elke factuur moest
   * achteraf rechtgezet worden. Stripe krijgt vanaf nu het brutobedrag.
   */
  payableGross: number;
  weeks: number;
  days: number;
}

export const EMPTY_OPTIONS: BookingOptions = {
  cover: "comfort",
  extras: [],
  pumps: null,
  dev: {},
  floors: 0,
  access: "trap",
  delivery: DELIVERY[0].k,
  payment: "online",
  land: null,
  postcode: null,
  spoed: false,
};

function clampInt(n: unknown, min: number, max: number): number {
  const v = Math.floor(Number(n));
  if (!Number.isFinite(v)) return min;
  return Math.min(max, Math.max(min, v));
}

/** Maakt van een onbetrouwbare payload een geldige BookingOptions. */
export function normalizeOptions(raw: unknown): BookingOptions {
  const o = (raw ?? {}) as Partial<BookingOptions>;
  const droogdoel = droogdoelUit(o.droogdoel);
  const dev: Partial<Record<DeviceKey, number>> = {};
  for (const k of DEVICE_KEYS) {
    const q = clampInt(o.dev?.[k] ?? 0, 0, MAX_EXTRA_DEVICES);
    if (q > 0) dev[k] = q;
  }
  return {
    cover: COVER.some((c) => c.k === o.cover) ? (o.cover as string) : EMPTY_OPTIONS.cover,
    extras: Array.isArray(o.extras) ? EXTRAS.filter((x) => o.extras?.includes(x.k)).map((x) => x.k) : [],
    pumps: o.pumps === null || o.pumps === undefined ? null : clampInt(o.pumps, 0, 99),
    dev,
    floors: clampInt(o.floors ?? 0, 0, MAX_FLOORS),
    access: ACCESS_TYPES.includes(o.access as Access) ? (o.access as Access) : "trap",
    delivery: DELIVERY.some((d) => d.k === o.delivery) ? (o.delivery as string) : EMPTY_OPTIONS.delivery,
    payment: o.payment === "levering" ? "levering" : "online",
    land: isLand(o.land) ? o.land : null,
    postcode: normaliseerPostcode(o.postcode),
    spoed: o.spoed === true,
    // Alleen waarden uit de vaste lijsten; de rest valt stil weg, zoals elders in deze allowlist.
    ...(droogdoel ? { droogdoel } : {}),
  };
}

function droogdoelUit(raw: unknown): BookingOptions["droogdoel"] | null {
  if (!raw || typeof raw !== "object") return null;
  const d = raw as Record<string, unknown>;
  const uit = {
    afwerking: isAfwerking(d.afwerking) ? d.afwerking : null,
    verwarming: isVerwarming(d.verwarming) ? d.verwarming : null,
  };
  return uit.afwerking || uit.verwarming ? uit : null;
}

/** Bedrag in eurocent, voor Stripe. */
export function toCents(euros: number): number {
  return Math.round(euros * 100);
}

/** Prefix van het boekingsnummer dat de klant en Stripe te zien krijgen. */
export const REFERENCE_PREFIX = "VRN-2026-";

/** Zonder 0/1/I/L/O/U, zodat een voorgelezen referentie niet verkeerd landt. */
const REFERENCE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const REFERENCE_LENGTH = 8;

/**
 * Boekingsreferentie uit een cryptografische bron. Met 30^8 mogelijkheden is de
 * kans op een botsing verwaarloosbaar; een korte reeks uit `Math.random()` zou
 * al na enkele tientallen boekingen twee klanten hetzelfde nummer geven.
 */
export function newReference(): string {
  // Verwerp bytes ≥ 240 zodat de rest gelijkmatig over 30 tekens valt.
  const limit = 256 - (256 % REFERENCE_ALPHABET.length);
  let out = "";
  while (out.length < REFERENCE_LENGTH) {
    const bytes = crypto.getRandomValues(new Uint8Array(REFERENCE_LENGTH));
    for (const b of bytes) {
      if (b >= limit) continue;
      out += REFERENCE_ALPHABET[b % REFERENCE_ALPHABET.length];
      if (out.length === REFERENCE_LENGTH) break;
    }
  }
  return REFERENCE_PREFIX + out;
}

/**
 * JSON met gesorteerde sleutels, zodat dezelfde inhoud altijd dezelfde tekst
 * oplevert — ook als de velden in een andere volgorde in het object staan.
 */
function stable(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stable).join(",")}]`;
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, v]) => v !== undefined)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    return `{${entries.map(([k, v]) => `${JSON.stringify(k)}:${stable(v)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

/**
 * Vingerafdruk van alles wat een boeking bepaalt: het pakket, de opties, de
 * klant en de leverdatum.
 *
 * Elke klik op "Naar de betaling" maakte tot nu toe een nieuwe Stripe-sessie én
 * legde een nieuwe hold op de toestellen. Wie vanuit het betaalscherm terugging
 * om iets na te kijken en daarna gewoon opnieuw doorklikte, reserveerde zo een
 * tweede keer hetzelfde materieel — en botste dan op zijn eigen reservatie: "op
 * deze leverdatum zijn onze toestellen al ingepland", terwijl hij ze zelf een
 * minuut eerder had vastgezet. De wizard schoof hem daarop terug naar de
 * datumstap, met een leverdatum twee weken verder.
 *
 * Hiermee ziet de pagina dat er niets veranderd is en gebruikt ze de sessie die
 * er al staat, in plaats van er een tweede naast te zetten.
 */
export function bookingFingerprint(payload: unknown): string {
  return stable(payload);
}

/** Herkent een referentie die door `newReference` is aangemaakt. */
export function isReference(value: unknown): boolean {
  if (typeof value !== "string" || !value.startsWith(REFERENCE_PREFIX)) return false;
  const body = value.slice(REFERENCE_PREFIX.length);
  return (
    body.length === REFERENCE_LENGTH &&
    [...body].every((ch) => REFERENCE_ALPHABET.includes(ch))
  );
}

/**
 * Extra toestellen bovenop het vaste pakket, in de adresbalk: `extra=medium:1`.
 *
 * De droogsimulator stelt bij "snel" een extra droger voor; die moet tot in de
 * boeking meegaan, anders boekt de klant iets anders dan hij zag. De waarde komt
 * van de bezoeker, dus alleen bekende sleutels en aantallen binnen
 * MAX_EXTRA_DEVICES — dezelfde grens die `normalizeOptions` server-side legt.
 */
export function extraUitQuery(qs: URLSearchParams): Partial<Record<DeviceKey, number>> {
  const uit: Partial<Record<DeviceKey, number>> = {};
  for (const deel of (qs.get("extra") ?? "").split(",")) {
    const [k, n] = deel.split(":");
    if (!DEVICE_KEYS.includes(k as DeviceKey)) continue;
    const q = clampInt(Number(n), 0, MAX_EXTRA_DEVICES);
    if (q > 0) uit[k as DeviceKey] = q;
  }
  return uit;
}

/** `&extra=medium:1`, of niets als er geen extra toestellen zijn. */
export function extraNaarQuery(extra: Partial<Record<DeviceKey, number>>): string {
  const delen = DEVICE_KEYS.filter((k) => (extra[k] ?? 0) > 0).map((k) => `${k}:${extra[k]}`);
  return delen.length ? `&extra=${encodeURIComponent(delen.join(","))}` : "";
}

export function bookingSummary(config: PackageConfig, raw: BookingOptions): BookingSummary {
  const options = normalizeOptions({ ...raw, floors: config.floors ?? raw.floors });
  const items = allItems(config, options.dev);
  const dryerCount = items
    .filter((it) => it.k === "small" || it.k === "medium")
    .reduce((s, it) => s + it.q, 0);
  /*
    Zonder eigen keuze geen pompen. Eerder stond er standaard één per
    bouwdroger klaar, maar een betaalde optie die al aangevinkt is, voelt voor
    de klant als een verborgen meerprijs: hij kiest ze zelf met "Toevoegen".
  */
  const pumps = Math.min(options.pumps ?? 0, dryerCount);

  /*
    De huurtermijn is niet meer voor iedereen twee weken: bij een vast pakket
    ligt ze in de catalogus, want de shop leidt ze af uit de materiaaldikte
    (chape 5/6/7 cm loopt 2/3/4 weken). Alles wat per week of per dag rekent —
    de extra's, de condenspompen — moet die termijn volgen, anders staat er een
    pakket van vier weken op het scherm met twee weken condenspomp eronder.
  */
  const weeks = configWeeks(config);
  const base = configPrice(config, items);
  const lines: BookingLine[] = [];

  const coverTier = COVER.find((c) => c.k === options.cover) ?? COVER[0];
  lines.push(
    coverTier.price
      ? { l: `Dekking ${coverTier.name}`, v: coverTier.price }
      : { l: "Standaard dekking", v: 0, inc: true }
  );
  lines.push({ l: "Vochtmeting bij start & oplevering", v: 0, inc: true });

  for (const x of EXTRAS) {
    if (!options.extras.includes(x.k)) continue;
    lines.push({
      l: x.name + (x.perWeek ? ` · ${weeks} wk` : ""),
      v: x.perWeek ? x.price * weeks : x.price,
    });
  }

  if (pumps > 0) {
    const days = weeks * 7;
    lines.push({ l: `${pumps}× condenspomp · ${days} dagen`, v: pumps * PUMP.price * days });
  }

  /*
    De toegangskeuze hing eerst aan de verdiepingteller, en dat klopte alleen
    voor wie de simulator doorliep. Wie recht naar de boeking ging had floors 0:
    de kaart "Via een ladder" toonde + € 39, maar het totaal bleef staan. De
    toeslag volgt nu de keuze zelf. Enige uitzondering is een woning waarvan we
    wéten dat ze gelijkvloers is (`config.floors === 0`) — daar vraagt de wizard
    de keuze niet en rekenen we ze dus ook niet aan.
  */
  const accessLine: BookingLine =
    options.access === "ladder"
      ? { l: "Plaatsing verdieping via ladder", v: LADDER_FEE }
      : options.access === "geen"
        ? { l: "Toegang voorzien door Vernast", v: ACCESS_PROVISION_FEE }
        : options.access === "lift"
          ? { l: "Plaatsing op verdieping (lift)", v: 0, inc: true }
          : { l: "Plaatsing op verdieping (trap)", v: 0, inc: true };

  if (options.floors > 0) {
    lines.push({ l: `Plaatsing tot verdieping ${options.floors}`, v: 0, inc: true });
    lines.push(accessLine);
  } else if (config.floors !== 0 && accessLine.v > 0) {
    lines.push(accessLine);
  }

  const deliveryOption = DELIVERY.find((d) => d.k === options.delivery) ?? DELIVERY[0];
  if (deliveryOption.price) lines.push({ l: "Zelf afhalen", v: deliveryOption.price });

  /*
    De transportvergoeding. Ze dekt wat de afstand méér kost dan een rit in de
    thuiszone; die thuiszonekost zit in de pakketprijs verrekend en blijft daar,
    zodat hetzelfde pakket in Namen en in Boom dezelfde prijs heeft.

    Zonder geldige postcode staat er niets: de wizard vraagt ze in stap 1 en
    toont het totaal pas als ze er is. Stil op 0 terugvallen zou betekenen dat
    een afzender die het veld weglaat gratis tot in Luxemburg geleverd wordt.
  */
  const leverzone = zoneVoor(options.land, options.postcode);
  /*
    Boven 200 km rijden we niet zelf (`tarief: null`). Dat is geen tarief van 0
    maar een order die we moeten weigeren; `leverbaar` zegt dat tegen elke
    aanroeper, zodat noch de wizard noch `api/checkout.ts` het kan vergeten.
  */
  const leverbaar = leverzone !== null && leverzone.zone.tarief !== null;
  /*
    Spoed bestaat alleen in de zones die het aanbieden. Zonder deze afvlakking
    leverde `spoed: true` in zone 5 een tarief van `null` op en dus gratis
    transport — precies het soort stille nul waar een afzender van kan profiteren.
  */
  const spoed = options.spoed && leverzone?.zone.spoed !== null && leverzone?.zone.spoed !== undefined;
  const transport = leverbaar ? (transportTarief(leverzone!.zone, spoed) ?? 0) : 0;
  if (leverbaar) {
    if (transport > 0) {
      lines.push({ l: transportLabel(leverzone!.zone, spoed), v: transport });
    } else {
      lines.push({ l: "Levering, plaatsing en ophaling", v: 0, inc: true });
    }
  }

  const total = base + lines.reduce((s, r) => s + r.v, 0);
  /*
    De korting gaat over de huur, niet over het transport. Die vergoeding dekt
    exact onze kost; 5% ervan weggeven betekent in zone 6 € 10 verlies per order
    en haalt de bodem onder de hele berekening weg.

    Op centen afronden voordat er iets van afgetrokken wordt, anders loopt het
    bedrag op het scherm een cent uit de pas met het bedrag bij Stripe.
  */
  const discount = options.payment === "online" ? onlineKorting(total, transport) : 0;
  const netTotal = Math.round((total - discount) * 100) / 100;
  const vat = Math.round(netTotal * VAT_RATE * 100) / 100;
  const grossTotal = Math.round((netTotal + vat) * 100) / 100;
  // Het voorschot is een vast brutobedrag; het netto equivalent volgt daaruit,
  // niet andersom. Zo staat er bij elk pakket dezelfde € 50 op de knop.
  const payableGross = options.payment === "online" ? grossTotal : DEPOSIT_GROSS;
  const payable =
    options.payment === "online"
      ? netTotal
      : Math.round((DEPOSIT_GROSS / (1 + VAT_RATE)) * 100) / 100;

  return {
    items,
    deviceCount: deviceCount(items),
    dryerCount,
    pumps,
    base,
    lines,
    total,
    transport,
    leverzone,
    leverbaar,
    spoed,
    discount,
    netTotal,
    payable,
    vat,
    grossTotal,
    payableGross,
    weeks,
    days: weeks * 7,
  };
}
