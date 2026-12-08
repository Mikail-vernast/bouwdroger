import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import { AfhaalHero } from "@/components/afhalen/delen";
import { AFHAAL, euro, inclBtw } from "@/components/afhalen/afhaal";
import { PICKUP_PERIODS } from "@/data/afhalen";
import { SEO } from "@/data/seo";
import { langhuurKorting, parseSelection, pickupSummary, pickupTotals } from "@/lib/afhalen";
import { ONLINE_DISCOUNT } from "@/lib/booking";
import { isValidEmail, maskEmail } from "@/lib/inputMask";
import { useAfhaalWagen, wagenSelectie } from "@/hooks/useAfhaalWagen";
import "@/styles/v3-content.css";
import "@/styles/afhaalshop.css";

/**
 * De winkelwagen van de afhaalwebshop: aantallen, huurperiode en totaalprijs.
 *
 * Dit ís het pakketoverzicht. Er komt geen aparte pakketpagina meer achter:
 * dan zou de klant twee keer vrijwel hetzelfde bekijken voor hij een datum
 * kiest.
 *
 * Een vrij aantal dagen staat hier bewust niet. `normalizeDays` aanvaardt enkel
 * hele weken (zie `PICKUP_PERIODS` voor waarom), en een veld dat 10 dagen
 * toelaat zou server-side stil terugvallen op één week — met een ander bedrag
 * bij Stripe dan op dit scherm. Langer dan vier weken kiest u in de keuzelijst.
 */

/** De vier snelkeuzes uit het ontwerp; de rest van de lijst zit onder "Langer huren". */
const SNEL = PICKUP_PERIODS.filter(([dagen]) => dagen <= 28);
const LANG = PICKUP_PERIODS.filter(([dagen]) => dagen > 28);

const AfhaalWinkelwagenPage = () => {
  const navigate = useNavigate();
  const { wagen, zet, zetAantal, stap } = useAfhaalWagen();

  const summary = useMemo(
    () => pickupSummary(parseSelection(wagenSelectie(wagen)), wagen.days),
    [wagen],
  );
  /*
    "Totale huurprijs" is het bedrag zonder online korting: wat de klant betaalt
    als hij de rest bij de afhaling afrekent. Het verschil met online betalen
    staat eronder als voordeel — beide uit `pickupTotals`, dezelfde functie die
    `api/afhaal-checkout.ts` gebruikt.
  */
  const zonderKorting = pickupTotals(summary.net, "afhaling");
  const online = pickupTotals(summary.net, "online");
  const besparing = Math.round((zonderKorting.gross - online.gross) * 100) / 100;

  const langhuur = Math.round(langhuurKorting(wagen.days) * 100);
  const periodeLabel = PICKUP_PERIODS.find(([d]) => d === wagen.days)?.[1] ?? `${wagen.days} dagen`;

  return (
    <div className="v3c as">
      <PageMeta {...SEO.verhuurAfhalenWinkelwagen} />
      <V3Header darkUntil=".as-hero" />
      <AfhaalHero compact stap={1} chip="Zelf afhalen · Aartselaar" titel="Uw winkelwagen">
        <p className="sub">Controleer uw toestellen en kies hoelang u wilt huren.</p>
      </AfhaalHero>

      <main className="page">
        <div className="wrap">

          <div className="two">
            <div>
              <section className="blk" aria-labelledby="wagen-titel">
                <h2 id="wagen-titel" className="sr-only">
                  Toestellen
                </h2>
                {summary.lines.length === 0 ? (
                  <div className="empty">
                    <h2>Uw winkelwagen is nog leeg</h2>
                    <p>Voeg toestellen toe om uw huurpakket samen te stellen.</p>
                    <Link className="btn" to={AFHAAL.shop}>
                      Bekijk de toestellen
                    </Link>
                  </div>
                ) : (
                  <ul className="lines">
                    {summary.lines.map((line) => (
                      <li key={line.product.key}>
                        <img src={line.product.image} alt="" loading="lazy" />
                        <div>
                          <b>{line.product.name}</b>
                          <small>
                            {euro(inclBtw(line.product.day))} per dag incl. btw · {line.product.group}
                          </small>
                          <div className="ctl">
                            <span className="qty light">
                              <button
                                type="button"
                                aria-label={`Eén ${line.product.short} minder`}
                                onClick={() => stap(line.product.key, -1)}
                              >
                                −
                              </button>
                              <output aria-live="polite">{line.qty}</output>
                              <button
                                type="button"
                                aria-label={`Eén ${line.product.short} meer`}
                                disabled={line.qty >= line.product.max}
                                onClick={() => stap(line.product.key, 1)}
                              >
                                +
                              </button>
                            </span>
                            <button
                              type="button"
                              className="rm"
                              onClick={() => zetAantal(line.product.key, 0)}
                            >
                              Verwijderen
                            </button>
                          </div>
                        </div>
                        <div className="lt">
                          {euro(inclBtw(line.product.day * line.qty * wagen.days))}
                          <small>
                            <br />
                            {wagen.days} dagen
                          </small>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {summary.lines.length > 0 && (
                  <p style={{ marginTop: 16, fontSize: 14 }}>
                    <Link to={AFHAAL.shop}>+ Nog een toestel toevoegen</Link>
                  </p>
                )}
              </section>

              <section className="blk" aria-labelledby="periode-titel">
                <h2 id="periode-titel">Hoelang wilt u huren?</h2>
                <p className="bs">
                  U brengt de toestellen terug op de laatste dag van de periode. Vanaf vier weken
                  krijgt u langhuurkorting.
                </p>
                <div className="periods" role="group" aria-label="Huurperiode">
                  {SNEL.map(([dagen, label]) => {
                    const pct = Math.round(langhuurKorting(dagen) * 100);
                    return (
                      <button
                        key={dagen}
                        type="button"
                        aria-pressed={wagen.days === dagen}
                        onClick={() => zet({ days: dagen })}
                      >
                        <b>{label}</b>
                        <small>{dagen} dagen</small>
                        {pct > 0 && <i>−{pct}% langhuur</i>}
                      </button>
                    );
                  })}
                </div>
                <label className="langer">
                  Langer huren?
                  <select
                    value={wagen.days > 28 ? wagen.days : ""}
                    onChange={(event) => event.target.value && zet({ days: Number(event.target.value) })}
                  >
                    <option value="">Kies 5 tot 8 weken</option>
                    {LANG.map(([dagen, label]) => (
                      <option key={dagen} value={dagen}>
                        {label} · −{Math.round(langhuurKorting(dagen) * 100)}%
                      </option>
                    ))}
                  </select>
                </label>
              </section>
            </div>

            <aside className="ovz" aria-label="Besteloverzicht">
              <h2>Uw besteloverzicht</h2>
              <div className="row">
                <span>Aantal toestellen</span>
                <b>{summary.units}</b>
              </div>
              <div className="row">
                <span>Huurperiode</span>
                <b>
                  {periodeLabel} ({wagen.days} dagen)
                </b>
              </div>
              {summary.longStay > 0 && (
                <div className="row ok">
                  <span>Langhuurkorting ({langhuur}%)</span>
                  <b>− {euro(inclBtw(summary.longStay))}</b>
                </div>
              )}
              <div className="tot">
                <span>Totale huurprijs incl. btw</span>
                <b>{euro(zonderKorting.gross)}</b>
              </div>
              {besparing > 0 && (
                <div className="save">
                  <span>
                    Bespaar {euro(besparing)} bij online betaling ({Math.round(ONLINE_DISCOUNT * 100)}%)
                  </span>
                  <b>{euro(online.gross)}</b>
                </div>
              )}
              <button
                type="button"
                className="btn full"
                disabled={summary.units === 0}
                onClick={() => navigate(AFHAAL.boeking)}
              >
                Verder met mijn bestelling
              </button>
              <p className="nt">Nog geen betaling vereist</p>

              {summary.units > 0 && <Bewaren selectie={wagenSelectie(wagen)} days={wagen.days} />}
            </aside>
          </div>
        </div>
      </main>

      <V3Footer />
    </div>
  );
};

/**
 * "Uw huurpakket bewaren?" — een tweede weg voor wie nog twijfelt.
 *
 * Secundair en optioneel: de webshop blijft vrij toegankelijk, en wie meteen
 * wil reserveren vult zijn gegevens pas bij de boeking in. De wagen zelf
 * staat al in deze browser (`useAfhaalWagen`); dit stuurt de link ernaartoe
 * naar het opgegeven adres, zodat hij ook op een ander toestel verder kan.
 *
 * Loopt voorlopig via `/api/contact`: dat mailt het team én stuurt de bezoeker
 * een kopie met de link. Het contactdoel staat in de tekst erboven, zodat
 * opvolging daar niet buiten gaat.
 */
function Bewaren({ selectie, days }: { selectie: string; days: number }) {
  const [mail, setMail] = useState("");
  const [staat, setStaat] = useState<"rust" | "bezig" | "ok" | "fout">("rust");

  const link =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}${AFHAAL.shop}?${new URLSearchParams({ d: selectie, days: String(days) })}`;

  const verstuur = async (event: FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(mail) || staat === "bezig") return;
    setStaat("bezig");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          voornaam: "Bewaard huurpakket",
          email: mail,
          onderwerp: "Huurpakket afhalen bewaard",
          bericht: `Bewaard huurpakket (${selectie}, ${days} dagen). Verder gaan: ${link}`,
        }),
      });
      setStaat(response.ok ? "ok" : "fout");
    } catch {
      setStaat("fout");
    }
  };

  return (
    <div className="bewaar">
      <h3>Uw huurpakket bewaren?</h3>
      <p>
        Wij mailen u een link naar deze selectie, zodat u later verder kunt. We gebruiken uw
        e-mailadres enkel om u over dit huurpakket te contacteren.
      </p>
      {staat === "ok" ? (
        <p className="ok">Verstuurd. Check uw mailbox voor de link.</p>
      ) : (
        <form onSubmit={verstuur}>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-label="E-mailadres"
            placeholder="naam@voorbeeld.be"
            value={mail}
            onChange={(event) => setMail(maskEmail(event.target.value))}
          />
          <button className="btn ghost sm" type="submit" disabled={!isValidEmail(mail) || staat === "bezig"}>
            Bewaar
          </button>
        </form>
      )}
      {staat === "fout" && <p className="err">Dat lukte niet. Uw wagen blijft wel bewaard in deze browser.</p>}
    </div>
  );
}

export default AfhaalWinkelwagenPage;
