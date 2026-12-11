import "@/styles/spec-chips.css";

/**
 * De specificatiechips van een toestel: ECO, vochtafvoer, volume, vermogen.
 *
 * Stond als markup in `ToestelKaart` terwijl de webshop op /verhuur/machines
 * haar eigen chips tekende -- andere maat, ander blauw, en geen ECO. Hetzelfde
 * toestel droeg dus twee verschillende chips naargelang de pagina. Eén
 * component met één stylesheet (`styles/spec-chips.css`), zoals de footer.
 */
export interface SpecChipsProps {
  /** Het eco-keurmerk vooraan, als groene chip. */
  eco?: boolean;
  chips?: string[];
}

/** De vochtafvoer krijgt een eigen kleur; herkenning op het achtervoegsel,
    in het Nederlands, Frans ("50 litres par jour") en Engels ("50 litres per day"). */
export const isVochtafvoer = (chip: string) =>
  chip.endsWith("liter per dag") || chip.endsWith("litres par jour") || chip.endsWith("litres per day");

const SpecChips = ({ eco, chips = [] }: SpecChipsProps) => {
  if (!eco && chips.length === 0) return null;
  return (
    <div className="tk-chips">
      {eco && (
        <span className="tk-chip eco">
          <img src="/vernast/icoon-eco.webp" alt="" width={96} height={96} loading="lazy" /> Eco
        </span>
      )}
      {chips.map((chip) => (
        <span className={isVochtafvoer(chip) ? "tk-chip water" : "tk-chip"} key={chip}>
          {isVochtafvoer(chip) && (
            <img src="/vernast/icoon-druppel.webp" alt="" width={96} height={96} loading="lazy" />
          )}
          {chip}
        </span>
      ))}
    </div>
  );
};

export default SpecChips;
