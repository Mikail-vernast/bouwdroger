import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { routes } from "@/App";
import GemeentePage from "@/pages/GemeentePage";
import { vertaalPad } from "@/i18n/paden";
import { formatEuro } from "@/i18n/useTaal";
import { vervoer } from "@/pages/plaats/Transportkosten";
import Stroomkosten from "@/components/gids/Stroomkosten";

describe("Gemeentepagina via de routeloader", () => {
  const nl = "/bouwdroger-huren-gent";
  it.each([
    [nl, "Gent", "Droogpakket"],
    [vertaalPad(nl, "fr")!, "Gand", "Pack de séchage"],
    [vertaalPad(nl, "en")!, "Ghent", "Drying package"],
    ["/bouwdroger-huren-hasselt", "Hasselt", "Droogpakket"],
  ])("%s heeft de juiste plaats, taal en lokale tarieven", async (pad, plaats, kop) => {
    const route = routes[0].children?.find((r) => r.path === pad.slice(1));
    if (typeof route?.loader !== "function") throw new Error(pad);
    // De statische site krijgt de gegevens van één URL al in de HTML mee.
    const request = new Request(new URL(pad, "https://vernast-bouwdrogers.be"));
    const data = await route.loader({ request, params: {}, context: {} });
    const router = createMemoryRouter([{ id: "plaats", path: pad, Component: GemeentePage }], {
      initialEntries: [pad],
      hydrationData: { loaderData: { plaats: JSON.parse(JSON.stringify(data)) } },
    });
    render(<HelmetProvider><RouterProvider router={router} /></HelmetProvider>);
    const titel = await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    expect(titel.textContent).toContain(plaats);
    const tabel = screen.getByRole("columnheader", { name: kop }).closest("table")!;
    expect(tabel.querySelectorAll("tbody tr")).toHaveLength(5);
    if (pad === nl) {
      for (const postcode of ["9000", "9030", "9040"]) {
        const rij = within(tabel).getByText(postcode).closest("tr")!;
        const { pakket, los } = vervoer("BE", postcode);
        expect(within(rij).getAllByRole("cell").map((cel) => cel.textContent))
          .toEqual([formatEuro(pakket!, "nl"), formatEuro(los!, "nl")]);
      }
    }
    router.dispose();
  });

  it("verwart onbekende postcodes niet met gratis levering", () => {
    expect(vervoer("BE", "0000")).toEqual({ pakket: null, los: null });
    expect(vervoer("BE", "2630").pakket).toBe(0);
  });
});

describe("Rekenhulp stroomverbruik", () => {
  it("rekent met decimale komma, draaiuren, toestel en dagen en weigert ongeldige invoer", () => {
    render(<MemoryRouter><Stroomkosten prijs={0.3} drogers={[
      { key: "a", short: "A", kw: 1, path: "/a" },
      { key: "b", short: "B", kw: 2, path: "/b" },
    ]} /></MemoryRouter>);
    const resultaat = () => screen.getByRole("status").textContent;
    const vul = (label: RegExp, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    expect(resultaat()).toContain("168 kWh");
    vul(/Prijs per kWh/, "0,25");
    vul(/Draaiuren/, "8,5");
    vul(/Aantal dagen/, "2");
    vul(/Bouwdroger/, "b");
    expect(resultaat()).toContain("34 kWh");
    expect(resultaat()).toContain(formatEuro(8.5, "nl"));
    expect(screen.getByRole("link").getAttribute("href")).toBe("/b");
    vul(/Draaiuren/, "25");
    expect(resultaat()).toContain("maximaal 24");
    vul(/Draaiuren/, "24");
    vul(/Aantal dagen/, "1,5");
    expect(resultaat()).toContain("geheel aantal dagen");
    vul(/Aantal dagen/, "1");
    vul(/Prijs per kWh/, "");
    expect(resultaat()).toContain("geldig tarief");
  });
});
