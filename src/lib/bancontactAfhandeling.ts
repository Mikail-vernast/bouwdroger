/**
 * De toestand van een Bancontact-betaling bijwerken: gedeeld door de callback
 * van Bancontact en de terugkeer van de betaler (`api/bancontact-status.ts`).
 * Twee wegen naar hetzelfde punt, net als bij Stripe: een callback die laat of
 * nooit komt (localhost bereikt Bancontact niet) mag de klant niet laten hangen.
 *
 * Vertrouwen: de status komt altijd van GET /v3/payments/{id} met onze eigen
 * sleutel, nooit uit wat de browser of de callback meestuurt. Het token zegt
 * alleen wat wij gevraagd hebben (referentie en bedrag).
 */
import { logAvailabilityFailure, releaseHold } from "./availability.js";
import { HOLD_MINUTES } from "./boekingAanvraag.js";
import { leverBancontactAf } from "./bancontactLevering.js";
import { bewaarBoeking, leesBoeking } from "./bancontactOpslag.js";
import {
  ACK_STATUS,
  bancontactApi,
  type BancontactOmgeving,
  type BetaalToken,
  EINDSTATUSSEN,
  holdId,
  isBetaald,
  leesToken,
  magErkennen,
} from "./bancontactPro.js";

/**
 * `betaald`: geld binnen én order afgeleverd. `betaald_niet_afgeleverd`: geld
 * binnen, maar het portaal was niet bereikbaar — voor de klant is het betaald,
 * de callback laat Bancontact het opnieuw proberen.
 * `vreemd`: dit paymentId hoort niet bij de boeking van het token; er gebeurt niets.
 */
/** Nog niet gedebiteerd: mag nog geannuleerd worden. */
const OPEN_STATUSSEN = new Set(["PENDING", "IDENTIFIED"]);

export type Uitkomst = "betaald" | "betaald_niet_afgeleverd" | "bezig" | "mislukt" | "onbekend" | "vreemd";

export async function werkBetalingBij(omgeving: BancontactOmgeving, paymentId: string, token: BetaalToken): Promise<Uitkomst> {
  /*
    Alleen de betaling die bij het aanmaken bij deze boeking bewaard werd. Zonder
    deze controle kon een callback met een geldig token en een ander paymentId
    een vreemde betaling laten erkennen (Codex-review 07-12-2026).
  */
  const boeking = await leesBoeking(token.r);
  if (!boeking || boeking.paymentId !== paymentId || boeking.test !== omgeving.test) return "vreemd";
  const api = bancontactApi(omgeving);
  let remote = await api.haal(paymentId);
  if (!remote) return "onbekend";

  /*
    Nog niet betaald na de duur van de hold: zelf annuleren. De hold op de
    toestellen vervalt na HOLD_MINUTES; een betaling die daarna nog lukt zou
    toestellen boeken die intussen een ander kreeg. Bancontact zegt niet hoe
    lang een betaling standaard openstaat, dus we rekenen er niet op.
    Alleen wat nog niet gedebiteerd is (PENDING, IDENTIFIED): een betaling op
    ACK_STATUS is al van de rekening af en loopt gewoon verder.
  */
  const oud = Date.now() - Date.parse(boeking.createdAt) > HOLD_MINUTES * 60_000;
  if (oud && OPEN_STATUSSEN.has(remote.status)) {
    await api.annuleer(paymentId);
    remote = (await api.haal(paymentId)) ?? remote;
  }

  /*
    Void-profiel: de klant is gedebiteerd, maar Bancontact betaalt pas uit na
    onze acknowledge. Zonder die stap zet hij de betaling na een tijd op VOIDED
    en krijgt de klant zijn geld terug — en blijft de pagina eeuwig "wachten op
    bevestiging" tonen. Erkennen enkel wat bij deze boeking hoort.
  */
  if (remote.status === ACK_STATUS) {
    if (!magErkennen(remote, token)) {
      console.error(`[bancontact] ${paymentId}: niet erkend, hoort niet bij ${token.r}`);
      return "bezig";
    }
    if (await api.erken(paymentId, token.a)) {
      remote = (await api.haal(paymentId)) ?? remote;
    }
  }

  if (isBetaald(remote, token)) {
    // Order naar het portaal (als TEST), hold vrij, mail — zie `bancontactLevering.ts`.
    return (await leverBancontactAf(token.r, paymentId)) ? "betaald" : "betaald_niet_afgeleverd";
  }

  if (EINDSTATUSSEN.has(remote.status)) {
    logAvailabilityFailure(`release ${holdId(token.r)}`, await releaseHold(holdId(token.r)));
    if (!boeking.afgesloten && !boeking.betaald) {
      boeking.afgesloten = true;
      await bewaarBoeking(boeking).catch(() => undefined);
    }
    return "mislukt";
  }
  return "bezig";
}

/**
 * De klant wisselt van betaalwijze (kaart of overschrijving): eerst de
 * Bancontact-betaling annuleren, dan de echte stand opvragen. `betaald` als er
 * intussen toch betaald werd — dan nooit een tweede betaling laten starten.
 * `bezig` als het niet zeker is. `onbekend` bij een vals of verlopen token.
 */
export async function annuleerVoorWissel(
  omgeving: BancontactOmgeving,
  rawToken: string | null,
): Promise<"betaald" | "geannuleerd" | "bezig" | "onbekend"> {
  const token = await leesToken(rawToken, omgeving.key);
  const boeking = token ? await leesBoeking(token.r) : null;
  if (!token || !boeking || boeking.test !== omgeving.test) return "onbekend";
  await bancontactApi(omgeving).annuleer(boeking.paymentId);
  const uitkomst = await werkBetalingBij(omgeving, boeking.paymentId, token);
  if (uitkomst === "betaald" || uitkomst === "betaald_niet_afgeleverd") return "betaald";
  if (uitkomst === "mislukt") return "geannuleerd";
  return "bezig";
}
