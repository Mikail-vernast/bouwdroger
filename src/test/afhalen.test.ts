import { describe, expect, test } from "vitest";
import {
  AFHAAL_WEEKPRIJZEN,
  LANGHUUR_STAFFEL,
  LONG_STAY_DAYS,
  PICKUP_BY_KEY,
  PICKUP_DAYS,
  PICKUP_PRODUCTS,
} from "@/data/afhalen";
import {
  earliestPickupDate,
  isPickupDay,
  langhuurKorting,
  langhuurVoor,
  normalizeDays,
  normalizePickupPayment,
  parseSelection,
  pickupCounts,
  pickupDeviceLines,
  pickupLabel,
  pickupSummary,
  pickupTotals,
  serializeSelection,
  prijsPerDag,
  prijsPerWeek,
  weekprijs,
} from "@/lib/afhalen";
import { DEPOSIT_GROSS, ONLINE_DISCOUNT, VAT_RATE } from "@/lib/booking";
import { afhaalOrder } from "@/lib/orderIntake";
import { parseDeviceLines, serializeDeviceLines } from "@/lib/verhuur";
import { firstFreeDate } from "@/hooks/usePickupAvailability";
import { TARIEVEN } from "@/data/tarieven";

/** Morgen, zodat een test niet op de datumcontrole van vandaag struikelt. */
function tomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

describe("huurperiodes", () => {
  test("korter dan een week verhuren we niet, en de lijst loopt in weken tot acht", () => {
    expect(PICKUP_DAYS).toEqual([7, 14, 21, 28, 35, 42, 49, 56]);
  });

  test("de oude periodes uit een bewaarde link landen op de dichtstbijzijnde", () => {
    // Twee maanden werd acht weken: 60 ligt boven het plafond en moet daarop
    // landen, niet op een stille week. 30 dagen mag nu gewoon 30 dagen zijn.
    expect(normalizeDays(60)).toBe(56);
    expect(normalizeDays(30)).toBe(30);
  });

  test("een vrij aantal dagen blijft staan, binnen één tot acht weken", () => {
    // Sinds 11-12-2026 kiest de klant de einddatum vrij; 3 of 23 dagen mag.
    expect(normalizeDays(3)).toBe(3);
    expect(normalizeDays(23)).toBe(23);
    // De grenzen blijven hard: dit is de allowlist tussen browser en prijs.
    expect(normalizeDays(0)).toBe(1);
    expect(normalizeDays(-5)).toBe(1);
    expect(normalizeDays(999)).toBe(56);
    expect(normalizeDays("zeven")).toBe(7);
  });
});

describe("langhuurkorting vanaf vier weken", () => {
  // De staffel geldt alleen nog voor een toestel zonder weekprijs: een nieuw
  // toestel dat het portaal publiceert vóór het in AFHAAL_WEEKPRIJZEN staat.
  const zonderWeekprijs = { ...PICKUP_BY_KEY.teddh30, key: "nieuw" };
  const lijn = [{ product: zonderWeekprijs, qty: 1 }];
  const dag = zonderWeekprijs.day;

  test("onder vier weken gaat er niets af", () => {
    const summary = pickupSummary(lijn, 21);

    expect(summary.longStay).toBe(0);
    expect(summary.net).toBe(dag * 21);
  });

  test("de staffel loopt van 10% bij vier weken tot 15% bij acht", () => {
    expect(langhuurKorting(21)).toBe(0);
    expect(langhuurKorting(28)).toBe(0.1);
    expect(langhuurKorting(35)).toBe(0.12);
    expect(langhuurKorting(42)).toBe(0.12);
    expect(langhuurKorting(49)).toBe(0.14);
    expect(langhuurKorting(56)).toBe(0.15);
  });

  test("de staffel loopt op, nooit terug", () => {
    // Daalt een trede, dan is een week langer huren ineens goedkoper dan een
    // week korter -- en dan kiest niemand nog de kortere periode.
    const fracties = LANGHUUR_STAFFEL.map(([, f]) => f);
    const dagen = LANGHUUR_STAFFEL.map(([d]) => d);

    expect([...fracties].sort((a, b) => a - b)).toEqual(fracties);
    expect([...dagen].sort((a, b) => a - b)).toEqual(dagen);
  });

  test("vanaf vier weken gaat er 10% af, ook op de btw en het totaal", () => {
    const summary = pickupSummary(lijn, LONG_STAY_DAYS);
    const lijst = dag * LONG_STAY_DAYS;

    expect(summary.listNet).toBe(lijst);
    expect(summary.longStay).toBeCloseTo(lijst * 0.1, 2);
    expect(summary.net).toBeCloseTo(lijst * 0.9, 2);
    expect(summary.gross).toBeCloseTo(lijst * 0.9 * (1 + VAT_RATE), 2);
  });

  test("bij acht weken gaat er 15% af", () => {
    const summary = pickupSummary(lijn, 56);

    expect(summary.longStay).toBeCloseTo(dag * 56 * 0.15, 2);
    expect(summary.net).toBeCloseTo(dag * 56 * 0.85, 2);
  });

  test("de 5% voor online betalen komt bovenop de langhuurkorting", () => {
    const summary = pickupSummary(lijn, 56);
    const totals = pickupTotals(summary.net, "online");

    expect(totals.net).toBeCloseTo(dag * 56 * 0.85 * (1 - ONLINE_DISCOUNT), 2);
  });

  test("langer huren kost nooit minder dan korter huren", () => {
    // De staffel mag het totaal afvlakken, maar niet omkeren: anders betaalt
    // wie zes weken kiest meer dan wie er zeven neemt.
    for (let i = 1; i < PICKUP_DAYS.length; i++) {
      const korter = pickupSummary(lijn, PICKUP_DAYS[i - 1]).net;
      const langer = pickupSummary(lijn, PICKUP_DAYS[i]).net;
      expect(langer).toBeGreaterThan(korter);
    }
  });
});

describe("afhaalcatalogus, één prijs per toestel", () => {
  test("de dagprijs komt uit de gepubliceerde tarieven, niet uit de pagina", () => {
    for (const product of PICKUP_PRODUCTS) {
      const published = TARIEVEN.products[product.key as keyof typeof TARIEVEN.products];
      expect(product.day).toBe(Number(published.day));
    }
  });

  /*
    De sleutel van de pagina ís de sleutel waarmee het depot toewijst
    (`bouwdroger_equipment.product_key`). Zonder die gelijkloop reserveert een
    bezoeker een adsorptiedroger en zoekt het portaal een condensontvochtiger.
  */
  test("elke toestelsoort draagt de sleutel waarmee het depot toewijst", () => {
    for (const product of PICKUP_PRODUCTS) {
      expect(TARIEVEN.products[product.key as keyof typeof TARIEVEN.products]).toBeTruthy();
    }
  });

  /*
    Naast de beschikbaarheidscontrole is het voorraadplafond uit de gepubliceerde
    tarieven de tweede rem: die geldt ook als het portaal even niet antwoordt.
  */
  test("je kunt er niet meer reserveren dan er in het rek staan", () => {
    expect(PICKUP_BY_KEY.revolution.max).toBe(1);
    expect(PICKUP_BY_KEY.teddh20.max).toBe(1);
    // Vier TTK 650 in de vloot, dus het algemene plafond van acht geldt niet.
    expect(PICKUP_BY_KEY.ttk650.max).toBe(4);
    // Tweeëntwintig TTK 170: daar wint het algemene plafond.
    expect(PICKUP_BY_KEY.ttk170.max).toBe(8);
  });

  test("een te grote selectie zakt naar de voorraad, in de URL én op de server", () => {
    expect(parseSelection("revolution:5")[0].qty).toBe(1);
    expect(serializeSelection({ revolution: 5 })).toBe("revolution:1");
    expect(afhaalOrder({ lines: "revolution:5", days: 7 }).summary.units).toBe(1);
  });

  test("elk toestel in de lijst is bestelbaar: eigen sleutel, echte prijs", () => {
    const keys = PICKUP_PRODUCTS.map((p) => p.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const product of PICKUP_PRODUCTS) {
      expect(product.day).toBeGreaterThan(0);
      expect(product.name).not.toBe("");
      expect(product.image).not.toBe("");
    }
  });
});

/*
  Een toestel verschijnt pas op de site als het portaal het publiceert én er
  redactionele tekst voor bestaat. Loopt dat uit elkaar, dan staat er een prijs
  in een lijst waar geen pagina achter zit — of omgekeerd een pagina zonder
  prijs, en die rekent dan met `undefined`.
*/
describe("gamma, tarieven en toestelpagina's lopen gelijk", () => {
  test("elke afhaalbare sleutel heeft een toestelpagina", async () => {
    const { PRODUCTS } = await import("@/data/verhuur");
    for (const product of PICKUP_PRODUCTS) {
      expect(PRODUCTS[product.key], `pagina ontbreekt voor ${product.key}`).toBeDefined();
    }
  });

  test("elke toestelpagina heeft een gepubliceerde dagprijs", async () => {
    const { PRODUCTS, PRODUCT_ORDER } = await import("@/data/verhuur");
    for (const key of PRODUCT_ORDER) {
      expect(PRODUCTS[key].day, `dagprijs ontbreekt voor ${key}`).toBeGreaterThan(0);
    }
  });
});

describe("parseSelection", () => {
  test("leest wat de toestelpagina meestuurt", () => {
    const lines = parseSelection("ttk170:2,ttv4500:1");

    expect(lines).toHaveLength(2);
    expect(lines[0]).toMatchObject({ qty: 2 });
    expect(lines[0].product.key).toBe("ttk170");
  });

  test("laat onbekende sleutels en onzin vallen", () => {
    expect(parseSelection("corov:3,haspel:2")).toEqual([]);
    expect(parseSelection("ttk170:0")).toEqual([]);
    expect(parseSelection("ttk170:-4")).toEqual([]);
    expect(parseSelection("rommel")).toEqual([]);
    expect(parseSelection(null)).toEqual([]);
  });

  test("begrenst het aantal per toestel", () => {
    expect(parseSelection("ttk170:99")[0].qty).toBe(8);
  });

  test("is de tegenhanger van serializeSelection", () => {
    const query = serializeSelection({ ttk350: 2, onbekend: 5, ttv4500: 0 });

    expect(query).toBe("ttk350:2");
    expect(parseSelection(query)[0].product.key).toBe("ttk350");
  });
});

describe("pickupSummary", () => {
  test("rekent dagprijs × aantal × dagen, met btw erbovenop", () => {
    const lines = parseSelection("ttk170:2,ttv4500:1");
    const summary = pickupSummary(lines, 7);
    const net = 63 * 2 + 28;

    expect(summary.units).toBe(3);
    expect(summary.net).toBe(net);
    expect(summary.vat).toBeCloseTo(net * 0.21, 2);
    expect(summary.gross).toBeCloseTo(net * 1.21, 2);
  });
});

describe("order voor het portaal", () => {
  test("telt de toestellen samen op de sleutel waarmee het depot toewijst", () => {
    const lines = parseSelection("ttk170:2,ttk350:1,ttv4500:3,teddh30:1");

    expect(pickupDeviceLines(lines)).toEqual([
      { product_key: "ttk170", qty: 2 },
      { product_key: "ttk350", qty: 1 },
      { product_key: "ttv4500", qty: 3 },
      { product_key: "teddh30", qty: 1 },
    ]);
    expect(pickupCounts(lines)).toEqual({ drogers: 3, ventilatoren: 3, verwarming: 1 });
  });

  /*
    Deze vier vulden vroeger geen enkele regel: ze dragen geen pakketrol, en de
    order kwam dus binnen zonder iets om automatisch toe te wijzen — de planner
    zag "1× droger, nog toe te wijzen" terwijl de klant allang gekozen had.
  */
  test("ook een toestel zonder pakketrol krijgt zijn eigen regel", () => {
    const lines = parseSelection("ttk650:1,revolution:1,radiaal2250:1,teddh20:1");

    expect(pickupDeviceLines(lines)).toEqual([
      { product_key: "ttk650", qty: 1 },
      { product_key: "revolution", qty: 1 },
      { product_key: "radiaal2250", qty: 1 },
      { product_key: "teddh20", qty: 1 },
    ]);
    expect(pickupCounts(lines)).toEqual({ drogers: 2, ventilatoren: 1, verwarming: 1 });
    expect(pickupLabel(lines)).toContain("1× Ultimate");
  });

  test("de regels overleven de reis door de Stripe-metadata", () => {
    const lines = pickupDeviceLines(parseSelection("revolution:1,ttv4500:2"));
    const raw = serializeDeviceLines(lines);

    expect(raw).toBe("p:revolution:1,p:ttv4500:2");
    expect(parseDeviceLines(raw)).toEqual(lines);
    // Een pakketregel blijft schrijven zoals ze altijd deed.
    expect(serializeDeviceLines([{ device_key: "small", qty: 2 }])).toBe("small:2");
    expect(parseDeviceLines("small:2,onzin:1,p:revolution:1")).toEqual([
      { device_key: "small", qty: 2 },
      { product_key: "revolution", qty: 1 },
    ]);
  });
});

/*
  Van de adsorptiedroger hebben we er één. Staat die op de gekozen dag al uit,
  dan moet de pagina dat zeggen én een dag voorstellen die wél kan — voorheen
  bleef "Direct beschikbaar" staan en volgde de weigering pas bij het afrekenen.
*/
describe("eerstvolgende vrije afhaaldatum", () => {
  const bezet = ["2026-08-12", "2026-08-13", "2026-08-14"];

  test("houdt de gekozen datum als die vrij is", () => {
    expect(firstFreeDate("2026-08-20", bezet, 60)).toBe("2026-08-20");
  });

  /* 15 augustus 2026 is een zaterdag: het magazijn is dicht, dus de eerste dag
     die de klant ook écht kan aanklikken is maandag de 17e. */
  test("springt naar de eerste werkdag na de bezette reeks", () => {
    expect(firstFreeDate("2026-08-12", bezet, 60)).toBe("2026-08-17");
  });

  test("geeft niets terug wanneer de hele horizon vol zit", () => {
    const alles = Array.from({ length: 8 }, (_, i) => `2026-08-${String(12 + i).padStart(2, "0")}`);
    expect(firstFreeDate("2026-08-12", alles, 5)).toBeNull();
  });
});

describe("weekprijzen bij afhalen", () => {
  test("de Boost kost de weekprijs uit de tabel, excl. btw", () => {
    expect(weekprijs("ttk170", 7)).toBe(63);
    expect(weekprijs("ttk170", 14)).toBe(126);
    expect(weekprijs("ttk170", 21)).toBe(189);
    expect(weekprijs("ttk170", 28)).toBe(252);
  });

  /*
    Sinds 22-12-2026 is elke week dezelfde dagprijs: de catalogus toonde anders
    het weektarief van week 1 (Boost 12) naast het dagtarief van 9 euro waarmee
    bouwdrogerservice.be adverteert.
  */
  test("elke huurduur rekent dezelfde dagprijs", () => {
    for (const [key, dag] of Object.entries({ ttk170: 9, ttk350: 12, ttk650: 16, revolution: 25, ttv4500: 4, radiaal2250: 5 })) {
      for (const dagen of [7, 14, 21, 28, 56]) {
        expect(weekprijs(key, dagen)).toBe(dag * dagen);
      }
    }
  });

  test("na vier weken komt er per week een kwart van de vierwekenprijs bij", () => {
    expect(weekprijs("ttk170", 35)).toBe(315);
    expect(weekprijs("ttk170", 56)).toBe(504);
    expect(weekprijs("ttv4500", 35)).toBe(140);
  });

  /*
    De catalogus toont sinds 15-12-2026 een dagprijs. Die moet de weekprijs
    gedeeld door zeven zijn: `weekprijs(key, 1)` geeft terecht een volle week
    terug (minder verhuren we niet) en zou als dagprijs zeven keer te duur
    staan.
  */
  test("de dagprijs van de catalogus is een zevende van de weekprijs", () => {
    expect(prijsPerDag("ttk170")).toBe(9);
    expect(prijsPerDag("ttk350")).toBe(12);
    expect(prijsPerDag("ttk170")! * 7).toBe(prijsPerWeek(PICKUP_BY_KEY.ttk170));
  });

  test("op een weekprijs gaat geen langhuurkorting meer af: die zit er al in", () => {
    const summary = pickupSummary(parseSelection("ttk170:1"), 28);

    expect(summary.longStay).toBe(0);
    expect(summary.net).toBe(252);
    expect(summary.gross).toBeCloseTo(252 * 1.21, 2);
    expect(langhuurVoor(parseSelection("ttk170:1"), 28)).toBe(0);
  });

  test("in een gemengde wagen gaat de staffel alleen van de toestellen zonder weekprijs", () => {
    const nieuw = { ...PICKUP_BY_KEY.teddh30, key: "nieuw" };
    const summary = pickupSummary([...parseSelection("ttk170:1"), { product: nieuw, qty: 1 }], 28);
    const kachel = nieuw.day * 28;

    expect(summary.listNet).toBeCloseTo(252 + kachel, 2);
    expect(summary.longStay).toBeCloseTo(kachel * 0.1, 2);
  });

  test("losse dagen na volle weken tellen aan het dagtarief van de volgende week", () => {
    // 15 dagen: 2 weken (126) + 1 dag aan 189 / 21 = 9.
    expect(weekprijs("ttk170", 15)).toBe(135);
    expect(weekprijs("ttk350", 15)).toBe(168 + 12);
  });

  test("losse dagen kosten nooit meer dan de volgende volle week", () => {
    expect(weekprijs("ttk170", 20)).toBe(180);
    for (const key of Object.keys(AFHAAL_WEEKPRIJZEN)) {
      for (let d = 8; d <= 56; d++) {
        expect(weekprijs(key, d)!).toBeLessThanOrEqual(weekprijs(key, Math.ceil(d / 7) * 7)!);
        expect(weekprijs(key, d)!).toBeGreaterThanOrEqual(weekprijs(key, d - 1)!);
      }
    }
  });

  test("korter dan een week kost een week", () => {
    expect(weekprijs("ttk170", 3)).toBe(63);
  });

  test("een onbekend toestel heeft geen weekprijs", () => {
    expect(weekprijs("nieuw", 7)).toBeNull();
  });

  test("elk afhaalbaar toestel heeft een weekprijs", () => {
    for (const p of PICKUP_PRODUCTS) expect(weekprijs(p.key, 7), p.key).not.toBeNull();
  });

  test("langer huren kost nooit minder dan korter huren, ook met weekprijzen", () => {
    for (const key of Object.keys(AFHAAL_WEEKPRIJZEN)) {
      for (let i = 1; i < PICKUP_DAYS.length; i++) {
        expect(weekprijs(key, PICKUP_DAYS[i])!).toBeGreaterThan(weekprijs(key, PICKUP_DAYS[i - 1])!);
      }
    }
  });
});

describe("afhaalOrder, de server bepaalt het bedrag", () => {
  const base = {
    lines: "ttk170:2",
    days: 7,
    date: tomorrow(),
    slot: "10:00 – 12:00",
    name: "Jan Peeters",
    email: "jan@voorbeeld.be",
    phone: "0470 12 34 56",
    address: "Dorpsstraat 1, 2630 Aartselaar",
  };

  test("negeert een totaal dat de bezoeker meestuurt", () => {
    const order = afhaalOrder({ ...base, total_price: 1, prijs: 0 });

    expect(order.summary.net).toBe(63 * 2);
    expect(order).not.toHaveProperty("total_price");
  });

  test("kapt een huurperiode buiten de grenzen af", () => {
    // Vrij te kiezen, maar niet buiten één tot acht weken: 999 dagen is geen
    // reservatie maar een toestel dat uit de vloot verdwijnt.
    expect(afhaalOrder({ ...base, days: 999 }).days).toBe(56);
    expect(afhaalOrder({ ...base, days: 0 }).days).toBe(1);
    expect(afhaalOrder({ ...base, days: 23 }).days).toBe(23);
  });

  test("weigert vandaag: een afhaling vraagt 24 uur voorbereiding", () => {
    const vandaag = new Date().toISOString().slice(0, 10);

    expect(afhaalOrder({ ...base, date: vandaag }).date).toBeNull();
    expect(afhaalOrder({ ...base, date: earliestPickupDate() }).date).toBe(earliestPickupDate());
  });

  test("weigert een zaterdag of zondag: dan staat er niemand in het magazijn", () => {
    // 14 en 15 november 2026 zijn een zaterdag en een zondag, 16 een maandag.
    // Vaste datums en geen "de eerstvolgende zaterdag": zo zegt de test ook
    // wát ze test wanneer ze ooit faalt.
    expect(isPickupDay(new Date("2026-11-14T00:00:00"))).toBe(false);
    expect(isPickupDay(new Date("2026-11-15T00:00:00"))).toBe(false);
    expect(isPickupDay(new Date("2026-11-16T00:00:00"))).toBe(true);
  });

  test("de eerste afhaaldag slaat het weekend over", () => {
    // Vrijdag: morgen is zaterdag, dus de eerste afhaaldag is maandag.
    expect(earliestPickupDate(new Date("2026-11-13T09:00:00"))).toBe("2026-11-16");
    // Zaterdag en zondag landen op diezelfde maandag.
    expect(earliestPickupDate(new Date("2026-11-14T09:00:00"))).toBe("2026-11-16");
    expect(earliestPickupDate(new Date("2026-11-15T09:00:00"))).toBe("2026-11-16");
    // Doordeweeks is het gewoon morgen.
    expect(earliestPickupDate(new Date("2026-11-16T09:00:00"))).toBe("2026-11-17");
  });

  test("weigert een afhaalmoment dat niet bestaat", () => {
    expect(afhaalOrder({ ...base, slot: "03:00 – 04:00" }).slot).toBe("08:00 – 10:00");
  });

  test("weigert een datum in het verleden", () => {
    expect(afhaalOrder({ ...base, date: "2020-01-01" }).date).toBeNull();
    expect(afhaalOrder({ ...base, date: "morgen" }).date).toBeNull();
  });

  test("splitst de naam en houdt het klanttype bij de twee toegestane waarden", () => {
    const order = afhaalOrder({ ...base, name: "Jan Van den Broeck", customer_type: "admin" });

    expect(order.firstName).toBe("Jan");
    expect(order.lastName).toBe("Van den Broeck");
    expect(order.customerType).toBe("particulier");
    expect(afhaalOrder({ ...base, customer_type: "zakelijk" }).customerType).toBe("zakelijk");
  });

  test("kapt een onwaarschijnlijk grote bestelling af", () => {
    const order = afhaalOrder({
      ...base,
      lines: "ttk170:8,ttk350:8,ttk650:8,ttv4500:8",
    });

    expect(order.summary.units).toBe(20);
  });
});

/*
  De tweede betaalwijze bij een afhaling was "factuur na de huurperiode": de
  bezoeker liet toestellen klaarzetten zonder één euro vooruit. Nu geldt
  dezelfde orderbevestiging als bij een pakket, met het saldo bij de afhaling.
*/
describe("afhalen, voorschot en saldo", () => {
  const net = 100;

  test("volledig online betalen geeft de korting en laat niets openstaan", () => {
    const totals = pickupTotals(net, "online");

    expect(totals.discount).toBe(net * ONLINE_DISCOUNT);
    expect(totals.net).toBe(net - net * ONLINE_DISCOUNT);
    expect(totals.gross).toBe(Math.round(totals.net * (1 + VAT_RATE) * 100) / 100);
    expect(totals.payableGross).toBe(totals.gross);
    expect(totals.balance).toBe(0);
  });

  test("het voorschot is een vast brutobedrag, zonder korting, met saldo erna", () => {
    const totals = pickupTotals(net, "afhaling");

    expect(totals.discount).toBe(0);
    expect(totals.net).toBe(net);
    expect(totals.payableGross).toBe(DEPOSIT_GROSS);
    expect(totals.balance).toBe(Math.round((totals.gross - DEPOSIT_GROSS) * 100) / 100);
    // Wat de saldopagina int plus wat er nu binnenkomt, is het volledige bedrag.
    expect(Math.round((totals.payableGross + totals.balance) * 100) / 100).toBe(totals.gross);
  });

  /*
    Eén toestel voor één dag kan goedkoper zijn dan het voorschot. Rekende de
    pagina dan toch € 50 af, dan stond er een negatief saldo open dat niemand
    kan innen.
  */
  test("een reservatie onder het voorschot wordt gewoon volledig afgerekend", () => {
    const totals = pickupTotals(10, "afhaling");

    expect(totals.payableGross).toBe(totals.gross);
    expect(totals.balance).toBe(0);
  });

  test("een onbekende betaalwijze valt terug op vooruitbetalen", () => {
    expect(normalizePickupPayment("gratis")).toBe("online");
    expect(normalizePickupPayment(undefined)).toBe("online");
    expect(normalizePickupPayment("afhaling")).toBe("afhaling");
  });
});
