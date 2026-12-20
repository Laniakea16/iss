// SpaceX Crew Dragon: sade beyaz iç mekân; dört koltuk, üç dokunmatik ekran, yan pencereler, perdeli tuvalet, koltuk altı kargo.
// Yerel çerçeve: +x = istasyondan uzağa (ısı kalkanı ucu), −x = burun ve kapak (PMA-2'ye açılır). +y = yukarı. Duvarlar: O, D, S (+z), P (−z).
// Koltukların sırtı ısı kalkanına (+x) dönüktür; mürettebat burna (kapak + ekranlar) bakar. Koltuklar geriye yaslanmıştır.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const HY = 1.15, HZ = 1.25, X0 = ctx.x0, X1 = ctx.x1;

  // ── Koltuk çerçevesi: sırt ~27° geriye yaslanık. UP = baş yönü, FACE = yüzün baktığı yön ─────────
  const A = 0.47;
  const UP = [Math.sin(A), Math.cos(A), 0], FACE = [-Math.cos(A), Math.sin(A), 0];
  const SX = 0.78, SY = -0.34, SEATZ = [-0.9, -0.3, 0.3, 0.9];

  // ── Dört koltuk (tıklanabilir) ────────────────────────────────────────────────
  const seats = ctx.add(new THREE.Group());
  const mkSeat = (z, n) => {
    const s = new THREE.Group();
    s.add(kit.rbox(0.5, 0.78, 0.07, 0.07, mat.black, { y: 0.28, z: -0.18 }));                 // sırt
    s.add(kit.rbox(0.4, 0.62, 0.045, 0.06, mat.dark, { y: 0.3, z: -0.125 }));                 // sırt minderi
    s.add(kit.rbox(0.26, 0.17, 0.05, 0.05, mat.dark, { y: 0.72, z: -0.12 }));                 // baş desteği
    s.add(kit.box(0.5, 0.07, 0.58, mat.black, { y: -0.18, z: 0.12 }));                        // oturak
    s.add(kit.box(0.4, 0.04, 0.5, mat.dark, { y: -0.135, z: 0.13 }));                         // oturak minderi
    for (const sx of [-1, 1]) {
      s.add(kit.box(0.04, 0.22, 0.3, mat.dark, { x: sx * 0.27, y: 0.1, z: -0.03 }));          // yan destek
      s.add(kit.box(0.04, 0.05, 0.5, mat.grey, { x: sx * 0.12, y: -0.22, z: 0.12 }));         // alt ray
      s.add(kit.box(0.05, 0.5, 0.012, mat.grey, { x: sx * 0.12, y: 0.32, z: -0.095, rz: -sx * 0.06 })); // omuz kayışı (boşta)
      s.add(kit.box(0.05, 0.012, 0.2, mat.grey, { x: sx * 0.2, y: -0.106, z: 0.2 }));         // kasık kayışı (boşta)
    }
    s.add(kit.box(0.07, 0.015, 0.06, mat.alu, { y: -0.108, z: 0.22 }));                        // toka
    s.add(kit.box(0.2, 0.08, 0.05, mat.black, { y: -0.26, z: 0.42 }));                        // bacak desteği
    s.add(kit.text(String(n), { h: 0.045, y: 0.52, z: -0.093, x: 0, bg: null, color: '#e8e6df' }));
    s.position.set(SX, SY, z); kit.aim(s, FACE, UP);
    return s;
  };
  SEATZ.forEach((z, i) => seats.add(mkSeat(z, i + 1)));
  ctx.object('dragon-koltuklar', seats, { view: { pos: [-0.9, 0.4, 0.2], look: [0.85, -0.05, 0.55] } });

  // ── Üç dokunmatik ekran (tıklanabilir): burun perdesinin üst kısmı ────────────────
  const ekr = ctx.add(new THREE.Group());
  const eb = ctx.mountEnd('x-', 0.99, 0, 0.0);   // X = −z, Y = yukarı
  eb.add(kit.rbox(1.92, 0.29, 0.05, 0.04, mat.black, { z: 0.025 }));
  const kinds = ['map', 'data', 'procedure'];
  [-0.62, 0, 0.62].forEach((x, i) => {
    eb.add(kit.rbox(0.6, 0.25, 0.012, 0.02, mat.dark, { x, z: 0.054 }));
    eb.add(kit.screen(0.56, 0.21, kinds[i], { x, z: 0.062, seed: 31 + i }));
  });
  for (const x of [-0.3, 0.3]) eb.add(kit.led('green', { x, y: -0.12, z: 0.054 }));
  ekr.add(eb);
  ctx.object('dragon-ekranlar', ekr, { view: { pos: [0.45, 0.3, 0.0], look: [-1.3, 0.95, -0.45] } });

  // ── Dört yan pencere (tıklanabilir): duvarlar açık uzaya bakar ──────────────────
  const win = ctx.add(new THREE.Group());
  for (const [letter, xs] of [['S', [0.55, 1.0]], ['P', [0.55, 1.0]]]) for (const x of xs) {
    const m = ctx.mount(letter, x, 0.18, 0.0);
    m.add(kit.windowPort(0.3, 0.3, { shape: 'round' }));
    m.add(kit.torus(0.2, 0.012, mat.lightgrey, { z: 0.03 }));
    win.add(m);
  }
  ctx.object('dragon-pencereler', win, { view: { pos: [-0.55, 0.35, 0.2], look: [0.75, 0.15, 1.25] } });

  // ── Tuvalet (tıklanabilir): burna yakın iskele duvarında perdeli bölme ─────────
  const wc = ctx.mount('P', -0.7, 0.4, 0.0);   // X = +x
  wc.add(kit.box(0.7, 0.9, 0.04, mat.panel, { z: 0.02 }));
  for (const s of [-1, 1]) wc.add(kit.box(0.03, 0.9, 0.34, mat.white, { x: s * 0.335, z: 0.17 }));
  wc.add(kit.box(0.7, 0.03, 0.34, mat.white, { y: 0.435, z: 0.17 })); wc.add(kit.box(0.7, 0.03, 0.34, mat.white, { y: -0.435, z: 0.17 }));
  wc.add(kit.cyl(0.085, 0.1, mat.black, { axis: 'z', y: -0.18, z: 0.1, seg: 20 }));              // klozet ağzı
  wc.add(kit.torus(0.095, 0.02, mat.white, { y: -0.18, z: 0.152 }));
  wc.add(kit.cyl(0.02, 0.1, mat.yellow, { r2: 0.04, x: 0.2, y: 0.0, z: 0.13, rx: 1.2 }));        // idrar hunisi
  wc.add(kit.tube([[0.2, -0.05, 0.12], [0.26, -0.2, 0.1], [0.2, -0.35, 0.08]], 0.014, mat.lightgrey));
  wc.add(kit.led('green', { x: -0.22, y: 0.3, z: 0.05 }));
  // perde: sağda toplanmış pileler, solda açık
  for (let i = 0; i < 5; i++) wc.add(kit.box(0.07, 0.84, 0.012, mat.fabric, { x: 0.12 + i * 0.045, z: 0.33 - (i % 2) * 0.03, ry: i % 2 ? 0.7 : -0.7 }));
  wc.add(kit.box(0.72, 0.022, 0.022, mat.alu, { y: 0.43, z: 0.33 }));
  wc.add(kit.text('WC', { h: 0.05, x: 0.2, y: 0.18, z: 0.352, bg: '#1f4e79', color: '#ffffff' }));
  ctx.object('dragon-tuvalet', wc, { view: { pos: [-0.55, 0.45, 0.45], look: [-0.7, 0.4, -1.25] } });

  // ── Kargo (tıklanabilir): koltuk altı çantalar + burun yanında istif ──────────────
  const kar = ctx.add(new THREE.Group());
  const cb = (w, h, d, x, y, z, ry, label) => {
    const b = kit.ctb(w, h, d, { x, y, z, ry, label });
    kar.add(b); return b;
  };
  SEATZ.forEach((z, i) => {
    cb(0.5, 0.28, 0.4, 0.98, -0.93, z, -Math.PI / 2, ['CTB 3011', 'CTB 3012', 'CTB 3013', 'CTB 3014'][i]);
    kar.add(kit.strap([0.76, -0.8, z - 0.25], [0.76, -0.8, z + 0.25], { mat: mat.blue, r: 0.008 }));
  });
  cb(0.5, 0.3, 0.4, -0.55, -0.97, 0.85, -Math.PI / 2, 'RETURN'); cb(0.5, 0.3, 0.4, -0.55, -0.67, 0.85, -Math.PI / 2, 'CTB 3020');
  cb(0.5, 0.3, 0.4, -0.55, -0.97, 0.3, -Math.PI / 2, 'CTB 3021');
  kar.add(kit.strap([-0.34, -0.55, 0.0], [-0.34, -0.55, 1.1], { mat: mat.blue, r: 0.008 }));
  ctx.object('dragon-kargo', kar, { view: { pos: [-0.9, -0.4, 0.0], look: [0.95, -0.85, 0.5] } });

  // ── Acil durum ve tıbbi donanım (tıklanabilir): sancak duvarı ───────────────────
  const em = ctx.mount('S', -0.7, 0.3, 0.0);     // X = −x
  em.add(kit.rbox(0.74, 0.56, 0.04, 0.03, mat.white, { z: 0.02 }));
  em.add(kit.cyl(0.045, 0.06, mat.steel, { axis: 'z', x: -0.2, y: 0.12, z: 0.07, seg: 14 }));    // azot (N₂) portu
  em.add(kit.torus(0.05, 0.01, mat.yellow, { x: -0.2, y: 0.12, z: 0.09 }));
  em.add(kit.cyl(0.026, 0.22, mat.alu, { axis: 'x', x: -0.18, y: -0.08, z: 0.06, seg: 10 }));       // taşınabilir püskürtme ucu
  em.add(kit.cyl(0.012, 0.06, mat.black, { x: -0.1, y: -0.12, z: 0.06, seg: 8 }));
  em.add(kit.tube([[-0.22, 0.1, 0.07], [-0.34, 0.0, 0.1], [-0.3, -0.12, 0.08], [-0.26, -0.08, 0.07]], 0.012, mat.black));
  em.add(kit.rbox(0.28, 0.24, 0.1, 0.03, mat.green, { x: 0.18, y: 0.0, z: 0.09 }));              // tıbbi çanta
  em.add(kit.box(0.2, 0.012, 0.012, mat.white, { x: 0.18, y: 0.07, z: 0.145 }));
  em.add(kit.text('MED', { h: 0.05, x: 0.18, y: -0.02, z: 0.142, bg: '#ffffff' }));
  em.add(kit.text('N₂ FIRE', { h: 0.03, x: -0.2, y: 0.22, z: 0.043, bg: '#e6b422' }));
  em.add(kit.decal(0.6, 0.06, (g, W, H) => { g.fillStyle = '#b8ff9a'; g.fillRect(0, 0, W, H); g.fillStyle = '#143a14'; g.font = `700 ${H * 0.62}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EMERGENCY · ACİL', W / 2, H / 2); }, { y: -0.23, z: 0.043, glow: true }));
  ctx.object('dragon-acil', em, { view: { pos: [0.3, 0.35, 0.3], look: [-0.7, 0.3, 1.25] } });

  // ── Süs: beyaz panel dikişleri, havalandırma, kablolar, kamera, çıkartmalar ───────
  for (const sg of [-1, 1]) {
    const w = ctx.mount(sg > 0 ? 'S' : 'P', 0, 0, 0.0);
    for (const x of [-0.2, 0.2, 0.4, 0.75, 1.15]) w.add(kit.box(0.012, 2.1, 0.008, mat.lightgrey, { x: sg > 0 ? -x : x, z: 0.004 }));
    w.add(kit.vent(0.4, 0.14, { x: sg > 0 ? -0.1 : 0.1, y: -0.55, z: 0.008 }));
    w.add(kit.velcro({ x: 0.4, y: -0.3, z: 0.004 })); w.add(kit.velcro({ x: 0.5, y: -0.3, z: 0.004, yellow: true }));
  }
  const ceil = ctx.mount('O', 0, 0, 0.0);
  ceil.add(kit.vent(0.5, 0.16, { x: 0.2, y: 0.7, z: 0.008 })); ceil.add(kit.vent(0.5, 0.16, { x: 0.2, y: -0.7, z: 0.008 }));
  ceil.add(kit.camera({ x: -0.6, y: 0.0, z: 0.06, s: 0.8 }));
  ceil.add(kit.text('CREW DRAGON', { h: 0.06, x: 0.8, y: 0.0, z: 0.01, bg: '#f4f2ea' }));
  ctx.add(kit.tube([[-1.0, 1.08, -1.05], [-0.4, 1.09, -1.0], [0.4, 1.07, -1.02], [1.2, 1.08, -1.05]], 0.014, mat.black));
  ctx.add(kit.tube([[-1.0, 1.08, 1.05], [-0.4, 1.09, 1.0], [0.4, 1.07, 1.02], [1.2, 1.08, 1.05]], 0.014, mat.grey));
  const fl = ctx.mount('D', 0, 0, 0.0);
  fl.add(kit.box(1.3, 1.9, 0.008, mat.lightgrey, { x: 0.2, z: 0.004 }));
  fl.add(kit.box(2.3, 0.012, 0.008, mat.grey, { z: 0.01 }));

  // ══ Hemşire modu: tıbbi tahliye ══════════════════════════════════════════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  {
    const g = new THREE.Group();
    // Hasta: 2. koltuk (z = −0,3), geriye yaslı; sol kolu hemşireye uzanmış (parmağında nabız oksimetresi)
    const patient = kit.figure({
      pose: { spine: 0.08, head: [0.1, -0.5], sh: [[0.95, 0.2, 0], [0.5, 0.18, 0]], el: [1.25, 1.5], hip: [[1.5, 0.12], [1.5, 0.12]], kn: [1.55, 1.55], foot: [0.1, 0.1] },
      shirt: 0x5b5f66, pants: 0x1d1f24, skin: 0xb98562, hair: 0x1a1512, x: SX, y: SY, z: -0.3,
    });
    kit.aim(patient, FACE, UP); g.add(patient);
    // Mürettebattan biri 1. koltukta oturuyor ve izliyor
    const crew = kit.figure({
      pose: { spine: 0.08, head: [0.05, 0.45], sh: [[0.25, 0.15, 0], [0.25, 0.15, 0]], el: [1.1, 1.1], hip: [[1.5, 0.1], [1.5, 0.1]], kn: [1.55, 1.55], foot: [0.1, 0.1] },
      shirt: 0x2f5d9b, pants: 0xb7a47f, skin: 0xe0b08a, hair: 0x6b4a2b, x: SX, y: SY, z: -0.9,
    });
    kit.aim(crew, FACE, UP); g.add(crew);
    // Hemşire: 3. koltuğun önünde süzülüyor, hastaya dönük (yüz −z), başı tavana. Sağ eli hastanın elinde (kol açıları hedefe göre hesaplandı).
    const nurse = kit.figure({
      ...NURSE,
      pose: { spine: 0.15, head: [0.3, -0.15], sh: [[0.5, 0.2, 0], [1.1, 0.5, 0.4]], el: [1.6, 1.1], hip: [[0.55, 0.14], [0.35, 0.14]], kn: [0.9, 0.7], foot: [0.4, 0.4] },
      skin: 0xd8a27a, hair: 0x2b211b, x: 0.0, y: -0.1, z: 0.45,
    });
    kit.aim(nurse, [0, 0, -1], [0, 1, 0]); g.add(nurse);
    // Kapalı emniyet kemeri: hastanın göğsünde omuz kayışları + kasık kayışı
    const hs = new THREE.Group();
    for (const sx of [-1, 1]) {
      hs.add(kit.box(0.05, 0.5, 0.012, mat.grey, { x: sx * 0.1, y: 0.4, z: 0.12, rz: -sx * 0.18 }));
      hs.add(kit.box(0.05, 0.012, 0.22, mat.grey, { x: sx * 0.18, y: -0.07, z: 0.2 }));
    }
    hs.add(kit.box(0.09, 0.03, 0.05, mat.alu, { y: -0.06, z: 0.2 }));
    hs.position.set(SX, SY, -0.3); kit.aim(hs, FACE, UP); g.add(hs);
    // Parmak nabız oksimetresi (hastanın işaret parmağında) + kablo + küçük monitör (hemşirenin sol elinde)
    const ox = kit.group([kit.box(0.04, 0.022, 0.03, mat.black), kit.led('green', { y: 0.013, x: 0.008, r: 0.006 })], { x: 0.512, y: 0.362, z: -0.015 });
    kit.aim(ox, [0, 0, 1], [-0.52, 0.85, 0.06]); g.add(ox);
    const mon = kit.group([kit.rbox(0.17, 0.11, 0.025, 0.012, mat.dark), kit.screen(0.15, 0.09, 'ecg', { z: 0.014, seed: 8 })], { x: -0.26, y: 0.27, z: 0.0 });
    kit.aim(mon, [-0.55, 0.1, 0.85], [0, 1, 0]); g.add(mon);
    g.add(kit.tube([[0.51, 0.36, -0.015], [0.3, 0.5, 0.1], [0.0, 0.4, 0.05], [-0.24, 0.3, 0.0]], 0.004, mat.black));
    // Açık tıbbi çanta (sahneye özgü): hemşirenin yanında süzülüyor
    const kit0 = kit.group([kit.rbox(0.3, 0.2, 0.08, 0.025, mat.green), kit.box(0.26, 0.012, 0.05, mat.white, { y: 0.04, z: 0.045 }), kit.text('MED', { h: 0.04, y: -0.03, z: 0.042, bg: '#ffffff' })], { x: -0.35, y: -0.62, z: 0.55, ry: 2.8, rx: 0.3 });
    g.add(kit0);
    ctx.scene('tahliye', g, { view: { pos: [-1.2, 0.35, 0.3], look: [0.55, -0.05, 0.15] } });
  }
}
