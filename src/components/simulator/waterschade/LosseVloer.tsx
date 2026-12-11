import { useEffect, useMemo, useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { BoxGeometry, type Group, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SRGBColorSpace, TextureLoader } from "three";
import { INTERIEUR } from "@/huis3d/3d/bestanden";
import type { LosStuk } from "./losseStukken";

/*
  The planks and tiles that came up (losseStukken.ts), in 3D: each one a real board or tile with the
  floor's own texture, hinging up on one edge, with the dark gap it leaves under its raised side.
  They come up as "since when" moves to longer, and lie back down otherwise.
*/

/** The floor textures' period (Interieur.tsx PERIODE): world metres per texture tile. */
const PERIODE: Record<string, [number, number]> = { planken: [1.2, 2.0], tegelwarm: [2.4, 2.4], tegelklein: [1.2, 1.2] };
const DIK = { plank: 0.016, tegel: 0.011 };

/** A box (w × d × len) whose top and sides carry the texture as the floor maps it at (x0, z0). */
function stukGeo(s: LosStuk): BoxGeometry {
  const bw = s.x1 - s.x0, bl = s.z1 - s.z0, dik = DIK[s.soort];
  // Slightly smaller than its slot, so the joint around it stays visible.
  const g = new BoxGeometry(bw - 0.004, dik, bl - 0.004);
  const [pw, ph] = PERIODE[s.vloer] ?? [1.2, 2.0];
  const pos = g.getAttribute("position"), uv = g.getAttribute("uv");
  for (let i = 0; i < pos.count; i++) {
    // Top: world UV of the spot it lay; sides: a sliver of the same texture (end grain/edge).
    const x = s.x0 + bw / 2 + pos.getX(i), z = s.z0 + bl / 2 + pos.getZ(i);
    uv.setXY(i, x / pw, z / ph);
  }
  uv.needsUpdate = true;
  return g;
}

interface Props {
  stukken: LosStuk[];
  yf: number;
  /** NatSchade's state per frame: how far up (0..1, from how old the water is) and how visible. */
  stand: { readonly current: { op: number; zicht: number } };
}

export default function LosseVloer({ stukken, yf, stand }: Props) {
  const tex = useLoader(TextureLoader, [INTERIEUR.tex.planken, INTERIEUR.tex.tegelwarm, INTERIEUR.tex.tegelklein]);
  const mats = useMemo(() => {
    const maak = (t: (typeof tex)[number], tint: number) => {
      const c = t.clone();
      c.wrapS = c.wrapT = RepeatWrapping;
      c.colorSpace = SRGBColorSpace;
      c.anisotropy = 4;
      c.needsUpdate = true;
      // Soaked and dried: a shade darker and duller than the floor around.
      return new MeshStandardMaterial({ map: c, roughness: 0.75, color: tint });
    };
    return { planken: maak(tex[0], 0x9c8f7d), tegelwarm: maak(tex[1], 0xc9c4bc), tegelklein: maak(tex[2], 0xc9c4bc) } as Record<string, MeshStandardMaterial>;
  }, [tex]);
  const gatMat = useMemo(() => new MeshBasicMaterial({ color: 0x0b0906, transparent: true, opacity: 0, depthWrite: false }), []);
  useEffect(() => () => { for (const m of Object.values(mats)) { m.map?.dispose(); m.dispose(); } gatMat.dispose(); }, [mats, gatMat]);

  const delen = useMemo(() => stukken.map((s) => {
    const bw = s.x1 - s.x0, bl = s.z1 - s.z0;
    // The pivot: the middle of the edge it hinges on, on the floor.
    const px = s.scharnier === "x0" ? s.x0 : s.scharnier === "x1" ? s.x1 : s.x0 + bw / 2;
    const pz = s.scharnier === "z0" ? s.z0 : s.scharnier === "z1" ? s.z1 : s.z0 + bl / 2;
    const span = s.scharnier === "x0" || s.scharnier === "x1" ? bw : bl;
    return {
      s, px, pz, geo: stukGeo(s),
      // The box's centre relative to the pivot.
      ox: s.x0 + bw / 2 - px, oz: s.z0 + bl / 2 - pz,
      hoek: Math.asin(Math.min(0.9, s.hoog / span)),
      gat: new PlaneGeometry(bw, bl),
    };
  }), [stukken]);
  useEffect(() => () => { for (const d of delen) { d.geo.dispose(); d.gat.dispose(); } }, [delen]);

  const groepen = useRef<(Group | null)[]>([]);
  const wortel = useRef<Group>(null);
  useFrame(() => {
    const { op, zicht } = stand.current;
    if (wortel.current) wortel.current.visible = zicht > 0.01 && op > 0.001;
    gatMat.opacity = 0.8 * Math.min(1, op * 1.5) * zicht;
    delen.forEach((d, i) => {
      const g = groepen.current[i];
      if (!g) return;
      const a = d.hoek * op;
      // Lifting the edge away from the hinge: the sign follows which side the hinge is on.
      if (d.s.scharnier === "z0") g.rotation.set(-a, 0, 0);
      else if (d.s.scharnier === "z1") g.rotation.set(a, 0, 0);
      else if (d.s.scharnier === "x0") g.rotation.set(0, 0, a);
      else g.rotation.set(0, 0, -a);
    });
  });

  return (
    <group ref={wortel} visible={false}>
      {delen.map((d, i) => (
        <group key={`${d.s.x0}:${d.s.z0}`}>
          {/* The dark gap the board leaves: under it, so it shows only beside the raised edge. */}
          <mesh geometry={d.gat} material={gatMat} rotation={[-Math.PI / 2, 0, 0]} position={[d.s.x0 + (d.s.x1 - d.s.x0) / 2, yf + 0.0085, d.s.z0 + (d.s.z1 - d.s.z0) / 2]} renderOrder={3} />
          <group ref={(el) => { groepen.current[i] = el; }} position={[d.px, yf + 0.004, d.pz]}>
            <mesh geometry={d.geo} material={mats[d.s.vloer] ?? mats.planken} position={[d.ox, DIK[d.s.soort] / 2, d.oz]} castShadow receiveShadow renderOrder={4} />
          </group>
        </group>
      ))}
    </group>
  );
}
