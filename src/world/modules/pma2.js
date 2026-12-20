// PMA-2 (Pressurized Mating Adapter 2) + IDA-2 (Uluslararası Kenetlenme Adaptörü): Harmony'nin ileri ucunda Dragon'a açılan geçit.
// Yerel çerçeve: +x = istasyonun ilerisi (Dragon ucu, yuvarlak kapak), −x = Harmony ucu (kare kapak). Duvarlar: O, D, S (+z), P (−z).
// Orta hat (|y|,|z| < 0,45) boş bırakılır; ekipman duvardan en çok ~0,15 m öne çıkar.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const W = 0.62, X0 = ctx.x0, X1 = ctx.x1;

  const rib = (g, x, w = 0.07, d = 0.06) => {
    g.add(kit.box(w, d, 2 * W, mat.alu, { x, y: W - d / 2 }));
    g.add(kit.box(w, d, 2 * W, mat.alu, { x, y: -W + d / 2 }));
    for (const s of [-1, 1]) g.add(kit.box(w, 2 * W - 2 * d, d, mat.alu, { x, z: s * (W - d / 2) }));
    for (const sy of [-1, 1]) for (const sz of [-1, 1]) g.add(kit.cyl(0.018, 0.02, mat.steel, { axis: 'x', x: x - w / 2 - 0.005, y: sy * (W - d - 0.03), z: sz * (W - d - 0.03), seg: 8 }));
    g.add(kit.box(w + 0.004, 0.012, 2 * W - 0.02, mat.yellow, { x, y: W - d - 0.006 }));
  };

  // ── PMA-2 tüneli (tıklanabilir) ───────────────────────────────────────────────
  const tun = ctx.add(new THREE.Group());
  for (const x of [-0.62, -0.18]) rib(tun, x);
  const pl = ctx.mount('P', 0, 0.28, 0.0);
  pl.add(kit.rbox(0.44, 0.3, 0.012, 0.02, mat.black, { x: 0.05, z: 0.008 }));
  pl.add(kit.text('PMA-2', { h: 0.085, x: 0.05, y: 0.03, z: 0.016, bg: null, color: '#f4f2ea', weight: 700 }));
  pl.add(kit.text('PRESSURIZED MATING\nADAPTER 2', { h: 0.02, x: 0.05, y: -0.08, z: 0.016, bg: null, color: '#cfd6de' }));
  pl.add(kit.text('◀ HARMONY', { h: 0.045, x: -0.83, z: 0.012, bg: '#1f4e79', color: '#ffffff' }));
  pl.add(kit.text('DRAGON ▶', { h: 0.045, x: 0.55, z: 0.012, bg: '#f4f2ea' }));
  tun.add(pl);
  const dp = ctx.mount('S', -0.15, 0.05, 0.0);
  dp.add(kit.box(0.34, 0.2, 0.012, mat.alu, { z: 0.006 }));
  dp.add(kit.text('PMA-2\nSTS-88 · 1998', { h: 0.034, z: 0.014, bg: '#f4f2ea' }));
  for (const [x, y] of [[-0.15, 0.08], [0.15, 0.08], [-0.15, -0.08], [0.15, -0.08]]) dp.add(kit.cyl(0.007, 0.01, mat.steel, { axis: 'z', x, y, z: 0.014, seg: 6 }));
  tun.add(dp);
  ctx.object('pma2-tunel', tun, { view: { pos: [0.88, 0.12, 0.12], look: [-0.4, 0.05, -0.2] } });

  // ── IDA-2 kenetlenme halkası (tıklanabilir): Dragon ucuna yakın kilit halkası, mandallar, işaretler ──
  const ida = ctx.add(new THREE.Group());
  const xr = 0.86, rw = 0.1, rd = 0.09;
  ida.add(kit.box(rw, rd, 2 * W, mat.white, { x: xr, y: W - rd / 2 }));
  ida.add(kit.box(rw, rd, 2 * W, mat.white, { x: xr, y: -W + rd / 2 }));
  for (const s of [-1, 1]) ida.add(kit.box(rw, 2 * W - 2 * rd, rd, mat.white, { x: xr, z: s * (W - rd / 2) }));
  // halkanın iç kenarında sarı-siyah uyarı şeridi ve mandallar (kilit kancaları)
  const e = W - rd;
  ida.add(kit.box(rw + 0.004, 0.012, 2 * e, mat.yellow, { x: xr, y: e - 0.006 }));
  ida.add(kit.box(rw + 0.004, 0.012, 2 * e, mat.yellow, { x: xr, y: -e + 0.006 }));
  for (const s of [-1, 1]) ida.add(kit.box(rw + 0.004, 2 * e, 0.012, mat.yellow, { x: xr, z: s * (e - 0.006) }));
  const latch = (y, z, ry) => ida.add(kit.box(0.055, 0.05, 0.05, mat.steel, { x: xr - 0.05, y, z, rx: ry }));
  for (const a of [-0.38, 0, 0.38]) { latch(e - 0.03, a, 0); latch(-e + 0.03, a, 0); latch(a, e - 0.03, 0); latch(a, -e + 0.03, 0); }
  // hedef işaretleri: halkanın yan yüzünde (Dragon ucuna bakan) uyarı etiketi
  const t1 = ctx.mount('S', xr - 0.3, 0.2, 0.0);
  t1.add(kit.text('IDA-2', { h: 0.07, z: 0.012, bg: '#f4f2ea' }));
  t1.add(kit.text('INTERNATIONAL DOCKING ADAPTER', { h: 0.02, y: -0.1, z: 0.012, bg: '#f4f2ea' }));
  ida.add(t1);
  // güç ve veri kabloları (IDA'yı PMA-2'ye bağlayan demetler)
  ida.add(kit.tube([[xr - 0.1, 0.5, 0.55], [xr - 0.3, 0.52, 0.57], [0.4, 0.5, 0.57]], 0.016, mat.black));
  ida.add(kit.tube([[xr - 0.1, 0.5, 0.5], [xr - 0.3, 0.52, 0.52], [0.4, 0.5, 0.53]], 0.016, mat.kapton));
  ida.add(kit.box(0.12, 0.08, 0.06, mat.dark, { x: xr - 0.18, y: 0.45, z: 0.56 }));
  ida.add(kit.led('green', { x: xr - 0.18, y: 0.5, z: 0.545 }));
  ctx.object('pma2-ida', ida, { view: { pos: [-0.3, 0.08, 0.0], look: [0.95, 0.0, 0.3] } });

  // ── Süs ───────────────────────────────────────────────────────────────────────
  const bag = (g, x, y, w, h, label) => {
    g.add(kit.ctb(w, h, 0.12, { x, y, z: 0.06, label }));
    g.add(kit.strap([x - w * 0.5 - 0.02, y + h * 0.18, 0.13], [x + w * 0.5 + 0.02, y + h * 0.18, 0.13], { mat: mat.blue, r: 0.008 }));
    g.add(kit.strap([x - w * 0.5 - 0.02, y - h * 0.3, 0.13], [x + w * 0.5 + 0.02, y - h * 0.3, 0.13], { mat: mat.blue, r: 0.008 }));
  };
  const pw = ctx.mount('P', 0, 0, 0.0);
  bag(pw, -0.55, -0.12, 0.5, 0.4, 'CTB 2011'); bag(pw, 0.0, -0.12, 0.5, 0.4, 'CTB 2012');
  const sw = ctx.mount('S', 0, 0, 0.0);
  bag(sw, -0.5, 0.05, 0.5, 0.4, 'CTB 2020'); bag(sw, 0.05, -0.2, 0.4, 0.28, 'CREW SUPPLIES');
  sw.add(kit.velcro({ x: 0.3, y: 0.3, z: 0.004 })); sw.add(kit.velcro({ x: 0.3, y: 0.22, z: 0.004, yellow: true }));
  const dw = ctx.mount('D', 0, 0, 0.0);
  bag(dw, -0.45, 0.0, 0.55, 0.4, 'CTB 2031');
  for (const m of [ctx.mount('P', 0, 0, 0.0), ctx.mount('S', 0, 0, 0.0)]) for (const x of [-0.85, 0.5]) m.add(kit.handrail(0.5, { x, y: 0.0, rz: Math.PI / 2 }));
  const ho = ctx.mount('O', 0, 0, 0.0);
  ho.add(kit.vent(0.36, 0.14, { x: -0.5, y: 0.3, z: 0.008 })); ho.add(kit.vent(0.36, 0.14, { x: 0.4, y: -0.3, z: 0.008 }));
  ho.add(kit.camera({ x: 0.0, y: -0.38, z: 0.07, s: 0.8 }));
  ctx.add(kit.tube([[X0 + 0.12, 0.55, -0.55], [-0.4, 0.57, -0.56], [0.2, 0.55, -0.55], [X1 - 0.2, 0.56, -0.55]], 0.016, mat.black));
  ctx.add(kit.tube([[X0 + 0.12, -0.55, 0.56], [0.0, -0.57, 0.57], [X1 - 0.2, -0.55, 0.56]], 0.02, mat.skyblue));
  const ds = ctx.mount('P', 0, 0, 0.0);
  ds.add(kit.led('green', { x: -0.35, y: -0.42, z: 0.012 })); ds.add(kit.led('amber', { x: -0.31, y: -0.42, z: 0.012 }));
}
