import type React from "react";
import { Link } from "react-router-dom";
import { AFHAAL, euro } from "./afhaal";

/**
 * Wat de vier pagina's van de afhaalwebshop delen: bedragweergave, de
 * stappenbalk en de winkelwagenbalk onderaan op mobiel.
 */

/*
  De winkelwagen stond hier als eerste, afgeronde stap. Die hoort er niet bij:
  winkelen is geen stap in het afronden, en met een bol die altijd al afgevinkt
  was begon de balk op stap twee van vier. De weg terug staat als knop onderaan
  elke stap.
*/
const STAPPEN: { label: string; to?: string }[] = [
  { label: "Afhalen of leveren" },
  { label: "Gegevens" },
  { label: "Betaling" },
];

/**
 * De stappenbalk; afgeronde stappen met een pad zijn klikbaar.
 *
 * Zelfde vorm als de pakketboeking: een genummerde bol per stap op een
 * doorlopende lijn, met het label ernaast. Een afgeronde stap krijgt een
 * vinkje, de huidige een zwarte bol.
 */
export function Stappen({ huidig, labels }: { huidig: number; labels?: string[] }) {
  const rij = labels ? labels.map((label) => ({ label, to: undefined as string | undefined })) : STAPPEN;
  return (
    <ol className="steps" aria-label="Stappen van uw bestelling">
      {rij.map((stap, i) => {
        const klaar = i < huidig;
        const nu = i === huidig;
        const inhoud = (
          <>
            <span className="sn" aria-hidden="true">
              {klaar ? "\u2713" : i + 1}
            </span>
            <span className="sl">{stap.label}</span>
          </>
        );
        return (
          <li
            key={stap.label}
            className={klaar ? "done" : nu ? "cur" : undefined}
            aria-current={nu ? "step" : undefined}
          >
            {klaar && stap.to ? <Link to={stap.to}>{inhoud}</Link> : <span>{inhoud}</span>}
          </li>
        );
      })}
    </ol>
  );
}

export function WagenIcoon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6.3" />
    </svg>
  );
}

/**
 * De compacte winkelwagenbalk onderaan het scherm, op mobiel.
 *
 * Verschijnt pas zodra er iets in de wagen ligt: een lege balk neemt enkel
 * schermruimte in. Op desktop staat de mini-winkelwagen rechts (zie CSS).
 */
export function WagenBalk({
  units,
  perWeek,
  btwLabel = "Inclusief btw",
}: {
  units: number;
  perWeek: number;
  btwLabel?: string;
}) {
  return (
    <div className={`bar${units > 0 ? " on" : ""}`} aria-hidden={units === 0}>
      <div>
        <b>
          {units} toestel{units === 1 ? "" : "len"} · {euro(perWeek)} / week
        </b>
        <small>{btwLabel}</small>
      </div>
      <Link className="btn" to={AFHAAL.wagen} tabIndex={units === 0 ? -1 : undefined}>
        <WagenIcoon /> Winkelwagen
      </Link>
    </div>
  );
}

/**
 * De rode hero van de afhaalwebshop, met het team erin.
 *
 * De eerste versie van de webshop opende op een kale grijze kop, en daarmee
 * verdween het enige beeld van de mensen die de toestellen klaarzetten — wat
 * de vroegere afhaalpagina wél had. Op de productenpagina staat hij voluit;
 * op winkelwagen, boeking en bevestiging compacter, met de stappenbalk erin,
 * zodat het formulier niet onder de vouw verdwijnt.
 *
 * `V3Header` krijgt `darkUntil=".as-hero"` en staat dus wit zolang hij boven
 * dit rode blok hangt.
 */
export function AfhaalHero({
  chip,
  titel,
  stap,
  compact = false,
  children,
}: {
  /** Het label boven de titel; weg op de winkelwagen, waar de titel volstaat. */
  chip?: string;
  titel: string;
  stap?: number;
  compact?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={`as-hero${compact ? " compact" : ""}`}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          {stap !== undefined && <Stappen huidig={stap} />}
          {chip && <span className="chip">{chip}</span>}
          <h1>{titel}</h1>
          {children}
        </div>
        <div className="hero-vis">
          <img
            src="/vernast/team-tools.webp"
            alt="Het Vernast-team met bouwdrogers en ventilatoren"
            width={1400}
            height={859}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
