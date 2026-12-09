import { useEffect, useMemo, useState } from "react";
import { PICKUP_PERIODS } from "@/data/afhalen";
import { addDays, isoDate } from "@/lib/verhuur";
import { isPickupDay } from "@/lib/afhalen";
import { euro } from "./afhaal";

/**
 * De agenda in de winkelwagen: afhaaldag en terugbrengdag aanklikken.
 *
 * Hier stonden eerst vier knoppen "1 week … 4 weken" en een keuzelijst, en de
 * datum kwam pas een stap later. De klant moest zelf uitrekenen wanneer hij
 * terug moest, en zag de prijs van een langere periode pas na het klikken —
 * het euvel van de grote verhuurders, waar de prijs in het mandje niet
 * meebeweegt. Nu staat bij elke mogelijke terugbrengdag wat de huur dan in
 * totaal kost.
 *
 * Alleen dagen op hele weken na de afhaling zijn terugbrengdagen: de server
 * rekent in hele weken (`PICKUP_PERIODS`, `normalizeDays`), en een vrije dag
 * zou daar stil terugvallen op één week. Omdat elke periode een veelvoud van
 * zeven is, valt de terugbrengdag op dezelfde weekdag als de afhaling, dus
 * nooit op een gesloten zaterdag.
 *
 * Inline en niet in een pop-up zoals `Datumkiezer`: dit is de hoofdkeuze van
 * de pagina, niet een veld in een formulier.
 */
export interface AfhaalAgendaProps {
  /** Afhaaldatum `YYYY-MM-DD`; leeg zolang de pagina "vandaag" nog niet kent. */
  start: string;
  /** Huurperiode in dagen, een van `PICKUP_PERIODS`. */
  days: number;
  /** Vroegst mogelijke afhaaldag. */
  min: string;
  /** Afhaaldagen die voor deze selectie en periode vol zitten. */
  blocked: string[];
  /** Totaalprijs incl. btw voor een periode, of null zonder toestellen. */
  prijs: (days: number) => number | null;
  onStart: (iso: string) => void;
  onDays: (days: number) => void;
}

const DAGEN = ["ma", "di", "wo", "do", "vr", "za", "zo"];
const MAANDEN = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

const parse = (iso: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T00:00:00`) : null;
/** Maandag = 0. */
const kolom = (d: Date) => (d.getDay() + 6) % 7;
const label = (dagen: number) =>
  PICKUP_PERIODS.find(([d]) => d === dagen)?.[1] ?? `${dagen} dagen`;

const AfhaalAgenda = ({
  start,
  days,
  min,
  blocked,
  prijs,
  onStart,
  onDays,
}: AfhaalAgendaProps) => {
  const startDatum = parse(start);
  const minDatum = parse(min);

  const [maand, setMaand] = useState(() => {
    const basis = startDatum ?? minDatum ?? new Date();
    return new Date(basis.getFullYear(), basis.getMonth(), 1);
  });
  // "Vandaag" komt pas na mount binnen; spring dan naar de maand van de afhaling.
  useEffect(() => {
    const basis = parse(start) ?? parse(min);
    if (basis) setMaand(new Date(basis.getFullYear(), basis.getMonth(), 1));
    // Alleen bij een nieuwe afhaaldag, niet bij elk doorbladeren.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  const vol = useMemo(() => new Set(blocked), [blocked]);

  /** Terugbrengdag → periode in dagen, voor de gekozen afhaaldag. */
  const terugDagen = useMemo(() => {
    const map = new Map<string, number>();
    if (!startDatum) return map;
    for (const [d] of PICKUP_PERIODS)
      map.set(isoDate(addDays(startDatum, d)), d);
    return map;
  }, [startDatum]);

  const eind = startDatum ? isoDate(addDays(startDatum, days)) : "";

  /*
    Twee maanden tegelijk: een terugbrengdag na drie of vier weken valt bijna
    altijd in de volgende maand, en wie moest doorbladeren om de prijs van een
    langere huur te zien, zag ze niet.
  */
  const maanden = useMemo(
    () =>
      [0, 1].map((plus) => {
        const eerste = new Date(
          maand.getFullYear(),
          maand.getMonth() + plus,
          1,
        );
        const begin = addDays(eerste, -kolom(eerste));
        return {
          eerste,
          cellen: Array.from({ length: 42 }, (_, i) => addDays(begin, i)),
        };
      }),
    [maand],
  );

  const vorigeKan =
    !minDatum || new Date(maand.getFullYear(), maand.getMonth(), 1) > minDatum;

  return (
    <div className="agenda">
      <div className="ag-kop">
        <button
          type="button"
          className="ag-nav"
          aria-label="Vorige maand"
          disabled={!vorigeKan}
          onClick={() =>
            setMaand((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
          }
        >
          ‹
        </button>
        <strong aria-live="polite">
          {maanden
            .map(
              (m) =>
                `${MAANDEN[m.eerste.getMonth()]} ${m.eerste.getFullYear()}`,
            )
            .join(" – ")}
        </strong>
        <button
          type="button"
          className="ag-nav"
          aria-label="Volgende maand"
          onClick={() =>
            setMaand((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
          }
        >
          ›
        </button>
      </div>

      <div className="ag-maanden">
        {maanden.map(({ eerste, cellen }) => (
          <div className="ag-maand" key={eerste.getMonth()}>
            <b className="ag-titel">
              {MAANDEN[eerste.getMonth()]} {eerste.getFullYear()}
            </b>
            <div className="ag-dagen" aria-hidden="true">
              {DAGEN.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div className="ag-raster">
              {cellen.map((d) => {
                const iso = isoDate(d);
                if (d.getMonth() !== eerste.getMonth())
                  return <span className="ag-dag buiten" key={iso} />;

                const isStart = iso === start;
                const isEind = iso === eind;
                const inReeks = Boolean(
                  start && eind && iso > start && iso < eind,
                );
                const periode = terugDagen.get(iso);
                const bedrag = periode ? prijs(periode) : null;

                /*
                  Een terugbrengdag kiest de periode; elke andere vrije werkdag wordt
                  de nieuwe afhaaldag. Zo hoeft de klant geen modus te kennen: hij
                  klikt wanneer hij komt, en dan wanneer hij terugbrengt.
                */
                if (periode) {
                  return (
                    <button
                      type="button"
                      key={iso}
                      className={`ag-dag retour${isEind ? " eind" : ""}${inReeks ? " reeks" : ""}`}
                      aria-pressed={isEind}
                      aria-label={`Terugbrengen op ${d.getDate()} ${MAANDEN[d.getMonth()]}: ${label(periode)}${
                        bedrag !== null ? `, ${euro(bedrag)}` : ""
                      }`}
                      onClick={() => onDays(periode)}
                    >
                      <span className="n">{d.getDate()}</span>
                      {bedrag !== null && (
                        <span className="p">
                          {euro(bedrag).replace(",00", "")}
                        </span>
                      )}
                    </button>
                  );
                }

                const reden =
                  minDatum && iso < min
                    ? "Wij zetten uw toestellen minstens 24 uur op voorhand klaar"
                    : !isPickupDay(d)
                      ? "Het magazijn is in het weekend gesloten"
                      : vol.has(iso)
                        ? "Op deze dag is uw selectie niet vrij"
                        : null;

                return (
                  <button
                    type="button"
                    key={iso}
                    className={`ag-dag${isStart ? " start" : ""}${inReeks ? " reeks" : ""}${reden ? " uit" : ""}${
                      vol.has(iso) && isPickupDay(d) ? " vol" : ""
                    }`}
                    disabled={Boolean(reden)}
                    title={
                      reden ??
                      `Afhalen op ${d.getDate()} ${MAANDEN[d.getMonth()]}`
                    }
                    aria-pressed={isStart}
                    onClick={() => onStart(iso)}
                  >
                    <span className="n">{d.getDate()}</span>
                    {isStart && <span className="p">afhalen</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="ag-legende">
        <span>
          <i className="ag-stip start" /> Afhalen
        </span>
        <span>
          <i className="ag-stip retour" /> Mogelijke terugbrengdag, met de
          totaalprijs
        </span>
        <span>
          <i className="ag-stip vol" /> Niet vrij
        </span>
      </div>
    </div>
  );
};

export default AfhaalAgenda;
