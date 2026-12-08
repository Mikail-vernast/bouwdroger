/**
 * Bancontact Pro (Bancontact Pay, ex-Payconiq) als betaalweg naast Stripe —
 * voorlopig ALLEEN de sandbox (preprod), en alleen buiten de productiedomeinen.
 *
 * WAAROM ZO BEPERKT
 * Er bestaat alleen een preprod-sleutel. Op een productiedomein zou een klant
 * dan "betalen" zonder dat er geld komt — dus daar staat deze weg nooit aan.
 *
 * WAT ER NA DE BETALING GEBEURT
 * De boeking wacht in Cloudflare KV (`bancontactOpslag.ts`) en wordt na betaling
 * een order in het portaal — gemarkeerd als TEST, zonder Slack of teammail
 * (`bancontactLevering.ts`). Het portaal is productie: zo'n order neemt echt
 * materieel in de planning in en moet na de test geannuleerd worden.
 *
 * HET TOKEN
 * In de terugkeer- en callback-URL gaat een ondertekend token mee: referentie,
 * bedrag en een samenvatting zonder persoonsgegevens. Wat er betaald is lezen we
 * altijd opnieuw bij Bancontact met onze eigen sleutel; het token zegt alleen wat
 * we gevraagd hebben.
 *
 * Bron van de API: merchant-payment v3 (docs.bancontactpro.com), dezelfde als
 * `supabase/functions/_shared/bancontact.ts` in Vernast.
 */

export const BANCONTACT_PREPROD_API = "https://merchant.api.preprod.bancontact.net";
export const BANCONTACT_PROD_API = "https://merchant.api.bancontact.net";

/** Domeinen waar echte klanten afrekenen — dezelfde lijst als `worker/guardKeyMode.ts`. */
const PRODUCTIE_HOSTS = [/^([a-z0-9-]+\.)*vernast-bouwdrogers\.be$/, /^([a-z0-9-]+\.)*bouwdrogerservice\.be$/];

/**
 * Local live test (08-12-2026): `ECHT_GELD_LOKAAL=1` in `.dev.vars` makes
 * `wrangler dev` behave like a production host: live Stripe keys, the live
 * Bancontact API, real money. Only honoured with DEPLOY_ENV=development, which
 * production never has (wrangler.jsonc pins it to "production").
 */
export function echtGeldLokaal(): boolean {
  return String(process.env.DEPLOY_ENV) === "development" && process.env.ECHT_GELD_LOKAAL === "1";
}

export function isProductieHost(hostname: string): boolean {
  if (echtGeldLokaal()) return true;
  // "vernast-bouwdrogers.be." (met punt) is dezelfde site: eerst normaliseren.
  const host = hostname.toLowerCase().replace(/\.+$/, "");
  return PRODUCTIE_HOSTS.some((p) => p.test(host));
}

/**
 * Waarmee we bij Bancontact praten, en of het echt geld is.
 *
 * - Productiedomein → de LIVE-sleutel (`BANCONTACT_API_KEY`), echte orders.
 *   Zonder die sleutel staat Bancontact op productie uit.
 * - Elk ander domein (preview, localhost) → de sandbox (`BANCONTACT_API_KEY_PREPROD`),
 *   en elke order is een TEST-order.
 *
 * Nooit kruisen: een sandboxsleutel op productie liet een klant "betalen"
 * zonder geld; een live-sleutel op een preview incasseert echt geld van wie er
 * test. De hostnaam beslist, niet een instelling die iemand kan vergeten.
 */
export interface BancontactOmgeving {
  api: string;
  key: string;
  /** Sandbox: geen echt geld, order gemarkeerd als TEST. */
  test: boolean;
}

export function omgevingVoorTest(test: boolean): BancontactOmgeving | null {
  const key = test ? process.env.BANCONTACT_API_KEY_PREPROD : process.env.BANCONTACT_API_KEY;
  if (!key) return null;
  return { api: test ? BANCONTACT_PREPROD_API : BANCONTACT_PROD_API, key, test };
}

export function bancontactOmgeving(hostname: string): BancontactOmgeving | null {
  return omgevingVoorTest(!isProductieHost(hostname));
}

/** Kort: staat Bancontact aan op dit domein (met de sleutel die erbij hoort)? */
export function sandboxActief(hostname: string, apiKey: string | undefined): boolean {
  return Boolean(apiKey) && !isProductieHost(hostname);
}

/** Statussen waarna een betaling niet meer verandert. */
export const EINDSTATUSSEN = new Set(["SUCCEEDED", "FAILED", "CANCELLED", "EXPIRED", "AUTHORIZATION_FAILED", "VOIDED"]);

/** Bancontact wacht op ons: gedebiteerd, maar pas uitbetaald na een acknowledge. */
export const ACK_STATUS = "PENDING_MERCHANT_ACKNOWLEDGEMENT";

export interface BancontactBetaling {
  paymentId: string;
  status: string;
  /** In centen. */
  amount: number;
  reference?: string;
  checkout?: string;
  deeplink?: string;
  qrcode?: string;
}

/** Normaliseert een betaling uit create, get of callback (zelfde veldnamen). */
export function leesBetaling(body: unknown): BancontactBetaling | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown> & { _links?: Record<string, { href?: unknown }> };
  if (typeof b.paymentId !== "string" || typeof b.status !== "string") return null;
  const href = (k: string) => (typeof b._links?.[k]?.href === "string" ? (b._links[k].href as string) : undefined);
  return {
    paymentId: b.paymentId,
    status: b.status,
    amount: Number(b.amount),
    reference: typeof b.reference === "string" ? b.reference : undefined,
    checkout: href("checkout"),
    deeplink: href("deeplink"),
    qrcode: href("qrcode"),
  };
}

/** paymentId is 24 tekens volgens de spec; weiger alles wat een pad kan zijn. */
export function isPaymentId(id: unknown): id is string {
  return typeof id === "string" && /^[A-Za-z0-9]{10,64}$/.test(id);
}

/** Wat de bevestigingspagina toont; bewust zonder naam, mail, telefoon of adres. */
export interface BoekingSamenvatting {
  package: string;
  devices: string[];
  deliveryDate: string;
  deliverySlot: string;
  rentalStart: string;
  rentalEnd: string;
  rentalDays: number | null;
  total: number | null;
  paid: number | null;
  balance: number | null;
}

export interface BetaalToken {
  /** Boekingsreferentie (VRN-2026-…), ook de `reference` bij Bancontact. */
  r: string;
  /** Gevraagd bedrag in centen. */
  a: number;
  /** Vervalt (ms sinds epoch); daarna weigeren status en callback het token. */
  e: number;
  s: BoekingSamenvatting;
}

const encoder = new TextEncoder();

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function vanB64url(s: string): Uint8Array<ArrayBuffer> {
  const norm = s.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(norm + "=".repeat((4 - (norm.length % 4)) % 4));
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/**
 * HMAC-sleutel afgeleid van de API-sleutel: geen extra secret om te beheren, en
 * wie de API-sleutel niet heeft kan geen token maken. Een vast voorvoegsel houdt
 * deze sleutel los van elk ander gebruik van dezelfde bron.
 */
async function hmacSleutel(apiKey: string): Promise<CryptoKey> {
  const raw = await crypto.subtle.digest("SHA-256", encoder.encode(`bouwdroger-bancontact-token:${apiKey}`));
  return crypto.subtle.importKey("raw", raw, { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function tekenToken(token: BetaalToken, apiKey: string): Promise<string> {
  const body = b64url(encoder.encode(JSON.stringify(token)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacSleutel(apiKey), encoder.encode(body)));
  return `${body}.${b64url(sig)}`;
}

/** Het token als het echt van ons komt en nog geldig is, anders `null`. Gooit nooit. */
export async function leesToken(raw: string | null, apiKey: string, nu = Date.now()): Promise<BetaalToken | null> {
  if (!raw || raw.length > 4000) return null;
  const [body, sig, rest] = raw.split(".");
  if (!body || !sig || rest !== undefined) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await hmacSleutel(apiKey), vanB64url(sig), encoder.encode(body));
    if (!ok) return null;
    const token = JSON.parse(new TextDecoder().decode(vanB64url(body))) as BetaalToken;
    if (typeof token.r !== "string" || !Number.isInteger(token.a) || typeof token.e !== "number") return null;
    return token.e > nu ? token : null;
  } catch {
    return null;
  }
}

/**
 * Hoort deze betaling bij dit token? Bedrag én referentie moeten exact kloppen.
 * GET /v3/payments/{id} geeft de referentie terug (vastgesteld 07-12-2026); een
 * betaling zonder is dus niet de onze.
 */
function hoortBij(remote: BancontactBetaling, token: BetaalToken): boolean {
  return remote.amount === token.a && remote.reference === token.r;
}

/**
 * Mogen we een betaling erkennen (acknowledge)? Alleen als ze bij déze boeking
 * hoort en exact het gevraagde bedrag draagt. Anders zwijgen: Bancontact zet ze
 * dan op VOIDED en betaalt de klant automatisch terug — veiliger dan geld
 * aannemen dat we niet kunnen thuisbrengen.
 */
export function magErkennen(remote: BancontactBetaling, token: BetaalToken): boolean {
  return remote.status === ACK_STATUS && hoortBij(remote, token);
}

/** Geslaagd én voor deze boeking én het juiste bedrag. */
export function isBetaald(remote: BancontactBetaling, token: BetaalToken): boolean {
  return remote.status === "SUCCEEDED" && hoortBij(remote, token);
}

/** De hold van een Bancontact-boeking: los van Stripe-sessies, herkenbaar in het portaal. */
export function holdId(reference: string): string {
  return `bc_${reference}`;
}

/** Bancontact-oproepen met onze sleutel; altijd met een tijdslimiet. */
export function bancontactApi(omgeving: BancontactOmgeving) {
  const BASE = omgeving.api;
  const headers = { Authorization: `Bearer ${omgeving.key}`, "Content-Type": "application/json" };
  return {
    async maak(body: Record<string, unknown>): Promise<{ ok: boolean; status: number; betaling: BancontactBetaling | null }> {
      const res = await fetch(`${BASE}/v3/payments`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(15_000),
      });
      const json = await res.json().catch(() => null);
      return { ok: res.ok, status: res.status, betaling: leesBetaling(json) };
    },
    async haal(paymentId: string): Promise<BancontactBetaling | null> {
      const res = await fetch(`${BASE}/v3/payments/${paymentId}`, {
        headers,
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) return null;
      return leesBetaling(await res.json().catch(() => null));
    },
    /** Annuleert een betaling die nog niet gescand is (DELETE /v3/payments/{id}). */
    async annuleer(paymentId: string): Promise<void> {
      await fetch(`${BASE}/v3/payments/${paymentId}`, {
        method: "DELETE",
        headers,
        signal: AbortSignal.timeout(10_000),
      }).catch(() => undefined);
    },
    /** POST /v3/payments/{id}/acknowledge — 202 bij succes. */
    async erken(paymentId: string, cents: number): Promise<boolean> {
      const res = await fetch(`${BASE}/v3/payments/${paymentId}/acknowledge`, {
        method: "POST",
        headers,
        body: JSON.stringify({ amount: cents, currency: "EUR" }),
        signal: AbortSignal.timeout(10_000),
      });
      return res.ok;
    },
  };
}
