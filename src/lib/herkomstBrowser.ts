/**
 * De browserkant van `herkomst.ts`: vastleggen en teruglezen in
 * sessionStorage.
 *
 * Apart gehouden omdat dit `window` en `document` gebruikt, en de pure module
 * ook in de Worker belandt (zonder DOM-types). Importeer dit bestand dus nooit
 * vanuit `api/` of `vernastOrder.ts` — een test bewaakt dat.
 *
 * Alles hier is veilig bij de prerender (geen `window`) en bij geblokkeerde of
 * gooiende storage: dan gewoon geen herkomst, nooit een fout.
 */
import {
  decideEntry,
  ENTRY_KEY,
  FUNNEL_SESSION_KEY,
  type Herkomst,
  type HerkomstMetPayload,
  isFunnelSessionId,
  parseHerkomst,
} from "./herkomst";
import { magMeten, naAntwoord } from "./toestemming.js";

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Legt de herkomst vast bij een volledige paginalading. Wanneer er een nieuwe
 * herkomst komt en wanneer de oude blijft staan, beslist `decideEntry`: een
 * nieuwe externe binnenkomst vervangt, interne navigatie niet.
 *
 * Bepaald bij het laden, maar pas bewaard met toestemming voor meting: waar
 * iemand vandaan komt is niet nodig om te kunnen bestellen.
 */
export function captureEntry(): void {
  const store = storage();
  if (!store) return;
  try {
    const existing = Boolean(store.getItem(ENTRY_KEY));
    const entry = decideEntry(window.location.href, document.referrer, existing);
    if (!entry) return;
    naAntwoord(() => {
      if (!magMeten()) return;
      try {
        store.setItem(ENTRY_KEY, JSON.stringify(entry));
      } catch {
        // Volle storage: dan zonder herkomst.
      }
    });
  } catch {
    // Geblokkeerde of volle storage: dan zonder herkomst.
  }
}

/** De vastgelegde herkomst, gevalideerd; leeg als er niets (bruikbaars) staat. */
export function readEntry(): Herkomst {
  const store = storage();
  if (!store) return {};
  try {
    const raw = store.getItem(ENTRY_KEY);
    if (!raw) return {};
    const { entry_referrer, entry_landing, entry_paid_click } = parseHerkomst(JSON.parse(raw));
    // De funnelsessie komt uit haar eigen sleutel, nooit uit deze.
    const out: Herkomst = {};
    if (entry_referrer) out.entry_referrer = entry_referrer;
    if (entry_landing) out.entry_landing = entry_landing;
    if (typeof entry_paid_click === "boolean") out.entry_paid_click = entry_paid_click;
    return out;
  } catch {
    return {};
  }
}

/** De sessie-id van de funnelmeting, als die er is en een geldige uuid is. */
export function funnelSessionId(): string | undefined {
  const store = storage();
  if (!store) return undefined;
  try {
    const id = store.getItem(FUNNEL_SESSION_KEY);
    return isFunnelSessionId(id) ? id : undefined;
  } catch {
    return undefined;
  }
}

/** Wat de checkout meestuurt: herkomst plus funnelsessie, alleen wat bekend is. */
export function herkomstVoorCheckout(): HerkomstMetPayload {
  const id = funnelSessionId();
  return { ...readEntry(), ...(id ? { funnel_session_id: id } : {}) };
}
