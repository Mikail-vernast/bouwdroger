import type { BoekingTeksten } from "@/pages/verhuur/VerhuurBoekingPage.copy";

/** What the computer checkout shows above the Stripe form (08-12-2026). */
export interface QrPaneel {
  /** QR image URL from Bancontact Pro (KBC). */
  qr: string;
  /** Signed token for `/api/bancontact-status` and cancelling. */
  token: string;
  cents: number;
  status: "wacht" | "verlopen" | "betaald";
}

/**
 * The KBC Bancontact QR on top of the payment step: scan with the phone, or
 * pay below on the computer with Stripe. The page polls the status; whichever
 * is paid first wins, the server closes the other one.
 */
export default function BetaalQr({ paneel, test, t }: { paneel: QrPaneel; test: boolean; t: BoekingTeksten }) {
  const tekst =
    paneel.status === "betaald" ? t.qrBetaald : paneel.status === "verlopen" ? t.qrVerlopen : t.bcWacht;
  return (
    <>
      <section className={`bqr bqr--${paneel.status}`} aria-label={t.qrKop}>
        <div className="bqr-code">
          <img src={paneel.qr} alt={t.bcQrAlt} width={156} height={156} />
          <div className="bqr-merk">
            <svg viewBox="0 6.5 24 11" width="24" height="11" fill="#fff" aria-hidden="true">
              <path d="M21.385 9.768h-7.074l-4.293 5.022H1.557L3.84 12.1H1.122C.505 12.1 0 12.616 0 13.25v2.428c0 .633.505 1.15 1.122 1.15h12.933c.617 0 1.46-.384 1.874-.854l1.956-2.225 3.469-3.946.031-.035zm-1.123 1.279l-.751.855.75-.855zm2.616-3.875H9.982c-.617 0-1.462.384-1.876.853l-5.49 6.208h7.047l4.368-5.02h8.424l-2.263 2.689h2.686c.617 0 1.122-.518 1.122-1.151V8.323c0-.633-.505-1.15-1.122-1.15zm-1.87 3.024l-.374.427-.1.114.474-.54z" />
            </svg>
            Bancontact
          </div>
        </div>
        <div className="bqr-tekst">
          <b>{t.qrKop}</b>
          <p className="bqr-uitleg">{t.qrUitleg}</p>
          <p className="bqr-status" role="status">
            <span aria-hidden="true" />
            {tekst}
          </p>
          {test && <p className="bqr-test">{t.bcTest}</p>}
        </div>
      </section>
      <div className="bqr-of">{t.qrOf}</div>
    </>
  );
}
