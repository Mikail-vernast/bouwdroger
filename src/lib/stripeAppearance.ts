import type { Appearance } from "@stripe/stripe-js";

/**
 * Hoe het betaalformulier van Stripe eruitziet binnen onze eigen pagina's.
 *
 * Stripe rendert zijn velden in eigen iframes, dus onze stylesheet raakt er niet
 * aan; dit is de enige weg om ze op de rest van de pagina te laten lijken. De
 * waarden komen uit de tokens bovenaan `verhuur.css` — staan die daar ooit
 * anders, dan hoort dit mee te schuiven.
 *
 * Los bestand en niet naast `BoekingBetaalformulier`: dat is een component, en
 * een module die zowel een component als een constante exporteert breekt fast
 * refresh. Twee pagina's rekenen hiermee af — de boekingswizard en de
 * afhaalpagina — dus één plek waar de waarden staan.
 */
export const STRIPE_APPEARANCE: Appearance = {
  theme: "stripe",
  variables: {
    /*
      Dark, not the brand red: the selected tab and the focused field get a
      quiet black outline, the green pay button stays the only colour that
      asks for a click (checkout v3, 08-12-2026).
    */
    colorPrimary: "#141414",
    colorText: "#141414",
    colorTextSecondary: "rgba(20,20,20,.62)",
    colorTextPlaceholder: "rgba(20,20,20,.35)",
    colorDanger: "#d92d20",
    fontFamily: "'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif",
    fontSizeBase: "15px",
    borderRadius: "12px",
    spacingUnit: "4px",
  },
  rules: {
    ".Tab": { border: "1px solid #ebe7e4", boxShadow: "none", padding: "12px 14px" },
    ".Tab:hover": { borderColor: "#d6d1cd" },
    ".Tab--selected, .Tab--selected:hover, .Tab--selected:focus": {
      borderColor: "#141414",
      boxShadow: "0 0 0 1px #141414",
      backgroundColor: "#fff",
    },
    ".TabLabel": { fontWeight: "600" },
    ".Input": { border: "1px solid #ebe7e4", boxShadow: "none", padding: "13px 14px" },
    ".Input:focus": { borderColor: "#141414", boxShadow: "0 0 0 3px rgba(20,20,20,.08)" },
    ".Label": { fontWeight: "600", fontSize: "12.5px", color: "rgba(20,20,20,.62)" },
  },
};

/**
 * Our font inside Stripe's iframes. Our own woff2 has no CORS header, so the
 * iframe cannot load it from our domain; Google Fonts serves the same family
 * with CORS. Without this the fields fall back to the system font.
 */
export const STRIPE_FONTS = [
  { cssSrc: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" },
];
