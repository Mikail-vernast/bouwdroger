import { overlapt, plaatsToestellen, type DeviceKey, type Kamer, type Trap, type Vak } from "@/huis3d/woning";

/*
  How the drying is shown after "what is wet" (Brent 01-12-2026, designed with Codex): which
  devices go into which wet room, and where. Illustrative, not a quotation: the rule is simple
  and visible.

    - one dehumidifier per wet room (a hall or landing gets none: the air comes in through the
      open doors); a big one from 20 m²;
    - one fan per wet room, the bathroom too, when the floor or the walls are wet;
    - a water vacuum first while water still stands.

  At most eight devices on the storey: more reads as clutter and costs a phone too much. The
  fans give way first, then the dehumidifiers of the smallest rooms.
*/

export const GROTE_DROGER_M2 = 20;
export const MAX_TOESTELLEN = 8;

export type NatDeel = "vloer" | "muren" | "plafond" | "isolatie";

export interface DroogToestel { k: DeviceKey; kamer: string; x: number; z: number; n: number }

export interface Droogplan {
  toestellen: DroogToestel[];
  /** The water vacuum, in the room where the water came in; null when no water stands. */
  pomp: { kamer: string; x: number; z: number } | null;
  /** How many of each, for the summary in the panel. */
  telling: { drogers: number; ventilatoren: number; pomp: boolean };
}

const doorloop = (k: Kamer) => k.soort === "circulatie" || k.naam === "Toilet";

/**
 * The devices for the wet rooms of one storey. `vrij` moves a spot clear of the furniture (and of
 * what was placed before it): world (x, z) in, world (x, z) out.
 */
export function droogplan(o: {
  kamers: Kamer[]; nat: NatDeel[]; water: boolean; trappen: Trap[];
  /** Where nothing may stand: furniture, the attic's stuff. */
  bezet: Vak[];
  /** The room the water started in (the pump goes there). */
  bron: Kamer | null;
  /**
   * Per room the part the water actually covers, when that is less than the room (an open attic
   * with a pool under the hole): the devices go there, not in the middle of the dry floor.
   */
  kern?: Map<string, Vak>;
  /** Where the water came in: the vacuum goes right there. */
  bronPunt?: [number, number] | null;
}): Droogplan {
  let kamers = o.kamers.filter((k) => !doorloop(k));
  if (!kamers.length && o.kamers.length) kamers = [...o.kamers];
  // The biggest rooms keep their dehumidifier when there are too many.
  kamers = [...kamers].sort((a, b) => b.w * b.l - a.w * a.l).slice(0, MAX_TOESTELLEN);
  const lucht = o.nat.length === 0 || o.nat.includes("vloer") || o.nat.includes("muren");
  // Fans for as many rooms as still fit under the cap, the biggest rooms first.
  const metFan = lucht ? Math.min(kamers.length, MAX_TOESTELLEN - kamers.length) : 0;
  // Per room, not over the storey: one dehumidifier and one fan in every wet room, the bathroom
  // too (Brent 01-12-2026). plaatsToestellen over all rooms at once weighed a bathroom lighter and
  // put both fans in the bedroom. Per room it still picks the spots (dehumidifier in the middle,
  // fan beside it, clear of the stairs).
  const teller = new Map<DeviceKey, number>();
  const ruw = kamers.flatMap((k, i) => {
    const droger: DeviceKey = k.w * k.l >= GROTE_DROGER_M2 ? "medium" : "small";
    const items = [{ k: droger, q: 1 }, ...(i < metFan ? [{ k: "axiaal" as DeviceKey, q: 1 }] : [])];
    return plaatsToestellen(items, [k], o.trappen).map((pl) => {
      const n = teller.get(pl.k) ?? 0;
      teller.set(pl.k, n + 1);
      return { ...pl, n };
    });
  });

  // Clear of the furniture, and of each other: a fan blows along +z, so it wants room in front.
  const bezet: Vak[] = [...o.bezet];
  const plek = (k: Kamer, x: number, z: number, straal: number): [number, number] => {
    const vrij = (px: number, pz: number) => {
      if (px - straal < k.x + 0.12 || px + straal > k.x + k.w - 0.12 || pz - straal < k.z + 0.12 || pz + straal > k.z + k.l - 0.12) return false;
      const v = { x0: px - straal, x1: px + straal, z0: pz - straal, z1: pz + straal };
      return !bezet.some((b) => overlapt(v, b));
    };
    let uit: [number, number] = [x, z];
    if (!vrij(x, z)) {
      zoek: for (let r = 0.1; r < Math.max(k.w, k.l); r += 0.1) {
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          if (vrij(x + Math.cos(a) * r, z + Math.sin(a) * r)) { uit = [x + Math.cos(a) * r, z + Math.sin(a) * r]; break zoek; }
        }
      }
    }
    bezet.push({ x0: uit[0] - straal, x1: uit[0] + straal, z0: uit[1] - straal, z1: uit[1] + straal });
    return uit;
  };
  const toestellen: DroogToestel[] = ruw.map((p) => {
    const k = kamers.find((kk) => kk.id === p.kamer)!;
    // The same spot, but within the wet part of the room.
    const v = o.kern?.get(k.id);
    const x0 = v ? v.x0 + (p.x / k.w) * (v.x1 - v.x0) : k.x + p.x;
    const z0 = v ? v.z0 + (p.z / k.l) * (v.z1 - v.z0) : k.z + p.z;
    const [x, z] = plek(k, x0, z0, p.k === "axiaal" ? 0.4 : 0.35);
    return { k: p.k, kamer: p.kamer, x, z, n: p.n };
  });
  let pomp: Droogplan["pomp"] = null;
  const pk = o.water ? (o.bron && o.kamers.some((k) => k.id === o.bron!.id) ? o.bron : kamers[0] ?? o.kamers[0] ?? null) : null;
  if (pk) {
    const [bx, bz] = o.bronPunt && o.bronPunt[0] > pk.x && o.bronPunt[0] < pk.x + pk.w && o.bronPunt[1] > pk.z && o.bronPunt[1] < pk.z + pk.l
      ? [o.bronPunt[0] + 0.7, o.bronPunt[1] + 0.5] : [pk.x + pk.w * 0.3, pk.z + pk.l * 0.35];
    const [x, z] = plek(pk, bx, bz, 0.3);
    pomp = { kamer: pk.id, x, z };
  }
  return {
    toestellen, pomp,
    telling: { drogers: toestellen.filter((t) => t.k !== "axiaal").length, ventilatoren: toestellen.filter((t) => t.k === "axiaal").length, pomp: !!pomp },
  };
}
