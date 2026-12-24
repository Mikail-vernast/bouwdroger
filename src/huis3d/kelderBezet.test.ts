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

  it("keeps the pieces in their spot when the cellar grows or shrinks a little", () => {
    const hoek = { kant: "voor", zij: "rechts" } as const;
    const bij = (w: number, l: number) => kelderBezet(12, 12, hoek, [], kelderMaatIn(12, 12, { w, l, h: 2.5, kamers: 1, raam: true }));
    // The boiler at the far corner stands in the same spot at every size.
    const ketel = bij(8, 7)[0].vak;
    for (const [w, l] of [[7, 6], [7.5, 6.5], [9, 8]]) expect(bij(w, l)[0].vak).toEqual(ketel);
    // A little wider or deeper: what stands along the far walls stays or slides along with the
    // centred window by half the change; nothing jumps to another spot.
    const far = (v: ReturnType<typeof bij>) => v.map((b) => b.vak).filter((r) => r.z0 === 0 || r.x0 === 0);
    const voor = far(bij(8, 7)), na = far(bij(8.2, 7.2));
    expect(na.length).toBe(voor.length);
    na.forEach((r, i) => {
      expect(Math.abs(r.x0 - voor[i].x0)).toBeLessThanOrEqual(0.11);
      expect(Math.abs(r.z0 - voor[i].z0)).toBeLessThanOrEqual(0.11);
    });
  });
});
