import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { gzVan } from "./modellen";

/*
  Cloudflare serves .glb uncompressed (model/gltf-binary is not on its list; checked on
  vernast-bouwdrogers.be 01-12-2026: the furniture went out at 661 kB, its JSON manifest as br).
  Next to every model lies a gzipped copy (scripts/simulator-3d/glb-gz.mjs): fetched and unpacked
  here with the browser's own DecompressionStream — no WASM decoder, so no CSP change. The
  furniture drops from 669 to 180 kB. Without DecompressionStream, or if the copy is missing,
  the plain file is loaded as before.
*/

const GZIP = [0x1f, 0x8b];

async function haalGz(url: string): Promise<ArrayBuffer> {
  const r = await fetch(gzVan(url));
  if (!r.ok || !r.body) throw new Error(`${r.status} ${gzVan(url)}`);
  const buf = await r.arrayBuffer();
  const b = new Uint8Array(buf, 0, 2);
  // A server that marks .gz as Content-Encoding: gzip has already unpacked it.
  if (b[0] !== GZIP[0] || b[1] !== GZIP[1]) return buf;
  const stroom = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Response(stroom).arrayBuffer();
}

/** GLTFLoader that fetches the gzipped copy of a model; same cache key (the plain URL) in useLoader. */
export class GlbLoader extends GLTFLoader {
  load(url: string, onLoad: (gltf: GLTF) => void, onProgress?: (e: ProgressEvent) => void, onError?: (e: unknown) => void): void {
    if (typeof DecompressionStream === "undefined" || !url.endsWith(".glb")) {
      super.load(url, onLoad, onProgress, onError);
      return;
    }
    const pad = url.slice(0, url.lastIndexOf("/") + 1);
    haalGz(url).then(
      (buf) => this.parse(buf, this.resourcePath || pad, onLoad, onError),
      () => super.load(url, onLoad, onProgress, onError),
    );
  }
}
