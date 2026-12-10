import { beforeEach, describe, expect, it } from "vitest";
import { bewaarContact, bewaarGegevensContact, leesContact } from "@/lib/contactVooraf";

describe("bewaarGegevensContact (stap Gegevens van de boeking)", () => {
  beforeEach(() => sessionStorage.clear());

  it("bewaart e-mail én telefoon, zodat de meting ze meestuurt", () => {
    bewaarGegevensContact("jan@telenet.be", "0478 12 34 56");
    expect(leesContact()).toEqual({ mail: "jan@telenet.be", tel: "0478 12 34 56" });
  });

  it("het adres uit de boeking wint van dat van het startscherm, de rest blijft", () => {
    bewaarContact("0478 12 34 56");
    bewaarGegevensContact("jan@telenet.be", "");
    expect(leesContact()).toEqual({ mail: "jan@telenet.be", tel: "0478 12 34 56" });
  });

  it("bewaart geen rommel", () => {
    bewaarGegevensContact("geen mail", "0000");
    expect(leesContact()).toEqual({});
  });
});
