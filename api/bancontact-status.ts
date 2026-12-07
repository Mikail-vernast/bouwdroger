/**
 * Terug van Bancontact: is er betaald? GET ?t=<token>.
 *
 * Het paymentId komt uit de opslag, niet uit de browser: na de bank-app opent
 * de terugkeer-URL op gsm soms in een nieuw tabblad, zonder sessionStorage.
 *
 * De boekingspagina vraagt dit om de paar seconden tot het antwoord vast ligt.
 * Bij `betaald` komt de samenvatting uit het token mee, voor het
 * bevestigingsscherm — dezelfde vorm als `api/checkout-session.ts`.
 */
import { bancontactOmgeving, leesToken } from "../src/lib/bancontactPro.js";
import { leesBoeking } from "../src/lib/bancontactOpslag.js";
import { werkBetalingBij } from "../src/lib/bancontactAfhandeling.js";
import { clientIp, gate, tooManyRequests } from "../src/lib/rateLimit.js";

/** Ruim voor twee minuten pollen om de twee seconden, plus een herlaadbeurt. */
const MAX_LOOKUPS = 90;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const omgeving = bancontactOmgeving(url.hostname);
  if (!omgeving) return json({ error: "Niet beschikbaar." }, 404);

  const limit = gate(`bc:${clientIp(request)}`, MAX_LOOKUPS, MAX_LOOKUPS * 2);
  const attempt = limit.attempt();
  if (!attempt.allowed) return tooManyRequests(attempt.retryAfter);

  const token = await leesToken(url.searchParams.get("t"), omgeving.key);
  const boeking = token ? await leesBoeking(token.r) : null;
  // Een sandboxboeking hoort nooit via productie bevestigd te worden, en omgekeerd.
  if (!token || !boeking || boeking.test !== omgeving.test) return json({ error: "Betaling niet gevonden." }, 404);
  const id = boeking.paymentId;

  const accepted = limit.accept();
  if (!accepted.allowed) return tooManyRequests(accepted.retryAfter);

  const uitkomst = await werkBetalingBij(omgeving, id, token);
  // Voor de klant telt het geld: is het portaal even onbereikbaar, dan levert
  // de callback (of een volgende navraag) de order alsnog af.
  const betaald = uitkomst === "betaald" || uitkomst === "betaald_niet_afgeleverd";
  return json({
    status: betaald ? "betaald" : uitkomst,
    reference: token.r,
    ...(betaald ? { order: token.s } : {}),
  });
}
