import {
  BoxGeometry, type BufferGeometry, CanvasTexture, CylinderGeometry, MeshPhysicalMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace,
  TorusGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
  A Belgian fire engine (autopomp), built in code: a crew cab with two rows of windows and a body
  with roller-shutter lockers, on six wheels, a ladder and a monitor on the roof, a blue light bar.
  Rounded boxes and glossy paint keep it from looking like a toy; the details that would cost
  hundreds of boxes (shutter ribs, the reflective blocks, the lettering, the door seams) are
  painted once on a canvas laid over the side the camera sees (+z). Front towards +x, on y = 0.

  Everything is merged per material: about ten draw calls for the whole engine.
*/

/** Outer sizes (m): from the rear of the body to the front bumper, and the width. */
export const WAGEN = { achter: -4.1, voor: 4.2, breed: 2.5, dak: 3.25 };
/** Where the roof monitor stands, in the engine's own frame. */
export const KANON = { x: 0.55, y: 3.42, z: -0.25 };

/** The side the camera sees: lockers, reflective blocks, lettering, door seams. */
function zijkant(tekst: string): CanvasTexture {
  const x0 = -4.1, x1 = 4.05, y0 = 0.8, y1 = 3.25;
  const W = 2048, H = Math.round((W * (y1 - y0)) / (x1 - x0));
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const px = (x: number) => ((x - x0) / (x1 - x0)) * W;
  const py = (y: number) => ((y1 - y) / (y1 - y0)) * H;
  const rect = (xa: number, xb: number, ya: number, yb: number, kleur: string) => {
    g.fillStyle = kleur;
    g.fillRect(px(xa), py(yb), px(xb) - px(xa), py(ya) - py(yb));
  };
  // Lockers with aluminium roller shutters: ribs every 4,5 cm, a lift bar at the bottom.
  const vakken = [[-3.95, -2.78], [-2.7, -1.53], [-1.45, -0.28], [-0.2, 0.98]];
  for (const [a, b] of vakken) {
    const grad = g.createLinearGradient(0, py(3.1), 0, py(1.05));
    grad.addColorStop(0, "#d9dde1"); grad.addColorStop(0.5, "#bfc4c9"); grad.addColorStop(1, "#a9aeb4");
    g.fillStyle = grad;
    g.fillRect(px(a), py(3.1), px(b) - px(a), py(1.05) - py(3.1));
    g.fillStyle = "rgba(60,64,70,0.45)";
    for (let y = 1.08; y < 3.1; y += 0.045) g.fillRect(px(a), py(y), px(b) - px(a), 2);
    rect(a + 0.08, b - 0.08, 1.1, 1.16, "#5a5f66");
    // The locker's aluminium frame, and the shadow of the top box over the shutter.
    g.strokeStyle = "#e4e7ea"; g.lineWidth = 5;
    g.strokeRect(px(a), py(3.1), px(b) - px(a), py(1.05) - py(3.1));
    const kop = g.createLinearGradient(0, py(3.1), 0, py(2.85));
    kop.addColorStop(0, "rgba(0,0,0,0.35)"); kop.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = kop; g.fillRect(px(a), py(3.1), px(b) - px(a), py(2.85) - py(3.1));
  }
  // Two rows of reflective blocks, yellow and red, along the cab and the bottom of the body.
  const blokken = (xa: number, xb: number, ya: number, rij: number, rijen: number) => {
    for (let r = 0; r < rijen; r++) {
      for (let i = 0, x = xa; x < xb - 1e-6; i++, x += rij) {
        rect(x, Math.min(x + rij, xb), ya + r * rij, ya + (r + 1) * rij, (i + r) % 2 ? "#d8141c" : "#f5d90a");
      }
    }
  };
  blokken(1.3, 4.0, 1.0, 0.2, 2);
  blokken(-4.05, 1.1, 0.84, 0.15, 1);
  // Lettering on the crew cab, above the blocks.
  g.fillStyle = "#ffffff";
  g.font = `900 ${Math.round(py(1.4) - py(1.66))}px Arial, Helvetica, sans-serif`;
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(tekst, px(2.65), py(1.53), px(3.95) - px(1.35));
  // Road grime and the shade under the body: darker towards the bottom, the way a real truck is.
  const vuil = g.createLinearGradient(0, py(1.5), 0, py(0.8));
  vuil.addColorStop(0, "rgba(20,10,8,0)"); vuil.addColorStop(1, "rgba(20,10,8,0.32)");
  g.fillStyle = vuil; g.fillRect(0, py(1.5), W, py(0.8) - py(1.5));
  // Wheel arches: the body is cut out round each wheel (one long arch over the tandem).
  g.fillStyle = "#0e0e0f";
  for (const [xa, xb] of [[3.0, 3.0], [-2.75, -1.55]]) {
    const r = px(0.64) - px(0);
    g.beginPath();
    g.arc(px(xa), py(0.5), r, Math.PI, 1.5 * Math.PI);
    g.lineTo(px(xb), py(0.5) - r);
    g.arc(px(xb), py(0.5), r, 1.5 * Math.PI, 2 * Math.PI);
    g.closePath(); g.fill();
  }
  // Door seams and handles.
  g.fillStyle = "rgba(40,0,0,0.75)";
  for (const x of [1.35, 2.85, 4.0]) g.fillRect(px(x), py(2.95), 3, py(0.85) - py(2.95));
  for (const x of [2.55, 3.75]) rect(x - 0.12, x, 1.78, 1.82, "#2a2a2a");
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function bouwWagen(tekst: string) {
  const delen: Record<string, BufferGeometry[]> = { rood: [], glas: [], zwart: [], rubber: [], metaal: [], plaat: [], blauwA: [], blauwB: [], lamp: [], achterlicht: [] };
  const voeg = (mat: string, geo: BufferGeometry) => delen[mat].push(geo.index ? geo.toNonIndexed() : geo);
  // Bounds in either order: mirrored parts (s = -1) come in with z0 > z1, and a box with a negative
  // depth is turned inside out (black from outside).
  const blok = (mat: string, xa: number, xb: number, ya: number, yb: number, za: number, zb: number, r = 0) => {
    const [x0, x1] = [Math.min(xa, xb), Math.max(xa, xb)], [y0, y1] = [Math.min(ya, yb), Math.max(ya, yb)], [z0, z1] = [Math.min(za, zb), Math.max(za, zb)];
    voeg(mat, (r > 0 ? new RoundedBoxGeometry(x1 - x0, y1 - y0, z1 - z0, 3, r) : new BoxGeometry(x1 - x0, y1 - y0, z1 - z0))
      .translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  };
  const rol = (mat: string, x: number, y: number, z: number, r: number, b: number, n = 20) =>
    voeg(mat, new CylinderGeometry(r, r, b, n).rotateX(Math.PI / 2).translate(x, y, z));
  const b = WAGEN.breed / 2;

  // Chassis, the crew cab (a little lower than the body) and the body.
  blok("zwart", -4.0, 3.95, 0.42, 0.82, -1.08, 1.08);
  blok("rood", 1.25, 4.05, 0.78, 3.05, -b, b, 0.14);
  blok("rood", -4.1, 1.15, 0.78, WAGEN.dak, -b, b, 0.07);
  blok("zwart", 1.13, 1.27, 0.85, 2.95, -b + 0.05, b - 0.05);
  // Front: windscreen, black grille with chrome bars, headlights, bumper, small blue flashers.
  blok("glas", 4.0, 4.08, 1.85, 2.88, -1.1, 1.1, 0.03);
  blok("zwart", 4.02, 4.09, 0.95, 1.6, -0.85, 0.85);
  for (const y of [1.08, 1.24, 1.4]) blok("metaal", 4.08, 4.1, y, y + 0.04, -0.82, 0.82);
  for (const s of [-1, 1]) {
    blok("lamp", 4.04, 4.1, 1.02, 1.22, s * 1.0 - 0.15, s * 1.0 + 0.15, 0.03);
    blok(s > 0 ? "blauwA" : "blauwB", 4.04, 4.1, 1.3, 1.4, s * 1.0 - 0.1, s * 1.0 + 0.1);
  }
  blok("rubber", 3.98, 4.2, 0.48, 0.86, -1.2, 1.2, 0.05);
  // A black frame round the windscreen, a sun visor over it, two wipers parked at its foot.
  blok("zwart", 4.03, 4.075, 1.78, 2.95, -1.18, 1.18, 0.02);
  blok("zwart", 3.98, 4.2, 2.93, 2.99, -1.16, 1.16, 0.02);
  for (const z of [-0.5, 0.45]) blok("zwart", 4.085, 4.1, 1.88, 1.91, z - 0.42, z + 0.42);
  // A step under the bumper.
  blok("plaat", 4.0, 4.28, 0.4, 0.46, -0.7, 0.7);
  // Crew cab windows (front door, rear crew door) on both sides, mirrors on arms.
  for (const s of [-1, 1]) {
    const z0 = s > 0 ? b - 0.01 : -b - 0.02, z1 = s > 0 ? b + 0.02 : -b + 0.01;
    blok("glas", 2.98, 3.88, 1.92, 2.78, z0, z1, 0.005);
    blok("glas", 1.42, 2.72, 1.92, 2.78, z0, z1, 0.005);
    blok("zwart", 3.92, 3.97, 2.35, 2.4, s * b, s * (b + 0.28));
    blok("zwart", 3.88, 3.98, 2.05, 2.55, s * (b + 0.25) - 0.04, s * (b + 0.25) + 0.04, 0.02);
    // Rear lights.
    blok("achterlicht", -4.13, -4.08, 0.95, 1.2, s * 1.0 - 0.18, s * 1.0 + 0.18);
    blok(s > 0 ? "blauwA" : "blauwB", -4.13, -4.08, 3.0, 3.18, s * 1.0 - 0.15, s * 1.0 + 0.15);
  }
  // Six wheels: tyre, steel rim, hub; mudguards over the front pair.
  for (const x of [3.0, -1.55, -2.75]) {
    for (const s of [-1, 1]) {
      rol("rubber", x, 0.5, s * 1.0, 0.5, 0.4);
      rol("metaal", x, 0.5, s * 1.205, 0.32, 0.02);
      rol("zwart", x, 0.5, s * 1.21, 0.2, 0.02, 16);
      rol("metaal", x, 0.5, s * 1.215, 0.12, 0.02, 10);
    }
  }
  // Black mudguards round the wheel arches (one over the tandem), flaps behind the wheels.
  const kap = (x: number, z: number) => voeg("zwart", new TorusGeometry(0.645, 0.035, 6, 18, Math.PI).translate(x, 0.5, z));
  for (const s of [-1, 1]) {
    kap(3.0, s * (b + 0.015));
    kap(-1.55, s * (b + 0.015));
    kap(-2.75, s * (b + 0.015));
    blok("zwart", -2.75, -1.55, 1.11, 1.18, s * (b + 0.015) - 0.035, s * (b + 0.015) + 0.035);
    blok("rubber", 2.3, 2.34, 0.25, 0.75, s * (b - 0.25), s * (b - 0.02));
    blok("rubber", -3.45, -3.41, 0.25, 0.75, s * (b - 0.25), s * (b - 0.02));
  }
  // Fold-down steps in chequer plate under the lockers and the crew door, a black rubbing strip
  // along the bottom of the body: they hide the chassis, as on the real thing.
  for (const s of [-1, 1]) {
    for (const [xa, xb] of [[-0.85, 1.2], [1.4, 2.3], [-4.05, -3.45]]) blok("plaat", xa, xb, 0.46, 0.74, s * (b - 0.3), s * (b + 0.04), 0.015);
    blok("zwart", -4.1, 1.15, 0.76, 0.8, s * (b - 0.02), s * (b + 0.018));
  }
  // Roof: the ladder on two supports, a hose reel box, the light bar on the cab.
  for (const z of [-0.5, 0.5]) blok("metaal", -3.7, 2.8, 3.34, 3.42, z - 0.035, z + 0.035);
  for (let x = -3.55; x < 2.7; x += 0.32) blok("metaal", x - 0.018, x + 0.018, 3.35, 3.4, -0.5, 0.5);
  for (const x of [-3.2, 1.0]) blok("zwart", x - 0.12, x + 0.12, WAGEN.dak, 3.34, -0.55, 0.55);
  blok("metaal", -2.6, -1.2, WAGEN.dak, 3.32, 0.62, 1.1, 0.03);
  blok("zwart", 2.6, 3.5, 3.04, 3.1, -1.0, 1.0);
  blok("blauwA", 2.62, 3.48, 3.08, 3.22, -0.98, -0.12, 0.04);
  blok("lamp", 2.62, 3.48, 3.08, 3.2, -0.1, 0.1);
  blok("blauwB", 2.62, 3.48, 3.08, 3.22, 0.12, 0.98, 0.04);

  const geos: Record<string, BufferGeometry> = {};
  for (const [k, lijst] of Object.entries(delen)) {
    // mergeGeometries throws on an empty list, and a throw here takes down the whole 3D view.
    if (!lijst.length) continue;
    geos[k] = mergeGeometries(lijst);
    lijst.forEach((g) => g.dispose());
  }
  const mats: Record<string, MeshStandardMaterial> = {
    // Glossy fire-engine red: a clear coat over the paint catches the light like the real thing.
    rood: new MeshPhysicalMaterial({ color: "#b8121a", roughness: 0.38, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.12 }),
    glas: new MeshPhysicalMaterial({ color: "#141b22", roughness: 0.05, metalness: 0.2, clearcoat: 1 }),
    zwart: new MeshStandardMaterial({ color: "#1c1c1e", roughness: 0.7 }),
    rubber: new MeshStandardMaterial({ color: "#151515", roughness: 0.92 }),
    metaal: new MeshStandardMaterial({ color: "#c3c8ce", roughness: 0.3, metalness: 0.8 }),
    // Chequer plate: brighter and rougher than the chrome.
    plaat: new MeshStandardMaterial({ color: "#b9bec4", roughness: 0.42, metalness: 0.65 }),
    blauwA: new MeshStandardMaterial({ color: "#1534b8", emissive: "#3a6bff", emissiveIntensity: 0, roughness: 0.2 }),
    blauwB: new MeshStandardMaterial({ color: "#1534b8", emissive: "#3a6bff", emissiveIntensity: 0, roughness: 0.2 }),
    lamp: new MeshStandardMaterial({ color: "#fffbe8", emissive: "#fff6d0", emissiveIntensity: 1.3 }),
    achterlicht: new MeshStandardMaterial({ color: "#7a0a0a", emissive: "#ff2020", emissiveIntensity: 0.6 }),
  };
  // The painted side, a hair outside the body (the windows stand further out).
  geos.zijde = new PlaneGeometry(8.15, 2.45).translate(-0.025, 2.025, b + 0.005);
  // No depth write: its empty parts must not hide the cab windows standing just outside it.
  mats.zijde = new MeshStandardMaterial({ map: zijkant(tekst), transparent: true, depthWrite: false, roughness: 0.45, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  // Transparent (at full opacity): only then does renderOrder put it after the street's foreground
  // plate, which is transparent and has no depth test. Opaque, the lamp post was painted over it.
  for (const m of Object.values(mats)) m.transparent = true;
  return { geos, mats };
}
