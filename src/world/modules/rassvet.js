// Rassvet (MRM-1): Zarya'nın nadir kapağından aşağı sarkan dikey modül; depo, deney çalışma istasyonu ve Soyuz/Progress kenetlenme noktası.
// Yerel çerçeve: +x = nadir (aşağı), x = −3 üst uç (Zarya'ya kapak), x = +3 alt uç (kenetlenme kapağı); +y = ileri (kamera "yukarı"sı), +z = sancak.
// Montaj çerçeveleri: S duvarında X = −x, P duvarında X = +x (Y = yerel y); F duvarında X = +x, Y = +z; A duvarında X = +x, Y = −z.
// Kesit sekizgen (iç teğet yarıçapı 0,8 m): düz duvar yüzü yalnızca ±0,4 m genişliğinde.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const redGuard = kit.color(0xbf392c, 0.6);

  const plate = (g, w, h, m = mat.rsPanel) => {
    g.add(kit.rbox(w, h, 0.03, 0.05, m, { z: 0.015 }));
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) g.add(kit.cyl(0.011, 0.012, mat.steel, { axis: 'z', x: sx * (w / 2 - 0.035), y: sy * (h / 2 - 0.035), z: 0.034, seg: 8 }));
  };

  // ── 1) Depo: ağlı çantalar (sancak duvarı) ────────────────────────────
  const depo = ctx.mount('S', -0.9, 0, 0.02);
  plate(depo, 1.2, 0.78);
  const bags = [[-0.3, 0.2, 0.52, 0.3, 'ГРУЗ'], [0.3, 0.2, 0.52, 0.3, false], [-0.3, -0.17, 0.52, 0.34, false], [0.3, -0.17, 0.52, 0.34, 'ОТХОДЫ']];
  for (const [x, y, w, h, label] of bags) depo.add(kit.ctb(w, h, 0.17, { x, y, z: 0.115, label }));
  for (const y of [0.37, 0.0, -0.37]) depo.add(kit.strap([-0.58, y, 0.205], [0.58, y, 0.205], { mat: mat.dark, r: 0.005 }));
  for (const x of [-0.58, 0, 0.58]) depo.add(kit.strap([x, 0.37, 0.205], [x, -0.37, 0.205], { mat: mat.dark, r: 0.005 }));
  depo.add(kit.velcro({ x: 0.5, y: 0.33, z: 0.036, yellow: true }));
  ctx.object('rassvet-depo', depo, { view: { pos: [0.6, 0.0, -0.4], look: [-0.9, 0.0, 0.8] } });

  // ── 2) Deney iş istasyonu: eldivenli kabin + termostat (iskele duvarı) ─
  const ws = ctx.mount('P', 0.5, 0, 0.02);
  // eldivenli kabin (glovebox)
  ws.add(kit.rbox(1.05, 0.7, 0.28, 0.04, mat.lightgrey, { x: 0.38, y: 0, z: 0.14 }));
  ws.add(kit.rbox(0.74, 0.32, 0.01, 0.03, kit.color(0xcfd6dc, 0.8), { x: 0.3, y: 0.07, z: 0.281 }));        // iç yüzey (açık gri)
  ws.add(kit.rbox(0.7, 0.3, 0.012, 0.03, mat.glass, { x: 0.3, y: 0.07, z: 0.292 }));                         // ön cam
  for (const [x, y, w, h] of [[0.3, 0.235, 0.78, 0.03], [0.3, -0.095, 0.78, 0.03], [-0.07, 0.07, 0.03, 0.3], [0.67, 0.07, 0.03, 0.3]]) ws.add(kit.box(w, h, 0.02, mat.alu, { x, y, z: 0.29 }));
  for (const x of [0.12, 0.48]) {
    ws.add(kit.torus(0.062, 0.012, mat.alu, { x, y: -0.22, z: 0.286 }));
    ws.add(kit.cyl(0.058, 0.04, mat.rubber, { axis: 'z', x, y: -0.22, z: 0.3, seg: 18 }));
    ws.add(kit.cyl(0.036, 0.042, mat.black, { axis: 'z', x, y: -0.22, z: 0.302, seg: 14 }));
  }
  ws.add(kit.text('ПЕРЧАТОЧНЫЙ БОКС', { h: 0.034, x: 0.3, y: 0.3, z: 0.284, bg: '#f4f2ea' }));
  ws.add(kit.box(0.2, 0.62, 0.05, mat.dark, { x: 0.82, y: 0, z: 0.295 }));
  ws.add(kit.screen(0.16, 0.11, 'data', { x: 0.82, y: 0.2, z: 0.322, seed: 41 }));
  for (let i = 0; i < 3; i++) ws.add(kit.led(['green', 'green', 'amber'][i], { x: 0.76 + i * 0.06, y: 0.08, z: 0.322 }));
  for (let i = 0; i < 3; i++) ws.add(kit.box(0.04, 0.04, 0.02, mat.steel, { x: 0.76 + i * 0.06, y: -0.04, z: 0.326 }));
  ws.add(kit.tube([[0.9, -0.28, 0.3], [0.95, -0.2, 0.36], [0.95, 0.0, 0.35], [0.9, 0.2, 0.3]], 0.012, mat.dark));
  // termostat (kuluçka) birimi
  ws.add(kit.rbox(0.62, 0.5, 0.22, 0.04, mat.white, { x: -0.5, y: -0.04, z: 0.11 }));
  ws.add(kit.rbox(0.44, 0.3, 0.01, 0.03, mat.glass, { x: -0.5, y: 0.0, z: 0.226 }));
  ws.add(kit.box(0.46, 0.32, 0.008, mat.dark, { x: -0.5, y: 0.0, z: 0.218 }));
  ws.add(kit.box(0.025, 0.14, 0.03, mat.steel, { x: -0.76, y: 0.0, z: 0.24 }));
  ws.add(kit.text('ТЕРМОСТАТ', { h: 0.03, x: -0.5, y: 0.17, z: 0.222, bg: '#f4f2ea' }));
  ws.add(kit.screen(0.12, 0.06, 'data', { x: -0.5, y: -0.14, z: 0.224, seed: 43 }));
  ws.add(kit.led('green', { x: -0.7, y: -0.14, z: 0.224 })); ws.add(kit.led('amber', { x: -0.65, y: -0.14, z: 0.224 }));
  ctx.object('rassvet-is-istasyonu', ws, { view: { pos: [-1.2, 0.0, 0.4], look: [0.55, 0.0, -0.8] } });

  // ── 3) Kenetlenme noktası (alt uç, nadir): kapalı Soyuz/Progress kapağı ──
  const dp = ctx.mountEnd('x+', 0, 0, 0);
  dp.add(kit.roundHatchRing(0.8));
  dp.add(kit.roundHatchDoor(0.8, { z: 0.04 }));
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; dp.add(kit.box(0.07, 0.035, 0.03, mat.steel, { x: Math.cos(a) * 0.4, y: Math.sin(a) * 0.4, z: 0.08, rz: a })); }
  dp.add(kit.cyl(0.03, 0.04, mat.alu, { axis: 'z', z: 0.1, seg: 12 }));
  dp.add(kit.text('СТЫКОВОЧНЫЙ УЗЕЛ · НАДИР', { h: 0.04, y: 0.72, z: 0.012, bg: '#f4f2ea' }));
  dp.add(kit.box(0.5, 0.12, 0.04, mat.dark, { y: -0.7, z: 0.03 }));
  dp.add(kit.cyl(0.04, 0.02, mat.white, { axis: 'z', x: -0.12, y: -0.7, z: 0.052, seg: 16 }));
  dp.add(kit.box(0.004, 0.035, 0.004, mat.black, { x: -0.12, y: -0.7, z: 0.064, rz: 0.6 }));
  dp.add(kit.led('green', { x: 0.05, y: -0.7, z: 0.052 })); dp.add(kit.led('red', { x: 0.11, y: -0.7, z: 0.052 })); dp.add(kit.led('amber', { x: 0.17, y: -0.7, z: 0.052 }));
  dp.add(kit.tube([[0.2, -0.64, 0.05], [0.4, -0.5, 0.1], [0.5, -0.3, 0.06]], 0.012, mat.dark));
  ctx.object('rassvet-liman', dp, { view: { pos: [1.0, 0.0, 0.0], look: [3.0, 0.0, 0.0] } });

  // ══ Dekor (tıklanamaz) ═════════════════════════════════════════════
  const rail = (letter, x, t, len = 0.8) => { const g = ctx.mount(letter, x, t, 0.0); g.add(kit.handrail(len, { mat: mat.alu })); };
  for (const [l, x, t, len] of [['S', 0.5, 0.25], ['S', -1.9, -0.2], ['S', 1.8, 0.0], ['P', -1.2, 0.2], ['P', 1.9, -0.25, 0.5], ['P', -2.0, 0.0], ['F', -0.6, 0.3], ['A', 0.9, 0.2], ['A', -1.6, -0.3]]) rail(l, x, t, len);
  const mini = (letter, x, t, w, h, d) => { const g = ctx.mount(letter, x, t, 0.02); g.add(kit.ctb(w, h, d, { z: d / 2, label: false })); g.add(kit.strap([-w * 0.48, 0, d + 0.004], [w * 0.48, 0, d + 0.004], { mat: mat.blue, r: 0.006 })); };
  mini('S', 1.1, 0.0, 0.6, 0.36, 0.18); mini('S', 2.2, -0.1, 0.55, 0.32, 0.17); mini('P', -2.2, 0.0, 0.55, 0.36, 0.17); mini('P', 2.5, -0.05, 0.5, 0.3, 0.17); mini('A', 0.3, 0.1, 0.5, 0.36, 0.18); mini('A', 2.0, -0.1, 0.5, 0.34, 0.17);
  // tavan/yer: kablo ve kanallar
  ctx.add(kit.tube([[-2.6, 0.72, 0.2], [-1.0, 0.72, 0.2], [1.0, 0.72, 0.2], [2.6, 0.72, 0.2]], 0.026, mat.dark));
  ctx.add(kit.tube([[-2.6, 0.72, -0.25], [0, 0.7, -0.27], [2.6, 0.72, -0.25]], 0.055, mat.fabric, { radial: 10 }));
  ctx.add(kit.tube([[-2.6, -0.72, 0.15], [0, -0.72, 0.15], [2.6, -0.72, 0.15]], 0.02, mat.red));
  const v1 = ctx.mount('S', 0.2, 0.2, 0.0); v1.add(kit.vent(0.35, 0.18));
  const v2 = ctx.mount('P', 1.75, 0.2, 0.0); v2.add(kit.vent(0.35, 0.18));
  const cam = ctx.mount('S', -1.9, 0.2, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.2 }));
  const pc = ctx.mount('P', 2.9, 0.1, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.05, 0.18], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.05, z: 0.26, rx: 0.5, screen: 'timeline', open: 100 }));
  for (const [l, x, t] of [['S', -0.1, -0.2], ['P', 0.3, 0.25], ['S', 2.8, 0.2]]) { const g = ctx.mount(l, x, t, 0.0); g.add(kit.velcro({ w: 0.07, h: 0.07 })); }
  const top = ctx.mountEnd('x-', 0.72, 0, 0.012); top.add(kit.text('К ЗАРЕ (ФГБ)', { h: 0.04, bg: '#f4f2ea' }));
}
