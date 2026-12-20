// Bishop (Nanoracks) hava kilidi: küçük, yuvarlak kesitli ticari hava kilidi.
// Yerel çerçeve: +x = iskele yönü (Tranquility'den uzağa, dış kapak ucu), −x = Tranquility kapağı.
// Yassı yüzler (±0,425 m) ve pahlı köşeler; odanın yarıçapı 0,85 m: uçuş yolu için yüzeyden en çok ~0,35 m çıkıntı.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;

  // ── Yük tablası ve rayları (zemin duvarı); çerçeve: X = +x, Y = −z, Z = yukarı ──
  const tray = ctx.mount('y-', 0.0, 0, 0);
  for (const y of [-0.2, 0.2]) {
    tray.add(kit.box(1.36, 0.04, 0.03, mat.steel, { y, z: 0.03 }));
    for (const x of [-0.55, 0, 0.55]) tray.add(kit.box(0.06, 0.06, 0.03, mat.dark, { x, y, z: 0.015 }));
  }
  tray.add(kit.rbox(1.12, 0.52, 0.03, 0.02, mat.alu, { z: 0.075 }));
  tray.add(kit.decal(1.06, 0.46, (g, W, H) => {
    g.fillStyle = '#9ea3a9'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#34383d';
    for (let i = 0; i < 14; i++) for (let j = 0; j < 6; j++) { g.beginPath(); g.arc(W * (0.04 + i * 0.07), H * (0.1 + j * 0.16), W * 0.0065, 0, 7); g.fill(); }
  }, { z: 0.0915, rough: 0.5, metal: 0.5 }));
  for (const s of [-1, 1]) { tray.add(kit.box(0.04, 0.5, 0.05, mat.steel, { x: s * 0.6, z: 0.1 })); tray.add(kit.cyl(0.015, 0.05, mat.black, { axis: 'z', x: s * 0.6, y: 0.22, z: 0.14, seg: 8 })); tray.add(kit.cyl(0.015, 0.05, mat.black, { axis: 'z', x: s * 0.6, y: -0.22, z: 0.14, seg: 8 })); }
  tray.add(kit.handrail(0.4, { x: -0.4, y: 0.32, z: 0.07, rz: 0 }));
  tray.add(kit.strap([0.55, 0.28, 0.1], [0.55, 0.1, 0.3], { mat: mat.dark, r: 0.008 }));

  // ── bishop-kilit: dış kapak + yük montaj tablası ───────────────────────
  const lock = ctx.add(new THREE.Group());
  lock.add(tray);
  {
    const h = ctx.mountEnd('x+', 0, 0, 0);
    h.add(kit.hatchFrame(1.0, {}));
    h.add(kit.hatchDoor(1.0, { z: 0.035 }));
    for (const [x, y] of [[0.36, 0.36], [-0.36, 0.36], [0.36, -0.36]]) { h.add(kit.cyl(0.03, 0.04, mat.steel, { axis: 'z', x, y, z: 0.09, seg: 12 })); h.add(kit.box(0.14, 0.025, 0.025, mat.steel, { x, y, z: 0.115, rz: 0.6 })); }
    h.add(kit.text('DIŞ KAPAK · OUTER HATCH', { h: 0.04, y: -0.62, z: 0.02, bg: '#f4f2ea' }));
    lock.add(h);
  }
  ctx.object('bishop-kilit', lock, { view: { pos: [-0.7, 0.15, 0.05], look: [0.45, -0.2, 0.0] } });

  // ── bishop-yuk: CubeSat fırlatıcıları (tablanın üstünde) ───────────────
  {
    const d = ctx.mount('y-', 0.0, 0, 0);
    const base = 0.0915;
    // iki CubeSat fırlatıcı kutusu (6U) arka arkaya, y = −0,14 şeridinde
    for (const x of [-0.28, 0.2]) {
      const y = -0.14;
      d.add(kit.box(0.42, 0.2, 0.2, mat.alu, { x, y, z: base + 0.1 }));
      d.add(kit.box(0.4, 0.012, 0.18, mat.dark, { x, y: y + 0.1, z: base + 0.1 }));
      d.add(kit.box(0.02, 0.21, 0.21, mat.steel, { x: x + 0.215, y, z: base + 0.1 }));
      d.add(kit.box(0.025, 0.06, 0.02, mat.steel, { x: x + 0.23, y, z: base + 0.2 }));
      d.add(kit.led('green', { x: x - 0.1, y: y + 0.1, z: base + 0.1 }));
    }
    d.add(kit.box(0.14, 0.012, 0.05, mat.red, { x: 0.33, y: -0.14, z: base + 0.22 }));          // “uçuştan önce çıkar” etiketi
    d.add(kit.text('CUBESAT DEPLOYER', { h: 0.032, x: -0.28, y: -0.14, z: base + 0.203, bg: '#f4f2ea' }));
    // köpük tepsisinde bekleyen dört küp uydu (3U)
    d.add(kit.box(1.0, 0.2, 0.04, mat.black, { x: 0, y: 0.14, z: base + 0.02 }));
    for (const x of [-0.36, -0.12, 0.12, 0.36]) {
      d.add(kit.box(0.1, 0.34, 0.1, kit.color(0xb4b8bd, 0.4, 0.8), { x: x, y: 0.14, z: base + 0.09 }));
      d.add(kit.box(0.09, 0.3, 0.004, kit.color(0x1b2d52, 0.35, 0.3), { x, y: 0.14, z: base + 0.143 }));
      d.add(kit.cyl(0.004, 0.1, mat.chrome, { axis: 'z', x: x + 0.03, y: 0.3, z: base + 0.16, seg: 6 }));
    }
    ctx.object('bishop-yuk', d, { view: { pos: [-0.7, 0.05, 0.05], look: [0.05, -0.62, 0.0] } });
  }

  // ── Kontrol paneli (P yüzü: z+) ve vanalar ─────────────────────────────
  {
    const p = ctx.mount('z+', 0.0, 0.0, 0);
    p.add(kit.rbox(0.66, 0.5, 0.05, 0.04, mat.lightgrey, { z: 0.03 }));
    p.add(kit.screen(0.28, 0.18, 'data', { x: -0.14, y: 0.1, z: 0.058, seed: 31 }));
    p.add(kit.decal(0.14, 0.14, (g, W, H) => {
      g.fillStyle = '#16181b'; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, 7); g.fill(); g.fillStyle = '#f1efe8'; g.beginPath(); g.arc(W / 2, H / 2, W * 0.45, 0, 7); g.fill();
      g.strokeStyle = '#222'; g.lineWidth = W * 0.015; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + i * 0.15); g.beginPath(); g.moveTo(W / 2 + Math.cos(a) * W * 0.34, H / 2 + Math.sin(a) * W * 0.34); g.lineTo(W / 2 + Math.cos(a) * W * 0.42, H / 2 + Math.sin(a) * W * 0.42); g.stroke(); }
      g.strokeStyle = '#bf392c'; g.lineWidth = W * 0.03; g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W / 2 + Math.cos(5.2) * W * 0.36, H / 2 + Math.sin(5.2) * W * 0.36); g.stroke();
    }, { x: 0.15, y: 0.1, z: 0.058 }));
    for (let i = 0; i < 3; i++) p.add(kit.led(['green', 'amber', 'blue'][i], { x: -0.26 + i * 0.07, y: -0.04, z: 0.058 }));
    for (const x of [-0.12, 0.12]) { p.add(kit.torus(0.06, 0.013, mat.red, { x, y: -0.15, z: 0.07, seg: 18, seg2: 6 })); p.add(kit.box(0.12, 0.012, 0.012, mat.red, { x, y: -0.15, z: 0.07 })); p.add(kit.box(0.012, 0.12, 0.012, mat.red, { x, y: -0.15, z: 0.07 })); p.add(kit.cyl(0.015, 0.04, mat.steel, { axis: 'z', x, y: -0.15, z: 0.055, seg: 8 })); }
    p.add(kit.text('AIRLOCK · HAVA KİLİDİ', { h: 0.032, y: 0.31, z: 0.058, bg: '#1f4e79', color: '#ffffff' }));
    p.add(kit.handrail(0.5, { x: 0, y: -0.38, z: 0 })); p.add(kit.handrail(0.5, { y: 0.4, x: 0.0, z: 0, rz: 0 }));
  }

  // ── Depolama, etiketler, kablolar ──────────────────────────────────────
  {
    const m = ctx.mount('z-', 0.1, 0.0, 0);
    m.add(kit.ctb(0.5, 0.3, 0.22, { x: -0.1, y: 0.0, z: 0.12, label: 'NANORACKS' }));
    m.add(kit.ctb(0.4, 0.28, 0.2, { x: 0.15, y: -0.35, z: 0.11, label: false }));
    m.add(kit.strap([-0.4, 0.3, 0.26], [0.4, 0.3, 0.26], { mat: mat.blue })); m.add(kit.strap([-0.4, -0.2, 0.26], [0.4, -0.2, 0.26], { mat: mat.blue }));
    m.add(kit.handrail(0.6, { x: 0, y: 0.5, z: 0 }));
    const v = ctx.mount('z-', -0.55, -0.1, 0); v.add(kit.vent(0.3, 0.14, { z: 0.01 })); v.add(kit.led('green', { x: 0.2, y: 0.1, z: 0.02 }));
  }
  { const m = ctx.mount('y+', 0.0, 0.0, 0); m.add(kit.handrail(0.7, { rz: Math.PI / 2, x: 0.25 })); m.add(kit.handrail(0.7, { rz: Math.PI / 2, x: -0.25 })); m.add(kit.camera({ x: 0.0, y: 0.2, z: 0.1, rx: 0.3 })); }
  ctx.add(kit.tube([[-0.7, 0.4, 0.78], [-0.2, 0.46, 0.8], [0.3, 0.4, 0.78], [0.72, 0.46, 0.8]], 0.016, mat.dark));
  ctx.add(kit.tube([[-0.7, -0.5, -0.74], [-0.2, -0.56, -0.76], [0.3, -0.5, -0.75], [0.72, -0.56, -0.72]], 0.02, mat.fabric));
  const endA = ctx.mountEnd('x-', 0.82, 0, 0.012); endA.add(kit.text('NODE 3', { h: 0.03, bg: '#f4f2ea' }));
}
