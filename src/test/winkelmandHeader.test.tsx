import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import V3Header from "@/components/home-v3/V3Header";
import VHeader from "@/components/verhuur/VHeader";
import { useAfhaalWagen, _resetAfhaalWagen } from "@/hooks/useAfhaalWagen";
import { PICKUP_PRODUCTS } from "@/data/afhalen";

const mandje = (c: HTMLElement) => c.querySelector("a.cart") as HTMLAnchorElement;

describe("het mandje in de header", () => {
  // Eigen opslag per test: Node 22+ schaduwt die van jsdom (zie afhaalWebshop.test.tsx).
  beforeEach(() => {
    const opslag = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => opslag.get(k) ?? null,
      setItem: (k: string, v: string) => void opslag.set(k, v),
      removeItem: (k: string) => void opslag.delete(k),
    });
    _resetAfhaalWagen();
  });

  for (const [naam, Header] of [["V3Header", V3Header], ["VHeader", VHeader]] as const) {
    it(`${naam}: linkt naar de winkelwagen, niet naar de calculator`, () => {
      const { container } = render(<HelmetProvider><MemoryRouter><Header /></MemoryRouter></HelmetProvider>);
      expect(mandje(container).getAttribute("href")).toBe("/verhuur/machines/winkelwagen");
    });

    it(`${naam}: toont geen aantal bij een lege wagen`, () => {
      const { container } = render(<HelmetProvider><MemoryRouter><Header /></MemoryRouter></HelmetProvider>);
      expect(mandje(container).querySelector("i")).toBeNull();
    });

    it(`${naam}: telt mee met wat in de wagen gezet wordt`, () => {
      const { container } = render(<HelmetProvider><MemoryRouter><Header /></MemoryRouter></HelmetProvider>);
      const { result } = renderHook(() => useAfhaalWagen());
      act(() => result.current.zetAantal(PICKUP_PRODUCTS.find((p) => p.max >= 2)!.key, 2));
      expect(mandje(container).querySelector("i")?.textContent).toBe("2");
    });
  }
});
