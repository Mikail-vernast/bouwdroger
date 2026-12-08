/**
 * Callback van Bancontact (POST, ?t=<token> uit onze eigen callbackUrl). Hier
 * wordt een betaalde boeking een order, ook als de klant zijn browser al dicht
 * deed.
 *
 * Van de body gebruiken we enkel het `paymentId`: de status lezen we opnieuw bij
 * Bancontact met onze sleutel. Een vervalste callback kan ons dus hooguit een
 * echte betaling laten nalezen. Altijd 200 voor wat we niet kennen: er valt voor
 * Bancontact niets opnieuw te proberen.
 */
import { bancontactOmgeving, isPaymentId, leesToken } from "../src/lib/bancontactPro.js";
import { werkBetalingBij } from "../src/lib/bancontactAfhandeling.js";

function ok(): Response {
  return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } });
}

export async function POST(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const omgeving = bancontactOmgeving(url.hostname);
  if (!omgeving) return ok();

  const body = (await request.json().catch(() => null)) as { paymentId?: unknown } | null;
  const token = await leesToken(url.searchParams.get("t"), omgeving.key);
  if (!isPaymentId(body?.paymentId) || !token) return ok();

  const uitkomst = await werkBetalingBij(omgeving, body.paymentId, token);
  // Bancontact of het portaal even niet bereikbaar: een 500 laat hem de callback herhalen.
  return uitkomst === "onbekend" || uitkomst === "betaald_niet_afgeleverd" ? new Response(null, { status: 500 }) : ok();
}
