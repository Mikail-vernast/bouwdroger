import { useKlant, useVoorkeur, bewaarVoorkeur, useCopy } from "@/i18n/useTaal";
import "@/styles/btw-schakelaar.css";

/**
 * Prijzen met of zonder btw, als één schakelaar voor de hele site.
 *
 * Twee knoppen en niet één vinkje: bij een schakelaar met één label moet de
 * bezoeker raden welke kant "aan" is, twee knoppen tonen allebei de
 * toestanden met de actieve ingedrukt. `aria-pressed` zegt hetzelfde tegen
 * een schermlezer.
 *
 * De knop zet de klantkeuze van de hele site (`useKlant`): excl. btw is de
 * weergave voor bedrijven, incl. die voor particulieren. Zo spreken de
 * homepage en de webshop elkaar niet tegen na één klik.
 */
const COPY = {
  nl: { label: "Prijzen tonen met of zonder btw", excl: "Excl. btw", incl: "Incl. btw" },
  fr: { label: "Afficher les prix avec ou sans TVA", excl: "HTVA", incl: "TVAC" },
  en: { label: "Show prices with or without VAT", excl: "Excl. VAT", incl: "Incl. VAT" },
};

const BtwSchakelaar = ({ className }: { className?: string }) => {
  const t = useCopy(COPY);
  const klant = useKlant();
  const voorkeur = useVoorkeur();
  const kies = (k: "particulier" | "bedrijf") =>
    bewaarVoorkeur({ taal: voorkeur?.taal ?? "nl", land: voorkeur?.land ?? "BE", klant: k });
  return (
    <div
      className={className ? `btw-schakelaar ${className}` : "btw-schakelaar"}
      role="group"
      aria-label={t.label}
    >
      <button type="button" aria-pressed={klant === "bedrijf"} onClick={() => kies("bedrijf")}>
        {t.excl}
      </button>
      <button type="button" aria-pressed={klant === "particulier"} onClick={() => kies("particulier")}>
        {t.incl}
      </button>
    </div>
  );
};

export default BtwSchakelaar;
