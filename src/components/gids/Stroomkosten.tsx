import { useState } from "react";
import { Link } from "react-router-dom";
import { formatEuro } from "@/i18n/useTaal";

interface Toestel {
  short: string;
  key: string;
  kw: number | null;
  path: string;
}

function getal(tekst: string, maximum = Infinity) {
  const invoer = tekst.trim().replace(",", ".");
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(invoer)) return null;
  const n = Number(invoer);
  return Number.isFinite(n) && n <= maximum ? n : null;
}

const kwh = (n: number) => n.toLocaleString("nl-BE", { maximumFractionDigits: 2 });

export default function Stroomkosten({ drogers, prijs }: { drogers: Toestel[]; prijs: number }) {
  const [keuze, kies] = useState(drogers[0]?.key);
  const [tarief, zetTarief] = useState(String(prijs).replace(".", ","));
  const [uren, zetUren] = useState("24");
  const [dagen, zetDagen] = useState("7");
  const toestel = drogers.find((d) => d.key === keuze);
  if (!toestel?.kw) return null;
  const euro = getal(tarief);
  const perDag = getal(uren, 24);
  const duur = getal(dagen);
  const verbruik = perDag && duur && Number.isSafeInteger(duur) ? toestel.kw * perDag * duur : null;
  const kost = euro !== null && verbruik ? euro * verbruik : null;

  return (
    <div className="stroomkosten">
      <h2>Wat kost uw bouwdroger aan stroom?</h2>
      <p>Vul uw stroomtarief in en kies het aantal uren per dag op vol vermogen. Het werkelijke verbruik kan lager liggen als het toestel tussendoor afslaat.</p>
      <div className="stroomvelden">
        <label>Bouwdroger
          <select value={keuze} onChange={(e) => kies(e.target.value)}>
            {drogers.map((d) => d.kw && <option key={d.key} value={d.key}>{d.short} ({kwh(d.kw)} kW)</option>)}
          </select>
        </label>
        <label>Prijs per kWh (€)
          <input inputMode="decimal" value={tarief} onChange={(e) => zetTarief(e.target.value)} />
        </label>
        <label>Draaiuren per dag
          <input inputMode="decimal" value={uren} onChange={(e) => zetUren(e.target.value)} />
        </label>
        <label>Aantal dagen
          <input inputMode="numeric" value={dagen} onChange={(e) => zetDagen(e.target.value)} />
        </label>
      </div>
      <output aria-live="polite">
        {kost !== null && Number.isFinite(kost) && verbruik !== null
          ? <><b>{formatEuro(kost, "nl")}</b> voor {kwh(verbruik)} kWh in {duur} {duur === 1 ? "dag" : "dagen"}, exclusief huur.</>
          : "Vul een geldig tarief, meer dan 0 en maximaal 24 uur en een positief geheel aantal dagen in."}
      </output>
      <Link to={toestel.path}>Bekijk de huurprijs van de {toestel.short}</Link>
    </div>
  );
}
