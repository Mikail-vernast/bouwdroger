/**
 * Waar een Bancontact-boeking wacht tussen het aanmaken van de betaling en de
 * bevestiging: Cloudflare KV (`BANCONTACT_BOEKINGEN` in wrangler.jsonc).
 *
 * Stripe bewaart de boeking in de metadata van zijn sessie; Bancontact heeft
 * daar geen plaats voor. Zonder deze opslag weet de callback wel dat er betaald
 * is, maar niet wát — en kan er geen order naar het portaal.
 *
 * Eén sleutel per boeking (`bc:<referentie>`), met een vervaltermijn: tot 60
 * dagen na het einde van de huur (herinneringen, verlengen en het vangnet
 * hebben ze tot dan nodig), en een niet-betaalde poging na een week.
 * Persoonsgegevens horen niet langer te blijven liggen dan nodig.
 */

/** Het stukje KV dat we gebruiken; in de tests een Map. */
export interface Opslag {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  list(options: { prefix: string; cursor?: string }): Promise<{
    keys: { name: string }[];
    list_complete: boolean;
    cursor?: string;
  }>;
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
  /** Sandbox: geen echt geld, order als TEST. Live: een gewone order. */
  test: boolean;
  /**
   * Computer checkout (08-12-2026): the Stripe session shown under this QR on
   * the same page. Expired before we acknowledge Bancontact, so only one of the
   * two can ever be paid.
   */
  stripeSessionId?: string;
  /** Herinneringen (`api/reminders.ts`), zelfde rol als de vlaggen op een Stripe-sessie. */
  mailLevering?: boolean;
  mailVerlengen?: boolean;
  /** Bij Bancontact bevestigd betaald (los van of de order al in het portaal staat). */
  betaald?: boolean;
  /** Mislukt, geannuleerd of vervallen: het vangnet hoeft niet meer te kijken. */
  afgesloten?: boolean;
  /** Staat de order in het portaal? */
  afgeleverd?: boolean;
  /** Is de bevestigingsmail vertrokken? */
  gemaild?: boolean;
  /** Is de Slack-melding vertrokken (alleen live)? */
  gemeld?: boolean;
}

const DAG = 24 * 60 * 60;

/**
 * Niet betaald: een week. Betaald maar nog niet in het portaal: een jaar — dat
 * geld is binnen, het vangnet moet de boeking blijven vinden tot ze afgeleverd
 * is. Afgeleverd: tot 60 dagen na het einde van de huur.
 */
export function bewaarTermijn(boeking: WachtendeBoeking, nu = Date.now()): number {
  if (!boeking.afgeleverd) return boeking.betaald ? 365 * DAG : 7 * DAG;
  const einde = Date.parse(boeking.metadata.huur_eind ?? "");
  if (!Number.isFinite(einde)) return 180 * DAG;
  return Math.max(7 * DAG, Math.ceil((einde - nu) / 1000) + 60 * DAG);
}
const sleutel = (reference: string) => `bc:${reference}`;
/** Van paymentId naar referentie: de verlenglink draagt `bc_<paymentId>`. */
const betaalSleutel = (paymentId: string) => `bcp:${paymentId}`;

export function heeftOpslag(): boolean {
  return opslag !== null;
}

/** Wachttijd vóór een nieuwe poging; in de tests op 0 gezet. */
let wachtMs = 1100;
export function setOpslagWachttijd(ms: number): void {
  wachtMs = ms;
}

/**
 * KV aanvaardt één write per sleutel per seconde; een tweede binnen die seconde
 * geeft een 429. Na een korte pauze lukt hij wel, dus nog twee pogingen.
 */
async function schrijf(key: string, value: string, ttl: number): Promise<void> {
  for (let poging = 1; ; poging += 1) {
    try {
      await opslag!.put(key, value, { expirationTtl: ttl });
      return;
    } catch (error) {
      if (poging >= 3) throw error;
      await new Promise((r) => setTimeout(r, wachtMs * poging));
    }
  }
}

export async function bewaarBoeking(boeking: WachtendeBoeking): Promise<void> {
  if (!opslag) throw new Error("BANCONTACT_BOEKINGEN ontbreekt");
  const ttl = bewaarTermijn(boeking);
  await schrijf(sleutel(boeking.reference), JSON.stringify(boeking), ttl);
  await schrijf(betaalSleutel(boeking.paymentId), boeking.reference, ttl);
}

export async function leesBoekingOpBetaling(paymentId: string): Promise<WachtendeBoeking | null> {
  if (!opslag) return null;
  const reference = await opslag.get(betaalSleutel(paymentId));
  if (!reference) return null;
  const b = await leesBoeking(reference);
  return b?.paymentId === paymentId ? b : null;
}

/** Alle boekingen, voor de dagelijkse herinneringen en het vangnet. */
export async function alleBoekingen(max = 2000): Promise<WachtendeBoeking[]> {
  if (!opslag) return [];
  const uit: WachtendeBoeking[] = [];
  let cursor: string | undefined;
  do {
    const pagina = await opslag.list({ prefix: "bc:", cursor });
    for (const { name } of pagina.keys) {
      if (uit.length >= max) return uit;
      const b = await leesBoeking(name.slice(3));
      if (b) uit.push(b);
    }
    cursor = pagina.list_complete ? undefined : pagina.cursor;
  } while (cursor);
  return uit;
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
