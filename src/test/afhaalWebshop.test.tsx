import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import VerhuurAfhalenPage from "@/pages/verhuur/VerhuurAfhalenPage";
import AfhaalWinkelwagenPage from "@/pages/verhuur/afhalen/AfhaalWinkelwagenPage";
import AfhaalBoekingPage from "@/pages/verhuur/afhalen/AfhaalBoekingPage";
import { _resetAfhaalWagen } from "@/hooks/useAfhaalWagen";
import { PICKUP_PRODUCTS } from "@/data/afhalen";
import { parseSelection, pickupSummary, pickupTotals } from "@/lib/afhalen";
import { euro } from "@/components/afhalen/afhaal";

/**
 * De afhaalwebshop: producten → winkelwagen → boeking. Deze tests bewaken de
 * keuzes uit het ontwerp — geen drempel vóór het assortiment, geen sprong
 * weg van de producten bij "Toevoegen", en een winkelwagen die met hetzelfde
 * rekenwerk werkt als `api/afhaal-checkout.ts`.
 */
let pad = "";
function Plek() {
  pad = useLocation().pathname;
  return null;
}

function toon(start: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[start]}>
        <Plek />
        <Routes>
          <Route path="/verhuur/afhalen" element={<VerhuurAfhalenPage />} />
          <Route path="/verhuur/afhalen/winkelwagen" element={<AfhaalWinkelwagenPage />} />
          <Route path="/verhuur/afhalen/boeking" element={<AfhaalBoekingPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

const wagen = () =>
  JSON.parse(localStorage.getItem("vernast-afhaalwagen") ?? "{}") as { qty?: Record<string, number>; days?: number };

beforeEach(verseOpslag);

/** Open het datumvenster bij "Terugbrengdatum"; ligt de dag verder dan twee maanden, blader door. */
function zoekTerugbrengdag(periode: RegExp): HTMLElement {
  if (!screen.queryByRole("dialog", { name: /huurperiode/i })) fireEvent.click(screen.getByRole("button", { name: /terugbrengdatum/i }));
  for (let i = 0; i < 3; i++) {
    const knop = screen
      .queryAllByRole("button", { name: /^terugbrengen op/i })
      .find((b) => periode.test(b.getAttribute("aria-label") ?? ""));
    if (knop) return knop;
    fireEvent.click(screen.getByRole("button", { name: "Volgende maand" }));
  }
  throw new Error(`geen terugbrengdag voor ${periode}`);
}

/*
  Node 22+ zet een eigen, onbruikbare `localStorage` op globalThis die die van
  jsdom schaduwt (zie conversieMelding.test.ts). Een eigen opslag per test
  houdt bovendien de winkelwagen los van de vorige test.
*/
function verseOpslag() {
  const opslag = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => opslag.get(k) ?? null,
    setItem: (k: string, v: string) => void opslag.set(k, v),
    removeItem: (k: string) => void opslag.delete(k),
  });
  window.scrollTo = (() => {}) as typeof window.scrollTo;
  _resetAfhaalWagen();
}

describe("de productenpagina", () => {
  it("toont het assortiment zonder contactformulier ervoor", () => {
    toon("/verhuur/afhalen");
    expect(screen.queryByLabelText(/e-mail/i)).toBeNull();
    expect(screen.getAllByRole("button", { name: /toevoegen/i }).length).toBeGreaterThan(0);
  });

  it("blijft op de productenpagina wanneer een toestel toegevoegd wordt", () => {
    toon("/verhuur/afhalen");
    const eerste = PICKUP_PRODUCTS.find((p) => p.max > 0)!;
    fireEvent.click(screen.getAllByRole("button", { name: /toevoegen/i })[0]);
    expect(pad).toBe("/verhuur/afhalen");
    expect(wagen().qty?.[eerste.key]).toBe(1);
  });

  it("neemt de keuze van een toestelpagina over in de winkelwagen", () => {
    toon("/verhuur/afhalen?d=ttk170%3A2&days=28");
    expect(wagen().qty?.ttk170).toBe(2);
    expect(wagen().days).toBe(28);
  });

  it("filtert op categorie", () => {
    toon("/verhuur/afhalen");
    const groep = PICKUP_PRODUCTS[PICKUP_PRODUCTS.length - 1].group;
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${groep}`) }));
    const kaarten = document.querySelectorAll("article.card");
    expect(kaarten.length).toBe(PICKUP_PRODUCTS.filter((p) => p.group === groep).length);
  });
});

describe("de winkelwagen", () => {
  it("toont het totaal uit dezelfde berekening als de checkout", () => {
    toon("/verhuur/afhalen?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    const net = pickupSummary(parseSelection("ttk170:1"), 14).net;
    expect(screen.getAllByText(euro(pickupTotals(net, "afhaling").gross)).length).toBeGreaterThan(0);
  });

  it("past de huurperiode aan", () => {
    toon("/verhuur/afhalen?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    // De periode kiest men met de terugbrengdag in de agenda.
    fireEvent.click(zoekTerugbrengdag(/4 weken/i));
    expect(wagen().days).toBe(28);
  });

  it("past het totaal aan wanneer een andere terugbrengdag gekozen wordt", () => {
    toon("/verhuur/afhalen?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    fireEvent.click(zoekTerugbrengdag(/3 weken/i));
    const prijs = pickupTotals(pickupSummary(parseSelection("ttk170:1"), 21).net, "afhaling").gross;
    expect(screen.getAllByText(euro(prijs)).length).toBeGreaterThan(0);
  });

  it("toont geen bedragen in de agenda", () => {
    toon("/verhuur/afhalen?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    expect(document.querySelector(".agenda")?.textContent).not.toMatch(/€/);
  });

  it("stelt toestellen voor die bij de wagen passen", () => {
    toon("/verhuur/afhalen?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    expect(screen.getByText(/handig erbij/i)).toBeTruthy();
    const voor = Object.keys(wagen().qty ?? {}).length;
    fireEvent.click(screen.getAllByRole("button", { name: / toevoegen$/i })[0]);
    expect(Object.keys(wagen().qty ?? {}).filter((k) => (wagen().qty ?? {})[k] > 0).length).toBe(voor + 1);
  });

  it("toont een lege staat zonder toestellen", () => {
    toon("/verhuur/afhalen/winkelwagen");
    expect(screen.getByText(/nog leeg/i)).toBeTruthy();
  });
});

describe("de boeking", () => {
  it("stuurt een lege winkelwagen terug", () => {
    toon("/verhuur/afhalen/boeking");
    expect(pad).toBe("/verhuur/afhalen/winkelwagen");
  });
});
