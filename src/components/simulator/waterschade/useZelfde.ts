import { useRef } from "react";

/**
 * The previous value as long as `sleutel` says it is the same. The m² slider re-runs the room
 * choice on every step; mostly the answer is the same room, but as a new object, and every
 * memo and effect downstream (puddles, water, stains) would rebuild and restart. With this the
 * water only changes when the walls or the wet rooms really do.
 */
export function useZelfde<T>(waarde: T, sleutel: (v: T) => string): T {
  const vorig = useRef<{ s: string; v: T } | null>(null);
  const s = sleutel(waarde);
  if (!vorig.current || vorig.current.s !== s) vorig.current = { s, v: waarde };
  return vorig.current.v;
}

/** Rooms by id and size: the same rooms in the same house. */
export const kamerSleutel = (k: { id: string; x: number; z: number; w: number; l: number } | null) => (k ? `${k.id}:${k.x},${k.z},${k.w},${k.l}` : "-");
