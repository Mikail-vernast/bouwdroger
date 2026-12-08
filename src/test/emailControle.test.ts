import { afterEach, describe, expect, it, vi } from "vitest";
import { domeinOntvangtMail, emailSuggestie, nepEmail } from "@/lib/emailControle";
import { splitsContact } from "@/lib/contactVooraf";

describe("nepEmail", () => {
  it("weigert voorbeelddomeinen, wegwerpdiensten en toetsenbordrommel", () => {
    for (const mail of ["test@test.com", "jan@example.com", "x@yopmail.com", "asdf@asdf.be", "jan@qwerty.be", "test123@gmail.com", "aaa@gmail.com", "jan@aaa.be", "jan@telenet.b3"]) {
      expect(nepEmail(mail), mail).toBe(true);
    }
  });
  it("laat gewone adressen door", () => {
    for (const mail of ["jan.peeters@telenet.be", "info@bouw-bedrijf.be", "an@gmail.com", "testa.janssens@skynet.be"]) {
      expect(nepEmail(mail), mail).toBe(false);
    }
  });
});

describe("emailSuggestie", () => {
  it("verbetert een tikfout in een grote provider", () => {
    expect(emailSuggestie("jan@gmial.com")).toBe("jan@gmail.com");
    expect(emailSuggestie("Jan@Hotmial.com")).toBe("jan@hotmail.com");
  });
  it("laat een gewoon domein met rust", () => {
    expect(emailSuggestie("jan@telenet.be")).toBeNull();
  });
});

describe("splitsContact op het startscherm", () => {
  it("bewaart geen nepadres", () => {
    expect(splitsContact("test@test.com")).toEqual({});
    expect(splitsContact("jan.peeters@telenet.be")).toEqual({ mail: "jan.peeters@telenet.be" });
  });
});

describe("domeinOntvangtMail", () => {
  afterEach(() => vi.unstubAllGlobals());
  const antwoord = (d: unknown) => vi.fn(async () => new Response(JSON.stringify(d)));

  it("zegt nee bij een domein dat niet bestaat", async () => {
    vi.stubGlobal("fetch", antwoord({ Status: 3 }));
    expect(await domeinOntvangtMail("bestaatniet-xyz.be")).toBe(false);
  });
  it("zegt ja bij een MX-record", async () => {
    vi.stubGlobal("fetch", antwoord({ Status: 0, Answer: [{ type: 15, data: "10 mx.telenet.be." }] }));
    expect(await domeinOntvangtMail("telenet.be")).toBe(true);
  });
  it("houdt niemand tegen als de DNS zelf faalt", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("weg"); }));
    expect(await domeinOntvangtMail("telenet.be")).toBeNull();
  });
});
