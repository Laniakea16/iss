// İç mekân yapım seti: ortak malzemeler, temel şekiller, tuvalle çizilen etiket/ekran/raf dokuları,
// modül kabuğu (duvar + kapak açıklıkları) ve sık kullanılan eşyalar.
// Tüm ölçüler metredir. Modül kurucuları (src/world/modules/*.js) yalnızca bu seti kullanır.
import * as THREE from 'three';
import { canvasTexture, roundRect, rng, hashStr, clamp } from '../core/util.js';

const FONT = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';

export function createKit() {
  // ───────────────────────── Malzemeler ─────────────────────────
  const M = (color, rough = 0.8, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const E = (hex, intensity = 1.6, base = 0x101010) => new THREE.MeshStandardMaterial({ color: base, emissive: hex, emissiveIntensity: intensity, roughness: 0.5 });
  const mat = {
    white: M(0xe8e6df, 0.82), panel: M(0xd6d3c8, 0.9), fabric: M(0xe2ddcd, 1.0), beige: M(0xcbbf9f, 0.95),
    cream: M(0xe9dfc4, 0.9), salmon: M(0xe0b69c, 0.9),
    alu: M(0xb4b8bd, 0.42, 0.75), steel: M(0x8c9197, 0.35, 0.85), chrome: M(0xd5d8dc, 0.18, 1.0),
    dark: M(0x3b3e44, 0.7, 0.2), black: M(0x16181b, 0.6, 0.1), rubber: M(0x1d1d1f, 0.95),
    grey: M(0x8a8d93, 0.8), lightgrey: M(0xbcbfc4, 0.8),
    blue: M(0x2c6bb3, 0.55, 0.25), navy: M(0x1b2d52, 0.8), skyblue: M(0x7fb2dc, 0.8),
    gold: M(0xc49a3f, 0.4, 0.8), kapton: M(0xd9a441, 0.3, 0.9), yellow: M(0xe6b422, 0.7), orange: M(0xdd762a, 0.7),
    red: M(0xbf392c, 0.7), green: M(0x4a8c55, 0.8), teal: M(0x2a9d94, 0.7), purple: M(0x6d5aa8, 0.8), brown: M(0x6b5136, 0.9),
    velcroBlue: M(0x2d4f9e, 1.0), velcroYellow: M(0xd9b334, 1.0),
    rsWall: M(0xd9cfae, 0.92), rsFloor: M(0x77805c, 0.95), rsCeil: M(0xe7e3d6, 0.9), rsPanel: M(0xc6b98f, 0.9),
    softWall: M(0xd9dbd6, 1.0),
    glass: new THREE.MeshStandardMaterial({ color: 0x9fc4d8, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false }),
    screenOff: M(0x0b0d10, 0.3, 0.2),
    lamp: new THREE.MeshStandardMaterial({ color: 0xfaf6ee, emissive: 0xfff3dd, emissiveIntensity: 2.2, roughness: 0.6 }),
    ledGreen: E(0x35ff6a), ledRed: E(0xff3b30), ledBlue: E(0x3ba0ff), ledAmber: E(0xffb020), ledWhite: E(0xffffff, 1.2),
    glow: E(0xb8ff9a, 0.9, 0x2a3a22), // fotolüminesan (karanlıkta parlayan) acil çıkış işaretleri
    // pencere açıklığı: yalnızca derinliğe yazar; arkasındaki duvar çizilmez, böylece dışarısı (Dünya, istasyon) görünür
    portal: new THREE.MeshBasicMaterial({ colorWrite: false }),
    pane: new THREE.MeshStandardMaterial({ color: 0xcfe6f5, roughness: 0.05, metalness: 0.0, transparent: true, opacity: 0.07, depthWrite: false }),
  };
  mat.lamp.userData.isLamp = true;
  const cache = new Map();
  /** Özel renkli (önbellekli) malzeme. Aynı parametreler aynı malzemeyi döndürür (çizim çağrısı sayısını düşük tutar). */
  function color(hex, rough = 0.8, metal = 0) {
    const key = `c${hex}|${rough}|${metal}`;
    if (!cache.has(key)) cache.set(key, M(hex, rough, metal));
    return cache.get(key);
  }
  /** Kendinden ışıklı (önbellekli) malzeme: LED, gösterge vb. Işıklar kapalıyken de görünür. */
  function glowMat(hex, intensity = 1.6) {
    const key = `e${hex}|${intensity}`;
    if (!cache.has(key)) cache.set(key, E(hex, intensity));
    return cache.get(key);
  }

  // ───────────────────────── Temel şekiller ─────────────────────────
  function place(o, p) {
    if (!p) return o;
    if (p.x !== undefined || p.y !== undefined || p.z !== undefined) o.position.set(p.x || 0, p.y || 0, p.z || 0);
    if (p.rx !== undefined || p.ry !== undefined || p.rz !== undefined) o.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0);
    if (p.s !== undefined) o.scale.setScalar(p.s);
    if (p.name) o.name = p.name;
    return o;
  }
  const mesh = (geo, m, p) => place(new THREE.Mesh(geo, m), p);
  /** Kutu: genişlik (x), yükseklik (y), derinlik (z). */
  const box = (w, h, d, m, p) => mesh(new THREE.BoxGeometry(w, h, d), m, p);
  /** Silindir. p.axis: 'x' | 'y' (varsayılan) | 'z'. p.r2: diğer uç yarıçapı (koni). p.seg, p.open. */
  function cyl(r, len, m, p = {}) {
    const g = new THREE.CylinderGeometry(p.r2 !== undefined ? p.r2 : r, r, len, p.seg || 20, 1, !!p.open);
    if (p.axis === 'x') g.rotateZ(-Math.PI / 2); else if (p.axis === 'z') g.rotateX(Math.PI / 2);
    return mesh(g, m, p);
  }
  const sphere = (r, m, p = {}) => mesh(new THREE.SphereGeometry(r, p.seg || 20, p.seg2 || 14), m, p);
  /** Halka (simit). Varsayılan düzlem XY; p.axis 'x' | 'y' ile eksen değiştirilir. */
  function torus(R, r, m, p = {}) {
    const g = new THREE.TorusGeometry(R, r, p.seg2 || 10, p.seg || 28, p.arc || Math.PI * 2);
    if (p.axis === 'x') g.rotateY(Math.PI / 2); else if (p.axis === 'y') g.rotateX(Math.PI / 2);
    return mesh(g, m, p);
  }
  /** Kapsül (uçları yuvarlak silindir). len = düz kısmın uzunluğu. p.axis: 'x'|'y'|'z'. */
  function capsule(r, len, m, p = {}) {
    const g = new THREE.CapsuleGeometry(r, len, p.cap || 3, p.seg || 12);   // uç yayları 3 dilim: üçgen sayısı ~1/3'e iner, görünüm aynı kalır
    if (p.axis === 'x') g.rotateZ(-Math.PI / 2); else if (p.axis === 'z') g.rotateX(Math.PI / 2);
    return mesh(g, m, p);
  }
  /** Düzlem: XY düzleminde, +Z'ye bakar. */
  const plane = (w, h, m, p) => mesh(new THREE.PlaneGeometry(w, h), m, p);
  /** Köşeleri yuvarlatılmış levha: XY düzleminde w×h, Z boyunca d kalınlık (merkezli). */
  function rbox(w, h, d, r, m, p) {
    const s = new THREE.Shape();
    const x = -w / 2, y = -h / 2, rr = Math.min(r, w / 2, h / 2);
    s.moveTo(x + rr, y); s.lineTo(x + w - rr, y); s.quadraticCurveTo(x + w, y, x + w, y + rr);
    s.lineTo(x + w, y + h - rr); s.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    s.lineTo(x + rr, y + h); s.quadraticCurveTo(x, y + h, x, y + h - rr);
    s.lineTo(x, y + rr); s.quadraticCurveTo(x, y, x + rr, y);
    const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 5 });
    g.translate(0, 0, -d / 2);
    return mesh(g, m, p);
  }
  /** Noktalardan geçen boru (kablo, hortum). points: [[x,y,z], ...] */
  function tube(points, r, m, p = {}) {
    const curve = new THREE.CatmullRomCurve3(points.map((q) => (q.isVector3 ? q : new THREE.Vector3(...q))), false, 'catmullrom', p.tension ?? 0.5);
    return mesh(new THREE.TubeGeometry(curve, p.seg || Math.max(8, points.length * 6), r, p.radial || 6, false), m, p);
  }
  function group(children = [], p) {
    const g = new THREE.Group();
    for (const c of children) if (c) g.add(c);
    return place(g, p);
  }

  // ───────────────────────── Yazı, etiket, ekran ─────────────────────────
  /**
   * Yazı levhası (tuval dokulu düzlem, +Z'ye bakar). h = satır yüksekliği (m).
   * opts: color, bg (null = saydam), weight, pad, glow (true = ışıklar kapalıyken de okunur), border, maxChars
   */
  function text(str, opts = {}) {
    const { h = 0.05, color: fg = '#14171a', bg = '#f1efe8', weight = 600, pad = 0.35, glow = false, border = null, align = 'center' } = opts;
    const lines = String(str).split('\n');
    const px = 64;
    const meas = document.createElement('canvas').getContext('2d');
    meas.font = `${weight} ${px}px ${FONT}`;
    const tw = Math.max(...lines.map((l) => meas.measureText(l).width));
    const W = Math.ceil(tw + px * pad * 2), Hh = Math.ceil(px * 1.18 * lines.length + px * pad * 0.9);
    const tex = canvasTexture(W, Hh, (g) => {
      if (bg) { g.fillStyle = bg; roundRect(g, 0, 0, W, Hh, px * 0.16); g.fill(); }
      if (border) { g.strokeStyle = border; g.lineWidth = px * 0.08; roundRect(g, px * 0.05, px * 0.05, W - px * 0.1, Hh - px * 0.1, px * 0.14); g.stroke(); }
      g.font = `${weight} ${px}px ${FONT}`; g.fillStyle = fg; g.textBaseline = 'middle'; g.textAlign = align;
      const tx = align === 'left' ? px * pad : align === 'right' ? W - px * pad : W / 2;
      lines.forEach((l, i) => g.fillText(l, tx, px * pad * 0.45 + px * 1.18 * (i + 0.5)));
    });
    const worldH = h * 1.18 * lines.length + h * pad * 0.9;
    const worldW = worldH * (W / Hh);
    const m = glow
      ? new THREE.MeshBasicMaterial({ map: tex, transparent: !bg, toneMapped: false })
      : new THREE.MeshStandardMaterial({ map: tex, transparent: !bg, roughness: 0.9 });
    const o = plane(worldW, worldH, m, opts);
    o.userData.noBake = true; o.userData.size = [worldW, worldH];
    return o;
  }
  /** Serbest çizimli levha: draw(g, W, H) ile tuvale çizilir. res = metre başına piksel. */
  function decal(w, h, draw, opts = {}) {
    const res = opts.res || 400;
    const W = Math.max(16, Math.min(1024, Math.round(w * res))), Hh = Math.max(16, Math.min(1024, Math.round(h * res)));
    const tex = canvasTexture(W, Hh, draw);
    const m = opts.glow
      ? new THREE.MeshBasicMaterial({ map: tex, transparent: !!opts.transparent, toneMapped: false })
      : new THREE.MeshStandardMaterial({ map: tex, transparent: !!opts.transparent, roughness: opts.rough ?? 0.85, metalness: opts.metal ?? 0 });
    const o = plane(w, h, m, opts);
    o.userData.noBake = true;
    return o;
  }

  const SCREENS = {
    procedure(g, W, H, r) {
      g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#1f4e79'; g.fillRect(0, 0, W, H * 0.12);
      g.fillStyle = '#dfe9f3'; g.fillRect(W * 0.04, H * 0.035, W * 0.35, H * 0.05);
      for (let i = 0; i < 9; i++) {
        g.fillStyle = i === 3 ? '#ffd166' : '#9fb3c8';
        g.fillRect(W * 0.06, H * (0.18 + i * 0.085), W * (0.35 + r() * 0.5), H * 0.035);
      }
    },
    timeline(g, W, H, r) {
      g.fillStyle = '#10151c'; g.fillRect(0, 0, W, H);
      const cols = ['#4cc9f0', '#f72585', '#90be6d', '#f9c74f', '#577590', '#f8961e'];
      for (let row = 0; row < 7; row++) {
        let x = W * 0.12;
        g.fillStyle = '#c9d1d9'; g.fillRect(W * 0.02, H * (0.1 + row * 0.125), W * 0.08, H * 0.05);
        while (x < W * 0.97) {
          const w = W * (0.05 + r() * 0.16);
          g.fillStyle = cols[Math.floor(r() * cols.length)];
          g.fillRect(x, H * (0.08 + row * 0.125), Math.min(w, W * 0.97 - x), H * 0.09);
          x += w + W * 0.008;
        }
      }
      g.fillStyle = '#ff4d4d'; g.fillRect(W * 0.47, 0, W * 0.006, H);
    },
    map(g, W, H) {
      g.fillStyle = '#06223a'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#2f6f4f';
      const blobs = [[0.2, 0.35, 0.12, 0.2], [0.27, 0.68, 0.06, 0.18], [0.52, 0.32, 0.09, 0.14], [0.55, 0.6, 0.07, 0.17], [0.72, 0.34, 0.16, 0.18], [0.85, 0.72, 0.06, 0.08]];
      for (const [x, y, w, h] of blobs) { g.beginPath(); g.ellipse(W * x, H * y, W * w, H * h, 0, 0, 7); g.fill(); }
      g.strokeStyle = '#ffd166'; g.lineWidth = Math.max(1.5, W * 0.008); g.beginPath();
      for (let i = 0; i <= 60; i++) { const x = (i / 60) * W, y = H * (0.5 + 0.36 * Math.sin((i / 60) * Math.PI * 2 + 0.6)); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(W * 0.56, H * (0.5 + 0.36 * Math.sin(0.56 * Math.PI * 2 + 0.6)), W * 0.018, 0, 7); g.fill();
    },
    ecg(g, W, H) {
      g.fillStyle = '#04110b'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#0f3b25'; g.lineWidth = 1;
      for (let x = 0; x < W; x += W / 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
      for (let y = 0; y < H; y += H / 10) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      const trace = (y0, col, amp) => {
        g.strokeStyle = col; g.lineWidth = Math.max(1.5, W * 0.008); g.beginPath();
        for (let i = 0; i <= 200; i++) {
          const t = (i / 200) * 4, ph = t % 1;
          let v = 0.04 * Math.sin(ph * 6.28);
          if (ph > 0.18 && ph < 0.22) v -= 0.15; else if (ph >= 0.22 && ph < 0.27) v += 1.0 * (1 - Math.abs(ph - 0.245) / 0.025); else if (ph >= 0.27 && ph < 0.31) v -= 0.25;
          else if (ph > 0.45 && ph < 0.62) v += 0.22 * Math.sin(((ph - 0.45) / 0.17) * Math.PI);
          const x = (i / 200) * W, y = y0 - v * amp; i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.stroke();
      };
      trace(H * 0.36, '#39ff88', H * 0.24); trace(H * 0.74, '#4cc9f0', H * 0.1);
      g.fillStyle = '#39ff88'; g.font = `700 ${H * 0.16}px ${FONT}`; g.fillText('64', W * 0.82, H * 0.2);
      g.fillStyle = '#4cc9f0'; g.fillText('98', W * 0.82, H * 0.62);
    },
    ultrasound(g, W, H, r) {
      g.fillStyle = '#05070a'; g.fillRect(0, 0, W, H);
      g.save(); g.beginPath(); g.moveTo(W * 0.5, H * 0.06); g.arc(W * 0.5, H * 0.06, H * 0.86, Math.PI * 0.27, Math.PI * 0.73); g.closePath(); g.clip();
      for (let i = 0; i < 900; i++) { const v = Math.floor(40 + r() * 170); g.fillStyle = `rgba(${v},${v},${v},${0.25 + r() * 0.5})`; g.fillRect(r() * W, r() * H, W * 0.03 * r() + 1, H * 0.012 + 1); }
      g.fillStyle = 'rgba(0,0,0,0.75)'; g.beginPath(); g.ellipse(W * 0.5, H * 0.55, W * 0.14, H * 0.12, 0.2, 0, 7); g.fill();
      g.restore();
      g.fillStyle = '#9fb3c8'; g.font = `600 ${H * 0.07}px ${FONT}`; g.fillText('ULTRASOUND 2', W * 0.03, H * 0.09);
    },
    data(g, W, H, r) {
      g.fillStyle = '#0b1220'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#4cc9f0'; g.lineWidth = Math.max(1.5, W * 0.007); g.beginPath();
      let y = H * 0.6; for (let i = 0; i <= 40; i++) { y = clamp(y + (r() - 0.5) * H * 0.14, H * 0.3, H * 0.85); const x = W * (0.05 + 0.6 * i / 40); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      for (let i = 0; i < 5; i++) { g.fillStyle = ['#90be6d', '#f9c74f', '#f94144', '#90be6d', '#577590'][i]; g.fillRect(W * 0.72, H * (0.15 + i * 0.15), W * (0.08 + r() * 0.16), H * 0.08); }
      g.fillStyle = '#dfe9f3'; g.fillRect(W * 0.05, H * 0.08, W * 0.4, H * 0.07);
    },
    video(g, W, H) {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#02040a'); grd.addColorStop(0.55, '#0b2a55'); grd.addColorStop(1, '#3b8fd6');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,0.85)'; for (const [x, y, w] of [[0.2, 0.75, 0.2], [0.55, 0.85, 0.3], [0.75, 0.7, 0.15]]) { g.beginPath(); g.ellipse(W * x, H * y, W * w, H * 0.06, 0, 0, 7); g.fill(); }
    },
    text(g, W, H, r) {
      g.fillStyle = '#f4f1e8'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 11; i++) { g.fillStyle = i % 4 === 0 ? '#1f4e79' : '#444'; g.fillRect(W * 0.07, H * (0.08 + i * 0.08), W * (0.3 + r() * 0.55), H * 0.03); }
    },
  };
  /**
   * Kendinden ışıklı ekran (ışıklar kapalıyken de görünür). kind: procedure | timeline | map | ecg | ultrasound | data | video | text
   * veya draw(g, W, H, rand) fonksiyonu.
   */
  function screen(w, h, kind = 'procedure', opts = {}) {
    const draw = typeof kind === 'function' ? kind : SCREENS[kind] || SCREENS.procedure;
    const r = rng(opts.seed || hashStr(String(kind)) + Math.round(w * 1000));
    const W = 256, Hh = Math.max(32, Math.round((256 * h) / w));
    const tex = canvasTexture(W, Hh, (g) => draw(g, W, Hh, r));
    const o = plane(w, h, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), opts);
    o.userData.noBake = true; o.userData.screen = true;
    return o;
  }

  // ───────────────────────── Sık kullanılan eşyalar ─────────────────────────
  /** Dizüstü bilgisayar: tabanı XZ düzleminde, ekranı arkada (−Z) dik durur; ekran +Z'ye bakar. Genişlik ~0,34 m. */
  function laptop(opts = {}) {
    const g = new THREE.Group();
    g.add(box(0.34, 0.02, 0.24, mat.dark, { y: 0.01 }));
    g.add(box(0.3, 0.004, 0.12, mat.black, { y: 0.022, z: -0.03 }));
    const lid = new THREE.Group();
    lid.add(box(0.34, 0.23, 0.012, mat.dark, { y: 0.115 }));
    lid.add(screen(0.31, 0.2, opts.screen || 'procedure', { y: 0.118, z: 0.0075, seed: opts.seed }));
    lid.position.set(0, 0.02, -0.12); lid.rotation.x = -(((opts.open ?? 105) - 90) * Math.PI) / 180;
    g.add(lid);
    return place(g, opts);
  }
  /** Tutamak (handrail): uzunluğu X ekseni boyunca; iki ayak üzerinde, duvardan 6 cm yüksekte. Varsayılan renk mavi. */
  function handrail(len = 0.55, opts = {}) {
    const m = opts.mat || mat.blue;
    const g = new THREE.Group();
    g.add(capsule(0.016, len - 0.03, m, { axis: 'x', z: 0.06, seg: 8 }));
    g.add(cyl(0.014, 0.06, mat.alu, { axis: 'z', x: -len / 2 + 0.04, z: 0.03, seg: 8 }));
    g.add(cyl(0.014, 0.06, mat.alu, { axis: 'z', x: len / 2 - 0.04, z: 0.03, seg: 8 }));
    return place(g, opts);
  }
  /** Kargo transfer çantası (CTB): beyaz kumaş çanta. Ölçü: w×h×d; etiket +Z yüzünde. */
  function ctb(w = 0.5, h = 0.25, d = 0.42, opts = {}) {
    const g = new THREE.Group();
    g.add(rbox(w, h, d, 0.03, opts.mat || mat.fabric));
    g.add(box(w * 0.98, 0.03, 0.006, mat.blue, { z: d / 2 + 0.002, y: h * 0.28 }));
    g.add(box(0.2 * w, 0.045, 0.01, mat.fabric, { z: d / 2 + 0.006, y: h * 0.28 }));
    if (opts.label !== false) g.add(text(opts.label || 'CTB', { h: Math.min(0.035, h * 0.16), z: d / 2 + 0.004, y: -h * 0.12, bg: '#ffffff' }));
    return place(g, opts);
  }
  /** Cırt cırt (Velcro) karesi: duvarlarda her yerde bulunur. */
  const velcro = (opts = {}) => box(opts.w || 0.05, opts.h || 0.05, 0.004, opts.yellow ? mat.velcroYellow : mat.velcroBlue, opts);
  /** Küçük gösterge LED'i. */
  const led = (c = 'green', opts = {}) => sphere(opts.r || 0.008, { green: mat.ledGreen, red: mat.ledRed, blue: mat.ledBlue, amber: mat.ledAmber, white: mat.ledWhite }[c] || mat.ledGreen, { seg: 8, seg2: 6, ...opts });
  /** Fotoğraf makinesi (gövde + objektif); objektif +Z'ye bakar. */
  function camera(opts = {}) {
    const g = new THREE.Group();
    g.add(box(0.14, 0.1, 0.07, mat.black));
    g.add(cyl(0.04, 0.12, mat.black, { axis: 'z', z: 0.09 }));
    g.add(cyl(0.036, 0.004, mat.glass, { axis: 'z', z: 0.152 }));
    return place(g, opts);
  }
  /** Taşınabilir yangın söndürücü (PFE): kırmızı tüp, tabanı XY düzleminde duvara yaslı, ekseni Y. */
  function fireExt(opts = {}) {
    const g = new THREE.Group();
    g.add(capsule(0.07, 0.3, mat.red, { axis: 'y', z: 0.08 }));
    g.add(cyl(0.02, 0.08, mat.black, { y: 0.24, z: 0.08 }));
    g.add(box(0.03, 0.02, 0.12, mat.black, { y: 0.28, z: 0.12 }));
    g.add(box(0.18, 0.03, 0.02, mat.alu, { y: 0.05, z: 0.01 }));
    return place(g, opts);
  }
  /** Havalandırma ızgarası (duvara yapışık, +Z'ye bakar). */
  function vent(w = 0.3, h = 0.15, opts = {}) {
    const g = new THREE.Group();
    g.add(box(w, h, 0.012, mat.alu));
    const n = Math.max(3, Math.round(h / 0.025));
    for (let i = 0; i < n; i++) g.add(box(w * 0.9, (h / n) * 0.45, 0.006, mat.black, { y: -h / 2 + (h / n) * (i + 0.5), z: 0.006 }));
    return place(g, opts);
  }
  /** Lastik/elastik bant (bungee): iki nokta arasında ince çubuk. */
  function strap(a, b, opts = {}) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const len = va.distanceTo(vb);
    const o = cyl(opts.r || 0.006, len, opts.mat || mat.blue, { seg: 6 });
    o.position.copy(va).lerp(vb, 0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize());
    return o;
  }
  /** Aydınlatma armatürü (ISS'teki katı hal ışık ünitesi gibi): uzunluğu X boyunca, ışık +Z'ye bakar. */
  function lightFixture(len = 0.7, opts = {}) {
    const g = new THREE.Group();
    g.add(box(len, 0.12, 0.035, mat.lightgrey));
    const l = box(len * 0.92, 0.085, 0.01, mat.lamp, { z: 0.02 });
    g.add(l);
    return place(g, opts);
  }
  /**
   * Gerçek pencere: içinden Dünya ve istasyonun dışı görünür. Duvara yapışık durur, +Z içeri bakar.
   * shape 'round' (w = çap) ya da 'rect' (w × h). opts.frame = false ile çerçevesiz. opts.geo ile özel biçimli açıklık (XY düzleminde geometri).
   */
  function windowPort(w = 0.4, h = w, opts = {}) {
    const g = new THREE.Group();
    const round = opts.shape !== 'rect';
    const mk = () => opts.geo ? opts.geo.clone() : round ? new THREE.CircleGeometry(w / 2, 36) : new THREE.PlaneGeometry(w, h);
    const mask = mesh(mk(), mat.portal, { z: 0.014 });
    mask.renderOrder = -10; mask.userData.noBake = true; mask.userData.portal = true;
    g.add(mask);
    const glass = mesh(mk(), mat.pane, { z: 0.02 }); glass.userData.noBake = true; glass.renderOrder = 5; g.add(glass);
    if (opts.frame !== false && !opts.geo) {
      const fm = opts.mat || mat.alu, t = opts.t || 0.035;
      if (round) { g.add(torus(w / 2 + t * 0.6, t, fm, { z: 0.018, seg: 40 })); }
      else for (const [x, y, fw, fh] of [[0, h / 2 + t / 2, w + 2 * t, t], [0, -h / 2 - t / 2, w + 2 * t, t], [w / 2 + t / 2, 0, t, h], [-w / 2 - t / 2, 0, t, h]]) g.add(box(fw, fh, 0.04, fm, { x, y, z: 0.02 }));
    }
    return place(g, opts);
  }
  /** Yuvarlak lumboz (pencere). r = cam yarıçapı. */
  const porthole = (r = 0.2, opts = {}) => windowPort(r * 2, r * 2, opts);

  // ───────────────────────── Raf yüzleri ─────────────────────────
  const rackTexCache = new Map();
  function rackTexture(style, seed) {
    const key = `${style}|${seed}`;
    if (rackTexCache.has(key)) return rackTexCache.get(key);
    const r = rng(seed * 7919 + hashStr(style));
    const W = 384, Hh = 768;
    const tex = canvasTexture(W, Hh, (g) => {
      const base = { stowage: '#e3decd', avionics: '#c9ccd0', system: '#d9d6cb', blank: '#dedbd0', express: '#dbd8cd', science: '#d8d6cf', soft: '#e7e2d3' }[style] || '#dbd8cd';
      g.fillStyle = base; g.fillRect(0, 0, W, Hh);
      // ince gürültü
      for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.015 + r() * 0.03})`; g.fillRect(r() * W, r() * Hh, 2 + r() * 5, 1 + r() * 3); }
      const seam = (x, y, w, h, rad = 6, col = 'rgba(40,40,40,0.55)') => { g.strokeStyle = col; g.lineWidth = 2; roundRect(g, x, y, w, h, rad); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1; roundRect(g, x + 2, y + 2, w - 4, h - 4, rad); g.stroke(); };
      const screw = (x, y) => { g.fillStyle = '#8b8e92'; g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); g.fillStyle = '#55585c'; g.fillRect(x - 2, y - 0.5, 4, 1); };
      const label = (x, y, w, h, col = '#fff') => { g.fillStyle = col; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(0,0,0,0.75)'; for (let i = 0; i < 2; i++) g.fillRect(x + 3, y + 3 + i * (h / 2 - 1), w * (0.4 + r() * 0.45), Math.max(1.5, h * 0.18)); };
      const velcroSq = (x, y) => { g.fillStyle = r() < 0.5 ? '#2d4f9e' : '#d9b334'; g.fillRect(x, y, 14, 14); };
      const m = 26; // kenar payı (koltuk rayları)
      if (style === 'express' || style === 'science') {
        const rows = 4, cols = 2, top = 18, areaH = Hh * 0.74, cw = (W - 2 * m) / cols, ch = areaH / rows;
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const x = m + i * cw + 4, y = top + j * ch + 4, w = cw - 8, h = ch - 8;
          const kind = r();
          if (kind < (style === 'science' ? 0.55 : 0.3)) { // etkin deney modülü
            g.fillStyle = ['#2b2f36', '#3a4a5c', '#444a3a', '#5a4638'][Math.floor(r() * 4)]; roundRect(g, x, y, w, h, 6); g.fill();
            g.fillStyle = '#0a0d12'; g.fillRect(x + 10, y + 12, w * 0.45, h * 0.4);
            for (let k = 0; k < 6; k++) { g.fillStyle = ['#35ff6a', '#ffb020', '#3ba0ff', '#ff3b30'][Math.floor(r() * 4)]; g.beginPath(); g.arc(x + w * 0.62 + (k % 3) * 14, y + 20 + Math.floor(k / 3) * 14, 3, 0, 7); g.fill(); }
            for (let k = 0; k < 4; k++) { g.fillStyle = '#9a9da1'; g.beginPath(); g.arc(x + 18 + k * 22, y + h - 20, 6, 0, 7); g.fill(); g.fillStyle = '#222'; g.beginPath(); g.arc(x + 18 + k * 22, y + h - 20, 3, 0, 7); g.fill(); }
            label(x + w * 0.55, y + h * 0.55, w * 0.36, 16);
          } else { // kilitli dolap kapağı
            g.fillStyle = ['#e9e7e0', '#dfddd4', '#e4e0d2'][Math.floor(r() * 3)]; roundRect(g, x, y, w, h, 6); g.fill();
            seam(x, y, w, h);
            g.fillStyle = '#6d7075'; g.fillRect(x + w * 0.3, y + 10, w * 0.4, 7);
            screw(x + 10, y + 10); screw(x + w - 10, y + 10); screw(x + 10, y + h - 10); screw(x + w - 10, y + h - 10);
            label(x + w * 0.2, y + h * 0.42, w * 0.6, 20);
            if (r() < 0.5) velcroSq(x + 14 + r() * (w - 40), y + h * 0.68);
          }
        }
        for (let d = 0; d < 2; d++) { const y = top + areaH + 8 + d * ((Hh - top - areaH - 20) / 2); const h = (Hh - top - areaH - 28) / 2; g.fillStyle = '#e6e3da'; roundRect(g, m + 4, y, W - 2 * m - 8, h, 5); g.fill(); seam(m + 4, y, W - 2 * m - 8, h); g.fillStyle = '#6d7075'; g.fillRect(W * 0.38, y + h * 0.4, W * 0.24, 7); }
      } else if (style === 'stowage' || style === 'soft') {
        const rows = 3, cols = 2, cw = (W - 2 * m) / cols, ch = (Hh - 30) / rows;
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const x = m + i * cw + 5, y = 15 + j * ch + 5, w = cw - 10, h = ch - 10;
          g.fillStyle = ['#ebe6d6', '#e2dccb', '#e7e1cf'][Math.floor(r() * 3)]; roundRect(g, x, y, w, h, 14); g.fill();
          g.setLineDash([5, 4]); g.strokeStyle = 'rgba(90,85,70,0.7)'; g.lineWidth = 1.5; roundRect(g, x + 6, y + 6, w - 12, h - 12, 10); g.stroke(); g.setLineDash([]);
          g.fillStyle = '#2c6bb3'; g.fillRect(x, y + h * 0.3, w, 9); g.fillRect(x, y + h * 0.7, w, 9);
          g.fillStyle = '#c9ccd0'; g.fillRect(x + w * 0.45, y + h * 0.3 - 3, 18, 15); g.fillRect(x + w * 0.45, y + h * 0.7 - 3, 18, 15);
          label(x + w * 0.2, y + h * 0.45, w * 0.6, 22);
        }
      } else if (style === 'avionics') {
        for (let j = 0; j < 5; j++) {
          const y = 14 + j * ((Hh - 28) / 5), h = (Hh - 28) / 5 - 8;
          g.fillStyle = j % 2 ? '#b9bcc1' : '#c4c7cb'; roundRect(g, m + 4, y, W - 2 * m - 8, h, 5); g.fill(); seam(m + 4, y, W - 2 * m - 8, h);
          for (let k = 0; k < 5; k++) { g.fillStyle = '#3c3f44'; g.beginPath(); g.arc(m + 34 + k * 46, y + h * 0.3, 10, 0, 7); g.fill(); g.fillStyle = '#b08d3a'; g.beginPath(); g.arc(m + 34 + k * 46, y + h * 0.3, 5, 0, 7); g.fill(); }
          for (let k = 0; k < 8; k++) { g.fillStyle = r() < 0.7 ? '#35ff6a' : '#ffb020'; g.fillRect(m + 30 + k * 20, y + h * 0.66, 8, 5); }
          label(W - m - 110, y + h * 0.58, 84, 20);
        }
      } else { // system / blank
        const n = style === 'blank' ? 2 : 3;
        for (let j = 0; j < n; j++) {
          const y = 14 + j * ((Hh - 28) / n), h = (Hh - 28) / n - 8, x = m + 4, w = W - 2 * m - 8;
          seam(x, y, w, h, 10);
          for (const [sx, sy] of [[12, 12], [w - 12, 12], [12, h - 12], [w - 12, h - 12], [w / 2, 12], [w / 2, h - 12]]) screw(x + sx, y + sy);
          if (style === 'system') {
            if (j === 0) { g.fillStyle = '#2b2e33'; for (let k = 0; k < 9; k++) g.fillRect(x + w * 0.15, y + h * 0.25 + k * 12, w * 0.7, 6); }
            if (j === 1) { g.fillStyle = '#c0c3c7'; g.fillRect(x + w * 0.12, y + h * 0.3, w * 0.76, h * 0.34); for (let k = 0; k < 6; k++) { g.fillStyle = '#44474c'; g.fillRect(x + w * 0.16 + k * (w * 0.115), y + h * 0.36, 12, 26); g.fillStyle = r() < 0.6 ? '#35ff6a' : '#ffb020'; g.fillRect(x + w * 0.16 + k * (w * 0.115) + 3, y + h * 0.56, 6, 5); } }
            if (j === 2) { const sw = 12; for (let k = 0; k * sw < w * 0.5; k++) { g.fillStyle = k % 2 ? '#1b1b1b' : '#e6b422'; g.fillRect(x + w * 0.25 + k * sw, y + h * 0.2, sw, 12); } label(x + w * 0.25, y + h * 0.3, w * 0.5, 26); }
          }
          if (r() < 0.7) velcroSq(x + 20 + r() * (w - 60), y + h * 0.75);
          if (r() < 0.6) label(x + w * 0.1 + r() * w * 0.4, y + h * 0.82, 70, 18);
        }
      }
      // koltuk rayları (seat track) — raf kenarlarındaki delikli şeritler
      for (const x of [3, W - m + 3]) {
        g.fillStyle = '#a58f58'; g.fillRect(x, 0, m - 6, Hh);
        g.fillStyle = '#4c4226'; for (let y = 10; y < Hh; y += 18) { g.beginPath(); g.arc(x + (m - 6) / 2, y, 4, 0, 7); g.fill(); }
      }
    });
    rackTexCache.set(key, tex);
    return tex;
  }
  /**
   * Raf ön yüzü. XY düzleminde w×h, +Z koridora bakar (arka yüzü z=0'da duvara oturur).
   * style: express | science | stowage | soft | avionics | system | blank
   */
  function rackFront(opts = {}) {
    const { w = 1.0, h = 2.0, style = 'express', seed = 1 } = opts;
    const g = new THREE.Group();
    const key = `rack|${style}|${seed % 4}`;
    if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ map: rackTexture(style, seed % 4), roughness: 0.86 }));
    const face = plane(w, h, cache.get(key), { z: 0.012 });
    g.add(face);
    g.add(box(w + 0.02, h + 0.02, 0.012, mat.panel, { z: 0.004 }));
    return place(g, opts);
  }

  // ───────────────────────── Modül kabuğu (duvarlar, kapaklar) ─────────────────────────
  /** Delikli duvar paneli geometrisi: XY düzleminde w×h, merkezde, +Z'ye bakar. holes: [{x,y,w,h}] */
  function panelGeo(w, h, holes = []) {
    const xs = [-w / 2, w / 2], ys = [-h / 2, h / 2];
    for (const o of holes) {
      xs.push(clamp(o.x - o.w / 2, -w / 2, w / 2), clamp(o.x + o.w / 2, -w / 2, w / 2));
      ys.push(clamp(o.y - o.h / 2, -h / 2, h / 2), clamp(o.y + o.h / 2, -h / 2, h / 2));
    }
    const uniq = (a) => [...new Set(a.map((v) => Math.round(v * 1e4) / 1e4))].sort((p, q) => p - q);
    const X = uniq(xs), Y = uniq(ys);
    const pos = [], nor = [], uv = [];
    for (let i = 0; i + 1 < X.length; i++) for (let j = 0; j + 1 < Y.length; j++) {
      const cx = (X[i] + X[i + 1]) / 2, cy = (Y[j] + Y[j + 1]) / 2;
      if (holes.some((o) => Math.abs(cx - o.x) < o.w / 2 && Math.abs(cy - o.y) < o.h / 2)) continue;
      const x0 = X[i], x1 = X[i + 1], y0 = Y[j], y1 = Y[j + 1];
      pos.push(x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0);
      for (let k = 0; k < 6; k++) nor.push(0, 0, 1);
      uv.push(x0, y0, x1, y0, x1, y1, x0, y0, x1, y1, x0, y1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    return g;
  }
  /** ABD segmenti kapak çerçevesi: yuvarlatılmış kare halka (XY düzleminde, +Z'ye doğru kalınlık). */
  function hatchFrame(size = 1.2, opts = {}) {
    const outer = size + 0.34, r = 0.3, t = opts.t || 0.07;
    const rr = (s, half, rad) => { s.moveTo(-half + rad, -half); s.lineTo(half - rad, -half); s.quadraticCurveTo(half, -half, half, -half + rad); s.lineTo(half, half - rad); s.quadraticCurveTo(half, half, half - rad, half); s.lineTo(-half + rad, half); s.quadraticCurveTo(-half, half, -half, half - rad); s.lineTo(-half, -half + rad); s.quadraticCurveTo(-half, -half, -half + rad, -half); };
    const shape = new THREE.Shape(); rr(shape, outer / 2, r + 0.1);
    const hole = new THREE.Path(); rr(hole, size / 2, r); shape.holes.push(hole);
    const g = new THREE.Group();
    g.add(mesh(new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false, curveSegments: 6 }), opts.mat || mat.alu));
    // fotolüminesan acil çıkış işaretleri
    for (const [x, y, w, h] of [[0, outer / 2 - 0.05, 0.3, 0.025], [0, -outer / 2 + 0.05, 0.3, 0.025], [outer / 2 - 0.05, 0, 0.025, 0.3], [-outer / 2 + 0.05, 0, 0.025, 0.3]]) g.add(box(w, h, 0.004, mat.glow, { x, y, z: t + 0.002 }));
    return place(g, opts);
  }
  /** ABD segmenti kapak kapağı (açık konumda duvara yaslı durur): XY düzleminde, +Z'ye bakar. */
  function hatchDoor(size = 1.2, opts = {}) {
    const g = new THREE.Group();
    g.add(rbox(size + 0.08, size + 0.08, 0.07, 0.3, mat.white));
    g.add(cyl(0.13, 0.03, mat.alu, { axis: 'z', z: 0.045 }));
    g.add(cyl(0.1, 0.01, mat.glass, { axis: 'z', z: 0.062 }));
    g.add(torus(0.2, 0.014, mat.steel, { x: -0.3, y: -0.3, z: 0.06 }));
    g.add(box(0.03, 0.2, 0.03, mat.steel, { x: -0.3, y: -0.3, z: 0.05 }));
    return place(g, opts);
  }
  /** Rus segmenti yuvarlak kapak halkası (XY düzleminde). */
  function roundHatchRing(d = 0.8, opts = {}) {
    const g = new THREE.Group();
    const ri = d / 2, ro = (d / 2) * 1.6;
    const ring = mesh(new THREE.RingGeometry(ri, ro, 40), opts.mat || mat.rsPanel, { z: 0.004 });
    g.add(ring);
    g.add(torus(ri + 0.02, 0.028, mat.steel, { z: 0.02 }));
    g.add(torus(ro - 0.02, 0.012, mat.grey, { z: 0.012 }));
    for (let i = 0; i < 4; i++) g.add(box(0.12, 0.02, 0.004, mat.glow, { x: Math.cos(i * Math.PI / 2 + Math.PI / 4) * (ro - 0.09), y: Math.sin(i * Math.PI / 2 + Math.PI / 4) * (ro - 0.09), z: 0.008, rz: i * Math.PI / 2 + Math.PI / 4 + Math.PI / 2 }));
    return place(g, opts);
  }
  /** Rus segmenti kapak kapağı (açık, menteşesinden yana dönmüş). */
  function roundHatchDoor(d = 0.8, opts = {}) {
    const g = new THREE.Group();
    g.add(cyl(d / 2 + 0.03, 0.07, mat.rsPanel, { axis: 'z', seg: 32 }));
    g.add(cyl(d / 2 - 0.08, 0.03, mat.grey, { axis: 'z', z: 0.045, seg: 32 }));
    g.add(torus(0.12, 0.015, mat.steel, { z: 0.075 }));
    g.add(box(0.26, 0.025, 0.025, mat.steel, { z: 0.07 }));
    return place(g, opts);
  }

  /**
   * Bir modülün varsayılan iç kabuğunu kurar: her parça için dört duvar + uç perdeleri, kapak açıklıkları,
   * köşe kirişleri (standoff), ışık armatürleri ve kapak çerçeveleri.
   * @param {object} mod  yerleşim kaydı (layout.js)
   * @param {Array} opens openings(mod) sonucu
   * @returns {THREE.Group} yerel koordinatlarda kabuk
   */
  function shell(mod, opens) {
    const g = new THREE.Group(); g.name = 'shell'; g.userData.shell = true;
    const ros = mod.style === 'ros', usos = mod.style === 'usos', pma = mod.style === 'pma', soft = mod.style === 'soft';
    const wallMat = { 'y+': ros ? mat.rsCeil : soft ? mat.softWall : pma ? mat.dark : mat.panel, 'y-': ros ? mat.rsFloor : soft ? mat.softWall : pma ? mat.dark : mat.panel, 'z+': ros ? mat.rsWall : soft ? mat.softWall : pma ? mat.dark : mat.panel, 'z-': ros ? mat.rsWall : soft ? mat.softWall : pma ? mat.dark : mat.panel };
    const endMat = ros ? mat.rsPanel : soft ? mat.softWall : pma ? mat.dark : mat.white;
    const cornerMat = ros ? mat.rsPanel : soft ? mat.softWall : pma ? mat.black : mat.white;
    const segs = mod.segs;
    segs.forEach((seg, si) => {
      const L = seg.x1 - seg.x0, xc = (seg.x0 + seg.x1) / 2;
      const k = seg.round ? 0.5 : 1; // yuvarlak kesitte ana yüzler dar, köşeler pahlı (sekizgen)
      const wy = seg.hz * 2 * k, wz = seg.hy * 2 * k;
      const mk = (face) => opens.filter((o) => o.seg === seg && o.face === face);
      // y± yüzleri (tavan / zemin): düzlem XZ. Panel yerel X = modül x, panel Y = modül z.
      for (const sgn of [1, -1]) {
        const face = sgn > 0 ? 'y+' : 'y-';
        const holes = mk(face).map((o) => ({ x: o.c.x - xc, y: o.c.z * sgn, w: o.size, h: o.size }));
        const m = mesh(panelGeo(L, wy, holes), wallMat[face]);
        m.rotation.x = sgn > 0 ? Math.PI / 2 : -Math.PI / 2; // +Z -> -Y (tavan içeri bakar) / +Y
        m.position.set(xc, sgn * seg.hy, 0);
        g.add(m);
      }
      // z± yüzleri: panel X = modül x (z- için) ...
      for (const sgn of [1, -1]) {
        const face = sgn > 0 ? 'z+' : 'z-';
        const holes = mk(face).map((o) => ({ x: (o.c.x - xc) * -sgn, y: o.c.y, w: o.size, h: o.size }));
        const m = mesh(panelGeo(L, wz, holes), wallMat[face]);
        m.rotation.y = sgn > 0 ? Math.PI : 0; // z+ duvarı -Z'ye bakar
        m.position.set(xc, 0, sgn * seg.hz);
        g.add(m);
      }
      // köşeler
      if (seg.round) {
        const cy = seg.hy * (1 - k), cz = seg.hz * (1 - k);
        const len = Math.hypot(cy, cz);
        for (const sy of [1, -1]) for (const sz of [1, -1]) {
          const m = plane(L, len, cornerMat);
          m.position.set(xc, sy * (seg.hy - cy / 2), sz * (seg.hz - cz / 2));
          // düzlemin normali içeri (merkeze) baksın, uzun kenarı x boyunca
          const n = new THREE.Vector3(0, -sy * cz, -sz * cy).normalize();
          const xAxis = new THREE.Vector3(1, 0, 0), yAxis = new THREE.Vector3().crossVectors(n, xAxis);
          m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, n));
          g.add(m);
        }
      } else if (usos) {
        const s = 0.15;
        for (const sy of [1, -1]) for (const sz of [1, -1]) {
          const b = box(L, s, s, mat.white, { x: xc, y: sy * (seg.hy - s * 0.32), z: sz * (seg.hz - s * 0.32), rx: Math.PI / 4 });
          g.add(b);
          if (sy > 0) { // üst kirişlerde ışık armatürleri
            const n = Math.max(1, Math.floor(L / 1.6));
            for (let i = 0; i < n; i++) {
              const lx = seg.x0 + (L / n) * (i + 0.5);
              const f = lightFixture(Math.min(0.8, (L / n) * 0.6));
              f.position.set(lx, sy * (seg.hy - 0.16), sz * (seg.hz - 0.16));
              const nrm = new THREE.Vector3(0, -sy, -sz).normalize();
              const xAxis = new THREE.Vector3(1, 0, 0), yAxis = new THREE.Vector3().crossVectors(nrm, xAxis);
              f.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, nrm));
              g.add(f);
            }
          }
        }
      }
      if (!(usos && !seg.round)) { // Rus segmenti ve yuvarlak kesitli bölümler: tavanda tek sıra ışık paneli
        const n = Math.max(1, Math.floor(L / 1.7));
        for (let i = 0; i < n; i++) {
          const f = lightFixture(Math.min(0.5, L * 0.4)); f.position.set(seg.x0 + (L / n) * (i + 0.5), seg.hy - 0.02, 0); f.rotation.x = Math.PI / 2; g.add(f);
        }
      }
      // uç perdeleri
      for (const end of ['x-', 'x+']) {
        const x = end === 'x-' ? seg.x0 : seg.x1;
        const nb = end === 'x-' ? segs[si - 1] : segs[si + 1];
        let holes = mk(end).map((o) => ({ x: o.c.z * (end === 'x-' ? -1 : 1), y: o.c.y, w: o.size, h: o.size }));
        if (nb) {
          const hy = Math.min(nb.hy, seg.hy), hz = Math.min(nb.hz, seg.hz);
          if (nb.hy >= seg.hy && nb.hz >= seg.hz) continue; // komşu daha geniş: duvarı o çizer
          holes = [{ x: 0, y: 0, w: hz * 2 * (nb.round ? 0.75 : 1), h: hy * 2 * (nb.round ? 0.75 : 1) }];
        }
        const m = mesh(panelGeo(seg.hz * 2, seg.hy * 2, holes), endMat);
        m.rotation.y = end === 'x-' ? Math.PI / 2 : -Math.PI / 2; // içeri bak
        m.position.set(x, 0, 0);
        g.add(m);
      }
    });
    // kapak çerçeveleri
    for (const o of opens) {
      const fr = o.shape === 'round' ? roundHatchRing(o.size, { mat: ros ? mat.rsPanel : mat.alu }) : hatchFrame(o.size);
      orientToFace(fr, o.face); fr.position.copy(o.c).add(FACE_N[o.face].clone().multiplyScalar(0.004));
      fr.userData.hatchTo = o.to;
      g.add(fr);
    }
    return g;
  }

  /** İki modül arasındaki geçit (vestibül): yerel +Z boyunca 0..len, kare ya da yuvarlak tünel. */
  function vestibule(len, size, shape, styleRos) {
    const g = new THREE.Group();
    const m = styleRos ? mat.rsPanel : mat.white;
    if (shape === 'round') {
      const c = mesh(new THREE.CylinderGeometry(size / 2, size / 2, len, 28, 1, true), new THREE.MeshStandardMaterial({ color: m.color, roughness: 0.9, side: THREE.BackSide }));
      c.rotation.x = Math.PI / 2; c.position.z = len / 2; g.add(c);
      g.add(torus(size / 2 - 0.01, 0.02, mat.steel, { z: len / 2 }));
    } else {
      const h = size / 2;
      for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const p = plane(len, size, m);
        const n = new THREE.Vector3(-nx, -ny, 0), xAxis = new THREE.Vector3(0, 0, 1), yAxis = new THREE.Vector3().crossVectors(n, xAxis);
        p.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, n));
        p.position.set(nx * h, ny * h, len / 2);
        g.add(p);
      }
      // geçitteki kablo demeti ve hava kanalı (ISS'te kapaklardan geçen "jumper"lar)
      g.add(tube([[h - 0.06, h - 0.12, 0], [h - 0.05, h - 0.08, len * 0.5], [h - 0.06, h - 0.12, len]], 0.035, mat.fabric, { seg: 8 }));
      g.add(tube([[-h + 0.06, h - 0.1, 0], [-h + 0.07, h - 0.06, len * 0.5], [-h + 0.06, h - 0.1, len]], 0.02, mat.dark, { seg: 8 }));
    }
    return g;
  }

  // ───────────────────────── Yüz çerçeveleri ─────────────────────────
  // Yüz çerçevesi: Z = içeri bakan normal; yan duvarlarda Y = modülün "yukarı"sı; tavan/zeminde X = modül ekseni.
  const FACE_N = {
    'y+': new THREE.Vector3(0, -1, 0), 'y-': new THREE.Vector3(0, 1, 0),
    'z+': new THREE.Vector3(0, 0, -1), 'z-': new THREE.Vector3(0, 0, 1),
    'x+': new THREE.Vector3(-1, 0, 0), 'x-': new THREE.Vector3(1, 0, 0),
  };
  function faceBasis(face) {
    const n = FACE_N[face].clone();
    let X, Y;
    if (face[0] === 'z') { Y = new THREE.Vector3(0, 1, 0); X = new THREE.Vector3().crossVectors(Y, n); }
    else if (face[0] === 'y') { X = new THREE.Vector3(1, 0, 0); Y = new THREE.Vector3().crossVectors(n, X); }
    else { Y = new THREE.Vector3(0, 1, 0); X = new THREE.Vector3().crossVectors(Y, n); }
    return new THREE.Matrix4().makeBasis(X, Y, n);
  }
  function orientToFace(obj, face) { obj.quaternion.setFromRotationMatrix(faceBasis(face)); return obj; }
  /**
   * Bir nesneyi (özellikle figürü) yönlendirir: nesnenin +Z'si `facing` yönüne, +Y'si olabildiğince `up` yönüne bakar.
   * Vektörler nesnenin EBEVEYN çerçevesindedir ([x,y,z] dizisi ya da Vector3). Figürde: facing = yüzün baktığı yön, up = baş yönü.
   */
  function aim(obj, facing = [0, 0, 1], up = [0, 1, 0]) {
    const v = (a) => (a && a.isVector3 ? a.clone() : new THREE.Vector3(...a));
    const Z = v(facing).normalize(); let Y = v(up).normalize();
    let X = new THREE.Vector3().crossVectors(Y, Z);
    if (X.lengthSq() < 1e-6) X = new THREE.Vector3().crossVectors(Math.abs(Z.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0), Z);
    X.normalize(); Y = new THREE.Vector3().crossVectors(Z, X).normalize();
    obj.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
    return obj;
  }

  // ───────────────────────── Birleştirme (bake) ─────────────────────────
  /**
   * Bir grubun içindeki sabit ağları malzemeye göre birleştirir (çizim çağrısı sayısını düşürür).
   * userData.noBake / userData.dynamic işaretli nesneler ve onların alt ağaçları olduğu gibi bırakılır.
   * Dönen grup, aynı yerel çerçevededir.
   */
  function bake(root, tag = {}) {
    root.updateMatrixWorld(true);
    const inv = root.matrixWorld.clone().invert();
    const buckets = new Map();
    const keep = [];
    const walk = (o, blocked) => {
      const flagged = o !== root && (o.userData.noBake || o.userData.dynamic || o.userData.keep);
      const b = blocked || flagged;
      if (flagged && !blocked) { keep.push(o); return; }
      if (o.isMesh && !b) {
        const m = o.material;
        if (Array.isArray(m) || !o.geometry || !o.geometry.attributes.position) { keep.push(o); return; }
        if (!buckets.has(m)) buckets.set(m, []);
        buckets.get(m).push(o);
      } else if ((o.isLine || o.isPoints || o.isSprite || o.isLight) && !b) { keep.push(o); return; }
      for (const c of o.children) walk(c, b);
    };
    walk(root, false);
    const out = new THREE.Group();
    out.name = root.name; out.userData = { ...root.userData };
    out.position.copy(root.position); out.quaternion.copy(root.quaternion); out.scale.copy(root.scale);
    const tmp = new THREE.Matrix4(), nm = new THREE.Matrix3();
    for (const [m, list] of buckets) {
      let n = 0;
      const parts = list.map((o) => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry; n += g.attributes.position.count; return [o, g]; });
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
      let off = 0;
      const v = new THREE.Vector3();
      for (const [o, g] of parts) {
        tmp.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(tmp);
        const flip = tmp.determinant() < 0;
        const p = g.attributes.position, nn = g.attributes.normal, uu = g.attributes.uv;
        const cnt = p.count;
        for (let i = 0; i < cnt; i++) {
          let src = i;
          if (flip) { const tri = Math.floor(i / 3) * 3, k = i - tri; src = tri + (k === 1 ? 2 : k === 2 ? 1 : 0); }
          v.fromBufferAttribute(p, src).applyMatrix4(tmp); pos[(off + i) * 3] = v.x; pos[(off + i) * 3 + 1] = v.y; pos[(off + i) * 3 + 2] = v.z;
          if (nn) { v.fromBufferAttribute(nn, src).applyMatrix3(nm).normalize(); nor[(off + i) * 3] = v.x; nor[(off + i) * 3 + 1] = v.y; nor[(off + i) * 3 + 2] = v.z; }
          if (uu) { uv[(off + i) * 2] = uu.getX(src); uv[(off + i) * 2 + 1] = uu.getY(src); }
        }
        off += cnt;
        if (g !== o.geometry) g.dispose();
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.computeBoundingSphere(); geo.computeBoundingBox();
      const mm = new THREE.Mesh(geo, m);
      Object.assign(mm.userData, tag);
      out.add(mm);
    }
    for (const o of keep) {
      // dünya dönüşümünü koruyarak yeni köke taşı
      const wm = o.matrixWorld.clone();
      const local = new THREE.Matrix4().multiplyMatrices(inv, wm);
      o.removeFromParent();
      local.decompose(o.position, o.quaternion, o.scale);
      o.traverse((c) => { if (c.isMesh || c.isSprite) Object.assign(c.userData, tag); });
      out.add(o);
    }
    for (const list of buckets.values()) for (const o of list) o.geometry.dispose();
    return out;
  }

  return {
    THREE, mat, color, glowMat, place, mesh, box, cyl, sphere, torus, capsule, plane, rbox, tube, group,
    text, decal, screen, laptop, handrail, ctb, velcro, led, camera, fireExt, vent, strap, lightFixture, porthole, windowPort,
    rackFront, rackTexture, panelGeo, hatchFrame, hatchDoor, roundHatchRing, roundHatchDoor, shell, vestibule,
    faceBasis, orientToFace, aim, FACE_N, bake,
  };
}
