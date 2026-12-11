import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ChangeEvent, type ReactNode } from "react";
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
import { HerstelIcoon, HoeveelIcoon, NatIcoon, PlekIcoon, SchimmelIcoon, SindsIcoon, WaterStaatIcoon } from "./waterschadeIconen";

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
  repair), what is wet, then address and contact. Screen 7 is the thank-you.
*/
type Scherm = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
const AANTAL_SCHERMEN = 7;
const LAATSTE_VRAAG = 6;
const KLAAR = 7;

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

/** Foto's bij de oorzaken. "anders" blijft in het type voor oude antwoorden, maar is geen keuze meer. */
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
}

/** What a flood wets, without asking: the floor, and the walls up to where the water stood. */
const VLOED_NAT: Keuze["nat"][] = ["vloer", "muren"];

export default function WaterschadeAanvraag({ onTerug, onOpnieuw, onWijzig, onScherm, droogplan, onFilmOpnieuw }: Props) {
  const t = useCopy(COPY);
  const taal = useTaal();
  const [scherm, setScherm] = useState<Scherm>(0);
  const [a, setA] = useState<Antwoorden>(LEEG);
  const [fotos, setFotos] = useState<File[]>([]);
  const [geweigerd, setGeweigerd] = useState<string[]>([]);
  const [honeypot, setHoneypot] = useState("");
  const [bezig, setBezig] = useState(false);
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

  /*
    A flood: there is nothing to ask about what is wet — the water stood in the room, so the floor
    and the foot of the walls are (Brent 11-12-2026: "only ask since when"). Filled in here, so the
    3D, the devices and the message get it; cleared again when the visitor picks another cause.
  */
  useEffect(() => {
    if (a.oorzaak === "overstroming") setA((p) => (p.nat.join() === VLOED_NAT.join() ? p : { ...p, nat: [...VLOED_NAT] }));
    else setA((p) => (p.nat.join() === VLOED_NAT.join() ? { ...p, nat: [] } : p));
  }, [a.oorzaak]);
  const vloed = a.oorzaak === "overstroming";

  const zet = <K extends keyof Antwoorden>(k: K, v: Antwoorden[K]) => setA((p) => ({ ...p, [k]: v }));
  const wissel = <K extends "plekken" | "nat">(k: K, v: Antwoorden[K][number]) =>
    setA((p) => {
      const huidig = p[k] as string[];
      return { ...p, [k]: huidig.includes(v) ? huidig.filter((x) => x !== v) : [...huidig, v] };
    });
  const tekst = (k: "straat" | "nr" | "postcode" | "gemeente" | "dossier" | "voornaam" | "achternaam" | "telefoon" | "email" | "btw", masker?: (v: string) => string) =>
    (e: ChangeEvent<HTMLInputElement>) => zet(k, masker ? masker(e.target.value) : e.target.value);

  /* Per scherm wat minstens nodig is om verder te mogen. */
  const klaar: Record<Exclude<Scherm, 7>, boolean> = {
    0: !!a.oorzaak,
    1: a.plekken.length > 0,
    // With the attic wet, first what kind of attic: that decides whether rooms can be counted.
    2: !!a.omvang && a.m2 !== null && (!a.plekken.includes("zolder") || a.zolder === "open" || (a.zolder === "ingericht" && !!a.zolderKamers)),
    3: !!a.waterStaat && (!heeftHerstel(a.oorzaak) || !!a.hersteld),
    4: a.nat.length > 0 && !!a.sinds,
    5: a.postcode.trim().length > 3 && a.gemeente.trim().length > 1 && !!a.levering && !!a.verzekering && !!a.stroom,
    // Telefoon is hier verplicht: bij waterschade bellen we terug. Mail eist het portaal.
    6: a.voornaam.trim().length > 1 && a.achternaam.trim().length > 1 && a.telefoon.replace(/\D/g, "").length >= 9 && isValidEmail(a.email),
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
  /*
    On a phone the panel is a size container (its height queries shrink the steps), so it cannot
    grow or shrink with its content: a short question sat on a tall white panel. Measure what the
    question needs and hand it to the CSS as --ws-inhoud-h; droogsimulator.css decides how much of
    it the house may take. The first question sizes itself in CSS (its photos stretch, so their
    measured height would never shrink).
  */
  const bodyRef = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const body = bodyRef.current;
    const panel = body?.closest<HTMLElement>(".ds-panel");
    const main = body?.closest<HTMLElement>(".ds-main");
    if (!body || !panel || !main) return;
    // Up to the bottom of the last child, not scrollHeight: that never drops below the box itself,
    // so a panel that is too tall would measure itself as needed and never shrink.
    const meet = () => {
      const top = body.getBoundingClientRect().top - body.scrollTop;
      const onder = Math.max(0, ...Array.from(body.children).map((c) => c.getBoundingClientRect().bottom - top));
      const inhoud = onder + parseFloat(getComputedStyle(body).paddingBottom || "0");
      const rest = panel.getBoundingClientRect().height - body.clientHeight;
      main.style.setProperty("--ws-inhoud-h", `${Math.ceil(rest + inhoud)}px`);
    };
    meet();
    const ro = new ResizeObserver(meet);
    ro.observe(body);
    Array.from(body.children).forEach((c) => ro.observe(c));
    return () => {
      ro.disconnect();
      main.style.removeProperty("--ws-inhoud-h");
    };
  }, [scherm]);

  const doorTimer = useRef<number | null>(null);
  useEffect(() => () => { if (doorTimer.current) window.clearTimeout(doorTimer.current); }, []);
  const kiesOorzaak = (k: Keuze["oorzaak"]) => {
    setA((p) => ({ ...p, oorzaak: k, plekken: passend(k, p.plekken), hersteld: heeftHerstel(k) ? p.hersteld : null }));
    if (doorTimer.current) window.clearTimeout(doorTimer.current);
    doorTimer.current = window.setTimeout(() => setScherm(1), 280);
  };

  const terug = () => (scherm === 0 ? onTerug() : setScherm((s) => (s - 1) as Scherm));
  const verder = () => (scherm === LAATSTE_VRAAG ? void verstuur() : setScherm((s) => (s + 1) as Scherm));

  if (scherm === KLAAR) {
    return (
      <>
        <div className="ds-body ds-ws" key="klaar" ref={bodyRef}>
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
  /* One question as one row with a small Ja | Nee (| Weet niet) switch (step 3, mockup B). */
  const schakelRij = <K extends string>(vraag: string, icoon: ReactNode, opties: Record<K, string>, waarde: K | null, kies: (k: K) => void) => (
    <div className={`ds-wstoe${waarde ? " on" : ""}`}>
      <span className="ds-wstoe-ico" aria-hidden="true">{icoon}</span>
      <span className="ds-wstoe-q">{vraag}</span>
      <span className="ds-wstoe-sw" role="radiogroup" aria-label={vraag}>
        {(Object.keys(opties) as K[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={waarde === k} className={waarde === k ? "on" : undefined} onClick={() => kies(k)}>{opties[k]}</button>
        ))}
      </span>
    </div>
  );
  const veld = (label: string, input: ReactNode, breed = false) => (
    <label className={`ds-ws-veld${breed ? " breed" : ""}`}>
      <span>{label}</span>
      {input}
    </label>
  );

  return (
    <>
      <div className="ds-body ds-ws" key={scherm} ref={bodyRef}>
        {scherm === 0 && (
          <>
            <h2>{t.s0Kop}</h2>
            {/*
              One full photo per cause with its name on it, and a ring that turns into a green
              tick when picked — the house-type cards of the drying simulator. "Iets anders"
              is gone (04-12-2026): it led nowhere, and the four causes cover what we dry.
            */}
            <div className="ds-wsfotos" role="radiogroup" aria-label={t.s0Kop}>
              {(Object.keys(OORZAAK_FOTO) as (keyof typeof OORZAAK_FOTO)[]).map((k) => (
                <button key={k} type="button" role="radio" aria-checked={a.oorzaak === k} className={`ds-wsfoto${a.oorzaak === k ? " on" : ""}`} onClick={() => kiesOorzaak(k)}>
                  <img src={OORZAAK_FOTO[k]} alt="" loading="lazy" decoding="async" />
                  <span className="ds-wsfoto-t">
                    <b>{t.oorzaken[k]}</b>
                    <small>{t.oorzaakSub[k]}</small>
                  </span>
                  <i className="ds-wsfoto-bol" aria-hidden="true" />
                </button>
              ))}
            </div>
          </>
        )}

        {/*
          Where and how much, one per screen (design B1, 01-12-2026): rows with a pictogram that
          reads at a glance, a box that says it is a choice, and storeys that cannot fit the
          cause are simply left out, without a note (removed 04-12-2026).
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
          const aantallen = alleenZolder ? Array.from({ length: Math.min(5, a.zolderKamers ?? 0) }, (_, i) => i + 1) : [1, 2, 3, 4];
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
                <p>{lijstMet(a.plekken.map((k) => t.plekken[k]), t.en)}</p>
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
                    {/* The landing counts (VerhuurSimulatorPage's WS_ZOLDER_INGERICHT): a converted attic
                        is at least a room, the storage room and the landing. */}
                    {[3, 4, 5, 6].map((n) => (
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
              <div className="ds-kaart">
                <div className="ds-kaart-kop">{alleenZolder ? t.natteKamersVraag : t.kamersVraag}</div>
                <div className="ds-wsaantal" role="radiogroup" aria-label={alleenZolder ? t.natteKamersVraag : t.kamersVraag}>
                  {aantallen.map((n) => (
                    <button key={n} type="button" role="radio" aria-checked={a.kamers === n} className={a.kamers === n ? "on" : undefined} onClick={() => kiesAantal(n)}>
                      <span className="ds-wsaantal-kam" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>
                      <b>{n === 4 && !alleenZolder ? "4+" : n}</b>
                      <small>{t.kamerWoord(n)}</small>
                    </button>
                  ))}
                </div>
                <button type="button" role="radio" aria-checked={a.omvang === "verdieping"} className={`ds-wsrij ds-wshel${a.omvang === "verdieping" ? " on" : ""}`} onClick={() => kiesAantal(null)}>
                  <span className="ds-wsrij-ico"><HoeveelIcoon omvang="verdieping" /></span>
                  <span className="ds-wsrij-t"><b>{alleenZolder ? t.heleZolder : t.omvang.verdieping}</b><small>{alleenZolder ? t.heleZolderSub : t.omvangSub.verdieping}</small></span>
                  <span className="ds-wsrij-box ds-wsrij-box--rond" aria-hidden="true" />
                </button>
              </div>
              )}
              {/* Then the surface: an estimate first (red, "estimated"), green once the visitor sets it. */}
              {a.omvang && m2 !== null && (!metZolder || a.zolder === "open" || !!a.zolderKamers) && (
                <div className="ds-kaart ds-wsm2">
                  <div className="ds-kaart-kop ds-kaart-kop--rij">{t.m2Vraag}{(a.kamers ?? 0) > 1 && <span>{t.m2Samen}</span>}</div>
                  <div className="ds-wsm2-waarde">
                    <span className="pm">±</span><b>{m2}</b><span>m²</span>
                    <em className={a.m2Gezet ? "gezet" : undefined}>{a.m2Gezet ? t.m2Gezet : t.m2Geschat}</em>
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
                      onChange={(e) => zetM2(vanPos(Number(e.target.value) / 1000), true)} />
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* First whether water still stands (that decides a pump), then whether the cause is fixed. */}
        {scherm === 3 && (
          <>
            <h2>{t.toestandKop}</h2>
            {/*
              Mockup B (Brent 04-12-2026): one white row per question — the picture shows the
              answer, a small switch on the right, a green ring once answered. The tips sit under
              their row. The repair question only for a cause that can be repaired.
            */}
            {schakelRij(t.waterStaatVraag, <WaterStaatIcoon staat={a.waterStaat === "ja" ? "ja" : "nee"} />, t.jaNee, a.waterStaat, (k) => zet("waterStaat", k))}
            {a.waterStaat === "ja" && <p className="ds-ws-tip ds-wstoe-tip">{t.waterStaatTip}</p>}
            {heeftHerstel(a.oorzaak) && (
              <>
                {schakelRij(t.hersteldVraag[a.oorzaak], <HerstelIcoon staat={a.hersteld ?? "nee"} />, t.jaNeeWeet, a.hersteld, (k) => zet("hersteld", k))}
                {a.hersteld === "nee" && <p className="ds-ws-tip ds-wstoe-tip">{t.hersteldTip}</p>}
              </>
            )}
          </>
        )}

        {scherm === 4 && (
          <>
            {/* Design A (Brent 01-12-2026): two clear questions, each its own card with a heading;
                tiles that say what they mean; "since when" as pictures of what time does. */}
            <div className="ds-wsrij-kop">
              <h2>{vloed ? t.sindsVraag : t.natVraag}</h2>
              <p>{t.natLead}</p>
            </div>
            {/*
              Cleaner (Brent 04-12-2026): no grey cards. Each question is a small heading on the
              white with its choices under it, in the style of the storey rows: white tiles with a
              hairline and a box top right for "where" (more than one), and three plain text
              buttons for "since when". Since 11-12-2026 those are cards again, each with a little
              wall the damp climbs up: the plain buttons, one filled green, looked unfinished.
            */}
            {!vloed && (
            <section className="ds-wsnat">
              <div className="ds-wsnat-kop"><b>{t.natWaar}</b><span>{t.meerdere}</span></div>
              <div className="ds-wsnat-raster" role="group" aria-label={t.natWaar}>
                {(Object.keys(t.natKort) as Keuze["nat"][]).map((k) => (
                  <button key={k} type="button" role="checkbox" aria-checked={a.nat.includes(k)} className={`ds-wsnat-tegel${a.nat.includes(k) ? " on" : ""}`} onClick={() => wissel("nat", k)}>
                    <span className="ds-wsnat-ico"><NatIcoon wat={k} /></span>
                    <span className="ds-wsnat-t"><b>{t.natKort[k]}</b>{t.natSub[k] && <small>{t.natSub[k]}</small>}</span>
                    <span className="ds-wsrij-box" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>
            )}
            <section className="ds-wsnat">
              {!vloed && <div className="ds-wsnat-kop"><b>{t.sindsVraag}</b></div>}
              <div className="ds-wsnat-sinds" role="radiogroup" aria-label={t.sindsVraag}>
                {(Object.keys(t.sindsOpties) as Keuze["sinds"][]).map((k) => (
                  <button key={k} type="button" role="radio" aria-checked={a.sinds === k} className={a.sinds === k ? "on" : undefined} onClick={() => zet("sinds", k)}>
                    <span className="ds-wsnat-ico"><SindsIcoon sinds={k} /></span>
                    <b>{t.sindsOpties[k]}</b>
                    <small>{t.sindsSub[k]}</small>
                    <i className="ds-wsrij-box" aria-hidden="true" />
                  </button>
                ))}
              </div>
              <button type="button" role="switch" aria-checked={a.schimmel} className={`ds-ws-schakel ds-wsnat-schimmel${a.schimmel ? " on" : ""}`} onClick={() => zet("schimmel", !a.schimmel)}>
                <span className="ds-wst-ico"><SchimmelIcoon /></span>
                <span className="ds-wst-t"><b>{t.schimmel}</b><small>{t.schimmelSub}</small></span>
                <i className="knop" aria-hidden="true" />
              </button>
              {a.sinds === "48u" && <p className="ds-ws-tip">{t.snelTip}</p>}
            </section>
          </>
        )}

        {scherm === 5 && (
          <>
            {/* While the house shows the drying: what goes in, and play it again. */}
            {droogplan && (
              <div className="ds-kaart ds-wsaanpak">
                <div className="ds-kaart-kop ds-kaart-kop--rij">
                  {t.aanpakKop}
                  {onFilmOpnieuw && (
                    <button type="button" className="ds-wsaanpak-opnieuw" onClick={onFilmOpnieuw}>
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5v3h3" /></svg>
                      {t.aanpakOpnieuw}
                    </button>
                  )}
                </div>
                <ul>
                  {droogplan.pomp && <li><i className="ds-l-pomp" />{t.aanpakPomp}</li>}
                  {droogplan.drogers > 0 && <li><i className="ds-l-droger" />{t.aanpakDrogers(droogplan.drogers)}</li>}
                  {droogplan.ventilatoren > 0 && <li><i className="ds-l-fan" />{t.aanpakVentilatoren(droogplan.ventilatoren)}</li>}
                  {a.schimmel && <li><i className="ds-l-schimmel" />{t.aanpakSchimmel}</li>}
                </ul>
                <p>{t.aanpakNoot}</p>
              </div>
            )}
            <h2>{t.s2Kop}</h2>
            <div className="ds-kaart ds-ws-velden">
              {veld(t.straat, <input value={a.straat} onChange={tekst("straat")} autoComplete="address-line1" />, true)}
              {veld(t.nr, <input value={a.nr} onChange={tekst("nr")} inputMode="text" />)}
              {veld(t.postcode, <input value={a.postcode} onChange={tekst("postcode")} inputMode="numeric" autoComplete="postal-code" />)}
              {veld(t.gemeente, <input value={a.gemeente} onChange={tekst("gemeente")} autoComplete="address-level2" />, true)}
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.leveringVraag}</div>
              {keuzes(t.leveringOpties, a.levering, (k) => zet("levering", k), t.leveringVraag)}
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.verzekeringVraag}</div>
              {keuzes(t.verzekeringOpties, a.verzekering, (k) => zet("verzekering", k), t.verzekeringVraag)}
              {a.verzekering === "ja" && (
                <div className="ds-ws-velden ds-ws-velden--los">{veld(t.dossier, <input value={a.dossier} onChange={tekst("dossier")} />, true)}</div>
              )}
              <p className="ds-ws-noot">{t.rapportNoot}</p>
            </div>
            <div className="ds-kaart ds-ws-rij ds-ws-rij--stapel">
              <b>{t.stroomVraag}</b>
              {keuzes(t.jaNeeWeet, a.stroom, (k) => zet("stroom", k), t.stroomVraag)}
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop ds-kaart-kop--rij">{t.fotosVraag}<span>{t.optioneel}</span></div>
              <label className="ds-ws-upload">
                <input type="file" accept="image/*,application/pdf" multiple onChange={fotosErbij} />
                {fotos.length ? t.fotosGekozen(fotos.length) : t.fotosKies}
              </label>
              {geweigerd.length > 0 && <p className="ds-ws-noot">{t.fotosGeweigerd(geweigerd.join(", "))}</p>}
            </div>
          </>
        )}

        {scherm === 6 && (
          <>
            <h2>{t.s3Kop}</h2>
            <p className="ds-sub">{t.s3Sub}</p>
            <div className="ds-kaart ds-ws-velden">
              {veld(t.voornaam, <input value={a.voornaam} onChange={tekst("voornaam")} autoComplete="given-name" />)}
              {veld(t.achternaam, <input value={a.achternaam} onChange={tekst("achternaam")} autoComplete="family-name" />)}
              {veld(t.telefoon, <input value={a.telefoon} onChange={tekst("telefoon", maskPhone)} inputMode="tel" autoComplete="tel" />, true)}
              {veld(t.email, <input value={a.email} onChange={tekst("email", maskEmail)} inputMode="email" autoComplete="email" />, true)}
            </div>
            <div className="ds-kaart">
              {keuzes(t.klantOpties, a.klant, (k) => zet("klant", k), t.klantOpties.particulier)}
              {a.klant === "bedrijf" && <div className="ds-ws-velden ds-ws-velden--los">{veld(t.btw, <input value={a.btw} onChange={tekst("btw")} />, true)}</div>}
            </div>
            <div className="ds-kaart ds-ws-velden">
              {veld(t.opmerking, <textarea rows={2} value={a.opmerking} onChange={(e) => zet("opmerking", e.target.value)} />, true)}
            </div>
            {/* Honeypot: mensen zien dit veld niet, bots vullen het in (zie api/contact.ts). */}
            <input className="ds-ws-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </>
        )}
      </div>

      {/* Above the buttons, outside the scrolling questions: at the bottom of a long contact
          screen a failed send stayed out of view on a phone, and the button just came back. */}
      {fout && <p className="ds-ws-fout" role="alert">{fout}</p>}
      <div className="ds-foot">
        <button type="button" className="ds-back" onClick={terug}>{t.terug}</button>
        <ol className="ds-bar" aria-label={t.schermVan(scherm + 1, AANTAL_SCHERMEN)}>
          {Array.from({ length: AANTAL_SCHERMEN }, (_, i) => (
            <li key={i} className={i < scherm ? "done" : i === scherm ? "on" : undefined} aria-current={i === scherm ? "step" : undefined} />
          ))}
        </ol>
        <button type="button" className="ds-next" disabled={!klaar[scherm] || bezig} onClick={verder}>
          {scherm === LAATSTE_VRAAG ? (bezig ? t.bezig : t.verstuur) : t.volgende}
        </button>
      </div>
    </>
  );
}
