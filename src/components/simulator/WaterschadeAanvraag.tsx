import { useEffect, useRef, useState, type CSSProperties, type ChangeEvent, type ReactNode } from "react";
import { isValidEmail, maskEmail, maskPhone } from "@/lib/inputMask";
import { MAX_FILES, filterAcceptable, uploadFormFiles } from "@/lib/formUploads";
import { CONTACT } from "@/lib/site";
import { useCopy, useTaal } from "@/i18n/useTaal";
import { COPY, heeftHerstel, type Antwoorden, type Keuze } from "./WaterschadeAanvraag.copy";

/** "Kelder, gelijkvloers en zolder" — the storeys the visitor ticked, as a line under the question. */
/*
  How much is wet: a number of rooms, then the surface on a slider. The slider runs on a square
  root scale, so the small surfaces most reports are about get most of the track, and the
  reference points (a bathroom, a bedroom, a living room) don't crowd together at the left.
*/
/** A first estimate: per number of rooms, or a whole storey. Marked "estimated" until moved. */
const schatM2 = (kamers: number | null) => (kamers === null ? 70 : [0, 14, 26, 40, 55][kamers] ?? 55);
/** The first estimate for a wet cellar: about a garage. */
const KELDER_M2 = 30;
const IJK = [[6, "klein", "bad"], [14, "middel", "bed"], [30, "groot", "zetel"], [60, "dubbel", "dubbel"]] as const;
/** Rooms + m² → the `omvang` and per-room `grootte` the 3D scene and the message still read. */
function metM2(p: Antwoorden, kamers: number | null, m2: number, gezet: boolean): Antwoorden {
  const omvang: Keuze["omvang"] = kamers === null ? "verdieping" : kamers === 1 ? "een" : kamers === 2 ? "twee" : "meer";
  const per = kamers ? m2 / kamers : null;
  const grootte: Keuze["grootte"] | null = per === null ? null : per < 10 ? "klein" : per <= 20 ? "middel" : "groot";
  return { ...p, kamers, m2, m2Gezet: gezet, omvang, grootte };
}

const lijstMet = (namen: string[], en: string) => (namen.length < 2 ? namen.join("") : `${namen.slice(0, -1).join(", ")} ${en} ${namen[namen.length - 1]}`);
import { berichtVoorPortaal } from "./waterschadeBericht";
import { kanOp, naarPos, passend, vanPos } from "./waterschadeScene";
import { HerstelIcoon, HoeveelIcoon, MeubelIcoon, NatIcoon, PlekIcoon, SchimmelIcoon, SindsIcoon, WaterStaatIcoon } from "./waterschadeIconen";

/**
 * De aanvraag bij waterschade, in het paneel van de droogsimulator.
 *
 * Wie waterschade heeft, wil niet simuleren maar hulp. Daarom geen woningtype, dak of
 * bouwlagen (dat ziet de technieker ter plaatse) maar de vragen die bepalen wat er mee
 * moet: staat er nog water (dan eerst een pomp), is de oorzaak hersteld (anders heeft
 * drogen geen zin), zit het water onder de vloer of in de vloerverwarming (een andere
 * techniek), en is er stroom.
 *
 * Versturen loopt via `/api/vraag` met onderwerp `waterschade`, zoals het vraagformulier
 * op de homepage: zelfde allowlist, rate limit, mail-vangnet en foto-upload via signed
 * URL's. Het bericht zelf is gestructureerde tekst in het Nederlands, want het team leest
 * het in het portaal, ongeacht de taal van de bezoeker.
 *
 * Alles wat de bezoeker invulde blijft staan als verzenden mislukt (zoals in V3Cta).
 */

/*
  One question per screen: the cause, which storey, how much, how it stands now (water,
  repair), what is wet, then the drying plan with a short request form. Screen 6 is the thank-you.
  The last screen used to be two (address + delivery + insurance + power + photos, then contact):
  now only what we need to call back is asked; the rest sits behind "Nog iets toevoegen?"
  (Brent 04-12-2026: show the solution, then a simple request).
*/
type Scherm = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const AANTAL_SCHERMEN = 6;
const LAATSTE_VRAAG = 5;
const KLAAR = 6;

const LEEG: Antwoorden = {
  oorzaak: null,
  waterStaat: null,
  hersteld: null,
  plekken: [],
  kamers: null,
  m2: null,
  m2Gezet: false,
  zolder: null,
  zolderKamers: null,
  omvang: null,
  grootte: null,
  nat: [],
  sinds: null,
  schimmel: false,
  straat: "",
  nr: "",
  postcode: "",
  gemeente: "",
  levering: null,
  verzekering: null,
  dossier: "",
  stroom: null,
  voornaam: "",
  achternaam: "",
  telefoon: "",
  email: "",
  klant: "particulier",
  btw: "",
  opmerking: "",
};

/** Foto's bij de oorzaken; "anders" heeft er geen en staat als link onder de kaarten. */
const OORZAAK_FOTO: Record<Exclude<Keuze["oorzaak"], "anders">, string> = {
  lek: "/simulator/ws-lek.webp",
  overstroming: "/simulator/ws-overstroming.webp",
  dak: "/simulator/ws-dak.webp",
  bluswater: "/simulator/ws-bluswater.webp",
};

interface Props {
  /** Terug vanaf de eerste vraag: de simulator verlaten. */
  onTerug: () => void;
  /** "Naar het begin" na het versturen: opnieuw beginnen. Zonder deze prop: onTerug. */
  onOpnieuw?: () => void;
  /** Meldt elke wijziging, zodat het 3D-huis de natte verdiepingen kan tonen. */
  onWijzig?: (antwoorden: Antwoorden) => void;
  /** Meldt het scherm: vanaf het adres speelt het 3D-huis de droogfilm. */
  onScherm?: (scherm: number) => void;
  /** Wat de droogfilm neerzet, voor de samenvatting; null = (nog) niets. */
  droogplan?: { drogers: number; ventilatoren: number; pomp: boolean } | null;
  /** Speelt de droogfilm opnieuw af. */
  onFilmOpnieuw?: () => void;
  /**
   * The m² the visitor let go of. The house width follows this, not every step of a drag:
   * each width has its own pre-rendered street, so following the drag made the street, the
   * driveway and the car jump several times (Brent 04-12-2026).
   */
  onM2Los?: (m2: number) => void;
}

export default function WaterschadeAanvraag({ onTerug, onOpnieuw, onWijzig, onScherm, droogplan, onFilmOpnieuw, onM2Los }: Props) {
  const t = useCopy(COPY);
  const taal = useTaal();
  const [scherm, setScherm] = useState<Scherm>(0);
  const [a, setA] = useState<Antwoorden>(LEEG);
  const [fotos, setFotos] = useState<File[]>([]);
  const [geweigerd, setGeweigerd] = useState<string[]>([]);
  const [honeypot, setHoneypot] = useState("");
  const [bezig, setBezig] = useState(false);
  /** Set after a click on the send button with fields missing: those fields turn red. */
  const [toonFout, setToonFout] = useState(false);
  const [fout, setFout] = useState<string | null>(null);
  // Alleen bij een nieuw antwoord, niet bij een nieuwe callback van de ouder (die verandert elke render).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => onWijzig?.(a), [a]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => onScherm?.(scherm), [scherm]);
  // A number of wet rooms that no longer fits after going back (an attic only, open or with
  // fewer rooms): brought back within what the screen offers, never left dangling.
  useEffect(() => {
    if (!(a.plekken.length === 1 && a.plekken[0] === "zolder") || a.kamers === null) return;
    const max = a.zolder === "open" ? 1 : a.zolder === "ingericht" && a.zolderKamers ? a.zolderKamers : null;
    if (max !== null && a.kamers > max) setA((p) => metM2(p, max, p.m2Gezet && p.m2 !== null ? p.m2 : schatM2(max), p.m2Gezet && p.m2 !== null));
  }, [a.plekken, a.zolder, a.zolderKamers, a.kamers]);

  // A cellar is one open space (the 3D draws it as one, and a cellar seldom has rooms): no rooms
  // to count, only how big the wet part is (Brent 01-12-2026). One room, so the m² slider sets
  // how far the water spreads in it.
  const alleenKelder = a.plekken.length === 1 && a.plekken[0] === "kelder";
  useEffect(() => {
    if (!alleenKelder || (a.kamers === 1 && a.omvang === "een")) return;
    setA((p) => metM2(p, 1, p.m2Gezet && p.m2 !== null ? p.m2 : KELDER_M2, p.m2Gezet && p.m2 !== null));
  }, [alleenKelder, a.kamers, a.omvang]);

  // On the size screen one room is ticked already, with its estimated m² (Brent 01-12-2026): most
  // reports are one room, and the 3D shows a wet room at once instead of waiting for a click.
  // Not for an attic alone: there the kind of attic comes first (open is one space, converted
  // has rooms of its own).
  useEffect(() => {
    if (scherm !== 2 || a.omvang !== null) return;
    if (a.plekken.length === 1 && a.plekken[0] === "zolder") return;
    setA((p) => (p.omvang !== null ? p : metM2(p, 1, p.m2Gezet && p.m2 !== null ? p.m2 : schatM2(1), p.m2Gezet && p.m2 !== null)));
  }, [scherm, a.omvang, a.plekken]);

  const zet = <K extends keyof Antwoorden>(k: K, v: Antwoorden[K]) => setA((p) => ({ ...p, [k]: v }));
  const wissel = <K extends "plekken" | "nat">(k: K, v: Antwoorden[K][number]) =>
    setA((p) => {
      const huidig = p[k] as string[];
      return { ...p, [k]: huidig.includes(v) ? huidig.filter((x) => x !== v) : [...huidig, v] };
    });
  const tekst = (k: "straat" | "nr" | "postcode" | "gemeente" | "dossier" | "voornaam" | "achternaam" | "telefoon" | "email" | "btw", masker?: (v: string) => string) =>
    (e: ChangeEvent<HTMLInputElement>) => zet(k, masker ? masker(e.target.value) : e.target.value);

  /* Per scherm wat minstens nodig is om verder te mogen. */
  const klaar: Record<Exclude<Scherm, 6>, boolean> = {
    0: !!a.oorzaak,
    1: a.plekken.length > 0,
    // With the attic wet, first what kind of attic: that decides whether rooms can be counted.
    2: !!a.omvang && a.m2 !== null && (!a.plekken.includes("zolder") || a.zolder === "open" || (a.zolder === "ingericht" && !!a.zolderKamers)),
    3: !!a.waterStaat && (!heeftHerstel(a.oorzaak) || !!a.hersteld),
    4: a.nat.length > 0 && !!a.sinds,
    // Telefoon is hier verplicht: bij waterschade bellen we terug. Mail eist het portaal.
    5: a.postcode.trim().length > 3 && a.gemeente.trim().length > 1
      && a.voornaam.trim().length > 1 && a.achternaam.trim().length > 1 && a.telefoon.replace(/\D/g, "").length >= 9 && isValidEmail(a.email),
  };

  const fotosErbij = (e: ChangeEvent<HTMLInputElement>) => {
    const { accepted, rejected } = filterAcceptable(Array.from(e.target.files ?? []));
    setGeweigerd(rejected);
    setFotos((huidig) => [...huidig, ...accepted].slice(0, MAX_FILES));
    e.target.value = "";
  };

  const verstuur = async () => {
    setBezig(true);
    setFout(null);
    try {
      const { paths, failed } = await uploadFormFiles(fotos);
      const bericht = berichtVoorPortaal(a) + (failed.length ? `\n\nFoto's die niet meekonden: ${failed.join(", ")}` : "");
      const response = await fetch("/api/vraag", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          voornaam: a.voornaam,
          achternaam: a.achternaam,
          email: a.email,
          telefoon: a.telefoon,
          straat: a.straat,
          nummer: a.nr,
          postcode: a.postcode,
          gemeente: a.gemeente,
          onderwerp: "waterschade",
          bericht,
          attachments: paths,
          page_url: typeof window === "undefined" ? null : window.location.href,
          website: honeypot,
        }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        // De melding van api/vraag.ts is Nederlands; in een andere taal de eigen melding.
        setFout((taal === "nl" ? data.error : undefined) ?? t.fout(CONTACT.phoneLocal));
        return;
      }
      setScherm(KLAAR);
    } catch {
      setFout(t.fout(CONTACT.phoneLocal));
    } finally {
      setBezig(false);
    }
  };

  /*
    Step one is only the cause: picking one goes straight on to the next step (after a beat, so
    the tick shows). A flood or a fire has nothing to repair: its repair answer is dropped.
  */
  const doorTimer = useRef<number | null>(null);
  useEffect(() => () => { if (doorTimer.current) window.clearTimeout(doorTimer.current); }, []);
  const kiesOorzaak = (k: Keuze["oorzaak"]) => {
    setA((p) => ({ ...p, oorzaak: k, plekken: passend(k, p.plekken), hersteld: heeftHerstel(k) ? p.hersteld : null }));
    if (doorTimer.current) window.clearTimeout(doorTimer.current);
    doorTimer.current = window.setTimeout(() => setScherm(1), 280);
  };

  const terug = () => (scherm === 0 ? onTerug() : setScherm((s) => (s - 1) as Scherm));
  /*
    The send button is never disabled (a pale button that does nothing reads as broken, Brent
    04-12-2026): a click with something missing marks the missing fields and jumps to the first.
  */
  const ontbreekt = {
    voornaam: a.voornaam.trim().length <= 1,
    achternaam: a.achternaam.trim().length <= 1,
    telefoon: a.telefoon.replace(/\D/g, "").length < 9,
    email: !isValidEmail(a.email),
    postcode: a.postcode.trim().length <= 3,
    gemeente: a.gemeente.trim().length <= 1,
  };
  const verder = () => {
    if (scherm !== LAATSTE_VRAAG) return setScherm((s) => (s + 1) as Scherm);
    if (!klaar[LAATSTE_VRAAG]) {
      setToonFout(true);
      const eerste = (Object.keys(ontbreekt) as (keyof typeof ontbreekt)[]).find((k) => ontbreekt[k]);
      if (eerste) document.querySelector<HTMLInputElement>(`[data-veld="${eerste}"]`)?.focus();
      return;
    }
    void verstuur();
  };

  if (scherm === KLAAR) {
    return (
      <>
        <div className="ds-body ds-ws" key="klaar">
          <h2>{t.klaarKop(a.voornaam.trim())}</h2>
          <p className="ds-sub">{t.klaarTekst}</p>
          <div className="ds-kaart ds-ws-klaar">
            <b>{t.klaarDringend}</b>
            <a className="ds-ws-bel" href={`tel:${CONTACT.phoneE164}`}>{t.bel(CONTACT.phoneLocal)}</a>
          </div>
        </div>
        <div className="ds-foot">
          <button type="button" className="ds-back" onClick={onOpnieuw ?? onTerug}>{t.naarBegin}</button>
        </div>
      </>
    );
  }

  const keuzes = <K extends string>(opties: Record<K, string>, gekozen: K | null, kies: (k: K) => void, label: string, klein?: Partial<Record<K, string>>) => (
    <div className="ds-ws-seg" role="radiogroup" aria-label={label}>
      {(Object.keys(opties) as K[]).map((k) => (
        <button key={k} type="button" role="radio" aria-checked={gekozen === k} className={gekozen === k ? "on" : undefined} onClick={() => kies(k)}>
          {opties[k]}
          {klein?.[k] && <small>{klein[k]}</small>}
        </button>
      ))}
    </div>
  );
  const vinkjes = <K extends string>(opties: Record<K, string>, gekozen: K[], wis: (k: K) => void, label: string) => (
    <div className="ds-ws-vink" role="group" aria-label={label}>
      {(Object.keys(opties) as K[]).map((k) => (
        <button key={k} type="button" role="checkbox" aria-checked={gekozen.includes(k)} className={gekozen.includes(k) ? "on" : undefined} onClick={() => wis(k)}>
          <span className="cb" aria-hidden="true">✓</span>
          {opties[k]}
        </button>
      ))}
    </div>
  );
  /*
    Choice tiles with a pictogram, in the card language of the drying simulator: a white tile,
    and a green ring with a tick once chosen. `vorm` sets the grid (see .ds-wst-- in the CSS).
  */
  const tegels = <K extends string>(
    opties: Record<K, string>,
    aan: (k: K) => boolean,
    klik: (k: K) => void,
    label: string,
    icoon: (k: K) => ReactNode,
    vorm: "vier" | "drie" | "twee" | "rij",
    meer = false,
    sub?: Partial<Record<K, string>>,
    uit?: (k: K) => boolean,
  ) => (
    <div className={`ds-wst ds-wst--${vorm}`} role={meer ? "group" : "radiogroup"} aria-label={label}>
      {(Object.keys(opties) as K[]).map((k) => (
        <button key={k} type="button" role={meer ? "checkbox" : "radio"} aria-checked={aan(k)} disabled={uit?.(k)} className={aan(k) ? "on" : undefined} onClick={() => klik(k)}>
          <span className="ds-wst-ico">{icoon(k)}</span>
          <span className="ds-wst-t">
            <b>{opties[k]}</b>
            {sub?.[k] && <small>{sub[k]}</small>}
          </span>
        </button>
      ))}
    </div>
  );
  const veld = (label: string, input: ReactNode, breed = false, fout = false) => (
    <label className={`ds-ws-veld${breed ? " breed" : ""}${fout ? " fout" : ""}`}>
      <span>{label}</span>
      {input}
    </label>
  );

  return (
    <>
      <div className="ds-body ds-ws" key={scherm}>
        {scherm === 0 && (
          <>
            <h2>{t.s0Kop}</h2>
            <div className="ds-wskeuze">
              <div className="ds-wsfotos" role="radiogroup" aria-label={t.s0Kop}>
                {(Object.keys(OORZAAK_FOTO) as (keyof typeof OORZAAK_FOTO)[]).map((k) => (
                  <button key={k} type="button" role="radio" aria-checked={a.oorzaak === k} className={`ds-wsfoto${a.oorzaak === k ? " on" : ""}`} onClick={() => kiesOorzaak(k)}>
                    <img src={OORZAAK_FOTO[k]} alt="" loading="lazy" decoding="async" />
                    <span>
                      <b>{t.oorzaken[k]}</b>
                      <small>{t.oorzaakSub[k]}</small>
                    </span>
                  </button>
                ))}
              </div>
              <button type="button" role="radio" aria-checked={a.oorzaak === "anders"} className={`ds-wsanders${a.oorzaak === "anders" ? " on" : ""}`} onClick={() => kiesOorzaak("anders")}>
                {t.andersLink}
              </button>
            </div>
          </>
        )}

        {/*
          Where and how much, one per screen (design B1, 01-12-2026): rows with a pictogram that
          reads at a glance, a box that says it is a choice, and storeys that cannot fit the
          cause are left out — one line says why, instead of grey tiles that look broken.
        */}
        {scherm === 1 && (
          <>
            <div className="ds-wsrij-kop">
              <h2>{t.waarKop}</h2>
              <p>{t.waarHint}</p>
            </div>
            <div className="ds-wsrijen" role="group" aria-label={t.waarKop}>
              {(Object.keys(t.plekken) as Keuze["plek"][]).filter((k) => kanOp(a.oorzaak, k)).map((k) => (
                <button key={k} type="button" role="checkbox" aria-checked={a.plekken.includes(k)} className={`ds-wsrij${a.plekken.includes(k) ? " on" : ""}`} onClick={() => wissel("plekken", k)}>
                  <span className="ds-wsrij-ico"><PlekIcoon plek={k} /></span>
                  <span className="ds-wsrij-t"><b>{t.plekken[k]}</b><small>{t.plekSub[k]}</small></span>
                  <span className="ds-wsrij-box" aria-hidden="true" />
                </button>
              ))}
            </div>
            {a.oorzaak && t.plekNoot[a.oorzaak] && (
              <p className="ds-wsrij-noot">
                <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.2" /><path d="M10 9v5" /><circle cx="10" cy="6.2" r="1.15" className="vol" /></svg>
                {t.plekNoot[a.oorzaak]}
              </p>
            )}
          </>
        )}

        {scherm === 2 && (() => {
          const kiesAantal = (n: number | null) => setA((p) => metM2(p, n, p.m2Gezet && p.m2 !== null ? p.m2 : schatM2(n), p.m2Gezet && p.m2 !== null));
          const zetM2 = (v: number, gezet: boolean) => setA((p) => metM2(p, p.kamers, v, gezet));
          const metZolder = a.plekken.includes("zolder");
          const alleenZolder = metZolder && a.plekken.length === 1;
          // An open attic is one room: no count, only part of it or all of it (Brent 01-12-2026).
          const openZolder = alleenZolder && a.zolder === "open";
          const kiesZolder = (z: Keuze["zolder"]) => setA((p) => {
            const n = { ...p, zolder: z };
            const m2Van = (k: number | null) => (p.m2Gezet && p.m2 !== null ? p.m2 : schatM2(k));
            if (!alleenZolder) return n;
            if (z === "open" && p.kamers !== null) return metM2(n, 1, m2Van(1), p.m2Gezet && p.m2 !== null);
            return n;
          });
          // A converted attic: first how many rooms it has, then how many of those are wet.
          const ingericht = metZolder && a.zolder === "ingericht";
          const kiesZolderKamers = (n: number) => setA((p) => {
            const m = { ...p, zolderKamers: n };
            return alleenZolder && (p.kamers ?? 0) > n ? metM2(m, n, p.m2Gezet && p.m2 !== null ? p.m2 : schatM2(n), p.m2Gezet && p.m2 !== null) : m;
          });
          const aantallen = alleenZolder ? Array.from({ length: a.zolderKamers ?? 0 }, (_, i) => i + 1) : [1, 2, 3, 4];
          const m2 = a.m2;
          const dicht = m2 === null ? null : IJK.reduce((b, x) => (Math.abs(x[0] - m2) < Math.abs(b[0] - m2) ? x : b));
          const vergelijk = m2 === null || !dicht ? ""
            : a.omvang === "verdieping" && !a.m2Gezet ? t.heleVerdiepingZin
            : Math.abs(dicht[0] - m2) <= 3 ? t.zoGroot(t.ijk[dicht[2]])
            : m2 < dicht[0] ? t.kleiner(t.ijk[dicht[2]]) : t.groter(t.ijk[dicht[2]]);
          return (
            <>
              <div className="ds-wsrij-kop">
                <h2>{t.omvangVraag}</h2>
              </div>
              {/* The attic first: open (one room) or converted (rooms with walls). */}
              {metZolder && (
                <div className="ds-kaart">
                  <div className="ds-kaart-kop">{t.zolderVraag}</div>
                  <div role="radiogroup" aria-label={t.zolderVraag}>
                    {(["open", "ingericht"] as const).map((z) => (
                      <button key={z} type="button" role="radio" aria-checked={a.zolder === z} className={`ds-wsrij ds-wshel${a.zolder === z ? " on" : ""}`} onClick={() => kiesZolder(z)}>
                        <span className="ds-wsrij-ico"><PlekIcoon plek={z === "open" ? "zolder" : "verdieping"} /></span>
                        <span className="ds-wsrij-t"><b>{t.zolderSoort[z]}</b><small>{t.zolderSub[z]}</small></span>
                        <span className="ds-wsrij-box ds-wsrij-box--rond" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {ingericht && (
                <div className="ds-kaart">
                  <div className="ds-kaart-kop">{t.zolderKamersVraag}</div>
                  <div className="ds-wsaantal" role="radiogroup" aria-label={t.zolderKamersVraag}>
                    {[2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" role="radio" aria-checked={a.zolderKamers === n} className={a.zolderKamers === n ? "on" : undefined} onClick={() => kiesZolderKamers(n)}>
                        <span className="ds-wsaantal-kam" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
                        <b>{n}</b>
                        <small>{t.kamerWoord(n)}</small>
                      </button>
                    ))}
                  </div>
                  <p className="ds-wsm2-vgl">{t.zolderKamersNoot}</p>
                </div>
              )}
              {openZolder && (
                <div className="ds-kaart">
                  <div className="ds-kaart-kop">{t.omvangVraag}</div>
                  <div role="radiogroup" aria-label={t.omvangVraag}>
                    {([[1, t.zolderDeel, t.zolderDeelSub, "een"], [null, t.heleZolder, t.heleZolderSub, "verdieping"]] as const).map(([n, kop, sub, ico]) => {
                      const aan = n === null ? a.omvang === "verdieping" : a.kamers === 1;
                      return (
                        <button key={kop} type="button" role="radio" aria-checked={aan} className={`ds-wsrij ds-wshel${aan ? " on" : ""}`} onClick={() => kiesAantal(n)}>
                          <span className="ds-wsrij-ico"><HoeveelIcoon omvang={ico} /></span>
                          <span className="ds-wsrij-t"><b>{kop}</b><small>{sub}</small></span>
                          <span className="ds-wsrij-box ds-wsrij-box--rond" aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {/* Else a number of rooms: tiles with as many little rooms above the figure. */}
              {!openZolder && !alleenKelder && (!alleenZolder || (a.zolder === "ingericht" && !!a.zolderKamers)) && (
              <div className="ds-kaart" role="radiogroup" aria-label={alleenZolder ? t.natteKamersVraag : t.kamersVraag}>
                {alleenZolder && <div className="ds-kaart-kop">{t.natteKamersVraag}</div>}
                <div className="ds-wsaantal">
                  {aantallen.map((n) => (
                    <button key={n} type="button" role="radio" aria-checked={a.kamers === n} className={a.kamers === n ? "on" : undefined} onClick={() => kiesAantal(n)}>
                      <span className="ds-wsaantal-kam" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
                      <b>{n === 4 && !alleenZolder ? "4+" : n}</b>
                      <small>{t.kamerWoord(n)}</small>
                    </button>
                  ))}
                </div>
                <div className="ds-wsomvang-of">{t.of}</div>
                <button type="button" role="radio" aria-checked={a.omvang === "verdieping"} className={`ds-wsrij ds-wshel${a.omvang === "verdieping" ? " on" : ""}`} onClick={() => kiesAantal(null)}>
                  <span className="ds-wsrij-ico"><HoeveelIcoon omvang="verdieping" /></span>
                  <span className="ds-wsrij-t"><b>{alleenZolder ? t.heleZolder : t.heleVerdieping}</b>{alleenZolder && <small>{t.heleZolderSub}</small>}</span>
                  <span className="ds-wsrij-box ds-wsrij-box--rond" aria-hidden="true" />
                </button>
              </div>
              )}
              {/* Then the surface: an estimate first (red, "estimated"), green once the visitor sets it. */}
              {a.omvang && m2 !== null && (!metZolder || a.zolder === "open" || !!a.zolderKamers) && (
                <div className="ds-kaart ds-wsm2">
                  <div className="ds-kaart-kop">{t.m2Vraag}</div>
                  <div className="ds-wsm2-waarde">
                    <span className="ds-wsm2-ca">±</span><b>{m2}</b><span>m²</span>
                    {!a.m2Gezet && <em>{t.m2Geschat}</em>}
                  </div>
                  <p className="ds-wsm2-vgl">{vergelijk}</p>
                  <div className={`ds-wsm2-schuif${a.m2Gezet ? " gezet" : ""}`} style={{ "--pos": `${(naarPos(m2) * 100).toFixed(2)}%` } as CSSProperties}>
                    <div className="ds-wsm2-baan"><i /></div>
                    {/* The reference points as stops on the track: passed ones light up in the fill. */}
                    {IJK.map(([v]) => (
                      <span key={v} className={`ds-wsm2-stip${m2 >= v ? " voorbij" : ""}`} style={{ left: `${(naarPos(v) * 100).toFixed(2)}%` }} aria-hidden="true" />
                    ))}
                    <div className="ds-wsm2-bol" aria-hidden="true"><i /></div>
                    <input type="range" min={0} max={1000} step={1} value={Math.round(naarPos(m2) * 1000)} aria-label={t.m2Label} aria-valuetext={`${m2} m²`}
                      onChange={(e) => zetM2(vanPos(Number(e.target.value) / 1000), true)}
                      onPointerUp={(e) => onM2Los?.(vanPos(Number(e.currentTarget.value) / 1000))}
                      onTouchEnd={(e) => onM2Los?.(vanPos(Number(e.currentTarget.value) / 1000))}
                      onKeyUp={(e) => onM2Los?.(vanPos(Number(e.currentTarget.value) / 1000))} />
                  </div>
                  <div className="ds-wsm2-ijk">
                    {IJK.map(([v, ico, wat]) => (
                      <button key={v} type="button" style={{ left: `${(naarPos(v) * 100).toFixed(2)}%` }} className={`${dicht?.[0] === v ? "dicht" : ""}${m2 >= v ? " voorbij" : ""}`.trim() || undefined} title={t.ijk[wat]} aria-label={`${v} m² · ${t.ijk[wat]}`} onClick={() => { zetM2(v, true); onM2Los?.(v); }}>
                        <MeubelIcoon grootte={ico} />{v} m²
                      </button>
                    ))}
                  </div>
                  <button type="button" className="ds-wsanders" onClick={() => zetM2(schatM2(a.kamers), false)}>{t.weetNiet}</button>
                </div>
              )}
            </>
          );
        })()}

        {/* First whether water still stands (that decides a pump), then whether the cause is fixed. */}
        {scherm === 3 && (
          <>
            <h2>{t.toestandKop}</h2>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.waterStaatVraag}</div>
              {tegels(t.jaNee, (k) => a.waterStaat === k, (k) => zet("waterStaat", k), t.waterStaatVraag, (k) => <WaterStaatIcoon staat={k} />, "twee", false, t.waterStaatSub)}
              {a.waterStaat === "ja" && <p className="ds-ws-tip ds-ws-tip--in">{t.waterStaatTip}</p>}
            </div>
            {heeftHerstel(a.oorzaak) && (
              <div className="ds-kaart">
                <div className="ds-kaart-kop">{t.hersteldVraag[a.oorzaak]}</div>
                {tegels(t.jaNeeWeet, (k) => a.hersteld === k, (k) => zet("hersteld", k), t.hersteldVraag[a.oorzaak], (k) => <HerstelIcoon staat={k} />, "drie")}
                {a.hersteld === "nee" && <p className="ds-ws-tip ds-ws-tip--in">{t.hersteldTip}</p>}
              </div>
            )}
          </>
        )}

        {scherm === 4 && (
          <>
            {/* Design A (Brent 01-12-2026): two clear questions, each its own card with a heading;
                tiles that say what they mean; "since when" as pictures of what time does. */}
            <div className="ds-wsrij-kop">
              <h2>{t.natVraag}</h2>
              <p>{t.natLead}</p>
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop ds-kaart-kop--rij">{t.natWaar}<span>{t.meerdere}</span></div>
              {tegels(t.natKort, (k) => a.nat.includes(k), (k) => wissel("nat", k), t.natWaar, (k) => <NatIcoon wat={k} />, "rij", true, t.natSub)}
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.sindsVraag}</div>
              {tegels(t.sindsOpties, (k) => a.sinds === k, (k) => zet("sinds", k), t.sindsVraag, (k) => <SindsIcoon sinds={k} />, "drie", false, t.sindsSub)}
              <button type="button" role="switch" aria-checked={a.schimmel} className={`ds-ws-schakel${a.schimmel ? " on" : ""}`} onClick={() => zet("schimmel", !a.schimmel)}>
                <span className="ds-wst-ico"><SchimmelIcoon /></span>
                <span className="ds-wst-t"><b>{t.schimmel}</b><small>{t.schimmelSub}</small></span>
                <i className="knop" aria-hidden="true" />
              </button>
              {a.sinds === "48u" && <p className="ds-ws-tip ds-ws-tip--in">{t.snelTip}</p>}
            </div>
          </>
        )}

        {scherm === 5 && (
          <>
            {/* No device list here: the package is worked out after the request (Brent 04-12-2026).
                The progress sits above the heading on this screen, so the footer holds only the action. */}
            <div className="ds-ws-voortgang" aria-hidden="true">{Array.from({ length: AANTAL_SCHERMEN }, (_, i) => <i key={i} />)}</div>
            <h2>{t.s3Kop}</h2>
            <p className="ds-sub">{t.s3Sub}</p>
            <div className="ds-ws-velden ds-ws-velden--kort">
              {veld(t.voornaam, <input data-veld="voornaam" aria-invalid={toonFout && ontbreekt.voornaam} value={a.voornaam} onChange={tekst("voornaam")} autoComplete="given-name" />, false, toonFout && ontbreekt.voornaam)}
              {veld(t.achternaam, <input data-veld="achternaam" aria-invalid={toonFout && ontbreekt.achternaam} value={a.achternaam} onChange={tekst("achternaam")} autoComplete="family-name" />, false, toonFout && ontbreekt.achternaam)}
              {veld(t.telefoon, <input data-veld="telefoon" aria-invalid={toonFout && ontbreekt.telefoon} value={a.telefoon} onChange={tekst("telefoon", maskPhone)} inputMode="tel" autoComplete="tel" placeholder="0470 12 34 56" />, true, toonFout && ontbreekt.telefoon)}
              {veld(t.email, <input data-veld="email" aria-invalid={toonFout && ontbreekt.email} value={a.email} onChange={tekst("email", maskEmail)} inputMode="email" autoComplete="email" placeholder="naam@voorbeeld.be" />, true, toonFout && ontbreekt.email)}
            </div>
            <div className="ds-ws-velden ds-ws-velden--pc">
              {veld(t.postcode, <input data-veld="postcode" aria-invalid={toonFout && ontbreekt.postcode} value={a.postcode} onChange={tekst("postcode")} inputMode="numeric" autoComplete="postal-code" placeholder="3270" />, false, toonFout && ontbreekt.postcode)}
              {veld(t.gemeente, <input data-veld="gemeente" aria-invalid={toonFout && ontbreekt.gemeente} value={a.gemeente} onChange={tekst("gemeente")} autoComplete="address-level2" />, false, toonFout && ontbreekt.gemeente)}
            </div>

            {/* Everything the team can also ask on the phone: there, not in the way. */}
            <details className="ds-ws-meer">
              <summary>{t.meerToevoegen}</summary>
              <div className="ds-ws-velden">
                {veld(t.straat, <input value={a.straat} onChange={tekst("straat")} autoComplete="address-line1" />)}
                {veld(t.nr, <input value={a.nr} onChange={tekst("nr")} inputMode="text" />)}
              </div>
              <div className="ds-kaart-kop ds-ws-sub">{t.wanneerKort}</div>
              {keuzes(t.leveringOpties, a.levering, (k) => zet("levering", k), t.leveringVraag)}
              <div className="ds-kaart-kop ds-ws-sub">{t.verzekeringVraag}</div>
              {keuzes(t.verzekeringOpties, a.verzekering, (k) => zet("verzekering", k), t.verzekeringVraag)}
              {a.verzekering === "ja" && (
                <div className="ds-ws-velden ds-ws-velden--los">{veld(t.dossier, <input value={a.dossier} onChange={tekst("dossier")} />, true)}</div>
              )}
              <div className="ds-kaart-kop ds-ws-sub">{t.fotosVraag}</div>
              <label className="ds-ws-upload">
                <input type="file" accept="image/*,application/pdf" multiple onChange={fotosErbij} />
                {fotos.length ? t.fotosGekozen(fotos.length) : t.fotosKies}
              </label>
              {geweigerd.length > 0 && <p className="ds-ws-noot">{t.fotosGeweigerd(geweigerd.join(", "))}</p>}
              <button type="button" role="checkbox" aria-checked={a.klant === "bedrijf"} className={`ds-ws-check${a.klant === "bedrijf" ? " on" : ""}`} onClick={() => zet("klant", a.klant === "bedrijf" ? "particulier" : "bedrijf")}>
                <span className="cb" aria-hidden="true">✓</span>{t.klantOpties.bedrijf}
              </button>
              {a.klant === "bedrijf" && <div className="ds-ws-velden ds-ws-velden--los">{veld(t.btw, <input value={a.btw} onChange={tekst("btw")} />, true)}</div>}
              <div className="ds-ws-velden ds-ws-velden--los">
                {veld(t.opmerking, <textarea rows={2} value={a.opmerking} onChange={(e) => zet("opmerking", e.target.value)} />, true)}
              </div>
            </details>
            {/* Honeypot: mensen zien dit veld niet, bots vullen het in (zie api/contact.ts). */}
            <input className="ds-ws-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </>
        )}
      </div>

      {/* Above the buttons, outside the scrolling questions: at the bottom of a long contact
          screen a failed send stayed out of view on a phone, and the button just came back. */}
      {fout && <p className="ds-ws-fout" role="alert">{fout}</p>}
      <div className={`ds-foot${scherm === LAATSTE_VRAAG ? " ds-foot--aanvraag" : ""}`}>
        <button type="button" className="ds-back" onClick={terug} aria-label={t.terug}>{scherm === LAATSTE_VRAAG ? "←" : t.terug}</button>
        <ol className="ds-bar" aria-label={t.schermVan(scherm + 1, AANTAL_SCHERMEN)}>
          {Array.from({ length: AANTAL_SCHERMEN }, (_, i) => (
            <li key={i} className={i < scherm ? "done" : i === scherm ? "on" : undefined} aria-current={i === scherm ? "step" : undefined} />
          ))}
        </ol>
        <button type="button" className={`ds-next${scherm === LAATSTE_VRAAG ? " ds-next--aanvraag" : ""}`} disabled={(scherm !== LAATSTE_VRAAG && !klaar[scherm]) || bezig} onClick={verder}>
          {scherm === LAATSTE_VRAAG ? (bezig ? t.bezig : t.verstuur) : t.volgende}
        </button>
      </div>
    </>
  );
}
