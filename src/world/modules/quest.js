// Quest (Ortak Hava Kilidi): ekipman kilidi (kare, 2 m) + mürettebat kilidi (yuvarlak, çap 1,2 m).
// Yerel çerçeve: +x = sancak yönü (Unity'den uzağa), +y = zenit.  Duvarlar: O (tavan), D (zemin), A (kıç, z+), F (ileri, z−).
// Ekipman kilidi x = −1,45 … 1,45; mürettebat kilidi x = 1,45 … 4,05 (EVA kapağı uçta).
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const V = (a) => new THREE.Vector3(...a);
  const UP = V([0, 1, 0]), ZAX = V([0, 0, 1]);

  // iki nokta arasında kapsül (uzuv)
  const limb = (a, b, r, m) => {
    const va = V(a), vb = V(b), len = va.distanceTo(vb);
    const c = kit.capsule(r, Math.max(0.001, len - 2 * r), m, { seg: 10 });
    c.position.copy(va).lerp(vb, 0.5); c.quaternion.setFromUnitVectors(UP, vb.clone().sub(va).normalize());
    return c;
  };
  // uzvun etrafında şerit (halka)
  const stripe = (a, b, t, R, m) => {
    const va = V(a), vb = V(b);
    const o = kit.torus(R, 0.011, m, { seg: 14, seg2: 6 });
    o.position.copy(va).lerp(vb, t); o.quaternion.setFromUnitVectors(ZAX, vb.clone().sub(va).normalize());
    return o;
  };

  // ── EMU uzay giysisi (duvar çerçevesi: +Z koridora, +Y yukarı) ─────────
  function buildSuit(stripeMat) {
    const g = new THREE.Group();
    const W = mat.white;
    g.add(kit.box(0.72, 1.55, 0.02, mat.steel, { y: 0.0, z: 0.01 }));                              // duvar bağlantı plakası
    g.add(kit.rbox(0.5, 0.62, 0.17, 0.05, W, { y: 0.34, z: 0.105 }));                              // sırt yaşam destek ünitesi (PLSS)
    g.add(kit.box(0.4, 0.05, 0.02, mat.lightgrey, { y: 0.17, z: 0.2 })); g.add(kit.box(0.4, 0.05, 0.02, mat.lightgrey, { y: 0.5, z: 0.2 }));
    const hut = kit.cyl(0.22, 0.46, W, { y: 0.34, z: 0.3, seg: 20 }); hut.scale.set(1, 1, 0.72); g.add(hut);   // sert üst gövde
    g.add(kit.torus(0.1, 0.022, mat.alu, { axis: 'y', y: 0.585, z: 0.3, seg: 20 }));                // boyun halkası
    g.add(kit.sphere(0.19, W, { y: 0.74, z: 0.3, seg: 16, seg2: 12 }));                             // kask
    const visor = kit.sphere(0.175, mat.gold, { y: 0.74, z: 0.35, seg: 16, seg2: 12 }); visor.scale.set(1, 0.9, 0.85); g.add(visor);   // altın kaplı vizör
    g.add(kit.box(0.14, 0.035, 0.05, mat.black, { y: 0.945, z: 0.32 }));                            // kask lambası
    g.add(kit.box(0.04, 0.04, 0.05, mat.black, { x: 0.17, y: 0.86, z: 0.4 }));                      // kask kamerası
    const side = (s) => {
      const S = [s * 0.25, 0.5, 0.3], E = [s * 0.34, 0.28, 0.36], Wr = [s * 0.29, 0.12, 0.42];
      g.add(kit.sphere(0.075, W, { x: s * 0.25, y: 0.5, z: 0.3, seg: 10, seg2: 8 }));
      g.add(limb(S, E, 0.062, W)); g.add(limb(E, Wr, 0.056, W));
      g.add(kit.sphere(0.06, W, { x: s * 0.34, y: 0.28, z: 0.36, seg: 10, seg2: 8 }));
      g.add(kit.sphere(0.05, mat.grey, { x: s * 0.285, y: 0.08, z: 0.43, seg: 10, seg2: 8 }));       // eldiven
      g.add(kit.cyl(0.058, 0.03, mat.alu, { axis: 'y', x: s * 0.29, y: 0.12, z: 0.42, seg: 12 }));  // bilek halkası
      const H = [s * 0.11, -0.12, 0.3], K = [s * 0.12, -0.52, 0.33], A = [s * 0.12, -0.9, 0.3];
      g.add(limb(H, K, 0.085, W)); g.add(limb(K, A, 0.072, W));
      g.add(kit.sphere(0.078, W, { x: s * 0.12, y: -0.52, z: 0.33, seg: 10, seg2: 8 }));
      g.add(kit.box(0.14, 0.1, 0.27, mat.grey, { x: s * 0.12, y: -0.94, z: 0.37 }));                  // bot
      if (stripeMat) {
        g.add(stripe(S, E, 0.55, 0.066, stripeMat)); g.add(stripe(E, Wr, 0.5, 0.06, stripeMat));
        g.add(stripe(H, K, 0.35, 0.09, stripeMat)); g.add(stripe(H, K, 0.65, 0.09, stripeMat)); g.add(stripe(K, A, 0.5, 0.076, stripeMat));
      }
    };
    side(1); side(-1);
    const waist = kit.cyl(0.2, 0.18, W, { y: -0.02, z: 0.3, seg: 20 }); waist.scale.set(1, 1, 0.75); g.add(waist);
    g.add(kit.torus(0.2, 0.02, mat.alu, { axis: 'y', y: 0.1, z: 0.3, seg: 20 }));
    // gösterge ve kontrol modülü (göğüste)
    g.add(kit.box(0.2, 0.12, 0.05, mat.lightgrey, { x: 0.07, y: 0.3, z: 0.475 }));
    g.add(kit.screen(0.1, 0.045, 'data', { x: 0.07, y: 0.325, z: 0.502, seed: 31 }));
    for (let i = 0; i < 3; i++) g.add(kit.cyl(0.01, 0.025, i === 2 ? mat.red : mat.dark, { axis: 'z', x: 0.02 + i * 0.05, y: 0.27, z: 0.5, seg: 8 }));
    g.add(kit.decal(0.07, 0.045, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#b22234'; for (let i = 0; i < 7; i++) if (i % 2 === 0) c.fillRect(0, (h / 7) * i, w, h / 7); c.fillStyle = '#3c3b6e'; c.fillRect(0, 0, w * 0.42, h * 0.54); }, { x: -0.1, y: 0.43, z: 0.463 }));   // bayrak yaması
    g.add(kit.tube([[0.0, -0.02, 0.46], [0.18, -0.12, 0.4], [0.42, -0.3, 0.2], [0.4, -0.55, 0.04]], 0.016, mat.steel, { seg: 16 }));   // göbek bağı
    return g;
  }

  // ── EMU: iki giysi, ekipman kilidinin karşılıklı duvarlarında ──────────
  const emu = ctx.add(new THREE.Group());
  const sA = ctx.mount('A', 0.75, 0, 0); sA.add(buildSuit(mat.red)); emu.add(sA);
  const sF = ctx.mount('F', -0.75, 0, 0); sF.add(buildSuit(null)); emu.add(sF);
  ctx.object('emu', emu, { view: { pos: [-1.3, 0.25, 0.0], look: [0.0, 0.1, 0.0] } });

  // ── Ön solunum maskeleri (ileri duvar) ────────────────────────────────
  const ob = ctx.mount('F', 1.1, 0.1, 0);
  ob.add(kit.box(0.56, 0.6, 0.04, kit.color(0xaebccb, 0.6, 0.1), { z: 0.02 }));
  ob.add(kit.text('PREBREATHE · O₂', { h: 0.034, y: 0.37, z: 0.02, bg: '#1f4e79', color: '#ffffff' }));
  ob.add(kit.decal(0.11, 0.11, (g, W, H) => { g.fillStyle = '#f4f2ea'; g.beginPath(); g.arc(W / 2, H / 2, W / 2, 0, 7); g.fill(); g.strokeStyle = '#222'; g.lineWidth = W * 0.03; g.beginPath(); g.arc(W / 2, H / 2, W * 0.46, 0, 7); g.stroke(); g.lineWidth = W * 0.04; g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W * 0.74, H * 0.3); g.stroke(); g.fillStyle = '#2a9d4a'; g.fillRect(W * 0.1, H * 0.68, W * 0.8, H * 0.08); }, { x: -0.13, y: 0.18, z: 0.045 }));
  ob.add(kit.cyl(0.03, 0.03, mat.green, { axis: 'z', x: 0.1, y: 0.18, z: 0.055, seg: 12 }));
  ob.add(kit.led('green', { x: 0.2, y: 0.18, z: 0.045 })); ob.add(kit.led('amber', { x: 0.2, y: 0.13, z: 0.045 }));
  const MASK = kit.color(0x7db7d6, 0.3, 0.1);
  const maskX = [-0.18, 0, 0.18];
  maskX.forEach((x, i) => {
    ob.add(kit.cyl(0.018, 0.04, mat.steel, { axis: 'z', x, y: 0.02, z: 0.06, seg: 10 }));            // bağlantı ucu
    const mk = new THREE.Group();
    mk.add(kit.cyl(0.075, 0.07, MASK, { axis: 'z', r2: 0.04, seg: 16, z: 0.0 }));            // maske gövdesi
    mk.add(kit.torus(0.075, 0.009, mat.black, { z: -0.035, seg: 16, seg2: 6 }));                    // yüze oturan conta
    mk.add(kit.cyl(0.02, 0.025, mat.steel, { axis: 'z', z: 0.045, seg: 10 }));                      // ekshalasyon vanası
    mk.add(kit.strap([-0.075, 0.0, -0.03], [-0.13, -0.09, -0.1], { r: 0.005, mat: mat.black })); mk.add(kit.strap([0.075, 0.0, -0.03], [0.13, -0.09, -0.1], { r: 0.005, mat: mat.black }));
    mk.position.set(x, -0.18, 0.2); mk.rotation.set(0.3, 0, 0);
    ob.add(mk);
    ob.add(kit.tube([[x, 0.02, 0.08], [x + 0.03, -0.05, 0.15], [x, -0.12, 0.19]], 0.011, mat.green, { seg: 10 }));   // oksijen hortumu
  });
  ob.add(kit.handrail(0.5, { y: -0.4, z: 0.0 }));
  ctx.object('on-solunum', ob, { view: { pos: [1.05, 0.15, 0.3], look: [1.1, 0.0, -1.0] } });

  // ── EMU servis donanımı (zemin rafı): pil şarj cihazları, güç, su pompası, hortumlar ──
  const sv = ctx.rack('D', 0, { style: 'system', seed: 5, label: 'EMU SERVICING' });    // çerçeve: X = +x, Y = −z, Z = yukarı
  for (const [i, y] of [[0, 0.62], [1, 0.38], [2, 0.14]]) {
    sv.add(kit.rbox(0.8, 0.2, 0.12, 0.02, mat.lightgrey, { y, z: 0.08 }));
    for (let k = 0; k < 4; k++) sv.add(kit.box(0.14, 0.11, 0.01, mat.dark, { x: -0.27 + k * 0.18, y, z: 0.145 }));         // pil yuvaları
    for (let k = 0; k < 4; k++) sv.add(kit.led(i === 2 && k > 1 ? 'amber' : 'green', { r: 0.007, x: -0.27 + k * 0.18, y: y - 0.085, z: 0.15 }));
  }
  sv.add(kit.text('BATTERY CHARGER', { h: 0.028, y: 0.77, z: 0.02, bg: '#f4f2ea' }));
  sv.add(kit.rbox(0.5, 0.2, 0.14, 0.02, mat.blue, { x: -0.15, y: -0.1, z: 0.09 }));
  sv.add(kit.screen(0.14, 0.07, 'data', { x: -0.28, y: -0.1, z: 0.162, seed: 41 }));
  sv.add(kit.cyl(0.03, 0.02, mat.alu, { axis: 'z', x: -0.05, y: -0.1, z: 0.162, seg: 12 }));
  sv.add(kit.text('POWER', { h: 0.025, x: 0.2, y: -0.1, z: 0.162, bg: '#f4f2ea' }));
  const tank = kit.cyl(0.1, 0.5, mat.alu, { axis: 'x', x: -0.05, y: -0.4, z: 0.12, seg: 18 }); sv.add(tank);                 // su pompası / depo
  sv.add(kit.text('FLUID', { h: 0.025, x: -0.05, y: -0.4, z: 0.225, bg: '#f4f2ea' }));
  const coil = []; for (let i = 0; i <= 14; i++) { const a = i * 0.9; coil.push([0.2 + Math.cos(a) * 0.1, -0.68 + i * 0.012 - Math.sin(a) * 0.05, 0.1 + Math.abs(Math.sin(a)) * 0.1]); }
  sv.add(kit.tube(coil, 0.014, mat.skyblue, { seg: 60 }));
  sv.add(kit.tube([[0.35, -0.55, 0.06], [0.42, -0.7, 0.2], [0.3, -0.85, 0.12]], 0.014, mat.red, { seg: 14 }));
  sv.add(kit.cyl(0.02, 0.05, mat.steel, { axis: 'z', x: 0.3, y: -0.85, z: 0.12, seg: 8 })); sv.add(kit.cyl(0.02, 0.05, mat.steel, { axis: 'z', x: -0.3, y: -0.68, z: 0.06, seg: 8 }));
  ctx.object('emu-servis', sv, { view: { pos: [-0.15, 0.4, 0.7], look: [0.0, -1.0, -0.1] } });

  // ── EVA aletleri ve halatları + SAFER (kıç duvar) ─────────────────────
  const tl = ctx.mount('A', -0.7, 0.0, 0);                // çerçeve: X = −x
  tl.add(kit.rbox(0.9, 1.5, 0.04, 0.04, mat.dark, { z: 0.03 }));
  tl.add(kit.text('EVA TOOLS', { h: 0.036, y: 0.66, z: 0.055, bg: '#f4f2ea' }));
  // tabancalı tutamaklı alet (PGT benzeri)
  tl.add(kit.rbox(0.26, 0.11, 0.08, 0.03, mat.grey, { x: -0.18, y: 0.42, z: 0.1 })); tl.add(kit.box(0.06, 0.16, 0.06, mat.black, { x: -0.1, y: 0.33, z: 0.1, rz: 0.2 })); tl.add(kit.cyl(0.02, 0.1, mat.steel, { axis: 'x', x: -0.36, y: 0.42, z: 0.1, seg: 10 }));
  // anahtarlar ve uzatma çubuğu
  for (let i = 0; i < 3; i++) tl.add(kit.box(0.04, 0.5, 0.025, mat.steel, { x: 0.12 + i * 0.07, y: 0.3, z: 0.07, rz: 0.05 * (i - 1) }));
  tl.add(kit.cyl(0.015, 0.7, mat.alu, { x: 0.38, y: 0.3, z: 0.07, seg: 8 }));
  // halat makaraları ve kancalar
  for (const [x, y] of [[-0.2, 0.1], [0.12, 0.1]]) {
    tl.add(kit.cyl(0.075, 0.05, mat.yellow, { axis: 'z', x, y, z: 0.08, seg: 16 })); tl.add(kit.torus(0.09, 0.012, mat.steel, { x, y, z: 0.1, seg: 16, seg2: 6 }));
    tl.add(kit.tube([[x, y - 0.07, 0.09], [x + 0.05, y - 0.22, 0.13], [x - 0.04, y - 0.34, 0.1]], 0.008, mat.yellow, { seg: 12 }));
    tl.add(kit.torus(0.022, 0.006, mat.chrome, { x: x - 0.04, y: y - 0.36, z: 0.1, seg: 12, seg2: 5 }));
  }
  tl.add(kit.text('TETHERS', { h: 0.028, x: -0.04, y: -0.08, z: 0.055, bg: '#f4f2ea' }));
  // SAFER: sırtta taşınan küçük kurtarma itki ünitesi
  tl.add(kit.rbox(0.36, 0.28, 0.17, 0.03, mat.lightgrey, { x: 0.0, y: -0.38, z: 0.12 }));
  for (const [x, y] of [[-0.14, -0.28], [0.14, -0.28], [-0.14, -0.48], [0.14, -0.48]]) tl.add(kit.cyl(0.02, 0.05, mat.black, { axis: 'z', r2: 0.028, x, y, z: 0.21, seg: 8 }));
  tl.add(kit.box(0.14, 0.06, 0.03, mat.dark, { x: 0.0, y: -0.38, z: 0.21 }));
  tl.add(kit.handrail(0.3, { x: 0.0, y: -0.6, z: 0.07 }));
  tl.add(kit.text('SAFER', { h: 0.03, x: 0.0, y: -0.66, z: 0.055, bg: '#f4f2ea' }));
  ctx.object('quest-aletler', tl, { view: { pos: [-0.7, 0.1, -0.5], look: [-0.7, 0.0, 1.0] } });

  // ── Mürettebat kilidi: UIA paneli + dış EVA kapağı ────────────────────
  const cl = ctx.add(new THREE.Group());
  const eva = ctx.mountEnd('x+', 0, 0, 0);
  eva.add(kit.roundHatchRing(0.62, { z: 0.002, mat: mat.alu }));
  eva.add(kit.cyl(0.35, 0.07, mat.white, { axis: 'z', z: 0.04, seg: 28 }));
  eva.add(kit.cyl(0.3, 0.02, mat.lightgrey, { axis: 'z', z: 0.08, seg: 28 }));
  eva.add(kit.cyl(0.09, 0.02, mat.glass, { axis: 'z', z: 0.095, seg: 16 }));
  eva.add(kit.torus(0.1, 0.012, mat.steel, { z: 0.09, seg: 16, seg2: 6 }));
  eva.add(kit.torus(0.16, 0.016, mat.steel, { z: 0.1, seg: 20, seg2: 6 })); eva.add(kit.box(0.34, 0.026, 0.026, mat.steel, { z: 0.1 }));
  eva.add(kit.text('EVA HATCH', { h: 0.04, y: 0.5, z: 0.01, bg: '#f4f2ea' }));
  cl.add(eva);
  const ui = ctx.mount('A', 2.55, 0.0, 0);           // çerçeve: X = −x
  ui.add(kit.rbox(0.56, 0.52, 0.05, 0.03, mat.lightgrey, { z: 0.03 }));
  ui.add(kit.text('UIA', { h: 0.04, y: 0.2, z: 0.06, bg: '#1f4e79', color: '#ffffff' }));
  const hoses = [mat.red, mat.blue, mat.lightgrey];
  for (const [j, sx] of [[0, -0.14], [1, 0.14]]) {
    for (let k = 0; k < 3; k++) {
      const x = sx + (k - 1) * 0.05;
      ui.add(kit.cyl(0.016, 0.04, mat.steel, { axis: 'z', x, y: -0.02, z: 0.075, seg: 8 }));
      ui.add(kit.tube([[x, -0.02, 0.09], [x + 0.02, -0.1 - k * 0.03, 0.14], [x - 0.03, -0.2, 0.12], [x, -0.26, 0.08]], 0.012, hoses[k], { seg: 12 }));
    }
    ui.add(kit.led(j ? 'amber' : 'green', { x: sx, y: 0.1, z: 0.058 }));
  }
  cl.add(ui);
  ctx.object('crew-lock', cl, { view: { pos: [2.2, 0.0, 0.0], look: [4.05, 0.0, 0.0] } });

  // ── Ayrıntılar: iç kapak, tutamaklar, çantalar, tabelalar ────────────
  const inner = new THREE.Group(); kit.orientToFace(inner, 'x+'); inner.position.set(1.45, 0, 0); ctx.add(inner);
  inner.add(kit.hatchFrame(0.9, { z: 0.002 }));
  const endA = ctx.mountEnd('x-', 0.88, 0, 0.012); endA.add(kit.text('NODE 1 · UNITY', { h: 0.045, bg: '#f4f2ea' }));
  const lab = ctx.mountEnd('x-', -0.88, 0, 0.012); lab.add(kit.text('JOINT AIRLOCK · QUEST', { h: 0.04, bg: '#f4f2ea' }));
  for (const x of [-0.5, 0.5]) { const hr = ctx.mount('O', x, 0.5, 0.0); hr.add(kit.handrail(0.7, { rz: Math.PI / 2 })); }
  for (const [l, x] of [['F', 1.15], ['A', -1.15], ['D', -0.9]]) { const hr = ctx.mount(l, x, 0.0, 0.0); hr.add(kit.handrail(0.8, { rz: l === 'D' ? 0 : Math.PI / 2 })); }
  const ov = ctx.rack('O', 0, { style: 'stowage', seed: 7, label: false });
  ov.add(kit.ctb(0.46, 0.5, 0.2, { x: -0.25, y: 0.3, z: 0.12, label: 'EVA' })); ov.add(kit.ctb(0.46, 0.5, 0.2, { x: 0.25, y: -0.3, z: 0.12, label: 'KİT' }));
  const cam = ctx.mount('F', 1.2, 0.6, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.2 }));
  const vt = ctx.mount('A', 1.0, -0.6, 0.0); vt.add(kit.vent(0.4, 0.16, { z: 0.005 }));
  for (const l of ['O', 'D', 'F', 'A']) { const h = ctx.mount(l, 3.0, 0.0, 0.0); h.add(kit.handrail(0.8)); }
  const vc = ctx.mount('O', 3.6, 0.0, 0.0); vc.add(kit.vent(0.3, 0.12, { z: 0.005 }));

  // ══ Hemşire modu: EVA öncesi hazırlık ═══════════════════════════════
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  {
    const g = new THREE.Group();
    const handOf = (fig, side) => { fig.updateMatrixWorld(true); return fig.userData.parts[side === 'R' ? 'elR' : 'elL'].localToWorld(new THREE.Vector3(0, -0.295, 0)); };
    const crew = kit.figure({ pose: { ...kit.POSES.neutral, spine: 0.1, sh: [[0.75, 0.2, 0], [0.2, -0.6, 0.5]], el: [1.2, 1.5] }, shirt: 0x2f5d9b, pants: 0xb7a47f, skin: 0xb98763, hair: 0x2b211b, x: 0.55, y: 0.05, z: 0.0 });
    kit.aim(crew, [-0.8, 0, -0.6], [0, 1, 0]); g.add(crew);
    const nurse = kit.figure({ ...NURSE, pose: { ...kit.POSES.neutral, spine: 0.2, sh: [[0.2, 0.3, -0.5], [0.2, 0.3, -0.5]], el: [1.9, 1.9] }, skin: 0xe2b896, hair: 0x4a3326, x: 0.3, y: 0.05, z: -0.75 });
    kit.aim(nurse, [-0.3, 0, 0.95], [0, 1, 0]); g.add(nurse);
    // oksijen maskesi: mürettebat üyesinin yüzünde, hortum ön solunum paneline gider
    crew.updateMatrixWorld(true);
    const mouth = crew.userData.parts.head.localToWorld(new THREE.Vector3(0, 0.07, 0.1));
    const fwd = V([-0.8, 0, -0.6]).normalize();
    const mask = new THREE.Group();
    mask.add(kit.cyl(0.075, 0.08, mat.rubber, { axis: 'z', r2: 0.04, seg: 16, z: 0.03 }));
    mask.add(kit.cyl(0.02, 0.025, mat.steel, { axis: 'z', z: 0.085, seg: 10 }));
    mask.add(kit.torus(0.08, 0.008, mat.black, { z: -0.01, seg: 16, seg2: 6 }));
    mask.position.copy(mouth).addScaledVector(fwd, 0.01); kit.aim(mask, [fwd.x, fwd.y - 0.1, fwd.z], [0, 1, 0]); g.add(mask);
    const hs = mouth.clone().addScaledVector(fwd, 0.1);
    g.add(kit.tube([[hs.x, hs.y, hs.z], [hs.x - 0.12, hs.y - 0.05, hs.z - 0.1], [0.6, 0.5, -0.6], [0.9, 0.35, -0.85], [1.1, 0.2, -0.95]], 0.012, mat.green, { seg: 28 }));
    // parmak pulse oksimetresi: mürettebat üyesinin sağ elinde, hemşirenin sol eliyle tutulur
    const hc = handOf(crew, 'R');
    g.add(kit.group([kit.rbox(0.05, 0.03, 0.025, 0.008, mat.dark), kit.led('red', { r: 0.005, z: 0.014 })], { x: hc.x, y: hc.y + 0.03, z: hc.z }));
    g.add(kit.tube([[hc.x, hc.y + 0.03, hc.z], [hc.x + 0.1, hc.y + 0.1, hc.z - 0.12], [hc.x + 0.2, hc.y + 0.12, hc.z - 0.25]], 0.004, mat.black, { seg: 8 }));
    g.add(kit.group([kit.rbox(0.08, 0.05, 0.02, 0.01, mat.dark), kit.screen(0.065, 0.032, (gg, W, H) => { gg.fillStyle = '#04110b'; gg.fillRect(0, 0, W, H); gg.fillStyle = '#39ff88'; gg.font = `700 ${H * 0.55}px sans-serif`; gg.textBaseline = 'middle'; gg.fillText('SpO₂ 98', W * 0.08, H * 0.5); }, { z: 0.011 })], { x: hc.x + 0.2, y: hc.y + 0.12, z: hc.z - 0.25, ry: 0 }));
    // kontrol listesi tableti: hemşirenin sağ elinde
    const ht = handOf(nurse, 'R');
    const tab = kit.group([kit.rbox(0.25, 0.18, 0.012, 0.012, mat.dark), kit.screen(0.23, 0.16, (gg, W, H) => {
      gg.fillStyle = '#f4f1e8'; gg.fillRect(0, 0, W, H); gg.fillStyle = '#1fa99b'; gg.fillRect(0, 0, W, H * 0.16);
      gg.fillStyle = '#fff'; gg.font = `700 ${H * 0.11}px sans-serif`; gg.textBaseline = 'middle'; gg.fillText('EVA ÖNCESİ KONTROL', W * 0.05, H * 0.08);
      ['Maske uyumu', 'SpO₂ ve nabız', 'Yakınma sorgusu', 'Ön solunum süresi'].forEach((t, i) => { const y = H * (0.3 + i * 0.17); gg.fillStyle = i < 2 ? '#2a9d4a' : '#9a9da1'; gg.fillRect(W * 0.05, y - H * 0.04, H * 0.08, H * 0.08); gg.fillStyle = '#222'; gg.font = `${H * 0.1}px sans-serif`; gg.fillText(t, W * 0.2, y); });
    }, { z: 0.0075 })], { x: ht.x - 0.03, y: ht.y + 0.03, z: ht.z - 0.03 });
    kit.aim(tab, [-0.3, 0.3, -0.9], [0, 1, 0.1]); g.add(tab);
    ctx.scene('eva-hazirlik', g, { view: { pos: [-1.3, 0.4, 0.4], look: [0.4, 0.2, -0.3] } });
  }
}
