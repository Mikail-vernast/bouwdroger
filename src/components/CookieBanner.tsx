import { useState } from "react";
import { Link } from "react-router-dom";
import "@/styles/cookiebanner.css";
import { useCopy, useLokaalPad, type Copy } from "@/i18n/useTaal";
import { bewaarToestemming, leesToestemming } from "@/lib/toestemming";

/**
 * De cookiebanner, op élke route — ook op de verhuurfunnel, die geen header en
 * geen footer heeft. Dat is de hele reden dat hij in `src/Layout.tsx` hangt en
 * niet in een schil: wie uit een advertentie rechtstreeks op /verhuur/boeking
 * of /verhuur/machines landt, is precies degene met een gclid in zijn adresbalk
 * en kreeg de vraag tot nu toe nooit.
 *
 * Wordt pas ná mount geladen (lui, zoals `KeuzePopup`) en zit dus niet in de
 * geprerenderde HTML. Dat moet ook: `dist/<route>/index.html` mag geen
 * overlay bevatten die een antwoordmachine zonder JavaScript over de pagina
 * heen leest.
 *
 * Geen "alles aanvaarden" zonder evenwaardige weigerknop: beide staan er als
 * dezelfde knop, even groot en even zichtbaar. Een weigering die moeilijker te
 * vinden is dan een aanvaarding is geen vrije toestemming.
 */

interface Tekst {
  titel: string;
  tekst: string;
  alles: string;
  enkel: string;
  instellingen: string;
  bewaren: string;
  terug: string;
  sluiten: string;
  noodzakelijkTitel: string;
  noodzakelijkTekst: string;
  altijd: string;
  metingTitel: string;
  metingTekst: string;
  marketingTitel: string;
  marketingTekst: string;
  meer: string;
}

const COPY: Copy<Tekst> = {
  nl: {
    titel: "Cookies en meting",
    tekst:
      "Voor uw boeking en uw winkelwagen gebruiken we cookies die altijd nodig zijn. Daarnaast meten we — alleen als u dat goedvindt — hoe u de site gebruikt en via welke advertentie u binnenkwam. Dat laatste delen we met Google Ads.",
    alles: "Alles aanvaarden",
    enkel: "Alleen noodzakelijke",
    instellingen: "Instellingen",
    bewaren: "Keuze bewaren",
    terug: "Terug",
    sluiten: "Sluiten",
    noodzakelijkTitel: "Noodzakelijk",
    noodzakelijkTekst:
      "Uw boekingssessie, uw winkelwagen en uw keuze voor taal en incl./excl. btw. Zonder deze werkt een bestelling niet.",
    altijd: "Altijd aan",
    metingTitel: "Meting",
    metingTekst:
      "Welke stappen u in de huurflow doorloopt en waar u stopt. We gebruiken dat om de flow te verbeteren, niet om u te herkennen bij anderen.",
    marketingTitel: "Marketing",
    marketingTekst:
      "Via welke advertentie u bij ons kwam (30 dagen bewaard) en het e-mailadres of telefoonnummer dat u zelf invult vóór u bestelt, gekoppeld aan uw bezoek — zodat we u daarna over onze droogdiensten kunnen contacteren. We laten Google Ads ook weten dat een advertentie werkte: Google plaatst daarvoor cookies (tot 90 dagen) en kan uw e-mailadres versleuteld (gehasht) ontvangen. Bestelt u, dan hebben we uw gegevens hoe dan ook nodig voor de overeenkomst zelf.",
    meer: "Lees onze privacyverklaring",
  },
  fr: {
    titel: "Cookies et mesure",
    tekst:
      "Pour votre réservation et votre panier, nous utilisons des cookies toujours nécessaires. Par ailleurs, nous mesurons — uniquement si vous l'acceptez — votre utilisation du site et l'annonce par laquelle vous êtes arrivé. Cette dernière information est partagée avec Google Ads.",
    alles: "Tout accepter",
    enkel: "Nécessaires uniquement",
    instellingen: "Paramètres",
    bewaren: "Enregistrer mon choix",
    terug: "Retour",
    sluiten: "Fermer",
    noodzakelijkTitel: "Nécessaires",
    noodzakelijkTekst:
      "Votre session de réservation, votre panier et votre choix de langue et de prix TVAC/HTVA. Sans eux, une commande ne fonctionne pas.",
    altijd: "Toujours actifs",
    metingTitel: "Mesure",
    metingTekst:
      "Les étapes que vous parcourez dans le parcours de location et l'endroit où vous vous arrêtez. Cela nous sert à améliorer le parcours, pas à vous reconnaître ailleurs.",
    marketingTitel: "Marketing",
    marketingTekst:
      "L'annonce qui vous a amené chez nous (conservée 30 jours) et l'adresse e-mail ou le numéro que vous saisissez vous-même avant de commander, liés à votre visite — afin que nous puissions ensuite vous contacter au sujet de nos services de séchage. Nous indiquons aussi à Google Ads qu'une annonce a fonctionné : Google place pour cela des cookies (jusqu'à 90 jours) et peut recevoir votre adresse e-mail sous forme hachée. Si vous commandez, vos données nous sont de toute façon nécessaires pour le contrat lui-même.",
    meer: "Lire notre déclaration de confidentialité",
  },
  en: {
    titel: "Cookies and measurement",
    tekst:
      "For your booking and your basket we use cookies that are always required. Beyond that, we measure — only if you agree — how you use the site and which advert brought you here. We share the latter with Google Ads.",
    alles: "Accept all",
    enkel: "Necessary only",
    instellingen: "Settings",
    bewaren: "Save choice",
    terug: "Back",
    sluiten: "Close",
    noodzakelijkTitel: "Necessary",
    noodzakelijkTekst:
      "Your booking session, your basket and your choice of language and incl./excl. VAT. An order does not work without these.",
    altijd: "Always on",
    metingTitel: "Measurement",
    metingTekst:
      "Which steps you go through in the rental flow and where you stop. We use that to improve the flow, not to recognise you elsewhere.",
    marketingTitel: "Marketing",
    marketingTekst:
      "Which advert brought you to us (kept for 30 days) and the email address or phone number you enter yourself before ordering, linked to your visit — so that we can contact you about our drying services afterwards. We also let Google Ads know that an advert worked: Google sets cookies for this (up to 90 days) and may receive your email address in hashed form. If you do order, we need your details for the contract itself regardless.",
    meer: "Read our privacy statement",
  },
};

interface Props {
  /** Aangeroepen zodra er een antwoord staat; de Layout toont dan pas de keuzepopup. */
  onKlaar: () => void;
}

const CookieBanner = ({ onKlaar }: Props) => {
  const t = useCopy(COPY);
  const lp = useLokaalPad();
  const bewaard = leesToestemming();
  const [open, setOpen] = useState(false);
  // Een eerder antwoord staat voorgevinkt: wie via de footer terugkomt om iets
  // uit te zetten, moet zien wat er nu aanstaat.
  const [meting, setMeting] = useState(bewaard?.meting ?? false);
  const [marketing, setMarketing] = useState(bewaard?.marketing ?? false);

  const antwoord = (keuze: { meting: boolean; marketing: boolean }) => {
    bewaarToestemming(keuze);
    onKlaar();
  };

  return (
    <div className="ck" role="dialog" aria-modal="false" aria-labelledby="ck-titel">
      <div className="ck-kaart">
        <h2 className="ck-titel" id="ck-titel">
          {t.titel}
        </h2>
        <p className="ck-tekst">{t.tekst}</p>

        {open && (
          <div className="ck-lijst">
            <div className="ck-rij">
              <div className="ck-rij-kop">
                <span className="ck-rij-titel">{t.noodzakelijkTitel}</span>
                <span className="ck-altijd">{t.altijd}</span>
              </div>
              <p className="ck-rij-tekst">{t.noodzakelijkTekst}</p>
            </div>
            <Schakelaar
              titel={t.metingTitel}
              tekst={t.metingTekst}
              aan={meting}
              onWissel={() => setMeting((v) => !v)}
            />
            <Schakelaar
              titel={t.marketingTitel}
              tekst={t.marketingTekst}
              aan={marketing}
              onWissel={() => setMarketing((v) => !v)}
            />
          </div>
        )}

        <div className="ck-knoppen">
          {open ? (
            <>
              <button type="button" className="ck-knop ck-ja" onClick={() => antwoord({ meting, marketing })}>
                {t.bewaren}
              </button>
              <button type="button" className="ck-knop" onClick={() => setOpen(false)}>
                {t.terug}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="ck-knop ck-ja"
                onClick={() => antwoord({ meting: true, marketing: true })}
              >
                {t.alles}
              </button>
              <button
                type="button"
                className="ck-knop"
                onClick={() => antwoord({ meting: false, marketing: false })}
              >
                {t.enkel}
              </button>
              <button type="button" className="ck-tekstknop" onClick={() => setOpen(true)}>
                {t.instellingen}
              </button>
            </>
          )}
        </div>

        <Link className="ck-meer" to={lp("/privacy")}>
          {t.meer}
        </Link>
      </div>
    </div>
  );
};

interface SchakelaarProps {
  titel: string;
  tekst: string;
  aan: boolean;
  onWissel: () => void;
}

/*
  Een echte checkbox eronder, geen div met een klikhandler: zo leest een
  schermlezer de stand voor en werkt de spatiebalk.
*/
const Schakelaar = ({ titel, tekst, aan, onWissel }: SchakelaarProps) => (
  <div className="ck-rij">
    <label className="ck-rij-kop">
      <span className="ck-rij-titel">{titel}</span>
      <input type="checkbox" className="ck-vink" checked={aan} onChange={onWissel} />
      <span className="ck-sch" aria-hidden="true" />
    </label>
    <p className="ck-rij-tekst">{tekst}</p>
  </div>
);

export default CookieBanner;
