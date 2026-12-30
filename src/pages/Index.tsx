import PageMeta from "@/components/PageMeta";
import V3Header from "@/components/home-v3/V3Header";
import V3Hero from "@/components/home-v3/V3Hero";
import V3StatRule from "@/components/home-v3/V3StatRule";
import V3Products from "@/components/home-v3/V3Products";
import V3HowItWorks from "@/components/home-v3/V3HowItWorks";
import V3Cases from "@/components/home-v3/V3Cases";
import V3Market from "@/components/home-v3/V3Market";
import V3Intro from "@/components/home-v3/V3Intro";
import V3EcoLineup from "@/components/home-v3/V3EcoLineup";
import V3Difference from "@/components/home-v3/V3Difference";
import V3Included from "@/components/home-v3/V3Included";
import V3Ozon from "@/components/home-v3/V3Ozon";
import V3Regio from "@/components/home-v3/V3Regio";
import V3Pay from "@/components/home-v3/V3Pay";
import V3Pickup from "@/components/home-v3/V3Pickup";
import V3Reviews from "@/components/home-v3/V3Reviews";
import V3Faq, { useFaqVragen } from "@/components/home-v3/V3Faq";
import V3Cta from "@/components/home-v3/V3Cta";
import V3Footer from "@/components/home-v3/V3Footer";
import "@/styles/home-v3.css";
import "@/styles/home-v3-fixes.css";
import "@/styles/home-v3-reviews.css";
import { useSeo } from "@/data/seo";
import { useTaal } from "@/i18n/useTaal";
import { HTML_LANG } from "@/i18n/taal";
import { faqSchema, organizationSchema, websiteSchema } from "@/lib/schema";

/**
 * Home — "Home V3", imported from the Vernast Claude Design handoff.
 * Section order follows the design file exactly, met één toevoeging: <V3Reviews>
 * staat tussen "Zelf afhalen" en de FAQ en komt niet uit de handoff — daarom
 * heeft die sectie ook een eigen stylesheet in plaats van een regel in
 * home-v3.css.
 */
/*
  De bedrijfsomschrijving in de schema staat in `src/lib/schema.ts` in het
  Nederlands. Op de Franse en Engelse homepage hoort ze in de taal van de pagina, net als
  de FAQ eronder; de rest van de organisatie (naam, adres, telefoon) is dezelfde.
*/
const ORG_OMSCHRIJVING_FR =
  "Location de déshumidificateurs de chantier, ventilateurs et chauffages de chantier professionnels pour la nouvelle construction, la rénovation et les dégâts des eaux en Flandre, avec livraison, installation et mesure d'humidité.";
const ORG_OMSCHRIJVING_EN =
  "Hire of professional construction dehumidifiers, fans and site heaters for new builds, renovation and water damage in Flanders, with delivery, installation and moisture reading.";
const ORG_OMSCHRIJVING: Record<"fr" | "en", string> = { fr: ORG_OMSCHRIJVING_FR, en: ORG_OMSCHRIJVING_EN };

const Index = () => {
  const taal = useTaal();
  const vragen = useFaqVragen();
  const organisatie = organizationSchema({ withRating: true });
  const website = websiteSchema();
  return (
    <div className="v3">
      <PageMeta
        {...useSeo("home")}
        jsonLd={[
          // Enige pagina die "4,8" en "412" zichtbaar toont, dus de enige die de
          // beoordeling in de schema mag zetten — zie `OrganizationOptions`.
          taal === "nl" ? organisatie : { ...organisatie, description: ORG_OMSCHRIJVING[taal] },
          taal === "nl" ? website : { ...website, inLanguage: HTML_LANG[taal] },
          faqSchema(vragen.map((item) => ({ question: item.q, answer: item.a }))),
        ]}
      />
      <V3Header />
      <main>
        <V3Hero />
        <V3StatRule />
        <V3Products />
        <V3HowItWorks />
        <V3Cases />
        <V3Market />
        <V3Intro />
        <V3EcoLineup />
        <V3Difference />
        <V3Included />
        <V3Ozon />
        <V3Regio />
        <V3Pay />
        <V3Pickup />
        <V3Reviews />
        <V3Faq vragen={vragen} />
        <V3Cta />
      </main>
      <V3Footer />
    </div>
  );
};

export default Index;
