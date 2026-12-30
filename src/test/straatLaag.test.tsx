import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/*
  Welke straat (vol, licht of geen) een toestel krijgt, en wanneer ze laadt. De scène zelf
  (three.js) is hier vervangen: het gaat om de keuze en het moment, niet om het beeld.
*/
const gemount = vi.fn();
vi.mock("@/components/simulator/straat3d/StraatScene", () => ({
  default: (p: { licht?: boolean }) => {
    gemount(p.licht ? "licht" : "vol");
    return <div data-testid="scene" />;
  },
}));

import StraatLaag from "@/components/simulator/straat3d/StraatLaag";
import { welkeStraat } from "@/components/simulator/straat3d/straatGewicht";

interface Toestel {
  breed?: boolean;
  muis?: boolean;
  geheugen?: number;
  kernen?: number;
  net?: string;
  spaar?: boolean;
  webgl2?: boolean;
  zoek?: string;
}

function zet(t: Toestel) {
  const { breed = true, muis = true, geheugen, kernen = 8, net = "4g", spaar = false, webgl2 = true, zoek = "" } = t;
  window.matchMedia = ((q: string) => ({
    matches: q.includes("pointer: fine") ? breed && muis : q.includes("min-width: 900px") ? breed : false,
    media: q, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  Object.defineProperty(navigator, "deviceMemory", { configurable: true, get: () => geheugen });
  Object.defineProperty(navigator, "hardwareConcurrency", { configurable: true, get: () => kernen });
  Object.defineProperty(navigator, "connection", { configurable: true, get: () => ({ effectiveType: net, saveData: spaar }) });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(((soort: string) =>
    soort === "webgl2" && webgl2 ? { MAX_TEXTURE_SIZE: 1, getParameter: () => 8192, getExtension: () => null } : null) as never);
  window.history.replaceState(null, "", `/verhuur/simulator/v2${zoek}`);
}

beforeEach(() => gemount.mockClear());
afterEach(() => vi.restoreAllMocks());

describe("welke straat een toestel krijgt", () => {
  it("geeft een sterke computer met muis de volle straat", () => {
    zet({ geheugen: 8 });
    expect(welkeStraat()).toBe("vol");
    zet({ geheugen: undefined }); // Safari en Firefox op een Mac melden geen geheugen
    expect(welkeStraat()).toBe("vol");
  });
  it("geeft een tablet (aanraken, geen geheugen gemeld) de lichte, ook liggend", () => {
    zet({ breed: true, muis: false, geheugen: undefined, kernen: 8 });
    expect(welkeStraat()).toBe("licht");
  });
  it("geeft een gsm, een zwakke computer of 3G de lichte", () => {
    zet({ breed: false, muis: false });
    expect(welkeStraat()).toBe("licht");
    zet({ geheugen: 4 });
    expect(welkeStraat()).toBe("licht");
    zet({ kernen: 4 });
    expect(welkeStraat()).toBe("licht");
    zet({ net: "3g" });
    expect(welkeStraat()).toBe("licht");
  });
  it("geeft geen straat bij spaarstand, 2G, zonder WebGL 2 of met ?weergave=svg", () => {
    zet({ spaar: true });
    expect(welkeStraat()).toBeNull();
    zet({ net: "2g" });
    expect(welkeStraat()).toBeNull();
    zet({ net: "slow-2g" });
    expect(welkeStraat()).toBeNull();
    zet({ webgl2: false });
    expect(welkeStraat()).toBeNull();
    zet({ zoek: "?weergave=svg" });
    expect(welkeStraat()).toBeNull();
  });
  it("volgt ?straat=vol of ?straat=licht om te testen", () => {
    zet({ breed: false, muis: false, zoek: "?straat=vol" });
    expect(welkeStraat()).toBe("vol");
    zet({ zoek: "?straat=licht" });
    expect(welkeStraat()).toBe("licht");
  });
});

describe("wanneer de straat laadt", () => {
  it("laadt meteen op een vlotte lijn", async () => {
    zet({});
    const { findByTestId } = render(<StraatLaag stand="straat" />);
    expect(await findByTestId("scene")).toBeTruthy();
    expect(gemount).toHaveBeenLastCalledWith("vol");
  });
  it("wacht op 3G tot de eerste klik, en laadt dan de lichte", async () => {
    zet({ net: "3g" });
    const { queryByTestId, findByTestId } = render(<StraatLaag stand="straat" />);
    await act(async () => { await new Promise((r) => setTimeout(r, 30)); });
    expect(queryByTestId("scene")).toBeNull();
    await act(async () => { window.dispatchEvent(new Event("pointerdown")); });
    expect(await findByTestId("scene")).toBeTruthy();
    expect(gemount).toHaveBeenLastCalledWith("licht");
  });
  it("breekt een download af die niet meer nodig is", async () => {
    zet({});
    const { rerender, findByTestId, container } = render(<StraatLaag stand="straat" />);
    await findByTestId("scene");
    rerender(<StraatLaag stand={null} />);
    expect(container.querySelector(".ds-straat3d")).toBeNull();
  });
  it("laadt niets zonder stand of zonder straat voor dit toestel", async () => {
    zet({ spaar: true });
    const { container, rerender } = render(<StraatLaag stand="straat" />);
    rerender(<StraatLaag stand={null} />);
    await act(async () => { await new Promise((r) => setTimeout(r, 30)); });
    expect(container.querySelector(".ds-straat3d")).toBeNull();
    expect(gemount).not.toHaveBeenCalled();
  });
});
