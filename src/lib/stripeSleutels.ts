/**
 * Welke Stripe-sleutels horen bij dit verzoek?
 *
 * Op een productiedomein altijd de live-sleutels (`STRIPE_SECRET_KEY`,
 * `STRIPE_PUBLISHABLE_KEY`). Daarbuiten (preview, workers.dev, localhost) de
 * testsleutels `STRIPE_SECRET_KEY_TEST` / `STRIPE_PUBLISHABLE_KEY_TEST` als ze
 * bestaan, zoals Bancontact zijn `_PREPROD`-sleutel heeft.
 *
 * Waarom aparte namen en niet gewoon `STRIPE_SECRET_KEY` op test zetten voor de
 * preview: een preview is een versie van dezelfde Worker. Een secret dat je op
 * een versie zet, erft de volgende versie mee — ook de volgende prod-deploy. Dan
 * rekenen echte klanten af in testmodus. Met twee namen kan dat niet: productie
 * leest de testnaam nooit.
 *
 * Ontbreekt de testsleutel, dan valt het terug op de gewone sleutel; de
 * sleutelmoduscontrole in de Worker (`worker/guardKeyMode.ts`) weigert dan een
 * live-sleutel op een testhost, zoals vroeger.
 */
import { isProductieHost } from "./bancontactPro.js";

export interface StripeSleutels {
  secret: string | undefined;
  publishable: string | undefined;
}

export function stripeSleutels(bron: Request | string): StripeSleutels {
  const hostname = typeof bron === "string" ? bron : new URL(bron.url).hostname;
  if (!isProductieHost(hostname)) {
    const secret = process.env.STRIPE_SECRET_KEY_TEST;
    if (secret) return { secret, publishable: process.env.STRIPE_PUBLISHABLE_KEY_TEST };
  }
  return { secret: process.env.STRIPE_SECRET_KEY, publishable: process.env.STRIPE_PUBLISHABLE_KEY };
}
