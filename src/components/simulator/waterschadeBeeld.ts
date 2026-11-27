import type { DeviceKey, Kamer, Opening, Raam, Trap } from "@/huis3d/woning";
import { plaatsToestellen, type Plaatsing } from "@/huis3d/woning";
import { KELDER, kelderKamer } from "@/huis3d/kelder";
import { FH, SLAB } from "@/huis3d/maten";
import type { Antwoorden, Keuze } from "./WaterschadeAanvraag.copy";

/*
  Wat het 3D-huis toont bij waterschade, afgeleid uit de antwoorden en het scherm waar de
  bezoeker staat. Puur, zonder three.js: de pagina rekent het uit, de laag in
  src/components/waterschade3d/ speelt het af.

  Het verhaal volgt de vragen:
    oorzaak   eerst wat er gebeurde: regen op het dak, water rond de woning, een lek dat
              door het plafond druppelt, bluswater na een brand;
    schade    dan waar het nat is: de verdieping gaat open en het water loopt uit vanaf
              de plek waar het binnenkwam, over de vloer en in de muren;
    oplossing bij adres en contact: zo pakken we het aan (pomp, drogers, drogen);
    klaar     na het versturen: de woning staat weer droog.
*/

/** Seconden dat de pomp het water wegpompt, van de landing tot het peil op nul staat. */
export const POMP_DUUR = 4.6;

export type WsScherm = 0 | 1 | 2 | 3 | 4;
/** De oplossingsfilm, in de volgorde waarin hij speelt. */
export type WsFilmFase = "pompen" | "plaatsen" | "drogen";
export type WsFase = "oorzaak" | "schade" | WsFilmFase | "klaar";

/** Wat de 3D-laag nodig heeft; alles in de coördinaten van het huis (meter). */
export interface WsBeeld {
  fase: WsFase;
  oorzaak: Keuze["oorzaak"] | null;
  /** De open verdieping (KELDER = -1), of null als het huis dicht staat. */
  open: number | null;
  /** Waar het water binnenkwam, in plan, en hoe ver het zich uitbreidt. */
  bron: { x: number; z: number };
  r: number;
  /** Waar de pomp staat (in een natte kamer, niet op de overloop) en waar zijn slang naar buiten gaat. */
  pomp: { x: number; z: number };
  /** Het voorraam waardoor de slang naar buiten loopt: x langs de gevel en de hoogte van de vensterbank boven de vloer; null = recht omhoog (kelder). */
  slang: { x: number; onder: number } | null;
  /** Hoe hoog het water op de open vloer staat (0 = alleen nat). */
  peil: number;
  /** Optrekkend vocht in de muren, in meter. */
  muur: number;
  strepen: number;
  vloer: boolean;
  /** 0..1: hoe lang het al nat is (sinds wanneer): oudere vochtkringen, zout, vergeling. */
  oud: number;
  /** Onder de vloer of in de vloerverwarming: de vloer gaat open en je ziet de leidingen in het water. */
  onderVloer: boolean;
  /** Wat de bezoeker aanvinkte als nat (de 3D-laag speelt elk nieuw vinkje opnieuw af). */
  nat: Keuze["nat"][];
  schimmel: boolean;
  roet: boolean;
  /** Druppels van het plafond (een dak, een nat plafond). */
  druppels: boolean;
  /** De plas waar het water binnenkwam; weg als er geen water meer staat (de vloer blijft nat). */
  plas: boolean;
  /** Buiten: regen of water rond de woning. */
  regen: boolean;
  vloed: boolean;
  /** Rook uit het raam en een straal bluswater. */
  brand: boolean;
  /** Een lek: de gesprongen leiding tegen de achtermuur van deze kamer, die spuit. */
  leiding: { x: number; z: number; spuit: boolean } | null;
  /** Dak of regen: het gat in de voorste dakhelling (in plan), en of er nog water door valt. */
  dakGat: { x: number; z: number; giet: boolean } | null;
  /** Overstroming: het water komt onder de voordeur door naar binnen. */
  instroom: { x: number; z: number; as: "x" | "z"; b: number } | null;
  /** Bluswater: het raam waar het brandde (gelijkvloers, voorgevel), in wereldhoogtes. */
  brandRaam: { x: number; b: number; y0: number; y1: number; kamer?: string } | null;
  /** Bluswater: het raam erboven (de verdieping), waar het vuur naar oversloeg; in wereldhoogtes. */
  brandBoven: { x: number; b: number; y0: number; y1: number } | null;
}

const RUIMTE_STRAAL: Record<Keuze["ruimtes"], number> = { "1": 2.4, "2-3": 4.6, "4+": 9 };

/** De verdieping van een plek in het huis. */
function plekVerdieping(p: Keuze["plek"], lagen: number): number {
  return p === "kelder" ? KELDER : p === "zolder" ? lagen - 1 : p === "verdieping" ? Math.min(1, lagen - 1) : 0;
}

/**
 * De verdieping die het huis toont: de laatst aangeklikte (de bezoeker ziet zo wat hij koos; de
 * plekken staan in de volgorde van aanklikken).
 */
export function wsVerdieping(a: Pick<Antwoorden, "plekken" | "oorzaak">, lagen: number): number {
  const p = a.plekken;
  if (p.length) return plekVerdieping(p[p.length - 1], lagen);
  // Nog niets aangevinkt: waar deze oorzaak meestal schade geeft.
  return a.oorzaak === "dak" ? lagen - 1 : 0;
}

/**
 * Waar het water binnenkwam. Een lek: onder de badkamer erboven (of de keuken, de
 * badkamer zelf). Een overstroming: aan de voordeur. Anders: midden in de woning.
 */
export function wsBron(oorzaak: Keuze["oorzaak"] | null, verd: number, kamers: Kamer[], openingen: Opening[], w: number, l: number): { x: number; z: number } {
  const midden = (k: Kamer) => ({ x: k.x + k.w / 2, z: k.z + k.l / 2 });
  if (oorzaak === "lek") {
    const nat = /badkamer|keuken|wasplaats|toilet/i;
    const boven = kamers.find((k) => k.verdieping === verd + 1 && /badkamer/i.test(k.naam));
    const hier = kamers.find((k) => k.verdieping === verd && nat.test(k.naam));
    const k = boven ?? hier;
    if (k) return midden(k);
  }
  if (oorzaak === "overstroming" && verd >= 0) {
    const deur = openingen.find((o) => o.soort === "voordeur");
    if (deur) {
      const m = (deur.van + deur.tot) / 2;
      // Een halve meter naar binnen: daar komt het water over de dorpel.
      return deur.as === "x" ? { x: m, z: Math.min(l - 0.5, Math.max(0.5, deur.vast + (deur.vast > l / 2 ? -0.5 : 0.5))) } : { x: Math.min(w - 0.5, Math.max(0.5, deur.vast + (deur.vast > w / 2 ? -0.5 : 0.5))), z: m };
    }
    return { x: w / 2, z: l - 0.5 };
  }
  return { x: w / 2, z: l / 2 };
}

const DOORLOOP = /gang|hal|trap|overloop|vestiaire|toilet|berging/i;

/** De kamer op deze verdieping waar een punt in valt (of de dichtste). */
function kamerBij(kamers: Kamer[], verd: number, p: { x: number; z: number }): Kamer | undefined {
  const laag = kamers.filter((k) => k.verdieping === verd);
  const binnen = laag.find((k) => p.x >= k.x && p.x <= k.x + k.w && p.z >= k.z && p.z <= k.z + k.l && !DOORLOOP.test(k.naam));
  if (binnen) return binnen;
  const d = (k: Kamer) => Math.hypot(k.x + k.w / 2 - p.x, k.z + k.l / 2 - p.z);
  return laag.filter((k) => !DOORLOOP.test(k.naam)).sort((a, b) => d(a) - d(b))[0];
}

/**
 * De gesprongen leiding: tegen de achtermuur van de kamer onder de badkamer (die muur zie je
 * altijd helemaal, ze wordt niet doorgesneden), zo dicht mogelijk onder de bron.
 */
export function wsLeiding(verd: number, bron: { x: number; z: number }, kamers: Kamer[]): { x: number; z: number } | null {
  const k = kamerBij(kamers, verd, bron);
  if (!k) return null;
  // Een binnenmuur staat met zijn as op de kamerrand: de muur begint een halve dikte verder.
  return { x: Math.min(k.x + k.w - 0.45, Math.max(k.x + 0.45, bron.x)), z: k.z + (k.z > 0.01 ? 0.06 : 0) };
}

/** Het raam waar het brandde: het breedste voorraam op het gelijkvloers. */
export function wsBrandRaam(ramen: Raam[]): (WsBeeld["brandRaam"] & { kamer: string }) | null {
  const r = ramen.filter((rr) => rr.verdieping === 0 && rr.gevel === "voor" && rr.soort !== "hoog").sort((p, q) => (q.tot - q.van) - (p.tot - p.van))[0];
  return r ? { x: (r.van + r.tot) / 2, b: r.tot - r.van, y0: SLAB + r.onder, y1: SLAB + r.boven, kamer: r.kamer } : null;
}

/** Het raam op de verdieping recht boven het brandende raam: daar slaat het vuur naar over. */
export function wsBrandBoven(ramen: Raam[], onder: { x: number }, lagen: number): WsBeeld["brandBoven"] {
  if (lagen < 2) return null;
  const r = ramen
    .filter((rr) => rr.verdieping === 1 && rr.gevel === "voor" && rr.soort !== "hoog")
    .sort((p, q) => Math.abs((p.van + p.tot) / 2 - onder.x) - Math.abs((q.van + q.tot) / 2 - onder.x))[0];
  return r && Math.abs((r.van + r.tot) / 2 - onder.x) < 2.5 ? { x: (r.van + r.tot) / 2, b: r.tot - r.van, y0: SLAB + FH + r.onder, y1: SLAB + FH + r.boven } : null;
}

/** De pomp: midden in de natte kamer die het dichtst bij de bron ligt, en zijn weg naar buiten. */
export function wsPomp(verd: number, bron: { x: number; z: number }, kamers: Kamer[], ramen: Raam[], w: number, l: number): Pick<WsBeeld, "pomp" | "slang"> {
  if (verd === KELDER) return { pomp: { x: w * 0.55, z: l * 0.55 }, slang: null };
  const laag = kamers.filter((k) => k.verdieping === verd && !DOORLOOP.test(k.naam));
  const afstand = (k: Kamer) => Math.hypot(k.x + k.w / 2 - bron.x, k.z + k.l / 2 - bron.z);
  const k = laag.sort((a, b) => afstand(a) - afstand(b))[0];
  // Wat naar de bron toe, zodat ze samen in beeld zijn, maar niet tegen een muur.
  const pomp = k
    ? { x: Math.min(k.x + k.w - 0.5, Math.max(k.x + 0.5, k.x + k.w / 2 + (bron.x - (k.x + k.w / 2)) * 0.3)), z: Math.min(k.z + k.l - 0.5, Math.max(k.z + 0.5, k.z + k.l / 2 + (bron.z - (k.z + k.l / 2)) * 0.3)) }
    : { x: bron.x, z: bron.z };
  const voor = ramen.filter((r) => r.verdieping === verd && r.gevel === "voor").sort((a, b) => Math.abs((a.van + a.tot) / 2 - pomp.x) - Math.abs((b.van + b.tot) / 2 - pomp.x))[0];
  return { pomp, slang: voor ? { x: (voor.van + voor.tot) / 2, onder: voor.soort === "raamdeur" ? 0 : voor.onder } : { x: pomp.x, onder: 0.9 } };
}

export interface WsInvoer {
  a: Pick<Antwoorden, "oorzaak" | "waterStaat" | "plekken" | "ruimtes" | "nat" | "sinds" | "schimmel">;
  scherm: WsScherm;
  film: WsFilmFase;
  lagen: number;
  kamers: Kamer[];
  openingen: Opening[];
  ramen: Raam[];
  trappen?: Trap[];
  w: number;
  l: number;
  /**
   * De oorzaak is buiten getoond en het verhaal gaat binnen verder (de pagina zet dit een paar
   * seconden na de keuze): bij regen, een overstroming of een brand zie je eerst wat er buiten
   * gebeurde, dan wat het binnen aanrichtte.
   */
  binnen?: boolean;
}

export function waterschadeBeeld({ a, scherm, film, lagen, kamers, openingen, ramen, trappen = [], w, l, binnen = false }: WsInvoer): WsBeeld {
  const verd = wsVerdieping(a, lagen);
  const kelder = verd === KELDER;
  const staat = a.waterStaat === "ja";
  const gekozen = a.plekken.length > 0;
  const fase: WsFase = scherm >= 4 ? "klaar" : scherm >= 2 ? (film === "pompen" && !staat ? "plaatsen" : film) : gekozen || scherm === 1 ? "schade" : "oorzaak";
  // Dicht zolang de oorzaak buiten te zien is (regen, overstroming, brand); open bij een lek
  // (dat zie je alleen binnen), bij staand water en zodra er een plek gekozen is.
  // Een overstroming waar geen water meer staat: het water is gezakt en het regent niet meer. Je
  // ziet wat bleef: een natte vloer en muren, geen water meer in huis of op straat.
  const gezakt = a.oorzaak === "overstroming" && a.waterStaat === "nee";
  // Geen water meer: de bron is gestopt (de leiding spuit niet meer, het dak giet niet meer) en de
  // plas is weg. Wat blijft, is de schade: natte vloer en muren.
  const geenWater = a.waterStaat === "nee";
  const toonBinnen = fase !== "klaar" && (fase !== "oorzaak" || a.oorzaak === "lek" || staat || binnen);
  const natte = a.nat.length ? a.nat : (["vloer"] as Keuze["nat"][]);
  const langer = a.sinds === "langer" ? 0.2 : a.sinds === "week" ? 0.1 : 0;
  const vanBoven = a.oorzaak === "lek" || a.oorzaak === "dak";
  const r = a.oorzaak === "overstroming" && !a.ruimtes ? 9 : a.ruimtes ? RUIMTE_STRAAL[a.ruimtes] : 3.4;
  const schade = fase === "oorzaak" || fase === "schade";
  const brandRaam = a.oorzaak === "bluswater" ? wsBrandRaam(ramen) : null;
  // Dak: het gat ligt in de voorste helling, boven de meest rechtse voorkamer van de bovenste
  // verdieping, 1,3 m van de voorgevel en minstens zo ver van de rechtergevel. Die twee gevels staan naar de camera
  // (rechtsvoor) en zijn op 1,10 m doorgesneden: daar vlak achter zie je de vloer niet. En zo valt
  // de kijklijn door het gat (de camera duikt erin) schuin naar links achter de woning in, niet
  // tegen de gemene muur links, zoals bij een gat vlak onder de nok boven de linkerkamer.
  const voorkamer = kamers
    .filter((k) => k.verdieping === lagen - 1 && k.z + k.l >= l - 0.1 && !DOORLOOP.test(k.naam))
    .sort((p, q) => q.x + q.w - (p.x + p.w))[0];
  const gatPlek = a.oorzaak === "dak"
    ? voorkamer
      ? {
          // Links van het rechtse dakraam (dakBouw: op 3/4 van de breedte, 80 cm breed), niet ertegen.
          x: Math.max(voorkamer.x + 0.8, Math.min(Math.min(voorkamer.x + voorkamer.w, w) - 1.3, w * 0.75 - 1.05)),
          z: Math.max(l / 2 + 0.8, Math.max(voorkamer.z + 0.8, Math.min(voorkamer.z + voorkamer.l, l) - 1.35)),
          giet: schade && !geenWater,
        }
      : { x: w * 0.62, z: l * 0.74, giet: schade && !geenWater }
    : null;
  const deur = a.oorzaak === "overstroming" && verd === 0 ? openingen.find((o) => o.soort === "voordeur" && o.verdieping === 0) : undefined;
  let bron = wsBron(a.oorzaak, verd, kamers, openingen, w, l);
  // Het gat in beeld alleen zolang de oorzaak speelt: vanaf "waar is het nat" gaat het huis gewoon
  // open en zie je de gekozen verdieping, niet meer het dak met het gat erboven.
  const dakGat = gatPlek && fase === "oorzaak" ? gatPlek : null;
  // Het water komt binnen onder het gat. Is het dak niet meer in beeld (het huis staat gewoon open),
  // dan midden in die kamer: vlak bij de voor- en rechtergevel verbergen hun snede de vloer.
  if (gatPlek && verd === lagen - 1) bron = dakGat || !voorkamer ? { x: gatPlek.x, z: gatPlek.z } : { x: voorkamer.x + voorkamer.w / 2, z: voorkamer.z + voorkamer.l / 2 - 0.3 };
  if (brandRaam && verd === 0) bron = { x: brandRaam.x, z: l - 1.1 };
  const leiding = a.oorzaak === "lek" && verd >= 0 ? wsLeiding(verd, bron, kamers) : null;
  // Bij een lek komt het water van de leiding: daar begint de plas, een meter de kamer in.
  if (leiding) bron = { x: leiding.x, z: leiding.z + 1.0 };
  return {
    fase,
    oorzaak: a.oorzaak,
    open: toonBinnen ? verd : null,
    bron,
    ...wsPomp(verd, bron, kamers, ramen, w, l),
    r,
    // Een overstroming die binnen getoond wordt, staat binnen ook, ook voor de vraag beantwoord is.
    peil: gezakt || (!staat && !(a.oorzaak === "overstroming" && binnen && fase === "oorzaak")) ? 0 : a.oorzaak === "overstroming" ? (kelder ? 0.45 : 0.14) : 0.04,
    muur: natte.includes("muren") || a.oorzaak === "overstroming" ? (a.oorzaak === "overstroming" ? (kelder ? 1.1 : 0.6) : 0.42) + langer : 0,
    strepen: natte.includes("plafond") ? 1 : vanBoven ? 0.6 : 0,
    vloer: natte.includes("vloer") || natte.includes("isolatie") || staat || a.oorzaak === "overstroming",
    oud: a.sinds === "langer" ? 1 : a.sinds === "week" ? 0.5 : 0,
    onderVloer: a.nat.includes("isolatie") && !kelder && fase === "schade",
    nat: a.nat,
    schimmel: a.schimmel,
    roet: a.oorzaak === "bluswater",
    // Bluswater komt van boven: binnen druppelt het nog uit het plafond.
    // Is een hogere verdieping ook nat, dan komt het water hier van boven: het druppelt door het plafond.
    druppels: !geenWater && (a.oorzaak === "dak" || a.oorzaak === "bluswater" || natte.includes("plafond") || a.plekken.some((p) => plekVerdieping(p, lagen) > verd)),
    plas: !geenWater,
    // Een overstroming begint met een wolkbreuk: zo hard dat de straat volloopt.
    regen: (a.oorzaak === "dak" && fase !== "klaar" && scherm < 2 && !geenWater) || (a.oorzaak === "overstroming" && fase === "oorzaak" && !gezakt),
    vloed: a.oorzaak === "overstroming" && fase === "oorzaak" && !gezakt,
    brand: a.oorzaak === "bluswater" && fase === "oorzaak" && !binnen,
    leiding: leiding && { ...leiding, spuit: schade && !geenWater },
    dakGat,
    instroom: deur && schade && !gezakt ? { x: (deur.van + deur.tot) / 2, z: deur.vast, as: deur.as, b: Math.abs(deur.tot - deur.van) } : null,
    brandRaam,
    brandBoven: brandRaam ? wsBrandBoven(ramen, brandRaam, lagen) : null,
  };
}

/**
 * Het droogpakket dat de film neerzet, op de open verdieping en in de kamers die het water
 * bereikte. Geen prijsberekening: wat er geleverd wordt, bepaalt de technieker ter plaatse.
 */
export function wsToestellen(beeld: WsBeeld, ruimtes: Keuze["ruimtes"] | null, kamers: Kamer[], trappen: Trap[], w: number, l: number): Plaatsing[] {
  if (beeld.open === null) return [];
  const laag = beeld.open === KELDER ? [kelderKamer(w, l)] : kamers.filter((k) => k.verdieping === beeld.open);
  const bereikt = laag.filter((k) => {
    const dx = Math.max(k.x - beeld.bron.x, 0, beeld.bron.x - (k.x + k.w));
    const dz = Math.max(k.z - beeld.bron.z, 0, beeld.bron.z - (k.z + k.l));
    return Math.hypot(dx, dz) < beeld.r * 0.85 && !/gang|hal|trap|berging|toilet|vestiaire/i.test(k.naam);
  });
  const doel = bereikt.length ? bereikt : laag.slice().sort((p, q) => q.w * q.l - p.w * p.l).slice(0, 1);
  const n = Math.max(1, Math.min(doel.length, ruimtes === "1" ? 1 : ruimtes === "4+" ? 4 : 3));
  const items: { k: DeviceKey; q: number }[] = [
    { k: "medium", q: n },
    { k: "axiaal", q: Math.max(1, n) },
  ];
  return plaatsToestellen(items, doel.slice(0, Math.max(n, 1)), trappen.filter((t) => t.verdieping === beeld.open));
}
