#!/usr/bin/env node
/*
  Writes a gzipped copy next to every .glb in public/simulator/3d (model.glb → model.glb.gz).
  Cloudflare serves .glb uncompressed; src/huis3d/3d/glb.ts loads the copy and unpacks it in the
  browser. Run after every model export; src/test/glbGz.test.ts fails while a copy is stale.
  Deterministic (no file name or time in the header), so an unchanged model gives no diff.
*/
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const WORTEL = new URL("../../public/simulator/3d/", import.meta.url).pathname;

function glbs(map) {
  return readdirSync(map, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? glbs(join(map, e.name)) : e.name.endsWith(".glb") ? [join(map, e.name)] : []);
}

for (const f of glbs(WORTEL)) {
  const raw = readFileSync(f);
  const gz = gzipSync(raw, { level: 9 });
  writeFileSync(`${f}.gz`, gz);
  console.log(`${f.slice(WORTEL.length)}: ${(raw.length / 1024).toFixed(0)} kB → ${(gz.length / 1024).toFixed(0)} kB`);
}
