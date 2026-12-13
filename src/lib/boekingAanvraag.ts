/**
 * Alles wat een boeking moet doorstaan vóór er een betaling bestaat, los van de
 * betaalprovider: drempels, validatie, de prijs opnieuw berekend uit de
 * configuratie, de beschikbaarheidscontrole en de metadata voor het portaal.
 *
 * Stond tot 07-12-2026 volledig in `api/checkout.ts`. Met Bancontact Pro kwam er
 * een tweede betaalweg bij (`api/bancontact-checkout.ts`), en twee kopieën van
 * deze controles lopen gegarandeerd uit elkaar — dan rekent de ene weg een
 * andere prijs of laat ze een volle datum door. Daarom één functie.
 *
 * Wat de browser als totaal meestuurt telt nergens: het bedrag komt uit
 * `bookingSummary`, op de server.
 */
import {
  alarmAvailabilityFailure,
  availabilityVerdict,
  CHECK_UNAVAILABLE_CODE,
  CHECK_UNAVAILABLE_ERROR,
  checkOne,
} from "./availability.js";
import { bookingSummary, newReference, normalizeOptions } from "./booking.js";
import { type BookingEvent, type BookingEventCode, type BookingRoute, recordBookingEvent } from "./bookingEvents.js";
import { betaalTaal, foutmelding } from "./betaalTaal.js";
import { safeOrigin } from "./origin.js";
import { normalizePhone } from "./inputMask.js";
import { herkomstToMetadata, parseHerkomst } from "./herkomst.js";
import { customerType } from "./orderIntake.js";
import { clientIp, gate, rateLimit, tooManyRequests } from "./rateLimit.js";
import {
  configToQuery,
  packageTitle,
  parseConfig,
  rentalWindow,
  serializeDeviceLines,
  toDeviceLines,
  type DeviceLine,
} from "./verhuur.js";
import { droogdoelNotitie } from "./droogdoel.js";

export interface CheckoutBody {
  config?: unknown;
  options?: unknown;
  customer?: unknown;
  delivery?: unknown;
  /** De sessie van een vorige poging van dezelfde bezoeker; zie `dropPrevious`. */
  previousSessionId?: unknown;
  /**
   * De taal van de boekingspagina: "fr", "en" of iets anders (= nl). Bepaalt alleen
   * wat Stripe toont, waar de betaler terugkomt en de taal van een weigering;
   * nooit een bedrag. Zie `src/lib/betaalTaal.ts`.
   */
  taal?: unknown;
  /**
   * Hoe de bezoeker binnenkwam (`src/lib/herkomst.ts`). Externe input: wordt
   * streng gevalideerd, en wat niet klopt valt stil weg — een boeking mag hier
   * nooit op mislukken.
   */
  herkomst?: unknown;
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/**
 * Maakt van een willekeurige waarde uit de request een platte tekstmap. Alles
 * wat geen object is, en elke waarde binnenin die geen tekst of getal is, valt
 * weg — zo kan een payload met een array of een genest object hieronder geen
 * `.slice` op iets anders dan een string laten stuklopen.
 */
function strings(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof value !== "object" || value === null || Array.isArray(value)) return out;
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (typeof raw === "string") out[key] = raw;
    else if (typeof raw === "number" && Number.isFinite(raw)) out[key] = String(raw);
  }
  return out;
}

/** Alleen tekst die in Stripe-metadata past (max 500 tekens per waarde). */
export function trim(value: string | undefined, max = 480): string {
  return (value ?? "").slice(0, max);
}

/**
 * Hoe lang de toestellen apart blijven terwijl iemand afrekent. Dezelfde waarde
 * gaat naar de Stripe-sessie, zodat de betaaltermijn en de reservatie samen
 * verlopen in plaats van elkaar te overleven.
 */
export const HOLD_MINUTES = 30;

/**
 * Hoeveel holds één IP binnen die termijn mag laten staan.
 *
 * Een hold legt echte toestellen apart en kost de aanvrager niets: er komt geen
 * betaling aan te pas, alleen een POST. Met enkel de drempel per minuut kon één
 * afzender er dus een paar honderd tegelijk laten staan en zo de kalender voor
 * weken dichtzetten — de wizard toont die datums dan als vol en de boekingen
 * lopen mis zonder dat er iets in de logs opvalt.
 *
 * Tien over een half uur is ruim voor wie heen en weer gaat tussen de
 * betaalwijze en de leverdatum, en begrenst wat er tegelijk vast kan staan tot
 * iets wat de planner met de hand rechtzet in plaats van een lege agenda.
 */
const MAX_HOLDS_PER_IP = 10;

type Context = Pick<BookingEvent, "pkg" | "start" | "days" | "items">;

export interface VoorbereideBoeking {
  body: CheckoutBody;
  taal: ReturnType<typeof betaalTaal>;
  email: string;
  reference: string;
  origin: string;
  /** `configToQuery(config)`, voor de terugkeer-URL. */
  query: string;
  config: ReturnType<typeof parseConfig>;
  options: ReturnType<typeof normalizeOptions>;
  summary: ReturnType<typeof bookingSummary>;
  period: NonNullable<ReturnType<typeof rentalWindow>>;
  lines: DeviceLine[];
  /** De metadata voor het portaal, precies zoals ze altijd op de Stripe-sessie stond. */
  metadata: Record<string, string>;
  /** Een weigering ná deze stap, met het spoor in het portaal (`bookingEvents.ts`). */
  refused: (response: Response, code: BookingEventCode, detail?: string) => Response;
}

/**
 * Doorloopt alles tot vlak vóór de betaling. Een `Response` terug betekent:
 * geweigerd, geef dit zo terug. `voorBeschikbaarheid` draait vlak vóór de
 * beschikbaarheidscontrole — de Stripe-weg ruimt daar de vorige poging van de
 * bezoeker op, zodat zijn eigen hold hem niet in de weg staat.
 */
export async function bereidBoekingVoor(
  request: Request,
  route: BookingRoute,
  voorBeschikbaarheid?: (body: CheckoutBody, email: string) => Promise<unknown>,
): Promise<VoorbereideBoeking | Response> {
  const ip = clientIp(request);
  const limit = gate(ip);

  /*
    Elke weigering hieronder laat een spoor na in het portaal (zie
    `bookingEvents.ts`). `context` vult zich zodra het pakket bekend is, zodat
    ook een late weigering zegt wát er geboekt werd.
  */
  let context: Context = {};
  const refused = (response: Response, code: BookingEventCode, detail?: string): Response => {
    recordBookingEvent({ route, code, status: response.status, dedupeKey: ip, detail, ...context });
    return response;
  };

  const attempt = limit.attempt();
  if (!attempt.allowed) return refused(tooManyRequests(attempt.retryAfter), "te_veel_aanvragen");

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return refused(json({ error: "Ongeldige aanvraag." }, 400), "ongeldige_aanvraag");
  }

  const taal = betaalTaal(body.taal);

  /*
    `config`, `customer` en `delivery` komen ongecontroleerd uit de browser.
    `parseConfig` en `trim` gaan ervan uit dat ze met tekst te maken hebben;
    stuurt iemand een array of een genest object, dan klapt dit eruit met een
    500 in plaats van een nette afhandeling. `strings()` maakt er eerst een
    platte tekstmap van.
  */
  const config = parseConfig(new URLSearchParams(strings(body.config)));
  const customer = strings(body.customer);
  const delivery = strings(body.delivery);

  /*
    De transportzone volgt het leveradres, niet wat de browser in `options`
    meestuurt. Anders stuurt een afzender `postcode: "2630"` mee naast een
    werfadres in Luik, en laat hij zich voor € 0 transport in zone 6 beleveren.
    Hier geldt dus: het adres waar de toestellen heen gaan bepaalt het tarief.
  */
  const options = normalizeOptions({
    ...(typeof body.options === "object" && body.options !== null ? body.options : {}),
    land: customer.land,
    postcode: customer.post,
  });
  const summary = bookingSummary(config, options);

  context = {
    pkg: packageTitle(config),
    start: trim(delivery.date, 20) || null,
    days: summary.days,
    items: toDeviceLines(summary.items),
  };

  const email = trim(customer.mail, 200);
  if (!/\S+@\S+\.\S+/.test(email)) {
    return refused(json({ error: foutmelding("Geen geldig e-mailadres opgegeven.", taal) }, 400), "geen_email");
  }

  /*
    Zonder bruikbare postcode kennen we de transportvergoeding niet, en boven
    300 km ligt er geen vast tarief maar een prijs per order — tussen Nijmegen
    en Groningen zit € 500 verschil in vervoerskost. Wij weigeren die orders
    niet, maar ze kunnen niet door een zelfbedieningscheckout; de wizard stuurt
    de klant naar een offerte. Dit is de harde controle, want de payload komt
    uit de browser.
  */
  if (!summary.leverbaar) {
    return refused(
      json(
        {
          error: summary.leverzone
            ? `Postcode ${summary.leverzone.postcode} ligt ${summary.leverzone.zone.band} van ons magazijn. Wij leveren er wel, maar de transportprijs maken we per order — bel ons op 03 689 90 65 of mail ons, u krijgt binnen één werkdag een vaste prijs.`
            : "Vul de postcode van de werf in; die bepaalt de transportvergoeding.",
        },
        400,
      ),
      "buiten_leveringsgebied",
    );
  }

  /*
    De wizard werkt met "part"/"pro"; het portaal kent alleen de lange vormen en
    gooit de rest weg. Zonder deze vertaling kwam élke boeking daar binnen
    zonder klanttype. De afhaalroute vertaalde al wél — vandaar één gedeelde
    helper in plaats van de regel hier nog eens over te typen.
  */
  const type = customerType(customer.type);
  const business = type === "zakelijk";
  const company = trim(customer.company, 120);
  const vatNumber = trim(customer.vat, 40);

  // Dezelfde eis als in `api/afhaal-checkout.ts`: zonder btw-nummer valt er voor
  // een bedrijf geen factuur te maken, en de wizard vraagt er al om.
  if (business && (!company || !vatNumber)) {
    return refused(json({ error: foutmelding("Vul uw bedrijfsnaam en btw-nummer in.", taal) }, 400), "btw_ontbreekt");
  }

  // Pas hier gaat er echt een betaling naar de provider.
  const accepted = limit.accept();
  if (!accepted.allowed) return refused(tooManyRequests(accepted.retryAfter), "te_veel_aanvragen");

  const reference = newReference();
  const origin = safeOrigin(request);
  const query = configToQuery(config);

  /*
    De huurperiode en de toestellen gaan mee als metadata, zodat de webhook ze
    aan het portaal kan doorgeven. Zonder dit kwam een Stripe-order daar binnen
    met een lege `rental_start_date` en zonder enige koppeling naar materieel —
    en dus onzichtbaar voor elke controle op dubbele boekingen.
  */
  const period = rentalWindow(trim(delivery.date, 20), summary.days);
  const devices = serializeDeviceLines(toDeviceLines(summary.items));
  const lines = toDeviceLines(summary.items);

  /*
    Zonder bruikbare leverdatum valt er niets te controleren, en een boeking die
    we niet kunnen inplannen is erger dan een boeking die niet doorgaat. De
    wizard stuurt altijd een datum mee; komt hier iets anders binnen, dan is er
    aan de andere kant iets stuk.
  */
  if (!period) {
    return refused(json({ error: foutmelding("Kies eerst een geldige leverdatum.", taal) }, 400), "geen_datum");
  }

  await voorBeschikbaarheid?.(body, email);

  /*
    De harde controle. De wizard schakelt volle datums al uit, maar dat is
    comfort: tussen het kiezen van een datum en het klikken op betalen kan iemand
    je voor zijn. Dit is de enige controle die echt telt.

    Faalt de oproep zelf — Vernast onbereikbaar, secret verkeerd — dan stopt de
    boeking hier, met een alarm naar het team. Tot 20-10-2026 ging ze dan door;
    zie `availabilityVerdict` voor waarom dat bij een storing iedereen blind liet
    boeken.
  */
  const availability = await checkOne(period.start, summary.days, lines);
  const verdict = availabilityVerdict(availability);
  if (verdict === "onbekend") {
    alarmAvailabilityFailure(`checkout ${reference}`, availability);
    return refused(
      json({ error: foutmelding(CHECK_UNAVAILABLE_ERROR, taal), code: CHECK_UNAVAILABLE_CODE }, 503),
      "controle_onbereikbaar",
      availability.reason?.slice(0, 200),
    );
  }
  if (verdict === "vol") {
    return refused(
      json(
      {
        error: foutmelding(
          "Op deze leverdatum zijn onze toestellen al ingepland. Kies een andere datum, of bel ons op 03 689 90 65. Vaak kunnen we alsnog schuiven.",
          taal,
        ),
        code: "niet_beschikbaar",
          blocked_start_dates: availability.answer.blocked_start_dates,
        },
        409,
      ),
      "datum_vol",
    );
  }

  /*
    Pas hier telt de holdteller mee. Bewust ná de beschikbaarheidscontrole: wie
    op een volle datum uitkomt krijgt geen hold, dus die poging hoort ook geen
    plaats te kosten. Zie `MAX_HOLDS_PER_IP`.
  */
  const holds = rateLimit(`hold:${ip}`, MAX_HOLDS_PER_IP, HOLD_MINUTES * 60_000);
  if (!holds.allowed) return refused(tooManyRequests(holds.retryAfter), "te_veel_holds");

  const metadata: Record<string, string> = {
    referentie: reference,
    pakket: trim(packageTitle(config)),
    betaalwijze: options.payment,
    totaal: summary.netTotal.toFixed(2),
    korting: summary.discount.toFixed(2),
    // Bruto, zoals ze effectief afgerekend worden. `totaal` en `korting`
    // hierboven blijven excl. btw: dat is wat het portaal noteert en wat de
    // bevestigingsmail als huurprijs toont, met de btw als aparte regel.
    /*
      Transport apart van de huur. Het portaal moet omzet en vervoer kunnen
      scheiden — ze hebben een andere marge en een andere kostenpost — en
      uit één totaalbedrag valt dat niet terug te halen.
    */
    transport: summary.transport.toFixed(2),
    transport_zone: summary.leverzone ? String(summary.leverzone.zone.nr) : "",
    transport_spoed: summary.spoed ? "ja" : "nee",
    btw: summary.vat.toFixed(2),
    totaal_incl_btw: summary.grossTotal.toFixed(2),
    nu_betaald: summary.payableGross.toFixed(2),
    saldo_bij_levering: (summary.grossTotal - summary.payableGross).toFixed(2),
    regels: trim(summary.lines.map((l) => `${l.l}: ${l.inc ? "inbegrepen" : l.v}`).join(" | ")),
    /*
      Het droogdoel uit de simulator (calculator V3): naar welke afwerking de
      chape droogt en op welke verwarming gerekend werd. Zonder dat weet de
      technieker bij de eindmeting niet welke grens geldt. Leeg zonder simulator.
    */
    droogdoel: trim(options.droogdoel ? droogdoelNotitie(options.droogdoel) : "", 300),
    klant: trim(customer.name, 120),
    klanttype: type,
    bedrijf: company,
    btw_nummer: vatNumber,
    // Zonder de spaties van het invoermasker: "0470 12 34 56" → "0470123456".
    telefoon: trim(normalizePhone(customer.tel ?? ""), 40),
    werfadres: trim(
      `${customer.addr ?? ""} ${customer.post ?? ""} ${customer.city ?? ""}`.trim(),
      200,
    ),
    /*
      Dezelfde gegevens nog eens los. Het portaal heeft genoeg aan één
      adresregel, maar de bevestigingsmail zet straat, postcode en gemeente
      op aparte regels — en uit een samengevoegde string valt dat niet
      betrouwbaar terug te halen.
    */
    werf_straat: trim(customer.addr, 150),
    werf_postcode: trim(customer.post, 10),
    werf_gemeente: trim(customer.city, 100),
    leverdatum: trim(delivery.date, 20),
    tijdslot: trim(delivery.slot, 30),
    /*
      De ophaling heeft een eigen tijdslot sinds 04-12-2026; daarvoor kreeg
      ze altijd dat van de levering. Oudere sessies dragen het veld niet,
      vandaar de terugval — het portaal leest liever het leverslot dan niets.
    */
    tijdslot_ophaling: trim(delivery.endSlot, 30) || trim(delivery.slot, 30),
    huur_start: period.start,
    huur_eind: period.end,
    huurdagen: String(summary.days),
    toestellen: trim(devices),
    /*
      De taal van de klant, voor wat na de betaling volgt. De mails
      (`src/lib/mail.ts`) zijn nog Nederlands; zodra er Franse sjablonen
      zijn, leest `sendPaidBookingMails` hier welke hij kiest. Het portaal
      en `sessionToVernast` lezen enkel sleutels die ze kennen, dus deze
      extra sleutel verandert daar niets.
    */
    taal,
    /*
      Herkomst van het bezoek, voor de SEO-cijfers in het portaal: max vier
      sleutels (zie `HERKOMST_META`). Hiermee staan er bij het aanmaken 33
      sleutels op de sessie (de afhaalroute: 32). Later komen er nog vijf
      vlaggen bij — `mail_bevestiging`, `slack_melding`, `saldo_betaald`
      (`vernastOrder.ts`) en `mail_levering`, `mail_verlengen`
      (`api/reminders.ts`) — samen max 38 (afhaal: 37), onder Stripes
      maximum van 50. Wie hier sleutels toevoegt: tel opnieuw.
    */
    ...herkomstToMetadata(parseHerkomst(body.herkomst)),
  };

  return { body, taal, email, reference, origin, query, config, options, summary, period, lines, metadata, refused };
}
