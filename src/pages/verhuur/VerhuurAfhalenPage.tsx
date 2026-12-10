import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import { CheckIcon } from "@/components/home-v3/icons";
import { WijzeKeuze } from "@/components/afhalen/WijzeKeuze";
import { AfhaalHero, WagenBalk, WagenIcoon } from "@/components/afhalen/delen";
import { AFHAAL, euro, inclBtw, pompVraag } from "@/components/afhalen/afhaal";
import { PICKUP_GROUPS, PICKUP_PRODUCTS } from "@/data/afhalen";
import { TOESTEL_SLUG, toestelPad } from "@/data/verhuur";
import { SEO } from "@/data/seo";
import { normalizeDays, normalizeSlot, parseSelection, pickupSummary } from "@/lib/afhalen";
import { ONLINE_DISCOUNT } from "@/lib/booking";
import { breadcrumbSchema, offerCatalogSchema } from "@/lib/schema";
import { useAfhaalWagen, wagenSelectie } from "@/hooks/useAfhaalWagen";
import { bewaarVoorkeur, useKlant, useVoorkeur } from "@/i18n/useTaal";
import "@/styles/v3-content.css";
import "@/styles/afhaalshop.css";

/**
 * Machines huren — de productenpagina van de webshop voor losse machines.
 *
 * Tot 12-2026 heette dit "Bouwdrogers afhalen" op /verhuur/afhalen. Maar de
 * tweede knop op de homepage is dé ingang voor wie losse machines wil, en die
 * wil ze net zo goed geleverd krijgen. Dus vraagt deze pagina als eerste:
 * afhalen of leveren (`WijzeKeuze`). De rest van de webshop volgt die keuze.
 * Het oude adres verwijst permanent door (vercel.json).
 *
 * Dit was één lange formulierpagina: toestellen, datum, gegevens en betalen
 * onder elkaar, met bovenaan een rode hero die de toestellen onder de vouw
 * duwde. Wie enkel wilde kijken wat een bouwdroger kost, moest eerst langs een
 * formulier scrollen. Nu werkt afhalen als een webshop: deze pagina toont het
 * assortiment, de winkelwagen (`/verhuur/machines/winkelwagen`) bepaalt de
 * huurperiode, en pas `/verhuur/machines/boeking` vraagt een datum en gegevens.
 *
 * Bewust géén contactgegevens vooraf en géén automatische doorverwijzing na
 * "Toevoegen": wie vergelijkt, wil kunnen blijven kijken.
 *
 * De prijzen komen uit dezelfde gepubliceerde tarieven als de toestelpagina's
 * (`data/afhalen.ts`); hier staan ze incl. btw omdat afhalers overwegend
 * particulieren zijn. Wat er afgerekend wordt, rekent `api/afhaal-checkout.ts`
 * opnieuw uit.
 */


const ALLES = "Alles";

const VerhuurAfhalenPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { wagen, zet, stap } = useAfhaalWagen();
  const [cat, setCat] = useState(ALLES);

  /*
    Terug van Stripe op het oude adres: sessies die nog vóór deze webshop
    gestart zijn, keren met `?session_id` naar /verhuur/machines terug. De
    bevestiging staat nu op een eigen route.
  */
  useEffect(() => {
    if (searchParams.has("session_id")) {
      navigate(`${AFHAAL.bevestiging}?${searchParams.toString()}`, { replace: true });
    }
  }, [searchParams, navigate]);

  /*
    De toestelpagina en de condenspompfiche sturen hun keuze mee in de URL
    (`?d=ttk170:2&days=14&date=…&slot=…&pomp=1`). Die gaat in de winkelwagen
    — bovenop wat er al in lag — en de URL wordt daarna weer kaal, zodat een
    herlaad de toestellen niet nog eens toevoegt.
  */
  useEffect(() => {
    const d = searchParams.get("d");
    const pomp = pompVraag(searchParams.get("pomp"));
    const days = searchParams.get("days");
    const date = searchParams.get("date");
    const slot = searchParams.get("slot");
    if (!d && !pomp && !days && !date && !slot) return;
    if (searchParams.has("session_id")) return;

    const qty = { ...wagen.qty };
    for (const line of parseSelection(d)) qty[line.product.key] = line.qty;
    zet({
      qty,
      ...(days ? { days: normalizeDays(days) } : {}),
      ...(date ? { date } : {}),
      ...(slot ? { slot: normalizeSlot(slot) } : {}),
      ...(pomp ? { note: pomp } : {}),
    });
    navigate(AFHAAL.shop, { replace: true });
    // Eén keer per binnenkomende URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const summary = useMemo(
    () => pickupSummary(parseSelection(wagenSelectie(wagen)), wagen.days),
    [wagen],
  );
  /*
    Incl. of excl. btw, naar keuze bovenaan. Dezelfde klantkeuze als
    "Particulier · Bedrijf" in de header en de schakelaar op de homepage
    (`useKlant`): één voorkeur voor de hele site, niet een tweede ernaast.
  */
  const klant = useKlant();
  const voorkeur = useVoorkeur();
  const excl = klant === "bedrijf";
  const kiesBtw = (k: "particulier" | "bedrijf") =>
    bewaarVoorkeur({ taal: voorkeur?.taal ?? "nl", land: voorkeur?.land ?? "BE", klant: k });
  const prijs = (net: number) => (excl ? net : inclBtw(net));
  const btwLabel = excl ? "Exclusief btw" : "Inclusief btw";
  const perDag = useMemo(
    () => summary.lines.reduce((sum, l) => sum + l.product.day * l.qty, 0),
    [summary.lines],
  );

  const zichtbaar = cat === ALLES ? PICKUP_PRODUCTS : PICKUP_PRODUCTS.filter((p) => p.group === cat);

  return (
    <div className="v3c as">
      <PageMeta
        {...SEO.verhuurAfhalen}
        jsonLd={[
          offerCatalogSchema(
            "Huurprijzen losse machines, afhalen of leveren",
            PICKUP_PRODUCTS.map((product) => ({
              name: product.name,
              description: product.sub,
              path: "/verhuur/machines",
              pricePerDay: product.day,
            })),
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Machines huren", path: "/verhuur/machines" },
          ]),
        ]}
      />
      <V3Header darkUntil=".as-hero" />

      <AfhaalHero titel="Machines huren">
        <p className="sub">
          Losse bouwdrogers, ventilatoren en kachels per week. Zelf afhalen in Aartselaar of laten
          leveren.
        </p>
        <ul className="usps">
          <li>
            <CheckIcon size={15} /> Klaar vanaf de volgende werkdag
          </li>
          <li>
            <CheckIcon size={15} /> Afhalen of leveren
          </li>
          <li>
            <CheckIcon size={15} /> Langhuurkorting vanaf vier weken
          </li>
          <li>
            <CheckIcon size={15} /> {Math.round(ONLINE_DISCOUNT * 100)}% korting bij online betalen
          </li>
        </ul>
      </AfhaalHero>

      <div className="wrap">
        <WijzeKeuze />

        <div className="cats-rij">
        <div className="btw-knop" role="group" aria-label="Prijzen tonen">
          <button type="button" aria-pressed={!excl} onClick={() => kiesBtw("particulier")}>
            Incl. btw
          </button>
          <button type="button" aria-pressed={excl} onClick={() => kiesBtw("bedrijf")}>
            Excl. btw
          </button>
        </div>
        <div className="cats" role="group" aria-label="Filter op categorie">
          {[ALLES, ...PICKUP_GROUPS].map((groep) => (
            <button
              key={groep}
              type="button"
              aria-pressed={cat === groep}
              onClick={() => setCat(groep)}
            >
              {groep}
              <span>
                {groep === ALLES
                  ? PICKUP_PRODUCTS.length
                  : PICKUP_PRODUCTS.filter((p) => p.group === groep).length}
              </span>
            </button>
          ))}
        </div>

        </div>

        <div className="shop">
          <div className="grid">
            {zichtbaar.map((product) => {
              const aantal = wagen.qty[product.key] ?? 0;
              return (
                <article className={`card${aantal > 0 ? " has" : ""}`} key={product.key}>
                  {/*
                    Opgebouwd zoals de toestelkaart van de homepage
                    (`ToestelKaart`): ingezette, afgeronde foto met de
                    toepassing als pil, korte naam en specificaties als chips.
                    Geen omschrijving en geen uitklapblok meer — de prijs per
                    dag, week en maand is wat een afhaler vergelijkt.
                  */}
                  <div className="ph">
                    <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
                    {product.badge && <span className="tag">{product.badge}</span>}
                    {aantal > 0 && <span className="badge">{aantal} in wagen</span>}
                  </div>
                  <div className="bd">
                    <h3>
                      {TOESTEL_SLUG[product.key] ? (
                        <Link to={toestelPad(product.key)}>{product.short}</Link>
                      ) : (
                        product.short
                      )}
                    </h3>
                    <div className="chips">
                      {product.specs.slice(0, 2).map((spec, i) => (
                        <span className={i === 0 && product.kind === "droger" ? "chip water" : "chip"} key={spec}>
                          {spec}
                        </span>
                      ))}
                    </div>
                    <dl className="prijzen" aria-label={`Huurprijs ${product.short}, ${excl ? "excl." : "incl."} btw`}>
                      <div>
                        <dt>Dag</dt>
                        <dd>{euro(prijs(product.day))}</dd>
                      </div>
                      <div>
                        <dt>Week</dt>
                        <dd>{euro(prijs(pickupSummary([{ product, qty: 1 }], 7).net))}</dd>
                      </div>
                      <div>
                        {/* Vier weken: daar begint de langhuurkorting, en die
                            zit al in dit bedrag. */}
                        <dt>Maand</dt>
                        <dd>{euro(prijs(pickupSummary([{ product, qty: 1 }], 28).net))}</dd>
                      </div>
                    </dl>
                    <div className="ft">
                      {product.max === 0 ? (
                        <span className="uit">Tijdelijk niet beschikbaar</span>
                      ) : aantal === 0 ? (
                        <button type="button" className="btn add" onClick={() => stap(product.key, 1)}>
                          + Toevoegen
                        </button>
                      ) : (
                        <span className="qty">
                          <button
                            type="button"
                            aria-label={`Eén ${product.short} minder`}
                            onClick={() => stap(product.key, -1)}
                          >
                            −
                          </button>
                          <output aria-live="polite">{aantal}</output>
                          <button
                            type="button"
                            aria-label={`Eén ${product.short} meer`}
                            disabled={aantal >= product.max}
                            title={aantal >= product.max ? `Wij hebben er ${product.max}, bel ons voor meer` : undefined}
                            onClick={() => stap(product.key, 1)}
                          >
                            +
                          </button>
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="mini" aria-label="Winkelwagen">
            <h2>
              <WagenIcoon /> Winkelwagen <span className="cnt">{summary.units}</span>
            </h2>
            {summary.units === 0 ? (
              <p className="leeg">
                Nog leeg. Voeg toestellen toe, de huurperiode kiest u in de volgende stap.
              </p>
            ) : (
              <>
                <ul>
                  {summary.lines.map((line) => (
                    <li key={line.product.key}>
                      <img src={line.product.image} alt="" loading="lazy" />
                      <span>
                        <b>{line.product.short}</b>
                        <small>{euro(prijs(line.product.day))} / dag</small>
                      </span>
                      <span>{line.qty}×</span>
                    </li>
                  ))}
                </ul>
                <div className="tot">
                  <span>
                    {summary.units} toestel{summary.units === 1 ? "" : "len"}
                    <small>{btwLabel}</small>
                  </span>
                  <b>{euro(prijs(perDag))} / dag</b>
                </div>
              </>
            )}
            {summary.units > 0 ? (
              <Link className="btn full" to={AFHAAL.wagen}>
                Naar winkelwagen
              </Link>
            ) : (
              <button className="btn full" type="button" disabled>
                Naar winkelwagen
              </button>
            )}
          </aside>
        </div>

        <section className="info" aria-label="Praktisch">
          <div>
            <h2>Zelf afhalen?</h2>
            Vernast Bouwdrogers, Boomsesteenweg 12, Unit 11, 2630 Aartselaar. Vlak bij de A12, met
            parking voor de deur. U krijgt bij afhaling korte uitleg over plaatsing en gebruik.
          </div>
          <div>
            <h2>Laten leveren?</h2>
            Wij brengen de machines op de dag die u kiest en halen ze na de huurperiode weer op. De
            transportprijs hangt af van uw postcode en staat in de winkelwagen.
          </div>
          <div>
            <h2>Wanneer?</h2>
            Op weekdagen tussen 7:30 en 17:00. Reserveer minstens een werkdag op voorhand, dan staat
            alles nagekeken voor u klaar.
          </div>
          <div>
            <h2>Condenspomp nodig?</h2>
            Vraag ze mee bij uw reservatie, dan leggen wij er een klaar.{" "}
            <Link to="/verhuur/toebehoren/condenspomp">Wat doet een condenspomp?</Link>
          </div>
        </section>
      </div>

      <WagenBalk units={summary.units} perDag={prijs(perDag)} btwLabel={btwLabel} />
      <V3Footer />
    </div>
  );
};

export default VerhuurAfhalenPage;
