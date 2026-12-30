import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import { AfhaalHero } from "@/components/afhalen/delen";
import AfhaalAgenda from "@/components/afhalen/AfhaalAgenda";
import SamenGehuurd from "@/components/afhalen/SamenGehuurd";
import { AFHAAL, euro, inclBtw } from "@/components/afhalen/afhaal";
import { PICKUP_PERIODS } from "@/data/afhalen";
import { toestelLabel } from "@/data/navigation";
import { SEO } from "@/data/seo";
import { earliestPickupDate, langhuurVoor, parseSelection, pickupSummary, pickupTotals } from "@/lib/afhalen";
import { EVENTS, meldConversie } from "@/lib/gtm";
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
    als hij de rest bij de afhaling afrekent. Uit `pickupTotals`, dezelfde
    functie die `api/afhaal-checkout.ts` gebruikt. Het voordeel van online
    betalen stond hier als tweede bedrag; dat hoort bij de betaalstap in de
    funnel, niet bij een overzicht van de huur.
  */
  /*
    De winkelwagen is om te verkopen: toestellen, periode en huurprijs. Afhalen
    of leveren, en dus het transport, komt pas in de funnel erna — de
    klant hoeft hier niets te beslissen dat met de huur zelf niets te maken heeft.
  */
  const excl = useKlant() === "bedrijf";
  const zonderKorting = pickupTotals(summary.net, "afhaling");

  const langhuur = Math.round(langhuurVoor(summary.lines, wagen.days) * 100);
  const periodeLabel =
    PICKUP_PERIODS.find(([d]) => d === wagen.days)?.[1] ?? (wagen.days === 1 ? "1 dag" : `${wagen.days} dagen`);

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

  /*
    Valt de voorgevulde dag binnen de wachttijd, dan schuift de startdatum
    vanzelf op naar de eerstvolgende vrije dag (17-12-2026, op vraag).
    Hiervoor stond daar een waarschuwing en bleef "Verder boeken" grijs: de
    klant kwam binnen op een dode knop met een melding over een dag die hij
    zelf niet gekozen had. De volle dagen blijven uitgeschakeld in de agenda,
    dus niemand kan er alsnog een kiezen -- hij begint er alleen niet meer op.
  */
  useEffect(() => {
    if (voorstel) zet({ date: voorstel });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voorstel]);

  return (
    <div className="v3c as">
      <PageMeta {...SEO.verhuurAfhalenWinkelwagen} />
      <V3Header darkUntil=".as-hero" />
      {/* Geen stappenbalk en geen label: op de winkelwagen leidde dat af van wat er
          gekozen moet worden. */}
      <AfhaalHero compact titel="Uw winkelwagen">
        <p className="sub">Controleer uw toestellen en kies wanneer u huurt.</p>
      </AfhaalHero>

      <main className="page">
        <div className="wrap">

          <div className="two">
            <div>
              <section className="blk" aria-labelledby="periode-titel">
                <h2 id="periode-titel">Wanneer wilt u huren?</h2>
                <p className="bs">Kies zelf van wanneer tot wanneer; hoe langer u huurt, hoe lager de prijs per week.</p>
                <AfhaalAgenda
                  start={start}
                  days={wagen.days}
                  min={minDate}
                  blocked={blocked}
                  onStart={(iso) => zet({ date: iso })}
                  onDays={(dagen) => zet({ days: dagen })}
                />
                {checkingDates && <p className="hint">Beschikbaarheid nakijken…</p>}
                {/*
                  Alleen nog de uitzondering waar niets te schuiven valt. Een
                  stille pagina met een dode knop laat de klant raden; een
                  melding over een dag die vanzelf opschuift is ruis.
                */}
                {startVol && !voorstel && (
                  <div className="warn" role="status">
                    <b>De komende weken is er niets vrij.</b> Bel ons op 03 689 90 65.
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
                          {/*
                            `toestelLabel` en niet `product.name`: dat laatste is
                            de typecode uit het portaal ("Ontvochtiger TTK 650 S"),
                            terwijl de catalogus waar de klant net vandaan komt
                            "Ultimate" zegt. Twee namen voor dezelfde machine in
                            twee opeenvolgende stappen. Zie `toestelLabel` in
                            navigation.ts.
                          */}
                          <b>{toestelLabel(line.product.key)}</b>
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
                            de weekprijs voor die periode; de periode zelf staat in de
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
              </section>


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
                  <b>− {euro(excl ? summary.longStay : inclBtw(summary.longStay))}</b>
                </div>
              )}

              <div className="tot">
                <span>Totale huurprijs {excl ? "excl." : "incl."} btw</span>
                <b>{euro(excl ? zonderKorting.net : zonderKorting.gross)}</b>
              </div>
              {/*
                De onlinekorting stond hier als tweede bedrag naast het totaal.
                Betalen gebeurt pas in de funnel, en twee totalen in één
                overzicht laten de klant raden welk bedrag nu geldt.
              */}
              <button
                type="button"
                className="btn full"
                disabled={summary.units === 0 || startVol}
                onClick={() => navigate(AFHAAL.boeking)}
              >
                Verder boeken
              </button>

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
      /* Een bewaarde wagen is een lead: e-mailadres plus een concrete selectie. */
      if (response.ok) {
        meldConversie(EVENTS.vraag, { bron: "winkelwagen-bewaren", wat: selectie, dagen: days }, { email: mail });
      }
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
