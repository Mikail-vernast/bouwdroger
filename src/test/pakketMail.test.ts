/**
 * @vitest-environment node
 *
 * "Ontvang mijn pakket per e-mail" (`api/pakket-mail.ts`). Wat hier vastligt:
 * dat het bedrag in de mail uit het pakket zelf komt en niet uit wat de browser
 * meestuurt, dat bots en ongeldige adressen niets versturen, en dat de knop een
 * fout ziet als de mail niet vertrekt.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { allItems, configPrice, parseConfig } from "../lib/verhuur";
import { withVat } from "../lib/booking";

const sendPackageQuote = vi.fn(async (_email: string, _params: Record<string, unknown>) => true);

vi.mock("../lib/mail.js", () => ({
  sendPackageQuote: (email: string, params: Record<string, unknown>) => sendPackageQuote(email, params),
}));

const { POST } = await import("../../api/pakket-mail.js");

let ip = 0;
function request(body: unknown): Request {
  ip += 1;
  return new Request("https://example.test/api/pakket-mail", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.1.0.${ip}` },
    body: JSON.stringify(body),
  });
}

const QUERY = "size=180&wat=beide&pd=2&cd=6&heat=1&weeks=2";

describe("pakket per e-mail", () => {
  beforeEach(() => sendPackageQuote.mockClear());

  it("rekent de prijs zelf uit, ook als de browser een ander bedrag meestuurt", async () => {
    const res = await POST(request({ query: QUERY, email: "klant@voorbeeld.be", prijs: 1 }));
    expect(res.status).toBe(200);
    expect(sendPackageQuote).toHaveBeenCalledTimes(1);
    const [adres, params] = sendPackageQuote.mock.calls[0];
    expect(adres).toBe("klant@voorbeeld.be");
    const config = parseConfig(new URLSearchParams(QUERY));
    const verwacht = Math.round(withVat(configPrice(config, allItems(config)))).toLocaleString("nl-BE");
    expect(params.prijs_volledig).toBe(`€ ${verwacht}`);
    expect(String(params.link)).toContain("/verhuur/pakket?");
    expect(params.aantal_toestellen).toBeGreaterThan(0);
  });

  it("verstuurt niets naar een ongeldig adres", async () => {
    const res = await POST(request({ query: QUERY, email: "geen-adres" }));
    expect(res.status).toBe(400);
    expect(sendPackageQuote).not.toHaveBeenCalled();
  });

  it("antwoordt een bot met succes zonder iets te versturen", async () => {
    const res = await POST(request({ query: QUERY, email: "klant@voorbeeld.be", website: "spam" }));
    expect(res.status).toBe(200);
    expect(sendPackageQuote).not.toHaveBeenCalled();
  });

  it("meldt een fout als de mail niet vertrekt", async () => {
    sendPackageQuote.mockResolvedValueOnce(false);
    const res = await POST(request({ query: QUERY, email: "klant@voorbeeld.be" }));
    expect(res.status).toBe(502);
  });
});
