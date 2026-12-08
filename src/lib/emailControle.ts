/**
 * Is een e-mailadres echt genoeg om een boeking op te bevestigen?
 *
 * Sinds 07-12-2026 (op vraag): het startscherm van de simulator en de boeking
 * keken alleen naar de vorm, dus "test@test.com" of "asdf@asdf.be" kwam erdoor
 * en de bevestiging ging nergens heen. Drie lagen, van goedkoop naar duur:
 *
 * 1. `nepEmail` — in de browser: wegwerpdiensten, voorbeelddomeinen en
 *    toetsenbordrommel.
 * 2. `emailSuggestie` — in de browser: een tikfout in een grote provider
 *    ("gmial.com") krijgt een voorstel in plaats van een weigering.
 * 3. `domeinOntvangtMail` — server-side (`api/email-check.ts`): heeft het
 *    domein een MX- of A-record? Alleen het domein gaat naar de DNS, nooit het
 *    adres zelf.
 *
 * Draait aan beide kanten: relatieve imports met `.js`.
 */
import { maskEmail } from "./inputMask.js";

/* Domeinen die per definitie geen klant zijn: voorbeelden uit RFC 2606 en de bekende wegwerpdiensten. */
const NEPDOMEINEN = new Set([
  "example.com", "example.org", "example.net", "example.be", "example.nl",
  "test.com", "test.be", "test.nl", "test.test", "domain.com", "email.com",
  "mailinator.com", "yopmail.com", "yopmail.fr", "guerrillamail.com", "sharklasers.com",
  "10minutemail.com", "tempmail.com", "temp-mail.org", "trashmail.com", "dispostable.com",
  "getnada.com", "maildrop.cc", "throwawaymail.com", "fakeinbox.com", "mailnesia.com",
]);

/* Lokale delen die niemand echt als adres heeft. */
const NEPNAMEN = /^(test|testing|tester|asdf\w*|qwerty\w*|azerty\w*|fake|nep|niks|geen|none|no|nee|abc|xxx+|aaa+|bla+|blabla)\d*$/;

/* Een domeinlabel dat rommel is: toetsenbordreeks of één letter herhaald. */
const NEPLABEL = /^(asdf\w*|qwerty\w*|azerty\w*|test|fake|nep|abc|xyz|(.)\2{2,})$/;

export function nepEmail(raw: string): boolean {
  const mail = maskEmail(raw);
  const at = mail.lastIndexOf("@");
  if (at < 1) return false;
  const lokaal = mail.slice(0, at);
  const domein = mail.slice(at + 1);
  if (NEPDOMEINEN.has(domein)) return true;
  if (NEPNAMEN.test(lokaal)) return true;
  const labels = domein.split(".");
  const tld = labels[labels.length - 1] ?? "";
  if (!/^[a-z]{2,}$/.test(tld)) return true;
  return labels.slice(0, -1).some((l) => NEPLABEL.test(l));
}

/* De tikfouten die we in de praktijk zien, naar het juiste domein. */
const TIKFOUTEN: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gmail.co": "gmail.com",
  "gmail.be": "gmail.com", "gmail.nl": "gmail.com", "gmal.com": "gmail.com", "gmaill.com": "gmail.com",
  "gnail.com": "gmail.com", "gmail.con": "gmail.com", "gmail.cm": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmal.com": "hotmail.com",
  "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com", "hotmial.be": "hotmail.be",
  "outlok.com": "outlook.com", "outllok.com": "outlook.com", "outlook.co": "outlook.com",
  "outlook.con": "outlook.com", "telenet.b": "telenet.be", "telnet.be": "telenet.be",
  "skynet.b": "skynet.be", "yahoo.co": "yahoo.com", "yaho.com": "yahoo.com",
  "icloud.co": "icloud.com", "iclod.com": "icloud.com", "icoud.com": "icloud.com",
};

/** Het adres met het verbeterde domein, of null als er niets te verbeteren valt. */
export function emailSuggestie(raw: string): string | null {
  const mail = maskEmail(raw);
  const at = mail.lastIndexOf("@");
  if (at < 1) return null;
  const goed = TIKFOUTEN[mail.slice(at + 1)];
  return goed ? `${mail.slice(0, at)}@${goed}` : null;
}

/**
 * Ontvangt dit domein mail? Vraagt MX (en anders A, de terugval uit RFC 5321)
 * aan Cloudflares DNS-over-HTTPS. Faalt de vraag zelf, dan `null`: een
 * onbereikbare DNS mag een echte klant nooit tegenhouden.
 */
export async function domeinOntvangtMail(domein: string, timeoutMs = 2500): Promise<boolean | null> {
  const vraag = async (type: "MX" | "A"): Promise<boolean | null> => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domein)}&type=${type}`, {
        headers: { accept: "application/dns-json" },
        signal: ctrl.signal,
      });
      if (!r.ok) return null;
      const d = (await r.json()) as { Status?: number; Answer?: { type: number; data?: string }[] };
      // Status 3 = NXDOMAIN: het domein bestaat niet.
      if (d.Status === 3) return false;
      if (d.Status !== 0) return null;
      const want = type === "MX" ? 15 : 1;
      // "0 ." is een null-MX (RFC 7505): dit domein wil uitdrukkelijk geen mail.
      return (d.Answer ?? []).some((a) => a.type === want && a.data?.trim() !== "0 .");
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  };
  const mx = await vraag("MX");
  if (mx !== false) return mx;
  return vraag("A");
}

/* Eén platte vorm: zonder `strict` vernauwt TypeScript een unie op `ok` niet. */
export interface MailOordeel {
  ok: boolean;
  reden?: "vorm" | "nep" | "domein" | "tikfout";
  suggestie?: string;
}

/**
 * Voor de browser: eerst de goedkope controles hier, dan de DNS-vraag bij
 * `api/email-check`. Is de route er niet (vite dev) of faalt ze, dan telt het
 * adres als goed — de vorm en de nep-lijst zijn dan al gecontroleerd.
 */
export async function controleerEmail(raw: string): Promise<MailOordeel> {
  const mail = maskEmail(raw);
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(mail)) return { ok: false, reden: "vorm" };
  if (nepEmail(mail)) return { ok: false, reden: "nep" };
  const suggestie = emailSuggestie(mail);
  if (suggestie) return { ok: false, reden: "tikfout", suggestie };
  try {
    const r = await fetch("/api/email-check", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: mail }),
    });
    if (!r.ok) return { ok: true };
    const d = (await r.json()) as { ok?: boolean; reden?: string; suggestie?: string };
    if (d.ok === false && (d.reden === "domein" || d.reden === "nep" || d.reden === "vorm" || d.reden === "tikfout")) {
      return { ok: false, reden: d.reden, suggestie: d.suggestie };
    }
    return { ok: true };
  } catch {
    return { ok: true };
  }
}
