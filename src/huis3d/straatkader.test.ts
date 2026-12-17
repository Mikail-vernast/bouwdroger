import { describe, expect, it } from "vitest";
import { STRAAT_HOOG, binnenStraat } from "./3d/bestanden";

describe("binnenStraat", () => {
  it("leaves a view that fits alone", () => {
    expect(binnenStraat(2, 40, 800, 0)).toEqual({ cy: 2, zoom: 40 });
  });
  it("moves a view that sticks out back inside, without zooming", () => {
    const r = binnenStraat(8, 25, 800, 0);
    expect(r.zoom).toBe(25);
    expect(r.cy + 16).toBeLessThan(STRAAT_HOOG / 2);
  });
  it("zooms in when the view is taller than the picture", () => {
    const r = binnenStraat(5, 10, 1200, -1);
    expect(1200 / r.zoom).toBeLessThan(STRAAT_HOOG);
    expect(r.cy).toBeCloseTo(-1);
  });
});
