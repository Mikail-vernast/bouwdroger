/**
 * Het contact dat de bezoeker op het startscherm van de simulator kan geven
 * (07-12-2026). Het staat in deze browser, in `sessionStorage`, en vult in de
 * boeking het e-mail- of telefoonveld vooraf in.
 *
 * Sinds 08-12-2026 gaat het ook naar Vernast: `useFunnelMeting` stuurt het mee
 * met elk trechterevent, gekoppeld aan de sessie (Marketing › Conversies ›
 * Bezoekers). Het startscherm zegt dat we het bewaren (`pcBewaren`).
 */
import { nepEmail } from "./emailControle.js";
import { isValidEmail, isValidPhone, maskEmail, maskPhone } from "./inputMask.js";

const SLEUTEL = "vernast-contact";

export interface ContactVooraf {
  mail?: string;
  tel?: string;
}

/*
  E-mail als er een @ in staat, anders telefoon. Sinds 07-12-2026 met dezelfde
  controles als de boeking (`isValidEmail`, `isValidPhone`): "0000 00 00 00"
  liet de simulator starten en stond daarna ingevuld in de boeking.
*/
export function splitsContact(invoer: string): ContactVooraf {
  const waarde = invoer.trim().slice(0, 200);
  if (!waarde) return {};
  if (waarde.includes("@")) return isValidEmail(waarde) && !nepEmail(waarde) ? { mail: maskEmail(waarde) } : {};
  if (/^[+\d\s()./-]+$/.test(waarde) && isValidPhone(waarde)) return { tel: maskPhone(waarde) };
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
