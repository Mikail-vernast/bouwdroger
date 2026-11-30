import type { Keuze } from "./WaterschadeAanvraag.copy";

/**
 * Pictograms for the water damage form (step 2).
 *
 * Line drawings in `currentColor`, with the water itself as the only colour (class `w`, styled
 * in droogsimulator.css). The storey icons share one house so the visitor reads the four tiles
 * as one building, cut into floors: the same house the 3D view on the right shows.
 */

const lijn = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** The house in section; the floor of this tile is the one that fills with water. */
export function VerdiepIcoon({ laag }: { laag: Keuze["plek"] }) {
  const vlak: Record<Keuze["plek"], string> = {
    zolder: "M11 15 L20 6.5 L29 15 Z",
    verdieping: "M11 15 H29 V22 H11 Z",
    gelijkvloers: "M11 22 H29 V29 H11 Z",
    kelder: "M11 29 H29 V36 H11 Z",
  };
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path className="w" d={vlak[laag]} />
      <path {...lijn} d="M7.5 15.5 L20 4 L32.5 15.5" />
      <path {...lijn} d="M11 14 V36 H29 V14" />
      <path {...lijn} strokeWidth={1.1} opacity={0.55} d="M11 15 H29 M11 22 H29" />
      <path {...lijn} d="M4 29 H36" />
      <path {...lijn} strokeWidth={1.1} opacity={0.45} strokeDasharray="1.5 2.5" d="M5 32.5 H10 M30 32.5 H35" />
    </svg>
  );
}

/**
 * A storey in plan, four rooms: the wet ones fill with water. The whole storey also wets the
 * hall between them, so it reads as "everything", not as "three rooms and one more".
 */
export function OmvangIcoon({ omvang }: { omvang: Keuze["omvang"] }) {
  const kamers = ["M7 7 H19 V19 H7 Z", "M21 7 H33 V19 H21 Z", "M21 21 H33 V33 H21 Z", "M7 21 H19 V33 H7 Z"];
  const n = omvang === "verdieping" ? 4 : omvang === "meer" ? 3 : omvang === "twee" ? 2 : 1;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      {omvang === "verdieping" && <rect className="w" x="5" y="5" width="30" height="30" rx="2" />}
      {omvang !== "verdieping" && kamers.slice(0, n).map((d) => <path key={d} className="w" d={d} />)}
      <rect {...lijn} x="5" y="5" width="30" height="30" rx="2" />
      <path {...lijn} strokeWidth={1.3} d="M20 5 V15 M20 18 V35 M5 20 H11 M14 20 H35" />
    </svg>
  );
}

/** A room drawn to scale against the same door: small, medium, large. */
export function GrootteIcoon({ grootte }: { grootte: Keuze["grootte"] }) {
  const z = grootte === "klein" ? 15 : grootte === "middel" ? 22 : 30;
  const x = 20 - z / 2, y = 35 - z;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect className="w w--zacht" x={x} y={y} width={z} height={z} rx="1.5" />
      <rect {...lijn} x={x} y={y} width={z} height={z} rx="1.5" />
      {/* the door: always 5 wide, so the room's size reads against it */}
      <path fill="none" stroke="var(--ds-ws-wit, #fff)" strokeWidth={2.4} d={`M${x + 2.5} 35 H${x + 7.5}`} />
      <path {...lijn} strokeWidth={1.1} d={`M${x + 2.5} 35 A5 5 0 0 1 ${x + 7.5} 30`} />
    </svg>
  );
}

/** What is wet: a floor with a puddle, a wall with rising damp, a dripping ceiling, the layers under the floor. */
export function NatIcoon({ wat }: { wat: Keuze["nat"] }) {
  switch (wat) {
    case "vloer":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path {...lijn} d="M4 27 L14 17 H36 L26 27 Z" />
          <path {...lijn} strokeWidth={1.1} opacity={0.5} d="M9.5 22 H31.5 M11 17 L4.5 27 M18 17 L12 27 M25 17 L19 27 M32 17 L26 27" />
          <ellipse className="w" cx="19" cy="23" rx="8" ry="2.6" />
        </svg>
      );
    case "muren":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path className="w w--zacht" d="M8 33 V25 C11 23 13 26 16 24 C19 22 21 25 24 23 C27 21 29 24 32 22 V33 Z" />
          <rect {...lijn} x="8" y="7" width="24" height="26" rx="1.5" />
          <path {...lijn} strokeWidth={1.1} opacity={0.5} d="M8 13.5 H32 M8 20 H32 M8 26.5 H32 M16 7 V13.5 M24 13.5 V20 M16 20 V26.5 M24 26.5 V33" />
        </svg>
      );
    case "plafond":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path {...lijn} d="M5 8 H35 M5 13 H35" />
          <ellipse className="w w--zacht" cx="20" cy="13.5" rx="7.5" ry="1.8" />
          <path className="w ds-ws-drup" d="M20 18 C20 18 16.5 22.5 16.5 25 A3.5 3.5 0 0 0 23.5 25 C23.5 22.5 20 18 20 18 Z" />
          <path {...lijn} strokeWidth={1.1} opacity={0.5} d="M14 33 H26" />
        </svg>
      );
    case "isolatie":
      return (
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path {...lijn} d="M5 11 H35 M5 16 H35 M5 32 H35" />
          <path className="w w--zacht" d="M5 26 C9 24.5 12 27.5 16 26 C20 24.5 23 27.5 27 26 C30 25 32.5 26.5 35 26 V32 H5 Z" />
          <circle {...lijn} cx="11" cy="21" r="2" />
          <circle {...lijn} cx="20" cy="21" r="2" />
          <circle {...lijn} cx="29" cy="21" r="2" />
        </svg>
      );
  }
}

/** Standing water: a room in section, its water surface rocking. Gone: only the tide line is left. */
export function WaterStaatIcoon({ staat }: { staat: Keuze["jaNee"] }) {
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true">
      {staat === "ja" ? (
        <g className="ds-ws-golf">
          <path className="w" d="M-8 25 C-4 23 0 27 4 25 C8 23 12 27 16 25 C20 23 24 27 28 25 C32 23 36 27 40 25 C44 23 48 27 52 25 C56 23 60 27 64 25 V34 H-8 Z" />
        </g>
      ) : (
        <path {...lijn} strokeWidth={1.2} strokeDasharray="2 2.5" opacity={0.6} d="M7 25 H41" />
      )}
      <path {...lijn} d="M5 6 V34 H43 V6" />
    </svg>
  );
}

/** Repaired: a wrench with a tick. Not repaired: it still drips. Don't know: a question mark. */
export function HerstelIcoon({ staat }: { staat: Keuze["jaNeeWeet"] }) {
  if (staat === "ja")
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path {...lijn} d="M24.5 8.5 A6 6 0 0 0 17 16 L8 25 A2.8 2.8 0 0 0 12 29 L21 20 A6 6 0 0 0 28.5 12.5 L25 16 L21.5 15.5 L21 12 Z" />
        <circle className="ds-ws-ok" cx="29" cy="29" r="6.5" />
        <path fill="none" stroke="#fff" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" d="M26 29 L28.2 31.2 L32.2 27" />
      </svg>
    );
  if (staat === "nee")
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path {...lijn} d="M4 13 H17 L19 15.5 L21 12 L23 14 H36 M4 19 H36" />
        <path className="w ds-ws-drup" d="M20 21 C20 21 15.5 26.5 15.5 29.5 A4.5 4.5 0 0 0 24.5 29.5 C24.5 26.5 20 21 20 21 Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle {...lijn} cx="20" cy="20" r="13" />
      <path {...lijn} strokeWidth={2} d="M16 16.5 A4 4 0 1 1 21.5 20.2 C20.4 20.7 20 21.4 20 22.6 V23.5" />
      <circle cx="20" cy="27.6" r="1.3" fill="currentColor" />
    </svg>
  );
}

/** Mould: a few spots of growing size. */
export function SchimmelIcoon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect {...lijn} x="7" y="7" width="26" height="26" rx="2" />
      <g className="ds-ws-schimmel">
        <circle cx="15" cy="25" r="3.2" />
        <circle cx="21" cy="27" r="2" />
        <circle cx="19" cy="21" r="1.6" />
        <circle cx="25" cy="23.5" r="1.2" />
        <circle cx="13" cy="19.5" r="1" />
      </g>
    </svg>
  );
}
