/**
 * De klant uit een pakketvoorstel (24-12-2026, Brent). Het bouwdrogerteam mailt een
 * voorstel met een knop naar deze site; de link draagt de code van dat voorstel (?v=).
 * Daarmee vragen we bij Vernast naam, mail, telefoon en werfadres op
 * (`bouwdroger-offer-contact`), zodat de klant ze in de boeking niet opnieuw intikt.
 *
 * Geen persoonsgegevens in de link: enkel de willekeurige code. Wat terugkomt staat in
 * deze browser, in `sessionStorage`, zoals het contact van de simulator (contactVooraf.ts).
 * Vernast geeft niets terug als het voorstel besteld, afgesloten of ouder dan 60 dagen is.
 */
const SLEUTEL = "vernast-voorstel-klant";
export const VOORSTEL_KLANT_EVENT = "vernast-voorstel-klant";
const FUNCTIE = "https://zqzrdzpfxqlwrojxsqdl.supabase.co/functions/v1/bouwdroger-offer-contact";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface VoorstelKlant {
  name?: string;
  mail?: string;
  tel?: string;
  addr?: string;
  post?: string;
  city?: string;
}

const VELDEN = ["name", "mail", "tel", "addr", "post", "city"] as const;

/** Enkel niet-lege tekstvelden die we kennen, kort gehouden. */
export function schoonVoorstelKlant(ruw: unknown): VoorstelKlant {
  if (!ruw || typeof ruw !== "object") return {};
  const uit: VoorstelKlant = {};
  for (const k of VELDEN) {
    const v = (ruw as Record<string, unknown>)[k];
    if (typeof v === "string" && v.trim()) uit[k] = v.trim().slice(0, 200);
  }
  if (uit.post && !/^\d{4}$/.test(uit.post)) delete uit.post;
  return uit;
}

export function leesVoorstelKlant(): VoorstelKlant {
  try {
    return schoonVoorstelKlant(JSON.parse(sessionStorage.getItem(SLEUTEL) ?? "{}"));
  } catch {
    return {};
  }
}

/** Bij binnenkomst (main.tsx): staat er een voorstelcode in de link, haal de klant op. */
export async function haalVoorstelKlant(search: string = window.location.search): Promise<void> {
  const code = new URLSearchParams(search).get("v")?.trim() ?? "";
  if (!UUID.test(code)) return;
  try {
    const res = await fetch(FUNCTIE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: code }),
    });
    if (!res.ok) return;
    const klant = schoonVoorstelKlant(await res.json());
    if (!Object.keys(klant).length) return;
    sessionStorage.setItem(SLEUTEL, JSON.stringify(klant));
    window.dispatchEvent(new CustomEvent(VOORSTEL_KLANT_EVENT));
  } catch {
    // Geen netwerk of geen opslag: dan vult de klant het gewoon zelf in.
  }
}

/** Vult enkel lege velden: wat de klant zelf al typte, blijft staan. */
export function vulLegeVelden<T extends object>(huidig: T, klant: VoorstelKlant): T {
  const uit = { ...huidig } as Record<string, unknown>;
  for (const k of VELDEN) {
    if (klant[k] && k in uit && !String(uit[k] ?? "").trim()) uit[k] = klant[k];
  }
  return uit as T;
}
