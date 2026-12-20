// Columbus (ESA laboratuvarı): insan fizyolojisi araştırma rafları (HRF, EPM), Biolab, FSL, EDR, CASA uyku kabini, MARES.
// Yerel çerçeve: +x = istasyonun sancağı (Harmony'den uzağa), +y = zenit, +z = kıç.  Duvarlar: F (ileri, z−), A (kıç, z+), O (tavan), D (zemin).
// Raf bölmeleri: 1..4 → x = −1,575 … +1,575 (1 = Harmony'ye en yakın). Raf yerleşimi yaklaşıktır.
// Montaj çerçeveleri: F duvarında X=+x; A duvarında X=−x; O'da Y=+z (kıç), Z=aşağı; D'de Y=−z (ileri), Z=yukarı.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const B1 = ctx.bayX(1), B2 = ctx.bayX(2), B3 = ctx.bayX(3), B4 = ctx.bayX(4);
  const glassMat = kit.mat.glass;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // üçgen bütçesi için düşük çözünürlüklü varsayılanlar
  const tor = (R, r, m, p = {}) => kit.torus(R, r, m, { seg: 16, seg2: 6, ...p });
  const cy = (r, len, m, p = {}) => kit.cyl(r, len, m, { seg: 12, ...p });
  const cap = (r, len, m, p = {}) => kit.capsule(r, len, m, { seg: 8, ...p });
  // hafif tutamak (kit.handrail ile aynı görünüm, daha az üçgen)
  const rail = (len = 0.55, opts = {}) => {
    const g = new THREE.Group(), m = opts.mat || mat.blue;
    g.add(cy(0.016, len - 0.03, m, { axis: 'x', z: 0.06, seg: 8 }));
    g.add(cy(0.014, 0.06, mat.alu, { axis: 'z', x: -len / 2 + 0.04, z: 0.03, seg: 6 })); g.add(cy(0.014, 0.06, mat.alu, { axis: 'z', x: len / 2 - 0.04, z: 0.03, seg: 6 }));
    return kit.place(g, opts);
  };
  // tuvalle yazı çizen küçük etiket (kit.text kotasını korumak için)
  const lab = (str, w, h, bg = '#f4f2ea', fg = '#14171a', p = {}) => kit.decal(w, h, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.font = `700 ${Math.round(H * 0.62)}px "Barlow Condensed", Arial, sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, W / 2, H / 2 + H * 0.03);
  }, { res: 700, ...p });
  const stripe = (w, h, c1 = '#e6b422', c2 = '#1b1b1b', p = {}) => kit.decal(w, h, (g, W, H) => {
    const n = 16; for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? c2 : c1; g.fillRect((W / n) * i, 0, W / n + 1, H); }
  }, { res: 500, ...p });
  const dkBlue = kit.color(0x23406b, 0.6, 0.2), esaBlue = kit.color(0x1f4e79, 0.6, 0.1), whiteGlossy = kit.color(0xf0eee8, 0.4, 0.05);

  // ═══ Raflar ═══════════════════════════════════════════════════════════
  // Ön duvar (F): HRF-1, HRF-2 (sağlık), EPM, EDR
  const hrf = ctx.add(new THREE.Group());
  const r1 = ctx.rack('F', 1, { style: 'science', seed: 1, label: 'HRF-1' });
  const r2 = ctx.rack('F', 2, { style: 'blank', seed: 2, label: 'HRF-2' });
  hrf.add(r1); hrf.add(r2);
  // HRF-1: çekmeceler, tansiyon aleti, kablo demeti (ultrason kolu ayrı nesne)
  for (const y of [-0.42, -0.64, -0.86]) {
    r1.add(kit.box(0.86, 0.18, 0.03, mat.lightgrey, { y, z: 0.03 }));
    r1.add(kit.box(0.34, 0.022, 0.025, mat.dark, { y: y + 0.02, z: 0.052 }));
    r1.add(kit.led('green', { x: 0.36, y: y + 0.02, z: 0.048 }));
  }
  r1.add(kit.box(0.14, 0.09, 0.05, mat.dark, { x: -0.3, y: -0.15, z: 0.04 }));
  r1.add(tor(0.07, 0.03, mat.navy, { x: 0.22, y: -0.15, z: 0.045 }));
  r1.add(kit.tube([[-0.23, -0.15, 0.05], [-0.05, -0.2, 0.08], [0.12, -0.13, 0.07]], 0.008, mat.dark));
  r1.add(lab('SLAMMD · BP', 0.26, 0.04, '#e9e7e0', '#1b1d20', { x: 0.02, y: -0.26, z: 0.02 }));
  // HRF-2: solunum fonksiyon sistemi (PFS) paneli, ağızlık, alt çekmece
  r2.add(kit.box(0.8, 0.3, 0.1, mat.dark, { y: 0.55, z: 0.065 }));
  r2.add(kit.screen(0.22, 0.14, 'data', { x: -0.2, y: 0.56, z: 0.117, seed: 4 }));
  for (let i = 0; i < 3; i++) r2.add(cy(0.022, 0.03, mat.alu, { axis: 'z', x: 0.06 + i * 0.1, y: 0.52, z: 0.125, seg: 12 }));
  r2.add(kit.led('green', { x: 0.3, y: 0.62, z: 0.117 })); r2.add(kit.led('amber', { x: 0.34, y: 0.62, z: 0.117 }));
  r2.add(lab('PULMONARY FUNCTION SYSTEM', 0.5, 0.04, '#e9e7e0', '#1b1d20', { x: 0.04, y: 0.745, z: 0.02 }));
  r2.add(kit.tube([[0.38, 0.5, 0.11], [0.42, 0.3, 0.16], [0.4, 0.22, 0.2]], 0.014, mat.grey));
  r2.add(cy(0.02, 0.07, mat.white, { x: 0.4, y: 0.2, z: 0.2, rx: 0.4, seg: 12 }));
  r2.add(kit.box(0.86, 0.18, 0.03, mat.lightgrey, { y: -0.86, z: 0.03 })); r2.add(kit.box(0.34, 0.022, 0.025, mat.dark, { y: -0.84, z: 0.052 }));

  ctx.object('hrf', hrf, { view: { pos: [-0.45, 0.25, 0.85], look: [(B1 + B2) / 2, 0.05, -1.0] } });

  const epm = ctx.rack('F', 3, { style: 'science', seed: 3, label: 'EPM' });
  epm.add(kit.box(0.88, 0.42, 0.06, dkBlue, { y: 0.6, z: 0.045 }));
  epm.add(kit.screen(0.4, 0.26, 'ecg', { x: -0.18, y: 0.6, z: 0.078, seed: 6 }));
  epm.add(cy(0.03, 0.03, mat.alu, { axis: 'z', x: 0.25, y: 0.68, z: 0.08, seg: 14 })); epm.add(cy(0.03, 0.03, mat.alu, { axis: 'z', x: 0.25, y: 0.55, z: 0.08, seg: 14 }));
  epm.add(kit.led('green', { x: 0.36, y: 0.7, z: 0.076 })); epm.add(kit.led('blue', { x: 0.36, y: 0.65, z: 0.076 }));
  epm.add(lab('CARDIOLAB', 0.3, 0.045, '#e9e7e0', '#1b1d20', { x: 0.17, y: 0.46, z: 0.077 }));
  epm.add(kit.box(0.88, 0.3, 0.06, mat.lightgrey, { y: 0.16, z: 0.045 }));
  for (let i = 0; i < 8; i++) epm.add(cy(0.016, 0.02, mat.dark, { axis: 'z', x: -0.32 + i * 0.09, y: 0.2 - (i % 2) * 0.07, z: 0.085, seg: 10 }));
  epm.add(lab('MEEMM', 0.2, 0.04, '#e9e7e0', '#1b1d20', { x: -0.3, y: 0.06, z: 0.077 }));
  epm.add(kit.box(0.88, 0.2, 0.05, mat.white, { y: -0.12, z: 0.04 })); epm.add(kit.box(0.4, 0.025, 0.025, mat.dark, { y: -0.1, z: 0.07 }));
  epm.add(lab('SAMPLE COLLECTION', 0.34, 0.035, '#e9e7e0', '#1b1d20', { x: 0.0, y: -0.2, z: 0.07 }));
  epm.add(kit.box(0.88, 0.4, 0.05, mat.alu, { y: -0.58, z: 0.04 })); epm.add(kit.box(0.5, 0.03, 0.03, mat.dark, { y: -0.48, z: 0.07 }));
  // kalp-atış bandı (elektrotlu göğüs kemeri) askıda
  epm.add(tor(0.09, 0.012, mat.black, { x: -0.3, y: -0.7, z: 0.07 })); epm.add(cy(0.02, 0.01, mat.steel, { axis: 'z', x: -0.3, y: -0.61, z: 0.08, seg: 10 })); epm.add(cy(0.02, 0.01, mat.steel, { axis: 'z', x: -0.3, y: -0.79, z: 0.08, seg: 10 }));
  epm.add(kit.tube([[0.1, 0.4, 0.07], [0.32, 0.3, 0.14], [0.4, 0.1, 0.12], [0.38, -0.1, 0.1]], 0.01, mat.dark));
  epm.add(kit.tube([[-0.1, 0.4, 0.07], [-0.22, 0.28, 0.1], [-0.3, 0.1, 0.08]], 0.008, mat.dark));
  ctx.object('epm', epm, { view: { pos: [B3 - 0.35, 0.3, 0.8], look: [B3, 0.1, -1.0] } });

  const edr = ctx.rack('F', 4, { style: 'blank', seed: 1, label: 'EDR' });
  for (const y of [0.64, 0.36, 0.08]) {
    edr.add(kit.box(0.86, 0.24, 0.04, mat.lightgrey, { y, z: 0.032 })); edr.add(kit.box(0.5, 0.03, 0.03, mat.dark, { y: y + 0.03, z: 0.06 }));
    edr.add(kit.led('green', { x: 0.36, y: y - 0.07, z: 0.055 })); edr.add(kit.box(0.14, 0.012, 0.004, mat.blue, { x: -0.3, y: y - 0.08, z: 0.054 }));
  }
  for (const [x, y] of [[-0.215, -0.28], [0.215, -0.28], [-0.215, -0.62], [0.215, -0.62]]) {
    edr.add(kit.box(0.4, 0.3, 0.035, mat.white, { x, y, z: 0.03 })); edr.add(kit.box(0.05, 0.03, 0.03, mat.dark, { x, y: y + 0.06, z: 0.055 }));
    edr.add(kit.box(0.1, 0.012, 0.004, mat.velcroYellow, { x, y: y - 0.1, z: 0.05 }));
  }
  edr.add(kit.vent(0.6, 0.12, { y: -0.86, z: 0.02 }));
  ctx.object('columbus-edr', edr, { view: { pos: [B4 - 0.4, 0.3, 0.85], look: [B4, 0.1, -1.0] } });

  // Kıç duvar (A): Biolab, depolama, FSL, depolama
  const bio = ctx.rack('A', 1, { style: 'science', seed: 2, label: 'BIOLAB' });
  bio.add(kit.rbox(0.86, 0.5, 0.1, 0.04, mat.white, { y: 0.5, z: 0.07 }));
  bio.add(cy(0.13, 0.03, mat.black, { axis: 'z', x: 0.12, y: 0.5, z: 0.125, seg: 24 }));
  bio.add(cy(0.115, 0.02, glassMat, { axis: 'z', x: 0.12, y: 0.5, z: 0.14, seg: 24 }));
  bio.add(tor(0.13, 0.012, mat.alu, { x: 0.12, y: 0.5, z: 0.14, seg: 24 }));
  bio.add(kit.screen(0.2, 0.12, 'data', { x: -0.22, y: 0.55, z: 0.123, seed: 9 }));
  bio.add(kit.led('green', { x: -0.36, y: 0.38, z: 0.122 })); bio.add(kit.led('amber', { x: -0.31, y: 0.38, z: 0.122 }));
  bio.add(lab('INCUBATOR', 0.26, 0.04, '#e9e7e0', '#1b1d20', { x: -0.2, y: 0.4, z: 0.122 }));
  // eldiven kutusu (BioGlovebox): içi görünsün diye çerçeve + cam ön yüz
  const gb = { y: -0.28, d: 0.3 };
  bio.add(kit.box(0.88, 0.04, gb.d, mat.white, { y: gb.y + 0.24, z: gb.d / 2 + 0.01 })); bio.add(kit.box(0.88, 0.04, gb.d, mat.white, { y: gb.y - 0.24, z: gb.d / 2 + 0.01 }));
  for (const s of [-1, 1]) bio.add(kit.box(0.04, 0.52, gb.d, mat.white, { x: s * 0.42, y: gb.y, z: gb.d / 2 + 0.01 }));
  bio.add(kit.box(0.8, 0.44, 0.012, glassMat, { y: gb.y, z: gb.d + 0.01 }));
  bio.add(kit.box(0.76, 0.4, 0.01, mat.panel, { y: gb.y, z: 0.025 }));
  bio.add(kit.rbox(0.22, 0.14, 0.12, 0.02, mat.lightgrey, { x: 0.2, y: gb.y - 0.12, z: 0.1 }));                // kutu içinde deney kabı
  bio.add(kit.box(0.8, 0.012, 0.012, mat.lamp, { y: gb.y + 0.21, z: 0.1 }));
  for (const x of [-0.2, 0.2]) {
    bio.add(tor(0.075, 0.014, mat.alu, { x, y: gb.y + 0.0, z: gb.d + 0.02, seg: 20 }));
    bio.add(cap(0.038, 0.14, mat.grey, { axis: 'z', x, y: gb.y - 0.02, z: gb.d - 0.1 }));                      // içe sarkan eldiven
    bio.add(kit.sphere(0.04, mat.grey, { x, y: gb.y - 0.03, z: gb.d - 0.2, seg: 10, seg2: 8 }));
  }
  bio.add(lab('BIOGLOVEBOX · EPU', 0.34, 0.04, '#e9e7e0', '#1b1d20', { x: 0.0, y: gb.y + 0.3, z: 0.025 }));
  bio.add(kit.box(0.84, 0.18, 0.04, mat.blue, { y: -0.8, z: 0.035 })); bio.add(kit.box(0.4, 0.025, 0.025, mat.dark, { y: -0.78, z: 0.06 }));
  bio.add(kit.tube([[-0.38, 0.28, 0.06], [-0.46, 0.0, 0.1], [-0.4, -0.5, 0.08]], 0.01, mat.dark));
  ctx.object('biolab', bio, { view: { pos: [B1 - 0.35, 0.15, -0.45], look: [B1, -0.05, 1.0] } });

  ctx.rack('A', 2, { style: 'stowage', seed: 1 });
  ctx.rack('A', 4, { style: 'stowage', seed: 2 });

  const fsl = ctx.rack('A', 3, { style: 'science', seed: 3, label: 'FSL' });
  // optik tanı modülü (üstte)
  fsl.add(kit.rbox(0.88, 0.44, 0.1, 0.03, mat.dark, { y: 0.62, z: 0.07 }));
  for (const x of [-0.2, 0.2]) { fsl.add(cy(0.07, 0.08, mat.black, { axis: 'z', x, y: 0.64, z: 0.14, seg: 20 })); fsl.add(cy(0.05, 0.01, glassMat, { axis: 'z', x, y: 0.64, z: 0.185, seg: 20 })); fsl.add(tor(0.07, 0.008, mat.chrome, { x, y: 0.64, z: 0.18, seg: 20 })); }
  fsl.add(kit.box(0.7, 0.03, 0.04, mat.alu, { y: 0.5, z: 0.1 })); fsl.add(kit.led('green', { x: 0.34, y: 0.76, z: 0.122 })); fsl.add(kit.led('red', { x: 0.29, y: 0.76, z: 0.122 }));
  fsl.add(lab('OPTICAL DIAGNOSTICS MODULE', 0.5, 0.035, '#e9e7e0', '#1b1d20', { x: 0.0, y: 0.4, z: 0.12 }));
  // merkezi deney modülü (ortada) ve yarı yerleştirilmiş deney kabı
  fsl.add(kit.rbox(0.88, 0.5, 0.08, 0.03, mat.lightgrey, { y: 0.0, z: 0.06 }));
  fsl.add(kit.rbox(0.62, 0.36, 0.05, 0.02, mat.dark, { y: 0.0, z: 0.11 }));
  fsl.add(kit.rbox(0.4, 0.27, 0.26, 0.02, mat.alu, { x: -0.02, y: 0.0, z: 0.27 }));
  fsl.add(kit.box(0.36, 0.23, 0.01, mat.white, { x: -0.02, y: 0.0, z: 0.405 }));
  fsl.add(cy(0.07, 0.012, glassMat, { axis: 'z', x: -0.02, y: 0.01, z: 0.415, seg: 20 }));
  fsl.add(cy(0.007, 0.07, mat.black, { axis: 'x', x: -0.02, y: 0.1, z: 0.435, seg: 8 }));
  fsl.add(lab('CENTRAL EXPERIMENT MODULE', 0.5, 0.035, '#e9e7e0', '#1b1d20', { x: 0.0, y: -0.3, z: 0.1 }));
  fsl.add(kit.box(0.86, 0.3, 0.05, mat.panel, { y: -0.66, z: 0.04 })); fsl.add(kit.vent(0.6, 0.14, { y: -0.7, z: 0.07 }));
  fsl.add(kit.tube([[0.4, 0.4, 0.08], [0.46, 0.0, 0.14], [0.4, -0.4, 0.1]], 0.012, mat.dark));
  ctx.object('fsl', fsl, { view: { pos: [B3 - 0.35, 0.15, -0.45], look: [B3, 0.0, 1.0] } });

  // Tavan (O) ve zemin (D) depolama rafları
  ctx.rack('O', 2, { style: 'stowage', seed: 3 });
  ctx.rack('D', 2, { style: 'stowage', seed: 1 });

  // ═══ CASA (ESA mürettebat kabini) — tavan, 4. bölme ═══════════════════════
  const ca = ctx.mount('O', B4, 0, 0);
  const W = 1.0, Hh = 1.86, Dp = 0.44;
  ca.add(kit.box(W, Hh, 0.03, mat.panel, { z: 0.015 }));
  for (const s of [-1, 1]) { ca.add(kit.box(0.03, Hh, Dp, mat.white, { x: s * (W / 2 - 0.015), z: Dp / 2 })); ca.add(kit.box(W, 0.03, Dp, mat.white, { y: s * (Hh / 2 - 0.015), z: Dp / 2 })); }
  ca.add(kit.rbox(0.62, 0.34, 0.012, 0.05, mat.lightgrey, { y: 0.6, z: 0.04 }));
  ca.add(cap(0.18, 1.0, mat.navy, { axis: 'y', x: -0.05, y: -0.1, z: 0.2 }));                            // sabitlenmiş uyku tulumu
  ca.add(kit.sphere(0.12, mat.navy, { x: -0.05, y: 0.58, z: 0.2, seg: 12, seg2: 10 })); ca.add(kit.rbox(0.3, 0.18, 0.08, 0.04, mat.salmon, { x: -0.05, y: 0.62, z: 0.27 }));
  for (const y of [0.1, -0.35]) ca.add(kit.strap([-0.3, y, 0.2], [0.3, y, 0.2], { mat: mat.velcroYellow, r: 0.012 }));
  ca.add(kit.box(0.5, 0.025, 0.025, mat.lamp, { y: -0.9, z: 0.4 }));
  ca.add(kit.vent(0.3, 0.1, { x: 0.3, y: 0.82, z: 0.04 }));
  ca.add(kit.rbox(0.3, 0.22, 0.04, 0.03, mat.dark, { x: 0.3, y: 0.5, z: 0.045 })); ca.add(kit.screen(0.26, 0.17, 'text', { x: 0.3, y: 0.5, z: 0.068, seed: 3 }));
  // açık duran kapı (hafif aşağı eğik, yana yatmış)
  const door = new THREE.Group(); door.position.set(W / 2, 0, Dp); door.rotation.y = 3.0;
  door.add(kit.rbox(W - 0.04, Hh - 0.04, 0.03, 0.04, mat.beige, { x: -(W / 2) + 0.02 }));
  door.add(kit.box(0.04, 1.0, 0.04, mat.dark, { x: -0.04 }));
  const sign = lab('CASA', 0.5, 0.12, '#1f4e79', '#ffffff', { x: -0.5, y: 0.5, z: -0.018, ry: Math.PI });
  door.add(sign);
  door.add(lab('CREW ALTERNATE SLEEP ACCOMMODATION', 0.66, 0.05, '#f4f2ea', '#14171a', { x: -0.5, y: 0.35, z: -0.018, ry: Math.PI }));
  ca.add(door);
  ctx.object('casa', ca, { view: { pos: [B4 - 1.4, -0.3, -0.7], look: [B4 + 0.1, 0.8, 0.2] } });

  // ═══ MARES (kas-kemik ölçüm sistemi) — zemindeki depolama rafına bağlı ═══
  const ma = ctx.mount('D', B2, 0, 0.02);
  ma.add(kit.box(0.98, 0.62, 0.03, mat.dark, { z: 0.015 }));                                                          // taban plakası
  for (const x of [-0.38, -0.02]) ma.add(kit.box(0.04, 0.26, 0.15, mat.alu, { x, z: 0.1 }));                          // oturak ayakları
  ma.add(kit.rbox(0.52, 0.3, 0.07, 0.035, mat.navy, { x: -0.2, z: 0.2 }));                                          // oturma yastığı
  ma.add(kit.rbox(0.08, 0.3, 0.3, 0.03, mat.navy, { x: -0.48, z: 0.36, ry: 0.15 }));                                 // sırt dayanağı
  ma.add(kit.box(0.28, 0.34, 0.36, mat.lightgrey, { x: 0.34, z: 0.21 }));                                            // motor / ölçüm gövdesi
  ma.add(cy(0.075, 0.12, mat.steel, { axis: 'x', x: 0.14, z: 0.31, seg: 20 }));                                 // çıkış mili
  ma.add(kit.box(0.5, 0.05, 0.04, mat.steel, { x: -0.1, z: 0.4 }));                                                  // kuvvet kolu
  ma.add(kit.box(0.04, 0.06, 0.12, mat.steel, { x: 0.14, z: 0.35 }));
  ma.add(kit.rbox(0.1, 0.18, 0.05, 0.03, mat.black, { x: -0.36, z: 0.37 }));                                         // bacak/kol dayanağı
  ma.add(kit.box(0.2, 0.3, 0.025, mat.alu, { x: 0.02, y: 0.0, z: 0.03, ry: 0 }));
  ma.add(kit.strap([-0.3, -0.16, 0.24], [-0.3, 0.16, 0.24], { mat: mat.velcroBlue, r: 0.014 })); ma.add(kit.strap([-0.1, -0.16, 0.24], [-0.1, 0.16, 0.24], { mat: mat.velcroBlue, r: 0.014 }));
  ma.add(kit.screen(0.2, 0.12, 'data', { x: 0.34, y: 0.0, z: 0.393, seed: 12 })); ma.add(kit.led('green', { x: 0.43, y: -0.12, z: 0.392 }));
  ma.add(lab('MARES', 0.2, 0.05, '#1f4e79', '#ffffff', { x: 0.34, y: 0.12, z: 0.392 }));
  ma.add(kit.tube([[0.2, 0.17, 0.12], [0.1, 0.3, 0.06], [-0.2, 0.31, 0.04]], 0.01, mat.dark));
  ctx.object('columbus-mares', ma, { view: { pos: [0.5, 0.0, 0.5], look: [B2 + 0.0, -0.72, 0.0] } });

  // ═══ Ultrason 2 (kol üzerinde, HRF-1 rafının yanında) ═══════════════════
  const us = ctx.mount('F', B1 - 0.2, 0.42, 0.02);
  us.add(kit.rbox(0.14, 0.14, 0.04, 0.02, mat.steel, { z: 0.02 }));
  us.add(cy(0.02, 0.2, mat.alu, { axis: 'z', z: 0.12, seg: 10 }));
  us.add(kit.sphere(0.03, mat.steel, { z: 0.22, seg: 10, seg2: 8 }));
  us.add(cy(0.018, 0.3, mat.alu, { axis: 'x', x: 0.15, z: 0.22, seg: 10 }));
  us.add(kit.sphere(0.03, mat.steel, { x: 0.3, z: 0.22, seg: 10, seg2: 8 }));
  us.add(cy(0.018, 0.14, mat.alu, { axis: 'z', x: 0.3, z: 0.28, seg: 10 }));
  const unit = new THREE.Group(); unit.position.set(0.3, 0.0, 0.36);
  unit.add(kit.rbox(0.4, 0.3, 0.07, 0.02, mat.dark));
  unit.add(kit.screen(0.34, 0.2, 'ultrasound', { y: 0.025, z: 0.037, seed: 5 }));
  unit.add(kit.box(0.36, 0.045, 0.04, mat.black, { y: -0.125, z: 0.05 }));
  for (let i = 0; i < 6; i++) unit.add(cy(0.009, 0.012, mat.alu, { axis: 'z', x: -0.15 + i * 0.06, y: -0.125, z: 0.075, seg: 8 }));
  unit.add(kit.led('green', { x: 0.17, y: 0.13, z: 0.038 }));
  unit.add(lab('ULTRASOUND 2', 0.2, 0.03, '#2a2f36', '#9fb3c8', { x: -0.1, y: 0.13, z: 0.037 }));
  // sondalar: eğri (curvilinear) ve doğrusal, yan tutucuda; kablolar
  for (const [x, len, head] of [[0.24, 0.1, 0.05], [0.29, 0.12, 0.035]]) {
    unit.add(kit.rbox(0.04, len, 0.035, 0.012, mat.lightgrey, { x, y: -0.02, z: 0.035 }));
    unit.add(kit.box(head, 0.02, 0.04, mat.black, { x, y: -0.02 - len / 2 - 0.01, z: 0.035 }));
  }
  unit.add(kit.box(0.1, 0.16, 0.03, mat.grey, { x: 0.265, y: 0.0, z: 0.015 }));
  unit.add(kit.tube([[0.24, 0.05, 0.05], [0.28, 0.22, 0.12], [0.1, 0.3, 0.12], [-0.1, 0.3, 0.02]], 0.007, mat.black));
  us.add(unit);
  us.add(kit.tube([[0.3, 0.0, 0.3], [0.2, -0.3, 0.15], [0.0, -0.4, 0.04]], 0.01, mat.dark));
  us.add(kit.velcro({ x: -0.2, y: -0.12, z: 0.002, yellow: true }));
  ctx.object('ultrason', us, { view: { pos: [B1 + 0.75, 0.62, 0.4], look: [B1 + 0.1, 0.42, -0.7] } });

  // ═══ Soğutmalı santrifüj (HRF-2 rafında; kapağı açık) ═══════════════════
  const cf = ctx.mount('F', B2, 0.0, 0.0);
  cf.add(kit.rbox(0.66, 0.5, 0.3, 0.04, mat.lightgrey, { z: 0.17 }));
  cf.add(kit.box(0.66, 0.5, 0.01, mat.panel, { z: 0.02 }));
  cf.add(cy(0.16, 0.03, mat.black, { axis: 'z', x: -0.07, y: 0.0, z: 0.32, seg: 24 }));
  cf.add(cy(0.145, 0.04, mat.alu, { axis: 'z', x: -0.07, y: 0.0, z: 0.33, seg: 24 }));
  cf.add(cy(0.03, 0.06, mat.chrome, { axis: 'z', x: -0.07, y: 0.0, z: 0.35, seg: 12 }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2, px = -0.07 + Math.cos(a) * 0.1, py = Math.sin(a) * 0.1;
    cf.add(cy(0.018, 0.02, mat.black, { axis: 'z', x: px, y: py, z: 0.353, seg: 10 }));
    if (i % 2 === 0) { cf.add(cy(0.0125, 0.07, mat.glass, { axis: 'z', x: px, y: py, z: 0.38, seg: 8 })); cf.add(cy(0.014, 0.014, [mat.red, mat.purple, mat.yellow, mat.green][(i / 2) % 4], { axis: 'z', x: px, y: py, z: 0.42, seg: 8 })); }
  }
  const lid = new THREE.Group(); lid.position.set(-0.24, 0, 0.33); lid.rotation.y = -2.7;
  lid.add(cy(0.16, 0.03, mat.alu, { axis: 'z', x: 0.17, seg: 24 })); lid.add(cy(0.09, 0.015, glassMat, { axis: 'z', x: 0.17, z: -0.02, seg: 20 })); lid.add(tor(0.09, 0.01, mat.chrome, { x: 0.17, z: -0.02, seg: 20 }));
  lid.add(kit.box(0.05, 0.1, 0.03, mat.dark, { x: 0.3, z: -0.02 }));
  cf.add(lid);
  cf.add(kit.screen(0.14, 0.09, 'data', { x: 0.24, y: 0.15, z: 0.321, seed: 8 }));
  for (const y of [0.04, -0.03]) cf.add(cy(0.018, 0.02, mat.dark, { axis: 'z', x: 0.24, y, z: 0.32, seg: 10 }));
  cf.add(kit.led('blue', { x: 0.3, y: 0.04, z: 0.317 })); cf.add(kit.led('green', { x: 0.3, y: -0.03, z: 0.317 }));
  cf.add(lab('REFRIGERATED CENTRIFUGE', 0.42, 0.035, '#e9e7e0', '#1b1d20', { x: 0.0, y: -0.21, z: 0.317 }));
  cf.add(kit.vent(0.3, 0.06, { x: 0.12, y: -0.15, z: 0.317 }));
  ctx.object('santrifuj', cf, { view: { pos: [B2 + 0.45, 0.25, 0.6], look: [B2 - 0.1, 0.0, -0.75] } });

  // ═══ Kan alma seti (HRF-2 rafının alt kısmında) ═══════════════════════
  const ks = ctx.mount('F', B2, -0.56, 0.0);
  ks.add(kit.rbox(0.46, 0.3, 0.05, 0.03, mat.fabric, { x: -0.1, z: 0.04 }));
  ks.add(kit.box(0.46, 0.1, 0.012, mat.blue, { x: -0.1, y: 0.13, z: 0.075, rx: -0.25 }));
  ks.add(kit.box(0.1, 0.03, 0.006, mat.velcroYellow, { x: -0.1, y: 0.01, z: 0.068 }));
  // tüp tutucu ve renkli kapaklı tüpler
  ks.add(kit.rbox(0.24, 0.12, 0.05, 0.01, mat.white, { x: 0.2, y: 0.11, z: 0.04 }));
  for (let i = 0; i < 6; i++) { const x = 0.12 + (i % 3) * 0.07, y = 0.14 - Math.floor(i / 3) * 0.06; ks.add(cy(0.011, 0.07, glassMat, { axis: 'z', x, y, z: 0.09, seg: 8 })); ks.add(cy(0.0125, 0.016, [mat.red, mat.purple, mat.yellow, mat.green, mat.blue, mat.orange][i], { axis: 'z', x, y, z: 0.13, seg: 8 })); }
  // turnike (mavi lastik), kelebek iğneler, gazlı bez
  ks.add(tor(0.04, 0.007, mat.blue, { x: 0.12, y: -0.07, z: 0.04 })); ks.add(tor(0.028, 0.007, mat.blue, { x: 0.12, y: -0.07, z: 0.042 }));
  for (let i = 0; i < 3; i++) {
    const x = 0.23 + i * 0.075;
    ks.add(kit.box(0.03, 0.012, 0.004, mat.orange, { x, y: -0.07, z: 0.04 })); ks.add(cy(0.003, 0.05, mat.chrome, { x, y: -0.1, z: 0.04, seg: 6 }));
    ks.add(kit.tube([[x, -0.065, 0.042], [x + 0.02, -0.02, 0.05], [x, 0.0, 0.043]], 0.0025, mat.glass));
  }
  for (let i = 0; i < 4; i++) ks.add(kit.box(0.04, 0.04, 0.006, mat.white, { x: -0.24 + i * 0.012, y: -0.18, z: 0.03 + i * 0.006 }));
  // keskin atık kabı
  ks.add(kit.box(0.13, 0.2, 0.1, mat.yellow, { x: 0.38, y: -0.02, z: 0.055 })); ks.add(kit.box(0.14, 0.04, 0.11, mat.black, { x: 0.38, y: 0.1, z: 0.055 }));
  ks.add(lab('SHARPS', 0.1, 0.035, '#ffffff', '#14171a', { x: 0.38, y: -0.04, z: 0.106 }));
  ks.add(kit.velcro({ x: -0.34, y: 0.1, z: 0.002 }));
  ctx.object('kan-seti', ks, { view: { pos: [B2 + 0.35, 0.05, 0.8], look: [B2 - 0.1, -0.5, -1.0] } });

  // ═══ Acil durum donanımı (kıç duvar, +x ucu) ═════════════════════════
  const em = ctx.mount('A', 2.7, 0.15, 0.02);
  em.add(kit.fireExt({ x: -0.25, y: -0.1 }));
  em.add(kit.rbox(0.3, 0.36, 0.14, 0.04, mat.orange, { x: 0.18, y: -0.05, z: 0.09 }));
  em.add(lab('PBA', 0.14, 0.06, '#ffffff', '#14171a', { x: 0.18, y: -0.05, z: 0.162 }));
  em.add(lab('EMERGENCY · ACİL', 0.56, 0.08, '#b8ff9a', '#143a14', { y: 0.3, z: 0.012, glow: true }));
  em.add(kit.tube([[0.18, -0.22, 0.1], [0.1, -0.4, 0.14], [-0.1, -0.5, 0.1]], 0.012, mat.dark));
  ctx.object('columbus-acil', em, { view: { pos: [2.1, 0.1, -0.35], look: [2.72, 0.1, 1.0] } });

  // ═══ Ayrıntılar: çantalar, tutamaklar, kameralar, kapak tabelaları ═══════
  const bag = (letter, x, t, w, h, d, label, lift = 0.03) => {
    const g = ctx.mount(letter, x, t, lift);
    g.add(kit.ctb(w, h, d, { z: d / 2 + 0.01, label }));
    g.add(kit.strap([-w / 2, 0.0, 0.01], [w / 2, 0.0, 0.01], { mat: mat.blue }));
    return g;
  };
  bag('F', -2.7, -0.2, 0.5, 0.4, 0.25, 'CTB 1011'); bag('F', -2.7, 0.35, 0.5, 0.25, 0.25, false);
  bag('F', 2.7, -0.3, 0.5, 0.42, 0.25, 'CTB 1019'); bag('A', -2.75, -0.35, 0.5, 0.4, 0.25, false); bag('A', 3.0, -0.6, 0.42, 0.3, 0.22, false);
  const bd = ctx.mount('D', 2.75, 0, 0.03);
  bd.add(kit.ctb(0.5, 0.42, 0.25, { x: 0.0, y: 0.5, z: 0.13, label: false })); bd.add(kit.ctb(0.42, 0.3, 0.22, { x: 0.0, y: -0.45, z: 0.12, label: false }));
  bd.add(kit.strap([-0.5, 0.0, 0.02], [0.5, 0.0, 0.02], { mat: mat.blue }));
  const bd2 = ctx.mount('D', -2.75, 0.3, 0.03); bd2.add(kit.ctb(0.5, 0.42, 0.25, { z: 0.13, label: false }));
  // tutamaklar (mavi, ABD tarafı)
  const hr = (letter, x, t, len, rz = Math.PI / 2) => { const g = ctx.mount(letter, x, t, 0.01); g.add(rail(len, { rz })); };
  for (const x of [-2.85, 2.95]) hr('F', x, 0.0, 0.6);
  for (const x of [-2.45, 2.4]) hr('A', x, 0.7, 0.5);
  for (const x of [-2.6, 2.6]) { hr('O', x, 0.0, 0.6); hr('D', x, -0.7, 0.6); }
  // kameralar, havalandırma, cırt cırtlar
  const cam1 = ctx.mount('A', -2.4, 0.78, 0.02); cam1.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam1.add(kit.camera({ z: 0.16, rx: 0.3, ry: 0.5 }));
  const cam2 = ctx.mount('F', 2.5, 0.78, 0.02); cam2.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam2.add(kit.camera({ z: 0.16, rx: 0.3, ry: -0.5 }));
  const vt1 = ctx.mount('F', -2.45, -0.55, 0.01); vt1.add(kit.vent(0.4, 0.16)); vt1.add(kit.velcro({ x: 0.3, y: 0.02, yellow: true })); vt1.add(kit.velcro({ x: 0.3, y: -0.06 }));
  const vt2 = ctx.mount('A', 2.2, -0.62, 0.01); vt2.add(kit.vent(0.4, 0.16)); vt2.add(kit.velcro({ x: 0.3, y: 0.02 }));
  // duvar laptopu (prosedür ekranı) kol üzerinde
  const pc = ctx.mount('F', -2.55, 0.35, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.05, 0.22], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.05, z: 0.3, rx: 0.5, screen: 'procedure', open: 100 }));
  // kablo demetleri rafların üstünde
  const cab = ctx.mount('O', -0.5, 0.95, 0.02);
  cab.add(kit.tube([[-1.5, 0, 0.02], [-0.5, 0.03, 0.06], [0.5, -0.02, 0.05], [1.5, 0.0, 0.03]], 0.02, mat.fabric, { seg: 24 }));
  // kablo demetleri ve cırt cırtlar uç bölgelerinde
  for (const [l, x, t, y1, y2] of [['F', -2.3, 0.0, 0.8, -0.8], ['A', 2.3, 0.0, 0.8, -0.8], ['A', -2.25, 0.0, 0.8, -0.8], ['F', 2.25, 0.0, 0.8, -0.8]]) {
    const g = ctx.mount(l, x, t, 0.015); g.add(kit.tube([[0, y1, 0.01], [0.02, 0.2, 0.03], [-0.02, -0.3, 0.03], [0, y2, 0.01]], 0.014, mat.fabric, { seg: 18 }));
    for (const yy of [0.55, 0.0, -0.5]) g.add(kit.box(0.07, 0.025, 0.02, mat.dark, { y: yy, z: 0.02 }));
  }
  for (const [l, x, t] of [['O', -2.9, -0.4], ['O', 2.9, 0.4], ['D', -2.4, 0.45], ['D', 2.35, -0.4], ['O', -2.2, 0.2]]) { const g = ctx.mount(l, x, t, 0.005); g.add(kit.velcro({ yellow: true })); g.add(kit.velcro({ x: 0.07 })); g.add(kit.velcro({ x: 0.14, yellow: true })); }
  // kapak tabelaları (Harmony ucu / kapalı uç)
  const endA = ctx.mountEnd('x-', 0.94, 0, 0.012); endA.add(kit.text('NODE 2 · HARMONY', { h: 0.04, bg: '#f4f2ea' }));
  const endB = ctx.mountEnd('x+', 0.94, 0, 0.012); endB.add(kit.text('COLUMBUS · ESA', { h: 0.045, bg: '#f4f2ea' }));
  { const g = ctx.mountEnd('x+', 0.0, 0.0, 0.01); g.add(rail(0.6, { rz: Math.PI / 2, y: 0.0, x: 0.8 })); }
  const eb = ctx.mountEnd('x+', -0.75, 0.62, 0.02); eb.add(kit.ctb(0.5, 0.4, 0.25, { z: 0.13, label: false })); eb.add(kit.strap([-0.3, 0, 0.01], [0.3, 0, 0.01], { mat: mat.blue }));
  const eb2 = ctx.mountEnd('x+', -0.75, -0.62, 0.02); eb2.add(kit.ctb(0.5, 0.4, 0.25, { z: 0.13, label: false }));
  const eb3 = ctx.mountEnd('x+', 0.0, 0.0, 0.01);
  eb3.add(kit.rbox(0.5, 0.28, 0.02, 0.03, mat.panel, { y: 0.55, z: 0.01 })); eb3.add(lab('ESA', 0.36, 0.1, '#1f4e79', '#ffffff', { y: 0.55, z: 0.025 }));

  // ═══ Hemşire modu sahneleri ═══════════════════════════════════════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  const part = (fig, key, lx, ly, lz) => { fig.updateMatrixWorld(true); return fig.userData.parts[key].localToWorld(V(lx, ly, lz)); };
  // figürün bir noktasını (parça yerel koordinatı) hedef dünya noktasına taşır
  const pin = (fig, key, local, target) => { const p = part(fig, key, ...local); fig.position.add(target.clone().sub(p)); fig.updateMatrixWorld(true); };
  const footLoops = (x, z, ry = 0) => {
    const g = ctx.mount('D', x, z, 0.0);
    g.add(kit.box(0.34, 0.14, 0.02, mat.alu, { z: 0.01 }));
    for (const s of [-1, 1]) g.add(tor(0.05, 0.011, mat.velcroBlue, { x: s * 0.08, z: 0.02, rx: Math.PI / 2, arc: Math.PI }));
    return g;
  };

  // 1) Ultrason: boyun (iç juguler ven) taraması, yerden uzman kılavuzluğunda
  {
    const g = new THREE.Group();
    const calm = { spine: 0.15, head: [0.08, 0], sh: [[0.35, 0.22, 0], [0.35, 0.22, 0]], el: [0.9, 0.9], hip: [[0.72, 0.16], [0.72, 0.16]], kn: [0.95, 0.95], foot: [0.45, 0.45] };
    const patient = kit.figure({ pose: calm, shirt: 0x5b5f66, pants: 0xb7a47f, skin: 0xb98562, hair: 0x1d1612, x: -0.3, y: -0.2, z: -0.5 });
    kit.aim(patient, [-1, 0.0, 0.25], [0, 1, 0]); g.add(patient);
    const nurse = kit.figure({ ...NURSE, pose: 'reach', skin: 0xe2b896, hair: 0x5a3b22, x: -1.0, y: -0.2, z: -0.5 });
    kit.aim(nurse, [1, 0.0, 0.25], [0, 1, 0]); g.add(nurse);
    // sonda: hemşirenin sağ elinde, hastanın boynunun kameraya bakan yanında
    const c = part(patient, 'head', 0.052, -0.03, 0.012);
    const dir = part(patient, 'head', 0.152, -0.03, 0.012).sub(c).normalize();
    pin(nurse, 'elR', [0, -0.3, 0], c.clone().addScaledVector(dir, 0.075));
    const probe = kit.group([kit.rbox(0.04, 0.11, 0.03, 0.012, mat.lightgrey, { y: 0.07 }), kit.box(0.045, 0.02, 0.035, mat.black, { y: 0.0 }), kit.box(0.045, 0.004, 0.035, mat.skyblue, { y: -0.012 })], { x: c.x, y: c.y, z: c.z });
    probe.quaternion.setFromUnitVectors(V(0, 1, 0), dir); g.add(probe);
    // sonda kablosu: duvardaki Ultrason 2 birimine
    const ce = c.clone().addScaledVector(dir, 0.15);
    g.add(kit.tube([ce.toArray(), [ce.x - 0.05, ce.y + 0.1, ce.z - 0.3], [-0.85, 0.82, -0.76], [-1.28, 0.45, -0.68]], 0.007, mat.black, { seg: 30 }));
    // ayak halkaları (zemin)
    for (const f of [patient, nurse]) g.add(footLoops(f.position.x + 0.05, f.position.z));
    // ikinci ekran ve yer (sonografist) bağlantısı: duvarda kollu monitör + dizüstü, kameraya çevrili
    const mon = ctx.mount('F', 0.28, 0.3, 0.02); mon.rotation.y = 0.5;
    mon.add(kit.strap([0, 0, 0], [0, 0, 0.18], { mat: mat.dark, r: 0.012 }));
    mon.add(kit.rbox(0.38, 0.26, 0.03, 0.02, mat.dark, { z: 0.2 })); mon.add(kit.screen(0.34, 0.22, 'ultrasound', { z: 0.218, seed: 14 }));
    g.add(mon);
    const gl = ctx.mount('F', 0.28, -0.12, 0.02); gl.rotation.y = 0.5;
    gl.add(kit.strap([0, 0, 0], [0, 0.04, 0.18], { mat: mat.dark, r: 0.012 }));
    gl.add(kit.laptop({ y: 0.04, z: 0.26, rx: 0.5, open: 100, screen: (cv, W, H) => {
      cv.fillStyle = '#10161f'; cv.fillRect(0, 0, W, H); cv.fillStyle = '#26364d'; cv.fillRect(W * 0.06, H * 0.1, W * 0.62, H * 0.8);
      cv.fillStyle = '#d8dde4'; cv.beginPath(); cv.arc(W * 0.37, H * 0.38, H * 0.17, 0, 7); cv.fill(); cv.fillRect(W * 0.27, H * 0.58, W * 0.2, H * 0.32);
      cv.fillStyle = '#3b8fd6'; cv.fillRect(W * 0.72, H * 0.1, W * 0.22, H * 0.36); cv.fillStyle = '#ffd166'; cv.fillRect(W * 0.72, H * 0.54, W * 0.22, H * 0.36);
      cv.fillStyle = '#90be6d'; cv.beginPath(); cv.arc(W * 0.1, H * 0.16, W * 0.02, 0, 7); cv.fill();
    } }));
    g.add(gl);
    ctx.scene('ultrason', g, { view: { pos: [-0.45, 0.2, 1.0], look: [-0.65, 0.05, -0.5] } });
  }

  // 2) Kan alma: damar yolu (kelebek iğne), kolu sabitlenmiş mürettebat, açık santrifüj yanında
  {
    const g = new THREE.Group();
    const armPose = { spine: 0.1, head: [0.1, 0.5], sh: [[0.3, 1.4, 0], [0.4, 0.15, 0]], el: [0.25, 1.2], hip: [[0.72, 0.16], [0.72, 0.16]], kn: [0.95, 0.95], foot: [0.45, 0.45] };
    const patient = kit.figure({ pose: armPose, shirt: 0xb9432f, pants: 0x27324a, skin: 0xd8a27a, hair: 0x2b211b, x: -1.2, y: -0.2, z: -0.25 });
    kit.aim(patient, [0.1, 0.0, 1], [0, 1, 0]); g.add(patient);
    const nurse = kit.figure({ ...NURSE, pose: 'hold', skin: 0xe2b896, hair: 0x2b211b, x: -0.4, y: -0.2, z: -0.5 });
    kit.aim(nurse, [-0.1, 0.0, 1], [0, 1, 0]); g.add(nurse);
    // hastanın sol kolunun dirsek içi (antekübital): hemşirenin sağ eli burada
    const ac = part(patient, 'elL', 0, 0.0, 0.045);
    pin(nurse, 'elR', [0, -0.3, 0], ac.clone().add(V(0, 0.02, 0.04)));
    for (const f of [patient, nurse]) g.add(footLoops(f.position.x + 0.05, f.position.z + 0.1));
    // kol desteği: yastıklı tahta, cırt bantla; rafa bağlı destek kolu
    const fa = part(patient, 'elL', 0, -0.14, 0);
    const brd = kit.group([kit.rbox(0.56, 0.07, 0.1, 0.02, mat.navy), kit.box(0.54, 0.008, 0.09, mat.velcroYellow, { y: 0.039 })], { x: fa.x + 0.0, y: fa.y - 0.075, z: fa.z });
    g.add(brd);
    for (const dx of [-0.16, 0.12]) g.add(kit.strap([fa.x + dx, fa.y - 0.07, fa.z + 0.045], [fa.x + dx, fa.y + 0.05, fa.z + 0.045], { mat: mat.velcroBlue, r: 0.013 }));
    g.add(kit.tube([[fa.x + 0.2, fa.y - 0.08, fa.z - 0.04], [fa.x + 0.22, fa.y - 0.2, fa.z - 0.3], [fa.x + 0.22, fa.y - 0.2, -0.99]], 0.014, mat.alu));
    // turnike üst kolda
    const ua = part(patient, 'shL', 0, -0.17, 0);
    g.add(tor(0.05, 0.01, mat.blue, { x: ua.x, y: ua.y, z: ua.z, ry: Math.PI / 2 }));
    // kelebek iğne + tüp tutucu (hemşirenin sağ elinde)
    const nd = part(nurse, 'elR', 0, -0.3, 0);
    g.add(kit.group([cy(0.004, 0.06, mat.chrome, { axis: 'z', z: 0.03 }), kit.box(0.035, 0.014, 0.004, mat.orange, { z: -0.02 }), cy(0.012, 0.07, mat.glass, { axis: 'z', z: -0.08, seg: 8 }), cy(0.0125, 0.016, mat.purple, { axis: 'z', z: -0.12, seg: 8 })], { x: nd.x, y: nd.y, z: nd.z + 0.03, rx: -0.5 }));
    // sol elinde ikinci tüp seti
    const nl = part(nurse, 'elL', 0, -0.3, 0);
    g.add(kit.group([kit.rbox(0.16, 0.06, 0.03, 0.01, mat.white), ...[0, 1, 2, 3].map((i) => cy(0.011, 0.07, mat.glass, { axis: 'z', x: -0.055 + i * 0.037, z: 0.045, seg: 8 })), ...[0, 1, 2, 3].map((i) => cy(0.0125, 0.016, [mat.red, mat.yellow, mat.green, mat.purple][i], { axis: 'z', x: -0.055 + i * 0.037, z: 0.085, seg: 8 }))], { x: nl.x, y: nl.y, z: nl.z + 0.02 }));
    ctx.scene('kan-alma', g, { view: { pos: [-0.45, 0.2, 1.0], look: [-0.7, 0.0, -0.4] } });
  }
}
