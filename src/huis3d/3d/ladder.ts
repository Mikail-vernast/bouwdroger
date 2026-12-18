import { FH } from "../maten";
import type { Trap } from "../woning";
import type { Bouwer } from "./geo";

/** Treads between the cellar floor and the ground floor, which is the last step itself. */
const TREDEN = 11;

/**
 * The cellar ladder: two wooden stringers with flat treads between them and a steel handrail on
 * the room's side. `yv` is the cellar floor. Drawn whole in the cellar, and by the hatch
 * (KelderLuik.tsx) down to `onder`, as deep as you can look in.
 * Materials: ladder (stringers), ladderTrede, ladderStaal.
 */
export function bouwLadder(B: Bouwer, t: Trap, yv: number, onder = yv, leuning = true) {
  const r = t.richting, helling = FH / t.w, voet = r > 0 ? t.x : t.x + t.w;
  const x = (y: number) => voet + (r * (y - yv)) / helling;
  const top = yv + FH, dik = 0.05, half = 0.075;
  const z0 = t.z, z1 = t.z + t.l;
  for (const [a, b] of [[z0, z0 + dik], [z1 - dik, z1]]) {
    const xo = x(onder), xb = x(top);
    B.hexa("ladder", [
      [xo - half, onder, a], [xo + half, onder, a], [xo + half, onder, b], [xo - half, onder, b],
      [xb - half, top, a], [xb + half, top, a], [xb + half, top, b], [xb - half, top, b],
    ]);
  }
  for (let i = 1; i < TREDEN; i++) {
    const y = yv + (FH * i) / TREDEN;
    if (y < onder + 0.05) continue;
    B.blok("ladderTrede", x(y) - 0.085, x(y) + 0.085, y - 0.035, y, z0 + dik, z1 - dik, { onder: "ladderTrede" });
  }
  if (!leuning) return;
  // Square to the pitch, 22 cm off the stringer, from hip height to just under the ceiling.
  const z = z1 + 0.02, uit = -r * 0.24;
  const p = (y: number, d: number): [number, number, number] => [x(y) + d, y, z];
  const y0 = yv + 0.75, y1 = top - 0.15;
  B.cilinder("ladderStaal", p(y0, uit), p(y1, uit), 0.018, 10);
  for (const y of [y0, (y0 + y1) / 2, y1]) B.cilinder("ladderStaal", p(y, 0), p(y, uit), 0.012, 8);
}
