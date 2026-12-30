import { useDagprijsBouwdroger } from "@/hooks/useDagprijsBouwdroger";
import { Link } from "react-router-dom";
import { GRATIS_TOT_KM } from "@/lib/levering";
import { useCopy, useLokaalPad, type Copy } from "@/i18n/useTaal";
import { PhoneIcon } from "./icons";

type Vraag = { q: string; a: string; link?: { pad: string; tekst: string } };

/**
 * Also feeds the FAQPage JSON-LD on the homepage, so the answers a visitor
 * reads and the answers a search engine indexes can never drift apart.
 * Lees ze per taal via `useFaqVragen()`; `QUESTIONS` blijft de Nederlandse lijst.
 */
export const QUESTIONS: Vraag[] = [
  {
    q: "Wat kost een bouwdroger huren per dag?",
    a: "Bij afhaling in Aartselaar betaalt u voor een los toestel minimaal zeven dagen huur. Vergelijk de weekprijs per model en reken bij levering ook het vervoer mee. Voor een droogpakket berekent de simulator de prijs op basis van uw woning en postcode.",
    link: { pad: "/prijzen", tekst: "Vergelijk de huurprijzen" },
  },
  {
    q: "Wanneer geldt de 100% drooggarantie?",
    a: "De garantie geldt voor een berekend droogpakket dat Vernast levert en installeert. Als de eindmeting toont dat de streefwaarde nog niet bereikt is en u aan de voorwaarden voldoet, huurt u kosteloos verder. Losse toestellen en zelf afgehaalde toestellen vallen buiten de garantie.",
    link: { pad: "/drooggarantie", tekst: "Lees de garantievoorwaarden" },
  },
  {
    q: "Welke bouwdroger heb ik nodig?",
    a: "Geef in de droogsimulator het type woning, de verdiepingen en de bouwfase aan. Kies wat u wilt drogen. U krijgt een voorstel met de toestellen, huurperiode en prijs.",
    link: { pad: "/verhuur/simulator", tekst: "Bereken uw droogpakket" },
  },
  {
    q: "Hoelang duurt bouwdroging?",
    a: "De droogtijd hangt onder meer af van het bouwvocht, de dikte van de chape en het pleisterwerk en de temperatuur in huis. De simulator schat de duur. Een vochtmeting geeft aan of de ondergrond klaar is voor afwerking.",
    link: { pad: "/nieuwbouw-drogen", tekst: "Bekijk de droogtijden" },
  },
  {
    q: "Is levering inbegrepen?",
    a: `Bij een droogpakket zijn standaardlevering en ophaling inbegrepen tot ${GRATIS_TOT_KM} km van Aartselaar. Verder weg bepaalt de postcode de transportkosten. Bij losse machines betaalt u apart voor vervoer of haalt u zelf af.`,
  },
  {
    q: "Moet ik het waterreservoir zelf leegmaken?",
    a: "Niet altijd. Afhankelijk van het toestel en de situatie kan automatische waterafvoer voorzien worden, zodat het water rechtstreeks wegloopt en u niets hoeft te ledigen.",
  },
  {
    q: "Kan ik ook spoedlevering aanvragen?",
    a: "Ja. Bij dringende schadegevallen of strakke planningen voorzien wij een spoedlevering.",
  },
  {
    q: "Wat als ik een dossier nodig heb voor verzekering of expertise?",
    a: "In bepaalde situaties ondersteunen wij met aanvullende verslaggeving of technische documentatie voor uw dossier.",
  },
  {
    q: "Is bouwdroging nuttig bij schimmel?",
    a: "Ja, bouwdroging speelt een belangrijke rol in het terugdringen van de vochtige omstandigheden die schimmelgroei bevorderen. Bij actieve schimmel moet uiteraard ook de oorzaak correct aangepakt worden, daarvoor staat Vernast Vochtbestrijding klaar.",
  },
  {
    q: "Werkt een klassieke ontvochtiger ook in een kelder of koude ruimte?",
    a: "Dat hangt af van de temperatuur en de situatie. In koudere omstandigheden kan een andere techniek, zoals de Revolution adsorptiedroger, of extra verwarming nodig zijn.",
  },
  {
    q: "Waarom moet een ruimte droog zijn voor afwerking?",
    a: "Omdat vochtige ondergronden problemen geven bij schilderwerken, vloeren, keukenplaatsing en andere afwerkingen: bladders, loskomende afwerking en schade aan kasten of plinten.",
  },
];

const QUESTIONS_FR: Vraag[] = [
  {
    q: "Combien coûte la location d’un déshumidificateur par jour ?",
    a: "Pour un appareil retiré à Aartselaar, la durée minimale est de sept jours. Comparez les tarifs par modèle et ajoutez les frais de transport en cas de livraison. Le simulateur calcule le prix d’un pack selon votre logement et votre code postal.",
    link: { pad: "/prijzen", tekst: "Comparer les prix" },
  },
  {
    q: "Quand la garantie de séchage à 100 % s’applique-t-elle ?",
    a: "Elle couvre les packs calculés, livrés et installés par Vernast. Si la valeur cible n’est pas atteinte à la mesure finale et que les conditions sont remplies, la location se poursuit sans frais. Les appareils loués seuls ou retirés sur place sont exclus.",
    link: { pad: "/drooggarantie", tekst: "Lire les conditions de garantie" },
  },
  {
    q: "Quel déshumidificateur choisir ?",
    a: "Indiquez le type de logement, les étages, l’avancement des travaux et les matériaux à sécher. Le simulateur propose les appareils, la durée et le prix.",
    link: { pad: "/verhuur/simulator", tekst: "Calculer mon pack" },
  },
  {
    q: "Combien de temps dure le séchage ?",
    a: "La durée dépend notamment de l’humidité initiale, de l’épaisseur de la chape et du plafonnage et de la température. Le simulateur estime la durée. Une mesure de l’humidité permet de vérifier si le support est prêt pour les finitions.",
    link: { pad: "/nieuwbouw-drogen", tekst: "Voir les délais de séchage" },
  },
  {
    q: "La livraison est-elle comprise ?",
    a: `Pour un pack, la livraison standard et la reprise sont comprises dans un rayon de ${GRATIS_TOT_KM} km autour d’Aartselaar. Au-delà, les frais dépendent du code postal. Pour un appareil seul, le transport est facturé séparément. Vous pouvez aussi le retirer à Aartselaar.`,
  },
  {
    q: "Dois-je vider moi-même le réservoir d'eau ?",
    a: "Pas toujours. Selon l'appareil et la situation, une évacuation automatique de l'eau peut être prévue, de sorte que l'eau s'écoule directement et que vous n'avez rien à vider.",
  },
  {
    q: "Puis-je aussi demander une livraison express ?",
    a: "Oui. Pour les sinistres urgents ou les plannings serrés, nous prévoyons une livraison express.",
  },
  {
    q: "Et si j'ai besoin d'un dossier pour l'assurance ou une expertise ?",
    a: "Dans certaines situations, nous vous aidons avec un rapport complémentaire ou une documentation technique pour votre dossier.",
  },
  {
    q: "Le séchage de chantier est-il utile en cas de moisissures ?",
    a: "Oui, le séchage de chantier joue un rôle important pour réduire les conditions humides qui favorisent le développement des moisissures. En cas de moisissures actives, la cause doit bien sûr aussi être traitée correctement, et Vernast Vochtbestrijding est là pour cela.",
  },
  {
    q: "Un déshumidificateur classique fonctionne-t-il aussi dans une cave ou une pièce froide ?",
    a: "Cela dépend de la température et de la situation. Dans des conditions plus froides, une autre technique, comme le déshumidificateur à adsorption Revolution, ou un chauffage supplémentaire peut être nécessaire.",
  },
  {
    q: "Pourquoi une pièce doit-elle être sèche avant les finitions ?",
    a: "Parce que les supports humides posent problème pour la peinture, les sols, la pose de cuisine et d'autres finitions : cloques, finitions qui se décollent et dégâts aux armoires ou aux plinthes.",
  },
];

const QUESTIONS_EN: Vraag[] = [
  {
    q: "How much does it cost to hire a dehumidifier per day?",
    a: "The minimum hire period for a unit collected in Aartselaar is seven days. Compare the weekly rates for each model and add transport costs if you need delivery. For a drying package, the simulator calculates the price for your home and postcode.",
    link: { pad: "/prijzen", tekst: "Compare hire prices" },
  },
  {
    q: "When does the 100% drying guarantee apply?",
    a: "The guarantee covers a drying package calculated, delivered and installed by Vernast. If the final reading is above the target and you meet the guarantee terms, you can continue hiring free of charge. Individual units and self-collection are excluded.",
    link: { pad: "/drooggarantie", tekst: "Read the guarantee terms" },
  },
  {
    q: "Which dehumidifier should I hire?",
    a: "Enter the type of home, number of floors, stage of construction and materials to dry. The simulator suggests equipment, a hire period and a price.",
    link: { pad: "/verhuur/simulator", tekst: "Calculate my drying package" },
  },
  {
    q: "How long does drying take?",
    a: "Initial moisture, screed and plaster thickness, and room temperature all affect drying time. The simulator provides an estimate. A moisture reading tells you whether the surface is ready for finishing.",
    link: { pad: "/nieuwbouw-drogen", tekst: "See drying times" },
  },
  {
    q: "Is delivery included?",
    a: `Drying packages include standard delivery and collection up to ${GRATIS_TOT_KM} km from Aartselaar. Beyond that, the fee depends on your site postcode. For individual units, pay for transport separately or collect them in Aartselaar.`,
  },
  {
    q: "Do I have to empty the water tank myself?",
    a: "Not always. Depending on the unit and the situation, automatic water drainage can be provided, so the water runs straight away and you do not have to empty anything.",
  },
  {
    q: "Can I request express delivery?",
    a: "Yes. For urgent damage cases or tight schedules, we arrange an express delivery.",
  },
  {
    q: "What if I need a file for insurance or an expert assessment?",
    a: "In certain situations we support you with additional reporting or technical documentation for your file.",
  },
  {
    q: "Is building drying useful when there is mould?",
    a: "Yes, building drying plays an important role in reducing the damp conditions that encourage mould growth. With active mould the cause also has to be tackled properly, of course, and Vernast Vochtbestrijding is there for that.",
  },
  {
    q: "Does a conventional dehumidifier also work in a cellar or cold room?",
    a: "That depends on the temperature and the situation. In colder conditions a different technique, such as the Revolution desiccant dehumidifier, or extra heating may be needed.",
  },
  {
    q: "Why does a room need to be dry before finishing?",
    a: "Because damp surfaces cause problems with painting, flooring, kitchen fitting and other finishes: blistering, finishes coming loose and damage to cabinets or skirting boards.",
  },
];

const COPY = {
  nl: {
    vragen: QUESTIONS,
    kick: "Veelgestelde vragen",
    h2: "Een bouwdroger huren bij Vernast",
    helpH3: "Staat uw vraag er niet bij?",
    helpP: "Onze droogexperts helpen u meteen verder, met advies op maat van uw situatie.",
    bel: "Bel 03 689 90 65",
    online: "Stel uw vraag online",
  },
  fr: {
    vragen: QUESTIONS_FR,
    kick: "Questions fréquentes",
    h2: "Louer un déshumidificateur de chantier.",
    helpH3: "Votre question n'y figure pas ?",
    helpP: "Nos experts en séchage vous aident immédiatement, avec un conseil adapté à votre situation.",
    bel: "Appelez le 03 689 90 65",
    online: "Posez votre question en ligne",
  },
  en: {
    vragen: QUESTIONS_EN,
    kick: "Frequently asked questions",
    h2: "Hiring a construction dehumidifier.",
    helpH3: "Is your question not listed?",
    helpP: "Our drying experts will help you straight away, with advice tailored to your situation.",
    bel: "Call +32 3 689 90 65",
    online: "Ask your question online",
  },
} satisfies Copy<{
  vragen: Vraag[];
  kick: string;
  h2: string;
  helpH3: string;
  helpP: string;
  bel: string;
  online: string;
}>;

/** De vragen in de taal van de pagina — ook voor de FAQPage-schema in `Index`. */
export function useFaqVragen(): Vraag[] {
  const prijs = useDagprijsBouwdroger();
  const vragen = useCopy(COPY).vragen;
  const vanaf = useCopy({
    nl: `U huurt een losse bouwdroger vanaf ${prijs} per dag.`,
    fr: `La location d’un déshumidificateur seul commence à ${prijs} par jour.`,
    en: `Hiring a dehumidifier on its own starts at ${prijs} per day.`,
  });
  const [huurprijs, ...rest] = vragen;
  return [{ ...huurprijs, a: `${vanaf} ${huurprijs.a}` }, ...rest];
}

const V3Faq = ({ vragen }: { vragen: Vraag[] }) => {
  const t = useCopy(COPY);
  const lp = useLokaalPad();
  return (
  <section className="faq" id="faq">
    <div className="wrap faq-grid">
      <div className="faq-side">
        <div className="sec-head" style={{ marginBottom: 0 }}>
          <span className="kick">{t.kick}</span>
          <h2 className="sec">{t.h2}</h2>
        </div>
        <div className="faq-help">
          <h3>{t.helpH3}</h3>
          <p>{t.helpP}</p>
          <div className="fh-btns">
            <a className="fh-call" href="tel:+3236899065">
              <PhoneIcon /> {t.bel}
            </a>
            <a className="fh-form" href="#contact">
              {t.online}
            </a>
          </div>
        </div>
      </div>

      <div className="faq-list">
        {vragen.map((item, i) => (
          <details className="q" key={item.q} open={i === 0}>
            <summary>
              {item.q} <span className="pl">+</span>
            </summary>
            <div className="a">
              <p>{item.a}{item.link && (<>{" "}<Link to={lp(item.link.pad)} style={{ textDecoration: "underline" }}>{item.link.tekst}</Link></>)}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
  );
};

export default V3Faq;
