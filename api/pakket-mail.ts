/**
 * "Ontvang mijn pakket per e-mail" op de pakketpagina.
 *
 * Wie net uit de calculator komt, beslist zelden meteen. Met dit knopje krijgt
 * hij zijn pakket als een soort offerte in zijn mailbox: samenstelling, termijn,
 * prijs en een link terug naar precies dit pakket. Het team krijgt een kopie,
 * want een adres dat een pakket aanvraagt is een warme lead.
 *
 * **De prijs wordt hier herrekend**, net als in `api/checkout.ts`: de browser
 * stuurt alleen de querystring van het pakket mee, geen bedrag. Anders kan
 * iedereen zichzelf een "offerte" van Vernast mailen met een verzonnen prijs.
 *
 * De mail gaat naar een adres dat de bezoeker zelf kiest, dus via
 * `sendPackageQuote`, die langs `mailAllowed` loopt — anders is dit een gratis
 * spamkanon met ons domein als afzender.
 */
import { extraNaarQuery, extraUitQuery, onlineKorting, withVat } from "../src/lib/booking.js";
import { leverzoneUitQuery, transportTarief } from "../src/lib/levering.js";
import {
  DEVICE_LABEL,
  allItems,
  configPrice,
  configToQuery,
  dryingDays,
  packageSpecLine,
  parseConfig,
} from "../src/lib/verhuur.js";
import { sendPackageQuote } from "../src/lib/mail.js";
import { safeOrigin } from "../src/lib/origin.js";
import { clientIp, gate, tooManyRequests } from "../src/lib/rateLimit.js";
import { cleanText, isValidEmail, readJsonBody } from "../src/lib/formInput.js";

interface PakketMailBody {
  /** De querystring van de pakketpagina, zonder `?`. */
  query?: unknown;
  email?: unknown;
  /** Honeypot — zie `api/contact.ts`. */
  website?: unknown;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

/** Hele euro's, zoals op de pakketpagina: "€ 1.131". */
function euroRond(bedrag: number): string {
  return `€ ${Math.round(bedrag).toLocaleString("nl-BE")}`;
}

export async function POST(request: Request): Promise<Response> {
  const limit = gate(clientIp(request));
  const attempt = limit.attempt();
  if (!attempt.allowed) return tooManyRequests(attempt.retryAfter);

  const body = await readJsonBody<PakketMailBody>(request);
  if (!body) return json({ error: "Ongeldige aanvraag." }, 400);
  if (cleanText(body.website, 200)) return json({ ok: true });

  const email = cleanText(body.email, 200);
  if (!isValidEmail(email)) return json({ error: "Vul een geldig e-mailadres in." }, 400);

  const qs = new URLSearchParams(cleanText(body.query, 1000));
  const config = parseConfig(qs);
  const extra = extraUitQuery(qs);
  const items = allItems(config, extra).filter((it) => it.q > 0);
  if (!items.length) return json({ error: "Ongeldig pakket." }, 400);

  const accepted = limit.accept();
  if (!accepted.allowed) return tooManyRequests(accepted.retryAfter);

  // Dezelfde berekening als de pakketpagina: huur, plus de rit als de postcode bekend is.
  const leverzone = leverzoneUitQuery(qs);
  const transport = leverzone ? transportTarief(leverzone.zone) : null;
  const totaal = configPrice(config, items) + (transport ?? 0);
  const volledig = withVat(totaal);
  const online = withVat(totaal - onlineKorting(totaal, transport ?? 0));

  const extraQuery = extraNaarQuery(extra);
  const plaats = leverzone ? `&land=${leverzone.land}&pc=${leverzone.postcode}` : "";
  const link = `${safeOrigin(request)}/verhuur/pakket?${configToQuery(config)}${extraQuery}${plaats}`;

  const verstuurd = await sendPackageQuote(email, {
    pakket: packageSpecLine(config),
    toestellen: items.map((it) => `${it.q}× ${DEVICE_LABEL[it.k]}`).join(", "),
    aantal_toestellen: items.reduce((som, it) => som + it.q, 0),
    droogtijd: `${dryingDays(config)} dagen`,
    prijs_volledig: euroRond(volledig),
    prijs_online: euroRond(online),
    voordeel_online: euroRond(Math.round(volledig) - Math.round(online)),
    transport_op_maat: Boolean(leverzone) && transport === null,
    link,
  });

  if (!verstuurd) {
    return json({ error: "Verzenden lukte niet. Probeer het opnieuw of bel 03 689 90 65." }, 502);
  }
  return json({ ok: true });
}
