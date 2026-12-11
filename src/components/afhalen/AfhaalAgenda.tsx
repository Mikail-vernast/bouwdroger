import { useEffect, useId, useMemo, useRef, useState } from "react";
import { PICKUP_PERIODS } from "@/data/afhalen";
import { addDays, isoDate } from "@/lib/verhuur";
import { isPickupDay, MAX_PICKUP_DAYS } from "@/lib/afhalen";

/**
 * Afhaal- en terugbrengdatum in de winkelwagen.
 *
 * Hier stonden eerst vier knoppen "1 week … 4 weken" en een keuzelijst, en de
 * datum kwam pas een stap later: de klant moest zelf uitrekenen wanneer hij
 * terug moest. Daarna stond er een agenda die altijd open lag, met bedragen
 * in de vakjes — druk, en ze duwde de toestellen naar beneden. Nu zijn het
 * twee velden zoals bij elke verhuurder: een klik opent twee maanden, de
 * klant klikt van wanneer tot wanneer, en "Opslaan" sluit. Het bedrag staat bij
 * de toestellen en in het overzicht, en beweegt daar mee.
 *
 * Sinds 11-12-2026 kiest de klant de einddatum vrij. Daarvoor stonden alleen
 * de hele weken uit `PICKUP_PERIODS` open, omdat `normalizeDays` elke andere
 * dag stil op zeven zette; wie na drie weken nog twee dagen nodig had, moest
 * een vierde week nemen. De prijs rekende al per dag, dus er viel niets te
 * herrekenen -- alleen de agenda bood het niet aan.
 *
 * Wat wél blijft: de einddag is een weekdag. Het magazijn is in het weekend
 * dicht, dus niemand kan er zaterdag een toestel terugbrengen of laten
 * ophalen.
 */
export interface AfhaalAgendaProps {
  /** Afhaaldatum `YYYY-MM-DD`; leeg zolang de pagina "vandaag" nog niet kent. */
  start: string;
  /** Huurperiode in dagen: vrij te kiezen, 1 tot `MAX_PICKUP_DAYS`. */
  days: number;
  /** Vroegst mogelijke afhaaldag. */
  min: string;
  /** Afhaaldagen die voor deze selectie en periode vol zitten. */
  blocked: string[];
  onStart: (iso: string) => void;
  onDays: (days: number) => void;
  /**
   * Afhalen of leveren: dezelfde agenda. De twee velden heten sinds
   * 11-12-2026 "Startdatum" en "Einddatum" en niet meer "Afhaaldatum" en
   * "Terugbrengdatum": in de winkelwagen is nog niet gekozen of de klant
   * afhaalt of laat leveren -- dat gebeurt pas in de funnel -- en dan klopt
   * "terugbrengen" voor de helft van de klanten niet. Deze vlag stuurt nog wel
   * de uitleg en de weigeringen. Bij een levering
   * brengen wij en halen wij op; "terugbrengen" klopt daar niet.
   */
  leveren?: boolean;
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

const parse = (iso: string) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T00:00:00`) : null);
/** Maandag = 0. */
const kolom = (d: Date) => (d.getDay() + 6) % 7;
/* "3 weken" leest beter dan "21 dagen"; wat er niet rond op gaat blijft dagen. */
const label = (dagen: number) =>
  PICKUP_PERIODS.find(([d]) => d === dagen)?.[1] ?? (dagen === 1 ? "1 dag" : `${dagen} dagen`);
const kort = (d: Date | null) =>
  d ? d.toLocaleDateString("nl-BE", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "Kies een datum";

type Modus = "start" | "eind";

const AfhaalAgenda = ({ start, days, min, blocked, onStart, onDays, leveren = false }: AfhaalAgendaProps) => {
  const startDatum = parse(start);
  const minDatum = parse(min);
  const eindDatum = startDatum ? addDays(startDatum, days) : null;
  const eind = eindDatum ? isoDate(eindDatum) : "";

  const [open, setOpen] = useState(false);
  const [modus, setModus] = useState<Modus>("start");
  const wrap = useRef<HTMLDivElement>(null);
  const paneelId = useId();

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

  // Buiten klikken en Escape sluiten het venster.
  useEffect(() => {
    if (!open) return;
    const buiten = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", buiten);
    document.addEventListener("keydown", toets);
    return () => {
      document.removeEventListener("mousedown", buiten);
      document.removeEventListener("keydown", toets);
    };
  }, [open]);

  const vol = useMemo(() => new Set(blocked), [blocked]);

  /** Einddag → periode in dagen, voor de gekozen startdag. Elke weekdag telt. */
  const terugDagen = useMemo(() => {
    const map = new Map<string, number>();
    const s = parse(start);
    if (!s) return map;
    for (let d = 1; d <= MAX_PICKUP_DAYS; d++) {
      const dag = addDays(s, d);
      if (isPickupDay(dag)) map.set(isoDate(dag), d);
    }
    return map;
  }, [start]);

  /*
    Twee maanden tegelijk: een terugbrengdag na drie of vier weken valt bijna
    altijd in de volgende maand.
  */
  const maanden = useMemo(
    () =>
      [0, 1].map((plus) => {
        const eerste = new Date(maand.getFullYear(), maand.getMonth() + plus, 1);
        const begin = addDays(eerste, -kolom(eerste));
        return { eerste, cellen: Array.from({ length: 42 }, (_, i) => addDays(begin, i)) };
      }),
    [maand],
  );

  const vorigeKan = !minDatum || new Date(maand.getFullYear(), maand.getMonth(), 1) > minDatum;

  const openen = (m: Modus) => {
    setModus(m);
    setOpen(true);
  };

  return (
    <div className="agenda" ref={wrap}>
      <div className="ag-velden">
        <div className="ag-veld">
          <span id={`${paneelId}-start`}>Startdatum</span>
          <button
            type="button"
            className={open && modus === "start" ? "actief" : ""}
            aria-labelledby={`${paneelId}-start`}
            aria-expanded={open}
            aria-controls={open ? paneelId : undefined}
            onClick={() => openen("start")}
          >
            <KalenderIcoon />
            {kort(startDatum)}
          </button>
        </div>
        <div className="ag-veld">
          <span id={`${paneelId}-eind`}>Einddatum</span>
          <button
            type="button"
            className={open && modus === "eind" ? "actief" : ""}
            aria-labelledby={`${paneelId}-eind`}
            aria-expanded={open}
            aria-controls={open ? paneelId : undefined}
            onClick={() => openen("eind")}
          >
            <KalenderIcoon />
            {kort(eindDatum)}
          </button>
        </div>
      </div>

      {open && (
        <div className="ag-paneel" id={paneelId} role="dialog" aria-label="Kies uw huurperiode">
          <p className="ag-uitleg">
            {modus === "start"
              ? leveren
                ? "Klik de dag waarop wij de machines leveren."
                : "Klik de dag waarop u de toestellen afhaalt."
              : leveren
                ? "Klik de dag waarop wij ze weer ophalen."
                : "Klik de dag waarop u terugbrengt."}
          </p>
          <div className="ag-maanden">
            <button
              type="button"
              className="ag-nav vorige"
              aria-label="Vorige maand"
              disabled={!vorigeKan}
              onClick={() => setMaand((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))}
            >
              ‹
            </button>
            <button
              type="button"
              className="ag-nav volgende"
              aria-label="Volgende maand"
              onClick={() => setMaand((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))}
            >
              ›
            </button>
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
                    if (d.getMonth() !== eerste.getMonth()) return <span className="ag-dag buiten" key={iso} />;

                    const isStart = iso === start;
                    const isEind = iso === eind;
                    const inReeks = Boolean(start && eind && iso > start && iso < eind);
                    const periode = terugDagen.get(iso);

                    /*
                      In de stap "einddatum" kiest elke weekdag na de start de
                      periode. Een dag vóór de start blijft een startdag: dan
                      schuift de hele periode op.
                    */
                    if (modus === "eind" && periode) {
                      return (
                        <button
                          type="button"
                          key={iso}
                          className={`ag-dag retour${isEind ? " eind" : ""}${inReeks ? " reeks" : ""}`}
                          aria-pressed={isEind}
                          aria-label={`Einddatum ${d.getDate()} ${MAANDEN[d.getMonth()]}: ${label(periode)}`}
                          onClick={() => onDays(periode)}
                        >
                          {d.getDate()}
                        </button>
                      );
                    }

                    const reden =
                      minDatum && iso < min
                        ? "Wij zetten uw toestellen minstens 24 uur op voorhand klaar"
                        : !isPickupDay(d)
                          ? leveren ? "In het weekend leveren we niet" : "Het magazijn is in het weekend gesloten"
                          : vol.has(iso)
                            ? "Op deze dag is uw selectie niet vrij"
                            : modus === "eind" && start && iso > start
                              ? "De einddatum valt altijd op een hele week"
                              : null;
                    const uit = Boolean(reden);

                    return (
                      <button
                        type="button"
                        key={iso}
                        className={`ag-dag${isStart ? " start" : ""}${isEind ? " eind" : ""}${inReeks ? " reeks" : ""}${
                          uit ? " uit" : ""
                        }${vol.has(iso) && isPickupDay(d) ? " vol" : ""}`}
                        disabled={uit}
                        title={reden ?? `Starten op ${d.getDate()} ${MAANDEN[d.getMonth()]}`}
                        aria-pressed={isStart}
                        onClick={() => {
                          onStart(iso);
                          setModus("eind");
                        }}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="ag-voet">
            <span>
              {startDatum && eindDatum
                ? `${kort(startDatum)} – ${kort(eindDatum)} · ${label(days)}`
                : leveren
                  ? "Kies uw leverdatum"
                  : "Kies uw afhaaldatum"}
            </span>
            {/*
              "Andere afhaaldatum" stond hier als tweede knop om terug naar de
              startdag te springen. Een klik op het veld "Startdatum" doet
              hetzelfde en staat al boven de kalender; twee wegen naar dezelfde
              stap maakten de voet alleen drukker.
            */}
            <button type="button" className="btn ag-klaar" onClick={() => setOpen(false)}>
              Opslaan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

function KalenderIcoon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export default AfhaalAgenda;
