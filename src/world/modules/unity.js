// Unity (Node 1): yemek odası. İskele duvarında mutfak rafı + su dağıtıcısı, sancakta yemek masası ve görev yamaları,
// tavanda yiyecek deposu, zenit/nadir limanlarında kapalı kapaklar.
// Yerel çerçeve: +x = ileri (Destiny ucu), −x = PMA-1 ucu, +y = zenit, +z = sancak.  Duvarlar: O (tavan), D (zemin), S (sancak), P (iskele).
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const B4 = ctx.bayX(4);                       // −1,7: mutfak rafı
  const V = (a) => new THREE.Vector3(...a);
  const rnd = ctx.rand;

  // ── Raflar (süs) ────────────────────────────────────────────────────
  ctx.rack('P', 2.0, { style: 'stowage', seed: 5, label: false });
  ctx.rack('O', 1.7, { style: 'avionics', seed: 2, label: false });
  ctx.rack('D', -1.7, { style: 'stowage', seed: 6, label: false });
  ctx.rack('D', 1.7, { style: 'system', seed: 3, label: false });

  // ── Mutfak rafı (NOD1P4): yemek ısıtıcıları + küçük soğutucular + veri anahtarı ──
  const gal = ctx.rack('P', 4, { style: 'blank', seed: 2, label: 'NOD1P4' });
  for (const sx of [-0.25, 0.25]) {
    gal.add(kit.rbox(0.44, 0.32, 0.12, 0.03, mat.alu, { x: sx, y: 0.68, z: 0.08 }));              // yemek ısıtıcı gövdesi
    gal.add(kit.box(0.34, 0.2, 0.012, mat.black, { x: sx, y: 0.7, z: 0.147 }));                    // kapak
    gal.add(kit.box(0.22, 0.09, 0.004, mat.glass, { x: sx, y: 0.72, z: 0.155 }));
    gal.add(kit.box(0.3, 0.014, 0.02, mat.steel, { x: sx, y: 0.56, z: 0.155 }));                   // kulp
    gal.add(kit.led('amber', { x: sx + 0.17, y: 0.6, z: 0.145 }));
  }
  gal.add(kit.text('FOOD WARMERS', { h: 0.045, y: 0.45, z: 0.02, bg: '#f4f2ea' }));
  for (const sx of [-0.25, 0.25]) {
    gal.add(kit.rbox(0.44, 0.34, 0.14, 0.03, mat.white, { x: sx, y: 0.14, z: 0.09 }));            // küçük soğutucu
    gal.add(kit.rbox(0.4, 0.3, 0.02, 0.02, mat.lightgrey, { x: sx, y: 0.14, z: 0.168 }));
    gal.add(kit.capsule(0.012, 0.16, mat.steel, { x: sx + 0.15, y: 0.14, z: 0.19 }));
    gal.add(kit.screen(0.09, 0.045, 'data', { x: sx - 0.1, y: 0.25, z: 0.18, seed: 4 + (sx > 0 ? 1 : 0) }));
  }
  gal.add(kit.text('COOLERS', { h: 0.04, y: -0.07, z: 0.02, bg: '#f4f2ea' }));
  gal.add(kit.box(0.5, 0.08, 0.04, mat.dark, { y: -0.86, z: 0.04 }));                              // 16 portlu ağ anahtarı
  for (let i = 0; i < 16; i++) gal.add(kit.led(i % 5 === 0 ? 'amber' : 'green', { r: 0.005, x: -0.21 + i * 0.028, y: -0.86, z: 0.062 }));
  gal.add(kit.handrail(0.6, { y: -0.93, z: 0.01, rz: 0 }));
  gal.add(kit.strap([-0.45, 0.4, 0.03], [0.45, 0.4, 0.03], { mat: mat.velcroBlue, r: 0.008 }));
  gal.add(kit.velcro({ x: -0.4, y: 0.88, z: 0.02, yellow: true })); gal.add(kit.velcro({ x: 0.4, y: -0.1, z: 0.02 }));
  ctx.object('galley', gal, { view: { pos: [B4 + 0.25, 0.15, 0.5], look: [B4, 0.0, -1.07] } });

  // ── İçme suyu dağıtıcısı (PWD): mutfak rafının alt bölümünde, ayrı nesne ──
  const pwd = ctx.mount('P', B4, 0, 0);
  pwd.add(kit.rbox(0.56, 0.44, 0.15, 0.03, mat.white, { y: -0.5, z: 0.095 }));
  pwd.add(kit.rbox(0.48, 0.3, 0.02, 0.02, mat.lightgrey, { y: -0.5, z: 0.175 }));
  pwd.add(kit.screen(0.16, 0.07, 'data', { x: -0.12, y: -0.42, z: 0.187, seed: 12 }));
  pwd.add(kit.cyl(0.028, 0.02, mat.red, { axis: 'z', x: 0.06, y: -0.42, z: 0.19 }));              // sıcak su
  pwd.add(kit.cyl(0.028, 0.02, mat.blue, { axis: 'z', x: 0.16, y: -0.42, z: 0.19 }));              // oda sıcaklığı
  pwd.add(kit.text('HOT', { h: 0.02, x: 0.06, y: -0.37, z: 0.19, bg: null, color: '#b02a20' }));
  pwd.add(kit.text('AMB', { h: 0.02, x: 0.16, y: -0.37, z: 0.19, bg: null, color: '#1f4e79' }));
  pwd.add(kit.cyl(0.02, 0.12, mat.steel, { axis: 'z', y: -0.56, z: 0.24 }));                      // dağıtım ucu
  pwd.add(kit.cyl(0.03, 0.03, mat.steel, { axis: 'z', y: -0.56, z: 0.19 }));
  pwd.add(kit.rbox(0.13, 0.2, 0.035, 0.02, mat.lightgrey, { y: -0.67, z: 0.3, rx: 0.15 }));        // içecek torbası
  pwd.add(kit.cyl(0.008, 0.12, mat.white, { y: -0.55, z: 0.3 }));                                // pipet
  pwd.add(kit.tube([[-0.22, -0.58, 0.19], [-0.3, -0.7, 0.26], [-0.18, -0.8, 0.22], [-0.06, -0.76, 0.19]], 0.012, mat.skyblue));
  pwd.add(kit.text('PWD · POTABLE WATER', { h: 0.024, y: -0.65, z: 0.18, bg: '#1f4e79', color: '#ffffff' }));
  ctx.object('pwd', pwd, { view: { pos: [B4 + 0.15, -0.25, 0.1], look: [B4, -0.52, -1.0] } });

  // ── Yemek masası: sancak duvarına menteşeli, karşıda mutfak rafı ───────
  const tb = ctx.mount('S', B4, -0.1, 0);              // çerçeve: X = −x, Y = yukarı, Z = kabine
  tb.add(kit.box(0.95, 0.03, 0.42, mat.white, { y: -0.015, z: 0.22 }));
  tb.add(kit.box(0.97, 0.012, 0.012, mat.alu, { y: 0.002, z: 0.435 }));
  tb.add(kit.box(0.9, 0.06, 0.04, mat.alu, { y: -0.04, z: 0.03 }));
  for (const sx of [-0.36, 0.36]) tb.add(kit.strap([sx, -0.42, 0.03], [sx, -0.035, 0.34], { mat: mat.alu, r: 0.011 }));
  for (const sx of [-0.2, 0.2]) tb.add(kit.box(0.34, 0.004, 0.05, mat.velcroBlue, { x: sx, y: 0.003, z: 0.09 }));
  tb.add(kit.box(0.5, 0.004, 0.05, mat.velcroYellow, { y: 0.003, z: 0.34 }));
  // yiyecek paketleri
  const pouchCols = [mat.orange, mat.green, mat.red, mat.blue, mat.yellow, mat.teal];
  for (let i = 0; i < 6; i++) {
    const x = -0.36 + i * 0.145;
    tb.add(kit.rbox(0.095, 0.15, 0.025, 0.012, pouchCols[i], { x, y: 0.015, z: 0.2, rx: -Math.PI / 2, ry: 0 }));
    tb.add(kit.box(0.07, 0.002, 0.05, mat.white, { x, y: 0.029, z: 0.2 }));
  }
  // konserve kutuları
  for (const [x, z] of [[-0.38, 0.37], [-0.27, 0.37], [0.34, 0.37]]) {
    tb.add(kit.cyl(0.035, 0.09, mat.alu, { x, y: 0.045, z }));
    tb.add(kit.cyl(0.0355, 0.03, mat.red, { x, y: 0.05, z }));
  }
  // içecek torbası (pipetli) ve tuz-biber damlalıkları
  tb.add(kit.rbox(0.1, 0.17, 0.03, 0.02, mat.lightgrey, { x: 0.36, y: 0.015, z: 0.12, rx: -Math.PI / 2 }));
  tb.add(kit.cyl(0.007, 0.1, mat.white, { axis: 'z', x: 0.36, y: 0.04, z: 0.2 }));
  for (const [x, m] of [[0.16, mat.white], [0.21, mat.black]]) tb.add(kit.cyl(0.012, 0.06, m, { x, y: 0.03, z: 0.37 }));
  // çatal-bıçak: kaşıklar cırt cırtla durur
  for (const x of [-0.12, 0.0, 0.12]) {
    tb.add(kit.cyl(0.004, 0.12, mat.chrome, { axis: 'z', x, y: 0.011, z: 0.34 }));
    const sp = kit.sphere(0.017, mat.chrome, { x, y: 0.011, z: 0.41 }); sp.scale.set(1, 0.4, 1.4); tb.add(sp);
  }
  // lastik (bungee) bağlar: masanın kenarındaki bağlantı noktaları arasında
  for (const sx of [-0.465, 0.465]) for (const z of [0.12, 0.3]) tb.add(kit.cyl(0.008, 0.035, mat.steel, { x: sx, y: 0.012, z }));
  tb.add(kit.strap([-0.465, 0.07, 0.3], [0.465, 0.07, 0.3], { mat: mat.yellow, r: 0.006 }));
  tb.add(kit.strap([-0.465, 0.05, 0.12], [0.465, 0.05, 0.12], { mat: mat.yellow, r: 0.006 }));
  ctx.object('yemek-masasi', tb, { view: { pos: [B4 + 0.05, 0.4, 0.0], look: [B4, -0.12, 0.85] } });
  // ayakları sabitleyen tutamak: masanın altındaki zeminde
  const foot = ctx.mount('D', B4, 0.82, 0.01); foot.add(kit.handrail(0.7));
  // masaya bakan dizüstü (kol üstünde)
  const lap = ctx.mount('S', -2.45, 0.55, 0.02);
  lap.add(kit.strap([0, 0, 0], [0, 0, 0.22], { mat: mat.dark, r: 0.012 })); lap.add(kit.laptop({ y: -0.02, z: 0.3, rx: -0.4, ry: 0, screen: 'procedure', open: 100 }));

  // ── Yiyecek deposu: tavan rafı, öğün çantaları ────────────────────────
  const fs = ctx.rack('O', 4, { style: 'stowage', seed: 3, label: 'FOOD' });   // çerçeve: X = +x, Y = +z, Z = aşağı
  const labs = [['KAHVALTI', -1], ['ÖĞLE', 0], ['AKŞAM', 1]];
  for (const [txt, row] of labs) {
    for (const sx of [-0.25, 0.25]) {
      const left = sx < 0;
      const name = left ? txt : ['ATIŞTIRMALIK', 'İÇECEK', 'TATLI'][row + 1];
      const bag = kit.ctb(0.46, 0.52, 0.21, { x: sx, y: row * 0.62, z: 0.12, label: false, mat: left ? mat.fabric : mat.cream });
      bag.add(kit.text(name, { h: Math.min(0.07, 0.42 / (1.49 * (41.6 * name.length + 45) / 95)), z: 0.109, y: -0.1, bg: left ? '#e8f0f7' : '#f6ecd8' }));
      fs.add(bag);
    }
  }
  fs.add(kit.strap([-0.48, 0.31, 0.24], [0.48, 0.31, 0.24], { mat: mat.velcroBlue, r: 0.007 }));
  fs.add(kit.strap([-0.48, -0.31, 0.24], [0.48, -0.31, 0.24], { mat: mat.velcroBlue, r: 0.007 }));
  ctx.object('yiyecek-deposu', fs, { view: { pos: [B4, -0.5, 0.45], look: [B4, 0.9, -0.3] } });

  // ── Görev yamaları duvarı (sancak, Quest kapağının ilerisi) ───────────
  const pw = ctx.mount('S', 1.75, 0.0, 0);
  const patchDecal = kit.decal(1.3, 1.7, (g, W, H) => {
    g.fillStyle = '#c9cbc6'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},${0.02 + rnd() * 0.03})`; g.fillRect(rnd() * W, rnd() * H, 2 + rnd() * 6, 1 + rnd() * 3); }
    const pal = ['#1f4e79', '#b9432f', '#e6b422', '#2a9d94', '#4a8c55', '#6d5aa8', '#d9d4c6', '#2f5d9b', '#dd762a'];
    const cols = 4, rows = 6, cw = W / cols, ch = H / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const cx = cw * (i + 0.5) + (rnd() - 0.5) * cw * 0.12, cy = ch * (j + 0.5) + (rnd() - 0.5) * ch * 0.12;
      const r = Math.min(cw, ch) * (0.36 + rnd() * 0.1);
      const c1 = pal[Math.floor(rnd() * pal.length)], c2 = pal[Math.floor(rnd() * pal.length)];
      g.save(); g.translate(cx, cy);
      g.fillStyle = '#e8d9a8'; g.beginPath(); g.arc(0, 0, r + 4, 0, 7); g.fill();            // altın şerit
      g.fillStyle = c1; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
      const kind = Math.floor(rnd() * 5);
      g.fillStyle = c2; g.strokeStyle = '#f4f2ea'; g.lineWidth = r * 0.06;
      if (kind === 0) { g.beginPath(); g.arc(0, r * 0.55, r * 0.7, Math.PI, 0); g.fill(); g.fillStyle = '#f7d46a'; g.beginPath(); g.arc(0, -r * 0.1, r * 0.2, 0, 7); g.fill(); }
      else if (kind === 1) { g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * 0.28 : r * 0.62, a = -Math.PI / 2 + k * Math.PI / 5; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fillStyle = '#f4f2ea'; g.fill(); }
      else if (kind === 2) { g.beginPath(); g.ellipse(0, 0, r * 0.78, r * 0.3, 0.5, 0, 7); g.stroke(); g.beginPath(); g.arc(r * 0.35, -r * 0.32, r * 0.1, 0, 7); g.fillStyle = '#f4f2ea'; g.fill(); g.beginPath(); g.arc(0, 0, r * 0.28, 0, 7); g.fillStyle = c2; g.fill(); }
      else if (kind === 3) { g.beginPath(); g.moveTo(0, -r * 0.7); g.lineTo(r * 0.28, r * 0.5); g.lineTo(-r * 0.28, r * 0.5); g.closePath(); g.fillStyle = '#f4f2ea'; g.fill(); g.beginPath(); g.moveTo(-r * 0.7, r * 0.2); g.lineTo(0, r * 0.55); g.lineTo(r * 0.7, r * 0.2); g.stroke(); }
      else { for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(-r * 0.7, k * r * 0.3); g.quadraticCurveTo(-r * 0.3, k * r * 0.3 - r * 0.2, 0, k * r * 0.3); g.quadraticCurveTo(r * 0.3, k * r * 0.3 + r * 0.2, r * 0.7, k * r * 0.3); g.stroke(); } }
      g.restore();
    }
  }, { res: 640, z: 0.014 });
  pw.add(kit.box(1.34, 1.74, 0.012, mat.panel, { z: 0.006 }));
  pw.add(patchDecal);
  for (const sx of [-0.7, 0.7]) pw.add(kit.handrail(1.2, { x: sx, y: 0, rz: Math.PI / 2 }));
  ctx.object('gorev-amblemleri', pw, { view: { pos: [2.1, 0.0, -1.0], look: [2.1, 0.0, 1.07] } });

  // ── Zenit ve nadir limanları: kapalı kapaklar ─────────────────────────
  const ports = ctx.add(new THREE.Group());
  for (const [letter, label] of [['O', 'ZENİT · Z1'], ['D', 'NADİR · CBM']]) {
    const m = ctx.mount(letter, 0, 0, 0);
    m.add(kit.hatchFrame(1.2, { z: 0.003 }));
    m.add(kit.hatchDoor(1.2, { z: 0.065 }));
    m.add(kit.text(label, { h: 0.04, y: 0.47, z: 0.105, rz: letter === 'O' ? -Math.PI / 2 : Math.PI / 2, bg: '#f4f2ea' }));
    for (const sx of [-0.45, 0.45]) m.add(kit.cyl(0.035, 0.03, mat.steel, { axis: 'z', x: sx, y: 0.3, z: 0.1, seg: 12 }));  // kilit mandalları
    ports.add(m);
  }
  ctx.object('unity-limanlar', ports, { view: { pos: [1.9, -0.1, 0.0], look: [0, 0.15, 0] } });

  // ── Acil durum donanımı (iskele duvarı, ileri uç) ─────────────────────
  const em = ctx.mount('P', 1.15, 0.0, 0.02);
  em.add(kit.fireExt({ x: -0.14, y: -0.3 }));
  em.add(kit.rbox(0.28, 0.34, 0.14, 0.04, mat.orange, { x: 0.14, y: -0.18, z: 0.09 }));
  em.add(kit.text('PBA', { h: 0.05, x: 0.14, y: -0.18, z: 0.165, bg: '#ffffff' }));
  em.add(kit.tube([[0.14, -0.35, 0.12], [0.25, -0.45, 0.2], [0.05, -0.52, 0.18], [0.1, -0.35, 0.16]], 0.012, mat.dark));
  em.add(kit.decal(0.54, 0.08, (g, W, H) => { g.fillStyle = '#b8ff9a'; g.fillRect(0, 0, W, H); g.fillStyle = '#143a14'; g.font = `700 ${H * 0.62}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EMERGENCY · ACİL', W / 2, H / 2); }, { y: 0.28, z: 0.012, glow: true }));
  em.add(kit.box(0.34, 0.12, 0.04, mat.dark, { y: 0.52, z: 0.03 }));
  em.add(kit.led('red', { r: 0.01, x: -0.1, y: 0.52, z: 0.055 })); em.add(kit.led('amber', { r: 0.01, x: 0.0, y: 0.52, z: 0.055 })); em.add(kit.led('blue', { r: 0.01, x: 0.1, y: 0.52, z: 0.055 }));
  em.add(kit.text('FIRE · DEPRESS · TOXIC', { h: 0.02, y: 0.62, z: 0.02, bg: '#f4f2ea' }));
  ctx.object('unity-acil', em, { view: { pos: [1.15, 0.15, 0.05], look: [1.15, 0.0, -1.05] } });

  // ── Ayrıntılar: kapak tabelaları, tutamaklar, çantalar, kamera ────────
  const sign = (g, txt, y = 0.93) => g.add(kit.text(txt, { h: 0.045, y, z: 0.01, bg: '#f4f2ea' }));
  const eA = ctx.mountEnd('x-', 0, 0, 0.012); sign(eA, 'PMA-1 · ZARYA');
  const eB = ctx.mountEnd('x+', 0, 0, 0.012); sign(eB, 'DESTINY');
  for (const [y, z] of [[-0.93, 0], [0.0, 0.93], [0.0, -0.93]]) for (const e of ['x-', 'x+']) {
    if (y === 0 && z !== 0) { const g = ctx.mountEnd(e, 0, z, 0.01); g.add(kit.handrail(0.9, { rz: Math.PI / 2 })); }
  }
  const sP = ctx.mount('P', 0, 0, 0.012); sign(sP, 'NODE 3 · TRANQUILITY', 0.93);
  const sS = ctx.mount('S', 0, 0, 0.012); sign(sS, 'QUEST · AIRLOCK', 0.93);
  for (const l of ['P', 'S']) for (const sx of [-0.95, 0.95]) { const h = ctx.mount(l, sx, 0, 0.01); h.add(kit.handrail(0.9, { rz: Math.PI / 2 })); }
  // zemin çantaları (nadir kapağın iki yanı)
  const bg = ctx.mount('D', 1.7, 0, 0.0);
  bg.add(kit.ctb(0.5, 0.4, 0.25, { x: -0.2, y: 0.4, z: 0.55, label: 'CTB 0237' }));
  bg.add(kit.strap([-0.5, 0.18, 0.4], [0.5, 0.18, 0.4], { mat: mat.blue }));
  const cam = ctx.mount('P', -2.5, 0.8, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.2 }));
  const v1 = ctx.mount('O', 2.3, 0.0, 0.0); v1.add(kit.vent(0.4, 0.16, { y: 0.0, z: 0.005 }));
  const v2 = ctx.mount('O', -2.3, -0.6, 0.0); v2.add(kit.vent(0.36, 0.14, { y: 0.0, z: 0.005 }));
  ctx.add(kit.tube([[2.0, -0.82, -0.98], [1.0, -0.86, -0.98], [0.9, -0.96, -0.8]], 0.02, mat.dark));

  // ══ Hemşire modu: beslenme ══════════════════════════════════════════
  // Masanın iki ucunda karşılıklı duran iki figür: soldaki mürettebat üyesi paketten yiyor, sağdaki hemşire tabletle besin alımını kaydediyor.
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  {
    const g = new THREE.Group();
    const handOf = (fig, side) => { fig.updateMatrixWorld(true); return fig.userData.parts[side === 'R' ? 'elR' : 'elL'].localToWorld(new THREE.Vector3(0, -0.295, 0)); };
    const eatPose = { ...kit.POSES.neutral, spine: 0.1, head: [0.15, 0], sh: [[0.75, 0.3, 0], [1.4, -0.6, -0.6]], el: [1.5, 2.2] };
    const crew = kit.figure({ pose: eatPose, shirt: 0xb9432f, pants: 0xb7a47f, skin: 0xc68a63, hair: 0x1d1a18, x: -2.42, y: 0.05, z: 0.7 });
    kit.aim(crew, [0.9, 0, -0.3], [0, 1, 0]); g.add(crew);
    const nursePose = { ...kit.POSES.hold, sh: [[0.8, -0.3, 0], [0.8, -0.3, 0]], el: [1.5, 1.5] };
    const nurse = kit.figure({ ...NURSE, pose: nursePose, skin: 0xe2b896, hair: 0x4a3326, x: -0.98, y: 0.05, z: 0.7 });
    kit.aim(nurse, [-0.9, 0, -0.3], [0, 1, 0]); g.add(nurse);
    // yemek paketi: mürettebat üyesinin sağ elinde, ağıza doğru
    const hR = handOf(crew, 'R');
    const pouch = kit.group([kit.rbox(0.09, 0.15, 0.03, 0.015, mat.orange), kit.box(0.06, 0.05, 0.002, mat.white, { z: 0.017 }), kit.cyl(0.012, 0.03, mat.white, { y: 0.09 })], { x: hR.x + 0.05, y: hR.y + 0.01, z: hR.z - 0.02 });
    kit.aim(pouch, [0.2, 0, -1], [0.95, 0.15, -0.3]); g.add(pouch);
    // kaşık sol elde
    const hL = handOf(crew, 'L');
    g.add(kit.group([kit.cyl(0.004, 0.14, mat.chrome, { axis: 'z' }), kit.sphere(0.016, mat.chrome, { z: 0.08, s: 1 })], { x: hL.x, y: hL.y, z: hL.z }));
    // tablet: hemşirenin iki elinin arasında
    const a = handOf(nurse, 'L'), b = handOf(nurse, 'R');
    const tab = kit.group([kit.rbox(0.27, 0.19, 0.012, 0.012, mat.dark), kit.screen(0.25, 0.17, (gg, W, H) => {
      gg.fillStyle = '#0d1b2a'; gg.fillRect(0, 0, W, H); gg.fillStyle = '#1fa99b'; gg.fillRect(0, 0, W, H * 0.16);
      gg.fillStyle = '#fff'; gg.font = `700 ${H * 0.11}px sans-serif`; gg.textBaseline = 'middle'; gg.fillText('BESİN ALIMI', W * 0.05, H * 0.08);
      const rows = [['Kahvaltı', 0.8, '#90be6d'], ['Öğle', 0.55, '#f9c74f'], ['Akşam', 0.3, '#f9c74f'], ['Su', 0.65, '#4cc9f0']];
      rows.forEach(([t, v, c], i) => { const y = H * (0.3 + i * 0.17); gg.fillStyle = '#9fb3c8'; gg.font = `${H * 0.1}px sans-serif`; gg.fillText(t, W * 0.05, y); gg.fillStyle = '#243447'; gg.fillRect(W * 0.34, y - H * 0.04, W * 0.6, H * 0.08); gg.fillStyle = c; gg.fillRect(W * 0.34, y - H * 0.04, W * 0.6 * v, H * 0.08); });
    }, { z: 0.0075 })], { x: (a.x + b.x) / 2 - 0.02, y: (a.y + b.y) / 2 + 0.03, z: (a.z + b.z) / 2 - 0.02 });
    kit.aim(tab, [0.55, 0.25, -0.8], [0, 1, 0.1]); g.add(tab);
    // içecek torbası: masaya cırt cırtla tutturulmuş, hemşirenin yanında
    const bag = kit.group([kit.rbox(0.11, 0.18, 0.035, 0.02, mat.lightgrey), kit.cyl(0.008, 0.12, mat.white, { y: 0.14, z: 0.005, rz: 0.3 }), kit.box(0.06, 0.07, 0.002, mat.blue, { z: 0.019 })], { x: -1.42, y: -0.062, z: 0.85, rx: -Math.PI / 2, rz: 0.35 });
    g.add(bag);
    g.add(kit.box(0.1, 0.004, 0.08, mat.velcroYellow, { x: -1.42, y: -0.098, z: 0.85 }));
    ctx.scene('beslenme', g, { view: { pos: [0.5, 0.55, -0.9], look: [-2.0, 0.1, 0.75] } });
  }
}
