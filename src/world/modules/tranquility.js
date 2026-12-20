// Tranquility (Node 3): yaşam destek rafları, tuvaletler (WHC + UWMS), T2 koşu bandı ve ARED direnç egzersiz cihazı.
// Yerel çerçeve: +x = iskele (Bishop ucu), −x = Unity ucu, +y = zenit, +z = ileri.  Duvarlar: F (ileri), A (kıç), O (tavan), D (zemin).
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const B5 = ctx.bayX(5), B4 = ctx.bayX(4), B3 = ctx.bayX(3), RX = ctx.mod.radialX;

  // ── Raflar ──────────────────────────────────────────────────────────
  ctx.rack('O', 5, { style: 'avionics', seed: 1 });
  ctx.rack('O', 4, { style: 'avionics', seed: 2 });
  ctx.rack('O', 3, { style: 'stowage', seed: 1, label: 'NOD3O3' });
  ctx.rack('D', 3, { style: 'blank', seed: 1, label: 'NOD3D3' });
  ctx.rack('A', 3, { style: 'stowage', seed: 2, label: 'NOD3A3' });

  // ── Su Geri Kazanım Sistemi (WRS-1 ve WRS-2) — zemin ─────────────────
  const wrs = ctx.add(new THREE.Group());
  for (const [bay, n] of [[5, 1], [4, 2]]) {
    const r = ctx.rack('D', bay, { style: 'system', seed: n });
    r.add(kit.text(`WRS ${n}`, { h: 0.05, y: 0.62, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
    r.add(kit.box(0.5, 0.2, 0.03, mat.blue, { y: 0.25, z: 0.03 }));
    r.add(kit.cyl(0.035, 0.05, mat.chrome, { axis: 'z', x: -0.3, y: -0.5, z: 0.04 }));
    r.add(kit.cyl(0.035, 0.05, mat.chrome, { axis: 'z', x: -0.18, y: -0.5, z: 0.04 }));
    r.add(kit.led('green', { x: 0.32, y: 0.62, z: 0.022 })); r.add(kit.led('blue', { x: 0.36, y: 0.62, z: 0.022 }));
    wrs.add(r);
  }
  wrs.add(kit.tube([[B5 + 0.3, -1.03, -0.5], [B5 + 0.45, -0.98, -0.2], [B4 - 0.4, -0.98, 0.1], [B4 - 0.25, -1.03, 0.4]], 0.014, mat.skyblue));
  ctx.object('wrs', wrs, { view: { pos: [B4 + 0.9, 0.45, -0.1], look: [(B4 + B5) / 2, -1.0, 0] } });

  // ── Oksijen Üretim Sistemi (OGS) — kıç duvar, 5. bölme ────────────────
  const ogs = ctx.rack('A', 5, { style: 'system', seed: 3 });
  ogs.add(kit.text('OGS', { h: 0.06, y: 0.6, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
  ogs.add(kit.cyl(0.24, 0.07, mat.white, { axis: 'z', y: -0.25, z: 0.04, seg: 32 }));       // hidrojen kubbesi kapağı
  ogs.add(kit.torus(0.24, 0.016, mat.alu, { y: -0.25, z: 0.075 }));
  for (let i = 0; i < 8; i++) ogs.add(kit.cyl(0.012, 0.02, mat.steel, { axis: 'z', x: Math.cos(i * 0.785) * 0.2, y: -0.25 + Math.sin(i * 0.785) * 0.2, z: 0.085, seg: 6 }));
  ogs.add(kit.screen(0.2, 0.12, 'data', { x: -0.22, y: 0.3, z: 0.03, seed: 7 }));
  ogs.add(kit.led('green', { x: 0.1, y: 0.33, z: 0.022 })); ogs.add(kit.led('green', { x: 0.15, y: 0.33, z: 0.022 })); ogs.add(kit.led('amber', { x: 0.2, y: 0.33, z: 0.022 }));
  ogs.add(kit.decal(0.3, 0.07, (g, W, H) => { g.fillStyle = '#e6b422'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; g.font = `700 ${H * 0.6}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H₂ · O₂', W / 2, H / 2); }, { x: 0.2, y: -0.72, z: 0.02 }));
  ctx.object('ogs', ogs);

  // ── Hava Yenileme Sistemi (ARS: CO₂ giderme) — kıç duvar, 4. bölme ────
  const ars = ctx.rack('A', 4, { style: 'system', seed: 4 });
  ars.add(kit.text('ARS · CO₂', { h: 0.055, y: 0.6, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
  for (const x of [-0.2, 0.2]) { ars.add(kit.cyl(0.13, 0.62, mat.alu, { x, y: -0.2, z: 0.1 })); ars.add(kit.torus(0.13, 0.014, mat.steel, { x, y: 0.1, z: 0.1, axis: 'y' })); ars.add(kit.torus(0.13, 0.014, mat.steel, { x, y: -0.5, z: 0.1, axis: 'y' })); }
  ars.add(kit.tube([[-0.2, 0.12, 0.1], [-0.2, 0.26, 0.12], [0.2, 0.26, 0.12], [0.2, 0.12, 0.1]], 0.02, mat.dark));
  ars.add(kit.vent(0.5, 0.16, { y: -0.78, z: 0.02 }));
  ars.add(kit.led('green', { x: 0.3, y: 0.6, z: 0.022 }));
  ctx.object('ars', ars);

  // ── T2 koşu bandı (COLBERT) — ileri duvar, 5. bölme ───────────────────
  const t2 = ctx.mount('F', B5, 0);
  t2.add(kit.rackFront({ w: 1.02, h: 1.88, style: 'blank', seed: 2 }));
  t2.add(kit.rbox(0.92, 1.72, 0.12, 0.05, mat.lightgrey, { z: 0.075 }));
  t2.add(kit.box(0.5, 1.46, 0.02, mat.rubber, { y: -0.05, z: 0.142 }));
  for (let i = 0; i < 13; i++) t2.add(kit.box(0.5, 0.008, 0.004, mat.dark, { y: -0.72 + i * 0.112, z: 0.154 }));
  for (const x of [-0.33, 0.33]) t2.add(kit.box(0.09, 1.56, 0.05, mat.alu, { x, y: -0.05, z: 0.15 }));
  t2.add(kit.box(0.6, 0.15, 0.07, mat.dark, { y: 0.79, z: 0.15 }));
  t2.add(kit.screen(0.22, 0.1, 'data', { x: -0.14, y: 0.79, z: 0.188, seed: 3 }));
  t2.add(kit.led('green', { x: 0.1, y: 0.8, z: 0.188 })); t2.add(kit.led('amber', { x: 0.16, y: 0.8, z: 0.188 }));
  t2.add(kit.box(0.07, 0.035, 0.03, mat.red, { x: 0.24, y: 0.79, z: 0.195 }));                // acil durdurma
  t2.add(kit.handrail(0.6, { x: -0.47, y: 0.1, z: 0.13, rz: Math.PI / 2 })); t2.add(kit.handrail(0.6, { x: 0.47, y: 0.1, z: 0.13, rz: Math.PI / 2 }));
  // koşucuyu banda bastıran koşum takımı: bel kemeri + iki yanda lastik (bungee) kordon
  t2.add(kit.torus(0.15, 0.02, mat.black, { y: -0.1, z: 0.36, axis: 'z' }));                  // bel koşumu (kullanılmadığında bandın önünde asılı)
  for (const s of [-1, 1]) { t2.add(kit.strap([s * 0.3, -0.1, 0.17], [s * 0.15, -0.1, 0.36], { mat: mat.yellow, r: 0.008 })); t2.add(kit.box(0.05, 0.05, 0.04, mat.steel, { x: s * 0.3, y: -0.1, z: 0.18 })); }
  t2.add(kit.text('T2 · COLBERT', { h: 0.038, y: -0.86, z: 0.14, bg: '#f4f2ea' }));
  ctx.object('t2', t2, { view: { pos: [B5 + 1.1, 0.25, -0.6], look: [B5, 0, 0.9] } });
  // egzersiz reçetesini gösteren dizüstü
  const pc = ctx.mount('A', B5 + 0.62, 0.45, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.05, 0.22], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.05, z: 0.3, rx: 0.5, screen: 'ecg', open: 100 }));

  // ── Tuvalet kabinleri: WHC (4. bölme) ve UWMS (3. bölme) — ileri duvar ──
  const stall = (x, id) => {
    const g = ctx.mount('F', x, 0);
    g.add(kit.rackFront({ w: 1.02, h: 1.88, style: 'blank', seed: 3 }));
    for (const s of [-1, 1]) g.add(kit.box(0.025, 1.9, 0.74, mat.white, { x: s * 0.515, z: 0.37 }));
    g.add(kit.box(1.05, 0.025, 0.74, mat.white, { y: 0.95, z: 0.37 })); g.add(kit.box(1.05, 0.025, 0.74, mat.white, { y: -0.95, z: 0.37 }));
    g.add(kit.lightFixture(0.4, { y: 0.92, z: 0.4, rx: Math.PI / 2 }));
    // açık duran körüklü mahremiyet kapısı
    for (let i = 0; i < 3; i++) g.add(kit.box(0.14, 1.8, 0.012, mat.fabric, { x: -0.44 + i * 0.045, z: 0.72 - (i % 2) * 0.02, ry: i % 2 ? 0.9 : -0.9 }));
    g.add(kit.box(1.05, 0.03, 0.03, mat.alu, { y: 0.93, z: 0.735 }));
    g.add(kit.handrail(0.4, { x: 0.3, y: 0.25, z: 0.03, rz: Math.PI / 2 }));
    return g;
  };
  // WHC: Rus ASU tasarımından türeyen tuvalet
  const whc = stall(B4, 'whc');
  whc.add(kit.cyl(0.17, 0.42, mat.lightgrey, { y: -0.72, z: 0.4, seg: 28 }));                 // klozet gövdesi
  whc.add(kit.torus(0.105, 0.035, mat.white, { y: -0.5, z: 0.4, axis: 'y' }));                // oturak
  whc.add(kit.cyl(0.07, 0.02, mat.black, { y: -0.5, z: 0.4 }));                               // dar açıklık (~10 cm)
  whc.add(kit.cyl(0.14, 0.02, mat.white, { y: -0.33, z: 0.22, rx: -1.1, seg: 24 }));           // açık kapak
  for (const s of [-1, 1]) whc.add(kit.capsule(0.018, 0.2, mat.alu, { axis: 'z', x: s * 0.2, y: -0.42, z: 0.42 })); // uyluk tutucular
  whc.add(kit.handrail(0.5, { y: -0.92, z: 0.6, rx: -Math.PI / 2, mat: mat.alu }));            // ayak tutamağı
  whc.add(kit.box(0.46, 0.3, 0.06, mat.grey, { x: -0.2, y: 0.38, z: 0.05 }));                  // kumanda paneli
  for (let i = 0; i < 4; i++) whc.add(kit.box(0.03, 0.05, 0.02, mat.black, { x: -0.36 + i * 0.09, y: 0.33, z: 0.09 }));
  whc.add(kit.led('green', { x: -0.36, y: 0.46, z: 0.082 })); whc.add(kit.led('green', { x: -0.27, y: 0.46, z: 0.082 })); whc.add(kit.led('amber', { x: -0.18, y: 0.46, z: 0.082 }));
  whc.add(kit.text('АСУ', { h: 0.028, x: -0.03, y: 0.46, z: 0.082, bg: null, color: '#ffffff' }));
  whc.add(kit.tube([[0.28, 0.2, 0.04], [0.36, 0.0, 0.18], [0.34, -0.2, 0.3], [0.3, -0.33, 0.36]], 0.022, mat.lightgrey)); // idrar hortumu
  whc.add(kit.cyl(0.02, 0.1, mat.yellow, { r2: 0.045, x: 0.3, y: -0.3, z: 0.37, rx: 2.6 }));    // idrar hunisi
  whc.add(kit.cyl(0.11, 0.3, mat.alu, { x: 0.32, y: -0.74, z: 0.16 }));                        // katı atık kabı (KTO)
  whc.add(kit.ctb(0.26, 0.16, 0.1, { x: 0.3, y: 0.62, z: 0.08, label: 'MENDİL' }));
  whc.add(kit.ctb(0.22, 0.14, 0.1, { x: -0.25, y: 0.72, z: 0.08, label: 'ELDİVEN' }));
  whc.add(kit.text('WHC', { h: 0.05, y: 0.985, z: 0.745, bg: '#1f4e79', color: '#ffffff' }));
  ctx.object('whc', whc, { view: { pos: [B4 - 0.25, 0.1, -0.62], look: [B4 + 0.05, -0.3, 1.0] } });
  // UWMS: titanyumdan, daha küçük yeni nesil tuvalet
  const uw = stall(B3, 'uwms');
  uw.add(kit.rbox(0.4, 0.5, 0.4, 0.05, kit.color(0x9aa0a6, 0.35, 0.85), { y: -0.68, z: 0.34 }));
  uw.add(kit.torus(0.1, 0.03, mat.white, { y: -0.42, z: 0.34, axis: 'y' }));
  uw.add(kit.cyl(0.065, 0.02, mat.black, { y: -0.425, z: 0.34 }));
  uw.add(kit.cyl(0.12, 0.018, kit.color(0x9aa0a6, 0.35, 0.85), { y: -0.28, z: 0.18, rx: -1.2, seg: 24 }));
  uw.add(kit.tube([[0.16, -0.5, 0.42], [0.3, -0.3, 0.44], [0.33, -0.05, 0.3], [0.3, 0.1, 0.12]], 0.018, mat.lightgrey));
  uw.add(kit.cyl(0.018, 0.09, mat.yellow, { r2: 0.04, x: 0.3, y: 0.14, z: 0.1, rx: 0.4 }));
  uw.add(kit.box(0.3, 0.2, 0.05, mat.grey, { x: -0.25, y: 0.3, z: 0.05 })); uw.add(kit.screen(0.12, 0.08, 'data', { x: -0.3, y: 0.31, z: 0.078, seed: 11 }));
  uw.add(kit.led('green', { x: -0.15, y: 0.34, z: 0.078 }));
  uw.add(kit.handrail(0.5, { y: -0.92, z: 0.6, rx: -Math.PI / 2, mat: mat.alu }));
  uw.add(kit.ctb(0.26, 0.16, 0.1, { x: 0.28, y: 0.66, z: 0.08, label: 'HİJYEN' }));
  uw.add(kit.text('UWMS · TOILET', { h: 0.045, y: 0.985, z: 0.745, bg: '#1f4e79', color: '#ffffff' }));
  ctx.object('uwms', uw, { view: { pos: [B3 + 0.3, 0.1, -0.62], look: [B3 - 0.05, -0.3, 1.0] } });

  // ── ARED (Gelişmiş Direnç Egzersiz Cihazı) — tavanda, Cupola'nın yanında ──
  const ar = ctx.mount('O', 0.86, -0.22);   // çerçeve: X = +x (iskele), Y = +z (ileri), Z = aşağı
  for (const [x, y] of [[-0.42, -0.27], [0.42, -0.27], [-0.42, 0.27], [0.42, 0.27]]) ar.add(kit.cyl(0.035, 0.1, mat.rubber, { axis: 'z', x, y, z: 0.05 })); // titreşim yalıtıcılar
  ar.add(kit.rbox(1.0, 0.68, 0.05, 0.04, mat.alu, { z: 0.125 }));
  ar.add(kit.box(0.74, 0.44, 0.02, mat.rubber, { y: -0.08, z: 0.16 }));                        // ayak platformu
  for (const s of [-1, 1]) {
    ar.add(kit.box(0.06, 0.06, 0.86, mat.steel, { x: s * 0.44, y: 0.28, z: 0.58 }));            // dikmeler
    ar.add(kit.cyl(0.1, 0.5, mat.alu, { axis: 'z', x: s * 0.27, y: 0.3, z: 0.47, seg: 24 }));    // vakum silindirleri
    ar.add(kit.cyl(0.103, 0.03, mat.dark, { axis: 'z', x: s * 0.27, y: 0.3, z: 0.22, seg: 24 }));
    ar.add(kit.cyl(0.02, 0.3, mat.chrome, { axis: 'z', x: s * 0.27, y: 0.3, z: 0.86 }));         // piston kolu
    ar.add(kit.cyl(0.13, 0.04, mat.dark, { axis: 'x', x: s * 0.5, y: 0.3, z: 0.3, seg: 24 }));   // volanlar
    ar.add(kit.strap([s * 0.44, 0.28, 1.0], [s * 0.44, -0.2, 1.06], { r: 0.028, mat: mat.steel })); // kaldırma kolları
  }
  ar.add(kit.box(0.94, 0.06, 0.06, mat.steel, { y: 0.28, z: 1.0 }));
  ar.add(kit.cyl(0.017, 1.15, mat.chrome, { axis: 'x', y: -0.2, z: 1.06 }));                   // halter çubuğu
  for (const s of [-1, 1]) ar.add(kit.cyl(0.021, 0.2, mat.rubber, { axis: 'x', x: s * 0.33, y: -0.2, z: 1.06 }));
  ar.add(kit.box(0.2, 0.13, 0.03, mat.dark, { x: 0.25, y: 0.33, z: 1.08 })); ar.add(kit.screen(0.17, 0.1, 'data', { x: 0.25, y: 0.33, z: 1.097, seed: 21 }));
  ar.add(kit.text('ARED', { h: 0.05, x: -0.2, y: 0.33, z: 1.07, bg: '#f4f2ea' }));
  ctx.object('ared', ar, { view: { pos: [2.3, -0.25, -0.1], look: [0.86, 0.55, -0.2] } });

  // ── Acil durum donanımı: yangın söndürücü + taşınabilir solunum cihazı ──
  const em = ctx.mount('A', B3, 0.2, 0.02);
  em.add(kit.fireExt({ x: -0.25, y: -0.1 }));
  em.add(kit.rbox(0.3, 0.36, 0.14, 0.04, mat.orange, { x: 0.18, y: -0.05, z: 0.09 }));
  em.add(kit.text('PBA', { h: 0.05, x: 0.18, y: -0.05, z: 0.165, bg: '#ffffff' }));
  em.add(kit.decal(0.56, 0.08, (g, W, H) => { g.fillStyle = '#b8ff9a'; g.fillRect(0, 0, W, H); g.fillStyle = '#143a14'; g.font = `700 ${H * 0.62}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EMERGENCY · ACİL', W / 2, H / 2); }, { y: 0.3, z: 0.012, glow: true }));
  ctx.object('node3-acil', em);

  // ── Ayrıntılar: çantalar, tutamaklar, kapak tabelaları ────────────────
  const bags = ctx.mount('D', B3, 0, 0.03);
  bags.add(kit.ctb(0.5, 0.42, 0.25, { x: -0.2, y: 0.2, z: 0.13, label: 'CTB 1027' })); bags.add(kit.ctb(0.42, 0.4, 0.22, { x: 0.25, y: -0.25, z: 0.12, label: 'KTO' }));
  bags.add(kit.strap([-0.5, 0.45, 0.02], [0.5, 0.45, 0.02], { mat: mat.blue })); bags.add(kit.strap([-0.5, -0.5, 0.02], [0.5, -0.5, 0.02], { mat: mat.blue }));
  const sign = (letter, txt, x = RX) => { const g = ctx.mount(letter, x, 0, 0.01); const horiz = letter === 'D' || letter === 'O'; g.add(kit.text(txt, { h: 0.045, x: horiz ? 0 : 0, y: 0.82, z: 0.01, bg: '#f4f2ea' })); for (const s of [-1, 1]) g.add(kit.handrail(0.45, { x: s * 0.86, y: 0, rz: Math.PI / 2 })); };
  sign('F', 'PMM · LEONARDO'); sign('A', 'BEAM'); sign('D', 'CUPOLA');
  const endA = ctx.mountEnd('x-', 0.84, 0, 0.012); endA.add(kit.text('NODE 1 · UNITY', { h: 0.045, bg: '#f4f2ea' }));
  const endB = ctx.mountEnd('x+', 0.84, 0, 0.012); endB.add(kit.text('NRAL · BISHOP', { h: 0.045, bg: '#f4f2ea' }));
  const cam = ctx.mount('A', 0.95, 0.72, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.3 }));

  // ══ Hemşire modu sahneleri (varsayılan olarak gizli; görev seçilince görünür) ══
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  // 1) Egzersiz izlemi: ARED'de squat yapan astronot (tavana göre "ayakta") + tabletle izleyen hemşire
  {
    const g = new THREE.Group();
    const lifter = kit.figure({ pose: 'squat', shirt: 0x5b5f66, shorts: true, pants: 0x1d1f24, x: 0.86, y: 0.36, z: -0.60 });
    kit.aim(lifter, [0, 0, 1], [0, -1, 0]);            // yüzü ileri duvara, başı aşağı (ARED tavanda)
    g.add(lifter);
    const nurse = kit.figure({ ...NURSE, pose: 'hold', x: 1.6, y: -0.2, z: -0.74 });
    kit.aim(nurse, [-0.25, 0.4, 0.75], [0, 1, 0]);     // BEAM kapağının önünde, kameraya yarı dönük: tabletten EKG'yi izliyor
    g.add(nurse);
    const tab = kit.group([kit.box(0.24, 0.17, 0.012, mat.dark), kit.screen(0.22, 0.15, 'ecg', { z: 0.007, seed: 5 })], { x: 1.5, y: 0.2, z: -0.44 });
    kit.aim(tab, [0.7, 0.5, 0.2], [-0.3, 1, 0.1]); g.add(tab);
    ctx.scene('egzersiz', g, { view: { pos: [2.35, -0.15, 0.5], look: [0.9, 0.15, -0.5] } });
  }
  // 2) Çevre izlemi: zemindeki su sisteminden örnek alan hemşire + su analiz cihazı
  {
    const g = new THREE.Group();
    const nurse = kit.figure({ ...NURSE, pose: 'reach', x: B4 + 0.75, y: -0.2, z: 0.05 });
    kit.aim(nurse, [-0.35, -1, 0], [-1, 0.35, 0]);     // yüzü zemine, başı Unity yönüne: zemin rafının üstünde süzülüyor
    g.add(nurse);
    const bag = kit.group([kit.rbox(0.1, 0.14, 0.03, 0.02, mat.glass), kit.cyl(0.008, 0.05, mat.white, { y: 0.09 })], { x: B4 - 0.12, y: -0.72, z: 0.1, rx: 0.5 });
    g.add(bag);
    const toca = ctx.mount('A', B4 + 0.62, -0.35, 0.02);
    toca.add(kit.rbox(0.42, 0.3, 0.22, 0.03, mat.lightgrey, { z: 0.11 })); toca.add(kit.screen(0.16, 0.1, 'data', { x: -0.1, y: 0.05, z: 0.222, seed: 9 }));
    toca.add(kit.text('TOCA · SU ANALİZİ', { h: 0.028, y: -0.1, z: 0.222, bg: '#f4f2ea' })); toca.add(kit.led('green', { x: 0.14, y: 0.08, z: 0.222 }));
    g.add(toca);
    ctx.scene('cevre-izlemi', g, { view: { pos: [B5 - 1.05, 0.3, -0.45], look: [B4 + 0.1, -0.55, 0.1] } });
  }
}
