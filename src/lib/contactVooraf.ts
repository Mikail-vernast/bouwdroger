/**
 * Het contact dat de bezoeker op het startscherm van de simulator kan geven
 * (07-12-2026). Het blijft in deze browser, in `sessionStorage`, en vult in de
 * boeking het e-mail- of telefoonveld vooraf in. Er gaat niets naar de server:
 * wie het veld invult, belooft de pagina alleen dat hij het straks niet nog
 * eens hoeft te typen.
 */
const SLEUTEL = "vernast-contact";

export interface ContactVooraf {
  mail?: string;
  tel?: string;
}

/** E-mail als er een @ in staat, anders telefoon als er genoeg cijfers in staan. */
export function splitsContact(invoer: string): ContactVooraf {
  const waarde = invoer.trim().slice(0, 200);
  if (!waarde) return {};
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(waarde)) return { mail: waarde };
  if (waarde.replace(/\D/g, "").length >= 8 && /^[+\d\s()./-]+$/.test(waarde)) return { tel: waarde };
  return {};
}

export function bewaarContact(invoer: string): void {
  const contact = splitsContact(invoer);
  try {
    if (contact.mail || contact.tel) sessionStorage.setItem(SLEUTEL, JSON.stringify(contact));
  } catch {
    // Privémodus of geen opslag: dan vult de boeking het gewoon niet vooraf in.
  }
}

export function leesContact(): ContactVooraf {
  try {
    const ruw = JSON.parse(sessionStorage.getItem(SLEUTEL) ?? "{}") as unknown;
    if (!ruw || typeof ruw !== "object") return {};
    const { mail, tel } = ruw as Record<string, unknown>;
    return {
      ...(typeof mail === "string" ? { mail } : {}),
      ...(typeof tel === "string" ? { tel } : {}),
    };
  } catch {
    return {};
  }
}
