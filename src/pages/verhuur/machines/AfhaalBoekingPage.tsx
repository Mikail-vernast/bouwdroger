import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckoutElementsProvider } from "@stripe/react-stripe-js/checkout";
import type { Stripe as StripeJs } from "@stripe/stripe-js";
import PageMeta from "@/components/PageMeta";
import BoekingBetaalformulier from "@/components/verhuur/BoekingBetaalformulier";
import { CheckIcon, PinIcon } from "@/components/home-v3/icons";
import { Stappen } from "@/components/afhalen/delen";
import { WijzeKeuze } from "@/components/afhalen/WijzeKeuze";
import { AFHAAL, BETAAL_KEY as STORAGE_KEY, euro, inclBtw, wagenTransport, wijzeTekst } from "@/components/afhalen/afhaal";
import { PICKUP_PERIODS, PICKUP_SLOTS } from "@/data/afhalen";
import { SEO } from "@/data/seo";
import {
  earliestPickupDate,
  langhuurKorting,
  lijnPrijs,
  maxPumps,
  parseSelection,
  pickupExtraRegels,
  pickupSummary,
  pickupTotals,
  type PickupPayment,
} from "@/lib/afhalen";
import { EXTRAS, PUMP } from "@/data/verhuur";
import { useKlant } from "@/i18n/useTaal";
import { bookingFingerprint, DEPOSIT_GROSS, ONLINE_DISCOUNT } from "@/lib/booking";
import { EVENTS, meldConversie, push as pushDataLaag } from "@/lib/gtm";
import { isValidEmail, isValidPhone, maskEmail, maskPhone } from "@/lib/inputMask";
import { STRIPE_APPEARANCE } from "@/lib/stripeAppearance";
import { herkomstVoorCheckout } from "@/lib/herkomstBrowser";
import { firstFreeDate, usePickupAvailability } from "@/hooks/usePickupAvailability";
import { useAfhaalWagen, wagenSelectie } from "@/hooks/useAfhaalWagen";
import "@/styles/v3-content.css";
import "@/styles/afhaalshop.css";
import "@/styles/verhuur-betaling.css";

/**
 * De boeking van de afhaalwebshop: afhaalmoment, gegevens, betaling.
 *
 * De logica is die van de vroegere afhaalpagina — dezelfde
 * beschikbaarheidscontrole, dezelfde `api/afhaal-checkout.ts`, hetzelfde
 * Stripe-formulier — maar in drie stappen na elkaar in plaats van één lange
 * pagina. De toestellen en de periode komen uit de winkelwagen; hier staat
 * bewust geen productkeuze meer.
 *
 * Sinds "Machines huren" (12-2026) zijn er twee funnels: afhalen vraagt een
 * tijdsblok, leveren een leveradres. De transportprijs volgt die postcode en
 * wordt server-side opnieuw berekend (`losseLevering`).
 */

const longDate = (d: Date) =>
  d.toLocaleDateString("nl-BE", { weekday: "long", day: "numeric", month: "long" });


interface StoredPickup {
  sessionId: string;
  email: string;
}

function readStored(): StoredPickup | null {
  if (typeof sessionStorage === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredPickup) : null;
  } catch {
    return null;
  }
}

function writeStored(value: StoredPickup): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Privémodus zonder sessionStorage: de betaling kan gewoon doorgaan.
  }
}

interface Missing {
  field: string;
  text: string;
}

/*
  Vijf stappen in plaats van drie. "Afhalen of leveren" stelde er twee tegelijk
  -- de keuze én het adres of het tijdslot -- en de klant vulde zijn leveradres
  in voor hij wist wat het transport kostte. Nu: kiezen, wie u bent, waar of
  wanneer, wat u erbij wilt, betalen.
*/
type Stap = "wijze" | "gegevens" | "moment" | "extras" | "betaling";

const AfhaalBoekingPage = () => {
  const navigate = useNavigate();
  const { wagen, zet } = useAfhaalWagen();
  const [stap, setStap] = useState<Stap>("wijze");

  const selection = wagenSelectie(wagen);
  const days = wagen.days;
  const summary = useMemo(
    () => pickupSummary(parseSelection(selection), days, wagen.extras),
    [selection, days, wagen.extras],
  );

  /* Zelfde btw-weergave als de winkel: de klantkeuze van de hele site. */
  const excl = useKlant() === "bedrijf";
  const prijs = (net: number) => (excl ? net : inclBtw(net));

  /*
    De extra's van de vierde stap. Eén condenspomp per bouwdroger is het
    plafond -- een ventilator vangt geen condenswater op -- en `pickupSummary`
    kapt er zelf nog eens op af, zodat een oude wagen uit localStorage geen
    pomp kan meesmokkelen voor een toestel dat er niet meer in zit.
  */
  const maxPompen = useMemo(() => maxPumps(parseSelection(selection)), [selection]);
  const pompen = Math.min(wagen.extras.pumps, maxPompen);
  const zetPompen = (n: number) =>
    zet({ extras: { ...wagen.extras, pumps: Math.max(0, Math.min(n, maxPompen)) } });
  const wisselExtra = (k: string) =>
    zet({
      extras: {
        ...wagen.extras,
        keuzes: wagen.extras.keuzes.includes(k)
          ? wagen.extras.keuzes.filter((x) => x !== k)
          : [...wagen.extras.keuzes, k],
      },
    });
  /* Wat één extra kost voor deze periode, in de weergave van de klant. */
  const prijsVanExtra = (k: string) => {
    const alles = pickupExtraRegels(
      { pumps: k === "pomp" ? Math.max(1, pompen) : 0, keuzes: k === "pomp" ? [] : [k] },
      parseSelection(selection),
      days,
    );
    return prijs(alles.reduce((sum, r) => sum + r.net, 0));
  };

  /*
    De wagen staat in localStorage en is bij de eerste render (hydratatie)
    nog leeg. Pas na mount weten we of er echt niets in ligt; dan hoort de
    bezoeker niet op een boekingspagina zonder toestellen te staan.
  */
  const [gemount, setGemount] = useState(false);
  useEffect(() => setGemount(true), []);
  useEffect(() => {
    if (gemount && summary.units === 0) navigate(AFHAAL.wagen, { replace: true });
  }, [gemount, summary.units, navigate]);

  const leveren = wagen.wijze === "leveren";
  const woord = wijzeTekst(wagen.wijze);
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const lever = wagenTransport(wagen.wijze, wagen.land, wagen.postcode);
  const transport = leveren && lever && lever.transport !== null ? lever.transport : 0;

  const [customerType, setCustomerType] = useState<"part" | "pro">("part");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mail, setMail] = useState("");
  const [address, setAddress] = useState("");
  const [company, setCompany] = useState("");
  const [vat, setVat] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    // De opmerking die al klaarstond (bv. de condenspomp), één keer na mount.
    if (wagen.note) setNote((huidig) => huidig || wagen.note);
  }, [wagen.note]);
  const [agreed, setAgreed] = useState(false);
  const [payment, setPayment] = useState<PickupPayment>("online");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showMissing, setShowMissing] = useState(false);

  const [session, setSession] = useState<{ id: string; clientSecret: string; fingerprint: string } | null>(null);
  const [stripeJs, setStripeJs] = useState<Promise<StripeJs | null> | null>(null);
  const [payOpen, setPayOpen] = useState(false);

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
  const date = wagen.date && minDate && wagen.date >= minDate ? wagen.date : minDate;
  const slot = wagen.slot;

  const { blocked, horizonDays, loading: checkingDates } = usePickupAvailability(selection, days);
  const dateBlocked = Boolean(date) && blocked.includes(date);
  const suggestion = dateBlocked ? firstFreeDate(date, blocked, horizonDays) : null;

  const totals = useMemo(
    () => pickupTotals(summary.net, payment, transport, !leveren && payment === "afhaling"),
    [summary.net, payment, transport, leveren],
  );
  const onlineGross = pickupTotals(summary.net, "online", transport).gross;
  const fullGross = pickupTotals(summary.net, "afhaling", transport).gross;
  const savings = Math.round((fullGross - onlineGross) * 100) / 100;
  /*
    Bij een afhaling staat er niets vooruit: er rijdt niemand, dus er is geen
    rit die voorgefinancierd moet worden en de klant rekent aan de balie af.
    `gratisMogelijk` bepaalt wat er op de kaart staat -- dat hangt van de
    leverwijze af, niet van wat er op dat moment aangevinkt is --,
    `gratisReservatie` bepaalt welke weg de knop neemt. Stripe kan geen sessie
    van € 0 maken, dus die boeking gaat langs `api/order.ts`: dezelfde weg als
    de oude afhaalpagina, met dezelfde controle op beschikbaarheid en dezelfde
    mails.
  */
  const gratisMogelijk = !leveren;
  const gratisReservatie = gratisMogelijk && payment === "afhaling";

  const periode = useMemo(() => {
    if (!date) return null;
    const start = new Date(`${date}T00:00:00`);
    if (Number.isNaN(start.getTime())) return null;
    const end = new Date(start);
    end.setDate(end.getDate() + days);
    return { start, end };
  }, [date, days]);

  const periodeLabel =
    PICKUP_PERIODS.find(([d]) => d === days)?.[1] ?? (days === 1 ? "1 dag" : `${days} dagen`);

  const missingWijze: Missing[] = [];
  if (!wagen.wijze) missingWijze.push({ field: "wijzeTitel", text: "Kies afhalen of leveren." });

  const missingMoment: Missing[] = [];
  if (!date) missingMoment.push({ field: "aDate", text: `Kies een ${woord.start.toLowerCase()}.` });
  if (leveren) {
    if (!street.trim()) missingMoment.push({ field: "lStraat", text: "Vul straat en huisnummer in." });
    if (!lever?.zone) missingMoment.push({ field: "lPostcode", text: "Vul een geldige postcode in." });
    else if (lever.transport === null)
      missingMoment.push({ field: "lPostcode", text: "Voor deze postcode maken we een prijs op maat: bel 03 689 90 65." });
    if (!city.trim()) missingMoment.push({ field: "lGemeente", text: "Vul de gemeente in." });
  }
  if (dateBlocked) missingMoment.push({ field: "aDate", text: "Op die datum zijn deze toestellen niet vrij." });

  const missingGegevens: Missing[] = [];
  if (!name.trim()) missingGegevens.push({ field: "cNaam", text: "Vul uw naam in." });
  if (!isValidPhone(phone)) missingGegevens.push({ field: "cTel", text: "Vul een geldig telefoonnummer in." });
  if (!isValidEmail(mail)) missingGegevens.push({ field: "cMail", text: "Vul een geldig e-mailadres in." });
  if (!leveren && !address.trim()) missingGegevens.push({ field: "cAdres", text: "Vul uw facturatieadres in." });
  if (customerType === "pro" && !company.trim()) missingGegevens.push({ field: "cFirma", text: "Vul uw bedrijfsnaam in." });
  if (customerType === "pro" && !vat.trim()) missingGegevens.push({ field: "cBtw", text: "Vul uw btw-nummer in." });

  const missingBetaling: Missing[] = [];
  if (!agreed) missingBetaling.push({ field: "cAkkoord", text: "Bevestig de huurvoorwaarden." });

  const huidigeMissing =
    stap === "wijze"
      ? missingWijze
      : stap === "gegevens"
        ? missingGegevens
        : stap === "moment"
          ? missingMoment
          : stap === "extras"
            ? []
            : missingBetaling;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setShowMissing(false);
  }, [stap, payOpen]);

  // Stripe.js alvast binnenhalen: zie de uitleg in de vroegere afhaalpagina.
  useEffect(() => {
    if (stap === "betaling") void import("@stripe/stripe-js");
  }, [stap]);

  /*
    Opnieuw geladen terwijl er nog een betaalpoging openstond: de toestellen
    die daarvoor apart lagen horen terug in de pot.
  */
  useEffect(() => {
    const stale = readStored();
    if (!stale?.sessionId || !stale.email) return;
    void fetch("/api/booking-release", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ sessionId: stale.sessionId, email: stale.email }),
    }).catch(() => {
      // Lukt het niet, dan verloopt de hold binnen het half uur vanzelf.
    });
  }, []);

  const toonOntbrekend = (lijst: Missing[]) => {
    setShowMissing(true);
    const target = document.getElementById(lijst[0].field);
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (target instanceof HTMLInputElement) target.focus();
  };

  const verder = (volgende: Stap) => {
    if (huidigeMissing.length > 0) return toonOntbrekend(huidigeMissing);
    setStap(volgende);
  };

  const reserve = async () => {
    if (busy) return;
    const alles = [...missingWijze, ...missingGegevens, ...missingMoment, ...missingBetaling];
    if (alles.length > 0) {
      if (missingWijze.length) return setStap("wijze");
      if (missingGegevens.length) return setStap("gegevens");
      if (missingMoment.length) return setStap("moment");
      return toonOntbrekend(missingBetaling);
    }

    setBusy(true);
    setError(null);

    const order: Record<string, string | number | { pumps: number; keuzes: string[] }> = {
      lines: selection,
      days,
      /*
        De extra's gaan mee als voorkeur. `afhaalOrder` zuivert ze en
        `pickupSummary` rekent ze opnieuw uit -- wat hier meegestuurd wordt
        bepaalt dus wat er gevraagd is, niet wat het kost.
      */
      extras: { pumps: pompen, keuzes: wagen.extras.keuzes },
      date,
      slot,
      customer_type: customerType === "pro" ? "zakelijk" : "particulier",
      name: name.trim(),
      phone,
      email: mail,
      // Bij een levering is het leveradres ook het facturatieadres, tenzij de
      // klant er een opmerking over maakt.
      address: leveren ? `${street.trim()}, ${wagen.postcode.trim()} ${city.trim()}` : address.trim(),
      ...(leveren
        ? { street: street.trim(), postcode: wagen.postcode.trim(), city: city.trim(), land: wagen.land }
        : {}),
      company_name: company.trim(),
      vat_number: vat.trim(),
      notes: note.trim(),
    };
    /*
      Gratis reserveren bij een afhaling: geen Stripe-sessie, want € 0 bestaat
      daar niet. De order gaat langs `api/order.ts` met `kind: "afhaal"` --
      dezelfde weg als de oude afhaalpagina, inclusief de controle op
      beschikbaarheid, de push naar het portaal en de afhaalmails. Daarna
      meteen naar de bevestiging.
    */
    if (gratisReservatie) {
      try {
        const response = await fetch("/api/order", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ kind: "afhaal", data: order }),
        });
        const result = (await response.json().catch(() => ({}))) as {
          reference?: string;
          error?: string;
        };
        if (!response.ok) {
          setError(
            result.error ??
              "Uw reservatie kon niet doorgegeven worden. Probeer het opnieuw of bel ons op 03 689 90 65.",
          );
          return;
        }
        /*
          Een gratis reservatie (€ 0, dus geen Stripe-sessie) is wél een
          reservatie, maar geen omzet: ze gaat als `boeking_aangevraagd` en niet
          als `machines_betaald`, zodat ze de conversiewaarde van een campagne
          op omzet niet met nullen verdunt.
        */
        meldConversie(
          EVENTS.boekingAangevraagd,
          { bron: "machines-gratis", transactie_id: result.reference ?? null, wijze: wagen.wijze || null },
          { email: mail, telefoon: phone, naam: name, postcode: wagen.postcode, land: wagen.land },
        );
        navigate(`${AFHAAL.bevestiging}?ref=${encodeURIComponent(result.reference ?? "")}&gratis=1`);
        return;
      } finally {
        setBusy(false);
      }
    }

    // De betaalwijze zit mee in de vingerafdruk: wie wisselt, krijgt een
    // nieuwe sessie met het juiste bedrag in plaats van de vorige.
    const fingerprint = bookingFingerprint({ ...order, payment, wijze: wagen.wijze });

    // Niets gewijzigd: terug naar het formulier dat er al staat, geen tweede hold.
    if (session?.clientSecret && session.fingerprint === fingerprint && stripeJs) {
      setBusy(false);
      setPayOpen(true);
      return;
    }

    try {
      const response = await fetch("/api/afhaal-checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // `herkomst` zoals bij `/api/checkout`: niet in de vingerafdruk. Geen
        // `taal`: de webshop is (nog) alleen Nederlands, en zonder `taal`
        // rekent de route in het Nederlands.
        body: JSON.stringify({
          data: order,
          payment,
          wijze: wagen.wijze,
          previousSessionId: session?.id,
          herkomst: herkomstVoorCheckout(),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        clientSecret?: string;
        sessionId?: string;
        publishableKey?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(
          result.error ??
            "Uw reservatie kon niet doorgegeven worden. Probeer het opnieuw of bel ons op 03 689 90 65.",
        );
        setSession((prev) => (prev ? { ...prev, clientSecret: "", fingerprint: "" } : null));
        return;
      }
      if (!result.clientSecret || !result.publishableKey || !result.sessionId) {
        setError("Betaling kon niet gestart worden. Probeer het opnieuw of bel ons op 03 689 90 65.");
        return;
      }
      const { loadStripe } = await import("@stripe/stripe-js");
      setStripeJs(loadStripe(result.publishableKey));
      setSession({ id: result.sessionId, clientSecret: result.clientSecret, fingerprint });
      writeStored({ sessionId: result.sessionId, email: mail });
      /*
        Het betaalformulier staat op het scherm: vanaf hier kan Google Ads zien
        hoeveel van de bezoekers die zo ver komen ook effectief betalen. Geen
        conversie, dus geen bedrag — de omzet hangt aan `machines_betaald` op
        de bevestiging.
      */
      pushDataLaag(EVENTS.afrekenen, { bron: "machines", wijze: wagen.wijze || undefined });
      setPayOpen(true);
    } catch {
      setError("Uw reservatie kon niet verstuurd worden. Controleer uw verbinding of bel ons op 03 689 90 65.");
    } finally {
      setBusy(false);
    }
  };

  const fout = (field: string) =>
    showMissing && huidigeMissing.some((m) => m.field === field) ? true : undefined;

  return (
    <div className="v3c as">
      <PageMeta {...SEO.verhuurAfhalenBoeking} />
      {/*
        Vanaf hier is het een funnel: geen menu en geen footer, net als de
        pakketboeking (`.vb-kop` in VerhuurBoekingPage). Winkelen gebeurde op de
        vorige pagina's; wie hier staat, rondt af. Terug kan via de stappen.
      */}
      <header className="fun-kop">
        <img src="/vernast/logo-horizontal-black.webp" alt="Vernast" width={1600} height={268} decoding="async" />
      </header>

      <main className="page">
        <div className="wrap">
          {/*
            De zachte afbreekstreepjes (U+00AD) zijn er voor de gsm. Vijf
            stappen naast elkaar laten op 390 px zo'n 72 px per kolom over, en
            "Afhaalmoment" meet 79 px -- één woord dat niet kan breken, dus liep
            het over "Gegevens" en "Extra's" heen. Op een breed scherm is het
            streepje onzichtbaar.
          */}
          <Stappen
            huidig={
              stap === "wijze" ? 0 : stap === "gegevens" ? 1 : stap === "moment" ? 2 : stap === "extras" ? 3 : 4
            }
            labels={[
              "Afhalen of leveren",
              "Gegevens",
              leveren ? "Bezorg\u00ADadres" : "Afhaal\u00ADmoment",
              "Extra's",
              "Betaling",
            ]}
          />

          {/*
            Zonder besteloverzicht (alles behalve de betaalstap) staat de kaart
            gecentreerd onder de stappenbalk, zoals in de pakketboeking
            (`.mgrid.zonder-sum`). Met een vaste 380px-kolom ernaast die leeg
            bleef, hing de kaart links van een balk die wel het midden hield.
          */}
          <div className={`two${stap === "betaling" ? "" : " zonder-ovz"}`}>
            <div>
              {stap === "wijze" && (
                <section className="blk">
                  <WijzeKeuze compact metPostcode={false} />
                  {showMissing && missingWijze.length > 0 && (
                    <ul className="miss">
                      {missingWijze.map((m) => (
                        <li key={m.text}>{m.text}</li>
                      ))}
                    </ul>
                  )}
                  <div className="nav">
                    <Link className="btn ghost" to={AFHAAL.wagen}>
                      ← Winkelwagen
                    </Link>
                    {/*
                      Zolang er niets gekozen is, staat er geen "Verder": er
                      valt niets te bevestigen, en een knop die daar al
                      klaarstaat suggereert dat de vraag overgeslagen mag
                      worden.
                    */}
                    {wagen.wijze && (
                      <button className="btn" type="button" onClick={() => verder("gegevens")}>
                        Verder naar uw gegevens →
                      </button>
                    )}
                  </div>
                </section>
              )}

              {/*
                Waar of wanneer: het leveradres of het afhaalmoment. Stond als
                tweede helft op de keuzestap, waardoor die stap twee vragen
                tegelijk stelde en de klant zijn adres invulde voor hij wist
                wat het transport kostte. Nu een eigen stap, ná de gegevens.
              */}
              {stap === "moment" && (
                <section className="blk">
                  <h2>{leveren ? "Waar leveren we?" : "Hoe laat komt u uw toestellen halen?"}</h2>
                  <p className="bs">
                    {leveren
                      ? "De dagen koos u in de winkelwagen. Wij nemen vooraf contact op om het levermoment af te spreken."
                      : "De dagen koos u in de winkelwagen. Wij zetten uw bestelling klaar in het gekozen tijdsblok."}
                  </p>
                  {checkingDates && <p className="hint">Beschikbaarheid nakijken…</p>}
                  {dateBlocked && (
                    <div className="warn" id="aDateWarn" role="status">
                      <b>Op deze datum is uw selectie niet voor de hele periode vrij.</b>{" "}
                      {suggestion ? (
                        <>
                          De eerstvolgende vrije afhaaldatum is{" "}
                          <button type="button" onClick={() => zet({ date: suggestion })}>
                            {longDate(new Date(`${suggestion}T00:00:00`))}
                          </button>
                          . Uw winkelwagen blijft zoals hij is.
                        </>
                      ) : (
                        <>
                          De komende weken is er niets vrij.{" "}
                          <Link to={AFHAAL.wagen}>Pas uw winkelwagen aan</Link> of bel ons op 03 689 90 65.
                        </>
                      )}
                    </div>
                  )}

                  <div className="terug">
                    <div>
                      <small>{woord.startKort}</small>
                      <b>{periode ? longDate(periode.start) : ""}</b> ·{" "}
                      <Link to={AFHAAL.wagen}>wijzig</Link>
                    </div>
                    <div>
                      <small>
                        {woord.eindKort} · {periodeLabel}
                      </small>
                      <b>{periode ? longDate(periode.end) : ""}</b>
                    </div>
                  </div>

                  {leveren ? (
                    <>
                      <div className="frow" style={{ marginTop: 18 }}>
                        <div className="fld">
                          <label htmlFor="lStraat">Straat en huisnummer</label>
                          <input id="lStraat" type="text" autoComplete="address-line1" placeholder="Kerkstraat 12" value={street} aria-invalid={fout("lStraat")} onChange={(e) => setStreet(e.target.value)} />
                        </div>
                        <div className="fld">
                          <label htmlFor="lPostcode">Postcode</label>
                          <input id="lPostcode" type="text" inputMode="numeric" autoComplete="postal-code" value={wagen.postcode} aria-invalid={fout("lPostcode")} onChange={(e) => zet({ postcode: e.target.value })} />
                        </div>
                      </div>
                      <div className="frow">
                        <div className="fld">
                          <label htmlFor="lGemeente">Gemeente</label>
                          <input id="lGemeente" type="text" autoComplete="address-level2" value={city} aria-invalid={fout("lGemeente")} onChange={(e) => setCity(e.target.value)} />
                        </div>
                        <div className="fld">
                          <label htmlFor="lLand">Land</label>
                          <select id="lLand" value={wagen.land} onChange={(e) => zet({ land: e.target.value === "NL" ? "NL" : "BE" })}>
                            <option value="BE">België</option>
                            <option value="NL">Nederland</option>
                          </select>
                        </div>
                      </div>
                      <div className="adres">
                        <PinIcon size={17} />
                        <span>
                          {lever?.zone && lever.transport !== null ? (
                            <>
                              <b>Levering en ophaling: {euro(inclBtw(lever.transport))} incl. btw</b>
                              <br />
                              {lever.zone.postcode} ligt {lever.zone.zone.band} van ons magazijn.
                            </>
                          ) : lever?.zone ? (
                            <>
                              <b>Transport op maat</b>
                              <br />
                              {lever.zone.postcode} ligt {lever.zone.zone.band} van ons magazijn. Bel 03 689 90 65.
                            </>
                          ) : (
                            <b>Vul de postcode in; die bepaalt de transportprijs.</b>
                          )}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="fld" style={{ marginTop: 18 }}>
                        <label id="slotLabel">Tijdsblok</label>
                        <div className="slots" role="group" aria-labelledby="slotLabel">
                          {PICKUP_SLOTS.map((option) => (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={slot === option}
                              onClick={() => zet({ slot: option })}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="adres">
                        <PinIcon size={17} />
                        <span>
                          <b>Vernast-afhaalpunt</b>
                          <br />
                          Boomsesteenweg 12, Unit 11 · 2630 Aartselaar
                          <br />
                          Open op weekdagen van 7:30 tot 17:00.
                        </span>
                      </div>

                    </>
                  )}
                  {showMissing && missingMoment.length > 0 && (
                    <ul className="miss">
                      {missingMoment.map((m) => (
                        <li key={m.text}>{m.text}</li>
                      ))}
                    </ul>
                  )}
                  <div className="nav">
                    <button className="btn ghost" type="button" onClick={() => setStap("gegevens")}>
                      ← Terug
                    </button>
                    <button className="btn" type="button" onClick={() => verder("extras")}>
                      Verder naar de extra's →
                    </button>
                  </div>
                </section>
              )}


              {stap === "gegevens" && (
                <section className="blk">
                  <h2>Uw gegevens</h2>
                  <p className="bs">
                    {leveren
                      ? "Op naam van wie zetten we de bestelling en de factuur? Wij bellen dit nummer voor de levering."
                      : "Op naam van wie zetten we de reservatie en de factuur? Uw adres hebben we enkel voor de facturatie nodig."}
                  </p>
                  <div className="seg" role="group" aria-label="Klanttype">
                    <button type="button" aria-pressed={customerType === "part"} onClick={() => setCustomerType("part")}>
                      Particulier
                    </button>
                    <button type="button" aria-pressed={customerType === "pro"} onClick={() => setCustomerType("pro")}>
                      Professioneel
                    </button>
                  </div>
                  <div className="frow">
                    <div className="fld">
                      <label htmlFor="cNaam">Naam</label>
                      <input id="cNaam" type="text" autoComplete="name" placeholder="Voor- en achternaam" value={name} aria-invalid={fout("cNaam")} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className="fld">
                      <label htmlFor="cTel">Telefoon</label>
                      <input id="cTel" type="tel" inputMode="tel" autoComplete="tel" placeholder="0470 00 00 00" value={phone} aria-invalid={fout("cTel")} onChange={(e) => setPhone(maskPhone(e.target.value))} />
                    </div>
                  </div>
                  <div className="frow">
                    <div className="fld">
                      <label htmlFor="cMail">E-mail</label>
                      <input id="cMail" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} placeholder="naam@voorbeeld.be" value={mail} aria-invalid={fout("cMail")} onChange={(e) => setMail(maskEmail(e.target.value))} />
                    </div>
                    {!leveren && (
                      <div className="fld">
                        <label htmlFor="cAdres">Facturatieadres</label>
                        <input id="cAdres" type="text" autoComplete="street-address" placeholder="Straat, nr, gemeente" value={address} aria-invalid={fout("cAdres")} onChange={(e) => setAddress(e.target.value)} />
                      </div>
                    )}
                  </div>
                  {customerType === "pro" && (
                    <div className="frow">
                      <div className="fld">
                        <label htmlFor="cFirma">Bedrijfsnaam</label>
                        <input id="cFirma" type="text" placeholder="Uw firma bv" value={company} aria-invalid={fout("cFirma")} onChange={(e) => setCompany(e.target.value)} />
                      </div>
                      <div className="fld">
                        <label htmlFor="cBtw">Btw-nummer</label>
                        <input id="cBtw" type="text" placeholder="BE 0123.456.789" value={vat} aria-invalid={fout("cBtw")} onChange={(e) => setVat(e.target.value)} />
                      </div>
                    </div>
                  )}
                  <div className="fld" style={{ marginTop: 14 }}>
                    <label htmlFor="cNota">Opmerking (optioneel)</label>
                    <input id="cNota" type="text" placeholder="Bv. ik kom met een aanhangwagen, of: graag een condenspomp" value={note} onChange={(e) => setNote(e.target.value)} />
                  </div>

                  {showMissing && missingGegevens.length > 0 && (
                    <ul className="miss">
                      {missingGegevens.map((m) => (
                        <li key={m.field}>{m.text}</li>
                      ))}
                    </ul>
                  )}
                  <div className="nav">
                    <button className="btn ghost" type="button" onClick={() => setStap("wijze")}>
                      ← Afhalen of leveren
                    </button>
                    <button className="btn" type="button" onClick={() => verder("moment")}>
                      Verder naar {leveren ? "het bezorgadres" : "het afhaalmoment"} →
                    </button>
                  </div>
                </section>
              )}

              {/*
                Extra's, zoals bij de pakketboeking. De bedragen komen uit het
                portaal (`EXTRAS`, `PUMP`), nooit uit deze pagina -- een fiche
                die haar eigen bedrag uitschrijft wijkt af zodra het portaal
                iets anders publiceert. De vochtmeting staat er als
                "inbegrepen" en niet als keuze: ze zit altijd in de huur.
              */}
              {stap === "extras" && (
                <section className="blk">
                  <h2>Standaard inbegrepen &amp; extra zekerheid</h2>
                  <p className="bs">
                    Alles hieronder kan er los bij. U kunt deze stap ook gewoon overslaan.
                  </p>

                  <ul className="xtra">
                    <li>
                      <img src="/vernast/vochtmeting-thumb.webp" alt="" loading="lazy" />
                      <span className="xtra-tekst">
                        <b>Vochtmeting voor &amp; na</b>
                        <small>Wij meten bij het begin en bij het einde, zodat u zwart op wit weet wanneer het droog is.</small>
                      </span>
                      <span className="xtra-in">✓ Inbegrepen</span>
                    </li>

                    {maxPompen > 0 && (
                      <li>
                        <img src="/vernast/condenspomp-product-v2.webp" alt="" loading="lazy" />
                        <span className="xtra-tekst">
                          <b>Automatische waterafvoer</b>
                          <small>
                            De condenspomp voert het water continu af, zodat u de opvangbak nooit
                            hoeft te legen en het toestel ’s nachts doorloopt. Eén per bouwdroger.
                          </small>
                        </span>
                        <span className="xtra-prijs">
                          <b>{euro(prijsVanExtra("pomp"))}</b>
                          <small>{euro(prijs(PUMP.price))} per toestel per dag</small>
                        </span>
                        <span className="qty light">
                          <button
                            type="button"
                            aria-label="Eén condenspomp minder"
                            disabled={pompen <= 0}
                            onClick={() => zetPompen(pompen - 1)}
                          >
                            −
                          </button>
                          <output aria-live="polite">{pompen}</output>
                          <button
                            type="button"
                            aria-label="Eén condenspomp meer"
                            disabled={pompen >= maxPompen}
                            onClick={() => zetPompen(pompen + 1)}
                          >
                            +
                          </button>
                        </span>
                      </li>
                    )}

                    {EXTRAS.map((x) => {
                      const aan = wagen.extras.keuzes.includes(x.k);
                      return (
                        <li key={x.k}>
                          <img src={x.k === "rapport" ? "/vernast/vochtrapport-thumb.webp" : "/vernast/werfstroomkast-thumb.webp"} alt="" loading="lazy" />
                          <span className="xtra-tekst">
                            <b>{x.name}</b>
                            <small>{x.sub}</small>
                          </span>
                          <span className="xtra-prijs">
                            <b>{euro(prijsVanExtra(x.k))}</b>
                            <small>{x.unit}</small>
                          </span>
                          <button
                            type="button"
                            className={aan ? "btn add" : "btn info"}
                            aria-pressed={aan}
                            onClick={() => wisselExtra(x.k)}
                          >
                            {aan ? "Toegevoegd" : "Toevoegen"}
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="nav">
                    <button className="btn ghost" type="button" onClick={() => setStap("moment")}>
                      ← Terug
                    </button>
                    <button className="btn" type="button" onClick={() => verder("betaling")}>
                      Naar overzicht &amp; betaling →
                    </button>
                  </div>
                </section>
              )}

              {stap === "betaling" && !payOpen && (
                <section className="blk">
                  <h2>Overzicht &amp; betaling</h2>
                  <p className="bs">Controleer uw reservatie en kies hoe u betaalt.</p>
                  <div className="recap">
                    <div>
                      <small>{woord.startKort}</small>
                      {periode ? longDate(periode.start) : ""}
                      {leveren ? (
                        <>
                          <br />
                          {street}, {wagen.postcode} {city}
                        </>
                      ) : (
                        `, ${slot}`
                      )}
                      <br />
                      <button type="button" className="lnk" onClick={() => setStap("moment")}>
                        Wijzig
                      </button>
                    </div>
                    <div>
                      <small>Op naam van</small>
                      {name}
                      {customerType === "pro" && company ? `, ${company}` : ""}
                      <br />
                      {mail}
                      <br />
                      <button type="button" className="lnk" onClick={() => setStap("gegevens")}>
                        Wijzig
                      </button>
                    </div>
                  </div>

                  <div className="payopts" role="group" aria-label="Betaalwijze">
                    <button type="button" className="payopt" aria-pressed={payment === "online"} onClick={() => setPayment("online")}>
                      <span className="tag">{Math.round(ONLINE_DISCOUNT * 100)}% online voordeel</span>
                      <b>Volledig online betalen</b>
                      <span>Bancontact, kaart, Apple Pay of iDEAL. Uw factuur staat meteen in uw mailbox.</span>
                      <span className="amt">{euro(onlineGross)}</span>
                      {savings > 0 && <span>U bespaart {euro(savings)}</span>}
                    </button>
                    {/*
                      Bij een afhaling staat er niets vooruit: er rijdt niemand,
                      dus er is geen rit die voorgefinancierd moet worden, en de
                      klant rekent aan de balie af. Bij een levering blijft het
                      voorschot wél staan.
                    */}
                    <button type="button" className="payopt" aria-pressed={payment === "afhaling"} onClick={() => setPayment("afhaling")}>
                      <b>{gratisMogelijk ? "Gratis reserveren" : `Reserveren met ${euro(DEPOSIT_GROSS)}`}</b>
                      <span>
                        {gratisMogelijk
                          ? "U betaalt het volledige bedrag bij de afhaling in Aartselaar: Bancontact, kaart of cash. Wij zetten uw toestellen klaar."
                          : `U zet uw reservatie vast met ${euro(DEPOSIT_GROSS)}. Het saldo betaalt u bij de ${woord.saldoMoment} via QR-code: Bancontact, kaart of Apple Pay.`}
                      </span>
                      <span className="amt">
                        {gratisMogelijk ? "Niets vooruit" : `${euro(Math.min(DEPOSIT_GROSS, fullGross))} nu`}
                      </span>
                      <span>Totaal {euro(fullGross)}</span>
                    </button>
                  </div>

                  <label className="chk">
                    <input type="checkbox" id="cAkkoord" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                    <span>
                      Ik ga akkoord met de <Link to="/algemene-voorwaarden">huurvoorwaarden</Link> en
                      breng de toestellen proper en onbeschadigd terug.
                    </span>
                  </label>

                  {showMissing && missingBetaling.length > 0 && (
                    <ul className="miss">
                      {missingBetaling.map((m) => (
                        <li key={m.field}>{m.text}</li>
                      ))}
                    </ul>
                  )}
                  {error && <p className="perr">{error}</p>}
                  <div className="nav">
                    <button className="btn ghost" type="button" onClick={() => setStap("gegevens")}>
                      ← Gegevens
                    </button>
                    <button className="btn" type="button" disabled={busy} onClick={reserve}>
                      {busy
                        ? "Even geduld…"
                        : gratisReservatie
                          ? "Reservatie bevestigen"
                          : `Betalen, ${euro(totals.payableGross)}`}
                    </button>
                  </div>
                </section>
              )}

              {stap === "betaling" && payOpen && (
                <section className="blk">
                  <h2>{leveren ? "Betaal uw bestelling" : "Betaal uw afhaalreservatie"}</h2>
                  <p className="bs">
                    U betaalt <b>{euro(totals.payableGross)}</b>. De betaling loopt beveiligd via
                    Stripe, wij zien uw kaartgegevens nooit.
                    {totals.balance > 0 && (
                      <>
                        {" "}
                        Het saldo van <b>{euro(totals.balance)}</b> rekent u af bij de {woord.saldoMoment}.
                      </>
                    )}
                  </p>
                  <div className="paybox">
                    {session?.clientSecret && stripeJs && (
                      <CheckoutElementsProvider
                        key={session.clientSecret}
                        stripe={stripeJs}
                        options={{
                          clientSecret: session.clientSecret,
                          elementsOptions: { appearance: STRIPE_APPEARANCE },
                        }}
                      >
                        <BoekingBetaalformulier bedrag={euro(totals.payableGross)} />
                      </CheckoutElementsProvider>
                    )}
                  </div>
                  <p className="paynote">
                    <CheckIcon size={13} />
                    <span>
                      {leveren ? (
                        <>
                          Wij leveren op <b>{periode ? longDate(periode.start) : ""}</b> zodra de betaling bevestigd is.
                        </>
                      ) : (
                        <>
                          Uw toestellen liggen klaar op <b>{periode ? longDate(periode.start) : ""}</b> tussen{" "}
                          <b>{slot}</b> zodra de betaling bevestigd is.
                        </>
                      )}
                    </span>
                  </p>
                  {error && <p className="perr">{error}</p>}
                  <button className="btn ghost payback" type="button" onClick={() => setPayOpen(false)}>
                    Terug naar het overzicht
                  </button>
                </section>
              )}
            </div>

            {/*
              Het besteloverzicht hoort bij het afrekenen, niet bij elke vraag.
              Het stond naast elke stap en toonde daar al het eindbedrag met
              transport en onlinekorting -- terwijl de klant nog bezig was met
              zijn adres. Nu pas op de betaalstap, zoals de pakketboeking.
            */}
            {stap === "betaling" && (
            <aside className="ovz" aria-label="Uw bestelling">
              <h2>Uw bestelling</h2>
              {summary.lines.length > 0 && (
                <div className="thumbs">
                  {summary.lines.map((line) => (
                    <span key={line.product.key} title={line.product.name}>
                      <img src={line.product.image} alt={line.product.name} loading="lazy" />
                      {line.qty > 1 && <i>{line.qty}×</i>}
                    </span>
                  ))}
                </div>
              )}
              {summary.lines.map((line) => (
                <div className="row" key={line.product.key}>
                  <span>
                    {line.qty}× {line.product.short}
                  </span>
                  <b>{euro(lijnPrijs(line, days))}</b>
                </div>
              ))}
              <div className="row">
                <span>Huurperiode</span>
                <b>{periodeLabel}</b>
              </div>
              {periode && (
                <div className="row">
                  <span>{leveren ? "Levering → ophaling" : wagen.wijze ? "Afhalen → terug" : "Periode"}</span>
                  <b>
                    {periode.start.toLocaleDateString("nl-BE", { day: "numeric", month: "short" })} →{" "}
                    {periode.end.toLocaleDateString("nl-BE", { day: "numeric", month: "short" })}
                  </b>
                </div>
              )}
              {summary.longStay > 0 && (
                <div className="row ok">
                  <span>Langhuurkorting ({Math.round(langhuurKorting(days) * 100)}%)</span>
                  <b>− {euro(summary.longStay)}</b>
                </div>
              )}
              {/*
                De extra's apart op het overzicht. Ze zitten in het totaal, en
                een bedrag dat in het totaal zit maar nergens benoemd staat, is
                precies wat een klant doet bellen voor hij afrekent.
              */}
              {summary.extras.map((extra) => (
                <div className="row" key={extra.k}>
                  <span>{extra.label}</span>
                  <b>{euro(extra.net)}</b>
                </div>
              ))}
              {leveren && transport > 0 && (
                <div className="row">
                  <span>Levering en ophaling</span>
                  <b>{euro(transport)}</b>
                </div>
              )}
              {totals.discount > 0 && (
                <div className="row ok">
                  <span>Online betaalvoordeel ({Math.round(ONLINE_DISCOUNT * 100)}%)</span>
                  <b>− {euro(totals.discount)}</b>
                </div>
              )}
              <div className="row">
                <span>Btw 21%</span>
                <b>{euro(totals.vat)}</b>
              </div>
              <div className="tot">
                <span>Totaal incl. btw</span>
                <b>{euro(totals.gross)}</b>
              </div>
              {totals.balance > 0 && (
                <div className="row">
                  <span>Nu te betalen · saldo bij {woord.saldoMoment}</span>
                  <b>
                    {euro(totals.payableGross)} · {euro(totals.balance)}
                  </b>
                </div>
              )}
              <p className="nt">
                Bedragen per toestel excl. btw ·{" "}
                <Link className="edit" to={AFHAAL.wagen}>
                  Winkelwagen wijzigen
                </Link>
              </p>
            </aside>
            )}
          </div>
        </div>
      </main>

    </div>
  );
};

export default AfhaalBoekingPage;
