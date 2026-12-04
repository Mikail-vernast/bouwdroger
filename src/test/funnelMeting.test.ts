import { describe, expect, it } from "vitest";
import { CALCULATOR_CONVERSION_ID, SIMULATOR_CONVERSION_ID, boekingStep, cleanUrl, clickId, funnelArgs, readClickIds } from "../lib/funnel";

const SESSIE = "0b54f322-fdc8-46dd-bfb2-1e6fd5500fd2";

describe("funnelArgs", () => {
  it("telt een sessie die in de simulator begon bij de simulatorconversie", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", flow: "simulator" })?.p_conversion_id).toBe(SIMULATOR_CONVERSION_ID);
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", flow: "calculator" })?.p_conversion_id).toBe(CALCULATOR_CONVERSION_ID);
  });

  it("valt zonder of met een onbekende ingang terug op de calculator", () => {
    expect(funnelArgs({ session_id: SESSIE, event_type: "view" })?.p_conversion_id).toBe(CALCULATOR_CONVERSION_ID);
    expect(funnelArgs({ session_id: SESSIE, event_type: "view", flow: "iets" })?.p_conversion_id).toBe(CALCULATOR_CONVERSION_ID);
  });

  it("zet de conversie zelf, ook als de aanvraag een andere meestuurt", () => {
    const args = funnelArgs({ session_id: SESSIE, event_type: "view", p_conversion_id: "iets-anders" });
    expect(args?.p_conversion_id).toBe(CALCULATOR_CONVERSION_ID);
    expect(args?.p_step_index).toBe(-1);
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

describe("boekingStep", () => {
  it("nummert de boekingsstappen na de calculator en het pakket", () => {
    // Index 11 was de dekkingsstap; die is in de extra's opgegaan, dus de
    // eerste stap van de wizard begint nu bij 12 en de rest blijft staan.
    expect(boekingStep(1)).toEqual({ index: 12, key: "Extra's" });
    expect(boekingStep(4)).toEqual({ index: 15, key: "Betaling" });
  });

  it("de bevestiging en de controlestand zijn geen stap", () => {
    expect(boekingStep(5)).toBeNull();
    expect(boekingStep(0)).toBeNull();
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
