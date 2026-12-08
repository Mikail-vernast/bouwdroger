import { describe, expect, it } from "vitest";
import {
  CALCULATOR_CONVERSION_ID, FUNNEL_STAPPEN, FUNNEL_STEP_PAKKET, RECHTSTREEKS_CONVERSION_ID, SIMULATOR_CONVERSION_ID,
  boekingStap, browserOs, cleanDetail, cleanUrl, clickId, funnelArgs, pakketDetail, readClickIds, simulatorDetail, simulatorStap,
} from "../lib/funnel";

const SESSIE = "0b54f322-fdc8-46dd-bfb2-1e6fd5500fd2";

describe("funnelArgs", () => {
  it("telt een sessie die in de simulator begon bij de simulatorconversie", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", flow: "simulator" })?.p_conversion_id).toBe(SIMULATOR_CONVERSION_ID);
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", flow: "calculator" })?.p_conversion_id).toBe(CALCULATOR_CONVERSION_ID);
  });

  it("telt een sessie zonder simulator als rechtstreeks, niet meer als calculator", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "view" })?.p_conversion_id).toBe(RECHTSTREEKS_CONVERSION_ID);
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", flow: "iets" })?.p_conversion_id).toBe(RECHTSTREEKS_CONVERSION_ID);
  });

  it("zet de conversie zelf, ook als de aanvraag een andere meestuurt", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "view", p_conversion_id: "iets-anders" });
    expect(args?.p_conversion_id).toBe(RECHTSTREEKS_CONVERSION_ID);
    expect(args?.p_step_index).toBe(-1);
  });

  it("laat een ping door, zonder stap", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "ping", flow: "simulator" });
    expect([args?.p_event_type, args?.p_step_index]).toEqual(["ping", -1]);
  });

  it("neemt het detail alleen bij een stap mee", () => {
    const detail = { chips: ["Rijwoning"], amount: 742 };
    expect(funnelArgs({ session_id: SESSIE, event_type: "step", step_index: 6, detail })?.p_detail).toEqual(detail);
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", detail })?.p_detail).toBeNull();
  });

  it("neemt een geldig contact mee en laat rommel weg", () => {
    const ok = funnelArgs({ session_id: SESSIE, event_type: "view", contact_email: "jan@telenet.be", contact_phone: "0478 12 34 56" });
    expect([ok?.p_contact_email, ok?.p_contact_phone]).toEqual(["jan@telenet.be", "0478 12 34 56"]);
    const rommel = funnelArgs({ session_id: SESSIE, event_type: "view", contact_email: "geen mail", contact_phone: "<b>" });
    expect([rommel?.p_contact_email, rommel?.p_contact_phone]).toEqual([null, null]);
  });

  it("zonder bezoekersinfo geen IP-velden; met info de browser in gewone taal", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "view" })).not.toHaveProperty("p_ip");
    const args = funnelArgs({ session_id: SESSIE, event_type: "view" }, {
      ip: "84.195.12.40", country: "BE", region: "Flanders", city: "Mechelen", postal_code: "2800", isp: "Telenet BVBA",
      user_agent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
      language: "nl-BE",
    });
    expect([args?.p_ip, args?.p_city, args?.p_isp, args?.p_browser, args?.p_os]).toEqual(["84.195.12.40", "Mechelen", "Telenet BVBA", "Safari", "iOS"]);
  });

  it("een onbekend IP gaat niet mee", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "view" }, {
      ip: "onbekend", country: null, region: null, city: null, postal_code: null, isp: null, user_agent: null, language: null,
    });
    expect(args?.p_ip).toBeNull();
  });

  it("neemt een stap mee met zijn naam", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "step", step_index: 3, step_key: "Dikte chape" });
    expect([args?.p_step_index, args?.p_step_key]).toEqual([3, "Dikte chape"]);
  });

  it("weigert een stap zonder geldig nummer", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "step" })).toBeNull();
    expect(funnelArgs({ session_id: SESSIE, event_type: "step", step_index: 51 })).toBeNull();
    expect(funnelArgs({ session_id: SESSIE, event_type: "step", step_index: 1.5 })).toBeNull();
  });

  it("weigert een onbekend event of een rare sessie", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "klik" })).toBeNull();
    expect(funnelArgs({ session_id: "kort", event_type: "view" })).toBeNull();
    expect(funnelArgs({ session_id: "<script>alert(1)</script>", event_type: "view" })).toBeNull();
    expect(funnelArgs(null)).toBeNull();
    expect(funnelArgs([])).toBeNull();
  });

  it("kort lange velden in en laat een onbekend toestel weg", () => {
    const args = funnelArgs({
      session_id: SESSIE, event_type: "view", landing_page: "https://www.bouwdrogers.be/" + "x".repeat(900), device_type: "koelkast",
    });
    expect((args?.p_landing_page as string).length).toBeLessThanOrEqual(500);
    expect(args?.p_device_type).toBeNull();
  });
});

describe("stapnummers", () => {
  it("lopen in de volgorde waarin de bezoeker ze ziet", () => {
    expect(FUNNEL_STAPPEN).toEqual([
      "Startscherm", "Woning", "Verdiepingen", "Bouwfase", "Materiaal", "Postcode", "Droogplan",
      "Pakket", "Datum", "Gegevens", "Extra's", "Betaling",
    ]);
    expect(FUNNEL_STAPPEN[FUNNEL_STEP_PAKKET]).toBe("Pakket");
  });

  it("het startscherm is een eigen stap, niet de woning", () => {
    expect(simulatorStap(false, 0, false)).toEqual({ index: 0, key: "Startscherm" });
    expect(simulatorStap(true, 0, false)).toEqual({ index: 1, key: "Woning" });
  });

  it("de postcode komt na het materiaal en vóór het droogplan", () => {
    expect(simulatorStap(true, 3, false)).toEqual({ index: 4, key: "Materiaal" });
    expect(simulatorStap(true, 3, true)).toEqual({ index: 5, key: "Postcode" });
    expect(simulatorStap(true, 4, false)).toEqual({ index: 6, key: "Droogplan" });
  });

  it("de boeking telt op in de volgorde datum → gegevens → extra's → betaling", () => {
    const nummers = (["datum", "gegevens", "extras", "betaling"] as const).map((d) => boekingStap(d).index);
    expect(nummers).toEqual([8, 9, 10, 11]);
  });
});

describe("detail", () => {
  it("vat het droogplan samen in het Nederlands, met het bedrag afgerond", () => {
    expect(simulatorDetail({ woning: "halfopen", verdiepingen: 2, fase: "ruwbouw", wat: "beide", size: "140", weken: 3, prijs: 741.6 }))
      .toEqual({ chips: ["Halfopen woning", "2 bouwlagen", "Ruwbouw", "Pleister + chape", "140 m²", "3 weken"], amount: 742 });
  });

  it("vat het pakket samen", () => {
    expect(pakketDetail({ size: "80", wat: "chape", weken: 1, prijs: 398 }))
      .toEqual({ chips: ["Pakket 80 m²", "Chape", "1 week"], amount: 398 });
  });

  it("cleanDetail houdt alleen wat op een detail lijkt", () => {
    expect(cleanDetail({ chips: ["a", 3, "", "b"], amount: 12.345, rest: "x" })).toEqual({ chips: ["a", "b"], amount: 12.35 });
    expect(cleanDetail({ amount: -1 })).toBeNull();
    expect(cleanDetail("tekst")).toBeNull();
    expect(cleanDetail({ chips: Array.from({ length: 20 }, () => "x".repeat(100)) })?.chips).toHaveLength(10);
  });
});

describe("browserOs", () => {
  it("herkent de gangbare combinaties", () => {
    expect(browserOs("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 Edg/131.0"))
      .toEqual({ browser: "Edge", os: "Windows" });
    expect(browserOs("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36"))
      .toEqual({ browser: "Chrome", os: "Android" });
    expect(browserOs(null)).toEqual({ browser: null, os: null });
  });
});

describe("cleanUrl", () => {
  it("haalt de Stripe-session_id uit het adres, de utm blijft", () => {
    expect(cleanUrl("https://www.bouwdrogers.be/verhuur/boeken?session_id=cs_live_abc&utm_source=google", true))
      .toBe("https://www.bouwdrogers.be/verhuur/boeken?utm_source=google");
  });

  it("de referrer krijgt geen querystring mee", () => {
    expect(cleanUrl("https://www.google.com/search?q=bouwdroger+huren", false)).toBe("https://www.google.com/search");
  });

  it("geen geldige http(s)-URL wordt null", () => {
    expect(cleanUrl("javascript:alert(1)", true)).toBeNull();
    expect(cleanUrl("geen url", true)).toBeNull();
    expect(cleanUrl("", false)).toBeNull();
  });

  it("funnelArgs schoont ook zelf op, voor wie de route rechtstreeks aanroept", () => {
    const args = funnelArgs({
      session_id: "abcdef12-3456", event_type: "view",
      landing_page: "https://www.bouwdrogers.be/verhuur/boeken?session_id=cs_live_abc",
    });
    expect(args?.p_landing_page).toBe("https://www.bouwdrogers.be/verhuur/boeken");
  });
});

describe("klik-ID's", () => {
  it("leest gclid en fbclid uit het adres", () => {
    expect(readClickIds("https://vernast-bouwdrogers.be/verhuur/simulator?gclid=EAIaIQobChMI_x-1&utm_source=google"))
      .toEqual({ gclid: "EAIaIQobChMI_x-1", fbclid: null });
    expect(readClickIds("https://vernast-bouwdrogers.be/?fbclid=IwAR3abc")).toEqual({ gclid: null, fbclid: "IwAR3abc" });
  });

  it("telt gbraid en wbraid (iOS) als Google-klik", () => {
    expect(readClickIds("https://vernast-bouwdrogers.be/?gbraid=0AAAAAoQabc").gclid).toBe("0AAAAAoQabc");
    expect(readClickIds("https://vernast-bouwdrogers.be/?wbraid=CjkKCQiAabc").gclid).toBe("CjkKCQiAabc");
  });

  it("zonder klik-ID of met rommel is er niets", () => {
    expect(readClickIds("https://vernast-bouwdrogers.be/verhuur/simulator")).toEqual({ gclid: null, fbclid: null });
    expect(readClickIds("geen url")).toEqual({ gclid: null, fbclid: null });
    expect(clickId("<script>")).toBeNull();
    expect(clickId("abc")).toBeNull();
    expect(clickId(42)).toBeNull();
  });

  it("funnelArgs geeft een geldige klik-ID door en laat een ongeldige weg", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "view", gclid: "EAIaIQob", fbclid: "x y" });
    expect([args?.p_gclid, args?.p_fbclid]).toEqual(["EAIaIQob", null]);
  });

  it("de klik-ID belandt niet in landing_page", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "view", landing_page: "https://vernast-bouwdrogers.be/verhuur/simulator?gclid=EAIaIQob" });
    expect(args?.p_landing_page).toBe("https://vernast-bouwdrogers.be/verhuur/simulator");
  });
});
