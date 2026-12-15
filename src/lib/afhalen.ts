/**
 * Rekenwerk van een afhaalreservatie — losse toestellen, zelf ophalen.
 *
 * Zowel de afhaalpagina als `api/order.ts` rekenen hiermee, om dezelfde reden
 * als bij een pakket: het bedrag op het scherm en het bedrag dat het portaal
 * noteert moeten per definitie hetzelfde zijn, en de server mag geen totaal
 * geloven dat de browser meestuurt.
 *
 * De selectie reist als één compacte string (`"ttk170:2,ttv4500:1"`) — door de
 * URL van de toestelpagina naar de afhaalpagina, en van daar in de request.
 * Onbekende sleutels vallen overal stil weg.
 */
import {
  AFHAAL_WEEKPRIJZEN,
  LANGHUUR_STAFFEL,
  MAX_PER_PRODUCT,
  PICKUP_BY_KEY,
  PICKUP_DAYS,
  PICKUP_SLOTS,
  type PickupProduct,
} from "../data/afhalen.js";
import { DEPOSIT_GROSS, ONLINE_DISCOUNT } from "./booking.js";
import { EXTRAS, PUMP } from "../data/verhuur.js";
import { transportTarief, zoneVoor, type Leverzone } from "./levering.js";
import { addDays, isoDate, type DeviceLine } from "./verhuur.js";

/** Btw-tarief op verhuur in België; gelijk aan `booking.ts`. */
export const VAT_RATE = 0.21;

export interface PickupLine {
  product: PickupProduct;
  qty: number;
}

/** `"ttk170:2,ttv4500:1"` → regels. Onbekend of onzinnig valt weg. */
export function parseSelection(raw: string | null | undefined): PickupLine[] {
  if (!raw) return [];
  const seen = new Map<string, number>();
  for (const part of String(raw).split(",")) {
    const [key, count] = part.split(":");
    const product = PICKUP_BY_KEY[(key ?? "").trim()];
    const qty = Math.floor(Number(count));
    if (!product || !Number.isFinite(qty) || qty <= 0) continue;
    // Het plafond komt van het toestel zelf: onze vloot, afgetopt op het
    // algemene maximum. Van de Revolution hebben we er één — dan is één
    // ook het hoogste dat de server aanvaardt, wat de URL ook beweert.
    const total = Math.min(product.max, (seen.get(product.key) ?? 0) + qty);
    seen.set(product.key, total);
  }
  return [...seen]
    .filter(([, qty]) => qty > 0)
    .map(([key, qty]) => ({ product: PICKUP_BY_KEY[key], qty }));
}

/** Tegenhanger van `parseSelection`, voor de URL en de request. */
export function serializeSelection(quantities: Record<string, number>): string {
  return Object.entries(quantities)
    .filter(([key, qty]) => PICKUP_BY_KEY[key] && qty > 0)
    .map(([key, qty]) => `${key}:${Math.min(PICKUP_BY_KEY[key].max, Math.floor(qty))}`)
    .filter((part) => !part.endsWith(":0"))
    .join(",");
}

/**
 * De periodes die de lijst tot 11-2026 droeg, met wat ze nu worden.
 *
 * Toen liep ze op 3, 7, 14, 30 en 60 dagen, nu in hele weken. Een link in een
 * mailbox of een tabblad dat al openstond draagt dus een getal dat er niet meer
 * in staat, en viel daarmee terug op één week: wie twee maanden had gekozen,
 * kwam op de afhaalpagina met zeven dagen terecht en zag een bedrag dat niet
 * klopte met wat hij net had afgesproken. Deze drie worden daarom vertaald naar
 * de dichtstbijzijnde periode die wél bestaat.
 *
 * Een vaste lijst en geen "rond af naar de eerstvolgende": dan koopt `days=999`
 * stilzwijgend acht weken, en dat is geen keuze die iemand gemaakt heeft.
 */
/*
  Periodes uit oude bewaarde links. Alleen die boven het plafond staan er nog
  in: 3 dagen was ooit een vaste keuze die op een week uitkwam, maar sinds de
  klant zelf kiest is 3 dagen gewoon 3 dagen, en die stilletjes verdubbelen zou
  hem meer laten betalen dan hij aanklikte.
*/
const OUDE_PERIODES: Record<number, number> = { 60: 56 };

/**
 * Het langst dat iemand online kan reserveren: acht weken, de bovenste trede
 * van `PICKUP_PERIODS`. Langer kan, maar dan hoort er een gesprek bij -- wij
 * moeten weten of dat toestel zo lang uit de vloot mag.
 */
export const MAX_PICKUP_DAYS = 56;

/**
 * Een vrij aantal dagen, begrensd op één tot acht weken.
 *
 * Tot 11-12-2026 viel alles wat niet exact een hele week was terug op zeven
 * dagen. De klant kon dus niet kiezen: wie na drie weken nog twee dagen
 * nodig had, moest een vierde week nemen. `pickupSummary` rekent al per dag
 * (`product.day * qty * days`) en de langhuurstaffel gaat op het aantal
 * dagen, dus de prijs volgt vanzelf -- er was geen rekenkundige reden voor
 * die afronding, alleen de agenda die enkel weken aanbood.
 *
 * De grenzen blijven wel hard: dit is de allowlist tussen de browser en de
 * prijs, en een afzender mag er geen nul, geen half jaar en geen halve dag
 * doorkrijgen.
 */
export function normalizeDays(raw: unknown): number {
  const days = Math.floor(Number(raw));
  if (!Number.isFinite(days)) return 7;
  const oud = OUDE_PERIODES[days];
  if (oud !== undefined) return oud;
  if (days < 1) return 1;
  if (days > MAX_PICKUP_DAYS) return MAX_PICKUP_DAYS;
  return days;
}

/**
 * De vroegste dag waarop iemand kan afhalen: morgen.
 *
 * Een afhaling vraagt dat het toestel klaarstaat -- uit het rek gehaald,
 * nagekeken, slang en handleiding erbij. Wie om 16.50 u reserveerde voor
 * dezelfde dag, stond tien minuten later voor een deur waar niets klaarstond.
 * Vierentwintig uur ertussen is de ondergrens, en die geldt op beide kanten:
 * de kalender én `pickupDate` in `orderIntake.ts`, want een datumkiezer in de
 * browser is geen controle.
 */
export const PICKUP_LEAD_DAYS = 1;

/**
 * Staat er iemand in het magazijn op deze dag?
 *
 * Boomsesteenweg is open van maandag tot vrijdag, 08:00--17:00; dat staat zo
 * op elke toestelpagina en in de FAQ. De browserkalender liet zaterdag en
 * zondag gewoon kiezen, en de server nam ze aan -- met een bevestiging voor
 * een dag waarop de poort dicht is.
 */
export function isPickupDay(d: Date): boolean {
  const dag = d.getDay();
  return dag !== 0 && dag !== 6;
}

/**
 * De eerste werkdag vanaf `PICKUP_LEAD_DAYS` na vandaag, als `YYYY-MM-DD`.
 * Valt die op een zaterdag, dan schuift hij door naar maandag.
 */
export function earliestPickupDate(today: Date = new Date()): string {
  let d = addDays(today, PICKUP_LEAD_DAYS);
  while (!isPickupDay(d)) d = addDays(d, 1);
  return isoDate(d);
}

/** Een afhaalmoment uit de lijst; al de rest valt terug op het eerste blok. */
export function normalizeSlot(raw: unknown): string {
  const slot = String(raw ?? "").trim();
  return PICKUP_SLOTS.includes(slot) ? slot : PICKUP_SLOTS[1];
}

/**
 * De extra's bij een afhaal- of leverorder, zoals de klant ze aanvinkt.
 *
 * Vochtmeting voor en na staat er niet bij: die zit altijd in de huur en is
 * dus geen keuze. De bedragen komen uit het portaal (`EXTRAS`, `PUMP`), nooit
 * uit deze code -- zie de prijsregel in CLAUDE.md.
 */
export interface PickupExtras {
  /** Condenspompen; één per bouwdroger is de gewone keuze. */
  pumps: number;
  /** Sleutels uit `EXTRAS`: "rapport", "stroom". */
  keuzes: string[];
}

export const LEGE_EXTRAS: PickupExtras = { pumps: 0, keuzes: [] };

/** Eén regel extra op de rekening, zoals ze op het scherm en in de mail staat. */
export interface PickupExtraRegel {
  k: string;
  label: string;
  net: number;
}

export interface PickupSummary {
  lines: PickupLine[];
  /** Aantal toestellen samen. */
  units: number;
  /** Huurprijs excl. btw, vóór de langhuurkorting. */
  listNet: number;
  /** Langhuurkorting excl. btw; nul onder vier weken. */
  longStay: number;
  /** De aangevinkte extra's, uitgerekend. */
  extras: PickupExtraRegel[];
  /** De extra's samen, excl. btw. */
  extrasNet: number;
  /** Huur na langhuurkorting plus de extra's, excl. btw. */
  net: number;
  vat: number;
  /** Wat de klant uiteindelijk gefactureerd krijgt. */
  gross: number;
}

/**
 * Hoeveel condenspompen er hoogstens zinvol zijn: één per bouwdroger. Een
 * ventilator of een kachel vangt geen condenswater op.
 */
export function maxPumps(lines: PickupLine[]): number {
  return lines.reduce((sum, l) => sum + (l.product.kind === "droger" ? l.qty : 0), 0);
}

/**
 * De extra's uitgerekend voor deze periode.
 *
 * De langhuurkorting gaat er niet over: die is een staffel op de huur van de
 * toestellen. De onlinekorting wél, net als op de huur -- enkel het transport
 * valt erbuiten (`pickupTotals`).
 */
export function pickupExtraRegels(extras: PickupExtras, lines: PickupLine[], days: number): PickupExtraRegel[] {
  const uit: PickupExtraRegel[] = [];
  const pumps = Math.max(0, Math.min(Math.floor(extras.pumps) || 0, maxPumps(lines)));
  if (pumps > 0) {
    uit.push({
      k: "pomp",
      label: `${pumps}× automatische waterafvoer · ${days} ${days === 1 ? "dag" : "dagen"}`,
      net: round(pumps * PUMP.price * days),
    });
  }
  for (const x of EXTRAS) {
    if (!extras.keuzes.includes(x.k)) continue;
    // `perWeek` rekent per begonnen week: een huur van tien dagen heeft twee
    // weken een werfstroomkast nodig, geen anderhalve.
    const weken = Math.ceil(days / 7);
    uit.push({
      k: x.k,
      label: x.perWeek ? `${x.name} · ${weken} ${weken === 1 ? "week" : "weken"}` : x.name,
      net: round(x.perWeek ? x.price * weken : x.price),
    });
  }
  return uit;
}

/** Alleen de sleutels die het portaal kent; de rest valt stil weg. */
export function normalizeExtras(raw: unknown): PickupExtras {
  const o = (raw ?? {}) as { pumps?: unknown; keuzes?: unknown };
  const pumps = Math.floor(Number(o.pumps));
  const keuzes = Array.isArray(o.keuzes) ? o.keuzes.map(String) : [];
  return {
    pumps: Number.isFinite(pumps) && pumps > 0 ? Math.min(pumps, 99) : 0,
    keuzes: EXTRAS.filter((x) => keuzes.includes(x.k)).map((x) => x.k),
  };
}

function round(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Welke trede van {@link LANGHUUR_STAFFEL} deze periode haalt, als fractie.
 * Nul onder de eerste trede.
 *
 * Staat hier en niet in de pagina: `api/afhaal-checkout.ts` rekent het bedrag
 * server-side opnieuw uit, en een korting die alleen in de browser bestaat
 * verdwijnt dan stilzwijgend bij het afrekenen.
 */
export function langhuurKorting(days: number): number {
  let fractie = 0;
  // De staffel loopt oplopend, dus de laatste trede die gehaald wordt, wint.
  for (const [dagen, f] of LANGHUUR_STAFFEL) if (days >= dagen) fractie = f;
  return fractie;
}

/** De langhuurkorting in euro op een huurprijs excl. btw. */
export function longStayDiscount(net: number, days: number): number {
  return round(net * langhuurKorting(days));
}

/** Heeft dit toestel een vaste weekprijs bij afhalen? */
export function heeftWeekprijs(key: string): boolean {
  return key in AFHAAL_WEEKPRIJZEN;
}

/** De prijs voor een aantal volle weken; boven vier komt er per week een kwart van vier bij. */
function volleWeken(tabel: readonly number[], weken: number): number {
  if (weken <= tabel.length) return tabel[weken - 1];
  const vier = tabel[tabel.length - 1];
  return round(vier + (weken - tabel.length) * (vier / tabel.length));
}

/**
 * De huurprijs van één toestel voor een aantal dagen, excl. btw, of `null`
 * zonder weekprijs.
 *
 * Volle weken aan de weekprijs; losse dagen daarna aan het dagtarief van de
 * week waarin ze vallen. 15 dagen Boost = 2 weken (€ 154) + 1 dag aan het
 * tarief van 3 weken (€ 210 / 21 = € 10) = € 164. Nooit meer dan de volgende
 * volle week: 20 dagen zou anders € 214 kosten, duurder dan 3 weken (€ 210).
 * Minder dan een week verhuren we niet: dat kost een week.
 */
export function weekprijs(key: string, days: number): number | null {
  const tabel = AFHAAL_WEEKPRIJZEN[key];
  if (!tabel) return null;
  const dagen = Math.max(7, Math.round(days));
  const weken = Math.floor(dagen / 7);
  const rest = dagen - weken * 7;
  if (rest === 0) return volleWeken(tabel, weken);
  const volgende = volleWeken(tabel, weken + 1);
  const dagtarief = volgende / ((weken + 1) * 7);
  return round(Math.min(volleWeken(tabel, weken) + rest * dagtarief, volgende));
}

/**
 * Wat één regel kost vóór de langhuurkorting, excl. btw. Met weekprijs is dat
 * meteen het eindbedrag; zonder valt de staffel er in `pickupSummary` nog af.
 */
export function lijnPrijs(line: PickupLine, days: number): number {
  const vast = weekprijs(line.product.key, days);
  return round((vast ?? line.product.day * days) * line.qty);
}

/**
 * Langhuurkorting in procenten voor wat er in de wagen ligt: nul als alles een
 * weekprijs heeft. Anders stond "−10%" bij vier weken terwijl er op die
 * toestellen niets meer van afging.
 */
export function langhuurVoor(lines: PickupLine[], days: number): number {
  return lines.some((l) => !heeftWeekprijs(l.product.key)) ? langhuurKorting(days) : 0;
}

/** De weekprijs van één toestel, excl. btw. */
export function prijsPerWeek(product: PickupProduct): number {
  return lijnPrijs({ product, qty: 1 }, 7);
}

/**
 * De dagprijs van een los toestel bij de kortste huurperiode, excl. btw:
 * wat de catalogus en de publieke tarieflijst tonen. `null` zonder weekprijs.
 *
 * De weekprijs gedeeld door zeven, en niet `weekprijs(key, 1)`: minder dan
 * een week verhuren we niet, dus die functie geeft terecht de volle week
 * terug -- als dagprijs zou dat zeven keer te veel zijn. En niet de dagprijs
 * uit het portaal: dat is de ondergrens van de staffel (het tarief bij vier
 * weken), dus als dagprijs op een pagina werd het een "vanaf"-bedrag dat bij
 * het afrekenen hoger uitviel.
 *
 * De weekprijzen zijn met opzet een veelvoud van zeven (Boost 84 = 7 x 12),
 * dus dit valt op ronde bedragen uit.
 */
export function prijsPerDag(key: string): number | null {
  const week = weekprijs(key, 7);
  return week === null ? null : round(week / 7);
}

export function pickupSummary(
  lines: PickupLine[],
  days: number,
  extras: PickupExtras = LEGE_EXTRAS,
): PickupSummary {
  const listNet = round(lines.reduce((sum, l) => sum + lijnPrijs(l, days), 0));
  // De staffel alleen op toestellen zonder weekprijs: die zit al in de weekprijs.
  const dagNet = round(
    lines.filter((l) => !heeftWeekprijs(l.product.key)).reduce((sum, l) => sum + lijnPrijs(l, days), 0),
  );
  const longStay = longStayDiscount(dagNet, days);
  const regels = pickupExtraRegels(extras, lines, days);
  const extrasNet = round(regels.reduce((sum, r) => sum + r.net, 0));
  const net = round(listNet - longStay + extrasNet);
  const vat = round(net * VAT_RATE);
  return {
    lines,
    units: lines.reduce((sum, l) => sum + l.qty, 0),
    listNet,
    longStay,
    extras: regels,
    extrasNet,
    net,
    vat,
    gross: round(net + vat),
  };
}

/**
 * Betalen bij een afhaling: alles vooraf met korting, of de orderbevestiging nu
 * en de rest wanneer de klant de toestellen komt halen.
 *
 * Dat tweede was hier lang "factuur na de huurperiode": reserveren zonder één
 * euro vooruit. Een afhaalreservatie legt echte toestellen apart voor iemand
 * die we niet gezien hebben, en wie niet kwam opdagen kostte ons een dag huur
 * van elk toestel dat klaarstond. Nu geldt dezelfde regel als bij een pakket —
 * eenzelfde vaste orderbevestiging, saldo bij de afhaling.
 */
export type PickupPayment = "online" | "afhaling";

/** Een keuze uit de request; al de rest valt terug op vooruitbetalen. */
export function normalizePickupPayment(raw: unknown): PickupPayment {
  return raw === "afhaling" ? "afhaling" : "online";
}

export interface PickupTotals {
  /** Korting bij volledig online betalen, excl. btw; nul bij een voorschot. */
  discount: number;
  /** Huurprijs na korting, excl. btw. */
  net: number;
  /** Btw over `net`. */
  vat: number;
  /** Wat de reservatie in totaal kost, incl. btw. */
  gross: number;
  /** Wat er nú door Stripe gaat, incl. btw. */
  payableGross: number;
  /** Wat er bij de afhaling nog te betalen valt, incl. btw. */
  balance: number;
}

/**
 * De bedragen van één afhaalreservatie. Zowel de afhaalpagina als
 * `api/afhaal-checkout.ts` rekenen hiermee, zodat het bedrag op de knop en het
 * bedrag bij Stripe per definitie hetzelfde zijn.
 *
 * Het voorschot is een vast brutobedrag, net als bij een pakket: bij elke
 * reservatie staat er dezelfde € 50 op de knop, niet een percentage. Is de huur
 * goedkoper dan het voorschot, dan betaalt de klant gewoon het volledige bedrag
 * — een saldo dat negatief staat kan de saldopagina niet innen.
 *
 * `gratis` is de afhaling waarbij de klant aan de balie betaalt: dan staat er
 * niets vooruit. Er rijdt niemand, dus er is ook geen rit die voorgefinancierd
 * moet worden; bij een levering blijft het voorschot wél staan. Een sessie van
 * € 0 bestaat niet bij Stripe, dus die weg loopt via `api/order.ts` -- zie
 * `AfhaalBoekingPage`.
 */
export function pickupTotals(
  netBeforeDiscount: number,
  payment: PickupPayment,
  transport = 0,
  gratis = false,
): PickupTotals {
  // De korting gaat niet over het transport, net als bij een pakket
  // (`onlineKorting` in booking.ts): rijden kost hetzelfde, hoe er ook betaald wordt.
  const discount = payment === "online" ? round(netBeforeDiscount * ONLINE_DISCOUNT) : 0;
  const net = round(netBeforeDiscount - discount + transport);
  const vat = round(net * VAT_RATE);
  const gross = round(net + vat);
  const payableGross =
    payment === "online" ? gross : gratis ? 0 : Math.min(DEPOSIT_GROSS, gross);
  return { discount, net, vat, gross, payableGross, balance: round(gross - payableGross) };
}

/**
 * De toestellen zoals het depot ze kent — één regel per gekozen product.
 *
 * Bewust op `product_key` en niet op de pakketrol: wie hier een adsorptiedroger
 * of de kachel van 20 kW kiest, heeft die pagina gezien en verwacht dat toestel.
 * Op de rol toewijzen zou een condensontvochtiger of de kachel van 30 kW mogen
 * sturen. Toestellen zonder rol (adsorptiedroger, radiaal, TTK 650) vielen hier
 * vroeger helemaal weg — dan bleef er niets over om automatisch toe te wijzen,
 * en telde de reservatie ook niet mee voor de beschikbaarheid.
 */
export function pickupDeviceLines(lines: PickupLine[]): DeviceLine[] {
  const out = new Map<string, DeviceLine>();
  for (const line of lines) {
    const existing = out.get(line.product.key);
    if (existing) existing.qty += line.qty;
    else out.set(line.product.key, { product_key: line.product.key, qty: line.qty });
  }
  return [...out.values()];
}

/** De aantallen zoals het portaal ze per order toont. */
export function pickupCounts(lines: PickupLine[]): {
  drogers: number;
  ventilatoren: number;
  verwarming: number;
} {
  const counts = { drogers: 0, ventilatoren: 0, verwarming: 0 };
  for (const line of lines) {
    if (line.product.kind === "droger") counts.drogers += line.qty;
    else if (line.product.kind === "ventilator") counts.ventilatoren += line.qty;
    else counts.verwarming += line.qty;
  }
  return counts;
}

/** "2× TTK 170 S + 1× TTV 4500" — voor de werklijst en de bevestigingsmail. */
export function pickupLabel(lines: PickupLine[]): string {
  return lines.map((l) => `${l.qty}× ${l.product.short}`).join(" + ");
}

/**
 * Hoe de klant aan zijn machines komt. De webshop heette eerst "afhalen" en
 * kende alleen het magazijn; sinds 12-2026 heet hij "Machines huren" en vraagt
 * hij dit als eerste. `""` = nog niet gekozen.
 */
export type Wijze = "afhalen" | "leveren";

export function normalizeWijze(raw: unknown): Wijze {
  return raw === "leveren" ? "leveren" : "afhalen";
}

/**
 * Wat het rijden kost om losse machines te leveren én na de huur op te halen,
 * in de thuiszone (tot 50 km), excl. btw.
 *
 * De zonetarieven in `data/levering.ts` dekken alleen wat een rit méér kost dan
 * de thuiszone, want bij een pakket zit die € 146 al in de huurprijs (zie de
 * berekening bovenaan dat bestand). Een losse machine draagt hem niet: daar is
 * de huur enkel de dagprijs. Zonder deze basis zou één droger tot 50 km gratis
 * heen en terug gereden worden.
 */
export const LOSSE_LEVERING_BASIS = 146;

export interface LosseLevering {
  zone: Leverzone | null;
  /** Transport excl. btw; `null` = geen vast tarief (onbekende postcode of boven 200 km). */
  transport: number | null;
}

/**
 * Transport voor losse machines naar deze postcode: de basis plus het
 * zonetarief. Browser en `api/afhaal-checkout.ts` rekenen allebei hiermee.
 */
export function losseLevering(land: unknown, postcode: unknown): LosseLevering {
  const zone = zoneVoor(land, postcode);
  if (!zone) return { zone: null, transport: null };
  const tarief = transportTarief(zone.zone);
  return { zone, transport: tarief === null ? null : round(LOSSE_LEVERING_BASIS + tarief) };
}
