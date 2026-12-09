import { PICKUP_PRODUCTS, type PickupProduct } from "@/data/afhalen";
import { pickupSummary, type PickupLine } from "@/lib/afhalen";
import { euro, inclBtw } from "./afhaal";

/**
 * "Vaak samen gehuurd" onder de toestellen in de winkelwagen.
 *
 * Naar het voorbeeld van de grote verhuurders, maar zonder hun zwakte: daar
 * staat een carrousel met "vanaf € … / dag excl. btw" die niets met het mandje
 * te maken heeft. Hier staan hoogstens drie toestellen die passen bij wat er al
 * in de wagen ligt, met wat ze extra kosten voor de gekozen periode — hetzelfde
 * bedrag dat er na het toevoegen bij het totaal komt.
 *
 * Wat past: bij een bouwdroger eerst een ventilator (luchtbeweging versnelt de
 * droging, zie /hoe-drogen-werkt), dan een kachel (warme lucht neemt meer vocht
 * op); bij een ventilator of kachel eerst een droger, want zonder droger gaat
 * het vocht nergens heen.
 */
const VOLGORDE: Record<PickupProduct["kind"], PickupProduct["kind"][]> = {
  droger: ["ventilator", "verwarming"],
  ventilator: ["droger", "verwarming"],
  verwarming: ["droger", "ventilator"],
};

function suggesties(lijnen: PickupLine[], max = 3): PickupProduct[] {
  if (!lijnen.length) return [];
  const inWagen = new Set(lijnen.map((l) => l.product.key));
  const soorten = new Set(lijnen.map((l) => l.product.kind));
  const gewicht = new Map<string, number>();
  for (const soort of soorten)
    VOLGORDE[soort].forEach((k, i) => gewicht.set(k, Math.min(gewicht.get(k) ?? 9, i)));
  return PICKUP_PRODUCTS.filter((p) => p.max > 0 && !inWagen.has(p.key) && !soorten.has(p.kind) && gewicht.has(p.kind))
    .sort((a, b) => (gewicht.get(a.kind) ?? 9) - (gewicht.get(b.kind) ?? 9) || a.day - b.day)
    .slice(0, max);
}

export default function SamenGehuurd({
  lijnen,
  days,
  periode,
  onAdd,
}: {
  lijnen: PickupLine[];
  days: number;
  periode: string;
  onAdd: (key: string) => void;
}) {
  const lijst = suggesties(lijnen);
  if (!lijst.length) return null;
  return (
    <section className="blk samen" aria-labelledby="samen-titel">
      <h2 id="samen-titel">Vaak samen gehuurd</h2>
      <ul>
        {lijst.map((p) => (
          <li key={p.key}>
            <img src={p.image} alt="" loading="lazy" />
            <div>
              <b>{p.name}</b>
              <small>
                + {euro(inclBtw(pickupSummary([{ product: p, qty: 1 }], days).net))} voor {periode}
              </small>
            </div>
            <button type="button" className="btn add" onClick={() => onAdd(p.key)} aria-label={`${p.name} toevoegen`}>
              + Toevoegen
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
