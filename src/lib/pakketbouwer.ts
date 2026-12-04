/* ============================================================
   De pakketbouwer: de rekenkern van Calculator 2.0, los van de
   pagina. Zoekt voor een woning de opstelling (drogers, ventilatie,
   verwarming) die het snelst droogt binnen de stroom die er is, en
   geeft het exacte aantal dagen.

   Dit is een letterlijke overzetting van calc2.js uit het artifact
   "Calculator 2.0" (stand 04-12-2026). Elke constante en elke
   tie-break is overgenomen zoals ze daar staat; de tests in
   src/test/pakketbouwer.test.ts leggen de uitkomsten van de
   calculator vast. Wijzig je hier iets, dan wijken de pakketten
   af van wat de calculator toont.

   Imports binnen src/lib/: relatief met .js (zie CLAUDE.md).
   ============================================================ */

export const PAKKETBOUWER_VERSIE = "calc2-2026-12-04";

export interface Catalogus {
  /** Toestelprijzen per twee weken, zoals de website ze publiceert. */
  w2: { small: number; medium: number; axiaal: number; kachel: number };
  /** Vloot per toestel. */
  stock: { ttk170: number; ttk350: number; ttv4500: number };
}

export interface Droger {
  key: "ttk170" | "ttk350" | "ttk650";
  naam: string;
  model: string;
  nom: number;
  kW: number;
  bereik: number;
  w2: number;
  max: number;
}

export interface Materiaal {
  naam: string;
  water: number;
  ref: number;
  dagen: number;
  exp: number;
}

export type ChapeSoort = "geen" | "cement" | "anhydriet" | "snel";
export type PleisterSoort = "geen" | "gips" | "dik";
export type WoningType = "appartement" | "rijwoning" | "halfopen" | "open" | "loft";
export type Aansluiting = "st16" | "st20" | "huis40" | "werf16" | "werf25" | "werf32";

export interface Woning {
  type: WoningType;
  opp: number;
  verd: number;
  ruim: number;
  hoog: number;
  chape: ChapeSoort;
  cd: number;
  pleister: PleisterSoort;
  pd: number;
  /** m² pleisterwerk; null = schatting uit de woning. */
  pm: number | null;
  plafonds: 0 | 1;
  /** 1 = eigen verwarming staat aan (20 °C), 0 = onverwarmd (±12 °C). */
  cv: 0 | 1;
  stroom: Aansluiting;
  vent: "ruim" | "elk" | "zuinig";
}

export interface Verwarming {
  k: "eigen" | "k22" | "k25";
  temp: number;
  rv: number;
  label: string;
  nK: number;
}

export interface Opstelling {
  n: [number, number, number];
  h: Verwarming;
  nV: number;
  aantal: number;
  rv: number;
  rvEind: number;
  bodem: boolean;
  exact: number;
  dagen: number;
  tC: number;
  tP: number;
  cap: number;
  bereik: number;
  volOk: boolean;
  kw: number;
  past: boolean;
  dagprijs: number;
  totaal: number;
  kWh: number;
}

export const MAT_STANDAARD: Record<Exclude<ChapeSoort | PleisterSoort, "geen">, Materiaal> = {
  cement: { naam: "Cementchape", water: 1.0, ref: 5, dagen: 27, exp: 2 },
  anhydriet: { naam: "Anhydrietchape", water: 0.8, ref: 4, dagen: 20, exp: 2 },
  snel: { naam: "Sneldrogende chape", water: 0.6, ref: 5, dagen: 7, exp: 2 },
  gips: { naam: "Gipspleister", water: 3.6, ref: 1, dagen: 10, exp: 1 },
  dik: { naam: "Dikpleister (kalk-cement)", water: 2.4, ref: 1, dagen: 10, exp: 1 },
};

/** De luchtvochtigheid waarop de materiaaldagen gelden. */
const RV_REF = 50;
/** Ondergrens van het werkbereik volgens Trotec (35–95 % r.v.). */
export const RVMIN = 35;
export const RESERVE = 0.8;

export const AANSLUITING: Record<Aansluiting, { label: string; kW: number }> = {
  st16: { label: "één stopcontact van 16 A", kW: 3.68 },
  st20: { label: "één groep van 20 A", kW: 4.6 },
  huis40: { label: "een gemiddelde woning (40 A)", kW: 9.2 },
  werf16: { label: "een werfkast 3×16 A", kW: 11.1 },
  werf25: { label: "een werfkast 3×25 A", kW: 17.3 },
  werf32: { label: "een werfkast 3×32 A", kW: 22.1 },
};

const WANDFACTOR: Record<WoningType, number> = { appartement: 0.72, rijwoning: 0.76, halfopen: 0.88, open: 1, loft: 1 };

/** De beginstand van de calculator (rijwoning, 40 A, eigen verwarming). */
export const STANDAARD_WONING: Woning = {
  type: "rijwoning", opp: 140, verd: 2, ruim: 8, hoog: 2.6, chape: "cement", cd: 6,
  pleister: "gips", pd: 1.5, pm: null, plafonds: 1, cv: 1, stroom: "huis40", vent: "ruim",
};

export const ventilator = (c: Catalogus) => ({ naam: "Highflow", model: "TTV 4500", kW: 0.25, w2: c.w2.axiaal, stock: c.stock.ttv4500 });
export const kachel = (c: Catalogus) => ({ naam: "Kachel", model: "3,3 kW", kW: 3.3, w2: c.w2.kachel });

export function drogers(c: Catalogus): Droger[] {
  return [
    { key: "ttk170", naam: "Boost", model: "TTK 170 S", nom: 35.5, kW: 0.6, bereik: 225, w2: c.w2.small, max: Math.min(8, c.stock.ttk170) },
    { key: "ttk350", naam: "Performance", model: "TTK 350 S", nom: 63.5, kW: 1.4, bereik: 450, w2: c.w2.medium, max: Math.min(8, c.stock.ttk350) },
    /* De Ultimate staat niet op de website en doet niet mee (max 0). */
    { key: "ttk650", naam: "Ultimate", model: "TTK 650 S", nom: 88, kW: 2.1, bereik: 735, w2: Math.round(c.w2.medium / 63.5 * 88), max: 0 },
  ];
}

const perDag = (w2: number) => w2 / 14;

/* Vochttransport in het materiaal verdubbelt ruwweg per 7 °C. */
export const tempFactor = (t: number) => Math.max(0.45, Math.min(2.5, Math.pow(2, (20 - t) / 7)));

/** Dagen voor één laag bij temperatuur t (°C) en luchtvochtigheid rv (%). */
export const laagDagen = (m: Materiaal, cm: number, t: number, rv: number) =>
  m.dagen * Math.pow(cm / m.ref, m.exp ?? 2) * tempFactor(t) * (100 - RV_REF) / (100 - rv);

export function rendement(t: number, rv: number): number {
  const fT: [number, number][] = [[5, .17], [10, .30], [15, .45], [20, .62], [25, .80], [30, 1], [35, 1.08]];
  const gRV: [number, number][] = [[35, .27], [40, .34], [50, .48], [60, .65], [70, .82], [80, 1], [90, 1.15]];
  const lees = (tab: [number, number][], x: number) => {
    if (x <= tab[0][0]) return tab[0][1];
    if (x >= tab[tab.length - 1][0]) return tab[tab.length - 1][1];
    for (let i = 1; i < tab.length; i++) {
      const [x0, y0] = tab[i - 1], [x1, y1] = tab[i];
      if (x <= x1) return y0 + (y1 - y0) * (x - x0) / (x1 - x0);
    }
    return 1;
  };
  return Math.max(.1, Math.min(1.2, lees(fT, t) * lees(gRV, rv)));
}

/** Schatting van de m² pleisterwerk per m² vloer. */
export function pleisterFactor(s: Woning): number {
  const perVerd = s.opp / s.verd;
  const omtrek = 4.1 * Math.sqrt(perVerd) * (WANDFACTOR[s.type] ?? 1);
  const buiten = omtrek * s.hoog * s.verd;
  const rpv = Math.max(1, s.ruim / s.verd);
  const binnenL = Math.max(0, rpv - 1) * Math.sqrt(perVerd / rpv) * 1.15;
  const binnen = binnenL * s.hoog * 2 * s.verd;
  return ((buiten + binnen) * 0.88 + (s.plafonds ? s.opp : 0)) / s.opp;
}

export function verwarmingen(s: Woning): Verwarming[] {
  const vol = s.opp * s.hoog;
  const eigen: Verwarming = s.cv
    ? { k: "eigen", temp: 20, rv: 60, label: "eigen verwarming, 20 °C", nK: 0 }
    : { k: "eigen", temp: 12, rv: 65, label: "onverwarmd, ±12 °C", nK: 0 };
  return [
    eigen,
    { k: "k22", temp: 22, rv: 60, label: "onze kachels, 22 °C", nK: Math.max(1, Math.ceil(vol / (s.cv ? 160 : 110))) },
    { k: "k25", temp: 25, rv: 55, label: "onze kachels, 25 °C", nK: Math.max(1, Math.ceil(vol / (s.cv ? 110 : 80))) },
  ];
}

interface Ctx {
  s: Woning;
  mc: Materiaal | null;
  mp: Materiaal | null;
  wC: number;
  wP: number;
  vol: number;
  bruikbaar: number;
  cat: Catalogus;
}

/** Eén opstelling doorrekenen: deze drogers, zoveel ventilatoren, deze verwarming. */
export function opstelling(c: Ctx, h: Verwarming, n: [number, number, number], nV: number): Opstelling {
  const { s, mc, mp, wC, wP } = c;
  const D = drogers(c.cat), V = ventilator(c.cat), K = kachel(c.cat);
  let nom = 0, kw = 0, dag = 0, bereik = 0;
  n.forEach((x, i) => { nom += x * D[i].nom; kw += x * D[i].kW; dag += x * perDag(D[i].w2); bereik += x * D[i].bereik; });
  const aanbod = (rv: number) => nom * rendement(h.temp, rv);
  type Laag = { k: "C" | "P"; w: number; t: (rv: number) => number; f: number; klaar: number };
  const lagen: Laag[] = [];
  if (mc) lagen.push({ k: "C", w: wC, t: (rv) => laagDagen(mc, s.cd, h.temp, rv), f: 0, klaar: 0 });
  if (mp) lagen.push({ k: "P", w: wP, t: (rv) => laagDagen(mp, s.pd, h.temp, rv), f: 0, klaar: 0 });
  const vraag = (rv: number) => lagen.reduce((x, l) => x + (l.f < 1 ? l.w / l.t(rv) : 0), 0);
  const evenwicht = () => {
    if (aanbod(RVMIN) >= vraag(RVMIN)) return RVMIN;
    if (aanbod(95) < vraag(95)) return 95;
    let lo = RVMIN, hi = 95;
    for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2; if (aanbod(mid) >= vraag(mid)) hi = mid; else lo = mid; }
    return hi;
  };
  let t = 0, rv0: number | null = null, cap0 = 0, rvEind = RVMIN;
  for (let fase = 0; fase < lagen.length && lagen.some((l) => l.f < 1); fase++) {
    const rv = evenwicht();
    const rem = rv >= 95 ? Math.min(1, aanbod(95) / vraag(95)) : 1;
    if (rv0 === null) { rv0 = rv; cap0 = Math.min(aanbod(rv), vraag(rv)); }
    rvEind = rv;
    const nat = lagen.filter((l) => l.f < 1);
    const duur = Math.min(...nat.map((l) => (1 - l.f) * l.t(rv) / rem));
    for (const l of nat) {
      l.f += duur * rem / l.t(rv);
      if (l.f >= 1 - 1e-9) { l.f = 1; l.klaar = t + duur; }
    }
    t += duur;
  }
  const exact = Math.max(...lagen.map((l) => l.klaar));
  const dagen = Math.max(1, Math.ceil(exact - 1e-9));
  const kwTot = kw + nV * V.kW + h.nK * K.kW;
  const dagprijs = dag + nV * perDag(V.w2) + h.nK * perDag(K.w2);
  const rv = rv0 ?? RVMIN;
  return {
    n, h, nV, aantal: n[0] + n[1] + n[2], rv, rvEind, bodem: rv <= RVMIN + 1e-6, exact, dagen,
    tC: lagen.find((l) => l.k === "C")?.klaar ?? 0, tP: lagen.find((l) => l.k === "P")?.klaar ?? 0,
    cap: cap0, bereik, volOk: bereik >= c.vol,
    kw: kwTot, past: kwTot <= c.bruikbaar,
    dagprijs, totaal: dagprijs * dagen,
    kWh: (kw + nV * V.kW * 0.7 + h.nK * K.kW * 0.55) * 24 * dagen,
  };
}

export interface Berekening {
  ctx: Ctx;
  mc: Materiaal | null;
  mp: Materiaal | null;
  pOpp: number;
  wC: number;
  wP: number;
  water: number;
  vol: number;
  nV: number;
  bruikbaar: number;
  /** Alle opstellingen die het volume dekken, snelst eerst. */
  alle: Opstelling[];
  /** Die ook op de stroom passen. */
  passen: Opstelling[];
  beste: Opstelling | null;
}

/** Rekent elke opstelling door: elke verwarming × elke combinatie van drogers. */
export function bereken(s: Woning, cat: Catalogus, mat: Record<string, Materiaal> = MAT_STANDAARD): Berekening {
  const mc = s.chape !== "geen" ? mat[s.chape] : null;
  const mp = s.pleister !== "geen" ? mat[s.pleister] : null;
  const pOpp = mp ? (s.pm ?? Math.round(s.opp * pleisterFactor(s))) : 0;
  const wC = mc ? s.opp * s.cd * mc.water : 0;
  const wP = mp ? pOpp * s.pd * mp.water : 0;
  const water = wC + wP;
  const perRuimte = s.vent === "elk" ? 1 : s.vent === "zuinig" ? 0 : 2 / 3;
  const nV = Math.max(s.verd, Math.ceil(s.opp / 50), Math.ceil(s.ruim * perRuimte));
  const bruikbaar = AANSLUITING[s.stroom].kW * RESERVE;
  const vol = s.opp * s.hoog;
  const D = drogers(cat);

  const ctx: Ctx = { s, mc, mp, wC, wP, vol, bruikbaar, cat };
  const alle: Opstelling[] = [];
  if (water > 0) {
    for (const h of verwarmingen(s))
      for (let a = 0; a <= D[0].max; a++)
        for (let m = 0; m <= D[1].max; m++)
          for (let g = 0; g <= D[2].max; g++)
            if (a + m + g) alle.push(opstelling(ctx, h, [a, m, g], nV));
    /* Snelst eerst; bij gelijke dagen de goedkoopste, dan de minste toestellen. */
    alle.sort((x, y) => x.dagen - y.dagen || x.totaal - y.totaal || x.aantal - y.aantal || x.h.nK - y.h.nK);
  }
  const passen = alle.filter((o) => o.past && o.volOk);
  const geldig = alle.filter((o) => o.volOk);
  return { ctx, mc, mp, pOpp, wC, wP, water, vol, nV, bruikbaar, alle: geldig, passen, beste: passen[0] ?? null };
}

/** Verdiepingen en ruimtes voor een standaardmaat, zoals de pakkettabel van de calculator. */
export function standaardWoning(opp: number, basis: Woning = STANDAARD_WONING): Woning {
  const verd = opp <= 90 ? 1 : 2;
  return { ...basis, opp, verd, ruim: Math.max(2, Math.round(opp / 17.5)), pm: null };
}
