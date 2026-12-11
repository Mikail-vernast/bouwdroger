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

/*
  Step 2 as rows (design B1, 01-12-2026): each storey is an object the visitor recognises
  instead of a slice of a house, "how much" is a number of drops, and the size a piece of
  furniture to compare with. Ink lines, the water in solid blue (class `wd`).
*/
const rij = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const golf = (x: number, y: number, w: number, h: number) => {
  const stap = w / 4;
  let d = `M${x} ${y}`;
  for (let i = 0; i < 4; i++) d += ` c${stap * 0.37} -1.6 ${stap * 0.64} 1.6 ${stap} 0`;
  return `${d} V${y + h} H${x} Z`;
};

/** Cellar: stairs down below ground level; Ground floor: the front door; Upper floor: a bed; Attic: a roof window. */
export function PlekIcoon({ plek }: { plek: Keuze["plek"] }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {plek === "kelder" && (
        <>
          <path {...rij} d="M4 15h40" />
          <path {...rij} strokeWidth={1.6} d="M8 15l2-3M16 15l2-3M30 15l2-3M38 15l2-3" />
          <path className="wd" d={golf(10, 36.5, 28, 5.5)} />
          <path {...rij} d="M10 15v27h28V15" />
          <path {...rij} d="M14 19h6v5h6v5h6v5h3" />
        </>
      )}
      {plek === "gelijkvloers" && (
        <>
          <path {...rij} d="M7 22L24 8l17 14" />
          <path {...rij} d="M11 19v23h26V19" />
          <rect {...rij} x="19.5" y="27" width="9" height="15" rx="1.2" />
          <circle cx="26" cy="35" r="1.1" fill="currentColor" />
          <path className="wd" d={golf(11, 37.5, 26, 4.5)} />
        </>
      )}
      {plek === "verdieping" && (
        <>
          <path className="wd" d="M31 4c-2.6 3.7-3.8 5.5-3.8 7a3.8 3.8 0 0 0 7.6 0c0-1.5-1.2-3.3-3.8-7z" />
          <path {...rij} d="M6 16v24M6 32h36v8M42 32v-4a5 5 0 0 0-5-5H20v9" />
          <rect {...rij} x="9.5" y="24.5" width="8" height="6" rx="2" />
          <path className="w" d="M21 31.5h20v-2.5c0-2.5-2-4.5-4.5-4.5H21z" />
        </>
      )}
      {plek === "zolder" && (
        <>
          <path {...rij} className="wl" strokeWidth={2} d="M14 3l-2 4M22 2l-2 4M33 3l-2 4" />
          <path {...rij} d="M4 38L24 11l20 27M8 38h32M20 24h8l2 7H18zM24 24v7" />
          <path className="wd" d="M24 33c-1.8 2.5-2.6 3.7-2.6 4.7a2.6 2.6 0 0 0 5.2 0c0-1-.8-2.2-2.6-4.7z" />
        </>
      )}
    </svg>
  );
}

const DRUP = "M0-9c-3.7 5.1-5.2 7.6-5.2 9.6a5.2 5.2 0 0 0 10.4 0C5.2-1.4 3.7-3.9 0-9z";
const drup = (x: number, y: number, s: number) => <path className="wd" transform={`translate(${x} ${y}) scale(${s})`} d={DRUP} />;

/** How much: one, two or three drops, and a wave for the whole floor. */
export function HoeveelIcoon({ omvang }: { omvang: Keuze["omvang"] }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      {omvang === "verdieping" && (
        <>
          <path className="w" d="M4 22c3.3-3 6.7 3 10 0s6.7 3 10 0 6.7 3 10 0 6.7 3 10 0v20H4z" />
          <path className="wd" d="M4 30c3.3-3 6.7 3 10 0s6.7 3 10 0 6.7 3 10 0 6.7 3 10 0v12H4z" />
          <path {...rij} d="M4 42h40" />
        </>
      )}
      {omvang === "een" && drup(24, 29, 2)}
      {omvang === "twee" && <>{drup(14, 31, 1.65)}{drup(34, 26, 1.65)}</>}
      {omvang === "meer" && <>{drup(9, 32, 1.3)}{drup(24, 22, 1.3)}{drup(39, 32, 1.3)}</>}
    </svg>
  );
}

/** Size: a piece of furniture to compare with — a bath, a bed, a sofa, two sofas. */
export function MeubelIcoon({ grootte }: { grootte: Keuze["grootte"] | "dubbel" }) {
  const d: Record<Keuze["grootte"] | "dubbel", string> = {
    klein: "M5 20h38v6a9 9 0 0 1-9 9H14a9 9 0 0 1-9-9zM10 20V9a4 4 0 0 1 8 0M13 35l-2 4M35 35l2 4",
    middel: "M5 8v28M5 28h38v8M43 28v-4a5 5 0 0 0-5-5H20v9M10.5 20h4a2 2 0 0 1 2 2v1.5a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V22a2 2 0 0 1 2-2z",
    groot: "M10 24V15a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v9M5 22a3.2 3.2 0 0 1 6.4 0v6h25.2v-6a3.2 3.2 0 0 1 6.4 0v11H5zM9 33v4M39 33v4",
    dubbel: "M3 26v-7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7M27 26v-7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7M2 24h20v8H2zM26 24h20v8H26zM4 32v3M20 32v3M28 32v3M44 32v3",
  };
  return (
    <svg viewBox="0 0 48 40" aria-hidden="true">
      <path {...rij} d={d[grootte]} />
    </svg>
  );
}

/**
 * "Since when": the same wall each time, the damp creeping up it. Fresh: low, dark and even.
 * A week: higher and paler, with a tide line at its edge. Longer: nearly to the top, a second
 * ring under the edge and salt blooming on it. One look shows the three apart.
 */
/*
  Since when, as three moments instead of more and more water (Brent 11-12-2026: "it just gets
  darker"): fresh — a clear puddle on the floor and a drop still falling; a few days — the floor
  is dry but the wall has drunk it, a soft damp patch with a brown tide line; longer — the patch
  has dried to a stain, with salt along the old line and mould spots in it.
*/
export function SindsIcoon({ sinds }: { sinds: Keuze["sinds"] }) {
  const rand = (y: number) => `M8 ${y} C10.5 ${y - 1.6} 12.5 ${y + 0.9} 15 ${y - 0.6} C17.5 ${y - 2.1} 19.5 ${y + 0.4} 22 ${y - 1.2} C24.5 ${y - 2.6} 27 ${y - 0.2} 29.5 ${y - 1.4} C30.5 ${y - 1.9} 31.4 ${y - 1.5} 32 ${y - 1.2}`;
  return (
    <svg viewBox="6 5 28 30" aria-hidden="true">
      {sinds === "48u" && (
        <>
          {/* a shallow puddle on the floor, with a glint, and the drop that keeps coming */}
          <path className="w" d="M8 33 V28.4 C11 27.3 14 28.2 17 27.6 C21 27 25 28.1 28 27.4 C29.6 27.1 31 27.5 32 27.8 V33 Z" />
          <path className="ds-ws-glans" d="M11.5 30.2 H16 M20 29.8 H22.5" />
          <path className="w" d="M20 12.2 C21.6 14.6 22.4 15.9 22.4 17.1 A2.4 2.4 0 0 1 17.6 17.1 C17.6 15.9 18.4 14.6 20 12.2 Z" />
        </>
      )}
      {sinds === "week" && (
        <>
          {/* the floor is dry, the wall drank it: damp darkest low, fading up to a tide line */}
          <path className="w w--zacht" d={`${rand(21)} V33 H8 Z`} />
          <path className="w w--zacht" d={`${rand(26.5)} V33 H8 Z`} />
          <path className="ds-ws-getij" d={rand(21)} />
        </>
      )}
      {sinds === "langer" && (
        <>
          {/* dried to a stain: a pale band, salt on the old line, mould in the corner */}
          <path className="ds-ws-vlek" d={`${rand(17)} V33 H8 Z`} />
          <path className="ds-ws-getij ds-ws-getij--oud" d={rand(17)} />
          <path className="ds-ws-getij" d={rand(23)} />
          {[[11.5, 16.4], [17, 15.7], [23.5, 15.1], [28.5, 14.9]].map(([x, y]) => <circle key={x} className="ds-ws-zout" cx={x} cy={y} r="0.75" />)}
          {[[10.6, 30.4, 1.5], [13.2, 31.4, 1], [12.4, 28.2, 0.9], [9.6, 27, 0.7], [15.2, 29.6, 0.6], [29.6, 30.8, 1.1], [27.6, 31.5, 0.7], [30.4, 28.4, 0.6]]
            .map(([x, y, r]) => <circle key={`${x}-${y}`} className="ds-ws-schimmel" cx={x} cy={y} r={r} />)}
        </>
      )}
      <rect {...lijn} x="8" y="7" width="24" height="26" rx="1.5" />
      <path {...lijn} strokeWidth={1.1} opacity={0.35} d="M8 33 H32" />
    </svg>
  );
}
