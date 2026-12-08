import { useMemo, useState } from "react";
import { Check, Copy, Info } from "lucide-react";
import qrcode from "qrcode-generator";
import { formatEuro } from "@/i18n/useTaal";
import type { Taal } from "@/i18n/taal";
import { epcQrTekst, VERNAST_BEGUNSTIGDE } from "@/lib/overschrijvingDatum";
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
 * Na "Boeken, ik schrijf over": de order staat in het portaal (onbetaald,
 * toestellen gereserveerd). Links een betaal-QR (EPC): de bank-app vult IBAN,
 * bedrag en mededeling zelf in. Rechts dezelfde gegevens om over te nemen, met
 * een kopieerknop.
 */
export default function OverschrijvingPaneel({ g, taal, t }: { g: OverschrijvingGegevens; taal: Taal; t: BoekingTeksten }) {
  const [gekopieerd, setGekopieerd] = useState("");
  const bedrag = formatEuro(g.cents / 100, taal);
  const uiterlijk = new Date(`${g.betaalUiterlijk}T12:00:00Z`).toLocaleDateString(taal === "en" ? "en-GB" : `${taal}-BE`, {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const qrSvg = useMemo(() => {
    const qr = qrcode(0, "M");
    qr.addData(epcQrTekst({ iban: g.iban, bic: g.bic, naam: VERNAST_BEGUNSTIGDE, cents: g.cents, mededeling: g.mededeling }));
    qr.make();
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true }))}`;
  }, [g.iban, g.bic, g.cents, g.mededeling]);

  const kopieer = (sleutel: string, waarde: string) => {
    navigator.clipboard?.writeText(waarde).then(
      () => {
        setGekopieerd(sleutel);
        window.setTimeout(() => setGekopieerd(""), 1800);
      },
      () => undefined,
    );
  };
  const rij = (sleutel: string, label: string, waarde: string, opties: { kopie?: string; mono?: boolean } = {}) => (
    <div className="ovp-rij">
      <dt>{label}</dt>
      <dd>
        <span className={opties.mono ? "mono" : undefined}>{waarde}</span>
        {opties.kopie !== undefined && (
          <button type="button" onClick={() => kopieer(sleutel, opties.kopie ?? waarde)} aria-label={`${t.ovKopieer}: ${label}`}>
            {gekopieerd === sleutel ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {gekopieerd === sleutel ? t.ovGekopieerd : t.ovKopieer}
          </button>
        )}
      </dd>
    </div>
  );

  return (
    <div className="ovp">
      <span className="ovp-tag">
        <Check size={14} aria-hidden="true" /> {t.ovOntvangen} · {g.reference}
      </span>
      <h2>{t.ovSchrijf(bedrag)}</h2>
      <p className="ovp-lead">{t.ovVast}</p>
      <div className="ovp-grid">
        <div className="ovp-qr">
          <img className="ovp-qrimg" src={qrSvg} alt={t.ovScan} width={180} height={180} />
          <b>{t.ovScan}</b>
          <small>{t.ovScanSub}</small>
        </div>
        <dl>
          {rij("bedrag", t.ovBedrag, bedrag, { kopie: (g.cents / 100).toFixed(2).replace(".", ",") })}
          {rij("iban", t.ovRekening, g.iban, { kopie: g.iban.replace(/\s/g, ""), mono: true })}
          {rij("naam", t.ovBegunstigde, VERNAST_BEGUNSTIGDE)}
          {rij("mededeling", t.ovMededeling, g.mededeling, { kopie: g.mededeling, mono: true })}
          {rij("uiterlijk", t.ovUiterlijk, uiterlijk)}
        </dl>
      </div>
      <p className="ovp-tip">
        <Info size={16} aria-hidden="true" />
        {t.ovMededelingNoot}
      </p>
      {g.test && <p className="bcp-test">{t.ovTest}</p>}
    </div>
  );
}
