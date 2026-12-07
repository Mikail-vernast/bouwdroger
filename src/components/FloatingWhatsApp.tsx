import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { naarNl } from "@/i18n/paden";
import { useCopy, useLokaalPad } from "@/i18n/useTaal";
import { CONTACT } from "@/lib/site";

const COPY = {
  nl: { label: "WhatsApp ons", contact: "Contact", sluiten: "Sluiten", bel: "Bellen", mail: "E-mail", pakket: "Bereken uw pakket", formulier: "Contactformulier" },
  fr: { label: "Écrivez-nous sur WhatsApp", contact: "Contact", sluiten: "Fermer", bel: "Appeler", mail: "E-mail", pakket: "Calculez votre pack", formulier: "Formulaire de contact" },
  en: { label: "WhatsApp us", contact: "Contact", sluiten: "Close", bel: "Call", mail: "Email", pakket: "Calculate your package", formulier: "Contact form" },
};

const BelGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);
const RekenGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h8" />
  </svg>
);
const FormGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M8 13h8M8 17h5" />
  </svg>
);

/*
 * Het WhatsApp-merkteken, niet de algemene tekstballon van lucide.
 *
 * `MessageCircle` is een praatwolkje dat op elke chatknop past: wie het zag
 * wist niet of hij bij WhatsApp, Messenger of een livechat uitkwam. De knop
 * opent wa.me, dus hoort het merk erop.
 *
 * Als pad en niet als afbeelding: het is een vlak van 24x24 dat meeschaalt,
 * de kleur van de knop erft en geen extra verzoek kost.
 */
const WhatsAppGlyph = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
);

/*
 * Sinds 07-12-2026 (tweede ronde, op vraag): de gesloten knop draagt het echte
 * WhatsApp-merk — met een algemeen tekstballonnetje herkende niemand hem — en
 * vijf keuzes klappen er van onderaan uit open, terwijl de rest van de pagina
 * wazig wordt zodat het oog bij de keuzes blijft. Een tik op het waas sluit.
 *
 * Eén contactknop rechtsonder (07-12-2026, op vraag). Eerst stonden er twee
 * rondjes — WhatsApp en "naar boven" — en kon je alleen WhatsApp kiezen. Nu
 * klapt één knop open naar bellen, WhatsApp en e-mail: wie liever belt, hoeft
 * het nummer niet meer bovenaan te gaan zoeken.
 */
const FloatingWhatsApp = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const t = useCopy(COPY);
  const lp = useLokaalPad();
  // De uitzonderingen hieronder staan op het Nederlandse pad; `naarNl` maakt
  // dat ze ook op /fr/degats-des-eaux en /fr/location/simulateur gelden.
  const nlPad = naarNl(pathname) ?? pathname;
  const [hideForFooter, setHideForFooter] = useState(false);

  // Hide when footer is visible to prevent overlap
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHideForFooter(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  // Een andere pagina: dicht. Escape sluit ook.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  // Waterschade en de pakketpagina hebben op gsm een vaste balk onderaan;
  // de knop schuift erboven.
  const isWaterschade = nlPad === "/waterschade" || nlPad === "/verhuur/pakket";

  // De droogsimulator vult precies één scherm en zet zijn Volgende-knop
  // rechtsonder — net waar deze knop zweeft. Zijn eigen kop heeft al een
  // belknop, dus hier blijft hij weg.
  if (nlPad === "/verhuur/simulator" || nlPad === "/verhuur/waterschade-simulator") return null;
  // De boeking is afgesloten (geen menu, geen footer) en op gsm lag de knop
  // over het e-mail- en adresveld — en een uitweg naar andere pagina's hoort hier niet.
  if (nlPad === "/verhuur/boeking") return null;

  const keuze =
    "flex items-center gap-3 rounded-full bg-white pl-2 pr-4 py-2 text-sm font-semibold text-[#141414] shadow-lg hover:shadow-xl transition-shadow";
  const rond = "grid h-9 w-9 place-items-center rounded-full text-white";

  return (
    <>
    {open && (
      <div
        className="fixed inset-0 z-30 bg-black/25 backdrop-blur-[3px] animate-fade-in"
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    )}
    <div
      /* Zie ScrollToTop: `cn()` zou tailwind-merge in de gedeelde bundle houden. */
      className={[
        "fixed right-4 z-40 flex flex-col items-end gap-2 transition-opacity duration-300",
        hideForFooter && !open ? "opacity-0 pointer-events-none" : "",
        isWaterschade ? "bottom-[4.5rem] lg:bottom-6" : "bottom-6",
      ].join(" ")}
    >
      {open && (
        <div className="flex flex-col items-end gap-2 animate-fade-in origin-bottom-right" id="contact-keuzes">
          <Link className={keuze} to={lp("/verhuur/simulator")} onClick={() => setOpen(false)}>
            <span className={`${rond} bg-[#141414]`}>
              <RekenGlyph />
            </span>
            {t.pakket}
          </Link>
          <Link className={keuze} to={lp("/contact")} onClick={() => setOpen(false)}>
            <span className={`${rond} bg-[#6b7280]`}>
              <FormGlyph />
            </span>
            {t.formulier}
          </Link>
          <a className={keuze} href={`tel:${CONTACT.phoneE164}`}>
            <span className={`${rond} bg-[#0f766e]`}>
              <BelGlyph />
            </span>
            {t.bel} · {CONTACT.phoneLocal}
          </a>
          {/* #25D366 is het groen van WhatsApp zelf. */}
          <a className={keuze} href="https://wa.me/3233185045" target="_blank" rel="noopener noreferrer">
            <span className={`${rond} bg-[#25D366]`}>
              <WhatsAppGlyph className="h-5 w-5" />
            </span>
            WhatsApp
          </a>
          <a className={keuze} href={`mailto:${CONTACT.email}`}>
            <span className={`${rond} bg-[#c8102e]`}>
              <MailGlyph />
            </span>
            {t.mail}
          </a>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="contact-keuzes"
        aria-label={open ? t.sluiten : t.contact}
        className={[
          "grid h-14 w-14 place-items-center rounded-full text-white shadow-lg hover:shadow-xl transition-all duration-200",
          open ? "bg-[#141414]" : "bg-[#25D366] hover:bg-[#1DA851]",
        ].join(" ")}
      >
        {open ? <span className="text-2xl leading-none" aria-hidden="true">×</span> : <WhatsAppGlyph className="h-7 w-7" />}
      </button>
    </div>
    </>
  );
};

export default FloatingWhatsApp;
