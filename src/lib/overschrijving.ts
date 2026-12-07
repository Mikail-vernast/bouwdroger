/**
 * De order die naar het portaal gaat als de klant via overschrijving betaalt:
 * dezelfde velden als een webshoporder (`sessionToVernast`), maar onbetaald.
 *
 * `external_id` = `ov_<referentie>` (buiten productie `ov_test_…`), en
 * `online_payment_method` = "overschrijving": daaraan herkent het portaal dat het
 * de klant de betaalgegevens moet mailen en dat de betaling via de bank komt.
 */
import type Stripe from "stripe";
import { sessionToVernast } from "./vernastOrder.js";
import type { VernastOrderPayload } from "./vernastSync.js";

export const OVERSCHRIJVING = "overschrijving";
const TEST_NOTITIE = "TEST — overschrijving vanaf een testomgeving, geen echte boeking. Niet leveren; annuleren na de test.";

export function overschrijvingId(reference: string, test: boolean): string {
  return test ? `ov_test_${reference}` : `ov_${reference}`;
}

export function overschrijvingPayload(input: {
  reference: string;
  metadata: Record<string, string>;
  email: string;
  cents: number;
  test: boolean;
  nu?: Date;
}): VernastOrderPayload {
  const id = overschrijvingId(input.reference, input.test);
  const sessie = {
    id,
    client_reference_id: input.reference,
    metadata: input.metadata,
    payment_status: "unpaid",
    amount_total: input.cents,
    currency: "eur",
    customer_email: input.email,
    customer_details: null,
    created: Math.floor((input.nu ?? new Date()).getTime() / 1000),
  } as unknown as Stripe.Checkout.Session;

  const payload: VernastOrderPayload = {
    ...sessionToVernast(sessie, OVERSCHRIJVING),
    // Geen Stripe-sessie: anders leest het portaal "betaald via Stripe".
    stripe_session_id: null,
    payment_status: "unpaid",
    amount_paid: 0,
    paid_at: null,
  };
  if (!input.test) return payload;
  return {
    ...payload,
    last_name: `${payload.last_name ?? ""} (TEST overschrijving)`.trim(),
    customer_note: `${TEST_NOTITIE}${payload.customer_note ? `\n${payload.customer_note}` : ""}`,
  };
}
