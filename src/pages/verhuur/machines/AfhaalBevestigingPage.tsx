import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import { CheckIcon } from "@/components/home-v3/icons";
import { AfhaalHero } from "@/components/afhalen/delen";
import { AFHAAL, BETAAL_KEY, euro } from "@/components/afhalen/afhaal";
import { SEO } from "@/data/seo";
import { useAfhaalWagen } from "@/hooks/useAfhaalWagen";
import { EVENTS, meldConversie } from "@/lib/gtm";
import "@/styles/v3-content.css";
import "@/styles/afhaalshop.css";

/**
 * De bevestiging van een afhaalreservatie — de `return_url` van
 * `api/afhaal-checkout.ts`.
 *
 * De betaling wordt hier niet geloofd op basis van de URL:
 * `/api/checkout-session` vraagt het aan Stripe zelf en zet meteen de order in
 * het portaal. Zonder die controle kon iemand dit scherm openen door zelf een
 * `session_id` in de adresbalk te zetten.
 *
 * Loopt de betaling mis (Bancontact afgebroken), dan blijft de winkelwagen
 * staan en kan de bezoeker vanuit de boeking opnieuw proberen.
 */
const AfhaalBevestigingPage = () => {
  const [searchParams] = useSearchParams();
  const { leeg } = useAfhaalWagen();
  const sessionId = searchParams.get("session_id");
  // De checkout zet de wijze mee in de return_url; de wagen is na betaling leeg.
  const leveren = searchParams.get("wijze") === "leveren";
  const [reference, setReference] = useState<string | null>(null);
  const [balanceDue, setBalanceDue] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(Boolean(sessionId));

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;
    fetch(`/api/checkout-session?id=${encodeURIComponent(sessionId)}`)
      .then((response) => response.json())
      .then((result: { paid?: boolean; reference?: string; order?: { balance?: number | null; totalExcl?: number | null } }) => {
        if (cancelled) return;
        if (result.paid && result.reference) {
          setReference(result.reference);
          setBalanceDue(Number(result.order?.balance) || 0);
          /*
            De conversie voor Google Ads, met de referentie als transactie-ID:
            deze pagina is een herlaadbare URL (`?session_id=`), en daarop
            ontdubbelt Google. `wijze` scheidt een afhaling van een losse
            levering, want in Ads zijn dat twee verschillende klanten.
            De waarde is excl. btw, zoals overal. Zie `src/lib/gtm.ts`.
          */
          meldConversie(EVENTS.machinesBetaald, {
            waarde: result.order?.totalExcl ?? null,
            transactie_id: result.reference,
            wijze: leveren ? "leveren" : "afhalen",
          });
          // Betaald: de wagen is besteld, en de hold hoeft niet meer vrij.
          leeg();
          try {
            sessionStorage.removeItem(BETAAL_KEY);
          } catch {
            // niets
          }
        } else {
          setError("Uw betaling is niet bevestigd. Uw winkelwagen staat nog klaar, u kunt opnieuw proberen.");
        }
      })
      .catch(() => {
        if (!cancelled) setError("We konden uw betaling niet nakijken. Bel ons gerust op 03 689 90 65.");
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, [sessionId, leeg, leveren]);

  return (
    <div className="v3c as">
      <PageMeta {...SEO.verhuurAfhalenBevestiging} />
      <V3Header darkUntil=".as-hero" />
      <AfhaalHero compact titel={leveren ? "Uw bestelling" : "Uw afhaalreservatie"} />
      <main className="page">
        <div className="wrap">
          <div className="done">
            {checking ? (
              <>
                <h2>Even geduld</h2>
                <p>We kijken uw betaling na bij Stripe en zetten uw reservatie klaar.</p>
              </>
            ) : reference ? (
              <>
                <div className="ic">
                  <CheckIcon size={30} />
                </div>
                <h2>{leveren ? "Uw levering staat vast" : "Uw afhaalreservatie staat vast"}</h2>
                <p>
                  Bedankt. U ontvangt zo een bevestiging per e-mail met alle details.
                  {balanceDue > 0 && (
                    <>
                      {" "}
                      Het saldo van <b>{euro(balanceDue)}</b> betaalt u bij de{" "}
                      {leveren ? "levering" : "afhaling"} via onze QR-code.
                    </>
                  )}
                </p>
                <div className="ref">
                  <span>Reservatienummer</span>
                  <b>{reference}</b>
                </div>
                {leveren ? (
                  <div className="blk instr">
                    <h2>Zo verloopt de levering</h2>
                    <ol>
                      <li>Wij nemen vooraf contact op om het levermoment af te spreken.</li>
                      <li>De chauffeur zet de machines af op het leveradres; vermeld uw reservatienummer.</li>
                      <li>Na de huurperiode halen wij ze op dezelfde plek weer op.</li>
                    </ol>
                  </div>
                ) : (
                <div className="blk instr">
                  <h2>Afhaalinstructies</h2>
                  <ol>
                    <li>
                      Kom op het gekozen moment naar <b>Boomsesteenweg 12, Unit 11, 2630 Aartselaar</b>{" "}
                      (vlak bij de A12, parking voor de deur).
                    </li>
                    <li>Vermeld uw reservatienummer. Wij hebben alles nagekeken voor u klaarstaan.</li>
                    <li>U krijgt korte uitleg over plaatsing en gebruik.</li>
                    <li>Breng de toestellen proper terug op de terugbrengdatum, op een weekdag tussen 7:30 en 17:00.</li>
                  </ol>
                </div>
                )}
              </>
            ) : (
              <>
                <h2>{sessionId ? "Betaling niet afgerond" : "Geen reservatie gevonden"}</h2>
                <p>{error ?? "Deze pagina toont de bevestiging na een betaling."}</p>
                <p style={{ marginTop: 22 }}>
                  <Link className="btn" to={sessionId ? AFHAAL.boeking : AFHAAL.shop}>
                    {sessionId ? "Opnieuw proberen" : "Naar de toestellen"}
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>
      </main>
      <V3Footer />
    </div>
  );
};

export default AfhaalBevestigingPage;
