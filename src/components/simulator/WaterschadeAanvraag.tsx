import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { isValidEmail, maskEmail, maskPhone } from "@/lib/inputMask";
import { MAX_FILES, filterAcceptable, uploadFormFiles } from "@/lib/formUploads";
import { CONTACT } from "@/lib/site";
import { useCopy, useTaal } from "@/i18n/useTaal";
import { COPY, heeftHerstel, type Antwoorden, type Keuze } from "./WaterschadeAanvraag.copy";
import { berichtVoorPortaal } from "./waterschadeBericht";
import { kanOp, passend } from "./waterschadeScene";
import { GrootteIcoon, HerstelIcoon, NatIcoon, OmvangIcoon, SchimmelIcoon, VerdiepIcoon, WaterStaatIcoon } from "./waterschadeIconen";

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
  One question group per screen: the cause, where it is wet, how it stands now (water,
  repair), what is wet, then address and contact. Screen 6 is the thank-you.
*/
type Scherm = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const AANTAL_SCHERMEN = 6;
const LAATSTE_VRAAG = 5;

const LEEG: Antwoorden = {
  oorzaak: null,
  waterStaat: null,
  hersteld: null,
  plekken: [],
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
}

export default function WaterschadeAanvraag({ onTerug, onOpnieuw, onWijzig }: Props) {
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

  const zet = <K extends keyof Antwoorden>(k: K, v: Antwoorden[K]) => setA((p) => ({ ...p, [k]: v }));
  const wissel = <K extends "plekken" | "nat">(k: K, v: Antwoorden[K][number]) =>
    setA((p) => {
      const huidig = p[k] as string[];
      return { ...p, [k]: huidig.includes(v) ? huidig.filter((x) => x !== v) : [...huidig, v] };
    });
  const tekst = (k: "straat" | "nr" | "postcode" | "gemeente" | "dossier" | "voornaam" | "achternaam" | "telefoon" | "email" | "btw", masker?: (v: string) => string) =>
    (e: ChangeEvent<HTMLInputElement>) => zet(k, masker ? masker(e.target.value) : e.target.value);

  /* Per scherm wat minstens nodig is om verder te mogen. */
  const klaar: Record<0 | 1 | 2 | 3 | 4 | 5, boolean> = {
    0: !!a.oorzaak,
    1: a.plekken.length > 0 && !!a.omvang && (a.omvang === "verdieping" || !!a.grootte),
    2: !!a.waterStaat && (!heeftHerstel(a.oorzaak) || !!a.hersteld),
    3: a.nat.length > 0 && !!a.sinds,
    4: a.postcode.trim().length > 3 && a.gemeente.trim().length > 1 && !!a.levering && !!a.verzekering && !!a.stroom,
    // Telefoon is hier verplicht: bij waterschade bellen we terug. Mail eist het portaal.
    5: a.voornaam.trim().length > 1 && a.achternaam.trim().length > 1 && a.telefoon.replace(/\D/g, "").length >= 9 && isValidEmail(a.email),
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
      setScherm(6);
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
  const verder = () => (scherm === LAATSTE_VRAAG ? void verstuur() : setScherm((s) => (s + 1) as Scherm));

  if (scherm === 6) {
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
    vorm: "vier" | "drie" | "twee",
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
  const veld = (label: string, input: ReactNode, breed = false) => (
    <label className={`ds-ws-veld${breed ? " breed" : ""}`}>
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

        {scherm === 1 && (
          <>
            <h2>{t.s1Kop}</h2>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.waarVraag}</div>
              {tegels(t.plekken, (k) => a.plekken.includes(k), (k) => wissel("plekken", k), t.waarVraag, (k) => <VerdiepIcoon laag={k} />, "vier", true, undefined, (k) => !kanOp(a.oorzaak, k))}
              {a.oorzaak && t.plekNoot[a.oorzaak] && <p className="ds-ws-noot">{t.plekNoot[a.oorzaak]}</p>}
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.omvangVraag}</div>
              {tegels(t.omvang, (k) => a.omvang === k, (k) => zet("omvang", k), t.omvangVraag, (k) => <OmvangIcoon omvang={k} />, "vier")}
              {a.omvang && a.omvang !== "verdieping" && (
                <>
                  <div className="ds-kaart-kop ds-ws-sub">{a.omvang === "een" ? t.grootteVraag.een : t.grootteVraag.meer}</div>
                  {tegels(t.grootte, (k) => a.grootte === k, (k) => zet("grootte", k), t.grootteVraag.een, (k) => <GrootteIcoon grootte={k} />, "drie", false, t.grootteSub)}
                </>
              )}
            </div>
          </>
        )}

        {/* First whether water still stands (that decides a pump), then whether the cause is fixed. */}
        {scherm === 2 && (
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

        {scherm === 3 && (
          <>
            <h2>{t.natVraag}</h2>
            <div className="ds-kaart">
              {tegels(t.natKort, (k) => a.nat.includes(k), (k) => wissel("nat", k), t.natVraag, (k) => <NatIcoon wat={k} />, "vier", true, t.natSub)}
            </div>
            <div className="ds-kaart">
              <div className="ds-kaart-kop">{t.sindsVraag}</div>
              {keuzes(t.sindsOpties, a.sinds, (k) => zet("sinds", k), t.sindsVraag)}
              <button type="button" role="checkbox" aria-checked={a.schimmel} className={`ds-ws-check ds-ws-check--ico${a.schimmel ? " on" : ""}`} onClick={() => zet("schimmel", !a.schimmel)}>
                <span className="ds-wst-ico"><SchimmelIcoon /></span>
                <b>{t.schimmel}</b>
                <span className="cb" aria-hidden="true">✓</span>
              </button>
              {a.sinds === "48u" && <p className="ds-ws-tip ds-ws-tip--in">{t.snelTip}</p>}
            </div>
          </>
        )}

        {scherm === 4 && (
          <>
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

        {scherm === 5 && (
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
            {fout && <p className="ds-ws-fout" role="alert">{fout}</p>}
          </>
        )}
      </div>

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
