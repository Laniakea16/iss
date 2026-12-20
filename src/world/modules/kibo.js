// Kibō (JEM Basınçlı Modül, JPM1): JAXA laboratuvarı. Bilim hava kilidi ve iki pencere uzak uçta (x+), deney rafları yan duvarlarda.
// Yerel çerçeve: +x = iskele (Harmony'den uzak uç), +y = zenit, +z = ileri.  Duvarlar: F (ileri, z+), A (kıç, z−), O (tavan), D (zemin).
// Not: F duvarında mount X ekseni dünya x'ine TERS, A/O/D duvarlarında aynıdır; D duvarında mount Y = −z.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const X1 = ctx.x1;
  const glowBlue = kit.glowMat(0x3ba0ff, 1.0), glowAmber = kit.glowMat(0xffb020, 1.2), glowHot = kit.glowMat(0xff6a1a, 1.5);
  const hdr = (g, str, bg = '#1f4e79', y = 0.8) => g.add(kit.text(str, { h: 0.06, y, z: 0.02, bg, color: '#ffffff' }));
  const rackOpts = (style, seed) => ({ style, seed, label: false });

  // ── Dolgu rafları (etiketsiz): yan duvarlar, tavan ve zemin ─────────────
  const fillX = [-4.725, -3.675];
  for (const x of fillX) {
    ctx.rack('F', x, rackOpts('stowage', 3)); ctx.rack('A', x, rackOpts('stowage', 1));
    ctx.rack('D', x, rackOpts('stowage', 2)); ctx.rack('O', x, rackOpts('soft', 1));
  }
  ctx.rack('F', 1, rackOpts('stowage', 2)); ctx.rack('F', 6, rackOpts('avionics', 3));
  ctx.rack('A', 1, rackOpts('stowage', 3)); ctx.rack('A', 3, rackOpts('express', 1)); ctx.rack('A', 4, rackOpts('avionics', 2)); ctx.rack('A', 5, rackOpts('express', 2)); ctx.rack('A', 6, rackOpts('science', 3));
  for (let b = 1; b <= 6; b++) ctx.rack('D', b, rackOpts(['stowage', 'avionics', 'soft', 'stowage', 'express', 'avionics'][b - 1], b));
  for (const b of [3, 4, 5, 6]) ctx.rack('O', b, rackOpts(['stowage', 'avionics', 'soft', 'stowage'][b - 3], b + 4));
  for (const x of [3.675, 4.725]) { ctx.rack('D', x, rackOpts('stowage', 1)); ctx.rack('O', x, rackOpts('avionics', 1)); }

  // ══ SAIBO (hücre biyolojisi rafı) — F duvarı, 2. bölme ═════════════════
  const saibo = ctx.rack('F', 2, { style: 'blank', seed: 2 });
  hdr(saibo, 'SAIBO');
  // CBEF: hücre kültürü kuluçka makinesi (cam kapaklı, mavi ışıklı)
  saibo.add(kit.rbox(0.9, 0.6, 0.05, 0.04, mat.white, { y: 0.42, z: 0.045 }));
  saibo.add(kit.rbox(0.58, 0.36, 0.01, 0.03, mat.black, { x: -0.12, y: 0.42, z: 0.073 }));
  saibo.add(kit.rbox(0.6, 0.38, 0.008, 0.03, mat.glass, { x: -0.12, y: 0.42, z: 0.082 }));
  saibo.add(kit.box(0.5, 0.012, 0.008, glowBlue, { x: -0.12, y: 0.32, z: 0.078 }));
  saibo.add(kit.box(0.5, 0.012, 0.008, glowBlue, { x: -0.12, y: 0.52, z: 0.078 }));
  saibo.add(kit.cyl(0.07, 0.008, mat.steel, { axis: 'z', x: -0.12, y: 0.42, z: 0.078, seg: 20 }));   // santrifüj tablası
  saibo.add(kit.cyl(0.012, 0.28, mat.chrome, { x: 0.36, y: 0.42, z: 0.09, seg: 8 }));
  saibo.add(kit.text('CBEF', { h: 0.04, x: 0.3, y: 0.62, z: 0.073, bg: '#1f4e79', color: '#ffffff' }));
  saibo.add(kit.screen(0.12, 0.07, 'data', { x: 0.3, y: 0.44, z: 0.073, seed: 4 }));
  saibo.add(kit.led('green', { x: 0.27, y: 0.34, z: 0.074 })); saibo.add(kit.led('amber', { x: 0.32, y: 0.34, z: 0.074 }));
  // Temiz tezgâh (Clean Bench): eldiven portlu steril çalışma kabini
  saibo.add(kit.box(0.92, 0.5, 0.1, mat.lightgrey, { y: -0.14, z: 0.06 }));
  saibo.add(kit.rbox(0.76, 0.26, 0.01, 0.03, mat.black, { y: -0.09, z: 0.117 }));
  saibo.add(kit.rbox(0.78, 0.28, 0.008, 0.03, mat.glass, { y: -0.09, z: 0.124 }));
  for (const s of [-1, 1]) {
    saibo.add(kit.torus(0.07, 0.014, mat.steel, { x: s * 0.22, y: -0.31, z: 0.118, seg: 20 }));
    saibo.add(kit.cyl(0.05, 0.08, mat.fabric, { axis: 'z', x: s * 0.22, y: -0.31, z: 0.14, seg: 14 }));
  }
  saibo.add(kit.text('CLEAN BENCH', { h: 0.032, y: 0.08, z: 0.112, bg: '#f4f2ea' }));
  // Fare yaşam ünitesi (MHU)
  saibo.add(kit.box(0.92, 0.34, 0.06, mat.grey, { y: -0.72, z: 0.04 }));
  saibo.add(kit.cyl(0.12, 0.012, mat.dark, { axis: 'z', x: -0.2, y: -0.72, z: 0.076, seg: 20 }));
  saibo.add(kit.cyl(0.115, 0.008, mat.glass, { axis: 'z', x: -0.2, y: -0.72, z: 0.085, seg: 20 }));
  saibo.add(kit.rbox(0.14, 0.09, 0.05, 0.015, mat.lightgrey, { x: -0.2, y: -0.72, z: 0.1 }));
  for (let i = -2; i <= 2; i++) saibo.add(kit.cyl(0.003, 0.09, mat.steel, { x: -0.2 + i * 0.025, y: -0.72, z: 0.128, seg: 4 }));
  saibo.add(kit.text('MHU', { h: 0.04, x: 0.2, y: -0.62, z: 0.072, bg: '#f4f2ea' }));
  saibo.add(kit.led('green', { x: 0.3, y: -0.72, z: 0.072 })); saibo.add(kit.led('green', { x: 0.36, y: -0.72, z: 0.072 }));
  saibo.add(kit.tube([[0.2, -0.82, 0.075], [0.3, -0.86, 0.12], [0.4, -0.8, 0.1]], 0.009, mat.dark));
  ctx.object('saibo', saibo, { view: { pos: [-0.85, 0.1, -0.6], look: [-1.575, 0, 1.05] } });

  // ══ RYUTAI (akışkan fiziği ve kristalleşme rafı) — F duvarı, 3. bölme ═══
  const ryu = ctx.rack('F', 3, { style: 'blank', seed: 3 });
  hdr(ryu, 'RYUTAI', '#1b5e6b');
  // PCRF: protein kristalleşme tesisi
  ryu.add(kit.box(0.9, 0.28, 0.07, mat.white, { y: 0.55, z: 0.045 }));
  ryu.add(kit.box(0.5, 0.05, 0.03, mat.alu, { x: -0.1, y: 0.5, z: 0.09 }));
  ryu.add(kit.text('PCRF', { h: 0.036, x: 0.3, y: 0.6, z: 0.082, bg: '#1b5e6b', color: '#ffffff' }));
  ryu.add(kit.led('green', { x: 0.3, y: 0.5, z: 0.082 })); ryu.add(kit.led('blue', { x: 0.36, y: 0.5, z: 0.082 }));
  // SCOF: çözelti kristalleşme gözlem tesisi (mikroskop başlığı)
  ryu.add(kit.box(0.9, 0.3, 0.07, mat.lightgrey, { y: 0.22, z: 0.045 }));
  ryu.add(kit.cyl(0.05, 0.2, mat.dark, { axis: 'z', x: -0.18, y: 0.22, z: 0.14, seg: 16 }));
  ryu.add(kit.cyl(0.035, 0.03, mat.black, { axis: 'z', x: -0.18, y: 0.22, z: 0.255, seg: 16 }));
  ryu.add(kit.cyl(0.07, 0.01, mat.glass, { axis: 'z', x: 0.1, y: 0.22, z: 0.084, seg: 16 }));
  ryu.add(kit.text('SCOF', { h: 0.036, x: 0.3, y: 0.3, z: 0.082, bg: '#f4f2ea' }));
  // FPEF: akışkan fiziği tesisi (cam pencereli deney odası)
  ryu.add(kit.box(0.9, 0.56, 0.08, mat.white, { y: -0.23, z: 0.05 }));
  ryu.add(kit.rbox(0.56, 0.36, 0.01, 0.03, mat.black, { x: -0.1, y: -0.2, z: 0.092 }));
  ryu.add(kit.rbox(0.58, 0.38, 0.008, 0.03, mat.glass, { x: -0.1, y: -0.2, z: 0.1 }));
  ryu.add(kit.cyl(0.045, 0.26, mat.glass, { x: -0.1, y: -0.2, z: 0.1, seg: 14 }));
  ryu.add(kit.cyl(0.03, 0.12, mat.steel, { axis: 'z', x: -0.1, y: -0.34, z: 0.12, seg: 12 }));
  ryu.add(kit.vent(0.2, 0.12, { x: 0.3, y: -0.12, z: 0.092 }));
  ryu.add(kit.led('green', { x: 0.3, y: -0.38, z: 0.092 }));
  // IPU: görüntü işleme birimi
  ryu.add(kit.box(0.9, 0.3, 0.06, mat.dark, { y: -0.74, z: 0.04 }));
  ryu.add(kit.screen(0.26, 0.15, 'video', { x: -0.2, y: -0.74, z: 0.072, seed: 3 }));
  ryu.add(kit.vent(0.3, 0.16, { x: 0.22, y: -0.74, z: 0.072 }));
  ryu.add(kit.tube([[0.4, -0.58, 0.07], [0.46, -0.45, 0.14], [0.42, -0.35, 0.08]], 0.008, mat.dark));
  ctx.object('ryutai', ryu, { view: { pos: [0.2, 0.1, -0.6], look: [-0.525, 0, 1.05] } });

  // ══ MELFI (−80 °C derin dondurucu) — F duvarı, 4. bölme ═══════════════
  const mel = ctx.rack('F', 4, { style: 'blank', seed: 1 });
  hdr(mel, 'MELFI', '#245a8a');
  for (let i = 0; i < 4; i++) {
    const y = 0.5 - i * 0.32;
    mel.add(kit.rbox(0.88, 0.28, 0.07, 0.03, mat.lightgrey, { y, z: 0.05 }));
    mel.add(kit.box(0.88, 0.025, 0.074, mat.skyblue, { y: y + 0.125, z: 0.05 }));
    mel.add(kit.cyl(0.013, 0.34, mat.chrome, { axis: 'x', y: y - 0.03, z: 0.1, seg: 8 }));
    mel.add(kit.box(0.88, 0.006, 0.01, mat.dark, { y: y - 0.14, z: 0.087 }));
    mel.add(kit.led(i === 3 ? 'amber' : 'green', { x: 0.36, y: y + 0.07, z: 0.088 }));
  }
  mel.add(kit.box(0.9, 0.22, 0.05, mat.dark, { y: -0.8, z: 0.04 }));
  mel.add(kit.screen(0.3, 0.12, 'data', { x: -0.2, y: -0.8, z: 0.067, seed: 8 }));
  mel.add(kit.vent(0.22, 0.12, { x: 0.25, y: -0.8, z: 0.067 }));
  ctx.object('kibo-melfi', mel, { view: { pos: [1.2, 0.1, -0.6], look: [0.525, 0, 1.05] } });

  // ══ JEMRMS konsolu (robot kol kumanda rafı) — F duvarı, 5. bölme ═══════
  const rms = ctx.rack('F', 5, { style: 'avionics', seed: 5 });
  hdr(rms, 'JEMRMS', '#1f4e79', 0.84);
  rms.add(kit.box(0.9, 0.5, 0.06, mat.dark, { y: 0.5, z: 0.05 }));
  const armDraw = (g, W, H) => {
    g.fillStyle = '#071423'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#17324d'; g.lineWidth = 1;
    for (let x = 0; x < W; x += W / 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y < H; y += H / 6) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const pts = [[0.12, 0.82], [0.28, 0.5], [0.55, 0.36], [0.78, 0.5], [0.88, 0.3]];
    g.strokeStyle = '#4cc9f0'; g.lineWidth = W * 0.022; g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(W * x, H * y) : g.moveTo(W * x, H * y))); g.stroke();
    g.fillStyle = '#ffd166'; for (const [x, y] of pts) { g.beginPath(); g.arc(W * x, H * y, W * 0.028, 0, 7); g.fill(); }
    g.fillStyle = '#ff5a5a'; g.fillRect(W * 0.86, H * 0.2, W * 0.07, H * 0.06);
  };
  rms.add(kit.screen(0.4, 0.3, armDraw, { x: -0.22, y: 0.5, z: 0.082 }));
  rms.add(kit.screen(0.4, 0.3, 'video', { x: 0.22, y: 0.5, z: 0.082, seed: 12 }));
  // yazı masası + iki el kumandası (öteleme ve dönme) + klavye
  rms.add(kit.box(0.96, 0.04, 0.38, mat.white, { y: -0.05, z: 0.2 }));
  for (const s of [-1, 1]) rms.add(kit.box(0.04, 0.2, 0.3, mat.white, { x: s * 0.46, y: -0.17, z: 0.19 }));
  for (const s of [-1, 1]) {
    rms.add(kit.box(0.14, 0.06, 0.14, mat.dark, { x: s * 0.24, y: 0.0, z: 0.26 }));
    rms.add(kit.cyl(0.014, 0.1, mat.black, { x: s * 0.24, y: 0.08, z: 0.26, seg: 8 }));
    rms.add(s < 0 ? kit.sphere(0.032, mat.black, { x: -0.24, y: 0.14, z: 0.26, seg: 12, seg2: 8 }) : kit.cyl(0.035, 0.07, mat.black, { x: 0.24, y: 0.15, z: 0.26, seg: 12 }));
  }
  rms.add(kit.box(0.36, 0.012, 0.12, mat.black, { y: -0.024, z: 0.3 }));
  rms.add(kit.box(0.18, 0.03, 0.08, mat.grey, { y: -0.015, z: 0.12 }));
  rms.add(kit.led('green', { x: 0.1, y: -0.02, z: 0.13 })); rms.add(kit.led('amber', { x: 0.14, y: -0.02, z: 0.13 }));
  rms.add(kit.handrail(0.5, { y: -0.55, z: 0.02 }));
  rms.add(kit.vent(0.5, 0.18, { y: -0.78, z: 0.02 }));
  ctx.object('jemrms-konsol', rms, { view: { pos: [2.5, 0.1, -0.6], look: [1.575, 0, 1.0] } });

  // ══ KOBAIRO (gradyan ısıtma fırını rafı) — A duvarı, 2. bölme ══════════
  const kob = ctx.rack('A', 2, { style: 'blank', seed: 2 });
  hdr(kob, 'KOBAIRO', '#8a3a1c');
  kob.add(kit.box(0.9, 0.7, 0.07, mat.white, { y: 0.37, z: 0.045 }));
  kob.add(kit.cyl(0.3, 0.09, mat.alu, { axis: 'z', y: 0.37, z: 0.09, seg: 24 }));
  kob.add(kit.torus(0.3, 0.02, mat.steel, { y: 0.37, z: 0.138, seg: 24 }));
  for (let i = 0; i < 8; i++) kob.add(kit.cyl(0.014, 0.02, mat.steel, { axis: 'z', x: Math.cos(i * 0.785) * 0.24, y: 0.37 + Math.sin(i * 0.785) * 0.24, z: 0.142, seg: 6 }));
  kob.add(kit.cyl(0.09, 0.02, mat.black, { axis: 'z', y: 0.37, z: 0.142, seg: 18 }));
  kob.add(kit.cyl(0.065, 0.01, glowHot, { axis: 'z', y: 0.37, z: 0.152, seg: 16 }));
  kob.add(kit.box(0.9, 0.34, 0.06, mat.lightgrey, { y: -0.15, z: 0.04 }));
  kob.add(kit.text('GHF · 1600 °C', { h: 0.036, x: -0.22, y: -0.05, z: 0.072, bg: '#f4f2ea' }));
  kob.add(kit.decal(0.56, 0.1, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#2c6bb3'); gr.addColorStop(0.5, '#e6b422'); gr.addColorStop(1, '#bf392c');
    g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(0,0,0,0.55)';
    for (let i = 1; i < 3; i++) g.fillRect((W * i) / 3 - 2, 0, 4, H);
  }, { x: -0.1, y: -0.2, z: 0.072 }));
  for (const [i, c] of [[0, 'green'], [1, 'amber'], [2, 'red']]) kob.add(kit.led(c, { x: 0.28 + i * 0.055, y: -0.09, z: 0.072 }));
  kob.add(kit.screen(0.2, 0.1, 'data', { x: 0.3, y: -0.22, z: 0.072, seed: 31 }));
  kob.add(kit.decal(0.8, 0.07, (g, W, H) => { const sw = H * 0.9; for (let k = 0; k * sw < W; k++) { g.fillStyle = k % 2 ? '#1b1b1b' : '#e6b422'; g.fillRect(k * sw, 0, sw, H); } }, { y: -0.45, z: 0.02 }));
  kob.add(kit.box(0.9, 0.3, 0.05, mat.dark, { y: -0.72, z: 0.04 }));
  kob.add(kit.vent(0.4, 0.16, { x: -0.2, y: -0.72, z: 0.068 }));
  kob.add(kit.tube([[0.4, -0.58, 0.07], [0.46, -0.3, 0.16], [0.43, 0.0, 0.1]], 0.012, mat.skyblue));
  ctx.object('kobairo', kob, { view: { pos: [-0.95, 0.1, 0.6], look: [-1.575, 0, -1.05] } });

  // ══ Astrobee: uçan küp robotlar + şarj istasyonu — F duvarı, uzak uca yakın ═
  const ab = ctx.mount('F', 4.1, 0.15, 0);
  ab.add(kit.rbox(0.56, 0.44, 0.03, 0.03, mat.white, { z: 0.015 }));
  ab.add(kit.box(0.2, 0.2, 0.035, mat.dark, { z: 0.045 }));
  for (const s of [-1, 1]) ab.add(kit.box(0.025, 0.07, 0.012, mat.gold, { x: s * 0.06, z: 0.067 }));
  ab.add(kit.led('green', { x: 0.22, y: 0.17, z: 0.032 })); ab.add(kit.led('blue', { x: 0.17, y: 0.17, z: 0.032 }));
  ab.add(kit.text('ASTROBEE DOCK', { h: 0.032, y: -0.3, z: 0.02, bg: '#f4f2ea' }));
  const bee = (accent, p) => {
    const b = new THREE.Group();
    b.add(kit.rbox(0.28, 0.28, 0.28, 0.04, mat.white));
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) b.add(kit.box(0.06, 0.06, 0.3, accent, { x: sx * 0.15, y: sy * 0.15 }));   // köşe köpük tamponları
    b.add(kit.box(0.2, 0.2, 0.012, mat.dark, { z: 0.146 }));
    b.add(kit.cyl(0.02, 0.014, mat.black, { axis: 'z', x: -0.05, y: 0.03, z: 0.156, seg: 10 }));
    b.add(kit.cyl(0.014, 0.014, mat.glass, { axis: 'z', x: 0.05, y: 0.03, z: 0.156, seg: 8 }));
    b.add(kit.led('green', { x: 0.07, y: -0.07, z: 0.154 }));
    for (const s of [-1, 1]) b.add(kit.vent(0.16, 0.16, { x: s * 0.152, ry: s * Math.PI / 2 }));   // pervane (fan) ızgaraları
    b.add(kit.cyl(0.014, 0.1, mat.dark, { y: -0.2, seg: 8 })); b.add(kit.box(0.05, 0.03, 0.04, mat.dark, { y: -0.26 }));   // tutunma kolu
    return kit.place(b, p);
  };
  ab.add(bee(mat.blue, { z: 0.21 }));                                   // dokta şarj olan robot
  ab.add(kit.handrail(0.5, { x: -0.5, y: -0.7, z: 0 }));
  ab.add(bee(mat.yellow, { x: -0.5, y: -0.45, z: 0.27, ry: 0.35 }));    // tutamağa tutunmuş (perching) ikinci robot
  ab.add(kit.strap([-0.5, -0.71, 0.25], [-0.5, -0.78, 0.07], { mat: mat.dark, r: 0.012 }));
  ctx.object('astrobee', ab, { view: { pos: [3.1, 0.3, -0.5], look: [4.0, -0.05, 1.0] } });

  // ══ PADLES (radyasyon dozimetreleri) — A duvarı, uzak uca yakın ═════════
  const pad = ctx.mount('A', 4.3, 0.3, 0.0);
  const padUnit = (x, y, rz = 0) => {
    const u = new THREE.Group();
    u.add(kit.rbox(0.16, 0.1, 0.04, 0.015, mat.white, { z: 0.02 }));
    u.add(kit.box(0.08, 0.045, 0.006, mat.black, { x: -0.025, z: 0.043 }));
    u.add(kit.box(0.025, 0.02, 0.006, mat.velcroBlue, { x: 0.05, y: 0.02, z: 0.043 }));
    u.add(kit.led('green', { x: 0.055, y: -0.025, z: 0.043 }));
    u.add(kit.tube([[0.08, 0, 0.02], [0.12, -0.04, 0.04], [0.08, -0.09, 0.03]], 0.003, mat.black, { seg: 8 }));
    return kit.place(u, { x, y, rz });
  };
  pad.add(padUnit(-0.3, 0.1, 0.05)); pad.add(padUnit(0.0, 0.2, -0.04)); pad.add(padUnit(0.3, 0.02, 0.03));
  pad.add(kit.decal(0.2, 0.2, (g, W, H) => {
    g.fillStyle = '#e6b422'; g.fillRect(0, 0, W, H); g.fillStyle = '#111';
    g.beginPath(); g.arc(W / 2, H / 2, W * 0.46, 0, 7); g.lineWidth = W * 0.03; g.strokeStyle = '#111'; g.stroke();
    for (let i = 0; i < 3; i++) { const a0 = (i * 2 * Math.PI) / 3 - Math.PI / 2 - Math.PI / 6; g.beginPath(); g.moveTo(W / 2, H / 2); g.arc(W / 2, H / 2, W * 0.36, a0, a0 + Math.PI / 3); g.closePath(); g.fill(); }
    g.fillStyle = '#e6b422'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.07, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.045, 0, 7); g.fill();
  }, { x: -0.1, y: -0.2, z: 0.004 }));
  pad.add(kit.text('AREA PADLES', { h: 0.04, x: 0.12, y: -0.2, z: 0.004, bg: '#f4f2ea' }));
  ctx.object('padles', pad, { view: { pos: [3.2, 0.35, 0.4], look: [4.3, 0.25, -1.05] } });

  // ══ Bilim hava kilidi (JEM Airlock) — uç perdesi (x+), pencerelerin altı ═
  const al = ctx.mountEnd('x+', -0.45, 0, 0);
  const innerMat = new THREE.MeshStandardMaterial({ color: 0xcfccc1, roughness: 0.9, side: THREE.BackSide });
  al.add(kit.rbox(1.0, 1.0, 0.04, 0.1, mat.white, { z: 0.02 }));
  al.add(kit.torus(0.36, 0.025, mat.alu, { z: 0.045, seg: 28 }));
  al.add(kit.cyl(0.34, 0.3, innerMat, { axis: 'z', z: 0.19, open: true, seg: 24 }));                 // iç yüz (içeriden görünür)
  al.add(kit.cyl(0.355, 0.3, mat.white, { axis: 'z', z: 0.19, open: true, seg: 24 }));               // dış yüz
  al.add(kit.torus(0.345, 0.02, mat.alu, { z: 0.34, seg: 28 }));
  al.add(kit.cyl(0.33, 0.01, mat.steel, { axis: 'z', z: 0.05, seg: 24 }));                          // dış kapak (kapalı)
  al.add(kit.torus(0.1, 0.012, mat.chrome, { z: 0.062 }));
  // kayar tabla + rayları + Çok Amaçlı Deney Platformu üzerinde CubeSat kutuları
  for (const s of [-1, 1]) al.add(kit.box(0.03, 0.03, 0.5, mat.steel, { x: s * 0.27, y: -0.24, z: 0.3 }));
  al.add(kit.box(0.54, 0.025, 0.55, mat.alu, { y: -0.215, z: 0.33 }));
  al.add(kit.box(0.46, 0.015, 0.4, mat.dark, { y: -0.195, z: 0.37 }));
  for (const x of [-0.14, 0, 0.14]) al.add(kit.box(0.1, 0.1, 0.34, mat.lightgrey, { x, y: -0.14, z: 0.37 }));
  for (const x of [-0.14, 0, 0.14]) al.add(kit.box(0.05, 0.012, 0.3, mat.gold, { x, y: -0.083, z: 0.37 }));
  // iç kapak: menteşesinden yana, duvara yaklaşık paralel açık
  const door = new THREE.Group(); door.position.set(0.37, 0, 0.38); door.rotation.y = 2.85;
  door.add(kit.cyl(0.35, 0.05, mat.white, { axis: 'z', x: -0.35, seg: 24 }));
  door.add(kit.cyl(0.27, 0.02, mat.grey, { axis: 'z', x: -0.35, z: 0.032, seg: 24 }));
  door.add(kit.cyl(0.07, 0.02, mat.glass, { axis: 'z', x: -0.35, z: 0.045, seg: 16 }));
  door.add(kit.torus(0.09, 0.012, mat.steel, { x: -0.35, z: 0.052, seg: 16 }));
  door.add(kit.box(0.03, 0.12, 0.03, mat.steel, { x: -0.04, z: 0.02 }));
  al.add(door);
  al.add(kit.text('JEM AIRLOCK', { h: 0.036, y: -0.9, z: 0.045, bg: '#f4f2ea' }));
  for (const s of [-1, 1]) al.add(kit.handrail(0.5, { x: s * 0.62, y: 0.3, rz: Math.PI / 2 }));
  ctx.object('kibo-hava-kilidi', al, { view: { pos: [3.8, -0.1, 0.5], look: [5.4, -0.45, 0.1] } });

  // ══ İki pencere — uç perdesi, hava kilidinin hemen üstü ═════════════════
  const win = ctx.mountEnd('x+', 0.5, 0, 0);
  for (const s of [-1, 1]) {
    win.add(kit.porthole(0.17, { x: s * 0.4, shape: 'round' }));
    for (let i = 0; i < 8; i++) win.add(kit.cyl(0.008, 0.012, mat.steel, { axis: 'z', x: s * 0.4 + Math.cos(i * 0.785) * 0.235, y: Math.sin(i * 0.785) * 0.235, z: 0.012, seg: 6 }));
  }
  win.add(kit.box(1.02, 0.03, 0.02, mat.alu, { y: -0.3, z: 0.014 }));
  ctx.object('kibo-pencereler', win, { view: { pos: [3.7, 0.45, 0.0], look: [5.6, 0.5, 0] } });

  // ══ Dış platformun gök bilimi aletleri (MAXI · CALET): sembolik durum panosu — F duvarı ═
  const ef = ctx.mount('F', 5.0, 0.45, 0.01);
  ef.add(kit.rbox(0.74, 0.5, 0.03, 0.03, mat.dark, { z: 0.015 }));
  const skyDraw = (g, W, H, r) => {
    g.fillStyle = '#04070f'; g.fillRect(0, 0, W, H);
    const gr = g.createLinearGradient(0, H * 0.7, W, H * 0.25); gr.addColorStop(0, 'rgba(60,90,150,0)'); gr.addColorStop(0.5, 'rgba(120,150,210,0.35)'); gr.addColorStop(1, 'rgba(60,90,150,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.7})`; g.fillRect(r() * W, r() * H, 1.5, 1.5); }
    for (const [x, y, c] of [[0.3, 0.55, '#ff5a5a'], [0.62, 0.42, '#ffd166'], [0.78, 0.66, '#4cc9f0'], [0.15, 0.3, '#90be6d']]) { g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.arc(W * x, H * y, W * 0.03, 0, 7); g.stroke(); }
    g.fillStyle = '#c9d1d9'; g.font = `700 ${H * 0.1}px sans-serif`; g.fillText('MAXI', W * 0.04, H * 0.14); g.fillText('CALET', W * 0.64, H * 0.94);
  };
  ef.add(kit.screen(0.68, 0.44, skyDraw, { z: 0.032, seed: 9 }));
  ef.add(kit.led('green', { x: 0.32, y: 0.22, z: 0.034 }));
  ctx.object('kibo-ef-gozlem', ef, { view: { pos: [3.7, 0.4, -0.35], look: [5.0, 0.45, 1.0] } });

  // ══ J-SSOD: küçük uydu fırlatma düzeneği (kasalı CubeSat taşıyıcıları) — zemin ═
  const js = ctx.mount('D', 4.75, 0.35, 0);
  js.add(kit.rbox(0.66, 0.52, 0.14, 0.03, mat.dark, { z: 0.07 }));
  js.add(kit.box(0.6, 0.46, 0.01, mat.black, { z: 0.145 }));
  for (const y of [-0.11, 0, 0.11]) js.add(kit.box(0.52, 0.1, 0.1, mat.alu, { y, z: 0.2 }));
  for (const y of [-0.11, 0, 0.11]) js.add(kit.box(0.1, 0.104, 0.104, mat.blue, { x: 0.2, y, z: 0.2 }));
  js.add(kit.strap([-0.34, -0.1, 0.05], [-0.3, -0.1, 0.26], { mat: mat.yellow, r: 0.008 }));
  js.add(kit.text('J-SSOD', { h: 0.03, x: -0.1, y: -0.21, z: 0.152, bg: '#f4f2ea' }));
  ctx.object('kibo-jssod', js, { view: { pos: [3.7, -0.15, 0.2], look: [4.75, -1.0, 0.35] } });

  // ══ Ayrıntılar: çantalar, kablolar, kameralar, tutamaklar, yangın söndürücü, tabelalar ═
  const bagsF = ctx.mount('F', 4.1, -0.55, 0.0);
  bagsF.add(kit.ctb(0.42, 0.3, 0.2, { x: -0.62, y: 0.0, z: 0.1, label: false }));
  const bagsA = ctx.mount('A', 2.625, 0.55, 0.02);
  bagsA.add(kit.ctb(0.5, 0.4, 0.22, { x: 0.2, y: 0.1, z: 0.11, label: 'CTB' })); bagsA.add(kit.strap([-0.1, 0.4, 0.02], [0.5, 0.4, 0.02], { mat: mat.blue }));
  const bagsF2 = ctx.mount('F', ctx.bayX(1), 0.45, 0.02);
  bagsF2.add(kit.ctb(0.5, 0.4, 0.22, { x: 0.15, y: 0.1, z: 0.11, label: false })); bagsF2.add(kit.ctb(0.4, 0.3, 0.2, { x: -0.25, y: -0.38, z: 0.1, label: false }));
  const cam = ctx.mount('A', 0.2, 0.8, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.3 }));
  const pc = ctx.mount('A', -0.3, 0.55, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.05, 0.22], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.05, z: 0.3, rx: 0.5, screen: 'procedure', open: 100 }));
  const em = ctx.mount('A', -4.35, 0.2, 0.02);
  em.add(kit.fireExt({ x: -0.25, y: -0.1 }));
  em.add(kit.rbox(0.3, 0.36, 0.14, 0.04, mat.orange, { x: 0.18, y: -0.05, z: 0.09 }));
  em.add(kit.text('PBA', { h: 0.05, x: 0.18, y: -0.05, z: 0.165, bg: '#ffffff' }));
  for (const [letter, x, t] of [['F', 3.3, 0.7], ['F', 3.3, -0.7], ['A', 3.3, 0.7], ['A', 3.3, -0.7], ['F', -4.4, 0.6], ['A', -4.0, -0.6]]) {
    const h = ctx.mount(letter, x, t, 0.0); h.add(kit.handrail(0.5, { rz: Math.PI / 2 }));
  }
  for (const [x, z] of [[-4.9, 0.9], [4.0, -0.9], [0.1, 0.9], [-2.0, -0.9]]) { const v = ctx.mount('O', x, z, 0.0); v.add(kit.vent(0.4, 0.16, { z: 0.01 })); }
  const cab = ctx.mount('O', 0, 0.92, 0.0);
  cab.add(kit.tube([[-5.2, 0, 0.02], [-3.0, 0.03, 0.05], [0, 0, 0.04], [2.5, -0.03, 0.05], [5.2, 0, 0.03]], 0.02, mat.dark, { seg: 80 }));
  const sgnE = ctx.mountEnd('x-', 0.9, 0, 0.012); sgnE.add(kit.text('NODE 2 · HARMONY', { h: 0.045, bg: '#f4f2ea' }));
  const sgnO = ctx.mount('O', -2.63, 0.98, 0.01); sgnO.add(kit.text('ELM-PS · JLP1', { h: 0.04, bg: '#f4f2ea' }));

  // ══ Hemşire modu sahnesi: radyasyon dozimetresi okuma ══════════════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  {
    const g = new THREE.Group();
    // astronot (göğsünde kişisel rozet): kameraya (−x) dönük, başı yukarı
    const crew = kit.figure({ pose: 'neutral', shirt: 0x2f5d9b, pants: 0xb7a47f, skin: 0xb98562, hair: 0x1b1512, x: 3.25, y: 0.0, z: -0.15 });
    kit.aim(crew, [-1, 0, 0], [0, 1, 0]);
    const badge = kit.group([kit.rbox(0.07, 0.05, 0.012, 0.01, mat.white), kit.box(0.04, 0.025, 0.004, mat.black, { z: 0.008 }), kit.led('green', { x: 0.025, y: -0.02, z: 0.009 })], { x: 0.095, y: 0.26, z: 0.124 });
    crew.userData.parts.torso.add(badge);
    g.add(crew);
    // hemşire: sağ koluyla yana uzanıp rozeti okuyor, solunda dozu gösteren tablet
    const pose = { ...kit.POSES.hold, sh: [[0.75, 0.2, 0], [0.3, 1.3, 0]], el: [1.7, 0.3], hip: [[0.35, 0.12], [0.25, 0.12]], kn: [0.5, 0.4] };
    const nurse = kit.figure({ ...NURSE, pose, x: 3.25, y: -0.1, z: 0.55 });
    kit.aim(nurse, [-1, 0, 0], [0, 1, 0]);
    g.add(nurse);
    const tab = kit.group([kit.rbox(0.22, 0.16, 0.012, 0.01, mat.dark), kit.screen(0.2, 0.14, 'data', { z: 0.007, seed: 17 })], { x: 2.95, y: 0.28, z: 0.72 });
    kit.aim(tab, [-0.95, 0.05, -0.3], [0, 1, 0]);
    g.add(tab);
    // dozu gösteren dizüstü bilgisayar (A duvarına bağlı)
    const doseChart = (gg, W, H) => {
      gg.fillStyle = '#0b1220'; gg.fillRect(0, 0, W, H);
      gg.fillStyle = '#1f4e79'; gg.fillRect(0, 0, W, H * 0.13);
      gg.fillStyle = '#dfe9f3'; gg.font = `700 ${H * 0.09}px sans-serif`; gg.fillText('DOZ · mSv/gün', W * 0.04, H * 0.1);
      const v = [0.42, 0.38, 0.45, 0.4, 0.5, 0.36, 0.41, 0.47, 0.39, 0.44, 0.52, 0.43];
      v.forEach((a, i) => { gg.fillStyle = a > 0.5 ? '#f9c74f' : '#4cc9f0'; const bh = H * 0.62 * a * 1.4; gg.fillRect(W * (0.06 + i * 0.075), H * 0.9 - bh, W * 0.055, bh); });
      gg.strokeStyle = '#ff5a5a'; gg.lineWidth = 2; gg.beginPath(); gg.moveTo(W * 0.04, H * 0.3); gg.lineTo(W * 0.96, H * 0.3); gg.stroke();
    };
    const lp = ctx.mount('A', 3.5, 0.0, 0.02);
    lp.add(kit.strap([0, 0, 0], [0, 0.05, 0.22], { mat: mat.dark, r: 0.012 })); lp.add(kit.laptop({ y: 0.05, z: 0.3, rx: 0.5, screen: doseChart, open: 100 }));
    g.add(lp);
    ctx.scene('radyasyon', g, { view: { pos: [1.55, 0.3, 0.2], look: [3.25, 0.0, 0.2] } });
  }
}
