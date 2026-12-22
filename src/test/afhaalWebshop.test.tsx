import { prijsPerDag } from "@/lib/afhalen";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import VerhuurAfhalenPage from "@/pages/verhuur/VerhuurAfhalenPage";
import AfhaalWinkelwagenPage from "@/pages/verhuur/machines/AfhaalWinkelwagenPage";
import AfhaalBoekingPage from "@/pages/verhuur/machines/AfhaalBoekingPage";
import { _resetAfhaalWagen } from "@/hooks/useAfhaalWagen";
import { PICKUP_PRODUCTS } from "@/data/afhalen";
import { toestelLabel } from "@/data/navigation";
import { LOSSE_LEVERING_BASIS, parseSelection, pickupSummary, pickupTotals } from "@/lib/afhalen";
import { euro, inclBtw } from "@/components/afhalen/afhaal";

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
          <Route path="/verhuur/machines" element={<VerhuurAfhalenPage />} />
          <Route path="/verhuur/machines/winkelwagen" element={<AfhaalWinkelwagenPage />} />
          <Route path="/verhuur/machines/boeking" element={<AfhaalBoekingPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

const wagen = () =>
  JSON.parse(localStorage.getItem("vernast-afhaalwagen") ?? "{}") as { qty?: Record<string, number>; days?: number };

beforeEach(verseOpslag);

/** Open het datumvenster bij "Einddatum"; ligt de dag verder dan twee maanden, blader door. */
function zoekEinddag(periode: RegExp): HTMLElement {
  if (!screen.queryByRole("dialog", { name: /huurperiode/i })) fireEvent.click(screen.getByRole("button", { name: /einddatum/i }));
  for (let i = 0; i < 3; i++) {
    const knop = screen
      .queryAllByRole("button", { name: /^einddatum /i })
      .find((b) => periode.test(b.getAttribute("aria-label") ?? ""));
    if (knop) return knop;
    fireEvent.click(screen.getByRole("button", { name: "Volgende maand" }));
  }
  throw new Error(`geen einddag voor ${periode}`);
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
    toon("/verhuur/machines");
    expect(screen.queryByLabelText(/e-mail/i)).toBeNull();
    expect(screen.getAllByRole("button", { name: /toevoegen/i }).length).toBeGreaterThan(0);
  });

  it("blijft op de productenpagina wanneer een toestel toegevoegd wordt", () => {
    toon("/verhuur/machines");
    const eerste = PICKUP_PRODUCTS.find((p) => p.max > 0)!;
    fireEvent.click(screen.getAllByRole("button", { name: /toevoegen/i })[0]);
    expect(pad).toBe("/verhuur/machines");
    expect(wagen().qty?.[eerste.key]).toBe(1);
  });

  it("neemt de keuze van een toestelpagina over in de winkelwagen", () => {
    toon("/verhuur/machines?d=ttk170%3A2&days=28");
    expect(wagen().qty?.ttk170).toBe(2);
    expect(wagen().days).toBe(28);
  });

  it("filtert op categorie", () => {
    toon("/verhuur/machines");
    const groep = PICKUP_PRODUCTS[PICKUP_PRODUCTS.length - 1].group;
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${groep}`) }));
    const kaarten = document.querySelectorAll("article.card");
    expect(kaarten.length).toBe(PICKUP_PRODUCTS.filter((p) => p.group === groep).length);
  });
});

describe("de winkelwagen", () => {
  it("toont het totaal uit dezelfde berekening als de checkout", () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    const net = pickupSummary(parseSelection("ttk170:1"), 14).net;
    expect(screen.getAllByText(euro(pickupTotals(net, "afhaling").net)).length).toBeGreaterThan(0);
  });

  it("past de huurperiode aan", () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    // De periode kiest men met de einddag in de agenda.
    fireEvent.click(zoekEinddag(/4 weken/i));
    expect(wagen().days).toBe(28);
  });

  it("past het totaal aan wanneer een andere einddag gekozen wordt", () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    fireEvent.click(zoekEinddag(/3 weken/i));
    const prijs = pickupTotals(pickupSummary(parseSelection("ttk170:1"), 21).net, "afhaling").net;
    expect(screen.getAllByText(euro(prijs)).length).toBeGreaterThan(0);
  });

  it("toont geen bedragen in de agenda", () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    expect(document.querySelector(".agenda")?.textContent).not.toMatch(/€/);
  });

  it("stelt toestellen voor die bij de wagen passen", () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    expect(screen.getByText(/handig erbij/i)).toBeTruthy();
    const voor = Object.keys(wagen().qty ?? {}).length;
    fireEvent.click(screen.getAllByRole("button", { name: / toevoegen$/i })[0]);
    expect(Object.keys(wagen().qty ?? {}).filter((k) => (wagen().qty ?? {})[k] > 0).length).toBe(voor + 1);
  });

  it("toont een lege staat zonder toestellen", () => {
    toon("/verhuur/machines/winkelwagen");
    expect(screen.getByText(/nog leeg/i)).toBeTruthy();
  });
});

describe("afhalen of leveren", () => {
  const naarBoeking = () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    fireEvent.click(screen.getByRole("button", { name: /verder boeken/i }));
  };

  it("vraagt niets tijdens het winkelen: de winkelwagen gaat meteen door", () => {
    toon("/verhuur/machines?d=ttk170%3A1&days=14");
    expect(screen.queryByRole("heading", { name: /afhalen of leveren/i })).toBeNull();
    fireEvent.click(screen.getAllByRole("link", { name: /naar winkelwagen/i })[0]);
    expect(screen.queryByRole("heading", { name: /afhalen of leveren/i })).toBeNull();
    const verder = screen.getByRole("button", { name: /verder boeken/i }) as HTMLButtonElement;
    expect(verder.disabled).toBe(false);
  });

  it("begint de funnel met afhalen of leveren, zonder menu en footer", () => {
    naarBoeking();
    expect(pad).toBe("/verhuur/machines/boeking");
    expect(screen.getByRole("heading", { name: /afhalen of leveren/i })).toBeTruthy();
    expect(document.querySelector("footer")).toBeNull();
  });

  /*
    Het leveradres staat sinds 11-12-2026 niet meer op de keuzestap maar op een
    eigen stap ná de gegevens, dus de test loopt de funnel door: kiezen,
    gegevens, dan het adres.
  */
  it("rekent bij leveren het transport volgens de postcode", () => {
    naarBoeking();
    fireEvent.click(screen.getByRole("button", { name: /laten leveren/i }));
    fireEvent.click(screen.getByRole("button", { name: /verder naar uw gegevens/i }));
    const veld = (id: string) => document.getElementById(id) as HTMLInputElement;
    fireEvent.change(veld("cNaam"), { target: { value: "Jan Peeters" } });
    fireEvent.change(veld("cTel"), { target: { value: "0470556677" } });
    fireEvent.change(veld("cMail"), { target: { value: "jan@example.be" } });
    fireEvent.click(screen.getByRole("button", { name: /verder naar het bezorgadres/i }));
    fireEvent.change(screen.getByLabelText(/^postcode$/i), { target: { value: "2630" } });
    expect(screen.getByText(new RegExp(`Levering en ophaling: ${euro(inclBtw(LOSSE_LEVERING_BASIS)).replace(/[.]/g, "\\.")}`))).toBeTruthy();
  });

  /* Omgekeerd sinds 11-12-2026: zonder keuze geldt "bedrijf", dus de pagina
     opent op excl. btw en de schakelaar zet er btw bij. */
  it("toont de prijzen naar keuze incl. btw", () => {
    toon("/verhuur/machines");
    const p = PICKUP_PRODUCTS.find((x) => x.max > 0)!;
    // De shop toont de dagprijs: de weekprijs gedeeld door zeven (15-12-2026).
    expect(screen.getAllByText(euro(prijsPerDag(p.key)!)).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: /incl\. btw/i }));
    expect(screen.getAllByText(euro(inclBtw(prijsPerDag(p.key)!))).length).toBeGreaterThan(0);
  });
});

describe("productinformatie", () => {
  it("opent de info van een product bij een klik op de kaart", () => {
    toon("/verhuur/machines");
    const p = PICKUP_PRODUCTS[0];
    // De merknaam, niet de typecode uit het portaal: zie `toestelLabel`.
    const naam = toestelLabel(p.key);
    fireEvent.click(screen.getByRole("button", { name: `Meer over ${p.short}` }));
    const venster = screen.getByRole("dialog", { name: naam });
    expect(venster.textContent).toContain(p.sub);
    fireEvent.click(screen.getByRole("button", { name: /toevoegen aan winkelwagen/i }));
    expect(wagen().qty?.[p.key]).toBe(1);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: naam })).toBeNull();
  });
});

describe("de boeking", () => {
  it("stuurt een lege winkelwagen terug", () => {
    toon("/verhuur/machines/boeking");
    expect(pad).toBe("/verhuur/machines/winkelwagen");
  });
});
