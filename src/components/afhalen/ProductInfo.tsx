import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import type { PickupProduct } from "@/data/afhalen";
import { toestelLabel } from "@/data/navigation";
import { TOESTEL_SLUG, toestelPad } from "@/data/verhuur";
import { pickupSummary } from "@/lib/afhalen";
import { euro } from "./afhaal";

/**
 * De productinformatie in een venster, bovenop de catalogus.
 *
 * Wie op een kaart klikt, wil weten wat het toestel doet, niet naar een andere
 * pagina met een eigen boekingsknop: dan verlaat hij zijn winkelwagen. Hier
 * staat de omschrijving, alle specificaties en de prijzen, met dezelfde
 * toevoegknop als op de kaart. De volledige productfiche blijft één klik verder.
 */
export function ProductInfo({
  product,
  aantal,
  prijs,
  btwLabel,
  onStap,
  onSluit,
}: {
  product: PickupProduct;
  aantal: number;
  /** Bedrag zoals de bezoeker het wil zien (incl. of excl. btw). */
  prijs: (net: number) => number;
  btwLabel: string;
  onStap: (delta: number) => void;
  onSluit: () => void;
}) {
  const sluitKnop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    sluitKnop.current?.focus();
    const opEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSluit();
    };
    document.addEventListener("keydown", opEscape);
    // De pagina eronder mag niet mee scrollen.
    const vorige = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", opEscape);
      document.body.style.overflow = vorige;
    };
  }, [onSluit]);

  return (
    <div className="pi-achter" onClick={onSluit}>
      <div
        className="pi"
        role="dialog"
        aria-modal="true"
        aria-labelledby="piTitel"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={sluitKnop} type="button" className="pi-sluit" aria-label="Sluiten" onClick={onSluit}>
          ×
        </button>
        <div className="pi-foto">
          <img src={product.image} alt={toestelLabel(product.key)} />
          {product.badge && <span className="tag">{product.badge}</span>}
        </div>
        <div className="pi-tekst">
          <span className="grp">{product.group}</span>
          <h2 id="piTitel">{toestelLabel(product.key)}</h2>
          <p className="pi-sub">{product.sub}</p>
          <ul className="pi-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
          <dl className="prijzen" aria-label={`Huurprijs, ${btwLabel.toLowerCase()}`}>
            <div>
              <dt>1 week</dt>
              <dd>{euro(prijs(pickupSummary([{ product, qty: 1 }], 7).net))}</dd>
            </div>
            <div>
              <dt>2 weken</dt>
              <dd>{euro(prijs(pickupSummary([{ product, qty: 1 }], 14).net))}</dd>
            </div>
            <div>
              <dt>4 weken</dt>
              <dd>{euro(prijs(pickupSummary([{ product, qty: 1 }], 28).net))}</dd>
            </div>
          </dl>
          <p className="pi-btw">{btwLabel}</p>
          <div className="pi-actie">
            {product.max === 0 ? (
              <span className="uit">Tijdelijk niet beschikbaar</span>
            ) : aantal === 0 ? (
              <button type="button" className="btn" onClick={() => onStap(1)}>
                + Toevoegen aan winkelwagen
              </button>
            ) : (
              <span className="qty">
                <button type="button" aria-label={`Eén ${product.short} minder`} onClick={() => onStap(-1)}>
                  −
                </button>
                <output aria-live="polite">{aantal} in wagen</output>
                <button
                  type="button"
                  aria-label={`Eén ${product.short} meer`}
                  disabled={aantal >= product.max}
                  onClick={() => onStap(1)}
                >
                  +
                </button>
              </span>
            )}
            {TOESTEL_SLUG[product.key] && (
              <Link className="pi-fiche" to={toestelPad(product.key)}>
                Volledige productfiche →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
