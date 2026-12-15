import { useEffect, useRef } from "react";

/*
  De muur van het startscherm (15-12-2026, op vraag). De pagina opent met een droge muur;
  het vocht kruipt vanaf de vloer omhoog en slaat daarna neer in druppels. Het stijgen is
  hetzelfde beeld en dezelfde beweging als op vernast.be/simulator/v2, in CSS: zo blijft het
  vloeiend terwijl het 3D-huis ernaast nog laadt. Het drogen en de druppels tekent het canvas.
  Zodra de bezoeker typt, begint de ventilator te draaien en droogt de muur vanaf het
  toestel naar buiten toe; de luchtstroom blaast het vocht als nevel van de muur weg.

  `droogte`: 0 = nat, 1 = droog. `aan`: er staat iets in het veld.
  Puur decor: alles is aria-hidden. Wie minder beweging vraagt, krijgt enkel de eindstand.
*/

type Druppel = { x: number; y: number; r: number; drempel: number; hoogte: number; vorm: number; weg: boolean };
type Nevel = { x: number; y: number; t: number; duur: number; r: number; bocht: number; naarX: number; naarY: number };
type Loper = { x: number; y: number; r: number; v: number; spoor: number };

const CEL = 3; // schermpixels per punt van het vochtveld

const glad = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Vaste reeks toevalsgetallen: de muur ziet er na een resize hetzelfde uit. */
const reeks = (zaad: number) => () => {
  zaad = (zaad * 1664525 + 1013904223) >>> 0;
  return zaad / 4294967296;
};

/** Vloeiende ruis in drie lagen, 0 tot 1. */
function maakRuis() {
  const kans = reeks(7);
  const rooster = Float32Array.from({ length: 64 * 64 }, kans);
  const laag = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const u = glad(0, 1, x - xi), v = glad(0, 1, y - yi);
    const p = (i: number, j: number) => rooster[((yi + j) & 63) * 64 + ((xi + i) & 63)];
    return (p(0, 0) * (1 - u) + p(1, 0) * u) * (1 - v) + (p(0, 1) * (1 - u) + p(1, 1) * u) * v;
  };
  return (x: number, y: number) => laag(x, y) * 0.55 + laag(x * 2.3, y * 2.3) * 0.3 + laag(x * 5.1, y * 5.1) * 0.15;
}

/**
  Een druppel, groot getekend en daarna verkleind. Vier vormen: water op pleister is nooit
  een perfecte bol, en hangt onderaan altijd wat door.
*/
function tekenDruppelBeeld(zaad: number) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  if (!g) return c;
  const kans = reeks(zaad);
  const punten = Array.from({ length: 9 }, (_, i) => {
    const h = (i / 9) * Math.PI * 2;
    const straal = 37 * (0.9 + kans() * 0.16) * (1 + Math.max(0, Math.sin(h)) * 0.13);
    return [64 + Math.cos(h) * straal * 0.93, 61 + Math.sin(h) * straal];
  });
  const vorm = new Path2D();
  const midden = (i: number) => {
    const [a, d] = punten[i % 9], [e, f] = punten[(i + 1) % 9];
    return [(a + e) / 2, (d + f) / 2] as const;
  };
  vorm.moveTo(...midden(8));
  for (let i = 0; i < 9; i++) vorm.quadraticCurveTo(punten[i][0], punten[i][1], ...midden(i));
  vorm.closePath();

  g.save();
  g.shadowColor = "rgba(58,40,18,.55)";
  g.shadowBlur = 9;
  g.shadowOffsetY = 7;
  g.fillStyle = "rgb(150,130,100)";
  g.fill(vorm);
  g.restore();
  g.clip(vorm);
  // Een druppel is een lens: boven donker, onderaan verzamelt het licht.
  const lens = g.createLinearGradient(58, 24, 70, 104);
  lens.addColorStop(0, "rgb(104,85,58)");
  lens.addColorStop(0.45, "rgb(166,146,114)");
  lens.addColorStop(0.8, "rgb(224,211,186)");
  lens.addColorStop(1, "rgb(255,250,238)");
  g.fillStyle = lens;
  g.fillRect(0, 0, 128, 128);
  g.lineWidth = 5;
  g.strokeStyle = "rgba(74,54,28,.34)";
  g.stroke(vorm);
  const gloed = g.createRadialGradient(70, 84, 2, 70, 84, 22);
  gloed.addColorStop(0, "rgba(255,255,255,.75)");
  gloed.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gloed;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = "rgba(255,255,255,.97)";
  g.beginPath();
  g.ellipse(50, 43, 8.5, 5.5, -0.65, 0, Math.PI * 2);
  g.fill();
  return c;
}

export default function NatteMuur({ droogte, aan }: { droogte: number; aan: boolean }) {
  const doek = useRef<HTMLCanvasElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const rand = useRef<HTMLImageElement>(null);
  const ventilator = useRef<HTMLDivElement>(null);
  const schijf = useRef<HTMLSpanElement>(null);
  const doel = useRef({ droogte, aan });
  const wek = useRef<() => void>(() => {});

  useEffect(() => {
    doel.current = { droogte, aan };
    wek.current();
  }, [droogte, aan]);

  useEffect(() => {
    const canvas = doek.current;
    const kaart = canvas?.closest<HTMLElement>(".ds-panel");
    const g = canvas?.getContext("2d");
    const strook = band.current;
    const beeld = rand.current;
    if (!canvas || !kaart || !g || !strook || !beeld) return;

    const stil = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ruis = maakRuis();
    const beelden = [3, 11, 23, 58].map(tekenDruppelBeeld);
    const veld = document.createElement("canvas");
    const vg = veld.getContext("2d");
    const lijn = document.createElement("canvas"); // de donkere rand van het drogende stuk
    const lg = lijn.getContext("2d");
    const laag = document.createElement("canvas");
    const ng = laag.getContext("2d");
    const proef = document.createElement("canvas");
    const pg = proef.getContext("2d", { willReadFrequently: true });
    if (!vg || !lg || !ng || !pg) return;

    let b = 0, h = 0, onder = 0, kol = 0, rij = 0;
    let drempels = new Float32Array(0);
    let pixels = vg.createImageData(1, 1);
    let randPixels = vg.createImageData(1, 1);
    let vb = 0, vh = 0; // maten van het vochtbeeld
    let druppels: Druppel[] = [];
    let lopers: Loper[] = [];
    let nevels: Nevel[] = [];
    let blaas = { x: 0, y: 0 }; // midden van de ventilator: de nevel waait ervan weg
    let klok = 0, klaar = false, weg = false, aanslag = stil.matches ? 1 : 0;
    let tekst: { l: number; r: number; t: number; b: number }[] = [];
    let front = doel.current.droogte;
    let veldFront = -1;
    let snelheid = 0, hoek = 0, vorige = 0, volgendeLoper = 600, beurt = 0, frame = 0;

    const drempelOp = (x: number, y: number) =>
      drempels[Math.min(rij - 1, Math.max(0, Math.floor(y / CEL))) * kol + Math.min(kol - 1, Math.max(0, Math.floor(x / CEL)))];
    // Het front loopt iets voorbij 0 en 1, zodat de muur helemaal nat start en helemaal droog eindigt.
    const grens = () => front * 1.3 - 0.15;

    const meet = () => {
      if (!klaar) return;
      const maat = kaart.getBoundingClientRect();
      if (maat.width < 2 || maat.height < 2) return;
      b = maat.width;
      h = maat.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(b * dpr);
      canvas.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);

      const s = schijf.current?.getBoundingClientRect();
      const bx = s ? s.left + s.width / 2 - maat.left : b * 0.6;
      const by = s ? s.top + s.height / 2 - maat.top : h * 0.8;
      const ver = Math.hypot(Math.max(bx, b - bx), Math.max(by, h - by));

      kol = veld.width = Math.ceil(b / CEL);
      rij = veld.height = Math.ceil(h / CEL);
      lijn.width = proef.width = kol;
      lijn.height = proef.height = rij;
      pixels = vg.createImageData(kol, rij);
      randPixels = vg.createImageData(kol, rij);
      laag.width = Math.round(b * dpr);
      laag.height = Math.round(h * dpr);
      ng.setTransform(dpr, 0, 0, dpr, 0, 0);
      drempels = new Float32Array(kol * rij);
      onder = h - (kaart.querySelector(".ds-start-vloer")?.getBoundingClientRect().height ?? 0);
      // Het vocht stopt onder de tekst, maar vult altijd een flink stuk muur.
      const lijst = kaart.querySelector(".ds-start-vink")?.getBoundingClientRect();
      const stijging = onder - Math.min(lijst ? lijst.bottom - maat.top + 16 : h, onder - h * 0.2);
      // Het hoogste punt van de rand ligt op een vijfde van het beeld. Niet smaller dan 2,5 keer
      // de hoogte: uitgerekt worden de kringen hard en piekerig.
      vh = stijging / 0.79;
      vb = Math.max(b, vh * 2.5);
      strook.style.height = `${vh}px`;
      beeld.style.width = `${vb}px`;
      pg.drawImage(beeld, (b - vb) / 2 / CEL, (onder - vh) / CEL, vb / CEL, vh / CEL);
      const natveld = pg.getImageData(0, 0, kol, rij).data;
      for (let j = 0; j < rij; j++) {
        for (let i = 0; i < kol; i++) {
          const x = i * CEL, y = j * CEL;
          drempels[j * kol + i] = (Math.hypot(x - bx, y - by) / ver) * 0.72 + ruis(x / 74 + 9, y / 74) * 0.28;
        }
      }

      // Achter de tekst enkel fijne druppels: die moet leesbaar blijven.
      tekst = [...kaart.querySelectorAll(".ds-start-top > *, .ds-start-kolom h2, .ds-start-sub, .ds-start-lbl, .ds-start-klein, .ds-start-vink li")].map((el) => {
        const bereik = document.createRange();
        bereik.selectNodeContents(el);
        const q = bereik.getBoundingClientRect();
        return { l: q.left - maat.left - 12, r: q.right - maat.left + 12, t: q.top - maat.top - 10, b: q.bottom - maat.top + 10 };
      });
      blaas = { x: bx, y: by };
      const kans = reeks(41);
      druppels = [];
      const aantal = Math.min(900, Math.round((b * h) / (b < 500 ? 280 : 800))); // gsm: kleine muur, dichter bezet
      for (let n = 0; n < aantal; n++) {
        const x = kans() * b, y = kans() * (onder - 6), grootte = kans(), vorm = Math.floor(kans() * 4);
        // Enkel onder de vochtrand, met een beetje afstand.
        const k = Math.max(0, Math.floor((y - 9) / CEL)) * kol + Math.floor(x / CEL);
        if (natveld[k * 4 + 3] < 70) continue;
        const achterTekst = tekst.some((q) => x > q.l && x < q.r && y > q.t && y < q.b);
        const r = achterTekst ? 0.6 + grootte * 0.6 : 1 + grootte ** 5 * 8.5;
        // Dikke druppels liggen niet tegen elkaar: die zouden samenvloeien.
        if (r > 2.5 && druppels.some((p) => p.r > 2.5 && Math.hypot(p.x - x, p.y - y) < (p.r + r) * 1.5)) continue;
        druppels.push({ x, y, r, drempel: drempelOp(x, y), hoogte: (onder - y) / stijging, vorm, weg: false });
      }
      lopers = [];
      veldFront = -1;
    };

    const tekenVeld = () => {
      const f = grens();
      const d = pixels.data, e = randPixels.data;
      for (let k = 0; k < drempels.length; k++) {
        const over = drempels[k] - f;
        d[k * 4 + 3] = glad(0, 0.1, over) * 255;
        e[k * 4] = 96;
        e[k * 4 + 1] = 72;
        e[k * 4 + 2] = 38;
        e[k * 4 + 3] = Math.exp(-((over - 0.05) ** 2) / 0.0007) * 80;
      }
      vg.putImageData(pixels, 0, 0);
      lg.putImageData(randPixels, 0, 0);
      veldFront = front;
    };

    /** Zodra er iets droogt, neemt het canvas de vochtrand over van het beeld in de pagina. */
    const tekenVocht = () => {
      const droogt = front > 0;
      if (droogt === weg) {
        // niets te wisselen
      } else {
        weg = droogt;
        strook.style.visibility = droogt ? "hidden" : "";
      }
      const vloer = glad(0.2, 1.8, klok) * 0.4;
      if (!droogt) {
        g.fillStyle = `rgba(92,74,46,${vloer})`;
        g.fillRect(0, onder, b, h - onder);
        return;
      }
      if (veldFront !== front) tekenVeld();
      const y = new DOMMatrix(getComputedStyle(beeld).transform).m42; // misschien nog aan het stijgen
      ng.clearRect(0, 0, b, h);
      ng.save();
      ng.beginPath();
      ng.rect(0, 0, b, onder);
      ng.clip();
      ng.drawImage(beeld, (b - vb) / 2, onder - vh + y, vb, vh);
      ng.restore();
      ng.fillStyle = `rgba(92,74,46,${vloer})`;
      ng.fillRect(0, onder, b, h - onder);
      ng.imageSmoothingQuality = "high";
      ng.globalCompositeOperation = "source-atop";
      ng.drawImage(lijn, 0, 0, kol * CEL, rij * CEL);
      ng.globalCompositeOperation = "destination-in";
      ng.drawImage(veld, 0, 0, kol * CEL, rij * CEL);
      ng.globalCompositeOperation = "source-over";
      g.drawImage(laag, 0, 0, b, h);
    };

    const stempel = (x: number, y: number, r: number, rek: number, vorm: number) => {
      const m = r * 3.4; // het beeld is 128 breed, de druppel zelf ongeveer 75
      g.drawImage(beelden[vorm], x - m / 2, y - (m * rek) / 2, m, m * rek);
    };

    const teken = (dt: number) => {
      g.clearRect(0, 0, b, h);
      g.imageSmoothingQuality = "high";
      tekenVocht();
      const f = grens();
      for (const p of druppels) {
        // Druppels komen pas op als het vocht er al even zit, de dikke het laatst.
        const groei = glad(0, 0.5, aanslag * 1.9 - Math.max(0, p.hoogte) - p.r * 0.04);
        const r = p.r * groei * glad(0.01, 0.14, p.drempel - f);
        if (r > 0.35) stempel(p.x, p.y, r, 1, p.vorm);
        const los = p.drempel - f < 0.07;
        if (los && !p.weg && p.r > 1.7 && groei > 0.5 && nevels.length < 90 && !stil.matches) {
          const weg = Math.atan2(p.y - blaas.y, p.x - blaas.x), afstand = 110 + Math.random() * 120;
          nevels.push({
            x: p.x, y: p.y, t: 0, duur: 0.9 + Math.random() * 0.7, r: 5 + p.r * 1.6, bocht: (Math.random() - 0.5) * 60,
            naarX: p.x + Math.cos(weg) * afstand, naarY: p.y + Math.sin(weg) * afstand * 0.5 - 35,
          });
        }
        p.weg = los;
      }
      for (const n of nevels) {
        n.t += dt / n.duur;
        const e = n.t * n.t * (1.6 - 0.6 * n.t); // komt traag los en waait dan weg
        const u = 1 - e, zijx = (n.x + n.naarX) / 2, zijy = (n.y + n.naarY) / 2 + n.bocht;
        const x = u * u * n.x + 2 * u * e * zijx + e * e * n.naarX;
        const y = u * u * n.y + 2 * u * e * zijy + e * e * n.naarY;
        // Uitgerekt langs de baan: een sliert damp, geen bolletje.
        const rx = 2 * u * (zijx - n.x) + 2 * e * (n.naarX - zijx), ry = 2 * u * (zijy - n.y) + 2 * e * (n.naarY - zijy);
        const r = n.r * (1.2 + n.t);
        const a = Math.sin(Math.min(1, n.t) * Math.PI) * 0.17;
        g.save();
        g.translate(x, y);
        g.rotate(Math.atan2(ry, rx));
        g.scale(1.6 + n.t * 2.6, 0.75);
        const w = g.createRadialGradient(0, 0, 0, 0, 0, r);
        w.addColorStop(0, `rgba(112,128,132,${a.toFixed(3)})`);
        w.addColorStop(0.5, `rgba(112,128,132,${(a * 0.45).toFixed(3)})`);
        w.addColorStop(1, "rgba(112,128,132,0)");
        g.fillStyle = w;
        g.fillRect(-r, -r, r * 2, r * 2);
        g.restore();
      }
      nevels = nevels.filter((n) => n.t < 1);
      for (const l of lopers) {
        l.v = Math.min(95, l.v + dt * 42);
        // Een druppel hapert: hij kleeft even en schiet dan door.
        const stap = l.v * dt * (0.35 + ruis(l.y / 16, l.x) * 1.3);
        l.y += stap;
        l.x += (ruis(l.y / 30, l.x / 90) - 0.5) * stap * 0.5;
        l.spoor = Math.min(150, l.spoor + stap);
        l.r -= dt * (0.35 + front * 3);
        for (const p of druppels) {
          if (p.r < 3 && Math.abs(p.x - l.x) < l.r + p.r && Math.abs(p.y - l.y) < l.r + p.r) {
            l.r = Math.min(6.5, l.r + p.r * 0.06);
          }
        }
        const s = g.createLinearGradient(0, l.y - l.spoor, 0, l.y);
        s.addColorStop(0, "rgba(84,62,32,0)");
        s.addColorStop(1, "rgba(84,62,32,.34)");
        g.fillStyle = s;
        g.fillRect(l.x - l.r * 0.55, l.y - l.spoor, l.r * 1.1, l.spoor);
        g.fillStyle = "rgba(255,255,255,.2)";
        g.fillRect(l.x + l.r * 0.3, l.y - l.spoor * 0.7, 1, l.spoor * 0.7);
        stempel(l.x, l.y, l.r, 1.3, 0);
      }
      lopers = lopers.filter((l) => l.r > 1.3 && l.y < onder && drempelOp(l.x, l.y) > f + 0.03);
    };

    const lus = (nu: number) => {
      const dt = Math.min(0.05, (nu - (vorige || nu)) / 1000);
      vorige = nu;
      const wens = doel.current;

      const wil = wens.droogte >= 1 ? 1 : wens.aan ? 0.34 + wens.droogte * 0.6 : 0;
      snelheid += (wil - snelheid) * Math.min(1, dt * (wil > snelheid ? 1.9 : 0.9));
      if (wil === 0 && snelheid < 0.004) snelheid = 0;
      hoek = (hoek + snelheid * 1080 * dt) % 360;
      const s = ventilator.current;
      if (s) {
        s.style.setProperty("--hoek", `${hoek.toFixed(1)}deg`);
        s.style.setProperty("--veeg", glad(0.22, 0.75, snelheid).toFixed(3));
      }

      const rest = wens.droogte - front;
      const tempo = (rest > 0 ? 0.42 : 0.3) * dt;
      front = Math.abs(rest) <= tempo ? wens.droogte : front + Math.sign(rest) * tempo;

      if (klaar) klok += dt;
      aanslag = glad(1.4, 4.8, klok);

      volgendeLoper -= dt * 1000;
      if (volgendeLoper <= 0 && klok > 4.2 && front < 0.7 && lopers.length < 7 && b) {
        volgendeLoper = 500 + Math.random() * 1100;
        const f = grens();
        const kansrijk = druppels.filter((p) => p.r > 2.4 && p.hoogte < 0.85 && p.hoogte > 0.2 && p.drempel > f + 0.15 &&
          !tekst.some((q) => p.x > q.l && p.x < q.r && p.y < q.b));
        const start = kansrijk[Math.floor(Math.random() * kansrijk.length)];
        if (start) {
          lopers.push({ x: start.x, y: start.y, r: 3 + Math.random() * 2, v: 4, spoor: 0 });
        }
      }
      // De muur op halve snelheid: het huis ernaast heeft de videokaart harder nodig.
      beurt += dt;
      if (beurt >= 0.03) {
        if (front < 1 || veldFront !== front || nevels.length) teken(beurt);
        beurt = 0;
      }
      frame = requestAnimationFrame(lus);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      vorige = 0;
      if (stil.matches) {
        lopers = [];
        front = doel.current.droogte;
        klok = 9;
        aanslag = 1;
        if (b) teken(0);
      } else {
        frame = requestAnimationFrame(lus);
      }
    };
    wek.current = () => {
      if (stil.matches) start();
    };

    const kijker = new ResizeObserver(() => {
      meet();
      if (b) teken(0);
    });
    kijker.observe(kaart);
    stil.addEventListener("change", start);
    let gestopt = false;
    // decode() wacht tot het beeld er is; mislukt het laden, dan blijft de muur gewoon droog.
    beeld.decode().then(() => {
      if (gestopt) return;
      klaar = true;
      meet();
      strook.dataset.klaar = "";
      if (stil.matches) start();
    }, () => {});
    start();
    return () => {
      gestopt = true;
      cancelAnimationFrame(frame);
      kijker.disconnect();
      stil.removeEventListener("change", start);
      wek.current = () => {};
    };
  }, []);

  return (
    <>
      <div ref={band} className="ds-vocht" aria-hidden="true">
        <img ref={rand} src="/simulator/start/vochtrand.webp" alt="" width={1024} height={256} />
      </div>
      <canvas ref={doek} className="ds-muur" aria-hidden="true" />
      <div className="ds-ventilator" ref={ventilator} aria-hidden="true">
        <span className="ds-ventilator-schijf" ref={schijf}>
          <img className="ds-wieken" src="/simulator/start/ventilator-wieken.webp" alt="" width={420} height={420} />
          <img className="ds-veeg" src="/simulator/start/ventilator-veeg.webp" alt="" width={420} height={420} />
        </span>
        <img className="ds-kast" src="/simulator/start/ventilator-kast.webp" alt="" width={630} height={700} />
        <img className="ds-naaf" src="/simulator/start/ventilator-naaf.webp" alt="" width={140} height={140} />
      </div>
    </>
  );
}
