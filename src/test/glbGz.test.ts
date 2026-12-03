import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";

// Every model has a gzipped copy that src/huis3d/3d/glb.ts loads; a stale copy would show an old
// model on the live site only. Fix: node scripts/simulator-3d/glb-gz.mjs
const WORTEL = join(__dirname, "../../public/simulator/3d");
const glbs = (map: string): string[] =>
  readdirSync(map, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? glbs(join(map, e.name)) : e.name.endsWith(".glb") ? [join(map, e.name)] : []);

describe("gzipped copies of the 3D models", () => {
  for (const f of glbs(WORTEL)) {
    it(f.slice(WORTEL.length + 1), () => {
      const kopie = gunzipSync(readFileSync(`${f}.gz`));
      expect(kopie.equals(readFileSync(f))).toBe(true);
    });
  }
});
