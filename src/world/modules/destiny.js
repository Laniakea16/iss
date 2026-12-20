// Destiny (ABD Laboratuvarı): bilim rafları, sağlık/acil donanımı (CHeCS), egzersiz, robotik iş istasyonu ve hemşire sahneleri.
// Yerel çerçeve: +x = ileri (Harmony ucu), −x = Unity ucu, +y = zenit, +z = sancak.  Duvarlar: S (sancak), P (iskele), O (tavan), D (zemin).
// Raf bölmeleri: 1..6 → x = 2,625 … −2,625 (1 = ileri uç). Sancak duvarında montaj X ekseni −x yönündedir; iskele duvarında +x yönündedir.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const POSES_LIE = () => ({ ...kit.POSES.lie }), POSES_NEUTRAL = () => ({ ...kit.POSES.neutral });
  const B = (n) => ctx.bayX(n);
  const C = (hex, r = 0.75, m = 0) => kit.color(hex, r, m);
  const FONT = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif';
  // küçük etiket: tuval dokulu levha (kit.text yerine; bilgi etiketleri için)
  const tag = (str, w, h, bg, fg, p = {}) => kit.decal(w, h, (g, W, H) => {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); }
    g.fillStyle = fg || '#14171a'; g.font = `700 ${Math.floor(H * 0.64)}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(str, W / 2, H / 2 + H * 0.04);
  }, { res: 700, transparent: !bg, ...p });
  // düşük çokgenli yardımcılar (üçgen bütçesi): kapsül yerine 8 kenarlı çubuk, sade halka ve küre
  const capRod = (r, len, m, p = {}) => kit.cyl(r, len + 2 * r, m, { seg: 8, ...p });
  const tor = (R, r, m, p = {}) => kit.torus(R, r, m, { seg: 18, seg2: 6, ...p });
  const sph = (r, m, p = {}) => kit.sphere(r, m, { seg: 10, seg2: 7, ...p });
  const rail = (len, p = {}) => {
    const g = new THREE.Group(), m = p.mat || mat.blue;
    g.add(kit.cyl(0.016, len - 0.03, m, { axis: 'x', z: 0.06, seg: 8 }));
    for (const s of [-1, 1]) g.add(kit.cyl(0.014, 0.06, mat.alu, { axis: 'z', x: s * (len / 2 - 0.04), z: 0.03, seg: 6 }));
    return kit.place(g, p);
  };
  const ledRow = (g, y, z, x0, n, cols = ['green']) => { for (let i = 0; i < n; i++) g.add(kit.led(cols[i % cols.length], { x: x0 + i * 0.035, y, z })); };

  // ══ Raflar: sancak duvarı (S) ═══════════════════════════════════════
  ctx.rack('S', 1, { style: 'stowage', seed: 1, label: false });
  ctx.rack('S', 5, { style: 'stowage', seed: 2, label: false });

  // ── MSG: Mikro Yer Çekimi Bilim Eldiven Kutusu (LAB1S2) ──
  {
    const g = ctx.rack('S', 2, { style: 'blank', seed: 1, label: 'LAB1S2' });
    const yc = 0.3, gl = C(0x2b5aa0, 0.9);
    g.add(kit.box(0.9, 0.58, 0.01, mat.lightgrey, { y: yc, z: 0.04 }));
    g.add(kit.box(0.92, 0.03, 0.24, mat.white, { y: yc + 0.305, z: 0.14 }));
    g.add(kit.box(0.92, 0.03, 0.24, mat.white, { y: yc - 0.305, z: 0.14 }));
    for (const s of [-1, 1]) g.add(kit.box(0.03, 0.64, 0.24, mat.white, { x: s * 0.455, y: yc, z: 0.14 }));
    for (const [x, y, w, h] of [[0, yc + 0.295, 0.92, 0.05], [0, yc - 0.295, 0.92, 0.05], [0.44, yc, 0.05, 0.6], [-0.44, yc, 0.05, 0.6]]) g.add(kit.box(w, h, 0.025, mat.dark, { x, y, z: 0.262 }));
    g.add(kit.plane(0.83, 0.54, mat.glass, { y: yc, z: 0.266 }));                                   // büyük cam
    g.add(kit.box(0.6, 0.014, 0.03, mat.lamp, { y: yc + 0.285, z: 0.13 }));                          // iç aydınlatma
    g.add(kit.box(0.3, 0.1, 0.2, mat.alu, { x: -0.12, y: yc - 0.24, z: 0.14 }));                     // içerideki deney düzeneği
    g.add(kit.cyl(0.05, 0.16, mat.steel, { x: 0.2, y: yc - 0.21, z: 0.14 }));
    g.add(kit.box(0.14, 0.1, 0.1, mat.teal, { x: 0.02, y: yc - 0.13, z: 0.14 }));
    for (const s of [-1, 1]) {                                                                          // eldiven portları ve eldivenler
      g.add(tor(0.078, 0.014, mat.steel, { x: s * 0.24, y: yc - 0.08, z: 0.274, seg: 20 }));
      g.add(kit.cyl(0.045, 0.16, gl, { r2: 0.07, axis: 'z', x: s * 0.24, y: yc - 0.08, z: 0.19, seg: 16 }));
      g.add(sph(0.04, gl, { x: s * 0.24, y: yc - 0.1, z: 0.1, seg: 10, seg2: 8 }));
    }
    g.add(kit.box(0.92, 0.17, 0.07, mat.dark, { y: 0.75, z: 0.055 }));                              // üst kumanda şeridi
    g.add(kit.screen(0.22, 0.11, 'data', { x: -0.27, y: 0.75, z: 0.094, seed: 31 }));
    ledRow(g, 0.78, 0.094, 0.0, 5, ['green', 'green', 'amber', 'green', 'blue']);
    g.add(tag('MSG', 0.14, 0.07, '#1f4e79', '#ffffff', { x: 0.34, y: 0.75, z: 0.094 }));
    g.add(kit.box(0.92, 0.28, 0.04, mat.panel, { y: -0.2, z: 0.04 }));                              // alt panel
    g.add(kit.vent(0.5, 0.14, { x: -0.1, y: -0.18, z: 0.064 }));
    g.add(kit.cyl(0.07, 0.07, mat.alu, { axis: 'z', x: 0.33, y: -0.2, z: 0.075, seg: 20 }));          // iş hacmi erişim (hava kilidi) kapağı
    g.add(tor(0.07, 0.01, mat.steel, { x: 0.33, y: -0.2, z: 0.112 }));
    g.add(kit.text('MICROGRAVITY SCIENCE GLOVEBOX', { h: 0.03, y: -0.42, z: 0.025, bg: '#f4f2ea' }));
    g.add(rail(0.5, { y: -0.78, z: 0.02, rz: 0 }));
    ctx.object('msg', g, { view: { pos: [B(2) - 0.15, 0.35, -0.3], look: [B(2), 0.3, 1.07] } });
  }

  // ── CIR: Yanma Entegre Rafı (LAB1S3) ──
  {
    const g = ctx.rack('S', 3, { style: 'blank', seed: 2, label: 'LAB1S3' });
    const yc = 0.28;
    g.add(kit.cyl(0.3, 0.1, mat.alu, { axis: 'z', y: yc, z: 0.07, seg: 24 }));                       // yanma odası kapağı
    g.add(kit.cyl(0.24, 0.02, mat.steel, { axis: 'z', y: yc, z: 0.125, seg: 24 }));
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.add(kit.cyl(0.014, 0.03, mat.dark, { axis: 'z', x: Math.cos(a) * 0.272, y: yc + Math.sin(a) * 0.272, z: 0.12, seg: 8 })); }
    g.add(kit.cyl(0.11, 0.02, mat.black, { axis: 'z', y: yc, z: 0.138, seg: 20 }));
    g.add(kit.cyl(0.105, 0.004, mat.glass, { axis: 'z', y: yc, z: 0.15, seg: 20 }));
    g.add(kit.box(0.34, 0.04, 0.05, mat.steel, { y: yc - 0.19, z: 0.14 }));
    g.add(kit.box(0.92, 0.17, 0.07, mat.dark, { y: 0.78, z: 0.055 }));
    g.add(kit.screen(0.24, 0.11, 'timeline', { x: -0.26, y: 0.78, z: 0.094, seed: 41 }));
    ledRow(g, 0.8, 0.094, 0.05, 5, ['green', 'amber', 'green', 'green', 'red']);
    g.add(tag('CIR', 0.14, 0.07, '#1f4e79', '#ffffff', { x: 0.34, y: 0.78, z: 0.094 }));
    for (const s of [-1, 1]) {
      g.add(kit.rbox(0.43, 0.56, 0.04, 0.03, mat.panel, { x: s * 0.235, y: -0.4, z: 0.04 }));
      g.add(capRod(0.012, 0.16, mat.steel, { x: s * 0.12, y: -0.4, z: 0.075 }));
      g.add(kit.decal(0.3, 0.05, (c, W, H) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#1b1b1b' : '#e6b422'; c.fillRect((i * W) / 12, 0, W / 12 + 1, H); } }, { x: s * 0.235, y: -0.2, z: 0.062 }));
    }
    g.add(kit.cyl(0.04, 0.34, mat.green, { x: 0.45, y: 0.4, z: 0.05, seg: 12 }));                     // gaz tüpü
    g.add(kit.cyl(0.015, 0.03, mat.alu, { x: 0.45, y: 0.59, z: 0.05, seg: 8 }));
    g.add(kit.tube([[0.45, 0.58, 0.06], [0.42, 0.55, 0.15], [0.3, 0.5, 0.13]], 0.008, mat.dark));
    g.add(kit.text('COMBUSTION INTEGRATED RACK', { h: 0.03, y: -0.78, z: 0.025, bg: '#f4f2ea' }));
    ctx.object('cir', g, { view: { pos: [B(3) - 0.2, 0.4, -0.3], look: [B(3), 0.3, 1.07] } });
  }

  // ── Sancak 4: HRF (ultrason) dizüstü + dekor ──
  {
    const g = ctx.rack('S', 4, { style: 'system', seed: 2, label: false });
    g.add(tag('HRF', 0.2, 0.06, '#1f4e79', '#ffffff', { x: -0.3, y: 0.88, z: 0.022 }));
    g.add(kit.strap([0.15, 0.25, 0.03], [0.15, 0.3, 0.2], { mat: mat.dark, r: 0.012 }));
    g.add(kit.laptop({ x: 0.15, y: 0.3, z: 0.28, rx: 0.45, screen: 'ultrasound', open: 100, seed: 8 }));
    g.add(rail(0.5, { y: -0.82, z: 0.02 }));
  }
  // ── Sancak 6: CDRA (CO₂ giderme) ──
  {
    const g = ctx.rack('S', 6, { style: 'system', seed: 4, label: false });
    g.add(tag('CDRA · CO₂', 0.34, 0.06, '#1f4e79', '#ffffff', { y: 0.8, z: 0.022 }));
    for (const [x, r, h] of [[-0.22, 0.12, 0.72], [0.22, 0.12, 0.72]]) {
      g.add(kit.cyl(r, h, mat.alu, { x, y: 0.2, z: 0.15, seg: 20 }));
      g.add(tor(r, 0.014, mat.steel, { x, y: 0.2 + h / 2, z: 0.15, axis: 'y' }));
      g.add(tor(r, 0.014, mat.steel, { x, y: 0.2 - h / 2, z: 0.15, axis: 'y' }));
      g.add(kit.cyl(r + 0.004, 0.2, mat.kapton, { x, y: 0.05, z: 0.15, seg: 20 }));                   // ısıtıcı/yalıtım sargısı
    }
    for (const x of [-0.22, 0.22]) g.add(kit.cyl(0.06, 0.3, mat.lightgrey, { x, y: -0.5, z: 0.12, seg: 14 }));
    g.add(kit.tube([[-0.22, 0.58, 0.15], [-0.1, 0.7, 0.2], [0.1, 0.7, 0.2], [0.22, 0.58, 0.15]], 0.025, mat.dark));
    g.add(kit.tube([[-0.22, -0.38, 0.12], [0, -0.28, 0.2], [0.22, -0.38, 0.12]], 0.02, mat.skyblue));
    g.add(tor(0.035, 0.008, mat.blue, { x: 0.38, y: 0.1, z: 0.07 }));
    ledRow(g, 0.9, 0.022, 0.3, 3, ['green', 'green', 'amber']);
    ctx.object('destiny-cdra', g, { view: { pos: [B(6) + 0.15, 0.35, -0.3], look: [B(6), 0.25, 1.07] } });
  }

  // ══ Tavan (O) ══════════════════════════════════════════════════════
  ctx.rack('O', 1, { style: 'express', seed: 3, label: false });
  ctx.rack('O', 4, { style: 'stowage', seed: 2, label: false });
  ctx.rack('O', 5, { style: 'stowage', seed: 3, label: false });
  ctx.rack('O', 6, { style: 'avionics', seed: 2, label: false });

  // ── EXPRESS rafı ──
  {
    const g = ctx.rack('O', 2, { style: 'express', seed: 1, label: false });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) {
      if ((r * 2 + c) % 3 === 1) continue;
      const x = (c ? 1 : -1) * 0.215, y = 0.62 - r * 0.29;
      g.add(kit.rbox(0.4, 0.26, 0.05, 0.02, r === 1 ? mat.lightgrey : mat.panel, { x, y, z: 0.05 }));
      g.add(capRod(0.009, 0.14, mat.steel, { axis: 'x', x, y: y + 0.07, z: 0.085 }));
      g.add(kit.led('green', { x: x + 0.15, y: y - 0.09, z: 0.078 }));
    }
    g.add(kit.rbox(0.86, 0.22, 0.06, 0.02, mat.panel, { y: -0.58, z: 0.055 }));                       // çekmece önü
    g.add(capRod(0.012, 0.3, mat.steel, { axis: 'x', y: -0.5, z: 0.1 }));
    g.add(kit.box(0.78, 0.14, 0.26, mat.dark, { y: -0.82, z: 0.19 }));                                 // dışarı çekilmiş çekmece
    g.add(kit.box(0.7, 0.03, 0.24, mat.alu, { y: -0.74, z: 0.19 }));
    ledRow(g, -0.82, 0.325, -0.1, 4, ['green', 'amber', 'green', 'blue']);
    g.add(kit.tube([[0.35, -0.82, 0.3], [0.45, -0.5, 0.2], [0.4, 0.2, 0.1], [0.3, 0.6, 0.07]], 0.01, mat.black));
    g.add(tag('EXPRESS', 0.3, 0.06, '#1f4e79', '#ffffff', { y: 0.9, z: 0.022 }));
    ctx.object('express', g, { view: { pos: [B(2) + 0.1, -0.1, -0.8], look: [B(2), 1.0, 0.1] } });
  }
  // ── MSRR (LAB1O3) ──
  {
    const g = ctx.rack('O', 3, { style: 'blank', seed: 3, label: 'LAB1O3' });
    g.add(kit.rbox(0.86, 0.74, 0.18, 0.05, mat.alu, { y: 0.1, z: 0.11 }));
    g.add(kit.cyl(0.21, 0.05, mat.steel, { axis: 'z', y: 0.1, z: 0.22, seg: 24 }));                     // fırın kapısı
    g.add(tor(0.21, 0.016, mat.orange, { y: 0.1, z: 0.23 }));
    g.add(kit.cyl(0.07, 0.01, mat.black, { axis: 'z', y: 0.1, z: 0.25, seg: 16 }));
    g.add(kit.box(0.36, 0.035, 0.04, mat.dark, { y: 0.1 - 0.15, z: 0.26 }));
    for (const s of [-1, 1]) g.add(kit.cyl(0.015, 0.05, mat.steel, { axis: 'z', x: s * 0.36, y: 0.38, z: 0.2, seg: 8 }));
    g.add(kit.box(0.92, 0.16, 0.07, mat.dark, { y: 0.66, z: 0.04 }));
    g.add(kit.screen(0.28, 0.12, 'data', { x: -0.25, y: 0.66, z: 0.078, seed: 51 }));
    ledRow(g, 0.69, 0.078, 0.08, 5, ['green', 'green', 'amber', 'green', 'blue']);
    g.add(tag('MSRR', 0.14, 0.07, '#1f4e79', '#ffffff', { x: 0.34, y: 0.66, z: 0.078 }));
    g.add(kit.box(0.54, 0.1, 0.05, mat.dark, { y: -0.42, z: 0.06 }));                                  // numune kartuşları
    for (let i = 0; i < 4; i++) g.add(kit.cyl(0.021, 0.12, mat.chrome, { axis: 'x', x: -0.18 + i * 0.12, y: -0.42, z: 0.1, seg: 10 }));
    g.add(kit.vent(0.5, 0.13, { y: -0.62, z: 0.022 }));
    g.add(kit.text('MATERIALS SCIENCE RESEARCH RACK', { h: 0.03, y: -0.8, z: 0.025, bg: '#f4f2ea' }));
    ctx.object('msrr', g, { view: { pos: [B(3), -0.25, -0.7], look: [B(3), 1.0, 0.15] } });
  }

  // ══ Zemin (D) ═════════════════════════════════════════════════════
  ctx.rack('D', 1, { style: 'stowage', seed: 3, label: false });
  ctx.rack('D', 4, { style: 'system', seed: 5, label: false });
  ctx.rack('D', 5, { style: 'system', seed: 6, label: false });
  ctx.rack('D', 6, { style: 'stowage', seed: 4, label: false });

  // ── MELFI: −80 °C laboratuvar dondurucusu (ESA) ──
  {
    const g = ctx.rack('D', 2, { style: 'blank', seed: 2, label: false });
    for (const [x, y] of [[-0.245, 0.5], [0.245, 0.5], [-0.245, 0.05], [0.245, 0.05]]) {
      g.add(kit.rbox(0.44, 0.4, 0.1, 0.03, mat.white, { x, y, z: 0.07 }));
      g.add(kit.box(0.44, 0.04, 0.012, mat.blue, { x, y: y + 0.12, z: 0.124 }));
      g.add(capRod(0.012, 0.2, mat.steel, { axis: 'x', x, y: y - 0.1, z: 0.14 }));
    }
    g.add(kit.box(0.92, 0.2, 0.08, mat.dark, { y: 0.82, z: 0.06 }));
    g.add(kit.screen(0.3, 0.12, 'data', { x: -0.22, y: 0.82, z: 0.103, seed: 61 }));
    g.add(tag('−80 °C', 0.22, 0.09, '#0d2a4a', '#8fe3ff', { x: 0.28, y: 0.82, z: 0.103 }));
    ledRow(g, 0.87, 0.103, 0.0, 3, ['green', 'blue', 'green']);
    g.add(kit.vent(0.6, 0.18, { y: -0.45, z: 0.022 }));
    for (const [i, col] of [0xd9455f, 0x3b7fd6, 0xe6b422].entries()) {                                  // kan / idrar / tükürük numune kutuları
      g.add(kit.box(0.12, 0.09, 0.05, mat.white, { x: -0.3 + i * 0.15, y: -0.7, z: 0.05 }));
      g.add(kit.box(0.1, 0.02, 0.012, C(col, 0.6), { x: -0.3 + i * 0.15, y: -0.67, z: 0.078 }));
    }
    g.add(kit.velcro({ x: 0.38, y: -0.7, z: 0.015, yellow: true }));
    g.add(kit.text('MELFI · ESA', { h: 0.04, y: -0.86, z: 0.025, bg: '#f4f2ea' }));
    ctx.object('melfi', g, { view: { pos: [B(2) + 1.15, -0.1, 0.7], look: [B(2), -1.05, -0.1] } });
  }

  // ── WORF: nadir penceresi (LAB1D3) ──
  {
    const g = ctx.rack('D', 3, { style: 'blank', seed: 1, label: 'LAB1D3' });
    g.add(kit.porthole(0.25, { x: 0, y: 0, z: 0 }));
    for (const [x, y, w, h] of [[0, 0.35, 0.76, 0.05], [0, -0.35, 0.76, 0.05], [0.355, 0, 0.05, 0.66], [-0.355, 0, 0.05, 0.66]]) g.add(kit.box(w, h, 0.1, mat.dark, { x, y, z: 0.06 }));
    for (const s of [-1, 1]) {
      g.add(kit.box(0.9, 0.03, 0.03, mat.alu, { y: s * 0.5, z: 0.05 }));
      for (const x of [-0.3, 0.3]) g.add(kit.cyl(0.02, 0.28, mat.steel, { axis: 'z', x, y: s * 0.5, z: 0.18, seg: 10 }));
      g.add(kit.box(0.7, 0.03, 0.03, mat.alu, { y: s * 0.5, z: 0.33 }));
    }
    g.add(kit.box(0.04, 0.2, 0.04, mat.steel, { x: -0.15, y: 0.4, z: 0.33 }));
    g.add(kit.camera({ x: -0.15, y: 0.28, z: 0.3, ry: Math.PI, rz: 0 }));                              // objektif pencereye bakar
    g.add(kit.cyl(0.07, 0.3, mat.black, { axis: 'z', x: 0.18, y: -0.3, z: 0.2, seg: 16 }));
    g.add(kit.cyl(0.062, 0.006, mat.glass, { axis: 'z', x: 0.18, y: -0.3, z: 0.05, seg: 16 }));
    g.add(kit.box(0.04, 0.2, 0.04, mat.steel, { x: 0.18, y: -0.42, z: 0.33 }));
    g.add(kit.box(0.34, 0.16, 0.05, mat.dark, { x: 0.3, y: -0.7, z: 0.045 }));                         // kepenk denetim paneli
    g.add(kit.led('green', { x: 0.2, y: -0.67, z: 0.075 })); g.add(kit.led('amber', { x: 0.24, y: -0.67, z: 0.075 }));
    g.add(kit.box(0.03, 0.05, 0.03, mat.steel, { x: 0.36, y: -0.68, z: 0.085 }));
    g.add(tag('WINDOW SHUTTER', 0.3, 0.04, '#e6b422', '#111111', { x: 0.3, y: -0.78, z: 0.073 }));
    g.add(kit.text('WORF · WINDOW OBSERVATIONAL RESEARCH FACILITY', { h: 0.026, x: -0.05, y: 0.8, z: 0.03, bg: '#f4f2ea' }));
    ctx.object('worf', g, { view: { pos: [B(3) + 1.15, -0.2, 0.75], look: [B(3), -1.05, 0] } });
  }

  // ── CMRS: Mürettebat Tıbbi Sabitleme Sistemi, zemine kurulmuş (4.–5. bölmeler) ──
  {
    const g = ctx.mount('D', -1.1, 0, 0);                    // x = eksen, y = −z, z = yukarı
    const L = 2.0, Wd = 0.5;
    g.add(kit.rbox(L, Wd, 0.04, 0.07, mat.orange, { z: 0.05 }));                                         // sert reçine tahta
    for (const s of [-1, 1]) {
      g.add(kit.box(L - 0.1, 0.025, 0.025, mat.orange, { y: s * 0.235, z: 0.082 }));                    // kenar kaburgaları
      for (const x of [-0.6, -0.1, 0.4]) g.add(kit.rbox(0.13, 0.032, 0.003, 0.012, mat.black, { x, y: s * 0.205, z: 0.0715 }));  // tutamak yuvaları
    }
    for (const s of [-1, 1]) g.add(kit.box(0.22, 0.045, 0.06, mat.dark, { x: 0.69, y: s * 0.135, z: 0.09 })); // baş sabitleyici yastıklar
    g.add(kit.box(0.24, 0.16, 0.02, mat.dark, { x: 0.69, z: 0.0775 }));
    g.add(kit.box(0.05, 0.3, 0.012, mat.blue, { x: 0.57, z: 0.108 }));                                   // alın kayışı (açık)
    for (const [x, gap] of [[0.385, 0.2], [0.0, 0.2], [-0.45, 0.2], [-0.8, 0.2]]) {                      // gövde ve bacak kayışları: yanlara açık
      for (const s of [-1, 1]) {
        const st = kit.box(0.05, 0.22, 0.008, mat.blue, { x, y: s * (0.25 + 0.1), z: 0.075 });
        st.rotation.x = s * -0.35; g.add(st);
        g.add(kit.box(0.07, 0.04, 0.028, mat.chrome, { x, y: s * 0.46, z: 0.085 }));
      }
      g.add(kit.box(0.04, 0.03, 0.02, mat.steel, { x, y: 0.2 * 0, z: 0.07 }));
    }
    for (const s of [-1, 1]) { g.add(kit.strap([0.5, s * 0.2, 0.074], [0.33, s * 0.03, 0.074], { mat: mat.blue, r: 0.017 })); }   // V koşumu
    g.add(kit.box(0.06, 0.05, 0.03, mat.chrome, { x: 0.31, z: 0.08 }));
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {                                                // tabanı koltuk raylarına bağlayan yellow bağlar
      const px = sx * (L / 2 - 0.05), py = sy * 0.2;
      g.add(kit.strap([px, py, 0.06], [px + sx * 0.14, py + sy * 0.22, 0.025], { mat: mat.yellow, r: 0.012 }));
      g.add(kit.box(0.12, 0.06, 0.012, mat.steel, { x: px + sx * 0.14, y: py + sy * 0.22, z: 0.02 }));
    }
    g.add(tag('CMRS', 0.3, 0.09, null, '#ffffff', { x: -0.62, y: 0.0, z: 0.0715 }));
    ctx.object('cmrs', g, { view: { pos: [0.0, -0.15, 0.8], look: [-1.1, -1.0, 0] } });
  }

  // ══ İskele (P) ═══════════════════════════════════════════════════
  ctx.rack('P', 2, { style: 'avionics', seed: 3, label: false });

  // ── Robotik iş istasyonu (Canadarm2) ──
  {
    const g = ctx.rack('P', 1, { style: 'blank', seed: 2, label: false });
    g.add(kit.box(0.98, 0.04, 0.36, mat.dark, { y: -0.1, z: 0.2 }));                                    // çalışma tablası
    for (const [x, y, k, sd] of [[-0.25, 0.5, 'video', 71], [0.25, 0.5, 'map', 72], [0, 0.17, 'video', 73]]) {
      g.add(kit.box(0.4, 0.28, 0.05, mat.black, { x, y, z: 0.05 }));
      g.add(kit.screen(0.36, 0.24, k, { x, y, z: 0.077, seed: sd }));
    }
    for (const [x, r] of [[-0.33, 1], [0.33, 0.82]]) {                                                    // RHC ve THC kumandaları
      g.add(kit.box(0.14 * r, 0.06, 0.14 * r, mat.black, { x, y: -0.05, z: 0.24 }));
      g.add(kit.cyl(0.018, 0.12, mat.black, { x, y: 0.03, z: 0.24, seg: 10 }));
      g.add(capRod(0.032 * r, 0.06, mat.dark, { x, y: 0.12, z: 0.24, seg: 10 }));
      g.add(kit.led('red', { x, y: 0.12, z: 0.27, r: 0.006 }));
    }
    g.add(kit.laptop({ x: 0.0, y: -0.08, z: 0.28, screen: 'procedure', open: 105, seed: 5 }));
    g.add(kit.box(0.34, 0.1, 0.05, mat.dark, { y: -0.3, z: 0.045 }));                                   // DCP: gösterge ve kontrol paneli
    for (let i = 0; i < 6; i++) g.add(kit.box(0.03, 0.02, 0.012, i % 3 === 0 ? mat.red : mat.grey, { x: -0.13 + i * 0.05, y: -0.3, z: 0.075 }));
    g.add(tag('DCP', 0.1, 0.035, null, '#e8e6df', { x: 0.2, y: -0.3, z: 0.071 }));
    g.add(tag('CANADARM2 · MSS', 0.4, 0.05, '#c0392b', '#ffffff', { y: 0.78, z: 0.022 }));
    g.add(kit.text('ROBOTICS WORKSTATION', { h: 0.034, y: -0.5, z: 0.025, bg: '#f4f2ea' }));
    g.add(rail(0.5, { y: -0.72, z: 0.02 }));
    g.add(kit.strap([0.3, -0.8, 0.03], [0.3, -0.8, 0.28], { mat: mat.black, r: 0.01 }));              // ayak tutucu
    g.add(tor(0.07, 0.01, mat.black, { x: 0.3, y: -0.8, z: 0.28, axis: 'y' }));
    ctx.object('rws-lab', g, { view: { pos: [B(1) - 0.7, 0.1, -0.1], look: [B(1), 0.1, -1.05] } });
  }

  // ── CEVIS: titreşim yalıtımlı bisiklet ergometresi ──
  {
    const g = ctx.rack('P', 3, { style: 'system', seed: 3, label: false });
    const Y0 = -0.38, Z0 = 0.34;
    g.add(kit.box(1.0, 0.07, 0.07, mat.alu, { y: Y0, z: Z0 }));                                          // ana kiriş
    for (const x of [-0.3, 0.3]) g.add(kit.box(0.06, 0.06, Z0 - 0.04, mat.steel, { x, y: Y0, z: (Z0 + 0.04) / 2 }));
    for (const x of [-0.56, 0.56]) { g.add(kit.rbox(0.17, 0.22, 0.2, 0.03, mat.dark, { x, y: Y0, z: Z0 })); g.add(kit.led('green', { x, y: Y0 + 0.09, z: Z0 + 0.105, r: 0.007 })); } // IVIS kutuları
    g.add(kit.cyl(0.12, 0.1, mat.lightgrey, { axis: 'z', x: 0.18, y: Y0 + 0.2, z: Z0 + 0.02, seg: 20 }));   // volan gövdesi
    for (const [a, c] of [[0.6, 1], [0.6 + Math.PI, -1]]) {
      const ex = 0.18 + Math.cos(a) * 0.17, ey = Y0 + 0.2 + Math.sin(a) * 0.17;
      g.add(kit.strap([0.18, Y0 + 0.2, Z0 + 0.09], [ex, ey, Z0 + 0.09], { mat: mat.steel, r: 0.013 }));
      g.add(kit.box(0.1, 0.022, 0.06, mat.black, { x: ex, y: ey, z: Z0 + 0.12 + (c > 0 ? 0.0 : -0.06) }));
    }
    g.add(kit.cyl(0.02, 0.4, mat.steel, { x: -0.25, y: Y0 + 0.22, z: Z0, seg: 10 }));                  // sele direği
    g.add(kit.rbox(0.26, 0.07, 0.15, 0.03, mat.rubber, { x: -0.25, y: Y0 + 0.44, z: Z0 }));            // sele
    g.add(kit.strap([-0.25, Y0 + 0.5, Z0 - 0.09], [-0.25, Y0 + 0.5, Z0 + 0.09], { mat: mat.yellow, r: 0.013 })); // emniyet kemeri (açık)
    g.add(kit.cyl(0.02, 0.5, mat.steel, { x: 0.42, y: Y0 + 0.27, z: Z0, seg: 10 }));                   // gidon direği
    g.add(kit.cyl(0.015, 0.32, mat.black, { axis: 'z', x: 0.42, y: Y0 + 0.52, z: Z0, seg: 10 }));
    g.add(kit.box(0.2, 0.11, 0.05, mat.dark, { x: 0.42, y: Y0 + 0.64, z: Z0 + 0.0, rx: -0.3 }));
    g.add(kit.screen(0.17, 0.08, 'data', { x: 0.42, y: Y0 + 0.64, z: Z0 + 0.03, rx: -0.3, seed: 81 }));
    g.add(kit.tube([[-0.56, Y0 - 0.1, Z0 - 0.05], [-0.5, Y0 - 0.3, 0.1], [-0.3, Y0 - 0.45, 0.04]], 0.012, mat.black));
    g.add(tag('CEVIS', 0.24, 0.06, '#1f4e79', '#ffffff', { y: 0.8, z: 0.022 }));
    ctx.object('cevis', g, { view: { pos: [B(3) + 0.15, 0.05, 0.75], look: [B(3), -0.05, -0.75] } });
  }

  // ── Sağlık raf alanı (CHeCS): 4. bölme — ilaç paketleri ve tanı paketi ──
  ctx.rack('P', 4, { style: 'soft', seed: 1, label: false });
  {
    const pack = (w, h, col, label, bg, fg, x, y) => {
      const p = new THREE.Group(); p.position.set(x, y, 0);
      p.add(kit.rbox(w, h, 0.08, 0.025, col, { z: 0.05 }));
      p.add(kit.box(w * 0.94, 0.007, 0.004, mat.alu, { y: h * 0.28, z: 0.092 }));                       // fermuar
      p.add(kit.box(0.05, 0.016, 0.01, mat.alu, { x: w * 0.4, y: h * 0.28, z: 0.095 }));
      p.add(kit.box(w * 0.22, 0.045, 0.006, mat.velcroBlue, { x: -w * 0.3, y: -h * 0.36, z: 0.092 }));
      p.add(tag(label, Math.min(0.22, w * 0.5), 0.045, bg, fg, { x: w * 0.1, y: -h * 0.06, z: 0.0925 }));
      return p;
    };
    const g = ctx.mount('P', B(4), 0.47, 0.02);
    g.add(pack(0.8, 0.22, C(0xb53a2e, 0.85), 'EMTP · ACİL', '#ffffff', '#8c1d12', 0, 0.3));              // kırmızı: acil tıbbi tedavi
    g.add(pack(0.38, 0.26, mat.white, 'CMP', '#2c6bb3', '#ffffff', -0.205, 0.02));                        // beyaz: rahatlık ilaçları
    g.add(pack(0.38, 0.26, mat.purple, 'OMP', '#ffffff', '#4a3a85', 0.205, 0.02));                        // mor: oral ilaçlar
    g.add(pack(0.38, 0.26, mat.brown, 'TIMP', '#ffffff', '#4a3820', -0.205, -0.3));                       // kahverengi: topikal/enjektabl
    g.add(pack(0.38, 0.26, mat.green, 'MSP', '#ffffff', '#2d5c37', 0.205, -0.3));                         // yeşil: tıbbi sarf
    g.add(kit.strap([-0.45, 0.18, 0.1], [0.45, 0.18, 0.1], { mat: mat.velcroBlue, r: 0.008 }));
    g.add(kit.strap([-0.45, -0.16, 0.1], [0.45, -0.16, 0.1], { mat: mat.velcroBlue, r: 0.008 }));
    ctx.object('ilac-cantalari', g, { view: { pos: [B(4) + 0.1, 0.5, 0.05], look: [B(4), 0.35, -1.0] } });

    const t = ctx.mount('P', B(4), -0.62, 0.02);
    t.add(kit.rbox(0.5, 0.34, 0.07, 0.03, mat.blue, { z: 0.05 }));                                         // mavi: tıbbi tanı paketi, açık
    t.add(kit.rbox(0.46, 0.3, 0.012, 0.02, mat.dark, { z: 0.088 }));
    const lid = new THREE.Group(); lid.position.set(0, 0.175, 0.045); lid.rotation.x = 0.16;
    lid.add(kit.rbox(0.5, 0.34, 0.02, 0.03, mat.blue, { y: 0.17 }));
    lid.add(kit.rbox(0.44, 0.28, 0.008, 0.02, mat.navy, { y: 0.17, z: 0.012 }));
    lid.add(tag('MDP · TANI', 0.26, 0.045, '#ffffff', '#1f4e79', { y: 0.17, z: 0.017 }));
    t.add(lid);
    t.add(kit.cyl(0.036, 0.12, mat.lightgrey, { axis: 'x', x: -0.14, y: 0.06, z: 0.11, seg: 14 }));        // tansiyon manşonu (sarılı)
    t.add(tor(0.036, 0.012, mat.skyblue, { x: -0.14, y: 0.06, z: 0.125, axis: 'x', seg: 14 }));
    t.add(sph(0.03, mat.black, { x: -0.04, y: 0.07, z: 0.11, seg: 10, seg2: 8 }));
    t.add(kit.tube([[-0.14, 0.04, 0.11], [-0.09, 0.0, 0.13], [-0.04, 0.06, 0.12]], 0.006, mat.black));
    t.add(tor(0.05, 0.005, mat.black, { x: 0.12, y: 0.07, z: 0.108, seg: 20 }));                   // stetoskop
    t.add(kit.cyl(0.02, 0.012, mat.chrome, { axis: 'z', x: 0.12, y: 0.0, z: 0.108, seg: 12 }));
    t.add(kit.tube([[0.12, 0.02, 0.108], [0.12, 0.0, 0.11]], 0.004, mat.black));
    t.add(kit.box(0.07, 0.035, 0.03, mat.lightgrey, { x: -0.12, y: -0.08, z: 0.11 }));                  // pulse oksimetre
    t.add(kit.led('red', { x: -0.1, y: -0.08, z: 0.127, r: 0.006 }));
    t.add(kit.cyl(0.01, 0.15, mat.white, { axis: 'x', x: 0.03, y: -0.08, z: 0.105, seg: 8 }));          // termometre
    t.add(kit.box(0.09, 0.17, 0.035, C(0xd9b334, 0.7), { x: 0.17, y: -0.06, z: 0.105 }));               // i-STAT el tipi analizör
    t.add(kit.screen(0.06, 0.05, 'data', { x: 0.17, y: -0.02, z: 0.124, seed: 91 }));
    ctx.object('tani-cantasi', t, { view: { pos: [B(4) + 0.1, -0.2, -0.05], look: [B(4), -0.55, -1.0] } });
  }

  // ── AED + solunum desteği: 5. bölme ──
  ctx.rack('P', 6, { style: 'stowage', seed: 5, label: false });
  {
    const g = ctx.rack('P', 5, { style: 'soft', seed: 2, label: false });
    // AED
    g.add(kit.rbox(0.27, 0.3, 0.1, 0.03, C(0xcfd0c8, 0.6), { x: -0.2, y: 0.5, z: 0.07 }));
    g.add(kit.box(0.27, 0.05, 0.11, mat.dark, { x: -0.2, y: 0.625, z: 0.07 }));
    g.add(capRod(0.012, 0.16, mat.dark, { axis: 'x', x: -0.2, y: 0.675, z: 0.07 }));
    g.add(kit.screen(0.16, 0.09, 'ecg', { x: -0.2, y: 0.54, z: 0.122, seed: 95 }));
    g.add(kit.cyl(0.034, 0.02, mat.orange, { axis: 'z', x: -0.2, y: 0.4, z: 0.126, seg: 16 }));
    g.add(kit.led('green', { x: -0.3, y: 0.44, z: 0.122 }));
    g.add(tag('AED', 0.12, 0.05, '#2f8f4e', '#ffffff', { x: -0.2, y: 0.34, z: 0.122 }));
    g.add(kit.rbox(0.17, 0.12, 0.012, 0.01, mat.white, { x: 0.18, y: 0.55, z: 0.03 }));                  // elektrot paketi
    g.add(kit.rbox(0.15, 0.1, 0.004, 0.01, mat.skyblue, { x: 0.18, y: 0.55, z: 0.039 }));
    g.add(kit.tube([[-0.06, 0.45, 0.1], [0.0, 0.38, 0.12], [0.12, 0.45, 0.05]], 0.006, mat.black));
    // Solunum Destek Paketi (RSP) + ambu + maske
    g.add(kit.rbox(0.42, 0.3, 0.12, 0.04, C(0x2e3a4d, 0.85), { x: -0.15, y: 0.0, z: 0.07 }));
    g.add(kit.box(0.4, 0.007, 0.004, mat.alu, { x: -0.15, y: 0.07, z: 0.132 }));
    g.add(tag('RSP · SOLUNUM', 0.3, 0.05, '#ffffff', '#1b1d20', { x: -0.15, y: -0.05, z: 0.133 }));
    const bag = sph(0.08, mat.skyblue, { x: 0.26, y: -0.02, z: 0.1, seg: 14, seg2: 10 }); bag.scale.set(1.35, 0.9, 0.9); g.add(bag);
    g.add(kit.cyl(0.032, 0.09, mat.glass, { r2: 0.062, axis: 'z', x: 0.09, y: -0.02, z: 0.1, seg: 14 }));
    g.add(kit.cyl(0.06, 0.04, mat.glass, { r2: 0.05, axis: 'z', x: 0.09, y: -0.02, z: 0.16, seg: 14 }));
    g.add(kit.tube([[0.26, -0.1, 0.1], [0.3, -0.25, 0.13], [0.15, -0.35, 0.1]], 0.012, mat.skyblue));
    g.add(kit.rbox(0.18, 0.1, 0.03, 0.02, mat.white, { x: 0.16, y: -0.38, z: 0.05 }));                 // oksijen arayüz plakası
    g.add(tag('O₂', 0.07, 0.04, '#2f8f4e', '#ffffff', { x: 0.16, y: -0.38, z: 0.067 }));
    g.add(rail(0.5, { y: -0.78, z: 0.02 }));
    ctx.object('aed', g, { view: { pos: [B(5) + 0.25, 0.3, 0.05], look: [B(5), 0.25, -1.0] } });
  }

  // ── Acil durum donanımı: yangın söndürücü + PBA (Unity kapağına yakın, sancak) ──
  {
    const g = ctx.mount('S', -3.7, 0.15, 0.02);
    g.add(kit.fireExt({ x: -0.26, y: -0.1 }));
    g.add(kit.rbox(0.3, 0.36, 0.14, 0.04, mat.orange, { x: 0.16, y: -0.05, z: 0.09 }));
    g.add(tag('PBA', 0.18, 0.06, '#ffffff', '#1b1d20', { x: 0.16, y: -0.05, z: 0.162 }));
    g.add(kit.tube([[0.28, -0.2, 0.12], [0.36, -0.3, 0.14], [0.25, -0.4, 0.1]], 0.014, mat.dark));
    g.add(tag('EMERGENCY · ACİL', 0.5, 0.06, '#b8ff9a', '#143a14', { y: 0.3, z: 0.012, glow: true }));
    ctx.object('destiny-acil', g, { view: { pos: [-3.3, 0.2, 0.0], look: [-3.7, 0.0, 1.0] } });
  }

  // ══ Dekor ════════════════════════════════════════════════════════
  const bagS = ctx.mount('S', B(5), 0.0, 0.03);
  bagS.add(kit.ctb(0.5, 0.4, 0.25, { x: 0.15, y: 0.5, z: 0.13, label: 'CTB 1043' })); bagS.add(kit.ctb(0.42, 0.3, 0.22, { x: -0.1, y: -0.4, z: 0.12, label: 'MEDS' }));
  bagS.add(kit.strap([-0.5, 0.28, 0.02], [0.5, 0.28, 0.02], { mat: mat.blue }));
  const bagP = ctx.mount('P', B(6), 0.1, 0.03);
  bagP.add(kit.ctb(0.46, 0.34, 0.26, { x: -0.1, y: 0.35, z: 0.13, label: 'LAB1P6' })); bagP.add(kit.ctb(0.36, 0.22, 0.24, { x: 0.2, y: -0.1, z: 0.12, label: 'EVA' }));
  bagP.add(kit.strap([-0.5, 0.58, 0.02], [0.5, 0.58, 0.02], { mat: mat.blue }));
  const bagD = ctx.mount('D', B(1), 0.0, 0.03);
  bagD.add(kit.ctb(0.5, 0.42, 0.25, { x: -0.1, y: 0.2, z: 0.13, label: 'FOOD' })); bagD.add(kit.strap([-0.5, -0.2, 0.02], [0.5, -0.2, 0.02], { mat: mat.blue }));
  const bagO = ctx.mount('O', B(6), 0.0, 0.03);
  bagO.add(kit.ctb(0.42, 0.4, 0.22, { x: 0.1, y: 0.1, z: 0.12, label: 'PWD' }));
  for (const [letter, x, t, len] of [['P', B(2), 0.7, 0.5], ['S', B(4), -0.8, 0.5], ['S', B(1), -0.8, 0.5], ['P', B(6), -0.8, 0.5], ['D', B(5), 0.8, 0.5]]) {
    const hg = ctx.mount(letter, x, t, 0.02); hg.add(rail(len, {}));
  }
  const cam = ctx.mount('S', B(5), 0.78, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.3 }));
  const sv = ctx.mount('P', B(2), 0.0, 0.02); sv.add(kit.vent(0.4, 0.14, { x: 0.2, y: -0.15 })); sv.add(kit.velcro({ x: -0.3, y: 0.0 })); sv.add(kit.velcro({ x: -0.22, y: 0.0, yellow: true }));
  const endE = ctx.mountEnd('x+', 0.86, 0, 0.012); endE.add(kit.text('NODE 2 · HARMONY', { h: 0.045, bg: '#f4f2ea' }));
  const endW = ctx.mountEnd('x-', 0.86, 0, 0.012); endW.add(kit.text('NODE 1 · UNITY', { h: 0.045, bg: '#f4f2ea' }));

  // ══ Hemşire modu sahneleri (varsayılan olarak gizli; görev seçilince görünür) ═════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  const V = (a, b, c) => new THREE.Vector3(a, b, c);
  const wp = (obj, p) => { obj.updateWorldMatrix(true, false); return obj.localToWorld(V(...p)).toArray(); };
  // figürü, belirtilen el(ler) hedef noktaya gelecek şekilde öteler ('L' | 'R' | 'LR' = iki elin ortası)
  const moveHand = (fig, which, target) => {
    fig.position.set(0, 0, 0); fig.updateMatrixWorld(true);
    const P = fig.userData.parts, sides = which === 'LR' ? ['elL', 'elR'] : [which === 'L' ? 'elL' : 'elR'];
    const pts = sides.map((k) => V(...wp(P[k], [0, -0.33, 0])));
    const c = pts.reduce((a, b) => a.add(b), V(0, 0, 0)).multiplyScalar(1 / pts.length);
    fig.position.set(target[0] - c.x, target[1] - c.y, target[2] - c.z); fig.updateMatrixWorld(true);
    return fig;
  };
  const SKIN = { patient: { shirt: 0xd9d4c6, pants: 0x27324a, skin: 0xb9825c, hair: 0x1c1612 }, crew2: { shirt: 0x2f5d9b, pants: 0xb7a47f, skin: 0xe0b48f, hair: 0x7a5a3a }, crew3: { shirt: 0xb9432f, pants: 0x27324a, skin: 0x8d5a3b, hair: 0x15110e } };
  // hasta: CMRS üzerinde sırtüstü; pelvis (-1,1, -0,885, 0), başı +x (Harmony) yönünde
  const PAT = [-1.1, -0.885, 0];
  const lyingPatient = (pose) => { const f = kit.figure({ pose, ...SKIN.patient, name: 'patient' }); kit.aim(f, [0, 1, 0], [1, 0, 0]); f.position.set(...PAT); return f; };
  const strapOver = (g, x, wid, top) => g.add(kit.tube([[x, -0.995, -wid], [x, top + 0.1, -wid * 0.6], [x, top, -wid * 0.3], [x, top, wid * 0.3], [x, top + 0.1, wid * 0.6], [x, -0.995, wid]], 0.02, mat.blue, { seg: 24 }));

  // 1) KPR: CMRS üzerindeki hasta, ters duran (el-stand) kurtarıcı, başucunda AED'li ikinci mürettebat
  {
    const g = new THREE.Group();
    const pat = new THREE.Group(); pat.userData.dynamic = true;
    const patient = lyingPatient('lie'); pat.add(patient); g.add(pat);
    strapOver(g, -1.0, 0.27, -0.79); strapOver(g, -1.45, 0.28, -0.805);
    // kurtarıcı: ayaklar tavana dayalı, kollar düz, ellerin altında sternum
    const HS = { spine: 0, head: [-0.3, 0], sh: [[3.0, -0.25, 0], [3.0, -0.25, 0]], el: [0.08, 0.08], hip: [[0.5, 0.08], [0.1, 0.08]], kn: [1.3, 0.8], foot: [-0.8, -0.7] };
    const resc = new THREE.Group(); resc.userData.dynamic = true;
    const rescuer = kit.figure({ ...NURSE, pose: HS, name: 'rescuer' });
    kit.aim(rescuer, [0, 0, -1], [0.247, -0.969, 0]);
    moveHand(rescuer, 'LR', [-0.69, -0.775, 0]);
    resc.add(rescuer); g.add(resc);
    // ikinci mürettebat: başucunda, sol elinde AED, ayakları zeminde
    const crew = kit.figure({ pose: { spine: 0.25, head: [0.3, 0], sh: [[0.95, 0.15, 0], [0.8, 0.15, 0]], el: [1.2, 1.4], hip: [[1.5, 0.12], [1.5, 0.12]], kn: [1.9, 1.9], foot: [-0.4, -0.4] }, ...SKIN.crew2, name: 'crew' });
    kit.aim(crew, [-1, 0, 0.15], [0, 1, 0]);
    moveHand(crew, 'L', [0.05, -0.12, 0.12]);
    g.add(crew);
    const aedP = new THREE.Group();
    aedP.add(kit.rbox(0.24, 0.2, 0.06, 0.02, C(0xcfd0c8, 0.6)));
    aedP.add(kit.screen(0.14, 0.08, 'ecg', { y: 0.03, z: 0.032, seed: 96 }));
    aedP.add(kit.cyl(0.03, 0.02, mat.orange, { axis: 'z', y: -0.055, z: 0.036, seg: 14 }));
    aedP.position.set(0, -0.34, 0.05); crew.userData.parts.elL.add(aedP);
    // elektrotlar + kablo
    for (const [x, z, r] of [[-0.6, -0.08, 0.3], [-0.8, 0.12, -0.3]]) { g.add(kit.rbox(0.1, 0.12, 0.005, 0.01, mat.white, { x, y: -0.772, z, rx: -Math.PI / 2, ry: 0, rz: r })); }
    g.updateMatrixWorld(true);
    const aedW = wp(aedP, [0, -0.1, 0]);
    g.add(kit.tube([aedW, [-0.1, -0.7, 0.0], [-0.4, -0.76, 0.1], [-0.6, -0.766, -0.08]], 0.005, mat.dark));
    g.add(kit.tube([[-0.4, -0.76, 0.1], [-0.6, -0.775, 0.16], [-0.8, -0.776, 0.12]], 0.005, mat.dark));
    // tavana dayalı ayaklar için kaydırmaz ped
    g.add(kit.box(0.5, 0.012, 0.3, mat.rubber, { x: -1.16, y: 1.062, z: -0.14 }));
    const f = 110 / 60;
    ctx.scene('kpr', g, {
      view: { pos: [0.1, 0.25, 0.95], look: [-0.8, -0.45, 0.0] },
      tick: (t) => {
        const k = 0.5 - 0.5 * Math.cos(2 * Math.PI * f * t);
        resc.position.set(0.247 * 0.045 * k, -0.969 * 0.045 * k, 0);
        patient.userData.parts.torso.scale.z = 1 - 0.26 * k;
      },
    });
  }

  // 2) Damar yolu: sol koluna damar yolu açılan hasta, duvara sabitli basınçlı infüzyon manşonu
  {
    const g = new THREE.Group();
    const pose = { ...POSES_LIE(), sh: [[0.05, 1.0, 0], [0, 0.12, 0]], el: [0.22, 0.1] };
    const patient = lyingPatient(pose); g.add(patient);
    strapOver(g, -1.0, 0.27, -0.79); strapOver(g, -1.45, 0.28, -0.805);
    g.updateMatrixWorld(true);
    const P = patient.userData.parts;
    const elbow = wp(P.elL, [0, 0, 0]), wrist = wp(P.elL, [0, -0.3, 0]), site = wp(P.elL, [0, -0.14, 0]);
    // kol tahtası
    const mid = [(elbow[0] - 0.12 + wrist[0]) / 2, -0.945, (wrist[2] + 0.2) / 2 + 0.0];
    const dirx = wrist[0] - (elbow[0] - 0.2), dirz = wrist[2] - 0.205;
    const board = kit.box(0.15, 0.025, Math.hypot(dirx, dirz) + 0.1, mat.skyblue, { x: (wrist[0] + elbow[0]) / 2 - 0.1, y: -0.95, z: (wrist[2] + 0.2) / 2, ry: Math.atan2(dirx, dirz) });
    g.add(board);
    g.add(kit.strap([site[0] + 0.1, -0.93, site[2] - 0.1], [site[0] - 0.1, -0.93, site[2] + 0.1], { mat: mat.blue, r: 0.012 }));
    // kanül + şeffaf flaster
    g.add(kit.rbox(0.07, 0.05, 0.004, 0.01, mat.glass, { x: site[0], y: site[1] + 0.043, z: site[2], rx: -Math.PI / 2 }));
    g.add(kit.cyl(0.007, 0.04, mat.skyblue, { x: site[0] - 0.02, y: site[1] + 0.06, z: site[2] + 0.015, rz: 0.5 }));
    // sancak duvarında basınçlı infüzyon manşonu + serum torbası
    const wall = ctx.mount('S', -1.0, 0.55, 0.02);
    wall.add(kit.rbox(0.17, 0.3, 0.05, 0.02, C(0x2b3f66, 0.9), { z: 0.05 }));              // basınç manşonu (file)
    wall.add(kit.rbox(0.13, 0.23, 0.03, 0.02, mat.glass, { z: 0.085 }));                   // serum torbası
    wall.add(kit.box(0.09, 0.12, 0.004, mat.white, { y: 0.03, z: 0.101 }));
    wall.add(kit.cyl(0.04, 0.012, mat.white, { axis: 'z', x: 0.0, y: -0.04, z: 0.104, seg: 16 }));  // manometre
    wall.add(sph(0.028, mat.black, { x: 0.12, y: -0.08, z: 0.06, seg: 10, seg2: 8 }));         // el pompası
    wall.add(kit.tube([[0.085, -0.08, 0.06], [0.11, -0.1, 0.06]], 0.006, mat.black));
    wall.add(kit.strap([-0.1, 0.17, 0.0], [-0.1, 0.17, 0.09], { mat: mat.velcroBlue, r: 0.01 })); wall.add(kit.strap([0.1, 0.17, 0.0], [0.1, 0.17, 0.09], { mat: mat.velcroBlue, r: 0.01 }));
    g.add(wall);
    wall.updateWorldMatrix(true, false);
    const bagOut = wall.localToWorld(V(0, -0.15, 0.08)).toArray();
    // hemşire: sol kolun üstünde yüzü aşağı süzülür, bir eli kanülde, diğeri hastanın bileğinde
    const nurse = kit.figure({ ...NURSE, pose: { ...kit.POSES.reach, sh: [[0.7, 0.15, 0], [1.35, 0.12, 0]], el: [1.6, 0.45] }, name: 'nurse' });
    kit.aim(nurse, [0, -1, 0], [-1, 0, 0]);
    moveHand(nurse, 'R', [site[0], site[1] + 0.09, site[2]]);
    g.add(nurse);
    g.add(kit.tube([bagOut, [bagOut[0] - 0.02, -0.4, bagOut[2] - 0.02], [site[0] + 0.12, -0.7, site[2] + 0.3], [site[0] + 0.02, site[1] + 0.07, site[2] + 0.02]], 0.006, mat.skyblue, { seg: 30 }));
    ctx.scene('damar-yolu', g, { view: { pos: [-0.05, 0.1, -0.7], look: [-0.9, -0.7, 0.35] } });
  }

  // 3) İlaç yönetimi: iskele duvarındaki paketlerin önünde hemşire; bir paket açık (blister sıraları), tablette envanter
  {
    const g = new THREE.Group();
    const nurse = kit.figure({ ...NURSE, pose: 'hold', name: 'nurse' });
    kit.aim(nurse, [0, 0, -1], [0, 1, 0]);
    moveHand(nurse, 'LR', [B(4) - 0.02, 0.32, -0.7]);
    g.add(nurse);
    const hand = (k, p) => { const a = new THREE.Group(); a.position.set(0, -0.32, 0.045); nurse.userData.parts[k].add(a); a.add(p); return a; };
    // açık ilaç paketi (sağ el): gri tepsi + gümüş blister şeritleri
    const open = new THREE.Group();
    open.add(kit.rbox(0.34, 0.24, 0.03, 0.02, mat.white));
    open.add(kit.decal(0.3, 0.2, (c, W, H) => {
      c.fillStyle = '#d9dde2'; c.fillRect(0, 0, W, H);
      for (let r = 0; r < 4; r++) for (let q = 0; q < 2; q++) {
        const x0 = W * (0.05 + q * 0.48), y0 = H * (0.05 + r * 0.235), w = W * 0.43, h = H * 0.2;
        c.fillStyle = '#b8bec6'; c.fillRect(x0, y0, w, h);
        for (let k = 0; k < 7; k++) { c.fillStyle = k < 5 - (r % 2) ? '#f2f4f6' : '#59616b'; c.beginPath(); c.arc(x0 + w * (0.09 + k * 0.137), y0 + h * 0.5, h * 0.32, 0, 7); c.fill(); }
      }
    }, { z: 0.017 }));
    hand('elR', open);
    // tablet (sol el): stok / envanter listesi
    const tab = new THREE.Group();
    tab.add(kit.rbox(0.24, 0.17, 0.012, 0.01, mat.dark)); tab.add(kit.screen(0.22, 0.15, 'procedure', { z: 0.007, seed: 17 }));
    hand('elL', tab);
    ctx.scene('ilac-yonetimi', g, { view: { pos: [0.15, 0.4, -0.15], look: [-0.55, 0.3, -0.75] } });
  }

  // 4) Sağlık kontrolü ve özel tıbbi görüşme: tansiyon ölçümü + uçuş cerrahıyla görüntülü bağlantı
  {
    const g = new THREE.Group();
    const lap = ctx.mount('P', B(2), 0.22, 0.02);
    lap.add(kit.strap([0, 0, 0], [0, 0.05, 0.2], { mat: mat.dark, r: 0.012 }));
    lap.add(kit.laptop({ y: 0.05, z: 0.28, rx: 0.2, screen: 'video', open: 100, seed: 3 }));
    lap.add(tag('PRIVATE MEDICAL CONFERENCE', 0.46, 0.045, '#1f4e79', '#ffffff', { y: -0.2, z: 0.012 }));
    lap.add(kit.led('green', { x: 0.2, y: -0.12, z: 0.015 }));
    g.add(lap);
    const crew = kit.figure({ pose: { ...POSES_NEUTRAL(), sh: [[0.5, 0.35, 0], [0.9, 1.1, 0]], el: [1.3, 0.5] }, ...SKIN.crew3, name: 'crew' });
    kit.aim(crew, [0.35, 0, -0.94], [0, 1, 0]);
    crew.position.set(B(2) - 0.35, 0.0, -0.12); g.add(crew);
    crew.updateMatrixWorld(true);
    const cuff = kit.cyl(0.06, 0.13, C(0x2b3f66, 0.9), { y: -0.15, seg: 16 }); crew.userData.parts.shR.add(cuff);
    const nurse = kit.figure({ ...NURSE, pose: 'hold', name: 'nurse' });
    kit.aim(nurse, [-0.9, 0, -0.3], [0, 1, 0]);
    moveHand(nurse, 'R', wp(crew.userData.parts.shR, [0, -0.2, 0]));
    g.add(nurse);
    nurse.updateMatrixWorld(true);
    const mon = new THREE.Group();
    mon.add(kit.rbox(0.16, 0.1, 0.03, 0.01, mat.dark)); mon.add(kit.screen(0.12, 0.06, 'data', { z: 0.017, seed: 23 }));
    const hm = new THREE.Group(); hm.position.set(0, -0.32, 0.04); nurse.userData.parts.elL.add(hm); hm.add(mon);
    g.updateMatrixWorld(true);
    g.add(kit.tube([wp(crew.userData.parts.shR, [0, -0.15, 0.06]), wp(crew.userData.parts.shR, [-0.06, -0.3, 0.2]), wp(hm, [0, 0, 0.02])], 0.007, mat.black, { seg: 16 }));
    ctx.scene('saglik-kontrol', g, { view: { pos: [0.45, 0.7, 0.75], look: [1.6, -0.05, -0.35] } });
  }
}
