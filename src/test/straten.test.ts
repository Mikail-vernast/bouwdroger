import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "../../api/straten";

const vraag = (qs: string) => GET(new Request(`https://x/api/straten?${qs}`, { headers: { "cf-connecting-ip": `10.0.0.${Math.floor(Math.random() * 250)}` } }));

describe("api/straten", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("geeft alleen straten van de gevraagde gemeente terug", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({
      SuggestionResult: ["Kerkhofstraat, Hasselt", "Kerkstraat, Hasselt", "Kerkplein, Ninove"],
    }))));
    const d = await (await vraag("q=kerk&pc=3500&gem=Hasselt&land=BE")).json();
    expect(d.straten).toEqual(["Kerkhofstraat", "Kerkstraat"]);
  });

  it("vraagt niets bij een huisnummer of een vreemde postcode", async () => {
    const f = vi.fn();
    vi.stubGlobal("fetch", f);
    expect((await (await vraag("q=Kerkstraat%2012&pc=3500&gem=Hasselt")).json()).straten).toEqual([]);
    expect((await (await vraag("q=kerk&pc=35&gem=Hasselt")).json()).straten).toEqual([]);
    expect(f).not.toHaveBeenCalled();
  });

  it("blijft een lege lijst als elke bron faalt", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("weg"); }));
    expect((await (await vraag("q=kerk&pc=3500&gem=Hasselt")).json()).straten).toEqual([]);
  });
});
