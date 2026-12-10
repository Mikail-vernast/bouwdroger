import { PinIcon } from "@/components/home-v3/icons";
import { useAfhaalWagen } from "@/hooks/useAfhaalWagen";
import { euro, inclBtw, wagenTransport } from "./afhaal";

/**
 * De vraag "afhalen of leveren" van Machines huren: de eerste stap van de
 * boekingsfunnel, ná de winkelwagen. Winkelen vraagt niets; pas wie verder
 * boekt, kiest hoe hij zijn machines krijgt.
 *
 * Tot 12-2026 was dit de afhaalwebshop, en wie zijn machines geleverd wilde
 * hebben, kwam via de knop op de homepage in een winkel waar dat niet kon. Nu
 * splitst de funnel hier: afhalen in Aartselaar zonder transport, of leveren
 * met een transportprijs die de postcode bepaalt. Die prijs staat er meteen
 * bij, want hij hangt niet af van wat er in de wagen ligt.
 *
 * `compact` laat het eigen kader weg, voor binnen een blok van de boeking.
 */
export function WijzeKeuze({
  compact = false,
  metPostcode = true,
}: {
  compact?: boolean;
  /** Uit wanneer het leveradres er meteen onder gevraagd wordt, met zijn eigen postcode. */
  metPostcode?: boolean;
}) {
  const { wagen, zet } = useAfhaalWagen();
  const lever = wagenTransport(wagen.wijze, wagen.land, wagen.postcode);

  return (
    <section className={`wijze${compact ? " compact" : ""}`} aria-labelledby="wijzeTitel">
      <h2 id="wijzeTitel">Afhalen of leveren?</h2>
      <div className="wijze-opties" role="group" aria-labelledby="wijzeTitel">
        <button type="button" aria-pressed={wagen.wijze === "afhalen"} onClick={() => zet({ wijze: "afhalen" })}>
          <b>Zelf afhalen</b>
          <span>In Aartselaar, vlak bij de A12. Zonder transportkosten.</span>
        </button>
        <button type="button" aria-pressed={wagen.wijze === "leveren"} onClick={() => zet({ wijze: "leveren" })}>
          <b>Laten leveren</b>
          <span>Wij brengen en halen op. Transport volgens uw postcode.</span>
        </button>
      </div>

      {metPostcode && wagen.wijze === "leveren" && (
        <div className="wijze-pc">
          <label htmlFor="wPostcode">Postcode leveradres</label>
          <div className="wijze-pc-rij">
            <select
              aria-label="Land"
              value={wagen.land}
              onChange={(e) => zet({ land: e.target.value === "NL" ? "NL" : "BE" })}
            >
              <option value="BE">België</option>
              <option value="NL">Nederland</option>
            </select>
            <input
              id="wPostcode"
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder={wagen.land === "NL" ? "4811 AB" : "2630"}
              value={wagen.postcode}
              onChange={(e) => zet({ postcode: e.target.value })}
            />
          </div>
          <p className="wijze-prijs" role="status">
            {lever === undefined ? (
              "Vul uw postcode in, dan ziet u meteen wat levering en ophaling kosten."
            ) : lever.zone === null ? (
              "Die postcode kennen we niet. Controleer ze even."
            ) : lever.transport === null ? (
              <>
                {lever.zone.postcode} ligt {lever.zone.zone.band} van ons magazijn. Daar maken we de
                transportprijs op maat: bel 03 689 90 65.
              </>
            ) : (
              <>
                <PinIcon size={15} /> Levering en ophaling naar {lever.zone.postcode}:{" "}
                <b>{euro(inclBtw(lever.transport))}</b> incl. btw
              </>
            )}
          </p>
        </div>
      )}
    </section>
  );
}
