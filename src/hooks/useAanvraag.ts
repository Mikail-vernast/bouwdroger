import { useState, type FormEvent } from "react";
import { useTaal } from "@/i18n/useTaal";
import { EVENTS, meldConversie } from "@/lib/gtm";
import type { Taal } from "@/i18n/taal";

/**
 * De verzendlogica onder de formulieren op de contact-, klantenservice- en
 * leveringspagina. Elke pagina houdt haar eigen designmarkup; dit levert alleen
 * de submit en de toestanden; de gedeelde stukjes markup staan in
 * `src/components/AanvraagForm.tsx`.
 *
 * Tot 15-10-2026 opende versturen alleen een voorgevulde mail. Nu gaat de
 * aanvraag naar `/api/aanvraag` en landt ze in het bouwdrogers-portaal. De
 * mailto blijft enkel nog bestaan als laatste uitweg wanneer het versturen
 * helemaal mislukt — en dan met alles wat de bezoeker al had getypt.
 */

export type AanvraagSource = "contact" | "klantenservice" | "levering";

export type AanvraagStatus = "idle" | "sending" | "done" | "error";

/** Waar de mailto-uitweg naartoe gaat — dezelfde inbox als op de pagina's zelf. */
export const MAIL_TO = "info@vernast-bouwdrogers.be";
const FALLBACK_ERROR = "Verzenden lukte niet. Probeer het opnieuw of bel 03 689 90 65.";
const NETWORK_ERROR = "Verzenden lukte niet, controleer uw verbinding en probeer opnieuw.";

/*
  `api/aanvraag.ts` antwoordt in het Nederlands, en dat blijft zo: de API
  kent geen taal. Op een Franse pagina vertalen we zijn bekende meldingen
  hier; een onbekende valt terug op de algemene Franse melding, zodat een
  Franstalige bezoeker nooit een Nederlandse foutzin te zien krijgt. Engels
  volgt hetzelfde patroon.
*/
const FOUT_FR: Record<string, string> = {
  "Ongeldige aanvraag.": "Demande non valide.",
  "Vul uw naam en uw vraag in.": "Veuillez indiquer votre nom et votre question.",
  "Vul een geldig e-mailadres in, dan kunnen we u antwoorden.":
    "Veuillez indiquer une adresse e-mail valide, afin que nous puissions vous répondre.",
  [FALLBACK_ERROR]: "L'envoi a échoué. Réessayez ou appelez le 03 689 90 65.",
  [NETWORK_ERROR]: "L'envoi a échoué, vérifiez votre connexion et réessayez.",
};

/* Hetzelfde voor een Engelse pagina. */
const FOUT_EN: Record<string, string> = {
  "Ongeldige aanvraag.": "Invalid request.",
  "Vul uw naam en uw vraag in.": "Please fill in your name and your question.",
  "Vul een geldig e-mailadres in, dan kunnen we u antwoorden.":
    "Please enter a valid email address so that we can reply to you.",
  [FALLBACK_ERROR]: "Sending failed. Please try again or call +32 3 689 90 65.",
  [NETWORK_ERROR]: "Sending failed, please check your connection and try again.",
};

function inTaal(melding: string, taal: Taal): string {
  if (taal === "nl") return melding;
  const tabel = taal === "fr" ? FOUT_FR : FOUT_EN;
  return tabel[melding] ?? tabel[FALLBACK_ERROR];
}

interface Options {
  source: AanvraagSource;
  /** De `name` van het tekstvak met de vraag zelf (`bericht`, `vraag`, `situatie`). */
  messageField: string;
  /** Voorvoegsel voor het onderwerp van de mailto-uitweg. */
  mailSubject: string;
}

export function useAanvraag({ source, messageField, mailSubject }: Options) {
  const [status, setStatus] = useState<AanvraagStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [mailto, setMailto] = useState<string | null>(null);
  const taal = useTaal();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const val = (name: string) =>
      (
        form.elements.namedItem(name) as
          | HTMLInputElement
          | HTMLTextAreaElement
          | HTMLSelectElement
          | null
      )?.value ?? "";

    const fields = {
      voornaam: val("voornaam"),
      achternaam: val("naam"),
      email: val("email"),
      telefoon: val("telefoon"),
      onderwerp: val("onderwerp"),
      bericht: val(messageField),
    };

    setStatus("sending");
    setError(null);
    setMailto(null);

    const fail = (message: string) => {
      const body = [
        `Naam: ${fields.voornaam} ${fields.achternaam}`,
        `E-mail: ${fields.email}`,
        `Telefoon: ${fields.telefoon || "-"}`,
        `Onderwerp: ${fields.onderwerp}`,
        "",
        fields.bericht,
      ].join("\n");
      setMailto(
        `mailto:${MAIL_TO}?subject=${encodeURIComponent(`${mailSubject}: ${fields.onderwerp}`)}` +
          `&body=${encodeURIComponent(body)}`,
      );
      setError(inTaal(message, taal));
      setStatus("error");
    };

    try {
      const response = await fetch("/api/aanvraag", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          source,
          ...fields,
          page_url: typeof window === "undefined" ? null : window.location.href,
          website: val("website"),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        fail(data.error ?? FALLBACK_ERROR);
        return;
      }

      /*
        Een lead voor Google Ads, en pas hier: niet bij het klikken op
        versturen, maar nadat de server de aanvraag aanvaardde. Een formulier
        dat op een honeypot of een ongeldig adres sneuvelt is geen conversie —
        anders bied je op bots. `bron` scheidt de contact-, klantenservice- en
        leveringspagina, zodat in Ads te zien is welk formulier werkt.
      */
      meldConversie(
        EVENTS.vraag,
        { bron: source, wat: fields.onderwerp || null },
        { email: fields.email, telefoon: fields.telefoon, naam: `${fields.voornaam} ${fields.achternaam}`.trim() },
      );
      setStatus("done");
    } catch {
      fail(NETWORK_ERROR);
    }
  };

  return { status, error, mailto, handleSubmit, sending: status === "sending" };
}
