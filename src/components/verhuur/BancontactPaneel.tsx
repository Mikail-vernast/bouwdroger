import { CreditCard, Landmark, Smartphone } from "lucide-react";
import { formatEuro } from "@/i18n/useTaal";
import type { Taal } from "@/i18n/taal";
import type { BoekingTeksten } from "@/pages/verhuur/VerhuurBoekingPage.copy";

/**
 * Afrekenen met Bancontact op een computer. Bancontact Pro betaalt altijd via
 * een app op de gsm: hier staat dus de QR, met het bedrag en tot wanneer de
 * toestellen vastliggen (de hold, niet een verzonnen timer). Wie liever op de
 * computer zelf betaalt, kiest onderaan de kaart (Stripe) — de pagina annuleert
 * dan eerst de Bancontact-betaling.
 */
export default function BancontactPaneel({
  paneel,
  nu,
  test,
  taal,
  t,
  kaart,
  onKaart,
  ovMogelijk,
  ov,
  onOverschrijving,
}: {
  paneel: { qr: string; cents: number; tot: number };
  nu: number;
  test: boolean;
  taal: Taal;
  t: BoekingTeksten;
  kaart: "" | "bezig" | "betaald" | "nogBezig";
  onKaart: () => void;
  /** Kan deze levering nog via overschrijving (genoeg werkdagen)? */
  ovMogelijk: boolean;
  ov: "" | "bezig" | "fout";
  onOverschrijving: () => void;
}) {
  const bezig = kaart === "bezig" || ov === "bezig" || kaart === "betaald";
  const verlopen = nu >= paneel.tot;
  const uur = new Date(paneel.tot).toLocaleTimeString(taal === "en" ? "en-GB" : `${taal}-BE`, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bcp">
      <div className="bcp-main">
        <div className="bcp-code">
          <div className={`bcp-qr${verlopen ? " uit" : ""}`}>
            <img src={paneel.qr} alt={t.bcQrAlt} width={220} height={220} />
          </div>
          <p className={`bcp-tot${verlopen ? " uit" : ""}`}>{verlopen ? t.bcVerlopen : t.bcGeldigTot(uur)}</p>
        </div>

        <div className="bcp-info">
          <h2>{t.bcKop}</h2>
          {paneel.cents > 0 && (
            <div className="bcp-amt">
              <span>{t.bcTeBetalen}</span>
              <strong>{formatEuro(paneel.cents / 100, taal)}</strong>
            </div>
          )}
          <ol className="bcp-steps">
            {t.bcStappen.map((stap, i) => (
              <li key={stap}>
                <span>{i + 1}</span>
                {stap}
              </li>
            ))}
          </ol>
          {!verlopen && (
            <p className="bcp-live" role="status">
              <i aria-hidden="true" />
              {kaart === "betaald" ? t.bcKaartAlBetaald : t.bcWacht}
            </p>
          )}
          {test && <p className="bcp-test">{t.bcTest}</p>}
        </div>
      </div>

      <div className="bcp-alt">
        <div>
          <b>
            <Smartphone size={15} aria-hidden="true" /> {t.bcKaartKop}
          </b>
          <span>{t.bcKaartSub}</span>
        </div>
        <div className="bcp-btns">
          <button type="button" className="btn btn-o" onClick={onKaart} disabled={bezig}>
            <CreditCard size={17} aria-hidden="true" />
            {kaart === "bezig" ? t.bcKaartBezig : t.bcKaartKnop}
          </button>
          <button type="button" className="btn btn-o" onClick={onOverschrijving} disabled={bezig || !ovMogelijk}>
            <Landmark size={17} aria-hidden="true" />
            {ov === "bezig" ? t.ovBezig : t.ovKnop}
          </button>
        </div>
      </div>
      <p className="bcp-ovnoot">{ovMogelijk ? t.ovSub : t.ovTeSnel}</p>
      {kaart === "nogBezig" && <p className="perr">{t.bcKaartNogBezig}</p>}
      {ov === "fout" && <p className="perr">{t.ovMislukt}</p>}
    </div>
  );
}
