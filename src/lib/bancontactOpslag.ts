/**
 * Waar een Bancontact-boeking wacht tussen het aanmaken van de betaling en de
 * bevestiging: Cloudflare KV (`BANCONTACT_BOEKINGEN` in wrangler.jsonc).
 *
 * Stripe bewaart de boeking in de metadata van zijn sessie; Bancontact heeft
 * daar geen plaats voor. Zonder deze opslag weet de callback wel dat er betaald
 * is, maar niet wát — en kan er geen order naar het portaal.
 *
 * Eén sleutel per boeking (`bc:<referentie>`), met een vervaltermijn: na een
 * week is een niet-betaalde poging niets meer waard, en persoonsgegevens horen
 * niet langer te blijven liggen dan nodig.
 */

/** Het stukje KV dat we gebruiken; in de tests een Map. */
export interface Opslag {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

let opslag: Opslag | null = null;

/** Gezet door `worker/index.ts` bij elke request. */
export function setBancontactOpslag(kv: Opslag | null): void {
  opslag = kv;
}

export interface WachtendeBoeking {
  reference: string;
  paymentId: string;
  /** Gevraagd bedrag in centen. */
  cents: number;
  email: string;
  /** Exact de metadata die een Stripe-sessie zou dragen (`bereidBoekingVoor`). */
  metadata: Record<string, string>;
  /** Waar de bezoeker vandaan kwam, voor de link in de bevestigingsmail. */
  orderUrl: string;
  createdAt: string;
  /** Staat de order in het portaal? */
  afgeleverd?: boolean;
  /** Is de bevestigingsmail vertrokken? */
  gemaild?: boolean;
}

const TTL = 7 * 24 * 60 * 60;
const sleutel = (reference: string) => `bc:${reference}`;

export function heeftOpslag(): boolean {
  return opslag !== null;
}

export async function bewaarBoeking(boeking: WachtendeBoeking): Promise<void> {
  if (!opslag) throw new Error("BANCONTACT_BOEKINGEN ontbreekt");
  await opslag.put(sleutel(boeking.reference), JSON.stringify(boeking), { expirationTtl: TTL });
}

export async function leesBoeking(reference: string): Promise<WachtendeBoeking | null> {
  if (!opslag) return null;
  const raw = await opslag.get(sleutel(reference));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as WachtendeBoeking;
  } catch {
    return null;
  }
}
