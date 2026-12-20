// Leonardo (PMM, Kalıcı Çok Amaçlı Modül): kargo çantalarıyla dolu depo ve kişisel hijyen köşesi.
// Yerel çerçeve: +x = istasyonun ilerisi (kapalı uç), −x = Tranquility kapağı.  Duvarlar: O (y+), D (y−), S (z+), P (z−).
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const rnd = ctx.rand;
  const S = 'z+', P = 'z-', O = 'y+', D = 'y-';
  const bx = (n) => ctx.bayX(n);

  // ── Yardımcılar ─────────────────────────────────────────────────────
  const bagMats = [mat.fabric, mat.white, mat.cream, mat.beige, kit.color(0xd9dde0, 0.95)];
  // ucuz çanta: kutu gövde + mavi bant (yaklaşık 36 üçgen); etiket isteğe bağlı
  const bag = (w, h, d, o = {}) => {
    const kids = [kit.box(w, h, d, bagMats[Math.floor(rnd() * bagMats.length)]), kit.box(w * 0.98, 0.03, 0.006, mat.blue, { z: d / 2 + 0.002, y: h * 0.28 }), kit.box(0.2 * w, 0.045, 0.01, mat.fabric, { z: d / 2 + 0.006, y: h * 0.28 })];
    if (o.label) kids.push(kit.text(o.label, { h: Math.min(0.035, h * 0.16), z: d / 2 + 0.004, y: -h * 0.12, bg: '#ffffff' }));
    return kit.group(kids, { x: o.x, y: o.y, z: o.z });
  };
  // ucuz tutamak: silindir gövde + iki ayak (yaklaşık 40 üçgen)
  const rail = (len = 0.55, o = {}) => kit.group([kit.cyl(0.016, len - 0.03, mat.blue, { axis: 'x', z: 0.06, seg: 8 }), kit.cyl(0.014, 0.06, mat.alu, { axis: 'z', x: -len / 2 + 0.04, z: 0.03, seg: 6 }), kit.cyl(0.014, 0.06, mat.alu, { axis: 'z', x: len / 2 - 0.04, z: 0.03, seg: 6 })], o);
  /** Raf yüzünü (x: ±0.5, y: ±0.9) kargo transfer çantalarıyla doldurur; yüzeyden en çok ~0,41 m çıkar. */
  function fill(g, { depth = 0.34, labels = {}, y0 = -0.9, y1 = 0.9 } = {}) {
    let y = y0, row = 0;
    while (y < y1 - 0.2) {
      const h = Math.min(0.32 + rnd() * 0.17, y1 - y);
      const yc = y + h / 2, edge = Math.abs(yc) > 0.62;
      const d0 = edge ? 0.22 : 0.2 + rnd() * (depth - 0.2);
      const put = (w, x) => {
        const d = d0 * (0.85 + rnd() * 0.3);
        const o = { x, y: yc, z: d / 2 + 0.02 };
        if (labels[row]) o.label = labels[row];
        g.add(bag(w, h - 0.025, d, o));
      };
      const k = rnd();
      if (k < 0.4) { put(0.45, -0.235); put(0.45, 0.235); } else if (k < 0.7) put(0.94, 0); else { put(0.29, -0.31); put(0.29, 0); put(0.29, 0.31); }
      y += h; row++;
    }
    return g;
  }
  const hrail = (letter, x, len = 1.1) => { const m = ctx.mount(letter, x, 0, 0); m.add(rail(len, { rz: Math.PI / 2 })); };

  // ── Genel depo: bay 1–4 her duvarda ──────────────────────────────────
  fill(ctx.rack(S, 4, { style: 'stowage', seed: 1, label: false }));
  fill(ctx.rack(P, 3, { style: 'stowage', seed: 2, label: false }));
  for (const b of [1, 3, 4]) fill(ctx.rack(O, b, { style: 'stowage', seed: b, label: false }));
  for (const b of [1, 2, 4]) fill(ctx.rack(D, b, { style: 'stowage', seed: b + 1, label: false }));
  { // tavan 2. bölme: aviyonik raf + havalandırma
    const r = ctx.rack(O, 2, { style: 'avionics', seed: 3, label: false });
    r.add(kit.vent(0.5, 0.2, { y: -0.6, z: 0.02 })); r.add(kit.led('green', { x: 0.3, y: 0.7, z: 0.025 })); r.add(kit.led('amber', { x: 0.36, y: 0.7, z: 0.025 }));
  }
  { // zemin 3. bölme: dizüstü ve etiket
    const r = ctx.rack(D, 3, { style: 'blank', seed: 2, label: false });
    r.add(kit.strap([0, -0.05, 0.02], [0, 0.0, 0.2], { mat: mat.dark, r: 0.012 })); r.add(kit.laptop({ y: 0.0, z: 0.26, rx: 0.4, screen: 'text', open: 100 }));
    r.add(rail(0.5, { y: -0.6, z: 0.0 })); r.add(rail(0.5, { y: 0.6, z: 0.0 }));
  }
  for (const x of [-1.05, 0, 1.05]) { hrail(S, x); hrail(P, x); }

  // ── pmm-depo: kargo çantalı depo rafları (yıldız tarafı, 2. ve 3. bölme) ──
  {
    const g = ctx.add(new THREE.Group());
    g.add(fill(ctx.rack(S, 2, { style: 'stowage', seed: 1, label: 'PMM1S2' }), { labels: { 1: 'CTB', 3: 'KARGO' } }));
    g.add(fill(ctx.rack(S, 3, { style: 'stowage', seed: 2, label: 'PMM1S3' }), { labels: { 2: 'CTB' } }));
    ctx.object('pmm-depo', g, { view: { pos: [-0.2, 0.1, -0.45], look: [0.0, 0.1, 1.07] } });
  }

  // ── pmm-yedek: yedek parça rafı (yıldız tarafı, 1. bölme) ─────────────
  {
    const r = ctx.rack(S, 1, { style: 'blank', seed: 3, label: false });
    for (const y of [-0.7, -0.15, 0.4]) { r.add(kit.box(0.98, 0.02, 0.4, mat.steel, { y, z: 0.22 })); r.add(kit.box(0.98, 0.07, 0.015, mat.dark, { y: y + 0.045, z: 0.42 })); }
    // 1. raf: sert kutular
    r.add(kit.box(0.46, 0.22, 0.34, mat.orange, { x: -0.25, y: -0.58, z: 0.23 })); r.add(kit.box(0.46, 0.16, 0.3, mat.yellow, { x: 0.25, y: -0.61, z: 0.22 }));
    for (const [x, y, w] of [[-0.25, -0.58, 0.46], [0.25, -0.61, 0.46]]) for (const s of [-1, 1]) r.add(kit.box(0.05, 0.035, 0.02, mat.steel, { x: x + s * w * 0.3, y: y + 0.02, z: 0.405 }));
    r.add(kit.box(0.2, 0.03, 0.02, mat.black, { x: -0.25, y: -0.5, z: 0.405 }));
    // 2. raf: pompa, hortum kangalı
    r.add(kit.cyl(0.09, 0.34, mat.alu, { axis: 'x', x: -0.25, y: -0.04, z: 0.23 })); r.add(kit.cyl(0.1, 0.05, mat.dark, { axis: 'x', x: -0.4, y: -0.04, z: 0.23 })); r.add(kit.cyl(0.1, 0.05, mat.dark, { axis: 'x', x: -0.1, y: -0.04, z: 0.23 }));
    r.add(kit.cyl(0.025, 0.12, mat.steel, { x: -0.25, y: 0.1, z: 0.23, seg: 10 })); r.add(kit.box(0.1, 0.06, 0.1, mat.blue, { x: -0.25, y: -0.04, z: 0.34 }));
    r.add(kit.torus(0.13, 0.028, mat.black, { x: 0.25, y: 0.1, z: 0.3, seg: 20, seg2: 8 })); r.add(kit.cyl(0.04, 0.06, mat.steel, { axis: 'x', x: 0.38, y: -0.07, z: 0.3, seg: 10 }));
    // 3. raf: filtre kutuları ve elektronik birim
    for (const x of [-0.34, -0.16, 0.02]) { r.add(kit.cyl(0.07, 0.34, mat.white, { x, y: 0.59, z: 0.23, seg: 16 })); r.add(kit.cyl(0.075, 0.04, mat.steel, { x, y: 0.78, z: 0.23, seg: 16 })); r.add(kit.cyl(0.075, 0.04, mat.steel, { x, y: 0.42, z: 0.23, seg: 16 })); }
    r.add(kit.box(0.3, 0.3, 0.3, mat.dark, { x: 0.33, y: 0.57, z: 0.23 })); r.add(kit.led('green', { x: 0.26, y: 0.66, z: 0.385 })); r.add(kit.led('amber', { x: 0.3, y: 0.66, z: 0.385 }));
    for (let i = 0; i < 4; i++) r.add(kit.cyl(0.012, 0.03, mat.gold, { axis: 'z', x: 0.25 + i * 0.05, y: 0.5, z: 0.395, seg: 8 }));
    r.add(kit.text('ORU', { h: 0.03, x: 0.4, y: 0.45, z: 0.4, bg: '#e6b422' }));
    r.add(kit.text('YEDEK PARÇA · SPARES', { h: 0.04, y: -0.86, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
    ctx.object('pmm-yedek', r, { view: { pos: [bx(1) + 0.15, 0.05, -0.4], look: [bx(1), -0.05, 1.07] } });
  }

  // ── pmm-giysi: giysi deposu (iskele tarafı, 2. bölme) ────────────────
  {
    const r = ctx.rack(P, 2, { style: 'stowage', seed: 3, label: false });
    const cols = [[0x2f5d9b, 0x5b5f66, 0xd9d4c6], [0x1fa99b, 0x27324a, 0xb7a47f], [0x5b5f66, 0xb9432f, 0x2f5d9b], [0xd9d4c6, 0x1fa99b, 0x27324a]];
    const names = ['POLO', 'ŞORT', 'EGZERSİZ', 'İÇ ÇAMAŞIRI'];
    for (let row = 0; row < 4; row++) {
      const y = 0.68 - row * 0.45;
      for (const sx of [-1, 1]) {
        const x = sx * 0.245;
        r.add(kit.rbox(0.45, 0.38, 0.24, 0.03, mat.glass, { x, y, z: 0.14 }));                         // şeffaf fermuarlı torba
        for (let k = 0; k < 3; k++) r.add(kit.rbox(0.36, 0.06, 0.2, 0.02, kit.color(cols[row][(k + (sx > 0 ? 1 : 0)) % 3], 0.95), { x, y: y - 0.12 + k * 0.095, z: 0.14 }));
        r.add(kit.box(0.46, 0.012, 0.012, mat.blue, { x, y: y + 0.2, z: 0.265 }));
      }
      r.add(kit.text(names[row], { h: 0.03, x: -0.245, y: y - 0.22, z: 0.262, bg: '#f4f2ea' }));
    }
    ctx.object('pmm-giysi', r, { view: { pos: [bx(2) + 0.1, 0.05, 0.4], look: [bx(2), 0.0, -1.07] } });
  }

  // ── pmm-cop: kargo aracını bekleyen atık torbaları (iskele tarafı, 4. bölme) ─
  {
    const r = ctx.rack(P, 4, { style: 'blank', seed: 1, label: false });
    r.add(kit.ctb(0.92, 0.5, 0.34, { x: 0, y: -0.62, z: 0.19, label: 'ÇÖP · TRASH', mat: kit.color(0xc9ccd0, 0.95) }));
    r.add(kit.ctb(0.5, 0.4, 0.3, { x: -0.22, y: 0.82, z: 0.17, label: false, mat: kit.color(0xc9ccd0, 0.95) }));
    const gm = [kit.color(0x9aa0a8, 0.9), kit.color(0x7b8188, 0.9), kit.color(0xb4b8be, 0.9)];
    const balls = [[-0.22, -0.1, 0.1, 0.14], [0.2, -0.05, 0.1, 0.13], [-0.25, 0.3, 0.09, 0.12], [0.18, 0.4, 0.1, 0.13], [0.0, 0.6, 0.08, 0.11], [0.33, 0.78, 0.08, 0.1]];
    balls.forEach(([x, y, z, rad], i) => {
      const m = gm[i % 3], zc = z + rad * 0.8;
      const b = kit.sphere(rad, m, { x, y, z: zc, seg: 10, seg2: 8 }); b.scale.set(1.12, 0.88, 0.85); b.rotation.z = (i - 2) * 0.5; r.add(b);
      const b2 = kit.sphere(rad * 0.7, m, { x: x + (i % 2 ? 1 : -1) * rad * 0.55, y: y - rad * 0.3, z: zc - rad * 0.1, seg: 8, seg2: 6 }); b2.scale.set(1, 0.85, 0.9); r.add(b2);
      const b3 = kit.sphere(rad * 0.55, m, { x: x - (i % 2 ? 1 : -1) * rad * 0.2, y: y + rad * 0.6, z: zc + rad * 0.2, seg: 8, seg2: 6 }); r.add(b3);
      r.add(kit.cyl(0.016, 0.06, m, { x, y: y + rad * 1.05, z: zc, seg: 6 }));
      r.add(kit.torus(0.022, 0.006, mat.dark, { x, y: y + rad * 0.95, z: zc, axis: 'x', seg: 8, seg2: 4 }));
    });
    r.add(kit.text('KARGO ARACI BEKLİYOR', { h: 0.028, x: 0.0, y: -0.25, z: 0.36, bg: '#e6b422' }));
    ctx.object('pmm-cop', r, { view: { pos: [bx(4) - 0.15, 0.05, 0.4], look: [bx(4), 0.05, -1.07] } });
  }

  // ── hijyen-kosesi: kişisel hijyen köşesi (iskele tarafı, 1. bölme) ─────
  {
    const r = ctx.rack(P, 1, { style: 'blank', seed: 2, label: false });
    r.add(kit.text('HYGIENE · HİJYEN', { h: 0.04, y: 0.86, z: 0.025, bg: '#1f4e79', color: '#ffffff' }));
    // ayna
    r.add(kit.rbox(0.42, 0.52, 0.03, 0.04, mat.alu, { x: 0.2, y: 0.5, z: 0.05 }));
    r.add(kit.decal(0.37, 0.47, (g, W, H) => {
      const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#e2eef4'); gr.addColorStop(0.5, '#a3bccb'); gr.addColorStop(1, '#d3e3ec'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,0.6)'; g.beginPath(); g.moveTo(W * 0.15, 0); g.lineTo(W * 0.38, 0); g.lineTo(W * 0.05, H); g.lineTo(-W * 0.18, H); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(W * 0.55, 0); g.lineTo(W * 0.62, 0); g.lineTo(W * 0.3, H); g.lineTo(W * 0.23, H); g.fill();
    }, { x: 0.2, y: 0.5, z: 0.068, rough: 0.12, metal: 0.4 }));
    // havlular (file cepte, cırtla tutturulmuş)
    r.add(kit.box(0.34, 0.3, 0.02, mat.grey, { x: -0.26, y: 0.52, z: 0.03 }));
    for (const [k, c] of [[0, 0xf2f0ea], [1, 0x8fc1e3], [2, 0xe8e0c8]]) r.add(kit.rbox(0.3, 0.075, 0.2, 0.025, kit.color(c, 1.0), { x: -0.26, y: 0.42 + k * 0.1, z: 0.14 }));
    r.add(kit.strap([-0.43, 0.38, 0.25], [-0.09, 0.38, 0.25], { mat: mat.blue, r: 0.008 })); r.add(kit.strap([-0.43, 0.6, 0.25], [-0.09, 0.6, 0.25], { mat: mat.blue, r: 0.008 }));
    r.add(kit.text('HAVLU', { h: 0.026, x: -0.26, y: 0.28, z: 0.04, bg: '#f4f2ea' }));
    // durulamasız şampuan ve sabun şişeleri
    for (const [x, c, h] of [[-0.35, 0xf2f0ea, 0.24], [-0.24, 0x2c6bb3, 0.2]]) {
      r.add(kit.cyl(0.04, h, kit.color(c, 0.5), { x, y: 0.08, z: 0.09, seg: 14 }));
      r.add(kit.cyl(0.015, 0.05, mat.white, { r2: 0.025, x, y: 0.08 + h / 2 + 0.025, z: 0.09, seg: 10 }));
      r.add(kit.cyl(0.006, 0.04, mat.white, { axis: 'z', x, y: 0.08 + h / 2 + 0.045, z: 0.105, seg: 6 }));
    }
    r.add(kit.strap([-0.45, 0.0, 0.14], [-0.14, 0.0, 0.14], { mat: mat.dark, r: 0.006 }));
    r.add(kit.text('NO-RINSE SHAMPOO', { h: 0.024, x: -0.3, y: -0.1, z: 0.04, bg: '#f4f2ea' }));
    // diş bakım seti
    r.add(kit.rbox(0.28, 0.14, 0.05, 0.03, kit.color(0x2a9d94, 0.8), { x: 0.2, y: 0.02, z: 0.06 }));
    r.add(kit.box(0.26, 0.004, 0.01, mat.white, { x: 0.2, y: 0.02, z: 0.088 }));
    r.add(kit.capsule(0.01, 0.12, mat.white, { axis: 'y', x: 0.13, y: 0.16, z: 0.09 })); r.add(kit.box(0.02, 0.05, 0.015, mat.blue, { x: 0.13, y: 0.24, z: 0.09 }));
    r.add(kit.capsule(0.01, 0.12, mat.white, { axis: 'y', x: 0.2, y: 0.16, z: 0.09 })); r.add(kit.box(0.02, 0.05, 0.015, mat.orange, { x: 0.2, y: 0.24, z: 0.09 }));
    r.add(kit.cyl(0.018, 0.11, mat.white, { r2: 0.012, x: 0.3, y: 0.15, z: 0.08, rz: 0.1, seg: 10 }));
    r.add(kit.text('DİŞ BAKIMI', { h: 0.026, x: 0.2, y: -0.1, z: 0.04, bg: '#f4f2ea' }));
    // ıslak mendil paketleri
    for (const [x, y, c] of [[-0.3, -0.5, 0x8fc1e3], [-0.1, -0.5, 0xf2f0ea], [0.1, -0.5, 0x8fc1e3]]) {
      r.add(kit.box(0.17, 0.22, 0.035, kit.color(c, 0.7), { x, y, z: 0.055 })); r.add(kit.box(0.17, 0.05, 0.04, mat.blue, { x, y: y + 0.09, z: 0.057 }));
    }
    r.add(kit.velcro({ x: 0.3, y: -0.5, z: 0.03, w: 0.16, h: 0.2 }));
    r.add(kit.text('ISLAK MENDİL', { h: 0.026, x: -0.1, y: -0.7, z: 0.04, bg: '#f4f2ea' }));
    r.add(rail(0.5, { x: 0.28, y: -0.72, z: 0.0 })); r.add(kit.rbox(0.34, 0.08, 0.04, 0.03, mat.dark, { x: 0.28, y: -0.82, z: 0.04 }));
    // mahremiyet perdesi: tavan rayı + körüklü, kısmen çekilmiş perde
    r.add(kit.box(1.5, 0.03, 0.03, mat.alu, { x: -0.2, y: 0.9, z: 0.4 }));
    for (const x of [-0.93, -0.6, -0.3, 0.1, 0.5]) r.add(kit.cyl(0.012, 0.1, mat.steel, { axis: 'z', x, y: 0.9, z: 0.35, seg: 8 }));
    const cur = kit.color(0x8fb4cc, 1.0);
    for (let i = 0; i < 9; i++) r.add(kit.box(0.11, 1.78, 0.012, cur, { x: -0.93 + i * 0.05, y: 0.0, z: 0.4 + (i % 2 ? 0.03 : 0), ry: i % 2 ? 0.85 : -0.85 }));
    for (let i = 0; i < 9; i++) r.add(kit.torus(0.014, 0.004, mat.steel, { x: -0.93 + i * 0.05, y: 0.88, z: 0.4, axis: 'x', seg: 8, seg2: 4 }));
    ctx.object('hijyen-kosesi', r, { view: { pos: [bx(1) + 0.25, 0.1, 0.45], look: [bx(1) - 0.2, 0.05, -1.07] } });
  }

  // ── Uçlar: Tranquility kapağı ve kapalı uç (plaket) ───────────────────
  const endA = ctx.mountEnd('x-', 0.93, 0, 0.012); endA.add(kit.text('NODE 3 · TRANQUILITY', { h: 0.04, bg: '#f4f2ea' }));
  for (const s of [-1, 1]) { const h = ctx.mountEnd('x-', 0, s * 0.92, 0.0); h.add(rail(0.7, { rz: Math.PI / 2 })); }
  {
    const e = ctx.mountEnd('x+', 0, 0, 0.0);
    // uç perdesinin alt ve üst kenarlarında kargo çantaları
    for (const sy of [-1, 1]) for (let i = 0; i < 3; i++) e.add(bag(0.6, 0.3, 0.22, { x: -0.65 + i * 0.65, y: sy * 0.88, z: 0.13 }));
    e.add(kit.strap([-1.0, 0.72, 0.26], [1.0, 0.72, 0.26], { mat: mat.blue })); e.add(kit.strap([-1.0, -0.72, 0.26], [1.0, -0.72, 0.26], { mat: mat.blue }));
    const g = ctx.mountEnd('x+', 0.0, 0, 0.0);
    g.add(kit.rbox(0.94, 1.18, 0.03, 0.05, mat.steel, { y: 0, z: 0.02 }));
    g.add(kit.decal(0.86, 0.86, (c, W, H) => {
      c.fillStyle = '#c3a45a'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#3a2c12'; c.fillStyle = '#3a2c12'; c.lineWidth = W * 0.01; c.lineCap = 'round';
      c.beginPath(); c.arc(W / 2, H / 2, W * 0.36, 0, 7); c.stroke();
      c.strokeRect(W * 0.2, H * 0.14, W * 0.6, W * 0.6);
      c.beginPath(); c.arc(W / 2, H * 0.27, W * 0.045, 0, 7); c.fill();                       // baş
      c.beginPath(); c.moveTo(W / 2, H * 0.31); c.lineTo(W / 2, H * 0.52); c.stroke();        // gövde
      for (const a of [0.0, 0.5]) { c.beginPath(); c.moveTo(W * (0.5 - 0.3), H * (0.38 - a * 0.1)); c.lineTo(W / 2, H * 0.35); c.lineTo(W * 0.8, H * (0.38 - a * 0.1)); c.stroke(); }
      c.beginPath(); c.moveTo(W / 2, H * 0.52); c.lineTo(W * 0.4, H * 0.7); c.moveTo(W / 2, H * 0.52); c.lineTo(W * 0.6, H * 0.7); c.stroke();
      c.beginPath(); c.moveTo(W / 2, H * 0.52); c.lineTo(W * 0.34, H * 0.68); c.moveTo(W / 2, H * 0.52); c.lineTo(W * 0.66, H * 0.68); c.stroke();
    }, { y: 0.14, z: 0.04, rough: 0.5, metal: 0.4 }));
    g.add(kit.text('LEONARDO · PMM', { h: 0.06, y: -0.46, z: 0.04, bg: '#1b2d52', color: '#f1efe8' }));
    ctx.object('pmm-leonardo', g, { view: { pos: [1.5, 0.05, 0.1], look: [3.0, 0.0, 0.0] } });
  }

  // ── Acil durum donanımı ve kamera ────────────────────────────────────
  const em = ctx.mount(O, bx(4) + 0.85, -0.2, 0.0); em.add(kit.fireExt({ x: 0, y: 0 }));
  const cam = ctx.mount(S, bx(3), 0.95, 0.0); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.3 }));
  ctx.add(kit.tube([[-2.4, 0.78, 0.88], [-1.2, 0.8, 0.9], [0.3, 0.77, 0.92], [1.6, 0.8, 0.88]], 0.014, mat.dark));

  // ══ Hemşire modu sahnesi ═══════════════════════════════════════════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  {
    const g = new THREE.Group();
    const base = kit.POSES.neutral;
    // astronot: sağ eliyle havluyu yüzüne tutuyor, sol kolunu hemşireye uzatıyor
    const washPose = { ...base, spine: 0.1, head: [0.25, 0], sh: [[0.35, 1.3, 0], [1.4, 0.3, 0]], el: [0.35, 2.2], hip: [[0.55, 0.14], [0.45, 0.14]], kn: [0.85, 0.7], foot: [0.4, 0.4] };
    const crew = kit.figure({ pose: washPose, shirt: 0x5b5f66, pants: 0xb7a47f, skin: 0xc58c63, hair: 0x1c1a19, x: -1.3, y: -0.15, z: -0.62 });
    kit.aim(crew, [0.4, 0, 0.9], [0, 1, 0]); g.add(crew);
    crew.add(kit.group([kit.rbox(0.3, 0.17, 0.03, 0.03, kit.color(0xf2f0ea, 1.0))], { x: -0.08, y: 0.69, z: 0.28, rx: -0.1 }));
    // hemşire: astronotun sol ön koluna bakıyor, ıslak mendil paketini tutuyor
    const holdPose = { ...base, spine: 0.15, head: [0.35, 0.1], sh: [[1.1, 0.2, 0], [1.25, 0.1, 0]], el: [0.9, 0.7], hip: [[0.6, 0.15], [0.5, 0.15]], kn: [0.9, 0.8], foot: [0.45, 0.45] };
    const nurse = kit.figure({ ...NURSE, pose: holdPose, skin: 0xe0b08a, hair: 0x3a2a20, x: -0.25, y: -0.25, z: -0.6 });
    kit.aim(nurse, [-1, 0, 0.1], [0, 1, 0.0]); g.add(nurse);
    const wipes = kit.group([kit.box(0.14, 0.2, 0.03, mat.skyblue), kit.box(0.14, 0.05, 0.035, mat.blue, { y: 0.08 }), kit.text('WIPES', { h: 0.025, z: 0.02, bg: '#f4f2ea' })], { x: -0.45, y: 0.22, z: -0.3, rz: 0.3 }); g.add(wipes);
    ctx.scene('hijyen', g, { view: { pos: [0.9, 0.45, 0.45], look: [-0.8, 0.0, -0.5] } });
  }
}
