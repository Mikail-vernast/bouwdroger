import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useFunnelMeting } from "@/hooks/useFunnelMeting";
import { captureEntry } from "@/lib/herkomstBrowser";
import { funnelArgs, type FunnelEvent } from "@/lib/funnel";

const origin = location.origin;
const google = "https://www.google.be/";
const simulator = "/verhuur/simulator?funnel_debug=1";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.sessionStorage.clear();
  history.replaceState(null, "", "/");
});

function bezoek(start: string, via = google, opnieuwLaden = false) {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: vi.fn() });
  const ref = vi.spyOn(document, "referrer", "get").mockReturnValue(via);
  history.replaceState(null, "", start);
  captureEntry();
  history.replaceState(null, "", simulator);
  if (opnieuwLaden) {
    ref.mockReturnValue(origin + start);
    captureEntry();
  }
  const events: FunnelEvent[] = [];
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init: RequestInit) => {
    events.push(JSON.parse(String(init.body)));
    return new Response();
  }));
  const { unmount } = renderHook(() => useFunnelMeting({ flow: "simulator", step: 0, stepKey: "Startscherm" }));
  unmount();
  expect(events.map(e => e.event_type)).toEqual(["view", "step"]);
  const [view, step] = events.map(e => funnelArgs(e)!);
  return { view, step };
}

describe("Herkomst in Marketing › SEO", () => {
  it.each([false, true])("bewaart de eerste pagina bij doorklikken, herladen = %s", (herladen) => {
    const { view, step } = bezoek("/prijzen?session_id=geheim#start", google + "search?q=privé", herladen);
    expect(view.p_session_id).toBe(step.p_session_id);
    expect(view.p_landing_page).toBe(origin + "/prijzen");
    expect(step.p_landing_page).toBe(origin + "/verhuur/simulator");
    for (const e of [view, step]) {
      expect(e.p_referrer).toBe(google + "search");
      expect(e.p_utm_medium).toBeNull();
    }
  });

  it.each(["gclid", "msclkid", "wbraid", "gbraid"])("houdt %s uit de organische sessies", (id) => {
    const { view, step } = bezoek("/?" + id + "=abc123", google, true);
    expect(view.p_landing_page).toBe(origin + "/");
    expect(view.p_utm_medium).toBe("paid");
    expect(step.p_utm_medium).toBe("paid");
  });

  it("behoudt het betaalde medium van de campagne", () => {
    const { view } = bezoek("/?utm_medium=cpc&utm_source=google&utm_campaign=winter", google, true);
    expect(view.p_utm_medium).toBe("cpc");
    expect(view.p_utm_source).toBe("google");
    expect(view.p_utm_campaign).toBe("winter");
  });

  it("telt rechtstreeks bezoek niet als Google", () => {
    const { view } = bezoek("/", "", true);
    expect(view.p_landing_page).toBe(origin + "/");
    expect(view.p_referrer).toBeNull();
  });

  it("behoudt een Google-bezoek bij een eerste pagina zonder opslag", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("geen opslag"); });
    const { view } = bezoek(simulator);
    expect(view.p_referrer).toBe(google);
    expect(view.p_landing_page).toBe(origin + "/verhuur/simulator");
  });
});
