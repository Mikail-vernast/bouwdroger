// Straat + opengewerkte rijwoning midden in de rij, voor Three.js (r170 of nieuwer).
//
//   import { laadStraat } from './straat.js';
//   const straat = await laadStraat({ renderer, scene, camera, basis: './' });
//   straat.naar('binnen');            // 'straat' | 'huis' | 'binnen' | 'woonkamer' | 'keuken'
//   straat.update(delta);             // elke frame, delta in seconden
//
// Alles staat in meters, Y omhoog. De straat loopt langs -Z, de gevel van de woning kijkt naar +X.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// camera (oog), kijkpunt en horizontale beeldhoek in graden bij 16:9
export const STANDEN = {
  straat:    { oog: [8.9, 1.8, 15.5],    doel: [2.2, 3.6, -3],      hoek: 64, open: 0, naam: 'Straat' },
  huis:      { oog: [15.8, 2.6, 5.2],    doel: [-1.6, 5.0, -2.9],   hoek: 50, open: 0, naam: 'Huis' },
  // Van voren, tussen de buren door: die blijven staan. `zwaai` houdt de camera in die opening.
  binnen:    { oog: [12.2, 14.6, -2.3],  doel: [-4.8, 0.9, -3.0],    hoek: 53, open: 1, zwaai: 0.12, naam: 'Binnenkijken' },
  woonkamer: { oog: [6.2, 6.9, -2.0],    doel: [-2.75, 0.95, -2.45], hoek: 48, open: 1, zwaai: 0.16, naam: 'Woonkamer' },
  keuken:    { oog: [-0.4, 7.0, -1.75],  doel: [-8.6, 1.15, -3.25],  hoek: 54, open: 1, zwaai: 0.16, naam: 'Keuken' },
};
const BEREIK = 2.5 * Math.PI;             // schaal van het vastgelegde licht
// Vrije vloerplekken voor toestellen, op volgorde van opvullen: [x, z, draaiing om de verticale as]
export const PLEKKEN = [
  [-1.55, -3.0, 1.75], [-7.0, -4.35, 1.35], [-3.35, -4.95, 1.5], [-3.35, -3.3, 1.6],
  [-9.9, -4.2, 1.2], [-5.3, -4.95, 1.6], [-1.6, -4.95, 1.7], [-9.9, -2.2, 1.4],
];
const VLOER = 0.916;
const MODEL = { small: 'droger-small.glb', medium: 'droger-medium.glb', axiaal: 'ventilator.glb', kachel: 'kachel.glb' };
const TILBAAR = ['Woning_Boven', 'Woning_GlasBoven'];
const zacht = t => t * t * t * (t * (6 * t - 15) + 10);
const klem = THREE.MathUtils.clamp;

// Het licht is vooraf berekend; de omgeving levert enkel nog spiegelingen.
function metVastLicht(m, soort, wind) {
  m.onBeforeCompile = s => {
    if (wind) { s.uniforms.uTijd = wind; s.vertexShader = 'uniform float uTijd;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
 transformed += vec3(sin(uTijd * 1.7 + position.y * 9.0 + position.x * 5.0), 0.4 * sin(uTijd * 2.3 + position.x * 8.0), cos(uTijd * 1.4 + position.z * 7.0)) * 0.006;`); }
    let f = s.fragmentShader;
    let k = THREE.ShaderChunk.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '');
    if (soort === 'vc') {
      k = k.replace('#if defined( RE_IndirectDiffuse )', `#if defined( RE_IndirectDiffuse )\n irradiance += vColor.rgb * ${BEREIK.toFixed(4)};`);
      f = f.replace('#include <color_fragment>', '');
    }
    // Blaadjes vlak voor de lens weglaten: de camera vliegt van de straat naar het huis langs een boom.
    if (wind) f = f.replace('#include <map_fragment>', '#include <map_fragment>\n if ( length( vViewPosition ) < 3.0 + 2.5 * fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) ) discard;');
    s.fragmentShader = f.replace('#include <lights_fragment_maps>', k);
  };
  m.customProgramCacheKey = () => 'vast-' + soort + (wind ? '-wind' : '');
}

// Filmische weergave: AgX met iets meer contrast en kleur, zoals het proefbeeld uit Blender.
export function zetToon(renderer, belichting = 1.3) {
  const leeg = 'vec3 CustomToneMapping( vec3 color ) { return color; }';
  THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(leeg,
    'vec3 CustomToneMapping( vec3 color ) { vec3 c = AgXToneMapping( color ); c = pow( max( c, 0.0 ), vec3( 1.28 ) ) * 1.24; float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); return clamp( mix( vec3( l ), c, 1.14 ), 0.0, 1.0 ); }');
  renderer.toneMapping = THREE.CustomToneMapping; renderer.toneMappingExposure = belichting;
}

// Een GLB laden. Bestaat er een .gz-kopie, dan pakt de browser die zelf uit: Cloudflare comprimeert .glb niet.
// Texturen gaan via TextureLoader en niet via ImageBitmapLoader: die doet fetch() op een blob:-adres,
// en dat weigert een CSP zonder blob: in connect-src.
async function laadGlb(url, gz, opVoortgang, signal) {
  const lader = new GLTFLoader();
  lader.register(p => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return { name: 'texturen-zonder-fetch' }; });
  if (gz && typeof DecompressionStream !== 'undefined') {
    try {
      const a = await fetch(url + '.gz', { signal }); if (!a.ok) throw new Error(a.status);
      let buf = await a.arrayBuffer(); const b = new Uint8Array(buf, 0, 2);
      if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      return await lader.parseAsync(buf, url.slice(0, url.lastIndexOf('/') + 1));
    } catch (e) { if (signal?.aborted) throw e; /* anders het gewone bestand */ }
  }
  if (signal?.aborted) throw new DOMException('afgebroken', 'AbortError');
  return lader.loadAsync(url, opVoortgang);
}

export async function laadStraat({ renderer, scene, camera, basis = './', bestand = 'straat.glb', begin = 'straat', gz = false, toestelBasis = '/simulator/3d/', opVoortgang, signal } = {}) {
  const tex = new THREE.TextureLoader();
  const [gltf, lucht, omgeving] = await Promise.all([
    laadGlb(basis + bestand, gz, e => opVoortgang?.(e.loaded, e.total), signal),
    tex.loadAsync(basis + 'sky.jpg'), tex.loadAsync(basis + 'env.jpg'),
  ]);
  for (const t of [lucht, omgeving]) { t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; }
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromEquirectangular(omgeving).texture; pm.dispose(); omgeving.dispose();
  scene.background = lucht;

  const groep = gltf.scene; groep.name = 'Straat';
  const max = renderer.capabilities.getMaxAnisotropy(), gedaan = new Set(), binnen = [], tijd = { value: 0 };
  groep.traverse(o => {
    if (!o.isMesh) return;
    const licht = (o.userData.licht ?? o.parent.userData.licht ?? 'vc').split(':');
    if (/^Boom_/.test(o.name) || /^Boom_/.test(o.parent.name)) o.frustumCulled = true;
    const m = o.material; if (gedaan.has(m)) return; gedaan.add(m);
    m.envMap = env; m.envMapIntensity = 1; m.side = licht[0] === 'glas' ? THREE.DoubleSide : m.side;
    for (const t of [m.map, m.normalMap]) if (t) t.anisotropy = Math.min(8, max);
    if (licht[0] === 'lm' && m.aoMap) {
      m.lightMap = m.aoMap; m.aoMap = null; m.lightMap.colorSpace = THREE.SRGBColorSpace; m.lightMap.needsUpdate = true; m.lightMapIntensity = BEREIK;
      if (licht[1] === 'int' || licht[1] === 'fur') binnen.push(m);
      metVastLicht(m, 'lm');
    } else if (licht[0] === 'vc') metVastLicht(m, 'vc', /Boom_/.test(o.name + o.parent.name) && !/^tree/.test(m.name) ? tijd : null);
    else { m.transparent = true; m.depthWrite = false; }
    m.needsUpdate = true;
  });
  scene.add(groep);

  const leven = brengTotLeven(groep, tijd);

  // Delen die opgetild worden krijgen eigen materialen, zodat enkel zij vervagen.
  const tilbaar = TILBAAR.map(n => groep.getObjectByName(n)).filter(Boolean), vaag = [];
  for (const d of tilbaar) { d.userData.y0 = d.position.y; d.traverse(o => { if (o.isMesh) {
    const b = o.material, m = b.clone(); m.onBeforeCompile = b.onBeforeCompile; m.customProgramCacheKey = b.customProgramCacheKey;
    if (!m.transparent) m.alphaHash = true; m.userData.basis = m.opacity; o.material = m; vaag.push(m);
  } }); }

  // Toestellen op de vrije plekken van het gelijkvloers.
  const droog = new THREE.Group(), modellen = {}, draaiers = []; droog.name = 'Toestellen'; scene.add(droog); let ronde = 0, werkt = false;
  const vlekC = document.createElement('canvas'); vlekC.width = vlekC.height = 64; { const x = vlekC.getContext('2d'), g = x.createRadialGradient(32, 32, 6, 32, 32, 32); g.addColorStop(0, 'rgba(15,12,10,.6)'); g.addColorStop(1, 'rgba(15,12,10,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }
  const vlekM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(vlekC), transparent: true, depthWrite: false, toneMapped: false }), vlekG = new THREE.PlaneGeometry(0.95, 0.85);
  async function zetToestellen(lijst, aan) {
    const r = ++ronde; werkt = aan;
    const soorten = lijst.filter(k => MODEL[k]).slice(0, PLEKKEN.length);
    await Promise.all([...new Set(soorten)].map(k => modellen[k] ??= laadGlb(toestelBasis + MODEL[k], gz).then(g => {
      g.scene.traverse(o => { if (o.isMesh) { o.material.envMap = env; o.material.envMapIntensity = 1.1; } }); return g.scene;
    }).catch(e => { delete modellen[k]; throw e; })));
    if (r !== ronde) return;                  // intussen vroeg de pagina iets anders
    droog.clear(); draaiers.length = 0;
    for (const [i, k] of soorten.entries()) {
      const o = (await modellen[k]).clone(true), [x, z, d] = PLEKKEN[i]; o.position.set(x, VLOER, z); o.rotation.y = d;
      const w = o.getObjectByName('wieken'); if (w) draaiers.push(w);
      const v = new THREE.Mesh(vlekG, vlekM); v.rotation.x = -Math.PI / 2; v.position.y = 0.006; o.add(v); droog.add(o);
    }
  }

  const st = { stand: begin, van: null, t: 1, duur: 1, open: STANDEN[begin].open, doelOpen: STANDEN[begin].open, vanOpen: 0,
    draai: 0, helling: 0, zoom: 1, wDraai: 0, wHelling: 0, wZoom: 1, oog: new THREE.Vector3(), doel: new THREE.Vector3(), hoek: 50 };
  const v = a => new THREE.Vector3(...a), sph = new THREE.Spherical(), d = new THREE.Vector3();
  const lees = n => { const s = STANDEN[n]; return { oog: v(s.oog), doel: v(s.doel), hoek: s.hoek }; };
  Object.assign(st, lees(begin));

  function zetOpen(k) {
    const til = zacht(klem(k / 0.95, 0, 1)), weg = klem((k - 0.25) / 0.6, 0, 1);
    droog.visible = k > 0.02;
    for (const o of tilbaar) { o.position.y = o.userData.y0 + til * 7; o.visible = weg < 1; }
    for (const m of vaag) { m.opacity = m.userData.basis * (1 - weg); }
    for (const m of binnen) m.lightMapIntensity = BEREIK * (0.45 + 0.55 * til);   // dicht huis is binnen donkerder
  }
  function kader() {
    // Smalle schermen: beeldhoek verruimen zodat het onderwerp in beeld blijft. Een breed vak
    // rekent als een vierkant: zo blijft er ruimte boven en onder het huis, zoals in het
    // proefbeeld (Brent 30-12-2026: "meer onder en boven het huis").
    const h = THREE.MathUtils.degToRad(st.hoek), a = camera.aspect, basisV = 2 * Math.atan(Math.tan(h / 2) / (16 / 9));
    const nodig = 2 * Math.atan(Math.tan(h / 2) * 0.82 / Math.min(a, 1));
    camera.fov = klem(THREE.MathUtils.radToDeg(Math.max(basisV, nodig)), 10, 82); camera.updateProjectionMatrix();
  }
  const api = {
    groep, standen: STANDEN, get stand() { return st.stand; }, get bezig() { return st.t < 1; }, get open() { return st.open; },
    /** vloeiend naar een stand; duur in seconden (0 = meteen) */
    naar(naam, { duur } = {}) {
      if (!STANDEN[naam] || naam === st.stand && st.t >= 1) return;
      const n = lees(naam); st.van = { oog: api._oog.clone(), doel: st.doel.clone(), hoek: st.hoek }; st.naarS = n; st.stand = naam; st.t = 0;
      st.vanOpen = st.open; st.doelOpen = STANDEN[naam].open;
      st.duur = duur ?? (st.vanOpen !== st.doelOpen ? 3.4 : 2.2);
      st.draai = st.helling = st.wDraai = st.wHelling = 0; st.zoom = st.wZoom = 1;
    },
    /** rondkijken: bij te tellen hoeken in radialen */
    draai(dx, dy) { if (st.t < 1) return; const r = STANDEN[st.stand].zwaai ?? 0.22; st.wDraai = klem(st.wDraai + dx, -r, r); st.wHelling = klem(st.wHelling + dy, -0.3, 0.12); },
    zoom(f) { if (st.t < 1) return; st.wZoom = klem(st.wZoom * f, 0.6, 1.25); },
    herstel() { st.wDraai = st.wHelling = 0; st.wZoom = 1; },
    _oog: v(STANDEN[begin].oog),
    /** toestellen neerzetten: lijst van 'small' | 'medium' | 'axiaal' | 'kachel'; `aan` laat de ventilatoren draaien */
    toestellen(lijst, aan = true) { return zetToestellen(lijst, aan); },
    /** Alles vrijgeven wat niet aan een mesh van de scène hangt: lucht, spiegelingen, toestellen, vlekken. */
    async opruimen() {
      ronde++; lucht.dispose(); env.dispose(); vlekM.map.dispose(); vlekM.dispose(); vlekG.dispose(); leven.opruimen();
      for (const p of Object.values(modellen)) {
        const g = await p.catch(() => null);
        g?.traverse(o => { if (o.isMesh) { o.geometry.dispose(); for (const v of Object.values(o.material)) if (v instanceof THREE.Texture) v.dispose(); o.material.dispose(); } });
      }
    },
    /** beweging in de straat aan of uit */
    leven(aan) { leven.aan = aan; },
    update(dt = 0.016) {
      leven.stap(dt, camera);
      if (werkt && leven.aan) for (const w of draaiers) w.rotation.z -= dt * 13.8;
      if (st.t < 1) {
        st.t = st.duur > 0 ? Math.min(1, st.t + dt / st.duur) : 1; const k = zacht(st.t), a = st.van, b = st.naarS;
        st.doel.lerpVectors(a.doel, b.doel, k); st.hoek = a.hoek + (b.hoek - a.hoek) * k;
        // rond het kijkpunt draaien in plaats van er dwars doorheen
        const sa = new THREE.Spherical().setFromVector3(d.subVectors(a.oog, a.doel)), sb = new THREE.Spherical().setFromVector3(d.subVectors(b.oog, b.doel));
        let dth = sb.theta - sa.theta; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
        sph.set(sa.radius + (sb.radius - sa.radius) * k, sa.phi + (sb.phi - sa.phi) * k, sa.theta + dth * k);
        st.oog.setFromSpherical(sph).add(st.doel);
        st.open = st.vanOpen + (st.doelOpen - st.vanOpen) * (st.doelOpen > st.vanOpen ? klem((st.t - 0.12) / 0.8, 0, 1) : klem(st.t / 0.8, 0, 1));
        if (st.t === 1) { st.oog.copy(b.oog); st.open = st.doelOpen; }
        zetOpen(st.open);
      }
      const q = 1 - Math.exp(-dt * 7);
      st.draai += (st.wDraai - st.draai) * q; st.helling += (st.wHelling - st.helling) * q; st.zoom += (st.wZoom - st.zoom) * q;
      sph.setFromVector3(d.subVectors(st.oog, st.doel)); sph.theta += st.draai; sph.phi = klem(sph.phi + st.helling, 0.12, 1.62); sph.radius *= st.zoom;
      api._oog.setFromSpherical(sph).add(st.doel); if (api._oog.y < 0.6) api._oog.y = 0.6;
      camera.position.copy(api._oog); camera.lookAt(st.doel); kader();
    },
  };
  zetOpen(st.open); api.update(0);
  return api;
}

// Wandelaars, hond, rijdende auto en vallende bladeren.
function brengTotLeven(groep, tijd) {
  groep.updateMatrixWorld(true);
  const deel = {}, bron = [];
  groep.traverse(o => { if (o.userData.piv) bron.push(o); });
  for (const o of bron) { const g = new THREE.Group(); g.name = 'as_' + o.name; g.position.fromArray(o.userData.piv); deel[o.name] = g; groep.add(g); }
  groep.updateMatrixWorld(true);
  for (const o of bron) { const n = o.name, g = deel[n]; g.userData.ouder = o.userData.ouder; g.attach(o); }
  for (const g of Object.values(deel)) if (deel[g.userData.ouder]) deel[g.userData.ouder].attach(g);
  // zachte schaduwvlek onder alles wat beweegt
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), v = x.createRadialGradient(32, 32, 4, 32, 32, 32);
  v.addColorStop(0, 'rgba(20,18,30,.62)'); v.addColorStop(.55, 'rgba(20,18,30,.36)'); v.addColorStop(1, 'rgba(20,18,30,0)'); x.fillStyle = v; x.fillRect(0, 0, 64, 64);
  const vlekM = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false });
  const vlek = (o, b, l, dx, dz, h, r) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(b, l), vlekM); p.rotation.set(-Math.PI / 2, 0, r); p.position.set(dx, h, dz); o.add(p); };
  // [naam, richting langs z, snelheid m/s, van z, tot z]
  const lopers = [['Mens1', -1, 1.15, 20, -72], ['Mens2', 1, 1.25, -72, -8], ['Mens3', 1, 1.25, -72, -8], ['Mens4', 1, 1.4, -72, -8]].filter(l => deel[l[0]]).map(([n, d, s, a, b], i) => { const o = deel[n]; vlek(o, .55, 1.5, -.42, -.35, .012, .87); return { n, d, s, a, b, o, y: o.position.y, f: i * 1.9 }; });
  const hond = deel.Hond, auto = deel.RijAuto; if (hond) vlek(hond, .5, 1.1, -.1, -.1, .012, .1); if (auto) vlek(auto, 2.5, 5, -.25, -.2, .02, 0);
  const draai = (n, a) => { if (deel[n]) deel[n].rotation.x = a; };
  // bladeren
  const N = 90, geo = new THREE.PlaneGeometry(.11, .075), kl = ['#c9743a', '#cfa548', '#a85a34', '#cc9a4e', '#9c4632'];
  const blad = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N), B = [], obj = new THREE.Object3D(); blad.frustumCulled = false;
  for (let i = 0; i < N; i++) { B.push({ x: 8.5 + Math.random() * 7, y: Math.random() * 7, z: 2 - Math.random() * 44, f: Math.random() * 6.3, s: .5 + Math.random() * .5 }); blad.setColorAt(i, new THREE.Color(kl[i % 5])); }
  groep.add(blad);
  const L = { aan: true, opruimen() { vlekM.map.dispose(); vlekM.dispose(); geo.dispose(); blad.material.dispose(); blad.dispose(); }, stap(dt, camera) {
    if (!L.aan) return; tijd.value += dt;
    for (const p of lopers) {
      p.o.position.z += p.d * p.s * dt; if ((p.b - p.o.position.z) * p.d < 0) p.o.position.z = p.a;
      p.f += dt * p.s * 4.6; const f = p.f, A = .42;
      p.o.position.y = p.y + Math.abs(Math.cos(f)) * .022;
      for (const [k, q] of [['L', 0], ['R', Math.PI]]) { draai(`${p.n}_Been${k}`, -p.d * A * Math.sin(f + q)); draai(`${p.n}_Scheen${k}`, p.d * (.12 + .85 * Math.max(0, Math.cos(f + q)))); draai(`${p.n}_Arm${k}`, p.d * .38 * Math.sin(f + q)); }
      if (p.n === 'Mens1' && hond) { hond.position.z = p.o.position.z - 1.25 + Math.sin(tijd.value * .5) * .2; const h = f * 1.5; [['VL', 0], ['AR', .4], ['VR', Math.PI], ['AL', Math.PI + .4]].forEach(([k, q]) => draai('Hond_Poot' + k, .45 * Math.sin(h + q))); }
    }
    if (auto) { const v = 5.5; auto.position.z += v * dt; if (auto.position.z > 60) auto.position.z = -110; for (const k of ['VL', 'VR', 'AL', 'AR']) if (deel['RijAuto_Wiel' + k]) deel['RijAuto_Wiel' + k].rotation.x += v / .31 * dt; }
    B.forEach((b, i) => { b.y -= b.s * dt; b.x -= .35 * dt; if (b.y < .02) { b.y = 6.5; b.x = 9.5 + Math.random() * 6; b.z = 2 - Math.random() * 44; } const t = tijd.value * 2 + b.f;
      obj.position.set(b.x + Math.sin(t) * .25, b.y, b.z + Math.cos(t * .8) * .2); obj.rotation.set(t * 1.3, t * .7, t); obj.updateMatrix(); blad.setMatrixAt(i, obj.matrix); }); blad.instanceMatrix.needsUpdate = true;
  } };
  return L;
}
