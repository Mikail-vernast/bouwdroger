/**
 * Het droogplan: wat de bezoeker invult, wat de rekenkern ervan maakt.
 *
 * Staat naast `/verhuur/pakket` en niet in de plaats ervan. Die pagina verkoopt
 * een catalogus­pakket met een termijn uit een diktetabel; deze rekent de termijn
 * en de toestellen uit het water dat er werkelijk in zit (`src/lib/droogplan`).
 * Zolang beide bestaan is het verschil te zien zonder dat er iets aan de
 * lopende verkoop verandert.
 *
 * `noindex` in `seo.ts`: twee pagina's op dezelfde zoekintentie kannibaliseren
 * elkaar, en deze is er voorlopig om te vergelijken, niet om gevonden te worden.
 */
import { useMemo, useState } from "react";
import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Footer from "@/components/home-v3/V3Footer";
import { SEO } from "@/data/seo";
import { droogplan, type Invoer } from "@/lib/droogplan";
import "@/styles/v3-content.css";
import "@/styles/droogplan-pagina.css";

/**
 * Twee aannames in plaats van twee vragen.
 *
 * Plafondhoogte: bij chape geeft 2,4 of 3,0 m exact dezelfde termijn, dus vragen
 * levert niets op. Wandafwerking: verf, behang en tegels vragen alle drie
 * < 1 CM-% (Knauf ATG 1617) — de keuze verandert niets aan het voorstel.
 */
const HOOGTE = 2.6;
const WANDAFWERKING = "verf";

/** Zoveel ruimtes per bouwlaag als de simulator er gemiddeld tekent. */
const KAMERS_PER_LAAG = [3, 3, 2, 2];
const LAAGNAAM = ["Gelijkvloers", "+1", "+2", "+3"];

interface Antwoorden {
  type: string;
  area: number;
  lagen: number;
  work: string;
  surface: string;
  cd: number;
  pd: number;
  floorGoal: string;
  under: string;
  jobType: string;
  heat: string;
  net: string;
}

const START: Antwoorden = {
  type: "rij",
  area: 100,
  lagen: 2,
  work: "chape",
  surface: "both",
  cd: 6,
  pd: 1.5,
  floorGoal: "tegel",
  under: "nee",
  jobType: "new",
  heat: "ja",
  net: "two",
};

function invoerVoor(a: Antwoorden): Partial<Invoer> {
  return {
    type: a.type,
    area: a.area,
    height: HOOGTE,
    levels: Array.from({ length: a.lagen }, (_, i) => ({ name: LAAGNAAM[i], rooms: KAMERS_PER_LAAG[i] })),
    work: a.work,
    surface: a.surface,
    cd: a.cd,
    pd: a.pd,
    floorGoal: a.floorGoal,
    wallGoal: WANDAFWERKING,
    under: a.under,
    jobType: a.jobType,
    heat: a.heat,
    net: a.net,
  };
}

const euro = (n: number | null) => {
  if (n == null || !Number.isFinite(n)) return "op maat";
  const centen = Math.round(n * 100) % 100 !== 0;
  return "€ " + n.toLocaleString("nl-BE", { minimumFractionDigits: centen ? 2 : 0, maximumFractionDigits: 2 });
};

interface KeuzeProps {
  label: string;
  value: string | number;
  onChange: (waarde: string) => void;
  opties: [waarde: string | number, tekst: string][];
  hint?: string;
}

const Keuze = ({ label, value, onChange, opties, hint }: KeuzeProps) => {
  const id = "dp-" + label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <div className="dp-veld">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={String(value)} onChange={(e) => onChange(e.target.value)}>
        {opties.map(([waarde, tekst]) => (
          <option key={String(waarde)} value={String(waarde)}>
            {tekst}
          </option>
        ))}
      </select>
      {hint && <p className="dp-hint">{hint}</p>}
    </div>
  );
};

const VerhuurDroogplanPage = () => {
  const [a, setA] = useState<Antwoorden>(START);
  const zet = (sleutel: keyof Antwoorden) => (waarde: string) =>
    setA((vorig) => ({ ...vorig, [sleutel]: ["area", "lagen", "cd", "pd"].includes(sleutel) ? Number(waarde) : waarde }));

  const plan = useMemo(() => droogplan(invoerVoor(a)), [a]);
  const v = plan.voorstel;
  const standaard = Boolean(plan.uitkomst.business);

  return (
    <div className="v3c dp-page">
      <PageMeta {...SEO.verhuurDroogplan} />
      <V3Header />

      <main>
        <section className="dp-kop">
          <div className="wrap">
            <p className="dp-chip">Droogplan</p>
            <h1>Hoe lang moet uw werf drogen, en wat kost dat</h1>
            <p className="dp-lede">
              Deze berekening vertrekt van het water dat werkelijk in uw chape en pleisterwerk zit — niet van een tabel met
              diktes. Ze geeft de droogduur, de toestellen per bouwlaag en de huurprijs. Bedragen zijn exclusief btw.
            </p>
          </div>
        </section>

        <section className="dp-body">
          <div className="wrap dp-kolommen">
            <form className="dp-kaart" onSubmit={(e) => e.preventDefault()}>
              <h2>Uw werf</h2>
              <div className="dp-raster">
                <Keuze
                  label="Woningtype"
                  value={a.type}
                  onChange={zet("type")}
                  opties={[
                    ["rij", "Rijwoning"],
                    ["half", "Halfopen bebouwing"],
                    ["open", "Open bebouwing"],
                    ["app", "Appartement"],
                  ]}
                />
                <Keuze
                  label="Bouwlagen"
                  value={a.lagen}
                  onChange={zet("lagen")}
                  opties={[
                    [1, "Eén bouwlaag"],
                    [2, "Twee bouwlagen"],
                    [3, "Drie bouwlagen"],
                    [4, "Vier bouwlagen"],
                  ]}
                  hint="Elke bouwlaag krijgt minstens één ventilator: lucht van beneden bereikt de verdieping niet."
                />
                <div className="dp-veld dp-breed">
                  <label htmlFor="dp-area">Totale netto vloer — {a.area} m²</label>
                  <input
                    id="dp-area"
                    type="range"
                    min={20}
                    max={320}
                    step={5}
                    value={a.area}
                    onChange={(e) => zet("area")(e.target.value)}
                  />
                  <p className="dp-hint">Boven 300 m² maken we een droogplan op maat.</p>
                </div>
                <Keuze
                  label="Te drogen lagen"
                  value={a.work}
                  onChange={zet("work")}
                  opties={[
                    ["chape", "Alleen chape"],
                    ["pleister", "Alleen pleisterwerk"],
                    ["both", "Chape en pleisterwerk"],
                  ]}
                />
                {a.work !== "chape" && (
                  <Keuze
                    label="Bepleisterde vlakken"
                    value={a.surface}
                    onChange={zet("surface")}
                    opties={[
                      ["wall", "Alleen de muren"],
                      ["ceiling", "Alleen de plafonds"],
                      ["both", "Muren en plafonds"],
                    ]}
                  />
                )}
                {a.work !== "pleister" && (
                  <Keuze
                    label="Chapedikte"
                    value={a.cd}
                    onChange={zet("cd")}
                    opties={[4, 5, 6, 7, 8].map((n) => [n, n + " cm"])}
                  />
                )}
                {a.work !== "chape" && (
                  <Keuze
                    label="Pleisterdikte"
                    value={a.pd}
                    onChange={zet("pd")}
                    opties={[
                      [1, "1 cm"],
                      [1.5, "1,5 cm"],
                      [2, "2 cm"],
                      [2.5, "2,5 cm"],
                    ]}
                  />
                )}
                {a.work !== "pleister" && (
                  <Keuze
                    label="Vloerafwerking"
                    value={a.floorGoal}
                    onChange={zet("floorGoal")}
                    opties={[
                      ["tegel", "Tegels"],
                      ["hout", "Parket"],
                      ["laminaat", "Laminaat"],
                      ["vinyl", "Klikvinyl"],
                      ["hars", "Gietvloer in hars"],
                    ]}
                    hint="Parket moet droger zijn dan tegels, en vraagt dus langer."
                  />
                )}
                {a.work !== "pleister" && (
                  <Keuze
                    label="Vloerverwarming"
                    value={a.under}
                    onChange={zet("under")}
                    opties={[
                      ["nee", "Geen vloerverwarming"],
                      ["ja", "Met vloerverwarming"],
                    ]}
                  />
                )}
                <Keuze
                  label="Projecttype"
                  value={a.jobType}
                  onChange={zet("jobType")}
                  opties={[
                    ["new", "Nieuwbouw"],
                    ["renov", "Renovatie"],
                    ["existing", "Bestaande woning"],
                    ["unknown", "Dat weet ik niet"],
                  ]}
                />
                <Keuze
                  label="Wordt de werf verwarmd"
                  value={a.heat}
                  onChange={zet("heat")}
                  opties={[
                    ["ja", "Ja, er wordt verwarmd"],
                    ["nee", "Nee, onverwarmd"],
                  ]}
                  hint="Een onverwarmde werf krijgt een kachel mee: dat bekort de droging."
                />
                <Keuze
                  label="Stroom op de werf"
                  value={a.net}
                  onChange={zet("net")}
                  opties={[
                    ["single", "Eén stopcontact, 16 A"],
                    ["single20", "Eén kring van 20 A"],
                    ["two", "Twee aparte kringen van 16 A"],
                  ]}
                />
              </div>
            </form>

            <div className="dp-uitkomst" aria-live="polite">
              <div className="dp-kaart">
                <h2>Uw droogplan</h2>
                {!v ? (
                  <div className="dp-leeg">
                    <p className="dp-pil dp-pil-open">We bekijken uw werf</p>
                    <p>{plan.waarom}</p>
                  </div>
                ) : (
                  <>
                    <p className={"dp-pil " + (standaard ? "dp-pil-ok" : "dp-pil-let")}>
                      {standaard ? "Standaardpakket" : "We bekijken uw werf persoonlijk"}
                    </p>
                    <div className="dp-cijfers">
                      <div>
                        <span className="dp-k">Droogduur</span>
                        <b>{v.droogdagen}</b>
                        <small>dagen</small>
                      </div>
                      <div>
                        <span className="dp-k">Eerste huurperiode</span>
                        <b>{v.huurdagen}</b>
                        <small>dagen</small>
                      </div>
                      <div className="dp-prijs">
                        <span className="dp-k">Huur, excl. btw</span>
                        <b>{euro(v.huur)}</b>
                      </div>
                    </div>

                    <h3>Wat er komt te staan</h3>
                    <ul className="dp-lijst">
                      {v.toestellen.map((t) => (
                        <li key={t.naam}>
                          {t.aantal}× {t.naam}
                          {t.stand && <span> · {t.stand}</span>}
                        </li>
                      ))}
                    </ul>

                    {v.verdelingOpen ? (
                      <p className="dp-note">{v.verdelingOpen}</p>
                    ) : (
                      v.bouwlagen.length > 0 && (
                        <>
                          <h3>Per bouwlaag</h3>
                          <ul className="dp-lijst">
                            {v.bouwlagen.map((laag) => (
                              <li key={laag.naam}>
                                <b>{laag.naam}</b> —{" "}
                                {[
                                  ...laag.drogers.map((d) => d.aantal + "× " + d.naam),
                                  ...(laag.ventilatoren ? [laag.ventilatoren + "× ventilator"] : []),
                                ].join(" · ") || "gedeelde ontvochtiging"}
                              </li>
                            ))}
                          </ul>
                        </>
                      )
                    )}

                    <h3>Wanneer is het droog genoeg</h3>
                    <ul className="dp-lijst">
                      {v.lagen.map((l) => (
                        <li key={l.laag}>
                          <b>{l.laag}</b> — {l.grens}
                          {l.kalender && <span className="dp-sub">{l.kalender}</span>}
                        </li>
                      ))}
                    </ul>

                    {!standaard && <p className="dp-note">{plan.waarom}</p>}
                    <p className="dp-note dp-vrijgave">{v.vrijgave}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <V3Footer />
    </div>
  );
};

export default VerhuurDroogplanPage;
