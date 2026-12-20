// Zarya (FGB): istasyonun ilk parçası; bugün çoğunlukla depo. Dar ve uzun Rus koridoru.
// Yerel çerçeve: +x = ileri (PMA-1 ucu), −x = Zvezda ucu, +y = zenit, +z = sancak. Duvarlar: O (tavan), D (zemin), S (sancak, z+), P (iskele, z−).
// Montaj çerçeveleri: S duvarında X = −x, P duvarında X = +x; O duvarında X = +x, Y = +z; D duvarında X = +x, Y = −z.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const olive = kit.color(0x6b7a45, 0.9);
  const redGuard = kit.color(0xbf392c, 0.6);
  const bagW = kit.color(0xe8e4d6, 1.0);

  // ── Yardımcı: vidalı kapak paneli ──────────────────────────────────
  const plate = (g, w, h, m = mat.rsPanel) => {
    g.add(kit.rbox(w, h, 0.03, 0.05, m, { z: 0.015 }));
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) g.add(kit.cyl(0.012, 0.012, mat.steel, { axis: 'z', x: sx * (w / 2 - 0.04), y: sy * (h / 2 - 0.04), z: 0.034, seg: 8 }));
  };

  // ── 1) Depo: panel arkası ve bağlı çantalar (sancak duvarı) ───────────
  const depo = ctx.mount('S', -1.9, 0.05, 0.02);
  plate(depo, 1.46, 1.64);
  const bags = [
    [-0.36, 0.56, 0.62, 0.34, 'ЗИП'], [0.38, 0.56, 0.5, 0.34, false],
    [-0.36, 0.14, 0.62, 0.38, false], [0.38, 0.12, 0.5, 0.42, 'ОДЕЖДА'],
    [-0.36, -0.3, 0.62, 0.36, 'ГРУЗ'], [0.38, -0.32, 0.5, 0.36, false],
    [0.0, -0.7, 1.1, 0.26, false],
  ];
  for (const [x, y, w, h, label] of bags) depo.add(kit.ctb(w, h, 0.17, { x, y, z: 0.115, label }));
  for (const y of [0.35, -0.1, -0.5]) depo.add(kit.strap([-0.72, y, 0.205], [0.72, y, 0.205], { mat: mat.dark, r: 0.005 }));
  for (const x of [-0.7, 0.02, 0.7]) depo.add(kit.strap([x, 0.78, 0.205], [x, -0.8, 0.205], { mat: mat.dark, r: 0.005 }));
  depo.add(kit.velcro({ x: 0.66, y: 0.74, z: 0.036 })); depo.add(kit.velcro({ x: -0.66, y: -0.78, z: 0.036, yellow: true }));
  ctx.object('zarya-depo', depo, { view: { pos: [-0.9, 0.1, -0.5], look: [-1.9, 0.05, 0.85] } });

  // ── 2) Su kapları (iskele duvarı) ────────────────────────────────────
  const su = ctx.mount('P', -3.4, 0, 0.02);
  plate(su, 1.5, 1.56);
  su.add(kit.text('ПИТЬЕВАЯ ВОДА', { h: 0.05, y: 0.7, z: 0.04, bg: '#1f4e79', color: '#ffffff' }));
  for (const y of [0.05, -0.5]) su.add(kit.box(1.4, 0.03, 0.2, mat.alu, { y, z: 0.13 }));
  for (const x of [-0.45, 0, 0.45]) {                       // üstte: beyaz esnek su torbaları (acil durum su kapları)
    su.add(kit.rbox(0.36, 0.46, 0.16, 0.05, mat.white, { x, y: 0.295, z: 0.13 }));
    su.add(kit.box(0.34, 0.07, 0.006, mat.blue, { x, y: 0.34, z: 0.213 }));
    su.add(kit.cyl(0.03, 0.06, mat.black, { x, y: 0.55, z: 0.13, seg: 12 }));
    su.add(kit.torus(0.05, 0.007, mat.dark, { x, y: 0.5, z: 0.215 }));
    su.add(kit.strap([x - 0.19, 0.2, 0.22], [x + 0.19, 0.2, 0.22], { mat: mat.blue, r: 0.007 }));
  }
  for (const x of [-0.4, 0.35]) {                           // altta: metal kaplar + vanalar
    su.add(kit.cyl(0.12, 0.5, mat.alu, { axis: 'x', x, y: -0.365, z: 0.13, seg: 20 }));
    su.add(kit.cyl(0.03, 0.06, mat.steel, { axis: 'z', x: x + 0.2, y: -0.365, z: 0.25, seg: 10 }));
    su.add(kit.box(0.05, 0.05, 0.05, mat.blue, { x: x + 0.2, y: -0.365, z: 0.29 }));
  }
  su.add(kit.tube([[-0.2, -0.365, 0.29], [0, -0.25, 0.3], [0.3, -0.25, 0.3], [0.55, -0.365, 0.29]], 0.012, mat.skyblue));
  su.add(kit.led('green', { x: 0.62, y: 0.7, z: 0.04 }));
  ctx.object('zarya-su', su, { view: { pos: [-2.4, 0.1, 0.5], look: [-3.4, 0.0, -0.85] } });

  // ── 3) Modülün tarihçesi ve kumanda panelleri (iskele duvarı) ────────
  const pn = ctx.mount('P', 0.9, 0.05, 0.02);
  pn.add(kit.rbox(1.16, 1.3, 0.05, 0.04, mat.lightgrey, { z: 0.025 }));
  pn.add(kit.text('ФГБ «ЗАРЯ»', { h: 0.06, y: 0.54, z: 0.052, bg: '#1f4e79', color: '#ffffff' }));
  pn.add(kit.box(0.4, 0.26, 0.02, mat.dark, { x: -0.3, y: 0.2, z: 0.06 }));
  pn.add(kit.screen(0.36, 0.22, 'data', { x: -0.3, y: 0.2, z: 0.072, seed: 31 }));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const x = 0.08 + c * 0.1, y = 0.3 - r * 0.1;
    pn.add(kit.box(0.045, 0.055, 0.02, mat.black, { x, y, z: 0.06 }));
    pn.add(kit.cyl(0.008, 0.03, mat.chrome, { axis: 'z', x, y, z: 0.082, seg: 6 }));
    if ((r + c) % 4 === 0) pn.add(kit.box(0.05, 0.03, 0.03, redGuard, { x, y: y + 0.035, z: 0.08 }));
  }
  for (let i = 0; i < 8; i++) pn.add(kit.led(i % 3 === 2 ? 'amber' : 'green', { x: -0.46 + i * 0.065, y: -0.02, z: 0.056 }));
  for (const x of [0.15, 0.3, 0.45]) {
    pn.add(kit.cyl(0.05, 0.02, mat.white, { axis: 'z', x, y: -0.1, z: 0.062, seg: 18 }));
    pn.add(kit.box(0.004, 0.04, 0.004, mat.black, { x, y: -0.1, z: 0.075, rz: x * 6 }));
  }
  pn.add(kit.decal(0.98, 0.26, (g, W, H) => {
    g.fillStyle = '#efe9d6'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#7a2f2a'; g.fillRect(0, 0, W, H * 0.06);
    g.fillStyle = '#1b1d20'; g.textBaseline = 'middle';
    g.font = `700 ${H * 0.2}px sans-serif`; g.fillText('20.11.1998  ПРОТОН-К · БАЙКОНУР', W * 0.04, H * 0.3);
    g.font = `600 ${H * 0.17}px sans-serif`; g.fillText('06.12.1998  ЗАРЯ + UNITY (STS-88)', W * 0.04, H * 0.58);
    g.fillStyle = '#4a4d52'; g.font = `600 ${H * 0.14}px sans-serif`; g.fillText('ПЕРВЫЙ МОДУЛЬ МКС', W * 0.04, H * 0.84);
  }, { y: -0.4, z: 0.056, res: 500 }));
  pn.add(kit.tube([[0.5, 0.6, 0.04], [0.55, 0.78, 0.12], [0.45, 0.9, 0.1]], 0.016, mat.dark));
  pn.add(kit.tube([[0.4, 0.6, 0.04], [0.42, 0.75, 0.09], [0.3, 0.9, 0.08]], 0.012, mat.red));
  ctx.object('zarya-panel', pn, { view: { pos: [-0.1, 0.1, 0.5], look: [0.9, 0.0, -0.85] } });

  // ── 4) Yangın söndürücü ve gaz maskeleri (sancak duvarı) ──────────────
  const fy = ctx.mount('S', 2.5, 0, 0.02);
  plate(fy, 1.0, 1.14);
  fy.add(kit.decal(1.0, 0.07, (g, W, H) => { for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? '#f4f2ea' : '#bf392c'; g.fillRect(i * W / 40, 0, W / 40, H); } }, { y: 0.575, z: 0.03 }));
  fy.add(kit.decal(1.0, 0.07, (g, W, H) => { for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? '#f4f2ea' : '#bf392c'; g.fillRect(i * W / 40, 0, W / 40, H); } }, { y: -0.575, z: 0.03 }));
  fy.add(kit.fireExt({ x: -0.27, y: -0.25, z: 0.03 }));
  fy.add(kit.torus(0.074, 0.01, mat.dark, { axis: 'y', x: -0.27, y: -0.2, z: 0.11 }));
  fy.add(kit.text('ОГНЕТУШИТЕЛЬ', { h: 0.04, x: -0.27, y: 0.42, z: 0.04, bg: '#bf392c', color: '#ffffff' }));
  for (const y of [0.12, -0.28]) {
    fy.add(kit.rbox(0.28, 0.3, 0.12, 0.04, olive, { x: 0.27, y, z: 0.09 }));
    fy.add(kit.box(0.26, 0.1, 0.02, kit.color(0x8a9763, 0.9), { x: 0.27, y: y + 0.1, z: 0.156 }));
    fy.add(kit.torus(0.055, 0.012, mat.black, { x: 0.27, y: y - 0.03, z: 0.152 }));
    fy.add(kit.box(0.05, 0.02, 0.01, mat.alu, { x: 0.27, y: y + 0.02, z: 0.158 }));
  }
  fy.add(kit.text('ПРОТИВОГАЗ', { h: 0.035, x: 0.27, y: 0.42, z: 0.04, bg: '#f4f2ea' }));
  fy.add(kit.box(0.07, 0.07, 0.03, redGuard, { x: 0.27, y: 0.52, z: 0.045 }));
  ctx.object('zarya-yangin', fy, { view: { pos: [3.4, 0.0, -0.5], look: [2.5, 0.0, 0.85] } });

  // ── 5) Temizlik ve mikrop izleme köşesi (sancak duvarı) ───────────────
  const tm = ctx.mount('S', -4.3, 0, 0.02);
  plate(tm, 1.2, 1.2);
  tm.add(kit.vent(0.5, 0.26, { y: 0.4, z: 0.032 }));
  tm.add(kit.rbox(0.34, 0.2, 0.06, 0.02, mat.white, { x: 0, y: 0.4, z: 0.07 }));
  tm.add(kit.box(0.3, 0.012, 0.01, mat.black, { y: 0.4, z: 0.103 }));
  tm.add(kit.rbox(0.22, 0.2, 0.12, 0.03, mat.white, { x: -0.33, y: -0.05, z: 0.09 }));
  tm.add(kit.box(0.2, 0.05, 0.12, mat.blue, { x: -0.33, y: 0.07, z: 0.09 }));
  tm.add(kit.text('САЛФЕТКИ', { h: 0.03, x: -0.33, y: -0.07, z: 0.152, bg: '#ffffff' }));
  tm.add(kit.rbox(0.22, 0.2, 0.12, 0.03, kit.color(0x2d6fb5, 0.7), { x: 0.0, y: -0.05, z: 0.09 }));
  tm.add(kit.text('ПЕРЧАТКИ', { h: 0.03, x: 0.0, y: -0.05, z: 0.152, bg: '#ffffff' }));
  tm.add(kit.rbox(0.34, 0.1, 0.07, 0.02, mat.dark, { x: 0.36, y: -0.05, z: 0.065 }));
  for (let i = 0; i < 5; i++) tm.add(kit.cyl(0.013, 0.1, mat.glass, { x: 0.24 + i * 0.06, y: 0.06, z: 0.065, seg: 8 }));
  tm.add(kit.text('ПРОБЫ', { h: 0.03, x: 0.36, y: -0.16, z: 0.1, bg: '#f4f2ea' }));
  tm.add(kit.ctb(0.5, 0.26, 0.12, { x: 0, y: -0.45, z: 0.09, label: false }));
  tm.add(kit.strap([-0.3, -0.45, 0.16], [0.3, -0.45, 0.16], { mat: mat.dark, r: 0.005 }));
  tm.add(kit.velcro({ x: 0.5, y: 0.55, z: 0.036 })); tm.add(kit.velcro({ x: -0.5, y: 0.55, z: 0.036, yellow: true }));
  ctx.object('zarya-temizlik', tm, { view: { pos: [-3.4, 0.0, -0.5], look: [-4.3, 0.0, 0.85] } });

  // ══ Dekor (tıklanamaz) ═════════════════════════════════════════════
  // tutamaklar
  const rail = (letter, x, t) => { const g = ctx.mount(letter, x, t, 0.0); g.add(kit.handrail(0.8, { mat: mat.alu })); };
  for (const [l, x, t] of [['S', -0.4, -0.55], ['S', 0.9, 0.55], ['S', 4.2, 0.5], ['S', -5.4, 0.3], ['P', -1.4, 0.55], ['P', 2.3, -0.6], ['P', -5.2, 0.4], ['P', 4.6, 0.3]]) rail(l, x, t);
  // ek çantalar (sancak/iskele ve zemin)
  const mini = (letter, x, t, w, h, d, label = false) => { const g = ctx.mount(letter, x, t, 0.02); g.add(kit.ctb(w, h, d, { z: d / 2, label })); g.add(kit.strap([-w * 0.48, 0, d + 0.004], [w * 0.48, 0, d + 0.004], { mat: mat.blue, r: 0.006 })); };
  mini('S', 0.1, 0.0, 0.7, 0.4, 0.2); mini('S', 4.3, -0.2, 0.6, 0.38, 0.2); mini('P', -0.2, 0.2, 0.62, 0.42, 0.18); mini('P', 3.2, -0.3, 0.55, 0.36, 0.2);
  mini('S', -5.2, -0.3, 0.55, 0.4, 0.2); mini('P', -5.0, -0.45, 0.6, 0.36, 0.18);
  mini('D', -3.0, 0.6, 0.5, 0.36, 0.2); mini('D', 1.8, -0.6, 0.6, 0.4, 0.2); mini('D', -1.0, -0.6, 0.5, 0.34, 0.2);
  // tavan: kablo demetleri ve hava kanalı
  ctx.add(kit.tube([[-6.0, 0.9, 0.58], [-3.0, 0.88, 0.62], [0, 0.9, 0.58], [3.0, 0.88, 0.55], [6.0, 0.9, 0.58]], 0.03, mat.dark));
  ctx.add(kit.tube([[-6.0, 0.88, 0.5], [-3.0, 0.86, 0.5], [0, 0.88, 0.5], [3.0, 0.86, 0.5], [6.0, 0.88, 0.5]], 0.014, mat.red));
  ctx.add(kit.tube([[-6.0, 0.9, -0.55], [-2.0, 0.88, -0.55], [2.0, 0.9, -0.55], [6.0, 0.88, -0.55]], 0.07, mat.fabric, { radial: 10 }));
  // havalandırma ızgaraları ve kamera
  const v1 = ctx.mount('P', 5.5, 0.55, 0.0); v1.add(kit.vent(0.4, 0.2));
  const v2 = ctx.mount('S', -2.0 - 3.3, 0.6, 0.0); v2.add(kit.vent(0.4, 0.2));
  const cam = ctx.mount('S', 1.9, 0.62, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.2 }));
  // dizüstü (bağlantı kolunda)
  const pc = ctx.mount('P', 3.5, 0.15, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.05, 0.2], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.05, z: 0.28, rx: 0.5, screen: 'procedure', open: 100 }));
  // cırt cırt şeritleri
  for (const [l, x, t] of [['P', -2.1, 0.1], ['P', 1.6, -0.2], ['S', 3.4, 0.5], ['S', -3.2, 0.0]]) { const g = ctx.mount(l, x, t, 0.0); g.add(kit.velcro({ w: 0.08, h: 0.08 })); }
  // kapak tabelaları (uç perdeleri ve zemin kapağı)
  const eA = ctx.mountEnd('x-', 0.8, 0, 0.012); eA.add(kit.text('К ЗВЕЗДЕ', { h: 0.04, bg: '#f4f2ea' }));
  const eB = ctx.mountEnd('x+', 0.8, 0, 0.012); eB.add(kit.text('К ПМА-1 · UNITY', { h: 0.04, bg: '#f4f2ea' }));
  const dh = ctx.mount('D', 4.7, 0.75, 0.01); dh.add(kit.text('К РАССВЕТУ', { h: 0.04, bg: '#f4f2ea' }));
}
