// Nauka (MLM): Rus çok amaçlı laboratuvar modülü. DİKEY: yerel +x = nadir (Dünya'ya doğru), x = −6,5 (Zvezda kapağı, üst) … +6,5 (Prichal kapağı, alt).
// Duvarlar: F (+y, ileri), A (−y, kıç), S (+z, sancak), P (−z, iskele).  Yan duvarlarda: P'de mount-X = +x, S'de mount-X = −x.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const X0 = ctx.x0, X1 = ctx.x1;
  const olive = kit.color(0x5f6b4a, 0.9);

  // ── Duvar rafları (dolgu): kıç (A, "zemin"), sancak (S), iskele (P) ─────────
  for (const [x, st, sd] of [[-5.5, 'avionics', 1], [-4.3, 'stowage', 2], [-3.1, 'stowage', 3], [-1.9, 'blank', 1], [1.9, 'system', 2], [2.9, 'avionics', 3], [5.8, 'stowage', 1]]) ctx.rack('A', x, { style: st, seed: sd, label: false });
  for (const [x, st, sd] of [[-5.5, 'avionics', 2], [-3.0, 'stowage', 1], [-1.9, 'avionics', 3], [-0.8, 'stowage', 3], [3.5, 'stowage', 2], [4.55, 'avionics', 1], [5.6, 'system', 3]]) ctx.rack('S', x, { style: st, seed: sd, label: false });
  for (const [x, st, sd] of [[-5.5, 'stowage', 3], [-2.9, 'avionics', 2], [-0.3, 'stowage', 2], [2.0, 'avionics', 1], [3.0, 'stowage', 1], [5.6, 'system', 2]]) ctx.rack('P', x, { style: st, seed: sd, label: false });

  // ══ 1) Üçüncü Rus mürettebat kabini (kayuta) — iskele duvarı ═══════════════
  {
    const k = ctx.mount('P', -4.3, 0, 0);
    const W = 0.98, H = 1.9, D = 0.55;
    k.add(kit.box(0.04, H, D, mat.rsPanel, { x: -W / 2, z: D / 2 })); k.add(kit.box(0.04, H, D, mat.rsPanel, { x: W / 2, z: D / 2 }));
    k.add(kit.box(W, 0.04, D, mat.rsPanel, { y: H / 2, z: D / 2 })); k.add(kit.box(W, 0.04, D, mat.rsPanel, { y: -H / 2, z: D / 2 }));
    k.add(kit.box(W - 0.04, H - 0.04, 0.02, mat.cream, { z: 0.012 }));                          // polietilen yan kaplama
    // ön çerçeve: açık kapı boşluğu (sağda), solda toplanmış perde
    k.add(kit.box(W, 0.12, 0.03, mat.rsPanel, { y: 0.89, z: D })); k.add(kit.box(W, 0.12, 0.03, mat.rsPanel, { y: -0.89, z: D }));
    k.add(kit.box(0.1, H, 0.03, mat.rsPanel, { x: 0.44, z: D }));
    for (let i = 0; i < 4; i++) k.add(kit.box(0.1, 1.64, 0.014, mat.fabric, { x: -0.43 + i * 0.07, z: D - 0.01 + (i % 2) * 0.03, ry: i % 2 ? 0.8 : -0.8 }));
    k.add(kit.box(0.5, 0.02, 0.03, mat.alu, { x: -0.18, y: 0.83, z: D - 0.01 }));
    // içeride: uyku tulumu, ekran, fotoğraflar, lamba, cırt cırt
    k.add(kit.capsule(0.17, 1.0, kit.color(0x3d5a80, 0.95), { axis: 'y', x: 0.1, y: -0.05, z: 0.24 }));
    k.add(kit.strap([-0.08, 0.35, 0.12], [-0.08, 0.35, 0.4], { r: 0.012, mat: mat.dark })); k.add(kit.strap([-0.08, -0.35, 0.12], [-0.08, -0.35, 0.4], { r: 0.012, mat: mat.dark }));
    k.add(kit.screen(0.2, 0.14, 'text', { x: 0.28, y: 0.58, z: 0.03, seed: 4 }));
    for (const [x, y, c] of [[0.1, 0.72, 0xc9b27a], [0.24, 0.8, 0x7aa0c9]]) k.add(kit.box(0.1, 0.08, 0.004, kit.color(c, 0.8), { x, y, z: 0.03 }));
    k.add(kit.lightFixture(0.3, { x: 0.05, y: 0.9, z: 0.28, rx: Math.PI / 2 }));
    k.add(kit.velcro({ x: -0.2, y: 0.5, z: 0.03 })); k.add(kit.velcro({ x: -0.2, y: 0.38, z: 0.03, yellow: true }));
    k.add(kit.vent(0.22, 0.08, { x: -0.22, y: -0.89, z: D + 0.02 }));
    k.add(kit.text('КАЮТА', { h: 0.05, x: 0.1, y: 0.89, z: D + 0.02, bg: '#f4f2ea' }));
    k.add(kit.handrail(0.4, { x: 0.65, y: 0.3, z: 0.0, rz: Math.PI / 2 }));
    ctx.object('nauka-kayuta', k, { view: { pos: [-2.4, 0.25, 0.0], look: [-4.3, -0.05, -1.0] } });
  }

  // ══ 2) İkinci Rus tuvaleti (АСУ) — sancak duvarı ═════════════════════════════
  {
    const a = ctx.mount('S', -4.2, 0, 0);
    const D = 0.55;
    a.add(kit.rackFront({ w: 1.02, h: 1.88, style: 'blank', seed: 2 }));
    for (const s of [-1, 1]) a.add(kit.box(0.025, 1.9, D, mat.rsPanel, { x: s * 0.515, z: D / 2 }));
    a.add(kit.box(1.05, 0.025, D, mat.rsPanel, { y: 0.95, z: D / 2 })); a.add(kit.box(1.05, 0.025, D, mat.rsPanel, { y: -0.95, z: D / 2 }));
    a.add(kit.lightFixture(0.4, { y: 0.92, z: 0.28, rx: Math.PI / 2 }));
    for (let i = 0; i < 3; i++) a.add(kit.box(0.14, 1.8, 0.012, mat.fabric, { x: 0.44 - i * 0.045, z: D + 0.02 - (i % 2) * 0.02, ry: i % 2 ? 0.9 : -0.9 }));
    a.add(kit.box(1.05, 0.03, 0.03, mat.alu, { y: 0.93, z: D + 0.02 }));
    a.add(kit.cyl(0.15, 0.36, mat.lightgrey, { y: -0.68, z: 0.3, seg: 24 }));                    // klozet gövdesi
    a.add(kit.torus(0.1, 0.032, mat.white, { y: -0.49, z: 0.3, axis: 'y' }));                    // oturak
    a.add(kit.cyl(0.062, 0.02, mat.black, { y: -0.49, z: 0.3 }));                                // dar açıklık
    a.add(kit.cyl(0.13, 0.02, mat.white, { y: -0.34, z: 0.14, rx: -1.1, seg: 24 }));              // açık kapak
    for (const s of [-1, 1]) a.add(kit.capsule(0.017, 0.2, mat.alu, { axis: 'z', x: s * 0.2, y: -0.4, z: 0.32 })); // uyluk tutucular
    a.add(kit.handrail(0.5, { y: -0.9, z: 0.45, rx: -Math.PI / 2, mat: mat.alu }));              // ayak tutamağı
    a.add(kit.box(0.4, 0.28, 0.05, mat.grey, { x: -0.25, y: 0.4, z: 0.04 }));                    // kumanda paneli
    for (let i = 0; i < 4; i++) a.add(kit.box(0.03, 0.045, 0.02, mat.black, { x: -0.38 + i * 0.08, y: 0.34, z: 0.07 }));
    a.add(kit.led('green', { x: -0.37, y: 0.47, z: 0.067 })); a.add(kit.led('green', { x: -0.28, y: 0.47, z: 0.067 })); a.add(kit.led('amber', { x: -0.19, y: 0.47, z: 0.067 }));
    a.add(kit.text('АСУ', { h: 0.032, x: -0.05, y: 0.47, z: 0.067, bg: null, color: '#ffffff' }));
    a.add(kit.tube([[0.3, 0.2, 0.03], [0.38, 0.0, 0.14], [0.35, -0.2, 0.24], [0.3, -0.32, 0.28]], 0.02, mat.lightgrey)); // idrar hortumu
    a.add(kit.cyl(0.018, 0.1, mat.yellow, { r2: 0.044, x: 0.3, y: -0.3, z: 0.29, rx: 2.6 }));       // idrar hunisi
    a.add(kit.cyl(0.1, 0.28, mat.alu, { x: 0.33, y: -0.72, z: 0.14 }));                          // katı atık kabı
    a.add(kit.vent(0.3, 0.1, { x: 0.12, y: 0.62, z: 0.015 }));
    a.add(kit.ctb(0.24, 0.15, 0.1, { x: 0.28, y: 0.68, z: 0.06, label: 'САЛФЕТКИ' }));
    a.add(kit.text('ТУАЛЕТ', { h: 0.042, y: 0.985, z: D + 0.02, bg: '#f4f2ea' }));
    ctx.object('nauka-asu', a, { view: { pos: [-3.7, 0.12, -0.4], look: [-4.2, -0.15, 1.0] } });
  }

  // ══ 3) Büyük lumboz (Ø ≈ 426 mm) — kıç duvarı (A) ═══════════════════════════
  {
    const w = ctx.mount('A', 4.3, 0, 0);
    w.add(kit.porthole(0.213));
    w.add(kit.mesh(new THREE.RingGeometry(0.236, 0.42, 40), mat.rsPanel, { z: 0.006 }));          // pencere çevresi levha
    w.add(kit.torus(0.43, 0.014, mat.grey, { z: 0.012, seg: 40 }));
    w.add(kit.torus(0.27, 0.02, mat.steel, { z: 0.03, seg: 40 }));
    for (let i = 0; i < 12; i++) { const an = (i / 12) * Math.PI * 2; w.add(kit.cyl(0.012, 0.014, mat.steel, { axis: 'z', x: Math.cos(an) * 0.34, y: Math.sin(an) * 0.34, z: 0.016, seg: 6 })); }
    // yerinde asılı koruyucu kapak (kullanılmadığında kapatılan), menteşe kolu
    w.add(kit.cyl(0.24, 0.03, mat.alu, { axis: 'z', x: 0.74, y: 0.0, z: 0.05, seg: 28 }));
    w.add(kit.torus(0.1, 0.012, mat.steel, { x: 0.74, y: 0.0, z: 0.075 })); w.add(kit.box(0.3, 0.025, 0.02, mat.steel, { x: 0.52, y: 0.0, z: 0.05 }));
    w.add(kit.box(0.025, 0.2, 0.025, mat.steel, { x: 0.74, y: 0.0, z: 0.078 }));
    // fotoğraf makinesi desteği ve kayış
    w.add(kit.strap([-0.62, 0.0, 0.02], [-0.62, 0.0, 0.14], { r: 0.012, mat: mat.dark })); w.add(kit.camera({ x: -0.62, z: 0.18, rx: -0.3, y: 0.06 }));
    w.add(kit.text('ИЛЛЮМИНАТОР\nØ 426 мм', { h: 0.034, y: 0.58, z: 0.02, bg: '#f4f2ea' }));
    w.add(kit.handrail(0.5, { y: -0.55, z: 0.0, mat: mat.alu }));
    ctx.object('nauka-pencere', w, { view: { pos: [3.3, 0.1, 0.45], look: [4.3, -1.05, 0.0] } });
  }

  // ══ 4) ERA kumanda istasyonu — iskele duvarı ═════════════════════════════════
  {
    const e = ctx.mount('P', 4.4, 0, 0);
    e.add(kit.rackFront({ w: 1.02, h: 1.88, style: 'blank', seed: 3 }));
    e.add(kit.box(0.96, 0.46, 0.36, mat.lightgrey, { y: -0.45, z: 0.18 }));                       // masa altı dolap
    e.add(kit.box(0.98, 0.03, 0.42, mat.dark, { y: -0.2, z: 0.21 }));                              // çalışma tablası
    e.add(kit.box(0.96, 0.62, 0.05, mat.dark, { y: 0.17, z: 0.03 }));                              // ekran panosu
    e.add(kit.screen(0.4, 0.26, 'video', { x: -0.23, y: 0.19, z: 0.06, seed: 3 }));
    e.add(kit.screen(0.36, 0.26, (g, W, H) => {                                                    // ERA kolu şeması
      g.fillStyle = '#0b1a2e'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#35516e'; g.fillRect(0, H * 0.78, W, H * 0.22);
      g.strokeStyle = '#4cc9f0'; g.lineWidth = W * 0.03; g.lineCap = 'round'; g.lineJoin = 'round';
      const pts = [[0.1, 0.78], [0.2, 0.55], [0.46, 0.5], [0.68, 0.28], [0.9, 0.22]];
      g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(W * x, H * y) : g.moveTo(W * x, H * y))); g.stroke();
      g.fillStyle = '#ffd166'; for (const [x, y] of pts) { g.beginPath(); g.arc(W * x, H * y, W * 0.035, 0, 7); g.fill(); }
      g.fillStyle = '#dfe9f3'; g.fillRect(W * 0.05, H * 0.06, W * 0.4, H * 0.07);
    }, { x: 0.23, y: 0.19, z: 0.06 }));
    for (const [x, c] of [[-0.18, 'green'], [-0.12, 'green'], [0.34, 'amber']]) e.add(kit.led(c, { x, y: -0.12, z: 0.06 }));
    // iki el kumandası (öteleme / dönme) ve klavye
    for (const x of [-0.16, 0.12]) { e.add(kit.cyl(0.045, 0.03, mat.black, { x, y: -0.175, z: 0.27 })); e.add(kit.cyl(0.013, 0.1, mat.steel, { x, y: -0.11, z: 0.27 })); e.add(kit.sphere(0.03, mat.black, { x, y: -0.045, z: 0.27, seg: 10 })); }
    e.add(kit.box(0.34, 0.012, 0.12, mat.black, { x: -0.04, y: -0.18, z: 0.4 }));
    e.add(kit.cyl(0.028, 0.025, mat.red, { x: 0.38, y: -0.17, z: 0.34 }));                           // acil durdurma
    e.add(kit.text('ERA', { h: 0.075, x: -0.3, y: 0.55, z: 0.03, bg: '#1f4e79', color: '#ffffff' }));
    e.add(kit.text('EUROPEAN ROBOTIC ARM', { h: 0.03, x: 0.2, y: 0.55, z: 0.03, bg: '#f4f2ea' }));
    e.add(kit.handrail(0.5, { y: -0.82, z: 0.0, mat: mat.alu }));
    e.add(kit.tube([[0.45, -0.3, 0.3], [0.5, -0.5, 0.2], [0.48, -0.8, 0.12]], 0.012, mat.dark));
    ctx.object('era-konsol', e, { view: { pos: [3.4, 0.2, 0.35], look: [4.4, -0.05, -1.0] } });
  }

  // ══ 5) Eldiven kutusu (Главбокс) — iskele duvarı ═════════════════════════════
  {
    const g = ctx.mount('P', -1.4, 0, 0);
    g.add(kit.rackFront({ w: 1.02, h: 1.88, style: 'blank', seed: 1 }));
    g.add(kit.box(1.0, 0.5, 0.5, mat.lightgrey, { y: -0.55, z: 0.25 }));                          // alt dolap
    for (const s of [-1, 1]) { g.add(kit.box(0.46, 0.4, 0.012, mat.panel, { x: s * 0.24, y: -0.55, z: 0.506 })); g.add(kit.box(0.03, 0.1, 0.03, mat.steel, { x: s * 0.07, y: -0.55, z: 0.525 })); }
    // çalışma haznesi: çerçeve + cam ön
    g.add(kit.box(1.0, 0.04, 0.5, mat.alu, { y: 0.33, z: 0.25 })); g.add(kit.box(1.0, 0.04, 0.5, mat.alu, { y: -0.28, z: 0.25 }));
    for (const s of [-1, 1]) g.add(kit.box(0.04, 0.6, 0.5, mat.alu, { x: s * 0.48, y: 0.025, z: 0.25 }));
    g.add(kit.box(0.92, 0.56, 0.012, mat.glass, { y: 0.025, z: 0.5 }));
    for (const [x, y, w, h] of [[0, 0.31, 1.0, 0.04], [0, -0.26, 1.0, 0.04], [-0.48, 0.025, 0.04, 0.6], [0.48, 0.025, 0.04, 0.6]]) g.add(kit.box(w, h, 0.03, mat.alu, { x, y, z: 0.5 }));
    g.add(kit.lightFixture(0.5, { y: 0.29, z: 0.3, rx: Math.PI / 2 }));
    // eldiven portları ve içeri uzanan eldivenler
    const glove = kit.color(0x6b6f76, 0.8);
    for (const s of [-1, 1]) {
      g.add(kit.torus(0.075, 0.016, mat.steel, { x: s * 0.2, y: -0.1, z: 0.515, seg: 20 }));
      g.add(kit.capsule(0.045, 0.2, glove, { axis: 'z', x: s * 0.2, y: -0.1, z: 0.4 }));
      g.add(kit.sphere(0.052, glove, { x: s * 0.2, y: -0.1, z: 0.27, seg: 10 }));
    }
    // içerideki numune tepsisi, şişeler, petri kapları
    g.add(kit.box(0.5, 0.015, 0.26, mat.steel, { x: 0.0, y: -0.255, z: 0.28 }));
    for (const [x, z] of [[-0.12, 0.25], [-0.04, 0.32], [0.14, 0.24]]) g.add(kit.cyl(0.018, 0.08, mat.glass, { x, y: -0.21, z, seg: 10 }));
    for (const [x, z] of [[0.05, 0.3], [0.2, 0.34]]) g.add(kit.cyl(0.045, 0.012, mat.white, { x, y: -0.245, z }));
    // yan geçiş odası (antechamber), basınç göstergesi
    g.add(kit.cyl(0.1, 0.3, mat.alu, { axis: 'x', x: 0.65, y: 0.0, z: 0.25, seg: 22 }));
    g.add(kit.cyl(0.108, 0.025, mat.steel, { axis: 'x', x: 0.81, y: 0.0, z: 0.25, seg: 22 }));
    g.add(kit.tube([[0.5, 0.2, 0.4], [0.66, 0.2, 0.45], [0.7, 0.15, 0.36]], 0.012, mat.dark));
    // üst kumanda bölümü
    g.add(kit.box(1.0, 0.34, 0.1, mat.grey, { y: 0.58, z: 0.05 }));
    g.add(kit.screen(0.26, 0.16, 'data', { x: -0.28, y: 0.6, z: 0.105, seed: 8 }));
    g.add(kit.decal(0.12, 0.12, (c, W, H) => { c.fillStyle = '#f4f2ea'; c.beginPath(); c.arc(W / 2, H / 2, W * 0.46, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, H / 2, W * 0.46, 0, 7); c.stroke(); c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W * 0.72, H * 0.3); c.stroke(); for (let i = 0; i < 9; i++) { const an = Math.PI * (0.75 + i * 0.19); c.beginPath(); c.moveTo(W / 2 + Math.cos(an) * W * 0.38, H / 2 + Math.sin(an) * W * 0.38); c.lineTo(W / 2 + Math.cos(an) * W * 0.44, H / 2 + Math.sin(an) * W * 0.44); c.stroke(); } }, { x: 0.05, y: 0.6, z: 0.106 }));
    g.add(kit.led('green', { x: 0.25, y: 0.66, z: 0.102 })); g.add(kit.led('green', { x: 0.3, y: 0.66, z: 0.102 })); g.add(kit.led('amber', { x: 0.35, y: 0.66, z: 0.102 }));
    g.add(kit.text('ГЛАВБОКС', { h: 0.05, x: 0.0, y: 0.8, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
    g.add(kit.handrail(0.45, { y: -0.88, z: 0.0, mat: mat.alu }));
    ctx.object('glavboks', g, { view: { pos: [-0.5, 0.25, 0.35], look: [-1.4, 0.0, -1.0] } });
  }

  // ══ 6) İdrardan su geri kazanım sistemi — iskele duvarı ══════════════════════
  {
    const s = ctx.mount('P', 0.8, 0, 0);
    s.add(kit.rackFront({ w: 1.02, h: 1.88, style: 'system', seed: 5 }));
    s.add(kit.text('РЕГЕНЕРАЦИЯ ВОДЫ\nиз урины', { h: 0.042, y: 0.68, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
    s.add(kit.decal(0.1, 0.13, (c, W, H) => { c.fillStyle = '#2f8fd6'; c.beginPath(); c.moveTo(W / 2, H * 0.05); c.bezierCurveTo(W * 0.95, H * 0.55, W * 0.8, H * 0.95, W / 2, H * 0.95); c.bezierCurveTo(W * 0.2, H * 0.95, W * 0.05, H * 0.55, W / 2, H * 0.05); c.fill(); }, { x: 0.38, y: 0.68, z: 0.02, transparent: true }));
    // üç dik kartuş/süzgeç, şeffaf su haznesi, boru bağlantıları
    for (const x of [-0.3, -0.12, 0.06]) { s.add(kit.cyl(0.065, 0.46, mat.alu, { x, y: -0.35, z: 0.1, seg: 20 })); s.add(kit.torus(0.065, 0.012, mat.steel, { x, y: -0.12, z: 0.1, axis: 'y' })); s.add(kit.torus(0.065, 0.012, mat.steel, { x, y: -0.58, z: 0.1, axis: 'y' })); }
    s.add(kit.cyl(0.14, 0.4, mat.glass, { x: 0.3, y: -0.3, z: 0.14, seg: 20 })); s.add(kit.cyl(0.125, 0.22, kit.color(0x5aa9e6, 0.2), { x: 0.3, y: -0.4, z: 0.14, seg: 20 }));
    s.add(kit.box(0.7, 0.2, 0.06, mat.grey, { x: -0.1, y: 0.28, z: 0.04 }));                       // pompa / kumanda bloğu
    s.add(kit.screen(0.22, 0.12, 'data', { x: -0.24, y: 0.3, z: 0.075, seg: 1, seed: 12 }));
    for (const [x, c] of [[0.0, 'green'], [0.06, 'green'], [0.12, 'amber']]) s.add(kit.led(c, { x, y: 0.3, z: 0.075 }));
    s.add(kit.tube([[-0.3, -0.12, 0.1], [-0.3, 0.1, 0.16], [-0.12, 0.17, 0.12]], 0.014, mat.skyblue)); s.add(kit.tube([[0.06, -0.12, 0.1], [0.2, 0.0, 0.18], [0.3, -0.1, 0.16]], 0.014, mat.skyblue));
    s.add(kit.tube([[0.35, -0.5, 0.14], [0.45, -0.7, 0.2], [0.3, -0.85, 0.08]], 0.016, mat.lightgrey));
    s.add(kit.handrail(0.45, { y: -0.9, z: 0.0, mat: mat.alu }));
    ctx.object('nauka-su', s, { view: { pos: [1.8, 0.2, 0.35], look: [0.8, -0.1, -1.0] } });
  }

  // ══ 7) Deney iş istasyonları — sancak duvarı, üç yan yana raf ═══════════════
  {
    const ws = ctx.add(new THREE.Group());
    [[0.2, 'science', 1], [1.25, 'express', 2], [2.3, 'science', 3]].forEach(([x, st, sd], i) => {
      const r = ctx.rack('S', x, { style: st, seed: sd, label: false });
      r.add(kit.text(`РМ-${i + 1}`, { h: 0.04, x: -0.3, y: 0.86, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
      // salınımlı kollu dizüstü ve kablolar
      r.add(kit.tube([[0.42, -0.1, 0.02], [0.46, -0.05, 0.18], [0.3, 0.0, 0.3]], 0.012, mat.dark));
      r.add(kit.strap([0.46, -0.1, 0.05], [0.46, 0.0, 0.2], { r: 0.014, mat: mat.alu }));
      r.add(kit.laptop({ x: 0.18, y: -0.02, z: 0.34, rx: 0.15, screen: ['data', 'timeline', 'procedure'][i], open: 108, seed: i + 5 }));
      r.add(kit.handrail(0.4, { x: -0.1, y: -0.9, z: 0.0, mat: mat.alu }));
      r.add(kit.tube([[-0.4, 0.5, 0.02], [-0.45, 0.3, 0.1], [-0.4, 0.1, 0.03]], 0.01, mat.black));
      ws.add(r);
    });
    ctx.object('nauka-is-istasyonlari', ws, { view: { pos: [-0.9, 0.15, -0.4], look: [1.3, 0.0, 1.0] } });
  }

  // ══ 8) Kargo çantaları (isteğe bağlı) — kıç duvarı ═══════════════════════════
  {
    const c = ctx.mount('A', -0.5, 0, 0.0);
    c.add(kit.ctb(0.5, 0.42, 0.25, { x: -0.3, y: 0.28, z: 0.13, label: 'ПРОГРЕСС' }));
    c.add(kit.ctb(0.5, 0.42, 0.25, { x: 0.28, y: 0.28, z: 0.13, label: false }));
    c.add(kit.ctb(0.5, 0.42, 0.25, { x: -0.3, y: -0.2, z: 0.13, label: false }));
    c.add(kit.ctb(0.42, 0.4, 0.22, { x: 0.3, y: -0.22, z: 0.12, label: 'КТО' }));
    c.add(kit.strap([-0.6, 0.05, 0.02], [0.6, 0.05, 0.02], { mat: mat.blue })); c.add(kit.strap([-0.6, -0.5, 0.02], [0.6, -0.5, 0.02], { mat: mat.blue }));
    ctx.object('nauka-kargo', c, { view: { pos: [-1.9, 0.0, 0.5], look: [-0.5, -1.0, 0.0] } });
  }

  // ── Süs: tavan (F) kabloları, havalandırmalar, tutamaklar, yangın söndürücü ───
  for (const z of [-0.6, 0.6]) {
    ctx.add(kit.tube([[-6.0, 0.97, z], [-3.0, 0.98, z * 0.85], [0.0, 0.97, z], [3.0, 0.98, z * 0.85], [6.0, 0.97, z]], 0.026, mat.dark, { seg: 80 }));
    ctx.add(kit.tube([[-6.0, 0.95, z * 0.9], [-1.0, 0.96, z * 0.95], [4.0, 0.95, z * 0.9]], 0.014, mat.black, { seg: 60 }));
  }
  for (const x of [-5.0, -2.0, 1.0, 3.8, 5.6]) { const f = ctx.mount('F', x, -0.62, 0); f.add(kit.vent(0.3, 0.1, { z: 0.01 })); }
  for (const x of [-3.4, -0.2, 3.0]) { const f = ctx.mount('F', x, 0.62, 0); f.add(kit.handrail(0.6, { z: 0.0, mat: mat.alu })); f.add(kit.velcro({ x: 0.45, z: 0.0 })); }
  const fe = ctx.mount('P', -6.0, -0.4, 0.02); fe.add(kit.fireExt({ y: -0.1 }));
  const endA = ctx.mountEnd('x-', 0.86, 0, 0.012); endA.add(kit.text('ЗВЕЗДА · ZVEZDA', { h: 0.045, bg: '#f4f2ea' }));
  const endB = ctx.mountEnd('x+', 0.86, 0, 0.012); endB.add(kit.text('ПРИЧАЛ · PRICHAL', { h: 0.045, bg: '#f4f2ea' }));
  for (const [e, s] of [['x-', -1], ['x+', 1]]) { const m = ctx.mountEnd(e, 0, 0, 0.015); for (const sy of [-1, 1]) m.add(kit.handrail(0.5, { x: sy * 0.82, y: 0, rz: Math.PI / 2, mat: mat.alu })); }
  void olive; void X0; void X1;
}
