import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { formatEuro } from "@/i18n/useTaal";
import type { Taal } from "@/i18n/taal";
import type { BoekingTeksten } from "@/pages/verhuur/VerhuurBoekingPage.copy";

export interface OverschrijvingGegevens {
  reference: string;
  cents: number;
  iban: string;
  bic: string;
  mededeling: string;
  betaalUiterlijk: string;
  test: boolean;
}

/**
 * Na "Betaal via overschrijving": de order staat in het portaal (onbetaald,
 * toestellen gereserveerd). Hier de drie dingen die de klant in zijn bank
 * overneemt, elk met een kopieerknop: bedrag, rekening en mededeling.
 */
export default function OverschrijvingPaneel({ g, taal, t }: { g: OverschrijvingGegevens; taal: Taal; t: BoekingTeksten }) {
  const [gekopieerd, setGekopieerd] = useState("");
  const bedrag = formatEuro(g.cents / 100, taal);
  const uiterlijk = new Date(`${g.betaalUiterlijk}T12:00:00Z`).toLocaleDateString(taal === "en" ? "en-GB" : `${taal}-BE`, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const kopieer = (sleutel: string, waarde: string) => {
    navigator.clipboard?.writeText(waarde).then(
      () => {
        setGekopieerd(sleutel);
        window.setTimeout(() => setGekopieerd(""), 1800);
      },
      () => undefined,
    );
  };
  const rij = (sleutel: string, label: string, waarde: string, kopie = waarde) => (
    <div className="ovp-rij">
      <dt>{label}</dt>
      <dd>
        <span>{waarde}</span>
        <button type="button" onClick={() => kopieer(sleutel, kopie)} aria-label={`${t.ovKopieer}: ${label}`}>
          {gekopieerd === sleutel ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {gekopieerd === sleutel ? t.ovGekopieerd : t.ovKopieer}
        </button>
      </dd>
    </div>
  );

  return (
    <div className="ovp">
      <h2>{t.ovKop}</h2>
      <p className="ovp-lead">{t.ovLead(bedrag, uiterlijk)}</p>
      <dl>
        {rij("bedrag", t.ovBedrag, bedrag, (g.cents / 100).toFixed(2).replace(".", ","))}
        {rij("iban", t.ovRekening, `${g.iban} · BIC ${g.bic}`, g.iban.replace(/\s/g, ""))}
        {rij("mededeling", t.ovMededeling, g.mededeling)}
      </dl>
      <p className="ovp-noot">{t.ovMededelingNoot}</p>
      <p className="ovp-noot">{t.ovMail}</p>
      <div className="dref">
        <span>{t.ovReferentie}</span>
        <span>{g.reference}</span>
      </div>
      {g.test && <p className="bcp-test">{t.ovTest}</p>}
    </div>
  );
}
