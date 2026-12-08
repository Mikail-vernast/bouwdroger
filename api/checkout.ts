/**
 * Maakt een Stripe Checkout-sessie voor één boeking.
 *
 * Het bedrag wordt hier opnieuw berekend uit de pakketconfiguratie en de
 * gekozen opties; wat de browser als totaal meestuurt wordt genegeerd. Zo kan
 * niemand de prijs in de request aanpassen.
 *
 * De route heeft ook een drempel per IP. Ze stond er lang zonder: elke POST
 * maakte een echte Checkout-sessie aan bij Stripe, ongeauthenticeerd en
 * ongelimiteerd. Dat kost op zich niets, maar met genoeg volume loop je tegen
 * de rate limits van Stripe zelf — en dan breekt het afrekenen voor de klanten
 * die wél willen betalen.
 */
import { stripeSleutels } from "../src/lib/stripeSleutels.js";
import Stripe from "stripe";
import { holdForSession, logAvailabilityFailure } from "../src/lib/availability.js";
import { toCents } from "../src/lib/booking.js";
import { recordBookingEvent } from "../src/lib/bookingEvents.js";
import { betaalPad, foutmelding } from "../src/lib/betaalTaal.js";
import { bereidBoekingVoor, HOLD_MINUTES, json, trim } from "../src/lib/boekingAanvraag.js";
import { releaseSession } from "../src/lib/checkoutSession.js";
import { clientIp } from "../src/lib/rateLimit.js";
import { packageTitle } from "../src/lib/verhuur.js";
import { bancontactApi, bancontactOmgeving } from "../src/lib/bancontactPro.js";
import { heeftOpslag } from "../src/lib/bancontactOpslag.js";
import { startBancontact } from "../src/lib/bancontactStart.js";

/**
 * Label waarmee Stripe deze integratie in het dashboard groepeert, zodat de
 * cijfers van de boekingspagina los te lezen zijn van andere betaalstromen.
 */
const INTEGRATION_ID = "vernast-verhuur-boeking-kwtdrmzp";

/**
 * Voorvoegsel van de productnaam op de line item. Die naam is niet langer
 * zichtbaar in het betaalformulier — dat rendert nu onze eigen pagina — maar
 * komt wel op het Stripe-ontvangstbewijs en de factuur terecht. Daar hoort iets
 * leesbaars te staan in plaats van het lege label dat embedded Checkout nodig
 * had om zijn eigen kop te verbergen.
 */
const PRODUCT_PREFIX = "Droogservice";

export async function POST(request: Request): Promise<Response> {
  const key = stripeSleutels(request).secret;
  /*
    De publiceerbare sleutel gaat mee in het antwoord in plaats van via een
    VITE_-variabele de bundel in. Zo hoort ze altijd bij dezelfde omgeving als
    de geheime sleutel hierboven — sandbox op development, live op productie —
    zonder dat een herbouw nodig is als er één verandert.
  */
  const publishableKey = stripeSleutels(request).publishable;
  if (!key || !publishableKey) {
    const response = json({ error: "Stripe is nog niet geconfigureerd op deze omgeving." }, 500);
    recordBookingEvent({ route: "checkout", code: "stripe_niet_geconfigureerd", status: 500, dedupeKey: clientIp(request) });
    return response;
  }

  const stripe = new Stripe(key);
  const gevraagd = new URL(request.url).searchParams.get("methode");
  const methode = gevraagd === "bancontact" || gevraagd === "card" ? gevraagd : null;
  // `?qr=1`: computer checkout with the KBC Bancontact QR on the same page.
  const metQr = new URL(request.url).searchParams.get("qr") === "1";

  /*
    Validatie, prijs, beschikbaarheid en metadata: gedeeld met de Bancontact-weg
    (`src/lib/boekingAanvraag.ts`). Vlak vóór de beschikbaarheidscontrole ruimen
    we de vorige poging van deze bezoeker op — anders staat hij zichzelf in de
    weg: de controle zou zijn eigen hold meetellen en melden dat de toestellen op
    die dag al ingepland staan. Zie `releaseSession`.
  */
  const boeking = await bereidBoekingVoor(request, "checkout", (body, email) =>
    releaseSession(stripe, body.previousSessionId, email, "nieuwe poging"),
  );
  if (boeking instanceof Response) return boeking;
  const { taal, email, reference, origin, query, config, options, summary, period, lines, metadata, refused } = boeking;

  try {
    const omgeving = metQr && heeftOpslag() ? bancontactOmgeving(new URL(request.url).hostname) : null;
    const maakSessie = (zonderBancontact: boolean) => stripe.checkout.sessions.create({
      mode: "payment",
      /*
        Elements in plaats van het ingebedde formulier van Stripe. Beide draaien
        binnen onze eigen boekingspagina en bij beide zien wij nooit
        kaartgegevens, maar `embedded_page` toont Apple Pay uitsluitend in
        Safari 17+ — de knop zelf verscheen wel in Chrome en liep dan dood op
        Apple. Met Elements bouwen wij de knoppenrij zelf en werkt Apple Pay ook
        in Chrome, Edge en Firefox via de scanflow met de iPhone.
      */
      ui_mode: "elements",
      /*
        De klant koos op onze pagina al een methode ("Bancontact" op de computer,
        of "Visa/Mastercard"): dan toont Stripe alleen die. Bancontact opent bij
        Stripe de pagina met de QR én het veld voor het kaartnummer. Zonder keuze
        de methodes uit het Stripe-dashboard, zoals vroeger.
      */
      ...(methode ? { payment_method_types: [methode] } : {}),
      customer_email: email,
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
              Volledig online betalen rekent het pakket met 5% korting af; de
              andere keuze rekent enkel de orderbevestiging af, de rest volgt
              bij levering.

              Bruto, dus mét btw. De catalogusprijzen staan excl. btw en tot nu
              toe ging exact dat bedrag naar Stripe — de klant betaalde dan 21%
              te weinig en de bevestigingsmail beloofde "volledig betaald" voor
              een bedrag waar de btw nog naast stond.
            */
            unit_amount: toCents(summary.payableGross),
            product_data: {
              /*
                Het bedrag en de samenvatting staan al in onze eigen pagina; deze
                naam is wat de klant terugziet op het ontvangstbewijs van Stripe
                en in het dashboard. Daar helpt de pakketnaam, en niets anders.
              */
              name: trim(`${PRODUCT_PREFIX}, ${packageTitle(config)}`, 250),
              /*
                Eigen bestand, los van de logo's die de site zelf gebruikt. Die
                staan als webp in de repo en Stripe haalt de afbeelding op met
                een eigen client — van webp is niet zeker dat die verwerkt wordt,
                dus hier blijft het bewust een PNG. Sinds het betaalformulier van
                ons is, staat dit logo niet meer op het scherm van de klant maar
                nog wel bij de sessie in het Stripe-dashboard.
              */
              images: [`${origin}/verhuur/checkout-merk.png`],
              /*
                Eén uitzondering: kiest de klant om bij levering te betalen, dan
                is het bedrag in beeld niet het totaal. Dat verschil hoort hij te
                zien vóór hij afrekent, niet op de factuur erna.
              */
              ...(options.payment === "online"
                ? {}
                : {
                    description: `Orderbevestiging, saldo ${(
                      summary.grossTotal - summary.payableGross
                    ).toFixed(2)} EUR incl. btw bij levering`,
                  }),
            },
          },
        },
      ],
      // Bancontact, iDEAL en Klarna sturen de bezoeker even naar hun eigen app
      // of bank; hierlangs komt die terug op dezelfde boekingspagina.
      return_url: `${origin}${betaalPad("/verhuur/boeking", taal)}?${query}&session_id={CHECKOUT_SESSION_ID}`,
      // Zie `bereidBoekingVoor`: wat het portaal en de mails na de betaling nodig hebben.
      metadata,
      /*
        Stripe-sessies leven standaard 24 uur. Zo lang toestellen apart houden
        voor iemand die waarschijnlijk niet terugkomt is te streng; een half uur
        loopt gelijk met de hold hieronder, zodat er maar één vervaltermijn is.
      */
      expires_at: Math.floor(Date.now() / 1000) + HOLD_MINUTES * 60,
      /*
        With the KBC QR on the page, Bancontact is already covered: listing it a
        second time in the Stripe tabs only confuses the customer.
      */
      ...(zonderBancontact ? { excluded_payment_method_types: ["bancontact" as const] } : {}),
    });

    /*
      Computer checkout (08-12-2026): the KBC Bancontact QR above the Stripe
      form, on one page, without asking the customer to choose first. Same
      reference, one hold: the Stripe hold covers the devices, and the
      Bancontact booking remembers this session so it is expired before a
      Bancontact payment is acknowledged.

      The session leaves Bancontact out only while the QR stands next to it. If
      the QR fails to start, that session is expired and replaced by a normal
      one, so Bancontact is never missing from the page.
    */
    let session = await maakSessie(Boolean(omgeving));
    let qr: { qrcode: string; token: string; cents: number; geldigTot: number } | null = null;
    if (omgeving) {
      const gestart = await startBancontact(omgeving, boeking, { stripeSessionId: session.id });
      if ("reden" in gestart || !gestart.betaling.qrcode) {
        console.error(`[checkout] QR voor ${reference} niet gestart: ${"reden" in gestart ? gestart.reden : "geen qrcode"}`);
        if (!("reden" in gestart)) await bancontactApi(omgeving).annuleer(gestart.betaling.paymentId);
        await stripe.checkout.sessions.expire(session.id).catch(() => undefined);
        session = await maakSessie(false);
      } else {
        qr = {
          qrcode: gestart.betaling.qrcode,
          token: gestart.token,
          cents: gestart.cents,
          geldigTot: Date.now() + HOLD_MINUTES * 60_000,
        };
      }
    }

    /*
      Vanaf hier liggen de toestellen apart tot de betaling rond is of de sessie
      vervalt. Bewust ná het aanmaken van de sessie: zonder sessie-ID valt er
      niets vrij te geven, en een hold die blijft hangen is erger dan geen hold.
    */
    const hold = await holdForSession({
      stripeSessionId: session.id,
      orderNumber: reference,
      start: period.start,
      days: summary.days,
      items: lines,
      minutes: HOLD_MINUTES,
    });
    logAvailabilityFailure(`hold ${session.id}`, hold);

    /*
      Het sessie-ID gaat mee terug zodat de pagina het bij een volgende poging
      kan meesturen en deze sessie dan opgeruimd wordt. Het zit sowieso al in de
      `client_secret` hieronder, dus dit geeft niets prijs wat de browser niet
      al heeft.
    */
    return json({
      clientSecret: session.client_secret,
      sessionId: session.id,
      publishableKey,
      reference,
      qr,
    });
  } catch (error: unknown) {
    /*
      De reden blijft binnen. Stripe zet in zijn foutmeldingen dingen als welke
      betaalmethodes op het account aan staan of welke parameter geweigerd werd;
      dat is configuratie van ons, geen informatie waar een bezoeker iets mee
      kan. In de logs staat ze wel, want daar moet ze te vinden zijn.
    */
    const message = error instanceof Error ? error.message : "onbekende fout";
    console.error(`[checkout] sessie ${reference} niet aangemaakt bij Stripe: ${message}`);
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
