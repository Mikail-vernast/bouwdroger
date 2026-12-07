/**
 * De verlengpagina: huurgegevens ophalen en een verlenging aanvragen.
 *
 * De knop in de verlengmail (sjabloon 200) wijst hierheen met het sessie-ID van
 * de oorspronkelijke boeking. Dat ID is de sleutel: lang genoeg om niet te
 * raden, en het bespaart de klant dat hij gegevens moet intikken die hij al
 * gegeven heeft.
 *
 * `GET` geeft alleen wat de pagina moet tonen — referentie, datums, wat er
 * staat. Bewust geen naam, adres of e-mailadres: dit endpoint is publiek, en
 * wie een sessie-ID te pakken krijgt hoort daar geen klantgegevens mee te
 * kunnen opvragen.
 *
 * `POST` maakt er een aanvraag van. Een verlenging kan niet automatisch
 * bevestigd worden — de toestellen kunnen voor de volgende klant ingepland
 * staan — dus dit gaat als mail naar het team, dat de beschikbaarheid nakijkt
 * en terugbelt.
 */
import Stripe from "stripe";
import { leesBoekingOpBetaling } from "../src/lib/bancontactOpslag.js";
import { alsSessie, paymentIdUit } from "../src/lib/bancontactLevering.js";
import { betaalTaal, foutmelding } from "../src/lib/betaalTaal.js";
import { isReference } from "../src/lib/booking.js";
import { alertExtensionFailure, sendExtensionRequest } from "../src/lib/mail.js";
import { clientIp, gate, tooManyRequests } from "../src/lib/rateLimit.js";
import { addDays, isoDate } from "../src/lib/verhuur.js";
import { notifyExtensionFailure } from "../src/lib/slack.js";
import {
  pushExtensionToVernast,
  type VernastExtensionPayload,
} from "../src/lib/vernastExtension.js";

/**
 * Een Stripe-sessie (`cs_…`) of een Bancontact Pro-betaling (`bc_<paymentId>`):
 * de verlenglink van een Bancontact-boeking draagt die laatste.
 */
const SESSION_ID = /^(cs_[A-Za-z0-9_]{1,255}|bc_(?:test_)?[A-Za-z0-9]{10,64})$/;

/** Hoeveel dagen een klant in één keer kan bijvragen. */
const MAX_EXTRA_DAGEN = 56;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

function meta(session: Stripe.Checkout.Session, key: string): string {
  return session.metadata?.[key]?.trim() ?? "";
}

async function loadSession(id: string): Promise<Stripe.Checkout.Session | null> {
  /*
    Bancontact: de boeking staat in onze eigen opslag. Alleen een afgeleverde
    (= betaalde) boeking kan verlengd worden, net als hieronder bij Stripe.
  */
  if (id.startsWith("bc_")) {
    const paymentId = paymentIdUit(id);
    const b = paymentId ? await leesBoekingOpBetaling(paymentId) : null;
    // De link moet ook de juiste vorm hebben: een sandboxboeking is `bc_test_…`.
    return b?.afgeleverd && alsSessie(b).id === id ? alsSessie(b) : null;
  }
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;

  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(id);
    // Zelfde afscherming als elders: alleen boekingen van deze site.
    if (!isReference(session.client_reference_id) || !isReference(session.metadata?.referentie)) {
      return null;
    }
    return session.payment_status === "paid" ? session : null;
  } catch {
    return null;
  }
}

export async function GET(request: Request): Promise<Response> {
  const limit = gate(clientIp(request), 20);

  const attempt = limit.attempt();
  if (!attempt.allowed) return tooManyRequests(attempt.retryAfter);

  const id = new URL(request.url).searchParams.get("session_id");
  if (!id || !SESSION_ID.test(id)) return json({ error: "Ongeldige sessie." }, 400);

  const accepted = limit.accept();
  if (!accepted.allowed) return tooManyRequests(accepted.retryAfter);

  const session = await loadSession(id);
  if (!session) return json({ error: "Boeking niet gevonden." }, 404);

  return json({
    referentie: meta(session, "referentie") || session.client_reference_id,
    pakket: meta(session, "pakket"),
    toestellen: meta(session, "toestellen"),
    /*
      A pickup booking stores its devices as products ("p:ttk170:1"), which the
      page cannot label from DEVICE_LABEL; `machine` is the readable line the
      customer chose ("1× Boost"). `afhaal` switches the wording: the customer
      brings the devices back, nobody comes to pick them up.
    */
    machine: meta(session, "machine"),
    afhaal: meta(session, "type") === "afhaal",
    huur_start: meta(session, "huur_start"),
    huur_eind: meta(session, "huur_eind"),
    tijdslot: meta(session, "tijdslot"),
    /*
      Het telefoonnummer van de boeking, zodat het formulier het kan
      voorinvullen — de klant heeft het ons al gegeven.

      Dit is het enige klantgegeven dat hier buitengaat, en bewust: zonder
      nummer moet iemand het overtikken op een scherm waar hij net op een knop
      uit zijn eigen mailbox geklikt heeft. Naam, adres en e-mailadres blijven
      binnen, want die heeft dit formulier niet nodig.
    */
    telefoon: meta(session, "telefoon"),
  });
}

interface ExtensionBody {
  sessionId?: unknown;
  extraDagen?: unknown;
  telefoon?: unknown;
  opmerking?: unknown;
  /** Honeypot, zie `api/contact.ts`. */
  website?: unknown;
  /**
   * De taal van de verlengpagina. Hier komt geen Stripe-sessie aan te pas;
   * hij bepaalt alleen de taal van een weigering. Zodra er een Franse
   * verlengmail bestaat, hoort hij ook in `sendExtensionRequest` en in de
   * payload naar het portaal — nu nog niet, want `VernastExtensionPayload`
   * kent het veld niet.
   */
  taal?: unknown;
}

function str(value: unknown, max: number): string {
  if (value === null || value === undefined) return "";
  return String(value).trim().slice(0, max);
}

export async function POST(request: Request): Promise<Response> {
  const limit = gate(clientIp(request));

  const attempt = limit.attempt();
  if (!attempt.allowed) return tooManyRequests(attempt.retryAfter);

  let body: ExtensionBody;
  try {
    body = (await request.json()) as ExtensionBody;
  } catch {
    return json({ error: "Ongeldige aanvraag." }, 400);
  }

  if (str(body.website, 200)) return json({ ok: true });

  const taal = betaalTaal(body.taal);
  const id = str(body.sessionId, 300);
  if (!SESSION_ID.test(id)) return json({ error: foutmelding("Ongeldige sessie.", taal) }, 400);

  const extraDagen = Math.floor(Number(body.extraDagen));
  if (!Number.isFinite(extraDagen) || extraDagen < 1 || extraDagen > MAX_EXTRA_DAGEN) {
    return json({ error: foutmelding("Kies hoeveel langer u de toestellen wilt houden.", taal) }, 400);
  }

  const telefoon = str(body.telefoon, 40);
  if (telefoon.replace(/\D/g, "").length < 8) {
    return json({ error: foutmelding("Vul een telefoonnummer in waarop wij u kunnen bereiken.", taal) }, 400);
  }

  /*
    De toelichting is verplicht. Een verlenging wordt met de hand ingepland en
    de planner moet weten waaróm: een chape die nog niet droog is vraagt iets
    anders dan een werf die een week stilligt. Zonder die zin belt hij toch
    terug om precies dat te vragen.
  */
  const opmerking = str(body.opmerking, 2000);
  if (opmerking.length < 5) {
    return json({ error: foutmelding("Vertel kort waarom u wilt verlengen.", taal) }, 400);
  }

  const accepted = limit.accept();
  if (!accepted.allowed) return tooManyRequests(accepted.retryAfter);

  const session = await loadSession(id);
  if (!session) return json({ error: foutmelding("Boeking niet gevonden.", taal) }, 404);

  const huidigEinde = meta(session, "huur_eind");
  const nieuwEinde = huidigEinde ? isoDate(addDays(new Date(huidigEinde), extraDagen)) : "";

  const referentie = meta(session, "referentie") || (session.client_reference_id ?? id);
  const naam = meta(session, "klant");
  const email = session.customer_email ?? session.customer_details?.email ?? "";

  /*
    Twee bestemmingen, allebei afgewacht en niet na het antwoord: op Vercel stopt
    de functie zodra het antwoord verstuurd is.

    De rij in het portaal is de opslag — daar staat de aanvraag op de tab
    Verlengingen tot iemand ze goedkeurt of weigert. De mail is de melding, zodat
    niemand op een tabblad hoeft te zitten wachten. Vroeger was de mail allebei
    tegelijk, en verdween de aanvraag spoorloos als ze niet aankwam.
  */
  const payload: VernastExtensionPayload = {
    stripe_session_id: id,
    order_number: referentie,
    customer_name: naam,
    customer_email: email,
    customer_phone: telefoon,
    extra_days: extraDagen,
    current_end_date: huidigEinde,
    requested_end_date: nieuwEinde,
    customer_note: opmerking,
  };

  const [push] = await Promise.all([
    pushExtensionToVernast(payload),
    sendExtensionRequest({
      referentie,
      naam,
      email,
      telefoon,
      extraDagen,
      huidigEinde,
      nieuwEinde,
      opmerking,
    }),
  ]);

  if (!push.ok) {
    console.error(`[extension] push naar Vernast mislukt voor ${referentie}: ${push.reason}`);
    /*
      Zelfde vangnet als bij een order (`alertSyncFailure` + `notifySyncFailure`):
      tot 20-10-2026 bleef dit bij de logregel hierboven, en stond de aanvraag
      dan alleen nog in de gewone verlengmail — een mailbox die niemand als
      werklijst leest. Langs beide kanalen en afgewacht: na het antwoord stopt
      de functie. De klant krijgt geen fout: zijn aanvraag staat in dit alarm, met
      alles wat nodig is om ze met de hand in te geven.
    */
    await Promise.all([
      alertExtensionFailure(push.reason, payload),
      notifyExtensionFailure(push.reason, payload),
    ]);
  }

  return json({ ok: true, nieuw_einde: nieuwEinde });
}
