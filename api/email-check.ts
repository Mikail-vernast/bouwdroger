/**
 * Kan dit e-mailadres mail ontvangen? Voor het startscherm van de simulator en
 * de boeking (zie `src/lib/emailControle.ts`).
 *
 * Geeft alleen `{ ok }` terug — en een voorstel bij een tikfout. Het adres wordt
 * niet bewaard of gelogd, en naar de DNS gaat enkel het domein. Faalt de
 * DNS-vraag, dan `ok: true`: een storing bij ons mag geen klant weigeren.
 */
import { domeinOntvangtMail, emailSuggestie, nepEmail } from "../src/lib/emailControle.js";
import { readJsonBody } from "../src/lib/formInput.js";
import { isValidEmail, maskEmail } from "../src/lib/inputMask.js";
import { clientIp, gate, tooManyRequests } from "../src/lib/rateLimit.js";

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "private, no-store" },
  });

export async function POST(request: Request): Promise<Response> {
  // Ruim: een bezoeker kan een paar keer verbeteren, een script kan de route niet als DNS-proxy gebruiken.
  const limit = gate(clientIp(request), 30, 60);
  const attempt = limit.attempt();
  if (!attempt.allowed) return tooManyRequests(attempt.retryAfter);

  const body = await readJsonBody<{ email?: unknown }>(request);
  const email = typeof body?.email === "string" ? maskEmail(body.email.slice(0, 200)) : "";
  if (!isValidEmail(email)) return json({ ok: false, reden: "vorm" });
  if (nepEmail(email)) return json({ ok: false, reden: "nep" });

  const suggestie = emailSuggestie(email);
  if (suggestie) return json({ ok: false, reden: "tikfout", suggestie });

  const accepted = limit.accept();
  if (!accepted.allowed) return json({ ok: true });

  const domein = email.slice(email.lastIndexOf("@") + 1);
  const ontvangt = await domeinOntvangtMail(domein);
  return json(ontvangt === false ? { ok: false, reden: "domein" } : { ok: true });
}
