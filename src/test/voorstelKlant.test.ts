import { afterEach, describe, expect, it, vi } from "vitest";
import { haalVoorstelKlant, leesVoorstelKlant, schoonVoorstelKlant, vulLegeVelden } from "@/lib/voorstelKlant";

const CODE = "11111111-2222-4333-8444-555555555555";

afterEach(() => {
  sessionStorage.clear();
  vi.unstubAllGlobals();
});

describe("voorstelKlant", () => {
  it("houdt enkel bekende, niet-lege velden en een geldige postcode", () => {
    expect(schoonVoorstelKlant({ name: " Brent ", mail: "", post: "48000", city: "Verviers", x: "y" })).toEqual({ name: "Brent", city: "Verviers" });
  });

  it("vult enkel lege velden: wat de klant typte blijft staan", () => {
    const c = { name: "", mail: "eigen@x.be", tel: "", addr: "", post: "", city: "", land: "BE" };
    expect(vulLegeVelden(c, { name: "Brent", mail: "ander@x.be", post: "4800" })).toEqual({ ...c, name: "Brent", post: "4800" });
  });

  it("neemt het werfadres enkel over bij dezelfde of nog geen postcode", () => {
    const klant = { name: "Brent", addr: "Kerkstraat 1", post: "9000", city: "Gent" };
    const andere = { name: "", mail: "", tel: "", addr: "", post: "2000", city: "", land: "BE" };
    expect(vulLegeVelden(andere, klant)).toEqual({ ...andere, name: "Brent" });
    const zelfde = { ...andere, post: "9000" };
    expect(vulLegeVelden(zelfde, klant)).toEqual({ ...zelfde, name: "Brent", addr: "Kerkstraat 1", city: "Gent" });
    const nl = { ...andere, post: "", land: "NL" };
    expect(vulLegeVelden(nl, klant)).toEqual({ ...nl, name: "Brent" });
  });

  it("haalt de klant op met de code uit de link, zonder gegevens in de link", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ name: "Brent Test", mail: "b@x.be", post: "4800" })));
    vi.stubGlobal("fetch", fetchMock);
    const gezien = vi.fn();
    window.addEventListener("vernast-voorstel-klant", gezien, { once: true });
    await haalVoorstelKlant(`?size=100&v=${CODE}`);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ token: CODE });
    expect(leesVoorstelKlant()).toEqual({ name: "Brent Test", mail: "b@x.be", post: "4800" });
    expect(gezien).toHaveBeenCalled();
  });

  it("haalt de code uit de adresbalk, de rest van de link blijft", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 404 })));
    window.history.replaceState(null, "", `/verhuur/pakket?size=100&v=${CODE}`);
    await haalVoorstelKlant();
    expect(window.location.search).toBe("?size=100");
  });

  it("doet niets zonder geldige code of bij een afgesloten voorstel", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 404 }));
    vi.stubGlobal("fetch", fetchMock);
    await haalVoorstelKlant("?v=abc");
    expect(fetchMock).not.toHaveBeenCalled();
    sessionStorage.setItem("vernast-voorstel-klant", JSON.stringify({ name: "Oud" }));
    await haalVoorstelKlant(`?v=${CODE}`);
    expect(leesVoorstelKlant()).toEqual({});
  });
});
