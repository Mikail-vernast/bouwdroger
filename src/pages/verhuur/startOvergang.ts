import { useCallback, useLayoutEffect, useRef, useState } from "react";

/**
 * De overgang van het startscherm naar de eerste vraag: de kaart schuift links weg, de woning
 * schuift mee de vrijgekomen plaats in, en het vraagpaneel valt erin met de woningtypes als
 * blokken erachteraan. Op gsm schuift het paneel van rechts in, want erboven staat de woning.
 *
 * De nieuwe opmaak staat er meteen; alles hieronder beweegt enkel van de oude plaats naar de
 * nieuwe. Zo tekent de 3D maar één keer op een nieuw formaat, en niet bij elk beeld.
 */
const SCHUIF = "cubic-bezier(.62,.02,.2,1)";
const VAL = "cubic-bezier(.5,0,.9,.55)";
const GSM = "(max-width: 899px)";

type Maat = { x: number; y: number; w: number; h: number };
type Start = { kaart: Maat; toneel: Maat; doek: Maat };

const meet = (el: Element): Maat => {
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, w: r.width, h: r.height };
};

/** Hoe groot de woning in een vak van deze maat staat: zelfde kader als .ds-startbeeld en de 3D-camera. */
const kader = (m: Maat, gsm: boolean) => (gsm ? Math.min(1.6 * m.w, 1.5984 * m.h) : Math.min(1.7803 * m.w, 1.7785 * m.h));

/** Vallen en landen: versnellen, één keer licht terugveren, stil. */
const valt = (van: string, veer: number): Keyframe[] => [
  { transform: `translateY(${van})`, opacity: 1, easing: VAL },
  { transform: "none", opacity: 1, offset: 0.66, easing: "ease-out" },
  { transform: `translateY(-${veer}px)`, opacity: 1, offset: 0.82, easing: "ease-in" },
  { transform: "none", opacity: 1 },
];

export function useStartOvergang(root: React.RefObject<HTMLElement>) {
  const [start, setStart] = useState<Start | null>(null);
  const bezig = useRef<Animation[]>([]);

  /** Roep aan vlak vóór het startscherm sluit: dit legt vast waar alles nu staat. */
  const vertrek = useCallback(() => {
    const el = root.current;
    const kaart = el?.querySelector(".ds-start");
    const toneel = el?.querySelector(".ds-stage");
    const doek = el?.querySelector(".ds-canvas");
    if (!kaart || !toneel || !doek || typeof kaart.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStart({ kaart: meet(kaart), toneel: meet(toneel), doek: meet(doek) });
  }, [root]);

  useLayoutEffect(() => {
    const el = root.current;
    if (!start || !el) return;
    const kaart = el.querySelector<HTMLElement>(".ds-start");
    const paneel = el.querySelector<HTMLElement>(".ds-panel:not(.ds-start)");
    const toneel = el.querySelector<HTMLElement>(".ds-stage");
    const doek = el.querySelector<HTMLElement>(".ds-canvas");
    if (!kaart || !paneel || !toneel || !doek) { setStart(null); return; }

    const gsm = window.matchMedia(GSM).matches;
    // Eerst alles meten, dan pas bewegen: een lopende animatie verschuift wat je meet.
    const p = meet(paneel), t = meet(toneel), d = meet(doek);
    const blokken = [...paneel.querySelectorAll<HTMLElement>(".ds-cards > .ds-card")].reverse().map((b) => ({ b, m: meet(b) }));
    const speel = (wat: Element, beeld: Keyframe[], duration: number, delay = 0, easing = "linear") => {
      const a = wat.animate(beeld, { duration, delay, easing, fill: "both" });
      bezig.current.push(a);
      return a;
    };
    const tijd = gsm ? 560 : 680;

    speel(kaart, [{ transform: "none" }, { transform: `translateX(-${start.kaart.x + start.kaart.w + 60}px)` }], tijd, 0, SCHUIF);

    // De woning: van het oude vak naar het nieuwe, zonder sprong in plaats of grootte.
    const o = start.toneel, rond = getComputedStyle(toneel).borderTopLeftRadius;
    speel(toneel, [
      { clipPath: `inset(${o.y - t.y}px ${t.x + t.w - o.x - o.w}px ${t.y + t.h - o.y - o.h}px ${o.x - t.x}px round ${gsm ? "0px" : rond})` },
      { clipPath: `inset(0px 0px 0px 0px round ${rond})` },
    ], tijd, gsm ? 0 : 60, SCHUIF);
    const dx = start.doek.x + start.doek.w / 2 - d.x - d.w / 2;
    const dy = start.doek.y + start.doek.h / 2 - d.y - d.h / 2;
    speel(doek, [
      { transform: `translate(${dx}px,${dy}px) scale(${kader(start.doek, gsm) / kader(d, gsm)})` },
      { transform: "none" },
    ], tijd, gsm ? 0 : 60, SCHUIF);

    // Het vraagpaneel.
    if (gsm) speel(paneel, [{ transform: `translateX(${p.w + 40}px)`, opacity: 1 }, { transform: "none", opacity: 1 }], tijd, 0, SCHUIF);
    else speel(paneel, valt(`-${p.y + p.h + 40}px`, 9), 640, 120);

    // De woningtypes vallen als blokken op elkaar: het onderste eerst.
    const eerste = gsm ? 320 : 470;
    blokken.forEach(({ b, m }, i) => speel(b, valt(`-${m.y - p.y + m.h + 20}px`, 5), 520, eerste + i * 85));
    const kop = paneel.querySelector(".ds-body > h2");
    if (kop) speel(kop, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], 320, eerste + 590, "ease-out");

    let weg = false;
    void Promise.allSettled(bezig.current.map((a) => a.finished)).then(() => {
      if (!weg) setStart(null);
    });
    return () => {
      weg = true;
      bezig.current.forEach((a) => a.cancel());
      bezig.current = [];
    };
  }, [start, root]);

  return { vertrek, start };
}
