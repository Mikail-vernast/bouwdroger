import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ChangeEvent, type ReactNode } from "react";
import { isValidEmail, maskEmail, maskPhone } from "@/lib/inputMask";
import { MAX_FILES, filterAcceptable, uploadFormFiles } from "@/lib/formUploads";
import { CONTACT } from "@/lib/site";
import { useCopy, useTaal } from "@/i18n/useTaal";
import { COPY, heeftHerstel, type Antwoorden, type HerstelOorzaak, type Keuze } from "./WaterschadeAanvraag.copy";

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
import { HerstelIcoon, HoeveelIcoon, PlekIcoon, WaterStaatIcoon } from "./waterschadeIconen";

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
/** Step 2a: storeys from the top down, their level on the rail, and the photo of each. */
const PLEK_VAN_BOVEN: Keuze["plek"][] = ["zolder", "verdieping", "gelijkvloers", "kelder"];
const PLEK_NIVEAU: Record<Keuze["plek"], string> = { zolder: "+2", verdieping: "+1", gelijkvloers: "0", kelder: "\u22121" };
const PLEK_FOTO: Record<Keuze["plek"], { src: string; pos: string }> = {
  zolder: { src: "/simulator/ws-plek-zolder.webp", pos: "42% 55%" },
  verdieping: { src: "/simulator/ws-plek-verdieping.webp", pos: "55% 60%" },
  gelijkvloers: { src: "/simulator/ws-plek-gelijkvloers.webp", pos: "62% 50%" },
  kelder: { src: "/simulator/ws-plek-kelder.webp", pos: "40% 55%" },
};

/** Step 3: photos of each answer, generated with Codex (22-12-2026); same room or pipe per pair. */
const TOESTAND_FOTO = { waterJa: "/simulator/ws-toestand-water-ja.webp", waterNee: "/simulator/ws-toestand-water-nee.webp" };
const HERSTEL_FOTO: Record<HerstelOorzaak, Record<"ja" | "nee", string>> = {
  lek: { ja: "/simulator/ws-toestand-lek-ja.webp", nee: "/simulator/ws-toestand-lek-nee.webp" },
  dak: { ja: "/simulator/ws-toestand-dak-ja.webp", nee: "/simulator/ws-toestand-dak-nee.webp" },
  anders: { ja: "/simulator/ws-toestand-lek-ja.webp", nee: "/simulator/ws-toestand-lek-nee.webp" },
};

/** Step 4: what wet looks like in each place, generated with Codex (22-12-2026). */
const NAT_FOTO: Record<Keuze["nat"] | "schimmel", string> = {
  vloer: "/simulator/ws-nat-vloer.webp",
  muren: "/simulator/ws-nat-muren.webp",
  plafond: "/simulator/ws-nat-plafond.webp",
  isolatie: "/simulator/ws-nat-isolatie.webp",
  schimmel: "/simulator/ws-nat-schimmel.webp",
};
/** Step 4: the same wall a few hours, a few days and weeks after the water (Codex, 22-12-2026). */
const TIJD_FOTO: Record<Keuze["sinds"], string> = {
  "48u": "/simulator/ws-tijd-vers.webp",
  week: "/simulator/ws-tijd-week.webp",
  langer: "/simulator/ws-tijd-langer.webp",
};
const SINDS_VOLGORDE: Keuze["sinds"][] = ["48u", "week", "langer"];

/** The photos a screen shows, so they can be fetched while the screen before it is still open. */
function fotosVan(scherm: number, oorzaak: Antwoorden["oorzaak"]): string[] {
  if (scherm === 1) return Object.values(PLEK_FOTO).map((f) => f.src);
  if (scherm === 3) {
    const herstel = oorzaak && heeftHerstel(oorzaak) ? Object.values(HERSTEL_FOTO[oorzaak]) : [];
    return [...Object.values(TOESTAND_FOTO), ...herstel];
  }
  if (scherm === 4) return [...Object.values(NAT_FOTO), ...Object.values(TIJD_FOTO)];
  return [];
}
const alGeladen = new Set<string>();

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
  // On a slow connection a screen's photos took 8-12 s on 3G after "Volgende" (measured
  // 22-12-2026). Fetch the next two screens' photos once the current screen has had a moment for
  // its own, so they are there by the time the visitor gets to them.
  useEffect(() => {
    const id = window.setTimeout(() => {
      for (const src of [...fotosVan(scherm + 1, a.oorzaak), ...fotosVan(scherm + 2, a.oorzaak)]) {
        if (alGeladen.has(src)) continue;
        alGeladen.add(src);
        const img = new Image();
        img.decoding = "async";
        img.src = src;
      }
    }, 800);
    return () => window.clearTimeout(id);
  }, [scherm, a.oorzaak]);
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
  /*
    One question as a card (design A2, Brent 22-12-2026): a photo of the answer with the
    question in white on it, then the answers as buttons with a pictogram and the full answer.
    The photo follows the chosen answer; before that, and on "weet niet", it shows the damage
    (the answer marked standaard: water standing, the leak still running). Answered = green ring,
    and the number turns red. "Weet niet" is a small question mark next to the answers.
  */
  type Antwoord<K extends string> = { k: K; label: string; icoon: ReactNode; foto?: string; standaard?: boolean };
  const vraagKaart = <K extends string>(nr: number, vraag: string, opties: Antwoord<K>[], waarde: K | null, kies: (k: K) => void, tip?: ReactNode) => {
    const toon = opties.find((o) => o.k === waarde && o.foto)?.foto ?? opties.find((o) => o.standaard)?.foto ?? opties[0].foto;
    return (
      <div className={`ds-wsvr${waarde ? " on" : ""}`}>
        <div className="ds-wsvr-beeld">
          {opties.filter((o) => o.foto).map((o) => <img key={o.k} src={o.foto} alt="" decoding="async" className={o.foto === toon ? undefined : "weg"} />)}
          <span className="ds-wsvr-q"><i aria-hidden="true">{nr}</i>{vraag}</span>
        </div>
        <div className="ds-wsvr-knoppen" role="radiogroup" aria-label={vraag}>
          {opties.map((o) => (
            <button key={o.k} type="button" role="radio" aria-checked={waarde === o.k} aria-label={o.foto ? undefined : o.label} title={o.foto ? undefined : o.label}
              className={`${o.foto ? "" : "klein"}${waarde === o.k ? " on" : ""}`.trim() || undefined} onClick={() => kies(o.k)}>
              <span className="ds-wsvr-ico" aria-hidden="true">{o.icoon}</span>{o.foto && <span>{o.label}</span>}
            </button>
          ))}
        </div>
        {tip && <p className="ds-wsvr-tip"><svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" /><path d="M13 7.5s-3.6 4.2-3.6 6.6a3.6 3.6 0 0 0 7.2 0c0-2.4-3.6-6.6-3.6-6.6z" /></svg><span>{tip}</span></p>}
      </div>
    );
  };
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
          Which storey (design D, 22-12-2026): the storeys in house order, attic on top, each
          with its level on a rail (+2 … −1) and a photo of that storey, and a dashed ground
          line above the cellar. A chosen row gets the green ring and a blue water line in its
          photo; its level turns red. Storeys that cannot fit the cause are left out.
          Photos: generated with Codex (22-12-2026), one recognisable room per storey.
        */}
        {scherm === 1 && (() => {
          const zichtbaar = PLEK_VAN_BOVEN.filter((k) => kanOp(a.oorzaak, k));
          const nat = zichtbaar.filter((k) => a.plekken.includes(k)).map((k) => t.plekken[k].toLowerCase());
          const natZin = lijstMet(nat, t.en);
          return (
            <>
              <div className="ds-wsrij-kop">
                <h2>{t.waarKop}</h2>
                <p>{t.waarHint}</p>
              </div>
              <div className="ds-wsniv" role="group" aria-label={t.waarKop}>
                <span className="ds-wsniv-rail" aria-hidden="true" />
                {zichtbaar.map((k) => (
                  <Fragment key={k}>
                    {k === "kelder" && zichtbaar.length > 1 && <div className="ds-wsniv-grond" aria-hidden="true">{t.grond}</div>}
                    <button type="button" role="checkbox" aria-checked={a.plekken.includes(k)} className={`ds-wsniv-rij${a.plekken.includes(k) ? " on" : ""}`} onClick={() => wissel("plekken", k)}>
                      <span className="ds-wsniv-nr" aria-hidden="true">{PLEK_NIVEAU[k]}</span>
                      <span className="ds-wsniv-foto"><img src={PLEK_FOTO[k].src} alt="" loading="lazy" decoding="async" style={{ objectPosition: PLEK_FOTO[k].pos }} /></span>
                      <span className="ds-wsrij-t"><b>{t.plekken[k]}</b><small>{t.plekSub[k]}</small></span>
                      <span className="ds-wsrij-box" aria-hidden="true" />
                    </button>
                  </Fragment>
                ))}
              </div>
              <p className="ds-wsniv-samen" aria-live="polite">{nat.length ? <>{t.natSamen} <b>{natZin}</b></> : t.natNiets}</p>
            </>
          );
        })()}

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
            <div className="ds-wsvragen">
              {vraagKaart(1, t.waterStaatVraag, [
                { k: "ja", label: t.waterAntwoord.ja, icoon: <WaterStaatIcoon staat="ja" />, foto: TOESTAND_FOTO.waterJa, standaard: true },
                { k: "nee", label: t.waterAntwoord.nee, icoon: <WaterStaatIcoon staat="nee" />, foto: TOESTAND_FOTO.waterNee },
              ], a.waterStaat, (k) => zet("waterStaat", k))}
              {/* The repair question only for a cause that can be repaired. */}
              {heeftHerstel(a.oorzaak) && vraagKaart(2, t.hersteldVraag[a.oorzaak], [
                { k: "ja", label: t.hersteldAntwoord[a.oorzaak].ja, icoon: <HerstelIcoon staat="ja" />, foto: HERSTEL_FOTO[a.oorzaak].ja },
                { k: "nee", label: t.hersteldAntwoord[a.oorzaak].nee, icoon: <HerstelIcoon staat="nee" />, foto: HERSTEL_FOTO[a.oorzaak].nee, standaard: true },
                { k: "weet_niet", label: t.jaNeeWeet.weet_niet, icoon: <HerstelIcoon staat="weet_niet" /> },
              ], a.hersteld, (k) => zet("hersteld", k), a.hersteld === "nee" ? t.hersteldTip : undefined)}
            </div>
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
            {/* Design v2·3 (Brent 22-12-2026): two question cards, as in "Hoe staat het er nu voor?".
                Card 1: photo tiles for "where" (more than one). Card 2: a photo of the same wall at the
                chosen moment, the three-way slider under it, then the tip and the mould switch. */}
            <div className="ds-wsvn">
              <div className={`ds-wsvn-kaart${a.nat.length ? " on" : ""}`}>
                <div className="ds-wsvn-kop"><i aria-hidden="true">1</i><b>{t.natWaar}</b><span>{t.meerdere}</span></div>
                <div className="ds-wsvn-tegels" role="group" aria-label={t.natWaar}>
                  {(Object.keys(t.natKort) as Keuze["nat"][]).map((k) => (
                    <button key={k} type="button" role="checkbox" aria-checked={a.nat.includes(k)} className={`ds-wsvn-tegel${a.nat.includes(k) ? " on" : ""}`} onClick={() => wissel("nat", k)}>
                      <img src={NAT_FOTO[k]} alt="" loading="lazy" decoding="async" />
                      <span className="ds-wsvn-t"><b>{t.natKort[k]}</b>{t.natSub[k] && <small>{t.natSub[k]}</small>}</span>
                      <i className="ds-wsvn-bol" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
              <div className={`ds-wsvr ds-wsvn-tijd${a.sinds ? " on" : ""}`}>
                <div className="ds-wsvr-beeld">
                  {SINDS_VOLGORDE.map((k) => <img key={k} src={TIJD_FOTO[k]} alt="" decoding="async" className={k === (a.sinds ?? "48u") ? undefined : "weg"} />)}
                  <span className="ds-wsvr-q"><i aria-hidden="true">2</i>{t.sindsVraag}</span>
                </div>
                <div className="ds-wsvn-schuif" role="radiogroup" aria-label={t.sindsVraag}>
                  <span className={`ds-wsvn-duim${a.sinds ? " aan" : ""}`} aria-hidden="true" style={{ transform: `translateX(${(a.sinds ? SINDS_VOLGORDE.indexOf(a.sinds) : 0) * 100}%)` }} />
                  {SINDS_VOLGORDE.map((k) => (
                    <button key={k} type="button" role="radio" aria-checked={a.sinds === k} className={a.sinds === k ? "on" : undefined} onClick={() => zet("sinds", k)}>
                      <b>{t.sindsOpties[k]}</b>
                      <small>{t.sindsSub[k]}</small>
                    </button>
                  ))}
                </div>
                <div className="ds-wsvn-binnen">
                  {a.sinds === "48u" && <p className="ds-wsvr-tip ds-wsvn-tip"><svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="13" /><path d="M13 7.5s-3.6 4.2-3.6 6.6a3.6 3.6 0 0 0 7.2 0c0-2.4-3.6-6.6-3.6-6.6z" /></svg><span>{t.snelTip}</span></p>}
                  <button type="button" role="switch" aria-checked={a.schimmel} className={`ds-ws-schakel ds-wsvn-schimmel${a.schimmel ? " on" : ""}`} onClick={() => zet("schimmel", !a.schimmel)}>
                    <img src={NAT_FOTO.schimmel} alt="" loading="lazy" decoding="async" />
                    <span className="ds-wst-t"><b>{t.schimmel}</b><small>{t.schimmelSub}</small></span>
                    <i className="knop" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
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
