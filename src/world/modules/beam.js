// BEAM (Bigelow Genişleyebilir Etkinlik Modülü): şişirilebilir, yumuşak duvarlı depo modülü.
// Yerel çerçeve: +x = kıç (Tranquility'den uzağa), −x = Tranquility kapağı.  Duvarlar: O (y+), D (y−), P (z+), S (z−).
// Sekizgen kesit: dört geniş yüz (±0,675 m) ve dört pahlı köşe yüzü.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const rnd = ctx.rand;
  const HY = ctx.hy(0), HZ = ctx.hz(0);

  // ── Yardımcılar ─────────────────────────────────────────────────────
  const bagMats = [mat.fabric, mat.white, mat.cream, mat.beige, kit.color(0xd9dde0, 0.95)];
  const bag = (w, h, d, o = {}) => kit.ctb(w, h, d, { mat: bagMats[Math.floor(rnd() * bagMats.length)], label: false, ...o });
  /** Pahlı köşe yüzü için duvar çerçevesi (yerel +Z içeri, +X = modül ekseni). */
  function diag(sy, sz, x, lift = 0) {
    const cy = HY * 0.5, cz = HZ * 0.5;
    const n = new THREE.Vector3(0, -sy * cz, -sz * cy).normalize();
    const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3().crossVectors(n, X);
    const g = new THREE.Group();
    g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, n));
    g.position.set(x, sy * (HY - cy / 2), sz * (HZ - cz / 2)).addScaledVector(n, lift);
    ctx.add(g);
    return g;
  }
  /** Dikdörtgen bir bölgeyi (genişlik W, yükseklik H) çantalarla doldurur. */
  function fillRect(g, W, H, { depth = 0.36, labels = {} } = {}) {
    let y = -H / 2, row = 0;
    while (y < H / 2 - 0.15) {
      const h = Math.min(0.3 + rnd() * 0.16, H / 2 - y);
      const yc = y + h / 2, d0 = Math.abs(yc) > H / 2 - 0.2 ? 0.22 : 0.2 + rnd() * (depth - 0.2);
      const put = (w, x) => { const d = d0 * (0.85 + rnd() * 0.3); const o = { x, y: yc, z: d / 2 + 0.02 }; if (labels[row]) o.label = labels[row]; g.add(bag(w, h - 0.025, d, o)); };
      const n = Math.max(1, Math.round(W / 0.47)), cw = W / n;
      if (rnd() < 0.3) put(W - 0.04, 0); else for (let i = 0; i < n; i++) put(cw - 0.04, -W / 2 + cw * (i + 0.5));
      y += h; row++;
    }
    return g;
  }

  // ── beam-duvar: çok katmanlı yumuşak duvar (S duvarı, örnek pano + katman kesiti) ──
  {
    const w = ctx.mount('z-', 0.1, 0, 0);
    w.add(kit.decal(1.3, 1.3, (g, W, H) => {
      g.fillStyle = '#e4e1d4'; g.fillRect(0, 0, W, H);
      const n = 6, cw = W / n;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const gr = g.createRadialGradient((i + 0.45) * cw, (j + 0.4) * cw, 2, (i + 0.5) * cw, (j + 0.5) * cw, cw * 0.75);
        gr.addColorStop(0, '#f4f2ea'); gr.addColorStop(1, '#c9c5b3'); g.fillStyle = gr; g.fillRect(i * cw + 4, j * cw + 4, cw - 8, cw - 8);
      }
      g.strokeStyle = '#a79f86'; g.lineWidth = 3; g.setLineDash([9, 6]);
      for (let k = 1; k < n; k++) { g.beginPath(); g.moveTo(k * cw, 0); g.lineTo(k * cw, H); g.stroke(); g.beginPath(); g.moveTo(0, k * cw); g.lineTo(W, k * cw); g.stroke(); }
    }, { z: 0.006, rough: 1.0 }));
    const web = kit.color(0xb9ad8a, 0.95);
    for (const x of [-0.43, 0.43]) w.add(kit.box(0.06, 1.3, 0.012, web, { x, z: 0.012 }));
    for (const y of [-0.43, 0.43]) w.add(kit.box(1.3, 0.06, 0.012, web, { y, z: 0.012 }));
    for (const [x, y, ww, hh] of [[0, 0.665, 1.36, 0.03], [0, -0.665, 1.36, 0.03], [0.665, 0, 0.03, 1.36], [-0.665, 0, 0.03, 1.36]]) w.add(kit.box(ww, hh, 0.04, mat.alu, { x, y, z: 0.02 }));
    // katman kesiti: soyulmuş köşe (temsilî)
    const layers = [0xf2f0ea, 0xe0d3a8, 0x2c6bb3, 0xd9a441, 0xe8e6df, 0xb4b8bd];
    layers.forEach((c, i) => {
      const gm = c === 0xd9a441 ? mat.kapton : kit.color(c, 0.85);
      w.add(kit.rbox(0.5 - i * 0.02, 0.32 - i * 0.016, 0.016, 0.02, gm, { x: 0.3 + i * 0.045, y: -0.4 + i * 0.03, z: 0.03 + i * 0.022 }));
    });
    w.add(kit.text('ÇOK KATMANLI YUMUŞAK DUVAR', { h: 0.036, y: 0.54, z: 0.025, bg: '#1f4e79', color: '#ffffff' }));
    w.add(kit.text('KATMANLAR (ŞEMA)', { h: 0.024, x: 0.2, y: -0.62, z: 0.2, bg: '#f4f2ea' }));
    ctx.object('beam-duvar', w, { view: { pos: [0.1, 0.05, 0.25], look: [0.1, -0.05, -1.35] } });
  }

  // ── beam-sensorler: çarpma (DIDS), sıcaklık (WTS) ve radyasyon (REM) sensörleri (O duvarı) ──
  {
    const s = ctx.mount('y+', 0.9, 0, 0);
    const tape = kit.color(0xf2f0ea, 0.9);
    for (const x of [-0.45, -0.15, 0.15, 0.45]) for (const y of [-0.38, 0.0, 0.38]) {
      s.add(kit.box(0.11, 0.11, 0.004, tape, { x, y, z: 0.004 }));
      s.add(kit.box(0.06, 0.06, 0.016, mat.kapton, { x, y, z: 0.012 }));
      s.add(kit.cyl(0.011, 0.01, mat.black, { axis: 'z', x, y, z: 0.024, seg: 8 }));
    }
    for (const y of [-0.6, 0.6]) for (let i = 0; i < 8; i++) {
      const x = -0.56 + i * 0.16;
      s.add(kit.box(0.09, 0.025, 0.003, tape, { x, y, z: 0.004 })); s.add(kit.box(0.04, 0.03, 0.014, mat.dark, { x, y, z: 0.011 }));
    }
    for (const [x, y] of [[-0.62, 0.0], [0.62, 0.2]]) {          // aktif radyasyon ortam monitörleri (REM)
      s.add(kit.box(0.2, 0.13, 0.08, mat.dark, { x, y, z: 0.04 })); s.add(kit.box(0.17, 0.1, 0.01, mat.blue, { x, y, z: 0.085 }));
      s.add(kit.led('blue', { x: x + 0.06, y: y + 0.04, z: 0.092 })); s.add(kit.led('green', { x: x + 0.06, y: y - 0.04, z: 0.092 }));
      s.add(kit.tube([[x - 0.1, y, 0.04], [x - 0.2, y - 0.08, 0.05], [x - 0.22, y - 0.22, 0.03]], 0.008, mat.black));
    }
    for (const [x, y] of [[0.3, 0.2], [-0.3, -0.2], [0.55, -0.2], [-0.3, 0.2]]) s.add(kit.box(0.07, 0.045, 0.012, mat.white, { x, y, z: 0.008 })); // pasif alan monitörleri
    s.add(kit.text('DIDS · ÇARPMA', { h: 0.028, x: 0.0, y: 0.2, z: 0.03, bg: '#f4f2ea' }));
    s.add(kit.text('WTS · SICAKLIK', { h: 0.028, x: 0.0, y: -0.2, z: 0.03, bg: '#f4f2ea' }));
    s.add(kit.text('REM · RADYASYON', { h: 0.028, x: -0.62, y: -0.14, z: 0.03, bg: '#f4f2ea' }));
    ctx.object('beam-sensorler', s, { view: { pos: [0.9, 0.0, -0.75], look: [0.9, 1.3, 0.0] } });
  }

  // ── beam-kargo: duvarlara bağlı depolama çantaları (P duvarı) ──────────
  {
    const g = ctx.add(new THREE.Group());
    g.add(fillRect(ctx.mount('z+', 0.5, 0, 0), 1.3, 1.3, { labels: { 1: 'CTB', 3: 'BEAM' } }));
    g.add(fillRect(diag(-1, 1, 0.5, 0), 1.1, 0.7, { depth: 0.3 }));
    ctx.object('beam-kargo', g, { view: { pos: [0.5, 0.05, -0.35], look: [0.5, -0.15, 1.25] } });
  }

  // ── Dekor: ek çantalar, tutamaklar, sabit ekipman ─────────────────────
  fillRect(ctx.mount('y-', -0.1, 0, 0), 1.2, 1.0, { depth: 0.32 });
  fillRect(diag(1, 1, -0.9, 0), 0.9, 0.7, { depth: 0.3 });
  fillRect(diag(-1, -1, 0.9, 0), 1.0, 0.7, { depth: 0.3 });
  for (const [f, x] of [['z-', -1.15], ['z+', -1.15], ['y-', 1.2], ['y+', -0.9]]) { const m = ctx.mount(f, x, 0, 0); m.add(kit.handrail(0.8, { rz: Math.PI / 2 })); }
  for (const x of [0.2, 1.2]) { const m = ctx.mount('y-', x, 0.45, 0); m.add(kit.handrail(0.5)); }
  { const m = ctx.mount('z-', 1.05, 0.2, 0); m.add(kit.vent(0.4, 0.18)); }
  { const m = ctx.mount('y+', -0.9, 0.38, 0); m.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); m.add(kit.camera({ z: 0.16, rx: 0.3 })); }
  { const m = ctx.mount('y+', -0.3, -0.4, 0); m.add(kit.fireExt()); }
  ctx.add(kit.tube([[-1.5, 0.9, -0.95], [-0.6, 0.95, -0.9], [0.4, 0.93, -0.98], [1.6, 0.95, -0.9]], 0.014, mat.dark));
  ctx.add(kit.tube([[-1.5, -0.9, 0.9], [-0.6, -0.95, 0.85], [0.4, -0.94, 0.93], [1.6, -0.92, 0.88]], 0.018, mat.fabric));

  // Tranquility kapağı (x−) ve kıç perde (x+)
  const endA = ctx.mountEnd('x-', 0.98, 0, 0.012); endA.add(kit.text('NODE 3 · TRANQUILITY', { h: 0.04, bg: '#f4f2ea' }));
  const aft = ctx.mountEnd('x+', 0, 0, 0);
  aft.add(kit.cyl(0.8, 0.05, mat.alu, { axis: 'z', z: 0.025, seg: 24 }));
  aft.add(kit.torus(0.62, 0.03, mat.steel, { z: 0.06, seg: 24, seg2: 6 }));
  for (let i = 0; i < 12; i++) aft.add(kit.cyl(0.02, 0.025, mat.chrome, { axis: 'z', x: Math.cos(i * Math.PI / 6) * 0.72, y: Math.sin(i * Math.PI / 6) * 0.72, z: 0.062, seg: 8 }));
  aft.add(kit.cyl(0.2, 0.04, mat.dark, { axis: 'z', z: 0.07, seg: 20 }));
  aft.add(kit.text('BEAM · KIÇ PERDE', { h: 0.05, y: -0.5, z: 0.06, bg: '#f4f2ea' }));
  aft.add(kit.led('green', { x: 0.35, y: 0.2, z: 0.08 })); aft.add(kit.led('amber', { x: 0.4, y: 0.2, z: 0.08 }));
  for (const s of [-1, 1]) { const h = ctx.mountEnd('x+', 0.0, s * 1.0, 0); h.add(kit.handrail(0.8, { rz: Math.PI / 2 })); }
}
