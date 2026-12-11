/**
 * Maakt een Stripe Checkout-sessie voor één afhaalreservatie.
 *
 * De afhaalpagina kende tot nu toe maar één afloop: reserveren en achteraf een
 * factuur. Terwijl de toestelpagina er al bij stond met "5% korting bij online
 * betalen" — een belofte die nergens uitkwam, want er ging niets naar Stripe.
 *
 * Dezelfde regels als `api/checkout.ts` voor een pakket: het bedrag wordt hier
 * herrekend uit de gepubliceerde tarieven (wat de browser meestuurt telt niet
 * mee), de toestellen worden vastgehouden zolang de betaling loopt, en de
 * beschikbaarheid wordt gecontroleerd vóór er een sessie ontstaat.
 *
 * Ook de tweede betaalwijze loopt nu langs hier. "Factuur na de huurperiode"
 * betekende dat iemand toestellen kon laten klaarzetten zonder één euro vooruit;
 * wie niet kwam opdagen kostte ons een dag huur van elk toestel dat apart lag.
 * Nu geldt dezelfde regel als bij een pakket: een vaste orderbevestiging, en het
 * saldo wanneer de klant de toestellen komt halen — via `api/saldo.ts`.
 *
 * En sinds kort ook hetzelfde betaalscherm. Dit was een hosted Checkout-pagina:
 * de bezoeker verliet de site, zag een tweede huisstijl en een tweede
 * samenvatting van zijn bestelling, en Apple Pay verscheen daar enkel in Safari.
 * Nu draait ook deze betaling op `ui_mode: "elements"` binnen onze eigen pagina,
 * met dezelfde knoppenrij en hetzelfde overzicht als een pakketboeking.
 */
import { stripeSleutels } from "../src/lib/stripeSleutels.js";
import Stripe from "stripe";
import {
  alarmAvailabilityFailure,
  availabilityVerdict,
  CHECK_UNAVAILABLE_CODE,
  CHECK_UNAVAILABLE_ERROR,
  checkOne,
  holdForSession,
  logAvailabilityFailure,
} from "../src/lib/availability.js";
import {
  losseLevering,
  normalizePickupPayment,
  normalizeWijze,
  pickupDeviceLines,
  pickupLabel,
  pickupCounts,
  pickupTotals,
} from "../src/lib/afhalen.js";
import { newReference, toCents } from "../src/lib/booking.js";
import { type BookingEvent, type BookingEventCode, recordBookingEvent } from "../src/lib/bookingEvents.js";
import { betaalPad, betaalTaal, foutmelding } from "../src/lib/betaalTaal.js";
import { releaseSession } from "../src/lib/checkoutSession.js";
import { herkomstToMetadata, parseHerkomst } from "../src/lib/herkomst.js";
import { afhaalOrder } from "../src/lib/orderIntake.js";
import { safeOrigin } from "../src/lib/origin.js";
import { clientIp, gate, rateLimit, tooManyRequests } from "../src/lib/rateLimit.js";
import { rentalWindow, serializeDeviceLines } from "../src/lib/verhuur.js";

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

/** Zelfde label als de pakketcheckout, zodat Stripe de stromen apart groepeert. */
const INTEGRATION_ID = "vernast-verhuur-boeking-kwtdrmzp";

/** Hoe lang de toestellen apart blijven terwijl iemand afrekent. */
const HOLD_MINUTES = 30;

/** Hoeveel holds één IP binnen die termijn mag laten staan; zie api/checkout.ts. */
const MAX_HOLDS_PER_IP = 10;

/*
  Waar Stripe de betaler naartoe mag terugsturen: `safeOrigin` uit
  `src/lib/origin.ts`, dezelfde die `api/checkout.ts` gebruikt.

  Hier stond een eigen kopie van die functie mét een eigen hostlijst. Twee
  allowlists voor hetzelfde oordeel is er één te veel: wie er straks een domein
  aan toevoegt of juist uit haalt, doet dat aan één van de twee, en dan keert de
  ene betaalflow terug naar een adres dat de andere niet meer vertrouwt.
*/

/** Alleen tekst die in Stripe-metadata past. */
function trim(value: string | null | undefined, max = 480): string {
  return (value ?? "").slice(0, max);
}

export async function POST(request: Request): Promise<Response> {
  const ip = clientIp(request);
  const limit = gate(ip);

  // Elke weigering laat een spoor na; zie `api/checkout.ts` en `bookingEvents.ts`.
  let context: Pick<BookingEvent, "pkg" | "start" | "days" | "items"> = {};
  const refused = (response: Response, code: BookingEventCode, detail?: string): Response => {
    recordBookingEvent({ route: "afhaal-checkout", code, status: response.status, dedupeKey: ip, detail, ...context });
    return response;
  };

  const attempt = limit.attempt();
  if (!attempt.allowed) return refused(tooManyRequests(attempt.retryAfter), "te_veel_aanvragen");

  const key = stripeSleutels(request).secret;
  /*
    De publiceerbare sleutel gaat mee in het antwoord in plaats van via een
    VITE_-variabele de bundel in — zo hoort ze altijd bij dezelfde omgeving als
    de geheime sleutel hierboven. Zie `api/checkout.ts`.
  */
  const publishableKey = stripeSleutels(request).publishable;
  if (!key || !publishableKey) {
    return refused(
      json({ error: "Stripe is nog niet geconfigureerd op deze omgeving." }, 500),
      "stripe_niet_geconfigureerd",
    );
  }

  /*
    `taal` staat naast `data`, net als `payment`: de allowlist van `afhaalOrder`
    laat alleen klant- en reservatievelden door. Zie `src/lib/betaalTaal.ts`.
  */
  let body: {
    data?: unknown;
    payment?: unknown;
    previousSessionId?: unknown;
    taal?: unknown;
    herkomst?: unknown;
    wijze?: unknown;
  };
  try {
    body = (await request.json()) as {
      data?: unknown;
      payment?: unknown;
      previousSessionId?: unknown;
      taal?: unknown;
    };
  } catch {
    return refused(json({ error: "Ongeldige aanvraag." }, 400), "ongeldige_aanvraag");
  }

  const taal = betaalTaal(body.taal);

  const data = body.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return refused(json({ error: foutmelding("Geen ordergegevens ontvangen.", taal) }, 400), "ongeldige_aanvraag");
  }

  const order = afhaalOrder(data as Record<string, unknown>);
  /*
    Afhalen of leveren staat náást `data`, net als de betaalwijze. Een
    onbekende waarde wordt afhalen: dan rijdt er niemand uit op een adres dat
    nooit gecontroleerd is.
  */
  const wijze = normalizeWijze(body.wijze);
  const leveren = wijze === "leveren";
  context = {
    pkg: leveren ? "Losse machines, levering" : "Losse toestellen, afhalen",
    start: order.date || null,
    days: order.days,
    items: pickupDeviceLines(order.lines),
  };

  if (!order.lines.length) {
    return refused(json({ error: foutmelding("Kies eerst minstens één toestel.", taal) }, 400), "gegevens_onvolledig", "geen toestellen");
  }
  if (!order.date) {
    return refused(
      json({ error: foutmelding("Kies een afhaaldatum vanaf morgen: wij zetten uw toestel minstens 24 uur op voorhand klaar.", taal) }, 400),
      "geen_datum",
    );
  }
  if (!order.firstName) return refused(json({ error: foutmelding("Vul uw naam in.", taal) }, 400), "gegevens_onvolledig", "naam");
  if (!order.phone) {
    return refused(json({ error: foutmelding("Vul uw telefoonnummer in.", taal) }, 400), "gegevens_onvolledig", "telefoon");
  }
  if (!/\S+@\S+\.\S+/.test(order.email)) {
    return refused(json({ error: foutmelding("Geen geldig e-mailadres opgegeven.", taal) }, 400), "geen_email");
  }
  if (order.customerType === "zakelijk" && (!order.company || !order.vatNumber)) {
    return refused(json({ error: foutmelding("Vul uw bedrijfsnaam en btw-nummer in.", taal) }, 400), "btw_ontbreekt");
  }

  /*
    Het transport volgt de postcode die hier binnenkomt, niet een bedrag uit
    de browser — zelfde regel als `boekingAanvraag.ts` voor een pakket. Zonder
    vast tarief (onbekende postcode, of boven 200 km) wordt er niet betaald:
    daar maken we eerst een prijs op maat.
  */
  let transport = 0;
  let levering: ReturnType<typeof losseLevering> | null = null;
  if (leveren) {
    if (!order.street || !order.postcode || !order.city) {
      return refused(json({ error: foutmelding("Vul het volledige leveradres in.", taal) }, 400), "gegevens_onvolledig", "leveradres");
    }
    levering = losseLevering(order.land, order.postcode);
    if (!levering.zone) {
      return refused(
        json({ error: foutmelding("Vul de postcode van het leveradres in; die bepaalt de transportprijs.", taal) }, 400),
        "gegevens_onvolledig",
        "postcode",
      );
    }
    if (levering.transport === null) {
      return refused(
        json(
          {
            error: foutmelding(
              `Postcode ${levering.zone.postcode} ligt ${levering.zone.zone.band} van ons magazijn. Wij leveren er wel, maar de transportprijs maken we per order: bel ons op 03 689 90 65, u krijgt binnen één werkdag een vaste prijs.`,
              taal,
            ),
          },
          400,
        ),
        "gegevens_onvolledig",
        "transport op maat",
      );
    }
    transport = levering.transport;
  }

  // Pas hier gaat er echt een sessie naar Stripe.
  const accepted = limit.accept();
  if (!accepted.allowed) return refused(tooManyRequests(accepted.retryAfter), "te_veel_aanvragen");

  const period = rentalWindow(order.date, order.days);
  if (!period) return refused(json({ error: foutmelding("Kies een geldige afhaaldatum.", taal) }, 400), "geen_datum");

  const devices = pickupDeviceLines(order.lines);
  const stripe = new Stripe(key);

  /*
    Eerst de vorige poging van deze bezoeker opruimen, dan pas kijken wat vrij
    is. Sinds het betaalformulier in onze eigen pagina staat, kan hij zonder
    pagina-lading terug naar zijn selectie en opnieuw op betalen klikken; zonder
    dit legt elke poging een tweede hold op dezelfde toestellen en meldt de
    controle hieronder dat zijn eigen reservatie in de weg staat.
  */
  await releaseSession(stripe, body.previousSessionId, order.email, "nieuwe poging");

  /*
    De harde controle. Faalt de oproep zelf, dan stopt de reservatie hier, met
    een alarm naar het team — zie `availabilityVerdict` en api/checkout.ts.
  */
  if (devices.length) {
    const availability = await checkOne(period.start, order.days, devices);
    const verdict = availabilityVerdict(availability);
    if (verdict === "onbekend") {
      alarmAvailabilityFailure(`afhaal-checkout ${period.start}`, availability);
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
              "Op die datum staan deze toestellen al ingepland. Kies een andere afhaaldatum, of bel ons op 03 689 90 65.",
              taal,
            ),
            code: "niet_beschikbaar",
          },
          409,
        ),
        "datum_vol",
      );
    }
  }

  const holds = rateLimit(`hold:${ip}`, MAX_HOLDS_PER_IP, HOLD_MINUTES * 60_000);
  if (!holds.allowed) return refused(tooManyRequests(holds.retryAfter), "te_veel_holds");

  /*
    De betaalwijze staat bewust náást `data`: de allowlist van `afhaalOrder`
    laat alleen klant- en reservatievelden door, en wat er betaald wordt hoort
    daar niet bij. Onbekende waarden vallen terug op vooruitbetalen — de duurste
    keuze voor de bezoeker kan zo nooit stilzwijgend de goedkoopste worden.
  */
  const payment = normalizePickupPayment(body.payment);
  const totals = pickupTotals(order.summary.net, payment, transport);
  /*
    De extra's staan al in `order.summary.net` -- `afhaalOrder` heeft ze
    herrekend. Hier zijn ze alleen nog tekst: op het ontvangstbewijs van
    Stripe en in het portaal moet staan wat er mee de deur uit gaat, anders
    laadt de technieker een pomp te weinig.
  */
  const extraTekst = order.summary.extras.map((e) => e.label).join(" · ");
  const online = payment === "online";
  const reference = newReference();
  const origin = safeOrigin(request);
  const counts = pickupCounts(order.lines);
  const label = pickupLabel(order.lines);

  /*
    De selectie gaat mee terug in de URL waar Stripe de betaler naartoe stuurt.
    Loopt de betaling mis, dan staat de afhaalpagina er weer met dezelfde
    toestellen, periode en datum in plaats van leeg — precies de velden die
    `parseSelection` en de presets van die pagina lezen.
  */
  const selection = order.lines.map((line) => `${line.product.key}:${line.qty}`).join(",");
  const query = new URLSearchParams({
    d: selection,
    days: String(order.days),
    date: order.date,
    slot: order.slot,
    wijze,
  });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      /*
        Zelfde keuze als bij een pakket: wij plaatsen de knoppenrij en het
        formulier binnen onze eigen pagina. Kaartgegevens blijven in de iframes
        van Stripe — die zien wij nooit — maar Apple Pay werkt hierdoor ook
        buiten Safari, en de klant blijft op bouwdrogerservice.be.
      */
      ui_mode: "elements",
      customer_email: order.email,
      client_reference_id: reference,
      // De taal van het betaalformulier en van het ontvangstbewijs van Stripe.
      locale: taal,
      integration_identifier: INTEGRATION_ID,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            /*
              Bruto, net als bij een pakket: de catalogusprijzen staan excl.
              btw en Stripe int wat de klant effectief betaalt. Kiest de klant
              voor het voorschot, dan gaat enkel dat bedrag nu door — de rest
              rekent hij af wanneer hij de toestellen komt halen.
            */
            unit_amount: toCents(totals.payableGross),
            /*
              Sinds het betaalformulier in onze eigen pagina staat, ziet de klant
              deze naam, omschrijving en afbeelding niet meer op zijn scherm —
              het overzicht rechts op de afhaalpagina doet dat werk. Ze komen wel
              op het ontvangstbewijs van Stripe en in het dashboard terecht, en
              daar hoort iets leesbaars te staan.
            */
            product_data: {
              name: trim(leveren ? `Levering machines, ${label}` : `Afhaalreservatie, ${label}`, 250),
              /*
                Bij een voorschot is het bedrag in beeld niet het totaal. Dat
                verschil hoort de klant te zien vóór hij afrekent, niet pas op
                het ontvangstbewijs. Zelfde regel als in `api/checkout.ts`.
              */
              description: trim(
                (leveren
                  ? online
                    ? `${order.days} dagen · levering op ${order.date} in ${order.postcode} ${order.city} · transport ${transport.toFixed(2)} EUR excl. btw · 5% online korting op de huur`
                    : `${order.days} dagen · levering op ${order.date} in ${order.postcode} ${order.city} · transport ${transport.toFixed(2)} EUR excl. btw · orderbevestiging, saldo ${totals.balance.toFixed(2)} EUR incl. btw bij de levering`
                  : online
                    ? `${order.days} dagen · afhalen op ${order.date} (${order.slot}) in Aartselaar · 5% online korting`
                    : `${order.days} dagen · afhalen op ${order.date} (${order.slot}) in Aartselaar · orderbevestiging, saldo ${totals.balance.toFixed(2)} EUR incl. btw bij de afhaling`) +
                  (extraTekst ? ` · ${extraTekst}` : ""),
                500,
              ),
              images: [`${origin}/verhuur/checkout-merk.png`],
            },
          },
        },
      ],
      // Bancontact, iDEAL en Klarna sturen de bezoeker even naar hun eigen app
      // of bank; hierlangs komt die terug. In het Nederlands is dat sinds de
      // afhaalwebshop een eigen bevestigingsroute; de winkelwagen staat in de
      // browser, maar de selectie reist mee voor wie op een ander toestel
      // terugkomt. Frans en Engels houden voorlopig de vorige afhaalpagina,
      // die de terugkeer zelf afhandelt.
      return_url: `${origin}${betaalPad(taal === "nl" || leveren ? "/verhuur/machines/bevestiging" : "/verhuur/machines", taal)}?${query}&session_id={CHECKOUT_SESSION_ID}`,
      /*
        Wat de webhook en de terugkeerpagina nodig hebben om hier een order van
        te maken. `type: afhaal` is het onderscheid: zonder die sleutel zou
        `sessionToVernast` er een levering van maken, met een chauffeur die naar
        een werf rijdt waar niemand hem verwacht.
      */
      metadata: {
        /*
          Een losse levering is geen afhaling en geen pakket: er rijdt wél een
          chauffeur, maar met de machines uit `toestellen` in plaats van een
          pakketnaam. Zie `sessionToVernast`.
        */
        type: leveren ? "losse_levering" : "afhaal",
        referentie: reference,
        /*
          Het portaal kent maar twee betaalwijzen: alles vooraf ("online") of
          een voorschot met saldo achteraf ("levering"). Bij een afhaling wordt
          dat saldo niet op de werf maar aan de balie geïnd; dat onderscheid
          staat al in `type: afhaal` en in `situatie: afhaling`. Zie
          `sessionToVernast` in `src/lib/vernastOrder.ts`.
        */
        betaalwijze: online ? "online" : "levering",
        machine: trim(label, 200),
        extras: trim(extraTekst, 400),
        totaal: totals.net.toFixed(2),
        korting: totals.discount.toFixed(2),
        btw: totals.vat.toFixed(2),
        totaal_incl_btw: totals.gross.toFixed(2),
        // Waar de saldopagina op rekent: totaal min wat er nu binnenkomt.
        nu_betaald: totals.payableGross.toFixed(2),
        saldo_bij_levering: totals.balance.toFixed(2),
        klant: trim(`${order.firstName} ${order.lastName}`.trim(), 120),
        klanttype: order.customerType,
        bedrijf: trim(order.company, 120),
        btw_nummer: trim(order.vatNumber, 40),
        telefoon: trim(order.phone, 40),
        ...(leveren
          ? {
              werfadres: trim(`${order.street}, ${order.postcode} ${order.city}`, 200),
              werf_straat: trim(order.street, 150),
              werf_postcode: trim(order.postcode, 10),
              werf_gemeente: trim(order.city, 100),
              transport: transport.toFixed(2),
              transport_zone: levering?.zone ? String(levering.zone.zone.nr) : "",
              facturatieadres: trim(order.address, 200),
              tijdslot: "Levering",
              tijdslot_ophaling: "Ophaling",
            }
          : {
              werfadres: trim(order.address, 200),
              werf_straat: trim(order.address, 150),
              tijdslot: trim(`Afhalen ${order.slot}`, 60),
            }),
        leverdatum: order.date,
        huur_start: period.start,
        huur_eind: period.end,
        huurdagen: String(order.days),
        drogers: String(counts.drogers),
        ventilatoren: String(counts.ventilatoren),
        verwarming: String(counts.verwarming),
        toestellen: trim(serializeDeviceLines(devices)),
        regels: trim(
          [
            leveren
              ? `LEVERING losse machines (geen pakket, geen installatie) op ${order.street}, ${order.postcode} ${order.city}; ophaling op ${period.end}.`
              : `AFHALING in het magazijn (geen levering), ${order.slot}.`,
            `Toestellen: ${label}.`,
            // Wie de toestellen meegeeft, moet weten dat er nog geld open
            // staat: het saldo wordt aan de balie of bij de levering geïnd.
            online
              ? "Volledig vooruitbetaald."
              : `Saldo ${totals.balance.toFixed(2)} EUR incl. btw te innen bij de ${leveren ? "levering" : "afhaling"}.`,
            order.notes,
          ]
            .filter(Boolean)
            .join(" "),
        ),
        // Zie `api/checkout.ts`: voor de mails van straks, het portaal negeert hem.
        taal,
        // Herkomst van het bezoek; zie `api/checkout.ts` en `src/lib/herkomst.ts`.
        ...herkomstToMetadata(parseHerkomst(body.herkomst)),
      },
      expires_at: Math.floor(Date.now() / 1000) + HOLD_MINUTES * 60,
    });

    if (devices.length) {
      const hold = await holdForSession({
        stripeSessionId: session.id,
        orderNumber: reference,
        start: period.start,
        days: order.days,
        items: devices,
        minutes: HOLD_MINUTES,
      });
      logAvailabilityFailure(`hold ${session.id}`, hold);
    }

    /*
      Het sessie-ID gaat mee terug zodat de pagina het bij een volgende poging
      kan meesturen en deze hold dan opgeruimd wordt. Het zit sowieso al in de
      `client_secret`, dus dit geeft niets prijs wat de browser niet al heeft.
    */
    return json({
      clientSecret: session.client_secret,
      sessionId: session.id,
      publishableKey,
      reference,
    });
  } catch (error: unknown) {
    // De reden blijft binnen: Stripe zet er configuratie van ons in.
    const message = error instanceof Error ? error.message : "onbekende fout";
    console.error(`[afhaal-checkout] sessie ${reference} niet aangemaakt bij Stripe: ${message}`);
    return refused(
      json(
        {
          error: foutmelding(
            "Betaling kon niet gestart worden. Probeer het opnieuw of bel ons op 03 689 90 65.",
            taal,
          ),
        },
        502,
      ),
      "stripe_fout",
      message.slice(0, 200),
    );
  }
}
