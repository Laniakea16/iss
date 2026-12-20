// Zvezda (Servis Modülü, SM): Rus segmentinin yaşam alanı. Yerel çerçeve: +x = istasyonun ileri yönü (Zarya ucu), +y = zenit, +z = sancak.
// Duvarlar: O (tavan), D (zemin), S (sancak, z+), P (iskele, z−). Dört bölüm: kıç geçiş odası (PrK), geniş ve dar çalışma bölmeleri, ileri geçiş bölmesi.
// Not: S duvarında montaj X ekseni modül −x yönündedir; P duvarında +x yönündedir.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const PI = Math.PI;
  const cream = mat.cream, tan = mat.rsPanel;
  const grey = kit.color(0xaeb1a8, 0.75, 0.15);
  const dgreen = kit.color(0x56653f, 0.85);
  const bagM = kit.color(0x5f7692, 0.95), bagD = kit.color(0x3d4f66, 0.95);
  const rail = (len, o = {}) => kit.handrail(len, { mat: mat.alu, ...o });
  const lab = (s, o = {}) => kit.text(s, { h: 0.04, bg: '#f4f2ea', ...o });
  const led = (g, c, x, y, z) => g.add(kit.led(c, { x, y, z }));
  const rnd = (seed) => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  // anahtar/lamba ızgarası çıkartması (kumanda panelleri)
  const switches = (w, h, cols, rows, seed, o = {}) => kit.decal(w, h, (g, W, H) => {
    const r = rnd(seed);
    g.fillStyle = '#2b2f33'; g.fillRect(0, 0, W, H);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + 0.5) * W / cols, y = (j + 0.5) * H / rows, v = r();
      g.fillStyle = v < 0.25 ? '#35ff6a' : v < 0.4 ? '#ffb020' : v < 0.48 ? '#ff6b3b' : '#8a8f95';
      g.fillRect(x - W / cols * 0.32, y - H / rows * 0.26, W / cols * 0.64, H / rows * 0.52);
    }
  }, { res: 500, ...o });

  // duvara kordonla bağlı kargo çantası: ctb + önünden geçen iki lastik kordon (g: duvara monte grup; +Z içeri)
  const bagOn = (g, w, h, d, o = {}) => {
    const { x = 0, y = 0, label = 'CTB' } = o;
    g.add(kit.ctb(w, h, d, { x, y, z: d / 2 + 0.01, label }));
    for (const s of [-1, 1]) {
      const xs = x + s * w * 0.3;
      g.add(kit.strap([xs, y + h / 2 + 0.07, 0.012], [xs, y + h / 2 + 0.005, d + 0.03], { mat: mat.blue, r: 0.008 }));
      g.add(kit.strap([xs, y + h / 2 + 0.005, d + 0.03], [xs, y - h / 2 - 0.005, d + 0.03], { mat: mat.blue, r: 0.008 }));
      g.add(kit.strap([xs, y - h / 2 - 0.005, d + 0.03], [xs, y - h / 2 - 0.07, 0.012], { mat: mat.blue, r: 0.008 }));
    }
  };

  // ═══ Bölme sınırları ═══════════════════════════════════════════════════
  const XA = -6.55, XB = -4.65, XC = 0.85, XD = 4.35, XE = 6.55;

  // ═══ KAYIK ŞEKİLLERİ: kabin (booth) ═════════════════════════════════════
  // g = duvara monte grup (+Z içeri). W genişlik, H yükseklik, D derinlik. Arka yüz = modül duvarı.
  const booth = (g, W, H, D, label) => {
    g.add(kit.box(W, 0.04, D, cream, { y: H / 2 - 0.02, z: D / 2 }));
    g.add(kit.box(W, 0.04, D, cream, { y: -H / 2 + 0.02, z: D / 2 }));
    for (const s of [-1, 1]) g.add(kit.box(0.04, H, D, cream, { x: s * (W / 2 - 0.02), z: D / 2 }));
    g.add(kit.box(W + 0.08, 0.06, 0.04, tan, { y: H / 2 + 0.01, z: D }));
    g.add(kit.box(W + 0.08, 0.06, 0.04, tan, { y: -H / 2 - 0.01, z: D }));
    for (const s of [-1, 1]) g.add(kit.box(0.06, H + 0.08, 0.04, tan, { x: s * (W / 2 + 0.01), z: D }));
    g.add(kit.box(W - 0.04, 0.2, 0.03, grey, { y: H / 2 - 0.13, z: D }));
    g.add(lab(label, { h: 0.05, y: H / 2 - 0.13, z: D + 0.017 }));
    g.add(kit.box(W - 0.06, H - 0.08, 0.01, mat.white, { z: 0.005 }));        // polietilen kaplama
    g.add(kit.lightFixture(0.26, { y: H / 2 - 0.045, z: D * 0.5, rx: PI / 2 }));
  };
  // körüklü (akordeon) kapı, kabinin bir yanında toplanmış
  const accordion = (g, x0, dir, D, H) => {
    for (let i = 0; i < 3; i++) g.add(kit.box(0.14, H - 0.3, 0.012, mat.fabric, { x: x0 + dir * i * 0.045, y: -0.1, z: D + 0.02 - (i % 2) * 0.02, ry: i % 2 ? 0.9 : -0.9 }));
  };

  // ═══ 1) KAYUTA: iki kişisel uyku kabini ═════════════════════════════════
  const kayuta = ctx.add(new THREE.Group());
  const KW = 0.9, KH = 1.76, KD = 0.52, KX = -2.85;
  {
    // İSKELE kabini (P): kapı yarı kapalı, ileri yarısı açık
    const g = ctx.mount('P', KX, 0, 0);
    booth(g, KW, KH, KD, 'КАЮТА');
    g.add(kit.porthole(0.13, { x: 0.2, y: 0.22 }));
    g.add(kit.box(0.46, KH - 0.34, 0.03, cream, { x: -0.21, y: -0.1, z: KD - 0.02 }));    // sürgülü kapı
    g.add(kit.capsule(0.012, 0.22, mat.alu, { x: 0.0, y: -0.1, z: KD + 0.03 }));
    g.add(kit.vent(0.18, 0.1, { x: 0.2, y: 0.7, z: 0.012 }));
    g.add(kit.strap([-0.25, -0.35, 0.01], [-0.2, -0.35, 0.2], { mat: mat.dark, r: 0.012 }));
    g.add(kit.laptop({ x: -0.2, y: -0.33, z: 0.3, rx: 0.5, screen: 'text', open: 100 }));
    g.add(kit.decal(0.16, 0.12, (c, W, H) => { c.fillStyle = '#7da7c7'; c.fillRect(0, 0, W, H * 0.6); c.fillStyle = '#4f7d4a'; c.fillRect(0, H * 0.6, W, H * 0.4); c.fillStyle = '#f0e3b0'; c.beginPath(); c.arc(W * 0.75, H * 0.25, H * 0.12, 0, 7); c.fill(); }, { x: 0.22, y: -0.35, z: 0.014 }));
    g.add(kit.velcro({ x: -0.33, y: 0.45, z: 0.012 })); g.add(kit.velcro({ x: -0.25, y: 0.45, z: 0.012, yellow: true }));
    kayuta.add(g);
  }
  {
    // SANCAK kabini (S): kapı açık, uyku tulumu duvara bağlı
    const g = ctx.mount('S', KX, 0, 0);
    booth(g, KW, KH, KD, 'КАЮТА');
    g.add(kit.porthole(0.13, { x: 0.22, y: 0.22 }));
    accordion(g, 0.32, 1, KD, KH);
    // uyku tulumu: dikey, iki lastik kordonla duvara bağlı
    g.add(kit.capsule(0.17, 0.95, bagM, { x: -0.16, y: -0.1, z: 0.21, seg: 12 }));
    g.add(kit.torus(0.13, 0.025, bagD, { x: -0.16, y: 0.56, z: 0.21, axis: 'y', seg: 14, seg2: 6 }));
    g.add(kit.cyl(0.115, 0.012, mat.black, { x: -0.16, y: 0.565, z: 0.21, seg: 14 }));
    g.add(kit.box(0.012, 0.8, 0.012, mat.lightgrey, { x: -0.16, y: -0.1, z: 0.385 }));           // fermuar
    for (const y of [0.3, -0.35]) { g.add(kit.strap([-0.45, y, 0.015], [-0.16, y, 0.36], { mat: mat.yellow, r: 0.008 })); g.add(kit.strap([0.12, y, 0.015], [-0.16, y, 0.36], { mat: mat.yellow, r: 0.008 })); }
    g.add(kit.vent(0.18, 0.1, { x: 0.22, y: 0.7, z: 0.012 }));
    g.add(kit.decal(0.14, 0.1, (c, W, H) => { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, W, H); c.fillStyle = '#b9704a'; c.fillRect(W * 0.1, H * 0.15, W * 0.35, H * 0.7); c.fillStyle = '#5b7ea6'; c.fillRect(W * 0.55, H * 0.15, W * 0.35, H * 0.7); }, { x: 0.25, y: -0.3, z: 0.014 }));
    g.add(kit.velcro({ x: 0.3, y: 0.45, z: 0.012 }));
    kayuta.add(g);
  }
  ctx.object('kayuta', kayuta, { view: { pos: [-1.8, 0.2, -0.65], look: [-3.0, 0.0, 1.0] }, anchor: [KX, 0.2, 0.95] });

  // ═══ 2) ASU: Rus tuvaleti (sancak duvarı, kıç uç) ═══════════════════════
  const asu = ctx.mount('S', -3.95, 0, 0);
  {
    const W = 0.76, H = 1.76, D = 0.56;
    booth(asu, W, H, D, 'АСУ');
    accordion(asu, 0.33, 1, D, H);
    asu.add(kit.cyl(0.16, 0.36, mat.lightgrey, { x: 0, y: -0.64, z: 0.3, seg: 20 }));              // klozet gövdesi
    asu.add(kit.torus(0.105, 0.032, mat.white, { y: -0.45, z: 0.3, axis: 'y', seg: 20, seg2: 8 }));    // oturak
    asu.add(kit.cyl(0.07, 0.02, mat.black, { y: -0.45, z: 0.3, seg: 14 }));
    asu.add(kit.cyl(0.13, 0.02, mat.white, { axis: 'z', x: 0, y: -0.18, z: 0.04, seg: 20 }));       // duvara yaslı kapak
    for (const s of [-1, 1]) asu.add(kit.capsule(0.017, 0.2, mat.alu, { axis: 'z', x: s * 0.2, y: -0.36, z: 0.34, seg: 8 }));  // uyluk tutucuları
    asu.add(rail(0.45, { x: 0.29, y: 0.1, rz: PI / 2 }));
    asu.add(rail(0.4, { y: -0.82, z: 0.25, rx: -PI / 2, seg: 8 }));
    asu.add(kit.box(0.3, 0.26, 0.06, grey, { x: -0.1, y: 0.4, z: 0.04 }));                          // kumanda paneli
    asu.add(kit.screen(0.14, 0.09, 'data', { x: -0.17, y: 0.44, z: 0.074, seed: 5 }));
    led(asu, 'green', -0.04, 0.47, 0.072); led(asu, 'amber', -0.04, 0.42, 0.072); led(asu, 'green', -0.04, 0.37, 0.072);
    asu.add(kit.tube([[0.26, 0.15, 0.04], [0.32, -0.05, 0.2], [0.3, -0.25, 0.32], [0.26, -0.38, 0.36]], 0.02, mat.lightgrey, { radial: 5 }));  // idrar hortumu
    asu.add(kit.cyl(0.018, 0.1, mat.yellow, { r2: 0.042, x: 0.25, y: -0.4, z: 0.37, rx: 2.6, seg: 10 }));                                         // huni
    asu.add(kit.cyl(0.1, 0.28, mat.alu, { x: -0.2, y: -0.7, z: 0.14, seg: 16 }));                   // katı atık kabı
    bagOn(asu, 0.24, 0.15, 0.1, { x: -0.12, y: 0.68, label: 'САЛФЕТКИ' });
    asu.add(kit.vent(0.16, 0.1, { x: 0.22, y: 0.7, z: 0.012 }));
  }
  ctx.object('asu', asu, { view: { pos: [-3.7, 0.15, -0.1], look: [-3.95, -0.25, 1.3] } });

  // ═══ 3) BD-2 koşu bandı (zemin) ═════════════════════════════════════════
  const bd = ctx.mount('D', -2.3, 0, 0);         // X = +x, Y = −z, Z = yukarı
  {
    bd.add(kit.rbox(1.55, 0.78, 0.06, 0.04, mat.dark, { z: 0.03 }));
    bd.add(kit.box(1.25, 0.5, 0.022, mat.rubber, { x: -0.04, z: 0.07 }));
    for (let i = 0; i < 12; i++) bd.add(kit.box(0.008, 0.5, 0.005, mat.grey, { x: -0.62 + i * 0.113, z: 0.083 }));
    for (const s of [-1, 1]) {
      bd.add(kit.box(1.35, 0.07, 0.05, mat.alu, { x: -0.04, y: s * 0.29, z: 0.085 }));
      bd.add(kit.cyl(0.035, 0.5, mat.steel, { axis: 'y', x: s * 0.65, z: 0.085, seg: 12 }));
    }
    // konsol: koşucuya bakan (−x) ekran + iki dikme
    for (const s of [-1, 1]) bd.add(kit.cyl(0.018, 0.5, mat.alu, { axis: 'z', x: 0.7, y: s * 0.26, z: 0.3, seg: 8 }));
    const con = kit.group([kit.box(0.14, 0.5, 0.09, mat.dark), kit.screen(0.18, 0.1, 'data', { x: 0, y: 0.05, z: 0.047, seed: 14 }),
      kit.text('БД-2', { h: 0.035, y: -0.14, z: 0.047, bg: '#f4f2ea' })], { x: 0.7, z: 0.55, ry: -PI / 2 });
    bd.add(con);
    led(con, 'green', 0.07, -0.05, 0.047); led(con, 'amber', 0.07, -0.09, 0.047);
    bd.add(kit.box(0.04, 0.1, 0.04, mat.red, { x: 0.74, y: 0.2, z: 0.55 }));                          // acil durdurma
    // yükleme koşumu: bel kemeri + lastik kordonlar
    bd.add(kit.torus(0.17, 0.022, mat.black, { x: -0.1, z: 0.42, seg: 20, seg2: 8 }));
    for (const [sx, sy] of [[-0.55, -0.29], [-0.55, 0.29], [0.4, -0.29], [0.4, 0.29]]) bd.add(kit.strap([sx, sy, 0.1], [-0.1 + Math.sign(sx) * 0.12, Math.sign(sy) * 0.14, 0.42], { mat: mat.yellow, r: 0.008 }));
    bd.add(kit.text('БЕГОВАЯ ДОРОЖКА', { h: 0.028, x: -0.3, y: -0.36, z: 0.034, bg: '#f4f2ea', rx: 0 }));
  }
  ctx.object('bd2', bd, { view: { pos: [-3.7, 0.0, -0.75], look: [-2.3, -1.0, 0.0] } });

  // ═══ 4) Büyük güverte penceresi (nadir) ═════════════════════════════════
  const win = ctx.mount('D', -3.75, 0.05, 0);
  {
    win.add(kit.porthole(0.22, { z: 0 }));
    win.add(kit.torus(0.3, 0.018, mat.steel, { z: 0.012, seg: 28, seg2: 6 }));
    for (let i = 0; i < 12; i++) win.add(kit.cyl(0.012, 0.016, mat.chrome, { axis: 'z', x: Math.cos(i * PI / 6) * 0.3, y: Math.sin(i * PI / 6) * 0.3, z: 0.02, seg: 6 }));
    // koruma kapağı pencerenin yanında duruyor
    win.add(kit.cyl(0.27, 0.035, tan, { axis: 'z', x: 0.0, y: 0.75, z: 0.02, seg: 24 }));
    win.add(kit.capsule(0.012, 0.16, mat.alu, { x: 0.0, y: 0.75, z: 0.06, axis: 'x', seg: 8 }));
    win.add(kit.text('ИЛЛЮМИНАТОР', { h: 0.03, x: 0.0, y: 0.45, z: 0.012, bg: '#f4f2ea' }));
    // kamera tutucu
    win.add(kit.cyl(0.015, 0.36, mat.steel, { axis: 'z', x: 0.0, y: -0.42, z: 0.18, seg: 8 }));
    const cam = kit.camera({ x: 0.0, y: -0.42, z: 0.38 }); kit.aim(cam, [0.0, 0.7, -0.7], [0, 0, 1]); win.add(cam);
  }
  ctx.object('zvezda-pencere', win, { view: { pos: [-3.2, 0.2, -0.45], look: [-3.75, -1.1, 0.05] } });

  // ═══ 5) Yemek masası: konservler ve yemek ısıtıcıları (iskele duvarı) ═══
  const tb = ctx.mount('P', -1.3, -0.2, 0);
  {
    tb.add(kit.box(0.96, 0.035, 0.52, cream, { z: 0.28 }));
    tb.add(kit.box(0.96, 0.03, 0.02, mat.dark, { y: 0.02, z: 0.54 }));
    tb.add(kit.box(0.96, 0.03, 0.02, mat.dark, { y: 0.02, z: 0.03 }));
    for (const s of [-1, 1]) tb.add(kit.box(0.02, 0.03, 0.5, mat.dark, { x: s * 0.47, y: 0.02, z: 0.29 }));
    tb.add(kit.box(0.96, 0.07, 0.03, mat.steel, { y: -0.01, z: 0.015 }));
    for (const s of [-1, 1]) tb.add(kit.strap([s * 0.4, -0.34, 0.02], [s * 0.4, -0.02, 0.5], { mat: mat.steel, r: 0.012 }));
    // ayak ve bacak tutucuları
    tb.add(rail(0.7, { y: -0.62, z: 0 }));
    for (const x of [-0.22, 0.22]) tb.add(kit.torus(0.07, 0.012, mat.dark, { x, y: -0.62, z: 0.1, seg: 14, seg2: 5 }));
    // konserveler (Rus yemek kutuları)
    const cans = [[0.05, 0.18, mat.red], [0.17, 0.3, mat.green], [0.3, 0.2, mat.yellow], [0.38, 0.4, mat.orange], [0.25, 0.43, mat.blue]];
    for (const [x, z, m] of cans) {
      tb.add(kit.cyl(0.036, 0.1, mat.alu, { x, y: 0.07, z, seg: 14 }));
      tb.add(kit.cyl(0.0375, 0.05, m, { x, y: 0.07, z, seg: 14 }));
    }
    tb.add(kit.rbox(0.15, 0.1, 0.03, 0.02, mat.white, { x: 0.1, y: 0.04, z: 0.43, rx: -PI / 2 }));      // yemek poşeti
    tb.add(kit.cyl(0.012, 0.16, mat.white, { x: -0.42, y: 0.05, z: 0.44, rx: 1.2, seg: 8 }));          // kaşık
    // yemek ısıtıcıları
    tb.add(kit.box(0.34, 0.08, 0.22, mat.alu, { x: -0.22, y: 0.055, z: 0.26 }));
    tb.add(kit.box(0.34, 0.012, 0.22, mat.dark, { x: -0.22, y: 0.1, z: 0.26 }));
    for (const x of [-0.31, -0.22, -0.13]) tb.add(kit.cyl(0.036, 0.008, mat.black, { x, y: 0.105, z: 0.26, seg: 14 }));
    led(tb, 'amber', -0.36, 0.06, 0.375); led(tb, 'green', -0.32, 0.06, 0.375);
    tb.add(kit.box(0.2, 0.06, 0.14, mat.alu, { x: -0.27, y: 0.05, z: 0.44 }));
    tb.add(kit.cyl(0.032, 0.008, mat.black, { x: -0.27, y: 0.083, z: 0.44, seg: 12 }));
    tb.add(kit.text('СТОЛ', { h: 0.03, x: 0.3, y: -0.005, z: 0.545, bg: '#f4f2ea', rx: 0 }));
  }
  ctx.object('zvezda-masa', tb, { view: { pos: [-1.3, 0.3, 0.4], look: [-1.3, -0.2, -1.1] } });

  // ═══ 6) Elektron-VM oksijen üreteci (iskele duvarı) ═════════════════════
  const ek = ctx.mount('P', 0.1, 0, 0);
  {
    ek.add(kit.rbox(0.84, 1.72, 0.26, 0.04, cream, { z: 0.13 }));
    ek.add(kit.box(0.76, 1.62, 0.012, grey, { z: 0.266 }));
    ek.add(lab('ЭЛЕКТРОН-ВМ', { h: 0.045, y: 0.76, z: 0.28 }));
    ek.add(kit.screen(0.26, 0.16, 'data', { x: -0.2, y: 0.54, z: 0.275, seed: 31 }));
    ek.add(switches(0.26, 0.16, 6, 3, 17, { x: 0.18, y: 0.54, z: 0.274 }));
    for (let i = 0; i < 4; i++) led(ek, i === 2 ? 'amber' : 'green', -0.3 + i * 0.05, 0.4, 0.277);
    for (const y of [0.14, -0.2]) {                                                                      // iki yatay elektroliz hücresi bloğu
      ek.add(kit.cyl(0.1, 0.62, mat.alu, { axis: 'x', y, z: 0.35, seg: 20 }));
      for (const x of [-0.22, 0, 0.22]) ek.add(kit.torus(0.103, 0.012, mat.steel, { x, y, z: 0.35, axis: 'x', seg: 18, seg2: 5 }));
      for (const sx of [-1, 1]) ek.add(kit.cyl(0.105, 0.04, mat.dark, { axis: 'x', x: sx * 0.33, y, z: 0.35, seg: 18 }));
    }
    for (const sx of [-1, 1]) ek.add(kit.cyl(0.02, 0.4, mat.chrome, { x: sx * 0.36, y: -0.03, z: 0.35, seg: 8 }));  // manifoldlar
    ek.add(kit.cyl(0.05, 0.03, mat.white, { axis: 'z', x: 0.0, y: -0.43, z: 0.29, seg: 16 }));                      // manometre
    ek.add(kit.torus(0.05, 0.007, mat.steel, { x: 0.0, y: -0.43, z: 0.305, seg: 16, seg2: 4 }));
    for (const x of [-0.25, -0.1, 0.1, 0.25]) ek.add(kit.cyl(0.02, 0.1, mat.chrome, { axis: 'z', x, y: -0.5, z: 0.31, seg: 8 }));  // su ve gaz bağlantıları
    ek.add(kit.tube([[-0.25, -0.5, 0.36], [-0.3, -0.58, 0.42], [-0.1, -0.64, 0.4], [0.1, -0.5, 0.36]], 0.018, mat.skyblue, { radial: 5 }));
    ek.add(kit.tube([[0.25, -0.5, 0.36], [0.34, -0.3, 0.38], [0.36, 0.2, 0.34], [0.3, 0.7, 0.26], [0.2, 0.86, 0.1]], 0.02, mat.lightgrey, { radial: 5 })); // hidrojen hattı
    ek.add(kit.decal(0.3, 0.07, (g, W, H) => { g.fillStyle = '#e6b422'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; g.font = `700 ${H * 0.62}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H₂  ЗА БОРТ', W / 2, H / 2); }, { x: 0, y: -0.765, z: 0.274 }));
  }
  ctx.object('elektron', ek, { view: { pos: [0.1, 0.15, 0.6], look: [0.1, 0.0, -1.3] } });

  // ═══ 7) Vozdukh CO₂ giderme (sancak duvarı) ═════════════════════════════
  const vz = ctx.mount('S', -1.4, 0, 0);
  {
    vz.add(kit.rbox(0.9, 1.72, 0.28, 0.04, cream, { z: 0.14 }));
    vz.add(kit.box(0.82, 1.62, 0.012, grey, { z: 0.286 }));
    vz.add(lab('ВОЗДУХ', { h: 0.055, y: 0.77, z: 0.3 }));
    for (const x of [-0.2, 0.2]) {
      vz.add(kit.cyl(0.115, 0.95, mat.alu, { x, y: 0.05, z: 0.4, seg: 20 }));                           // emici yatak
      for (const y of [-0.3, 0.05, 0.4]) vz.add(kit.torus(0.118, 0.012, mat.steel, { x, y, z: 0.4, axis: 'y', seg: 18, seg2: 5 }));
      vz.add(kit.cyl(0.12, 0.04, mat.dark, { x, y: 0.55, z: 0.4, seg: 18 }));
      vz.add(kit.cyl(0.12, 0.04, mat.dark, { x, y: -0.45, z: 0.4, seg: 18 }));
    }
    vz.add(kit.tube([[-0.2, 0.58, 0.4], [-0.2, 0.68, 0.34], [0.2, 0.68, 0.34], [0.2, 0.58, 0.4]], 0.025, mat.dark, { radial: 6 }));
    vz.add(kit.cyl(0.03, 0.1, mat.chrome, { axis: 'x', x: 0, y: 0.68, z: 0.34, seg: 10 }));            // vana
    vz.add(kit.box(0.5, 0.18, 0.2, mat.dark, { y: -0.68, z: 0.3 }));                                   // vakum pompası
    vz.add(kit.vent(0.3, 0.1, { y: -0.68, z: 0.405 }));
    vz.add(kit.tube([[0.25, -0.62, 0.36], [0.38, -0.4, 0.34], [0.4, 0.0, 0.3], [0.38, 0.6, 0.12]], 0.02, mat.grey, { radial: 5 }));
    vz.add(kit.screen(0.2, 0.12, 'data', { x: 0, y: 0.48, z: 0.29, seed: 41 }));
    led(vz, 'green', -0.34, 0.5, 0.29); led(vz, 'green', -0.34, 0.45, 0.29); led(vz, 'amber', -0.34, 0.4, 0.29);
  }
  ctx.object('vozdukh', vz, { view: { pos: [-1.4, 0.1, -0.6], look: [-1.4, 0.05, 1.3] } });

  // ═══ 8) Chibis (alt vücut negatif basınç pantolonu), duvarda depolu ═══════
  const chB = ctx.mount('S', 0.18, 0, 0);
  {
    const rub = kit.color(0x66707a, 0.9);
    chB.add(kit.box(0.62, 1.2, 0.012, mat.dark, { y: 0.0, z: 0.006 }));                                // tutunma tablası (cırt)
    for (const x of [-0.1, 0.1]) chB.add(kit.cyl(0.062, 0.9, rub, { r2: 0.075, x, y: -0.18, z: 0.1, seg: 16 }));       // paçalar
    chB.add(kit.cyl(0.19, 0.18, rub, { r2: 0.2, y: 0.38, z: 0.13, seg: 24 }));                         // bel kısmı
    for (const x of [-0.1, 0.1]) { chB.add(kit.torus(0.065, 0.012, mat.steel, { x, y: -0.62, z: 0.1, axis: 'y', seg: 14, seg2: 5 })); chB.add(kit.torus(0.07, 0.008, mat.yellow, { x, y: 0.1, z: 0.1, axis: 'y', seg: 14, seg2: 4 })); }
    chB.add(kit.torus(0.2, 0.03, mat.black, { y: 0.48, z: 0.13, axis: 'y', seg: 24, seg2: 8 }));        // bel contası
    chB.add(kit.torus(0.17, 0.012, mat.steel, { y: 0.3, z: 0.13, axis: 'y', seg: 20, seg2: 5 }));
    for (const y of [0.15, -0.35]) chB.add(kit.strap([-0.29, y, 0.015], [0.29, y, 0.2], { mat: mat.blue, r: 0.012 }));
    // kontrol ünitesi ve hortum
    chB.add(kit.box(0.28, 0.2, 0.13, grey, { x: 0.52, y: 0.28, z: 0.065 }));
    chB.add(kit.screen(0.18, 0.08, 'data', { x: 0.52, y: 0.31, z: 0.132, seed: 21 }));
    chB.add(kit.text('ЧИБИС-М', { h: 0.032, x: 0.52, y: 0.2, z: 0.132, bg: '#f4f2ea' }));
    led(chB, 'green', 0.42, 0.22, 0.134); led(chB, 'amber', 0.46, 0.22, 0.134);
    chB.add(kit.tube([[0.4, 0.3, 0.1], [0.3, 0.38, 0.16], [0.22, 0.42, 0.2]], 0.02, mat.lightgrey, { radial: 5 }));
    chB.add(kit.decal(0.2, 0.05, (g, W, H) => { g.fillStyle = '#1f4e79'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = `700 ${H * 0.6}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('−25 мм рт.ст.', W / 2, H / 2); }, { x: 0.52, y: 0.12, z: 0.132 }));
  }
  ctx.object('chibis', chB, { view: { pos: [0.1, 0.05, -0.4], look: [0.05, 0.0, 1.3] } });

  // ═══ 9) Penguin yükleme giysisi (iskele duvarı, kıç) ═════════════════════
  const pg = ctx.mount('P', -4.05, 0, 0);
  {
    const sm = kit.color(0x4a5d78, 0.95);
    const body = kit.capsule(0.14, 0.34, sm, { x: 0, y: 0.38, z: 0.09, seg: 12 }); body.scale.set(1.15, 1, 0.55); pg.add(body);
    for (const s of [-1, 1]) {
      const arm = kit.capsule(0.05, 0.4, sm, { x: s * 0.23, y: 0.28, z: 0.08, rz: s * 0.1, seg: 8 }); pg.add(arm);
      const leg = kit.capsule(0.08, 0.55, sm, { x: s * 0.09, y: -0.4, z: 0.07, seg: 10 }); leg.scale.set(1, 1, 0.65); pg.add(leg);
      pg.add(kit.strap([s * 0.23, 0.1, 0.1], [s * 0.2, 0.62, 0.1], { mat: mat.yellow, r: 0.006 }));
      pg.add(kit.strap([s * 0.09, -0.12, 0.1], [s * 0.09, -0.75, 0.1], { mat: mat.yellow, r: 0.006 }));
    }
    pg.add(kit.box(0.34, 0.06, 0.1, mat.black, { y: 0.0, z: 0.09 }));                                   // bel kemeri
    for (const s of [-1, 1]) {
      pg.add(kit.box(0.13, 0.07, 0.17, mat.black, { x: s * 0.09, y: -0.84, z: 0.1 }));                    // ayakkabılar
      pg.add(kit.torus(0.075, 0.012, mat.yellow, { x: s * 0.09, y: -0.46, z: 0.07, axis: 'y', seg: 12, seg2: 4 }));
      pg.add(kit.torus(0.052, 0.012, mat.yellow, { x: s * 0.24, y: 0.4, z: 0.08, axis: 'y', seg: 12, seg2: 4, rz: s * 0.1 }));
    }
    pg.add(kit.strap([-0.17, 0.62, 0.15], [0.17, 0.12, 0.15], { mat: mat.yellow, r: 0.007 }));
    pg.add(kit.strap([0.17, 0.62, 0.15], [-0.17, 0.12, 0.15], { mat: mat.yellow, r: 0.007 }));
    pg.add(kit.capsule(0.07, 0.04, sm, { y: 0.73, z: 0.07, seg: 8 }));                                  // yaka
    pg.add(kit.strap([-0.3, 0.82, 0.015], [0.0, 0.72, 0.1], { mat: mat.blue, r: 0.01 }));
    pg.add(lab('ПИНГВИН', { h: 0.035, y: 0.9, z: 0.012 }));
  }
  ctx.object('zvezda-penguen', pg, { view: { pos: [-4.0, 0.15, 0.55], look: [-4.0, 0.1, -1.3] } });

  // ═══ 10) Merkezi komuta ve kontrol noktası (sancak, dar bölme) ═══════════
  const cp = ctx.mount('S', 2.35, 0, 0);
  {
    cp.add(kit.rbox(1.62, 1.55, 0.1, 0.05, cream, { y: 0.0, z: 0.05 }));
    cp.add(kit.box(1.5, 1.4, 0.012, grey, { z: 0.106 }));
    cp.add(lab('ЦЕНТРАЛЬНЫЙ ПОСТ', { h: 0.05, y: 0.68, z: 0.118 }));
    // ekranlar
    cp.add(kit.screen(0.44, 0.3, 'video', { x: 0.24, y: 0.34, z: 0.114, seed: 3 }));
    cp.add(kit.screen(0.34, 0.2, 'map', { x: 0.24, y: 0.08, z: 0.114 }));
    cp.add(kit.screen(0.3, 0.2, 'data', { x: 0.58, y: 0.2, z: 0.114, seed: 9 }));
    cp.add(lab('ТОРУ', { h: 0.04, x: 0.24, y: 0.55, z: 0.118, bg: '#1f4e79', color: '#ffffff' }));
    // acil uyarı paneli
    cp.add(switches(0.4, 0.5, 6, 9, 8, { x: -0.45, y: 0.22, z: 0.114 }));
    cp.add(lab('АВАРИЯ', { h: 0.035, x: -0.45, y: -0.08, z: 0.118, bg: '#bf392c', color: '#ffffff' }));
    cp.add(switches(0.6, 0.18, 12, 3, 23, { x: 0.0, y: -0.38, z: 0.114 }));
    // TORU el kumandaları (iki saplı kol)
    for (const x of [-0.14, 0.14]) {
      cp.add(kit.box(0.14, 0.1, 0.08, mat.dark, { x: x + 0.2, y: -0.2, z: 0.15 }));
      cp.add(kit.cyl(0.015, 0.2, mat.steel, { axis: 'z', x: x + 0.2, y: -0.2, z: 0.28, seg: 8 }));
      cp.add(kit.capsule(0.03, 0.06, mat.black, { x: x + 0.2, y: -0.2, z: 0.4, axis: 'z', seg: 8 }));
    }
    // dizüstü bilgisayarlar (sallanan kollarda)
    cp.add(kit.strap([-0.55, -0.55, 0.11], [-0.5, -0.5, 0.3], { mat: mat.dark, r: 0.012 }));
    cp.add(kit.laptop({ x: -0.5, y: -0.48, z: 0.36, rx: 0.5, screen: 'procedure', open: 100 }));
    cp.add(kit.strap([0.6, -0.55, 0.11], [0.55, -0.5, 0.3], { mat: mat.dark, r: 0.012 }));
    cp.add(kit.laptop({ x: 0.55, y: -0.48, z: 0.36, rx: 0.5, screen: 'timeline', open: 100, seed: 4 }));
    cp.add(rail(0.5, { y: -0.82, z: 0.0, mat: mat.alu }));
    cp.add(kit.camera({ x: 0.75, y: 0.72, z: 0.2, rx: -0.2 }));
    cp.add(kit.strap([0.75, 0.72, 0.1], [0.75, 0.72, 0.16], { r: 0.012, mat: mat.dark }));
  }
  ctx.object('merkezi-post', cp, { view: { pos: [1.6, 0.1, -0.7], look: [2.4, 0.05, 0.95] } });

  // ═══ 11) VB-3 (VELO) bisiklet ergometresi (zemin, dar bölme) ═══════════════
  const vl = ctx.mount('D', 3.05, -0.1, 0);      // X = +x, Y = −z, Z = yukarı
  {
    const TH = 0.55, L = 0.17, ZC = 0.3;              // krank açısı, krank boyu, eksen yüksekliği
    vl.add(kit.rbox(1.0, 0.56, 0.05, 0.03, mat.dark, { z: 0.025 }));
    vl.add(kit.cyl(0.2, 0.3, mat.lightgrey, { axis: 'y', x: 0.0, z: ZC, seg: 20 }));                       // volan kutusu
    vl.add(kit.cyl(0.07, 0.4, mat.steel, { axis: 'y', x: 0.0, z: ZC, seg: 12 }));
    for (const s of [-1, 1]) {
      const px = s * L * Math.cos(TH), pz = ZC + s * L * Math.sin(TH), py = s * 0.2;
      vl.add(kit.strap([0.0, py, ZC], [px, py, pz], { mat: mat.alu, r: 0.014 }));                         // krank kolu
      vl.add(kit.box(0.13, 0.1, 0.025, mat.black, { x: px, y: py, z: pz }));                              // pedal
      vl.add(kit.torus(0.05, 0.009, mat.dark, { x: px, y: py, z: pz + 0.03, axis: 'x', seg: 10, seg2: 4 }));  // ayak bağı
    }
    vl.add(kit.box(0.05, 0.05, 0.66, mat.steel, { x: -0.38, z: 0.38 }));                                    // eyer direği
    vl.add(kit.rbox(0.26, 0.15, 0.06, 0.03, mat.black, { x: -0.38, z: 0.74 }));                             // eyer
    vl.add(kit.box(0.04, 0.04, 0.58, mat.steel, { x: 0.42, z: 0.34 }));                                      // gidon direği
    vl.add(kit.capsule(0.018, 0.4, mat.black, { axis: 'y', x: 0.42, z: 0.66, seg: 8 }));                    // gidon
    vl.add(kit.group([kit.box(0.2, 0.14, 0.04, mat.dark), kit.screen(0.17, 0.1, 'data', { z: 0.022, seed: 33 })], { x: 0.37, z: 0.78, ry: -PI / 2 + 0.2 }));
    vl.add(kit.text('ВБ-3', { h: 0.04, x: 0.0, y: 0.0, z: 0.5, bg: '#f4f2ea', rx: 0 }));
    vl.add(kit.tube([[0.42, 0.1, 0.66], [0.3, 0.26, 0.32], [0.1, 0.3, 0.06]], 0.01, mat.black, { radial: 4 }));
  }
  ctx.object('velo', vl, { view: { pos: [1.95, 0.2, -0.05], look: [3.05, -0.7, -0.1] } });

  // ═══ 12) Rus tıbbi izlem ve sağlık çantaları (iskele duvarı, dar bölme) ═══
  const md = ctx.mount('P', 1.75, 0, 0);
  {
    md.add(kit.rbox(0.74, 0.62, 0.1, 0.04, cream, { y: 0.35, z: 0.05 }));
    md.add(kit.box(0.66, 0.54, 0.012, grey, { y: 0.35, z: 0.106 }));
    md.add(lab('ГАММА-1М', { h: 0.04, y: 0.59, z: 0.118 }));
    md.add(kit.screen(0.3, 0.2, 'ecg', { x: -0.14, y: 0.36, z: 0.114, seed: 51 }));
    md.add(switches(0.22, 0.16, 5, 3, 29, { x: 0.2, y: 0.4, z: 0.114 }));
    led(md, 'green', 0.12, 0.28, 0.116); led(md, 'amber', 0.17, 0.28, 0.116);
    // ECG kablolu göğüs kuşağı (BETA-08 koşumu), kancada asılı
    md.add(kit.cyl(0.015, 0.05, mat.steel, { axis: 'z', x: 0.0, y: 0.1, z: 0.125, seg: 6 }));
    md.add(kit.torus(0.1, 0.014, mat.dark, { x: 0.0, y: -0.02, z: 0.14, seg: 20, seg2: 5 }));
    for (let i = 0; i < 4; i++) md.add(kit.cyl(0.012, 0.012, mat.white, { axis: 'z', x: Math.cos(i * 1.57 + 0.8) * 0.1, y: -0.02 + Math.sin(i * 1.57 + 0.8) * 0.1, z: 0.15, seg: 8 }));
    md.add(kit.tube([[0.0, 0.08, 0.13], [0.1, 0.0, 0.17], [0.26, -0.06, 0.12], [0.3, 0.08, 0.11]], 0.008, mat.black, { radial: 4 }));
    // tıbbi çantalar
    md.add(kit.rbox(0.5, 0.3, 0.16, 0.03, mat.orange, { x: -0.1, y: -0.4, z: 0.1 }));
    md.add(kit.box(0.5, 0.012, 0.012, mat.dark, { x: -0.1, y: -0.4, z: 0.19 }));
    md.add(kit.capsule(0.014, 0.12, mat.dark, { axis: 'x', x: -0.1, y: -0.25, z: 0.14, seg: 8 }));
    md.add(kit.text('АПТЕЧКА', { h: 0.045, x: -0.1, y: -0.43, z: 0.182, bg: '#ffffff' }));
    bagOn(md, 0.28, 0.2, 0.12, { x: 0.28, y: -0.62, label: 'МЕД' });
    md.add(kit.laptop({ x: 0.34, y: -0.12, z: 0.16, rx: 0.5, screen: 'procedure', open: 100, seed: 7 }));
    md.add(kit.strap([0.34, -0.12, 0.11], [0.34, -0.12, 0.14], { mat: mat.dark, r: 0.012 }));
  }
  ctx.object('rus-tibbi', md, { view: { pos: [1.75, 0.1, 0.3], look: [1.75, 0.0, -0.95] } });

  // ═══ 13) Portreler (kıç duvar, geniş bölmenin kıç perdesi) ══════════════
  const ab = new THREE.Group();
  kit.orientToFace(ab, 'x-'); ab.position.set(XB + 0.0, 0, 0); ctx.add(ab);       // X = −z, Y = +y, Z = +x (içeri)
  {
    ab.add(kit.box(2.3, 0.5, 0.03, kit.color(0x8c7f5e, 0.9), { y: 0.8, z: 0.015 }));                      // girinti (niş) paneli
    const frameM = kit.color(0x5a4630, 0.7);
    const portrait = (w, h, kind, name) => kit.decal(w, h, (g, W, H) => {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#d8d0bc'); grd.addColorStop(1, '#8f8872'); g.fillStyle = grd; g.fillRect(0, 0, W, H);
      const bust = (cx, scale, suit, hairC, beard, cap) => {
        g.fillStyle = suit; g.beginPath(); g.ellipse(W * cx, H * 0.98, W * 0.3 * scale, H * 0.3 * scale, 0, Math.PI, 0); g.fill();
        g.fillStyle = '#d6c1a4'; g.beginPath(); g.ellipse(W * cx, H * 0.4, W * 0.14 * scale, H * 0.17 * scale, 0, 0, 7); g.fill();     // yüz (özelliksiz)
        g.fillStyle = hairC; g.beginPath(); g.ellipse(W * cx, H * 0.3, W * 0.15 * scale, H * 0.1 * scale, 0, Math.PI, 0); g.fill();
        if (beard) { g.fillStyle = '#c9c9c4'; g.beginPath(); g.ellipse(W * cx, H * 0.52, W * 0.12 * scale, H * 0.11 * scale, 0, 0, Math.PI); g.fill(); }
        if (cap) { g.fillStyle = cap; g.fillRect(W * (cx - 0.16 * scale), H * 0.2, W * 0.32 * scale, H * 0.05); }
        g.fillStyle = '#eee'; g.fillRect(W * (cx - 0.04 * scale), H * 0.62, W * 0.08 * scale, H * 0.15);                             // yaka
      };
      if (kind === 'ts') bust(0.5, 1, '#3a342c', '#9c9c98', true);
      else if (kind === 'ko') bust(0.5, 1, '#2b3140', '#4a4038', false);
      else if (kind === 'ga') bust(0.5, 1, '#46586b', '#3a2f26', false, '#46586b');
      else { bust(0.32, 0.8, '#46586b', '#3a2f26', false, '#46586b'); bust(0.7, 0.8, '#2b3140', '#4a4038', false); }
      g.fillStyle = 'rgba(20,20,20,0.82)'; g.fillRect(0, H * 0.88, W, H * 0.12);
      g.fillStyle = '#f0e8d0'; g.font = `700 ${H * 0.075}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, W / 2, H * 0.94);
    }, { res: 700 });
    const frames = [[-0.43, 0.32, 'ts', 'ЦИОЛКОВСКИЙ'], [-0.03, 0.32, 'ko', 'КОРОЛЁВ'], [0.37, 0.32, 'ga', 'ГАГАРИН'], [0.86, 0.42, 'gk', 'ГАГАРИН · КОРОЛЁВ']];
    for (const [x, w, kind, name] of frames) {
      ab.add(kit.box(w + 0.04, 0.4, 0.02, frameM, { x, y: 0.8, z: 0.04 }));
      ab.add(portrait(w, 0.36, kind, name).translateX(x).translateY(0.8).translateZ(0.052));
    }
    // Rus bayrağı ve yazı
    ab.add(kit.decal(0.46, 0.3, (g, W, H) => {
      g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, W, H / 3); g.fillStyle = '#1d4fa0'; g.fillRect(0, H / 3, W, H / 3); g.fillStyle = '#c7342a'; g.fillRect(0, 2 * H / 3, W, H / 3);
      g.fillStyle = '#fff'; g.strokeStyle = '#111'; g.lineWidth = 3; g.font = `700 ${H * 0.13}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.strokeText('Я ЛЮБЛЮ РОССИЮ', W / 2, H * 0.5); g.fillText('Я ЛЮБЛЮ РОССИЮ', W / 2, H * 0.5);
    }, { x: -0.95, y: 0.8, z: 0.034, res: 600 }));
    ab.add(kit.box(0.5, 0.34, 0.012, mat.dark, { x: -0.95, y: 0.8, z: 0.028 }));
  }
  ctx.object('portreler', ab, { view: { pos: [-2.4, 0.4, 0.0], look: [-4.65, 0.8, 0.0] } });

  // ═══ DEKOR: aşağıdakiler tıklanamaz ═════════════════════════════════════
  // Kıç perde: yangın söndürücü, çantalar, tutamaklar
  {
    const dec = new THREE.Group(); kit.orientToFace(dec, 'x-'); dec.position.set(XB, 0, 0); ctx.add(dec);
    dec.add(kit.fireExt({ x: 0.95, y: -0.55, z: 0.02 }));
    bagOn(dec, 0.44, 0.3, 0.2, { x: -0.92, y: -0.4, label: 'ПРОГРЕСС' });
    dec.add(rail(0.5, { x: -0.85, y: -0.1, z: 0.0, rz: PI / 2, mat: mat.alu }));
    dec.add(rail(0.5, { x: 0.85, y: -0.1, z: 0.0, rz: PI / 2, mat: mat.alu }));
    dec.add(kit.vent(0.3, 0.14, { x: 0.8, y: 0.6, z: 0.012 }));
    dec.add(kit.camera({ x: -0.5, y: -0.9, z: 0.1 }));
  }
  // Tavan: havalandırma kanalı, kargo çantaları, kablo demetleri, kamera
  {
    const o1 = ctx.mount('O', -3.4, 0.55, 0.0);
    const sg1 = new THREE.Group(); sg1.rotation.z = PI / 2; o1.add(sg1); bagOn(sg1, 0.5, 0.25, 0.4, { label: 'ПРОДУКТЫ' });
    const o2 = ctx.mount('O', -1.2, 0.55, 0.0);
    const sg2 = new THREE.Group(); sg2.rotation.z = PI / 2; o2.add(sg2); bagOn(sg2, 0.5, 0.25, 0.3, { label: 'ОДЕЖДА' });
    const duct = ctx.add(new THREE.Group());
    duct.add(kit.tube([[-4.5, 0.85, -1.05], [-2.5, 0.88, -1.08], [-0.5, 0.88, -1.08], [0.7, 0.85, -1.0]], 0.07, mat.fabric, { radial: 8 }));   // havalandırma hortumu
    for (const x of [-3.7, -2.0, -0.4]) duct.add(kit.strap([x, 0.9, -1.12], [x, 0.78, -1.12], { mat: mat.dark, r: 0.012 }));
    duct.add(kit.tube([[-4.5, 0.9, 0.9], [-3.0, 0.92, 0.95], [-1.0, 0.92, 0.95], [0.7, 0.9, 0.9]], 0.025, mat.dark, { radial: 5 }));      // kablo demeti
    const cm = ctx.mount('O', 0.2, -0.65, 0.02); cm.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cm.add(kit.camera({ z: 0.16, rx: 0.3 }));
  }
  // Geniş bölme yan duvarlar: kapak tabelaları ve tutamaklar
  {
    const sP = ctx.mount('P', -3.05, 0.78, 0.0); sP.add(kit.vent(0.3, 0.14, { z: 0.012 })); sP.add(rail(0.5, { y: -0.2, rz: PI / 2, x: 0.4 }));
    const sS = ctx.mount('S', -2.0, 0.78, 0.0); sS.add(kit.vent(0.3, 0.14, { z: 0.012 }));
    const pn = ctx.mount('S', 0.62, 0.0, 0.0);
    pn.add(kit.rbox(0.36, 0.7, 0.03, 0.02, cream, { y: 0.1, z: 0.02 }));
    pn.add(kit.screen(0.2, 0.12, 'data', { y: 0.28, z: 0.04, seed: 61 }));
    pn.add(switches(0.2, 0.16, 5, 4, 12, { y: 0.06, z: 0.04 }));
    pn.add(kit.velcro({ x: 0.0, y: -0.2, z: 0.04 })); pn.add(kit.velcro({ x: 0.06, y: -0.2, z: 0.04, yellow: true }));
    const bw = ctx.mount('P', -3.2, -0.7, 0.0);
    bagOn(bw, 0.46, 0.22, 0.26, { label: 'ВОДА' });
  }
  // Dar bölme: yan duvar ayrıntıları
  {
    const d1 = ctx.mount('P', 3.15, 0.1, 0.0);
    bagOn(d1, 0.5, 0.3, 0.3, { y: 0.2, label: 'ИНСТРУМЕНТ' });
    d1.add(rail(0.6, { y: -0.35, x: 0.0 }));
    const d2 = ctx.mount('P', 3.85, -0.1, 0.0);
    d2.add(kit.fireExt({ x: -0.1, y: -0.2 })); d2.add(rail(0.45, { y: 0.45, x: 0.1 }));
    d2.add(kit.vent(0.26, 0.12, { x: 0.15, y: 0.2, z: 0.012 }));
    const d3 = ctx.mount('S', 3.65, 0.3, 0.0);
    bagOn(d3, 0.5, 0.26, 0.3, { label: 'ДОКУМЕНТЫ' });
    const d4 = ctx.mount('S', 1.05, 0.3, 0.0); d4.add(rail(0.5, { y: 0.0, rz: PI / 2 }));
    const o3 = ctx.mount('O', 2.4, 0.2, 0.0); const sg3 = new THREE.Group(); sg3.rotation.z = PI / 2; o3.add(sg3); bagOn(sg3, 0.5, 0.25, 0.3, { label: 'ЗАПЧАСТИ' });
  }
  // Kıç geçiş odası (PrK): Progress yanaşma kapağı
  {
    const e = ctx.mountEnd('x-', 0, 0, 0.0);
    e.add(kit.roundHatchDoor(0.64, { z: 0.04 }));
    e.add(kit.roundHatchRing(0.7, { z: 0.003 }));
    e.add(kit.text('ПрК', { h: 0.05, y: 0.45, z: 0.02, bg: '#f4f2ea' }));
    const w1 = ctx.mount('S', -5.55, 0, 0.0); w1.add(rail(0.5, { x: 0.0, y: 0.0 }));
    const w2 = ctx.mount('P', -5.55, 0, 0.0); w2.add(rail(0.5));
    const w3 = ctx.mount('O', -5.6, 0.0, 0.0); w3.add(kit.tube([[-0.5, 0.0, 0.03], [0, 0.1, 0.08], [0.5, 0.0, 0.03]], 0.02, mat.dark, { radial: 5 }));
    const w4 = ctx.mount('D', -5.6, 0.0, 0.0); bagOn(w4, 0.4, 0.25, 0.3, { label: 'ГРУЗ' });
  }
  // İleri geçiş bölmesi: kapak tabelaları ve tutamaklar
  {
    const e = ctx.mountEnd('x+', 0, 0, 0.012);
    e.add(kit.text('ЗАРЯ  →', { h: 0.05, y: 0.8, bg: '#f4f2ea' }));
    const s1 = ctx.mount('S', 5.45, 0.28, 0.0); s1.add(kit.text('ПОИСК ↑', { h: 0.045, z: 0.012, bg: '#f4f2ea' }));
    const s2 = ctx.mount('S', 5.45, -0.28, 0.0); s2.add(kit.text('НАУКА ↓', { h: 0.045, z: 0.012, bg: '#f4f2ea' }));
    const p1 = ctx.mount('P', 4.85, 0.0, 0.0); p1.add(rail(0.5)); p1.add(kit.vent(0.24, 0.12, { x: 0.0, y: 0.3, z: 0.012 }));
    const p2 = ctx.mount('P', 6.1, 0.0, 0.0); bagOn(p2, 0.42, 0.24, 0.24, { label: 'КЛАПАН' });
    const s3 = ctx.mount('S', 4.9, 0.0, 0.0); bagOn(s3, 0.44, 0.24, 0.24, { y: -0.1, label: 'ЗИП' });
  }

  // ═══ HEMŞİRE MODU SAHNESİ ═══════════════════════════════════════════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  // arastirma: Chibis içinde sıvı kayması araştırması; hemşire kan basıncı ve ECG/ultrason ekranını izler
  {
    const g = new THREE.Group();
    const SX = -0.2, SZ = 0.1, FY = -0.2;                    // denek: x, z, pelvis yüksekliği
    const stand = { ...kit.POSES.stand, sh: [[0.05, 0.3, 0], [0.05, 0.3, 0]] };
    const subj = kit.figure({ pose: stand, shirt: 0x2f5d9b, pants: 0x5b5f66, skin: 0xb98a64, hair: 0x1d1a17, x: SX, y: FY, z: SZ });
    kit.aim(subj, [0, 0, -1], [0, 1, 0]);
    g.add(subj);
    // BP manşeti (denek sol üst kolunda) ve EKG elektrotları: figürün yerel çerçevesinde
    const cuff = kit.cyl(0.058, 0.11, mat.navy, { x: 0.26, y: 0.4, z: 0.0, seg: 12 }); cuff.rotation.z = 0.12; subj.add(cuff);
    subj.add(kit.cyl(0.06, 0.012, mat.white, { x: 0.26, y: 0.4, z: 0.0, seg: 12, rz: 0.12 }));
    for (const [x, y] of [[0.07, 0.4], [-0.07, 0.4], [0.0, 0.3]]) subj.add(kit.cyl(0.012, 0.01, mat.white, { axis: 'z', x, y, z: 0.115, seg: 8 }));
    // Chibis kovanı: zeminden bele; yarı saydam gövde + halkalar
    const sh = new THREE.Group(); sh.position.set(SX, 0, SZ); g.add(sh);
    const topY = FY + 0.07;
    sh.add(kit.cyl(0.2, topY + 1.1, mat.glass, { r2: 0.235, y: (topY - 1.1) / 2, seg: 24 }));
    sh.add(kit.torus(0.238, 0.03, mat.black, { y: topY, axis: 'y', seg: 24, seg2: 8 }));
    for (const [y, r] of [[-0.95, 0.205], [-0.7, 0.215], [-0.45, 0.225], [-0.25, 0.232]]) sh.add(kit.torus(r, 0.01, mat.steel, { y, axis: 'y', seg: 24, seg2: 4 }));
    for (let i = 0; i < 4; i++) sh.add(kit.cyl(0.01, topY + 1.06, mat.steel, { x: Math.cos(i * PI / 2 + 0.78) * 0.228, z: Math.sin(i * PI / 2 + 0.78) * 0.228, y: (topY - 1.06) / 2 - 0.0, seg: 6 }));
    sh.add(kit.cyl(0.26, 0.04, mat.dark, { y: -1.08, seg: 20 }));
    sh.add(kit.tube([[0.2, -1.05, 0.0], [0.4, -1.0, 0.25], [0.65, -1.0, 0.4]], 0.02, mat.lightgrey, { radial: 5 }));
    sh.add(kit.box(0.26, 0.2, 0.16, grey, { x: 0.78, y: -1.0, z: 0.42 }));
    sh.add(kit.screen(0.18, 0.08, 'data', { x: 0.78, y: -0.97, z: 0.502, seed: 22 }));
    sh.add(kit.text('ЧИБИС-М', { h: 0.028, x: 0.78, y: -1.05, z: 0.503, bg: '#f4f2ea' }));
    // hemşire
    const nPose = { ...kit.POSES.reach, head: [0.15, 0.55], sh: [[0.95, 0.15, 0], [1.2, 0.12, 0]], el: [0.7, 0.55] };
    const nurse = kit.figure({ ...NURSE, pose: nPose, x: -1.0, y: -0.1, z: -0.1 });
    kit.aim(nurse, [1, 0, 0.05], [0, 1, 0]);
    g.add(nurse);
    // BP/EKG cihazları: iskele duvarına kollarla bağlı dizüstü + ultrason ekranı
    const pc = ctx.mount('P', -0.58, 0.18, 0.0);
    pc.add(kit.strap([0, 0, 0.01], [0, -0.05, 0.3], { mat: mat.dark, r: 0.012 }));
    pc.add(kit.laptop({ y: -0.04, z: 0.34, rx: 0.5, screen: 'ecg', open: 100, seed: 12 }));
    pc.add(kit.box(0.18, 0.08, 0.1, mat.grey, { x: 0.03, y: -0.28, z: 0.12 }));
    pc.add(kit.text('АД', { h: 0.028, x: 0.03, y: -0.28, z: 0.172, bg: '#f4f2ea' }));
    g.add(pc);
    const us = ctx.mount('P', -0.05, 0.3, 0.0);
    us.add(kit.strap([0, 0, 0.01], [0, 0, 0.22], { mat: mat.dark, r: 0.012 }));
    us.add(kit.group([kit.box(0.26, 0.19, 0.012, mat.dark), kit.screen(0.24, 0.17, 'ultrasound', { z: 0.007, seed: 5 })], { y: 0.0, z: 0.24 }));
    g.add(us);
    // hortum ve kablolar: manşet → BP cihazı, göğüs → monitör
    g.add(kit.tube([[SX - 0.5, FY + 0.45, SZ + 0.05], [-0.62, FY + 0.5, SZ - 0.5], [-0.58, -0.1, -0.88]], 0.009, mat.lightgrey, { radial: 4 }));
    g.add(kit.tube([[SX - 0.1, FY + 0.35, SZ - 0.1], [-0.35, -0.0, -0.5], [-0.5, 0.17, -0.9]], 0.007, mat.black, { radial: 4 }));
    ctx.scene('arastirma', g, { view: { pos: [1.2, 0.2, 0.6], look: [-0.6, -0.1, -0.1] } });
  }
}
