// Prichal (UM): küresel Rus düğüm modülü. DİKEY: yerel +x = nadir, x = −1,5 (Nauka kapağı, üst) … +1,5 (alt). Sekizgen kesit, yarıçap 1,1 m.
// Altı yanaşma noktasının biri Nauka'ya bağlı; kalan beşi (dört yan + alt) kapalı kapaklarla gösterilir.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;

  // ── Beş kapalı yanaşma noktası ───────────────────────────────────────────────
  const limanlar = ctx.add(new THREE.Group());
  const door = (m, label) => {
    m.add(kit.roundHatchRing(0.62));
    m.add(kit.roundHatchDoor(0.72, { z: 0.04 }));
    m.add(kit.cyl(0.04, 0.03, mat.glass, { axis: 'z', z: 0.095, y: 0.16, seg: 12 }));            // küçük kapak penceresi
    for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + Math.PI / 4; m.add(kit.box(0.09, 0.03, 0.03, mat.steel, { x: Math.cos(an) * 0.3, y: Math.sin(an) * 0.3 - 0.0, z: 0.09, rz: an })); }
    m.add(kit.text(label, { h: 0.034, y: -0.5, z: 0.012, bg: '#f4f2ea' }));
    m.add(kit.led('green', { x: 0.45, y: 0.0, z: 0.012 })); m.add(kit.led('amber', { x: -0.45, y: 0.0, z: 0.012 }));
  };
  [['F', 'СТЫКОВОЧНЫЙ УЗЕЛ 2'], ['A', 'СТЫКОВОЧНЫЙ УЗЕЛ 3'], ['S', 'СТЫКОВОЧНЫЙ УЗЕЛ 4'], ['P', 'СТЫКОВОЧНЫЙ УЗЕЛ 5']].forEach(([L, lab]) => {
    const m = ctx.mount(L, 0.3, 0, 0); door(m, lab); limanlar.add(m);
  });
  const bottom = ctx.mountEnd('x+', 0, 0, 0); door(bottom, 'СТЫКОВОЧНЫЙ УЗЕЛ 6'); limanlar.add(bottom);
  ctx.object('prichal-limanlar', limanlar, { view: { pos: [-1.2, 0.0, 0.0], look: [1.5, 0.0, 0.0] } });

  // ── Süs: kargo çantaları, tutamaklar, kablolar, havalandırma, işaretler ────────
  const bags = ctx.mount('F', -0.75, 0, 0);
  bags.add(kit.ctb(0.5, 0.42, 0.25, { x: 0.0, y: 0.0, z: 0.13, label: 'ПРОГРЕСС' }));
  bags.add(kit.strap([-0.4, 0.1, 0.02], [0.4, 0.1, 0.02], { mat: mat.blue })); bags.add(kit.strap([-0.4, -0.1, 0.02], [0.4, -0.1, 0.02], { mat: mat.blue }));
  const bags2 = ctx.mount('S', -0.75, 0, 0);
  bags2.add(kit.ctb(0.5, 0.42, 0.25, { x: 0.0, y: 0.0, z: 0.13, label: false })); bags2.add(kit.ctb(0.42, 0.3, 0.22, { x: 0.0, y: 0.38, z: 0.12, label: 'КТО' }));
  for (const L of ['A', 'P']) { const h = ctx.mount(L, -0.8, 0, 0); h.add(kit.handrail(0.6, { y: L === 'P' ? 0.45 : 0, mat: mat.alu })); h.add(kit.velcro({ x: 0.4, y: L === 'P' ? 0.45 : 0 })); h.add(kit.velcro({ x: -0.4, y: L === 'P' ? 0.45 : 0, yellow: true })); }
  ctx.rack('P', -0.8, { style: 'avionics', seed: 2, w: 0.9, h: 0.75, label: false }).position.z += 0.0;
  const pan = ctx.mount('F', 0.9, 0.0, 0); pan.add(kit.box(0.7, 0.5, 0.05, mat.rsPanel, { z: 0.025 })); pan.add(kit.screen(0.22, 0.14, 'data', { x: -0.15, y: 0.05, z: 0.052, seed: 3 })); pan.add(kit.led('green', { x: 0.15, y: 0.1, z: 0.055 })); pan.add(kit.led('amber', { x: 0.22, y: 0.1, z: 0.055 })); pan.add(kit.box(0.5, 0.06, 0.012, mat.dark, { y: -0.15, z: 0.055 }));
  const v = ctx.mount('P', 1.0, 0.2, 0); v.add(kit.vent(0.28, 0.12));
  const fe = ctx.mount('A', 1.05, 0.0, 0.01); fe.add(kit.fireExt({ y: -0.1, z: 0.0 }));
  const top = ctx.mountEnd('x-', 0.9, 0, 0.012); top.add(kit.text('НАУКА · NAUKA', { h: 0.045, bg: '#f4f2ea' }));
  const bot = ctx.mountEnd('x+', 0.9, 0, 0.012); bot.add(kit.text('СОЮЗ · ПРОГРЕСС', { h: 0.04, bg: '#f4f2ea' }));
}
