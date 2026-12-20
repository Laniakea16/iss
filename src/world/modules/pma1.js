// PMA-1 (Pressurized Mating Adapter 1): Zarya ile Unity arasındaki kısa, koyu renkli geçit tüneli; çoğunlukla depolama için kullanılır.
// Yerel çerçeve: +x = istasyonun ilerisi (Unity ucu, kare kapak), −x = Zarya ucu (yuvarlak kapak). Duvarlar: O (tavan), D (zemin), S (sancak, +z), P (iskele, −z).
// Orta hat (|y|,|z| < 0,45) boş bırakılır; ekipman duvardan en çok ~0,15 m öne çıkar.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const W = 0.62, X0 = ctx.x0, X1 = ctx.x1;

  // Yapısal halka (kaburga): kesit çevresinde dört çubuk + köşe cıvataları.
  const rib = (g, x, w = 0.07, d = 0.06) => {
    g.add(kit.box(w, d, 2 * W, mat.alu, { x, y: W - d / 2 }));
    g.add(kit.box(w, d, 2 * W, mat.alu, { x, y: -W + d / 2 }));
    for (const s of [-1, 1]) g.add(kit.box(w, 2 * W - 2 * d, d, mat.alu, { x, z: s * (W - d / 2) }));
    for (const sy of [-1, 1]) for (const sz of [-1, 1]) g.add(kit.cyl(0.018, 0.02, mat.steel, { axis: 'x', x: x - w / 2 - 0.005, y: sy * (W - d - 0.03), z: sz * (W - d - 0.03), seg: 8 }));
    g.add(kit.box(w + 0.004, 0.012, 2 * W - 0.02, mat.yellow, { x, y: W - d - 0.006 }));
  };

  // ── PMA-1 tüneli (tıklanabilir): kaburgalar, künye levhası, yön işaretleri ──────────
  const tun = ctx.add(new THREE.Group());
  for (const x of [-0.6, -0.02, 0.56]) rib(tun, x);
  // Zarya (kıç) ve Unity (ön) yönü işaretleri: iskele duvarında +X = +x
  const pl = ctx.mount('P', 0, 0.28, 0.0);
  pl.add(kit.rbox(0.44, 0.3, 0.012, 0.02, mat.black, { x: 0.27, z: 0.008 }));
  pl.add(kit.text('PMA-1', { h: 0.085, x: 0.27, y: 0.03, z: 0.016, bg: null, color: '#f4f2ea', weight: 700 }));
  pl.add(kit.text('PRESSURIZED MATING\nADAPTER 1', { h: 0.02, x: 0.27, y: -0.08, z: 0.016, bg: null, color: '#cfd6de' }));
  pl.add(kit.text('◀ ЗАРЯ', { h: 0.05, x: -0.8, z: 0.012, bg: '#e6b422' }));
  pl.add(kit.text('UNITY ▶', { h: 0.05, x: 0.8, z: 0.012, bg: '#1f4e79', color: '#ffffff' }));
  tun.add(pl);
  // Sancak duvarında künye plakası (üretici etiketi yerine genel bilgi)
  const dp = ctx.mount('S', 0.1, 0.05, 0.0);
  dp.add(kit.box(0.34, 0.2, 0.012, mat.alu, { z: 0.006 }));
  dp.add(kit.text('PMA-1\nSTS-88 · 1998', { h: 0.034, z: 0.014, bg: '#f4f2ea' }));
  for (const [x, y] of [[-0.15, 0.08], [0.15, 0.08], [-0.15, -0.08], [0.15, -0.08]]) dp.add(kit.cyl(0.007, 0.01, mat.steel, { axis: 'z', x, y, z: 0.014, seg: 6 }));
  tun.add(dp);
  ctx.object('pma1-tunel', tun, { view: { pos: [-0.88, 0.12, 0.12], look: [0.4, 0.05, -0.2] } });

  // ── Depolanan kargo (tıklanabilir): düz, kayışlı çantalar ─────────────────────
  const kar = ctx.add(new THREE.Group());
  const bag = (g, x, y, w, h, label) => {
    g.add(kit.ctb(w, h, 0.12, { x, y, z: 0.06, label }));
    g.add(kit.strap([x - w * 0.5 - 0.02, y + h * 0.18, 0.13], [x + w * 0.5 + 0.02, y + h * 0.18, 0.13], { mat: mat.blue, r: 0.008 }));
    g.add(kit.strap([x - w * 0.5 - 0.02, y - h * 0.3, 0.13], [x + w * 0.5 + 0.02, y - h * 0.3, 0.13], { mat: mat.blue, r: 0.008 }));
  };
  const pw = ctx.mount('P', 0, 0, 0.0);
  bag(pw, -0.55, -0.12, 0.5, 0.4, 'CTB 1041'); bag(pw, 0.02, -0.12, 0.5, 0.4, 'CTB 1042'); bag(pw, 0.55, -0.1, 0.3, 0.36, 'ЗИП');
  bag(pw, -0.3, -0.45, 0.4, 0.14, 'KTO');
  kar.add(pw);
  const sw = ctx.mount('S', 0, 0, 0.0);
  bag(sw, -0.45, 0.05, 0.5, 0.42, 'CTB 1057'); bag(sw, 0.2, 0.05, 0.5, 0.42, 'CTB 1058');
  sw.add(kit.velcro({ x: 0.6, y: 0.2, z: 0.004 })); sw.add(kit.velcro({ x: 0.6, y: 0.1, z: 0.004, yellow: true }));
  kar.add(sw);
  const dw = ctx.mount('D', 0, 0, 0.0);   // zemin: D çerçevesinde Y = −z
  bag(dw, -0.4, 0.0, 0.55, 0.4, 'CTB 1060'); bag(dw, 0.3, 0.0, 0.55, 0.4, 'CTB 1061');
  kar.add(dw);
  ctx.object('pma1-kargo', kar, { view: { pos: [-0.88, 0.05, 0.28], look: [0.1, -0.1, -0.62] } });

  // ── Süs: tutamaklar, kablolar, havalandırma, çıkartmalar ──────────────────────
  const hp = ctx.mount('P', 0, 0, 0.0);
  for (const x of [-0.8, 0.8]) hp.add(kit.handrail(0.5, { x, y: 0.0, rz: Math.PI / 2 }));
  const hs = ctx.mount('S', 0, 0, 0.0);
  for (const x of [-0.8, 0.8]) hs.add(kit.handrail(0.5, { x, y: 0.0, rz: Math.PI / 2 }));
  const ho = ctx.mount('O', 0, 0, 0.0);
  ho.add(kit.vent(0.36, 0.14, { x: -0.6, y: 0.3, z: 0.008 })); ho.add(kit.vent(0.36, 0.14, { x: 0.6, y: -0.3, z: 0.008 }));
  ho.add(kit.camera({ x: 0.0, y: -0.38, z: 0.07, rx: 0, s: 0.8 }));
  ctx.add(kit.tube([[X0 + 0.12, 0.55, -0.55], [-0.4, 0.57, -0.56], [0.2, 0.55, -0.55], [X1 - 0.12, 0.56, -0.55]], 0.016, mat.black));
  ctx.add(kit.tube([[X0 + 0.12, 0.5, 0.57], [-0.2, 0.52, 0.58], [0.4, 0.5, 0.57], [X1 - 0.12, 0.51, 0.57]], 0.02, mat.skyblue));
  ctx.add(kit.tube([[X0 + 0.12, -0.55, 0.56], [0.0, -0.57, 0.57], [X1 - 0.12, -0.55, 0.56]], 0.018, mat.fabric));
  const ds = ctx.mount('S', 0, 0, 0.0);
  ds.add(kit.led('green', { x: 0.62, y: -0.2, z: 0.012 })); ds.add(kit.led('amber', { x: 0.66, y: -0.2, z: 0.012 }));
  ds.add(kit.text('CAUTION · NO STOWAGE\nIN HATCH PATH', { h: 0.022, x: -0.1, y: 0.4, z: 0.012, bg: '#e6b422' }));
}
