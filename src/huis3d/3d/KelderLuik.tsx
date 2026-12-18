import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { type Group, MeshStandardMaterial } from "three";
import { KELDER, kelderLadder } from "../kelder";
import { FH, SLAB } from "../maten";
import type { Vak } from "../woning";
import { Bouwer } from "./geo";
import { bouwLadder } from "./ladder";

/*
  The hatch to the cellar, in the ground floor: an opening with a wooden frame, the top of the
  ladder going down into the dark, and a plank lid standing open against the back wall. It closes
  flush with the floor when the works need the wall or the floor there (`dicht`).
*/

/**
 * How deep the shaft goes below the floor (m). The camera looks down one metre per metre along x
 * and z, so through an opening 70 cm wide you see 70 cm deep. Deeper showed under the back facade.
 */
const DIEP = 0.76;
const LID = 0.04;
/** Open, the lid leans back this far past upright (radians from lying closed). */
const OPEN = (109 * Math.PI) / 180;
/** The lid lies flush with the finished floor (Interieur: 5 mm over the slab). */
const VLOER = 0.005;

function bouwGat(luik: Vak, yf: number) {
  const B = new Bouwer();
  const { x0, x1, z0, z1 } = luik, d = 0.004, y0 = yf - DIEP;
  // The shaft, seen from inside only: the slab's edge, then the cellar wall's shade.
  for (const [mat, a, b] of [["rand", yf - SLAB, yf], ["schacht", y0, yf - SLAB]] as const) {
    const m: [number, number, number] = [(x0 + x1) / 2, (a + b) / 2, (z0 + z1) / 2];
    B.quad(mat, [x0 + d, a, z0], [x0 + d, a, z1], [x0 + d, b, z1], [x0 + d, b, z0], m);
    B.quad(mat, [x1 - d, a, z0], [x1 - d, a, z1], [x1 - d, b, z1], [x1 - d, b, z0], m);
    B.quad(mat, [x0, a, z0 + d], [x1, a, z0 + d], [x1, b, z0 + d], [x0, b, z0 + d], m);
    B.quad(mat, [x0, a, z1 - d], [x1, a, z1 - d], [x1, b, z1 - d], [x0, b, z1 - d], m);
  }
  B.quad("diep", [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, 100, 0]);
  // The frame round the opening, a centimetre proud of the floor.
  const r = 0.05, a = yf - 0.02, b = yf + 0.014;
  B.blok("kader", x0 - r, x1 + r, a, b, z0 - r, z0);
  B.blok("kader", x0 - r, x1 + r, a, b, z1, z1 + r);
  B.blok("kader", x0 - r, x0, a, b, z0, z1);
  B.blok("kader", x1, x1 + r, a, b, z0, z1);
  bouwLadder(B, kelderLadder(luik), KELDER * FH + SLAB, y0, false);
  return B.bouw();
}

/** The lid, lying closed with its hinge on the origin: planks, two battens and a brace below, a ring on top. */
function bouwDeksel(luik: Vak) {
  const B = new Bouwer();
  const b = luik.x1 - luik.x0 - 0.012, l = luik.z1 - luik.z0 - 0.012, n = 6, voeg = 0.006;
  for (let i = 0; i < n; i++) B.blok("hout", (b * i) / n + voeg / 2, (b * (i + 1)) / n - voeg / 2, -LID, 0, 0, l, { onder: "hout" });
  B.blok("voeg", 0.004, b - 0.004, -LID + 0.006, -0.006, 0.004, l - 0.004, { onder: "voeg" });
  const o = -LID - 0.028;
  for (const z of [0.1, l - 0.2]) B.blok("klamp", 0.05, b - 0.05, o, -LID, z, z + 0.1, { onder: "klamp" });
  B.hexa("klamp", [[0.1, o, 0.2], [0.22, o, 0.2], [b - 0.1, o, l - 0.2], [b - 0.22, o, l - 0.2], [0.1, -LID, 0.2], [0.22, -LID, 0.2], [b - 0.1, -LID, l - 0.2], [b - 0.22, -LID, l - 0.2]], { onder: "klamp" });
  B.blok("staal", b / 2 - 0.06, b / 2 + 0.06, 0, 0.003, l - 0.11, l - 0.07);
  return B.bouw();
}

export default function KelderLuik({ luik, yf, zicht }: {
  luik: Vak;
  yf: number;
  /** 1 open, 0 closed (IsoHouseProps.wijk, group "luik"), read per frame. */
  zicht?: { readonly current: Record<string, number> };
}) {
  const mats = useMemo(() => {
    const s = (color: string, o: Partial<MeshStandardMaterial> = {}) => Object.assign(new MeshStandardMaterial({ color, roughness: 0.75 }), o);
    return new Map<string, MeshStandardMaterial>([
      ["rand", s("#857e75")], ["schacht", s("#33271f")], ["diep", s("#1c1613")],
      ["kader", s("#7d6352")], ["hout", s("#b98d5f")], ["voeg", s("#5f4630")], ["klamp", s("#9a7049")], ["staal", s("#3b3e42", { metalness: 0.6, roughness: 0.4 })],
      ["ladder", s("#c79a68")], ["ladderTrede", s("#dcb685")],
    ]);
  }, []);
  useEffect(() => () => { for (const m of mats.values()) m.dispose(); }, [mats]);
  const gat = useMemo(() => bouwGat(luik, yf), [luik, yf]);
  const deksel = useMemo(() => bouwDeksel(luik), [luik]);
  useEffect(() => () => { for (const g of [...gat.values(), ...deksel.values()]) g.dispose(); }, [gat, deksel]);

  const invalidate = useThree((s) => s.invalidate);
  const scharnier = useRef<Group>(null);
  const stand = useRef<number | null>(null);
  useFrame((_, delta) => {
    const doel = zicht?.current.luik ?? 1;
    const was = stand.current ?? doel;
    const stap = Math.min(0.05, delta) / 0.7;
    const nu = doel > was ? Math.min(doel, was + stap) : Math.max(doel, was - stap);
    stand.current = nu;
    if (scharnier.current) scharnier.current.rotation.x = -OPEN * nu * nu * (3 - 2 * nu);
    if (nu !== doel) invalidate();
  });

  return (
    <>
      {[...gat].map(([k, g]) => <mesh key={k} geometry={g} material={mats.get(k)} receiveShadow />)}
      <group ref={scharnier} position={[luik.x0 + 0.006, yf + VLOER, luik.z0 + 0.006]} rotation-x={-OPEN}>
        {[...deksel].map(([k, g]) => <mesh key={k} geometry={g} material={mats.get(k)} castShadow receiveShadow />)}
      </group>
    </>
  );
}
