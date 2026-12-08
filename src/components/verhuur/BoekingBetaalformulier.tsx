/**
 * Het betaalformulier van de boekingsflow.
 *
 * Tot voor kort stond hier het ingebedde Checkout-formulier van Stripe. Dat
 * regelde alles zelf, maar toonde Apple Pay enkel in Safari 17+: in Chrome
 * verscheen de knop wél en liep ze dood op een foutpagina van Apple. Sindsdien
 * draait de betaalstap op `ui_mode: "elements"`, waarbij wij de knoppenrij en
 * het formulier zelf plaatsen. Stripe houdt de kaartgegevens binnen zijn eigen
 * iframes — wij zien ze nog steeds nooit.
 */
import { useState } from "react";
import {
  ExpressCheckoutElement,
  PaymentElement,
  useCheckoutElements,
} from "@stripe/react-stripe-js/checkout";
import type {
  StripeCheckoutExpressCheckoutElementOptions,
  StripeExpressCheckoutElementConfirmEvent,
} from "@stripe/stripe-js";
import { useCopy, type Copy } from "@/i18n/useTaal";

const COPY = {
  nl: { laden: "Betaalformulier laden…", of: "of betaal met", bezig: "Bezig met betalen…", betaal: "Betaal", veilig: "Beveiligd via Stripe · wij zien uw kaartgegevens nooit" },
  fr: { laden: "Chargement du formulaire de paiement…", of: "ou payez par", bezig: "Paiement en cours…", betaal: "Payer", veilig: "Sécurisé par Stripe · nous ne voyons jamais vos données de carte" },
  en: { laden: "Loading payment form…", of: "or pay with", bezig: "Processing payment…", betaal: "Pay", veilig: "Secured by Stripe · we never see your card details" },
} satisfies Copy<{ laden: string; of: string; bezig: string; betaal: string; veilig: string }>;

interface BoekingBetaalformulierProps {
  /** Bedrag dat nu afgerekend wordt, al opgemaakt als "€ 652,65". */
  bedrag: string;
}

/**
 * `always` in plaats van `auto` is de hele reden van deze migratie. Op `auto`
 * toont Stripe de Apple Pay-knop enkel waar de browser hem native ondersteunt,
 * en dat is alleen Safari. Op `always` verschijnt hij ook in Chrome, Edge,
 * Firefox en Opera, waar Apple de betaling afhandelt via een code die de klant
 * met zijn iPhone scant.
 *
 * De keerzijde: iemand op Windows zonder Apple-toestel krijgt de knop nu ook te
 * zien en loopt vast op de scanstap. Google Pay blijft daarom bewust op `auto`
 * — daar is geen vraag naar en het zou hetzelfde probleem omgekeerd opleveren.
 */
/*
  Bewust het `Checkout`-type en niet `StripeExpressCheckoutElementOptions`: het
  element draait hier binnen `useCheckoutElements`, en die variant eist
  `buttonHeight`. Met het algemene type compileerde dit bestand niet.
*/
const EXPRESS_OPTIONS: StripeCheckoutExpressCheckoutElementOptions = {
  paymentMethods: {
    applePay: "always",
    googlePay: "auto",
    /*
      No "Veilig betalen met Link" bar and no second Klarna button: Klarna is a
      tab in the form below, and Link only added a green bar most customers
      never use (08-12-2026, checkout v3).
    */
    link: "never",
    klarna: "never",
  },
  buttonTheme: { applePay: "black" },
  buttonHeight: 48,
  // Eén knop per rij: naast elkaar worden ze op mobiel te smal voor hun label.
  layout: { maxColumns: 1, maxRows: 2 },
  /*
    Dit type eist álle zes de sleutels, ook die we niet invullen. Expliciet
    `undefined` houdt Stripe's eigen standaard aan — het label op de knop en de
    volgorde van de wallets blijven dus precies zoals ze nu op het scherm staan.
  */
  buttonType: undefined,
  paymentMethodOrder: undefined,
};

export default function BoekingBetaalformulier({ bedrag }: BoekingBetaalformulierProps) {
  const state = useCheckoutElements();
  const t = useCopy(COPY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  /*
    Stripe laadt de knoppenrij ná het formulier en weet pas dan of er iets te
    tonen valt. Zolang dat niet bekend is blijft de scheidingslijn eronder weg,
    anders staat er even een "of betaal met" boven een lege plek.
  */
  const [heeftWallets, setHeeftWallets] = useState(false);

  if (state.type === "loading") {
    return <p className="payload">{t.laden}</p>;
  }

  if (state.type === "error") {
    return <p className="perr">{state.error.message}</p>;
  }

  const { checkout } = state;

  /*
    Twee wegen naar dezelfde bevestiging. De wallet-knop levert een event mee dat
    de betaalgegevens al bevat; het formulier eronder bevestigt zonder. Beide
    eindigen bij `return_url`, waar de boekingspagina de sessie natrekt.
  */
  const bevestig = async (expressCheckoutConfirmEvent?: StripeExpressCheckoutElementConfirmEvent) => {
    setError("");
    setBusy(true);
    const result = await checkout.confirm(
      expressCheckoutConfirmEvent ? { expressCheckoutConfirmEvent } : undefined,
    );
    /*
      Bij een geslaagde betaling stuurt Stripe de bezoeker zelf door en komen we
      hier niet meer. Blijft de pagina staan, dan is er iets misgegaan en is de
      knop weer nodig — een formulier dat na een geweigerde kaart uitgeschakeld
      blijft, is een doodlopende straat.
    */
    if (result.type === "error") {
      setError(result.error.message);
    }
    setBusy(false);
  };

  return (
    <div className="payform">
      <ExpressCheckoutElement
        options={EXPRESS_OPTIONS}
        onReady={({ availablePaymentMethods }) => {
          setHeeftWallets(Boolean(availablePaymentMethods));
        }}
        onConfirm={(event) => {
          void bevestig(event);
        }}
      />

      {heeftWallets && (
        <div className="paysplit">
          <span>{t.of}</span>
        </div>
      )}

      {/*
        Tabs instead of the long accordion list (checkout v3, 08-12-2026). Link
        stays out here too; Apple Pay and Google Pay live in the button row above.
      */}
      <PaymentElement options={{ layout: "tabs", wallets: { link: "never" } }} />

      <button
        className="btn paysubmit paysubmit--groen"
        type="button"
        disabled={busy}
        onClick={() => {
          void bevestig();
        }}
      >
        {busy ? t.bezig : `${t.betaal} ${bedrag}`}
      </button>

      {error && <p className="perr">{error}</p>}

      <p className="payveilig">
        <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        {t.veilig}
      </p>
    </div>
  );
}
