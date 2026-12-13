import { useSyncExternalStore } from "react";

/**
 * Het aantal toestellen in de afhaalwagen, voor het mandje in de header.
 *
 * Bewust los van `useAfhaalWagen`: die haalt via `@/data/afhalen` de tarieven
 * binnen (173 kB), en de header staat op elke pagina. Hier wordt alleen de
 * opgeslagen tekst gelezen en geteld. Dat is een weergave, geen bestelling: de
 * winkelwagenpagina zuivert de inhoud zelf met `parseSelection`.
 *
 * Tot 13-12-2026 linkte het mandje naar de calculator en stond er altijd een
 * vaste "1" op.
 */
export const WAGEN_KEY = "vernast-afhaalwagen";
/** `useAfhaalWagen` stuurt dit event na elke wijziging; `storage` vuurt alleen in andere tabbladen. */
export const WAGEN_EVENT = "vernast-afhaalwagen";

function lees(): number {
  try {
    const raw = localStorage.getItem(WAGEN_KEY);
    if (!raw) return 0;
    const qty = (JSON.parse(raw) as { qty?: unknown })?.qty;
    if (!qty || typeof qty !== "object") return 0;
    let n = 0;
    for (const v of Object.values(qty as Record<string, unknown>)) {
      if (typeof v === "number" && Number.isFinite(v) && v > 0) n += Math.floor(v);
    }
    return Math.min(n, 99);
  } catch {
    return 0;
  }
}

function abonneer(fn: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === WAGEN_KEY) fn();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(WAGEN_EVENT, fn);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(WAGEN_EVENT, fn);
  };
}

/** 0 bij de prerender: wat in localStorage staat, kent de build niet. */
export function useWagenAantal(): number {
  return useSyncExternalStore(abonneer, lees, () => 0);
}
