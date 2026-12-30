import { useEffect, useRef } from "react";
import { PICKUP_DAYS } from "@/data/afhalen";
import { REVIEWS } from "@/lib/site";
import { useCopy, type Copy } from "@/i18n/useTaal";

/**
 * The red band under the hero. Each figure counts up from zero the first time
 * it scrolls into view; the design eases that over 1,3 s and staggers the four
 * blocks 90 ms apart.
 */
/** `kort` is het label op gsm, waar de band in een raster van 2×2 staat. */
type Stat = { count: string; suffix: string; label: string; kort: string };

/*
  Zolang er geen te verantwoorden beoordeling is (zie `REVIEWS` in
  src/lib/site.ts) staat op de derde plaats de droog-garantie. Die is van
  onszelf en dus wél hard te maken, en houdt de balk op vier blokken — met drie
  valt het ritme van de rode band uit elkaar.
*/
const minimum = String(Math.min(...PICKUP_DAYS));
const COPY = {
  nl: [
    { count: "450", suffix: "+", label: "Woningen en werven ondersteund", kort: "Werven gedroogd" },
    { count: minimum, suffix: "dagen", label: "Minimumhuur voor losse toestellen", kort: "Minimumhuur" },
    REVIEWS
      ? {
          count: REVIEWS.display,
          suffix: `/${REVIEWS.best}`,
          label: `Gemiddeld op ${REVIEWS.reviewCount} beoordelingen`,
          kort: `${REVIEWS.reviewCount} reviews`,
        }
      : { count: "100", suffix: "%", label: "Droog, of u huurt kosteloos verder", kort: "Droog-garantie" },
    { count: "0", suffix: "€", label: "Waarborg bij het huren", kort: "Waarborg" },
  ],
  fr: [
    { count: "450", suffix: "+", label: "Habitations et chantiers accompagnés", kort: "Chantiers asséchés" },
    { count: minimum, suffix: "jours", label: "Location minimale d’un appareil seul", kort: "Durée minimale" },
    REVIEWS
      ? {
          count: REVIEWS.display,
          suffix: `/${REVIEWS.best}`,
          label: `En moyenne sur ${REVIEWS.reviewCount} avis`,
          kort: `${REVIEWS.reviewCount} avis`,
        }
      : { count: "100", suffix: "%", label: "Sec, ou vous continuez à louer sans frais", kort: "Garantie de séchage" },
    { count: "0", suffix: "€", label: "Caution à la location", kort: "Caution" },
  ],
  en: [
    { count: "450", suffix: "+", label: "Homes and sites supported", kort: "Sites dried" },
    { count: minimum, suffix: "days", label: "Minimum hire for individual units", kort: "Minimum hire" },
    REVIEWS
      ? {
          count: REVIEWS.display,
          suffix: `/${REVIEWS.best}`,
          label: `Average across ${REVIEWS.reviewCount} reviews`,
          kort: `${REVIEWS.reviewCount} reviews`,
        }
      : { count: "100", suffix: "%", label: "Dry, or keep hiring at no extra cost", kort: "Dry guarantee" },
    { count: "0", suffix: "€", label: "Security deposit", kort: "Security deposit" },
  ],
} satisfies Copy<Stat[]>;

const DURATION = 1300;

const V3StatRule = () => {
  const bandRef = useRef<HTMLDivElement>(null);
  const stats = useCopy(COPY);

  useEffect(() => {
    const blocks = Array.from(bandRef.current?.querySelectorAll<HTMLElement>(".st") ?? []);
    if (!blocks.length) return;

    if (!("IntersectionObserver" in window)) {
      blocks.forEach((el) => el.classList.add("vis"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("vis");

          const num = el.querySelector<HTMLElement>("[data-count]");
          if (num && !num.dataset.done) {
            num.dataset.done = "1";
            const raw = num.dataset.count ?? "0";
            const decimal = raw.includes(",");
            const target = parseFloat(raw.replace(",", "."));
            const start = performance.now();

            const tick = (now: number) => {
              const linear = Math.min(1, (now - start) / DURATION);
              const eased = 1 - Math.pow(1 - linear, 3);
              const value = target * eased;
              num.textContent = decimal
                ? value.toFixed(1).replace(".", ",")
                : String(Math.round(value));
              if (linear < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
          io.unobserve(el);
        });
      },
      { threshold: 0.4 },
    );

    blocks.forEach((el, i) => {
      el.style.transitionDelay = `${i * 90}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="statrule">
      <div className="wrap">
        <div className="band" ref={bandRef}>
          {stats.map((stat) => (
            <div className="st" key={stat.label}>
              <div className="n">
                <span data-count={stat.count}>{stat.count}</span>
                <em>{stat.suffix}</em>
              </div>
              <div className="l">
                <span className="l-lang">{stat.label}</span>
                <span className="l-kort">{stat.kort}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default V3StatRule;
