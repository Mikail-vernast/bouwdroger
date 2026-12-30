import { Link } from "react-router-dom";
import { useCopy, useLokaalPad, type Copy } from "@/i18n/useTaal";

type Pillar = { icon: string; pad: string; title: string; body: string; foot: string };

const PILLARS_NL: Pillar[] = [
  {
    icon: "/vernast/icon-brain.webp",
    pad: "/machines",
    title: "Bereken het volume",
    body: "Vermenigvuldig de lengte, breedte en hoogte van elke kamer. Tel de volumes op en vergelijk het resultaat met het bereik van onze bouwdrogers.",
    foot: "Vergelijk de bouwdrogers",
  },
  {
    icon: "/vernast/icon-leaf.webp",
    pad: "/gids/stroomverbruik-bouwdroger",
    title: "Schat de stroomkosten",
    body: "Een toestel dat 0,5 kW opneemt en 12 uur op dat vermogen draait, verbruikt 6 kWh. Vul in onze rekentool uw eigen stroomtarief en de verwachte draaitijd in.",
    foot: "Bereken uw stroomkosten",
  },
  {
    icon: "/vernast/icon-shield.webp",
    pad: "/drooggarantie",
    title: "100% drooggarantie*",
    body: "Wij leveren en plaatsen uw berekende droogpakket. Blijkt bij de eindmeting dat de streefwaarde nog niet bereikt is? Dan huurt u onder de garantievoorwaarden kosteloos verder.",
    foot: "Bekijk de voorwaarden",
  },
];

const PILLARS_FR: Pillar[] = [
  {
    icon: "/vernast/icon-brain.webp",
    pad: "/machines",
    title: "Calculez le volume",
    body: "Multipliez la longueur, la largeur et la hauteur de chaque pièce. Additionnez les volumes et comparez le résultat à la capacité de nos appareils.",
    foot: "Comparer les appareils",
  },
  {
    icon: "/vernast/icon-leaf.webp",
    pad: "/gids/stroomverbruik-bouwdroger",
    title: "Estimez le coût de l’électricité",
    body: "Un appareil qui absorbe 0,5 kW pendant 12 heures consomme 6 kWh. Indiquez votre tarif et la durée de fonctionnement prévue dans notre outil.",
    foot: "Calculer le coût",
  },
  {
    icon: "/vernast/icon-shield.webp",
    pad: "/drooggarantie",
    title: "Garantie de séchage à 100 %*",
    body: "Nous livrons et installons le pack calculé pour votre logement. Si la mesure finale indique que la valeur cible n’est pas atteinte, vous prolongez la location sans frais selon les conditions de garantie.",
    foot: "Voir les conditions",
  },
];

const PILLARS_EN: Pillar[] = [
  {
    icon: "/vernast/icon-brain.webp",
    pad: "/machines",
    title: "Calculate the volume",
    body: "Multiply the length, width and height of each room. Add up the volumes and compare the total with the rated volume of each dehumidifier.",
    foot: "Compare dehumidifiers",
  },
  {
    icon: "/vernast/icon-leaf.webp",
    pad: "/gids/stroomverbruik-bouwdroger",
    title: "Estimate electricity costs",
    body: "A unit drawing 0.5 kW for 12 hours uses 6 kWh. Enter your electricity rate and the expected running time in our calculator.",
    foot: "Calculate electricity costs",
  },
  {
    icon: "/vernast/icon-shield.webp",
    pad: "/drooggarantie",
    title: "100% drying guarantee*",
    body: "We deliver and install the package calculated for your home. If the final reading is above the target, you can continue hiring free of charge under the guarantee terms.",
    foot: "Read the terms",
  },
];

const COPY = {
  nl: {
    pillars: PILLARS_NL,
    kick: "Uw droogplan",
    h2: "Welke bouwdroger past bij uw woning?",
    lede: "Een woonkamer van 40 m² met een plafond van 2,5 m heeft een volume van 100 m³. Ook de temperatuur, de dikte van de chape en het vocht in de muren bepalen welke toestellen u nodig hebt.",
  },
  fr: {
    pillars: PILLARS_FR,
    kick: "Votre plan de séchage",
    h2: "Quel déshumidificateur choisir pour votre logement ?",
    lede: "Un séjour de 40 m² avec un plafond à 2,5 m représente 100 m³. La température, l’épaisseur de la chape et l’humidité des murs comptent aussi dans le choix des appareils.",
  },
  en: {
    pillars: PILLARS_EN,
    kick: "Your drying plan",
    h2: "Which dehumidifier suits your home?",
    lede: "A 40 m² room with a 2.5 m ceiling has a volume of 100 m³. Room temperature, screed thickness and moisture in the walls also affect the equipment you need.",
  },
} satisfies Copy<{ pillars: Pillar[]; kick: string; h2: string; lede: string }>;

const V3Market = () => {
  const t = useCopy(COPY);
  const lp = useLokaalPad();
  return (
  <section className="mkt" id="duurzaam">
    <div className="wrap">
      <div className="sec-head">
        <span className="kick">{t.kick}</span>
        <h2 className="sec">{t.h2}</h2>
        <p className="lede">{t.lede}</p>
      </div>
      <div className="mkt-grid">
        {t.pillars.map((pillar) => (
          <div className="mk" key={pillar.title}>
            <div className="mki">
              <img src={pillar.icon} width={34} height={34} alt="" loading="lazy" />
            </div>
            <h3>{pillar.title}</h3>
            <p>{pillar.body}</p>
            <Link className="mkf" to={lp(pillar.pad)}>{pillar.foot} <span aria-hidden="true">→</span></Link>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};

export default V3Market;
