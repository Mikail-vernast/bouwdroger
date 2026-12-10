import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import { AfhaalHero } from "@/components/afhalen/delen";
import AfhaalAgenda from "@/components/afhalen/AfhaalAgenda";
import SamenGehuurd from "@/components/afhalen/SamenGehuurd";
import { AFHAAL, euro, inclBtw, wagenTransport } from "@/components/afhalen/afhaal";
import { WijzeKeuze } from "@/components/afhalen/WijzeKeuze";
import { PICKUP_PERIODS } from "@/data/afhalen";
import { SEO } from "@/data/seo";
import { earliestPickupDate, langhuurKorting, parseSelection, pickupSummary, pickupTotals } from "@/lib/afhalen";
import { ONLINE_DISCOUNT } from "@/lib/booking";
import { isValidEmail, maskEmail } from "@/lib/inputMask";
import { useAfhaalWagen, wagenSelectie } from "@/hooks/useAfhaalWagen";
import { useKlant } from "@/i18n/useTaal";
import { firstFreeDate, usePickupAvailability } from "@/hooks/usePickupAvailability";
import "@/styles/v3-content.css";
import "@/styles/afhaalshop.css";

/**
 * De winkelwagen van "Machines huren": afhalen of leveren, aantallen,
 * huurperiode en totaalprijs.
 *
 * Dit ís het pakketoverzicht. Er komt geen aparte pakketpagina meer achter:
 * dan zou de klant twee keer vrijwel hetzelfde bekijken voor hij een datum
 * kiest.
 *
 * De huurperiode kiest de klant in een agenda (`AfhaalAgenda`): afhaaldag en
 * terugbrengdag. De bedragen bij de toestellen en in het overzicht volgen
 * meteen. De boeking vraagt daarna alleen nog het tijdsblok.
 */

const datumLang = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("nl-BE", { weekday: "short", day: "numeric", month: "short" })
    : "";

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
  /*
    Bij een levering komt het transport erbij, volgens de postcode. Zolang die
    er niet is (of er geen vast tarief bestaat) rekent het totaal zonder, en
    kan de klant niet verder: een totaal dat later nog stijgt is erger dan
    een lege regel.
  */
  const leveren = wagen.wijze === "leveren";
  const excl = useKlant() === "bedrijf";
  const lever = wagenTransport(wagen.wijze, wagen.land, wagen.postcode);
  const transport = lever && lever.transport !== null ? lever.transport : null;
  const zonderKorting = pickupTotals(summary.net, "afhaling", transport ?? 0);
  const online = pickupTotals(summary.net, "online", transport ?? 0);
  const kanVerder = wagen.wijze === "afhalen" || (leveren && transport !== null);
  const besparing = Math.round((zonderKorting.gross - online.gross) * 100) / 100;

  const langhuur = Math.round(langhuurKorting(wagen.days) * 100);
  const periodeLabel = PICKUP_PERIODS.find(([d]) => d === wagen.days)?.[1] ?? `${wagen.days} dagen`;

  /*
    Morgen en niet vandaag — zie `earliestPickupDate`. Pas na mount berekend:
    "vandaag" is bij de build een andere dag dan bij de bezoeker.
  */
  const [minDate, setMinDate] = useState("");
  useEffect(() => {
    const min = earliestPickupDate();
    setMinDate(min);
    if (!wagen.date || wagen.date < min) zet({ date: min });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const start = wagen.date && minDate && wagen.date >= minDate ? wagen.date : minDate;
  const eind = start
    ? (() => {
        const d = new Date(`${start}T00:00:00`);
        d.setDate(d.getDate() + wagen.days);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      })()
    : "";

  const selectie = wagenSelectie(wagen);
  const { blocked, horizonDays, loading: checkingDates } = usePickupAvailability(selectie, wagen.days);
  const startVol = Boolean(start) && blocked.includes(start);
  const voorstel = startVol ? firstFreeDate(start, blocked, horizonDays) : null;

  return (
    <div className="v3c as">
      <PageMeta {...SEO.verhuurAfhalenWinkelwagen} />
      <V3Header darkUntil=".as-hero" />
      {/* Geen stappenbalk en geen label: op de winkelwagen leidde dat af van wat er
          gekozen moet worden. */}
      <AfhaalHero compact titel="Uw winkelwagen">
        <p className="sub">Kies wanneer u huurt, en of u afhaalt of laat leveren.</p>
      </AfhaalHero>

      <main className="page">
        <div className="wrap">

          <div className="two">
            <div>
              <section className="blk" aria-labelledby="periode-titel">
                <h2 id="periode-titel">Wanneer wilt u huren?</h2>
                <p className="bs">Huren gaat per hele week; vanaf vier weken krijgt u langhuurkorting.</p>
                <AfhaalAgenda
                  start={start}
                  days={wagen.days}
                  min={minDate}
                  blocked={blocked}
                  onStart={(iso) => zet({ date: iso })}
                  onDays={(dagen) => zet({ days: dagen })}
                  leveren={leveren}
                />
                {checkingDates && <p className="hint">Beschikbaarheid nakijken…</p>}
                {startVol && (
                  <div className="warn" role="status">
                    <b>Op deze dag is uw selectie niet voor de hele periode vrij.</b>{" "}
                    {voorstel ? (
                      <>
                        De eerstvolgende vrije dag is{" "}
                        <button type="button" onClick={() => zet({ date: voorstel })}>
                          {datumLang(voorstel)}
                        </button>
                        .
                      </>
                    ) : (
                      <>De komende weken is er niets vrij. Bel ons op 03 689 90 65.</>
                    )}
                  </div>
                )}
              </section>

              <section className="blk" aria-labelledby="wagen-titel">
                <h2 id="wagen-titel">Uw toestellen</h2>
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
                        {/* De prijs van deze regel voor de gekozen periode, met
                            de langhuurkorting erin; de periode zelf staat in de
                            agenda en hoeft hier niet nog eens. */}
                        <div className="lt">
                          {euro(
                            excl
                              ? pickupSummary([line], wagen.days).net
                              : inclBtw(pickupSummary([line], wagen.days).net),
                          )}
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


              {/* Na de toestellen en de periode, niet ervoor: eerst wat, dan hoe. */}
              <WijzeKeuze />

              <SamenGehuurd
                lijnen={summary.lines}
                onAdd={(key) => stap(key, 1)}
              />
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
                  {start ? `${datumLang(start)} – ${datumLang(eind)}` : periodeLabel}
                </b>
              </div>
              {summary.longStay > 0 && (
                <div className="row ok">
                  <span>Langhuurkorting ({langhuur}%)</span>
                  <b>− {euro(inclBtw(summary.longStay))}</b>
                </div>
              )}
              {wagen.wijze === "afhalen" && (
                <div className="row">
                  <span>Zelf afhalen in Aartselaar</span>
                  <b>Gratis</b>
                </div>
              )}
              {leveren && (
                <div className="row">
                  <span>Levering en ophaling{lever?.zone ? ` (${lever.zone.postcode})` : ""}</span>
                  <b>
                    {transport !== null
                      ? euro(inclBtw(transport))
                      : lever?.zone
                        ? "Op maat"
                        : "Vul postcode in"}
                  </b>
                </div>
              )}
              <div className="tot">
                <span>Totaal incl. btw</span>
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
                disabled={summary.units === 0 || startVol || !kanVerder}
                onClick={() => navigate(AFHAAL.boeking)}
              >
                Verder met mijn bestelling
              </button>
              <p className="nt">
                {!wagen.wijze
                  ? "Kies eerst afhalen of leveren"
                  : leveren && transport === null
                    ? lever?.zone
                      ? "Voor deze postcode maken we een prijs op maat: bel 03 689 90 65"
                      : "Vul de postcode van het leveradres in"
                    : "Nog geen betaling vereist"}
              </p>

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
