import { describe, expect, it } from "vitest";
import { kelderBezet } from "./3d/Kelder3D";
import { kelderMaatIn } from "./kelder";

describe("kelderBezet", () => {
  it("keeps the contents where they are with or without a window", () => {
    const hoek = { kant: "voor", zij: "rechts" } as const;
    for (const kamers of [1, 2, 3]) {
      const met = kelderBezet(10, 10, hoek, [], kelderMaatIn(10, 10, { w: 7, l: 6, h: 2.4, kamers, raam: true }));
      const zonder = kelderBezet(10, 10, hoek, [], kelderMaatIn(10, 10, { w: 7, l: 6, h: 2.4, kamers, raam: false }));
      expect(met.length).toBeGreaterThan(0);
      expect(zonder).toEqual(met);
    }
  });
});
