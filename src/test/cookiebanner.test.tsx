/**
 * De cookiebanner op élke route, en wat er zonder toestemming níét gebeurt.
 *
 * De aanleiding (15-12-2026): de banner bestond niet, terwijl artikel 7 van de
 * privacyverklaring hem in drie talen beloofde. Het verkeer dat het hardst om
 * die vraag vroeg, kreeg ze ook het minst: wie uit een advertentie rechtstreeks
 * op /verhuur/boeking of /verhuur/machines landt, heeft een gclid in zijn
 * adresbalk én ziet daar geen header en geen footer.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Layout from "@/Layout";
import { captureClickIds } from "@/hooks/useFunnelMeting";
import { _zetActief, bewaarToestemming, magMarketing, vergeetCache } from "@/lib/toestemming";

const CLICK_KEY = "vernast_click_ids";

/* Zie cookietoestemming.test.ts: Node 22+ schaduwt de opslag van jsdom. */
function verseOpslag() {
  for (const naam of ["localStorage", "sessionStorage"]) {
    const opslag = new Map<string, string>();
    vi.stubGlobal(naam, {
      getItem: (k: string) => opslag.get(k) ?? null,
      setItem: (k: string, v: string) => void opslag.set(k, v),
      removeItem: (k: string) => void opslag.delete(k),
    });
  }
}

beforeEach(() => {
  verseOpslag();
  vergeetCache();
  // Zie cookietoestemming.test.ts: de poort staat in productie nog uit.
  _zetActief(true);
});

afterEach(() => _zetActief(false));

function toon(start: string) {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[start]}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="*" element={<p>pagina</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("de cookiebanner", () => {
  /*
    De kern van de zaak: deze pagina heeft geen header en geen footer, dus een
    banner die in een schil hangt in plaats van in de Layout bestaat hier niet.
  */
  it("verschijnt op de boekingspagina van de funnel, waar geen schil staat", async () => {
    toon("/verhuur/boeking");
    expect(await screen.findByRole("dialog", { name: /cookies/i })).toBeInTheDocument();
  });

  it("verschijnt ook op de homepage", async () => {
    toon("/");
    expect(await screen.findByRole("dialog", { name: /cookies/i })).toBeInTheDocument();
  });

  /*
    Twee vensters over elkaar, met de vraag die juridisch telt onderaan: de
    keuzepopup wacht tot er geantwoord is.
  */
  it("gaat vóór de keuzepopup over taal en klanttype", async () => {
    toon("/");
    await screen.findByRole("dialog", { name: /cookies/i });
    // De keuzepopup heet naar het bedrijf ("Welkom bij Vernast"); de banner niet.
    expect(screen.queryByRole("dialog", { name: /vernast/i })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /alleen noodzakelijke/i }));
    await waitFor(() => expect(screen.getByRole("dialog", { name: /vernast/i })).toBeInTheDocument());
  });

  it("weigeren en aanvaarden staan er als dezelfde knop, even groot", async () => {
    toon("/");
    await screen.findByRole("dialog", { name: /cookies/i });
    const ja = screen.getByRole("button", { name: /alles aanvaarden/i });
    const nee = screen.getByRole("button", { name: /alleen noodzakelijke/i });
    expect(ja.className.split(" ")).toContain("ck-knop");
    expect(nee.className.split(" ")).toContain("ck-knop");
  });

  it("verdwijnt na een antwoord en komt niet terug", async () => {
    const { unmount } = toon("/verhuur/boeking");
    fireEvent.click(await screen.findByRole("button", { name: /alles aanvaarden/i }));
    await waitFor(() => expect(screen.queryByRole("dialog", { name: /cookies/i })).toBeNull());
    unmount();
    toon("/verhuur/machines");
    await screen.findByText("pagina");
    expect(screen.queryByRole("dialog", { name: /cookies/i })).toBeNull();
  });

  it("laat per categorie kiezen in de instellingen", async () => {
    toon("/");
    // Exact: de voet van elke pagina draagt óók een knop "Cookie-instellingen".
    fireEvent.click(await screen.findByRole("button", { name: /^Instellingen$/ }));
    fireEvent.click(screen.getByRole("checkbox", { name: /meting/i }));
    fireEvent.click(screen.getByRole("button", { name: /keuze bewaren/i }));
    await waitFor(() => expect(screen.queryByRole("dialog", { name: /cookies/i })).toBeNull());
    expect(magMarketing()).toBe(false);
  });
});

describe("de klik-ID van een advertentie", () => {
  /*
    Dit was de scherpste kant: `captureClickIds` draaide in een effect van de
    Layout, dus de gclid stond in `localStorage` vóór er iets gevraagd was.
  */
  it("wordt niet bewaard zolang er geen toestemming is", () => {
    window.history.replaceState({}, "", "/verhuur/boeking?gclid=test123");
    captureClickIds();
    expect(localStorage.getItem(CLICK_KEY)).toBeNull();
  });

  it("wordt pas bewaard nadat marketing aanvaard is", () => {
    window.history.replaceState({}, "", "/verhuur/boeking?gclid=test123");
    bewaarToestemming({ meting: true, marketing: true });
    captureClickIds();
    expect(localStorage.getItem(CLICK_KEY)).toContain("test123");
  });
});

describe("met de poort uit", () => {
  beforeEach(() => _zetActief(false));

  it("toont geen banner, ook niet op de boekingspagina", async () => {
    toon("/verhuur/boeking");
    await screen.findByText("pagina");
    expect(screen.queryByRole("dialog", { name: /cookies/i })).toBeNull();
  });

  /*
    De scherpste kant van het uitzetten: een verborgen banner mag de meting
    niet stilleggen, want dan meet de site niets meer én kan niemand nog
    toestemming geven.
  */
  it("bewaart de klik-ID gewoon, zoals vóór de banner", () => {
    window.history.replaceState({}, "", "/verhuur/boeking?gclid=test123");
    captureClickIds();
    expect(localStorage.getItem(CLICK_KEY)).toContain("test123");
  });
});
