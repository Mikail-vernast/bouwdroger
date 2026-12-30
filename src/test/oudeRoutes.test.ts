/**
 * Oude pagina's die naast hun opvolger bleven bestaan, op noindex.
 *
 * Het menu en de footer linkten tot oktober 2026 nog naar de oude versie:
 * /afhalen kreeg 168 interne links, /verhuur/afhalen (de geïndexeerde) 11.
 * Elke sitebrede link ging zo naar een pagina die Google niet mocht opnemen.
 * Nu verwijzen ze permanent door en is de route uit de build gehaald — een
 * redirect in vercel.json bereikt de Worker alleen als er geen bestand op dat
 * pad staat.
 *
 * **Sinds 11-2026 is /afhalen een uitzondering.** Die redirect is eruit: er
 * staat weer een eigen pagina op dat pad, met een andere zoekintentie dan
 * /verhuur/afhalen. Deze legt uit hóé afhalen werkt (route, laadruimte,
 * openingsuren) en vraagt een afhaalmoment aan; die andere is de
 * reservatie-checkout waar betaald wordt. Beide staan met een eigen titel en
 * beschrijving in src/data/seo.ts.
 *
 * Zet je de redirect terug, dan wordt die pagina onbereikbaar — maar pas
 * wanneer ze niet meer geprerenderd wordt, want zolang er een bestand op het
 * pad staat serveert de assetlaag dat en bereikt de redirect de Worker nooit.
 * Vandaar deze test aan de andere kant: hij legt vast dát /afhalen níét
 * doorverwijst.
 */
import { describe, expect, it } from "vitest";
import { matchRedirect } from "../../worker/vercelRouting";
import vercelConfig from "../../vercel.json";

const redirect = (pad: string) => matchRedirect(new URL(`https://vernast-bouwdrogers.be${pad}`));

describe("oude routes", () => {
  it.each([
    ["/bouwdroger-huren", "/"],
    ["/reserveren", "/verhuur/simulator"],
    ["/shop", "/machines"],
    // De calculator is op 08-12-2026 weg: de simulator is de enige ingang, in elke taal.
    ["/verhuur/calculator", "/verhuur/simulator"],
    ["/fr/location/calculateur", "/fr/location/simulateur"],
    ["/en/rental/calculator", "/en/rental/simulator"],
    // De webshop heet sinds 12-2026 "Machines huren": afhalen én leveren.
    ["/verhuur/afhalen", "/verhuur/machines"],
    ["/verhuur/afhalen/winkelwagen", "/verhuur/machines/winkelwagen"],
  ])("%s → %s, permanent", (pad, doel) => {
    expect(redirect(pad)).toEqual({ location: doel, status: 308 });
  });

  it("houdt de homepage en de aparte lokale verhuurpagina's bereikbaar", () => {
    for (const pad of ["/", "/bouwdroger-huren-gent", "/bouwdroger-huren-hasselt"]) {
      expect(redirect(pad)).toBeNull();
    }
    expect(redirect("/bouwdroger-huren?utm_source=x")?.location).toBe("/?utm_source=x");
  });

  it("houdt de querystring vast", () => {
    expect(redirect("/reserveren?utm_source=x")?.location).toBe(
      "/verhuur/simulator?utm_source=x",
    );
    expect(redirect("/verhuur/calculator?gclid=abc")?.location).toBe(
      "/verhuur/simulator?gclid=abc",
    );
  });

  it("verwijst nergens meer naar de calculator door", () => {
    for (const { destination } of vercelConfig.redirects) {
      expect(destination).not.toMatch(/\/(verhuur\/calculator|location\/calculateur|rental\/calculator)\b/);
    }
  });

  it("laat de opvolgers zelf ongemoeid", () => {
    expect(redirect("/verhuur/machines")).toBeNull();
    expect(redirect("/verhuur/simulator")).toBeNull();
    expect(redirect("/fr/location/simulateur")).toBeNull();
    expect(redirect("/machines")).toBeNull();
  });

  it("verwijst /afhalen niet door, daar staat sinds 11-2026 een eigen pagina", () => {
    expect(redirect("/afhalen")).toBeNull();
  });
});
