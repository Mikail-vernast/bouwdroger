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

/**
 * De code geeft 60 dagen lang de gegevens van de klant: niet laten staan in een link
 * die de klant kopieert of deelt. Enkel de adresbalk; de router leest hem niet.
 */
function wisCodeUitAdresbalk(): void {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("v")) return;
    url.searchParams.delete("v");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
  } catch {
    // Geen history: dan blijft de code gewoon staan.
  }
}

/** Bij binnenkomst (main.tsx): staat er een voorstelcode in de link, haal de klant op. */
export async function haalVoorstelKlant(search: string = window.location.search): Promise<void> {
  const code = new URLSearchParams(search).get("v")?.trim() ?? "";
  if (!UUID.test(code)) return;
  wisCodeUitAdresbalk();
  try {
    const res = await fetch(FUNCTIE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: code }),
    });
    const klant = res.ok ? schoonVoorstelKlant(await res.json()) : {};
    if (!Object.keys(klant).length) {
      // Besteld, afgesloten of verlopen: ook geen oud voorstel meer laten invullen.
      sessionStorage.removeItem(SLEUTEL);
      return;
    }
    sessionStorage.setItem(SLEUTEL, JSON.stringify(klant));
    window.dispatchEvent(new CustomEvent(VOORSTEL_KLANT_EVENT));
  } catch {
    // Geen netwerk of geen opslag: dan vult de klant het gewoon zelf in.
  }
}

/**
 * Vult enkel lege velden: wat de klant zelf al typte of koos, blijft staan.
 *
 * Het werfadres (straat, postcode, gemeente) gaat als één blok: enkel als er nog
 * geen postcode is, of dezelfde als in het voorstel, en de werf in België ligt
 * (Vernast geeft geen land mee). Anders zou "Kerkstraat 1, Gent" naast een andere
 * postcode belanden die de klant in de simulator koos, en rekenden we transport
 * voor de ene plek terwijl we naar de andere leveren.
 */
export function vulLegeVelden<T extends object>(huidig: T, klant: VoorstelKlant): T {
  const uit = { ...huidig } as Record<string, unknown>;
  const leeg = (k: string) => k in uit && !String(uit[k] ?? "").trim();
  for (const k of ["name", "mail", "tel"] as const) {
    if (klant[k] && leeg(k)) uit[k] = klant[k];
  }
  const post = String(uit.post ?? "").trim();
  const land = String(uit.land ?? "BE");
  const zelfdeWerf = !!klant.post && land === "BE" && (!post || post === klant.post);
  if (zelfdeWerf) {
    for (const k of ["post", "addr", "city"] as const) {
      if (klant[k] && leeg(k)) uit[k] = klant[k];
    }
  }
  return uit as T;
}
