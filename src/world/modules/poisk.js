// Poisk (MRM-2): Zvezda'nın zenit kapağındaki dikey modül; Rus uzay yürüyüşü hava kilidi ve kenetlenme noktası.
// Yerel çerçeve: +x = zenit (yukarı), x = −2 alt uç (Zvezda'ya kapak), x = +2 üst uç (kenetlenme noktası); +y = ileri (kamera "yukarı"sı), +z = iskele.
// Duvarlar: F (y+), A (y−), P (z+), S (z−). Montaj çerçeveleri: P duvarında X = −x; S, F duvarlarında X = +x (F'de Y = +z); A'da X = +x, Y = −z.
// Kesit sekizgen (iç teğet yarıçapı 0,85 m): düz duvar yüzü yalnızca ±0,425 m genişliğinde.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const red = kit.color(0xc23a2e, 0.7), blue = kit.color(0x2a5fb0, 0.7);
  const olive = kit.color(0x6b7a45, 0.9);
  const V = (a) => new THREE.Vector3(...a);

  // ── Yardımcılar ────────────────────────────────────────────────────────
  const limb = (a, b, r, m) => {
    const va = V(a), vb = V(b);
    const o = kit.capsule(r, Math.max(0.001, va.distanceTo(vb) - 2 * r), m, { seg: 10 });
    o.position.copy(va).lerp(vb, 0.5);
    o.quaternion.setFromUnitVectors(V([0, 1, 0]), vb.clone().sub(va).normalize());
    return o;
  };
  const band = (a, b, t, r, m, len = 0.03) => {
    const va = V(a), vb = V(b), o = kit.cyl(r, len, m, { seg: 14 });
    o.position.copy(va).lerp(vb, t);
    o.quaternion.setFromUnitVectors(V([0, 1, 0]), vb.clone().sub(va).normalize());
    return o;
  };

  // Orlan-MKS: sert beyaz gövde, arkada giriş kapağı olan sırt ünitesi, altın rengi güneş siperliği, renkli şeritler.
  // Çerçeve: +y baş, +z yüzün baktığı yön, +x giyenin solu. Orijin = leğen.
  function orlan(stripe, label) {
    const g = new THREE.Group();
    const torso = kit.cyl(0.2, 0.5, mat.white, { y: 0.38, seg: 20 }); torso.scale.z = 0.62; g.add(torso);
    const pel = kit.sphere(0.15, mat.white, { y: 0.03, seg: 14, seg2: 10 }); pel.scale.set(1, 0.8, 0.7); g.add(pel);
    const waist = kit.torus(0.2, 0.02, mat.steel, { axis: 'y', y: 0.14, seg: 24 }); waist.scale.z = 0.62; g.add(waist);
    g.add(kit.torus(0.1, 0.02, mat.steel, { axis: 'y', y: 0.65, seg: 20 }));
    // kask: şeffaf-beyaz kabuk + altın siperlik
    g.add(kit.sphere(0.165, mat.white, { y: 0.8, z: -0.015, seg: 16, seg2: 12 }));
    const visor = kit.sphere(0.13, mat.gold, { y: 0.8, z: 0.06, seg: 16, seg2: 12 }); visor.scale.set(1, 0.92, 0.7); g.add(visor);
    g.add(kit.box(0.05, 0.04, 0.05, mat.black, { x: 0.15, y: 0.9, z: 0.0 }));          // kask kamerası/lambası
    // göğüs kumanda kutusu
    g.add(kit.box(0.2, 0.11, 0.035, mat.dark, { y: 0.44, z: 0.14 }));
    g.add(kit.screen(0.07, 0.04, 'data', { x: -0.04, y: 0.44, z: 0.1585, seed: 51 }));
    g.add(kit.led('green', { x: 0.05, y: 0.46, z: 0.1585 })); g.add(kit.led('amber', { x: 0.05, y: 0.42, z: 0.1585 }));
    // kollar (eller karnın önünde)
    for (const s of [1, -1]) {
      const sh = [s * 0.22, 0.56, 0], el = [s * 0.27, 0.34, 0.08], hd = [s * 0.17, 0.22, 0.27];
      g.add(kit.sphere(0.085, mat.white, { x: sh[0], y: sh[1], z: 0, seg: 12, seg2: 8 }));
      g.add(limb(sh, el, 0.058, mat.white)); g.add(limb(el, hd, 0.05, mat.white));
      g.add(band(sh, el, 0.55, 0.062, stripe)); g.add(band(el, hd, 0.4, 0.054, stripe));
      g.add(band(el, hd, 0.92, 0.056, mat.steel, 0.025));
      g.add(kit.sphere(0.055, mat.dark, { x: hd[0], y: hd[1] - 0.01, z: hd[2] + 0.02, seg: 10, seg2: 8 }));
    }
    // bacaklar
    for (const s of [1, -1]) {
      const hp = [s * 0.1, 0.0, 0], kn = [s * 0.12, -0.4, 0.06], an = [s * 0.12, -0.78, -0.02];
      g.add(limb(hp, kn, 0.08, mat.white)); g.add(limb(kn, an, 0.065, mat.white));
      g.add(band(hp, kn, 0.5, 0.083, stripe)); g.add(band(kn, an, 0.5, 0.068, stripe));
      g.add(kit.box(0.12, 0.1, 0.27, mat.dark, { x: an[0], y: -0.85, z: 0.05 }));
    }
    // sırt ünitesi = giriş kapağı
    g.add(kit.rbox(0.42, 0.56, 0.06, 0.05, mat.lightgrey, { y: 0.38, z: -0.16 }));
    g.add(kit.rbox(0.36, 0.5, 0.025, 0.05, mat.white, { y: 0.38, z: -0.2 }));
    g.add(kit.torus(0.045, 0.01, mat.steel, { y: 0.4, z: -0.222 }));
    g.add(kit.box(0.1, 0.02, 0.02, mat.steel, { y: 0.4, z: -0.226 }));
    for (const y of [0.2, 0.56]) g.add(kit.cyl(0.015, 0.07, mat.steel, { axis: 'y', x: -0.2, y, z: -0.17, seg: 8 }));
    g.add(kit.box(0.04, 0.5, 0.012, stripe, { x: 0.15, y: 0.38, z: -0.216 }));
    if (label) g.add(kit.text('ОРЛАН-МКС', { h: 0.032, y: 0.58, z: -0.2155, ry: Math.PI, bg: '#f4f2ea' }));
    return g;
  }

  // ── 1) Orlan uzay giysileri (ön duvar F): biri önden, biri arkadan ──────
  const orl = ctx.add(new THREE.Group());
  const fw = ctx.mount('F', 0, 0, 0);
  const sA = orlan(red, false);  sA.position.set(0.0, -0.3, 0.235); kit.aim(sA, [0, 0, 1], [1, 0, 0]); fw.add(sA);   // arka yüzü duvara, yüzü kabine
  const sB = orlan(blue, true);  sB.position.set(0.0, 0.3, 0.165); kit.aim(sB, [0, 0, -1], [1, 0, 0]); fw.add(sB);   // göğsü duvara, sırt kapağı kabine
  fw.add(kit.box(0.5, 0.05, 0.03, mat.alu, { x: 0.3, z: 0.015 }));
  fw.add(kit.box(0.5, 0.05, 0.03, mat.alu, { x: -0.4, z: 0.015 }));
  orl.add(fw);
  ctx.object('orlan', orl, { view: { pos: [0.6, -0.7, 0.0], look: [0.1, 0.85, 0.0] } });

  // ── 2) EVA (uzay yürüyüşü) kapakları: iki yan duvarda, kapalı ───────────
  const eva = ctx.add(new THREE.Group());
  const hatch = (letter) => {
    const g = ctx.mount(letter, 0.65, 0, 0);
    g.add(kit.torus(0.395, 0.03, mat.steel, { z: 0.03, seg: 36 }));
    g.add(kit.cyl(0.39, 0.05, mat.rsPanel, { axis: 'z', z: 0.025, seg: 28 }));
    g.add(kit.cyl(0.35, 0.04, mat.grey, { axis: 'z', z: 0.06, seg: 28 }));
    g.add(kit.torus(0.14, 0.016, mat.steel, { z: 0.09, seg: 24 }));
    g.add(kit.box(0.3, 0.025, 0.025, mat.steel, { z: 0.09 })); g.add(kit.box(0.025, 0.3, 0.025, mat.steel, { z: 0.09 }));
    g.add(kit.cyl(0.03, 0.05, mat.alu, { axis: 'z', z: 0.095, seg: 12 }));
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; g.add(kit.box(0.06, 0.03, 0.03, mat.steel, { x: Math.cos(a) * 0.32, y: Math.sin(a) * 0.32, z: 0.085, rz: a })); }
    g.add(kit.text('ЛЮК ВКД', { h: 0.04, y: 0.25, z: 0.084, bg: '#f4f2ea' }));
    g.add(kit.box(0.14, 0.02, 0.006, mat.glow, { y: -0.27, z: 0.082 }));
    return g;
  };
  eva.add(hatch('P')); eva.add(hatch('S'));
  ctx.object('poisk-cikis', eva, { view: { pos: [-0.5, 0.0, -0.4], look: [0.65, 0.0, 0.85] } });

  // ── 3) Giysi arayüz ve kumanda paneli (sancak duvarı) ──────────────────
  const pn = ctx.mount('S', -0.62, 0, 0.02);
  pn.add(kit.rbox(0.76, 0.78, 0.05, 0.04, mat.lightgrey, { z: 0.025 }));
  pn.add(kit.text('СКАФАНДРЫ · ОРЛАН', { h: 0.035, y: 0.33, z: 0.052, bg: '#1f4e79', color: '#ffffff' }));
  pn.add(kit.text('ДАВЛЕНИЕ', { h: 0.026, x: 0.17, y: 0.2, z: 0.052, bg: '#f4f2ea' }));
  pn.add(kit.box(0.24, 0.15, 0.02, mat.dark, { x: -0.17, y: 0.16, z: 0.06 }));
  pn.add(kit.screen(0.2, 0.12, 'data', { x: -0.17, y: 0.16, z: 0.072, seed: 61 }));
  for (const [x, hose] of [[-0.19, red], [0.19, blue]]) {
    pn.add(kit.cyl(0.05, 0.05, mat.alu, { axis: 'z', x, y: -0.05, z: 0.07, seg: 18 }));
    pn.add(kit.torus(0.04, 0.008, mat.steel, { x, y: -0.05, z: 0.1 }));
    pn.add(kit.cyl(0.018, 0.03, hose, { axis: 'z', x, y: -0.05, z: 0.105, seg: 10 }));
    pn.add(kit.tube([[x, -0.05, 0.11], [x + (x < 0 ? -0.06 : 0.06), -0.12, 0.22], [x + (x < 0 ? 0.06 : -0.06), -0.27, 0.2], [x, -0.33, 0.1]], 0.02, hose));
  }
  for (const x of [0.1, 0.25]) {
    pn.add(kit.cyl(0.045, 0.02, mat.white, { axis: 'z', x, y: 0.1, z: 0.062, seg: 18 }));
    pn.add(kit.box(0.004, 0.035, 0.004, mat.black, { x, y: 0.1, z: 0.074, rz: x * 5 }));
  }
  for (let i = 0; i < 6; i++) { pn.add(kit.box(0.04, 0.05, 0.02, mat.black, { x: -0.3 + i * 0.1, y: -0.28, z: 0.06 })); pn.add(kit.cyl(0.008, 0.03, mat.chrome, { axis: 'z', x: -0.3 + i * 0.1, y: -0.28, z: 0.08, seg: 6 })); }
  for (let i = 0; i < 5; i++) pn.add(kit.led(i === 3 ? 'amber' : 'green', { x: 0.12 + i * 0.05, y: -0.12, z: 0.056 }));
  pn.add(kit.velcro({ x: 0.3, y: 0.3, z: 0.052 }));
  ctx.object('poisk-pano', pn, { view: { pos: [-1.2, 0.0, 0.4], look: [-0.62, 0.0, -0.85] } });

  // ── 4) Zenit kenetlenme noktası (üst uç): kapalı kapak ─────────────────
  const dp = ctx.mountEnd('x+', 0, 0, 0);
  dp.add(kit.roundHatchRing(0.8));
  dp.add(kit.roundHatchDoor(0.8, { z: 0.04 }));
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; dp.add(kit.box(0.07, 0.035, 0.03, mat.steel, { x: Math.cos(a) * 0.4, y: Math.sin(a) * 0.4, z: 0.08, rz: a })); }
  dp.add(kit.cyl(0.03, 0.04, mat.alu, { axis: 'z', z: 0.1, seg: 12 }));
  dp.add(kit.text('СТЫКОВОЧНЫЙ УЗЕЛ · ЗЕНИТ', { h: 0.04, y: 0.74, z: 0.012, bg: '#f4f2ea' }));
  dp.add(kit.box(0.5, 0.12, 0.04, mat.dark, { y: -0.72, z: 0.03 }));
  dp.add(kit.cyl(0.04, 0.02, mat.white, { axis: 'z', x: -0.12, y: -0.72, z: 0.052, seg: 16 }));
  dp.add(kit.box(0.004, 0.035, 0.004, mat.black, { x: -0.12, y: -0.72, z: 0.064, rz: -0.5 }));
  dp.add(kit.led('green', { x: 0.05, y: -0.72, z: 0.052 })); dp.add(kit.led('red', { x: 0.11, y: -0.72, z: 0.052 })); dp.add(kit.led('amber', { x: 0.17, y: -0.72, z: 0.052 }));
  ctx.object('poisk-liman', dp, { view: { pos: [0.2, 0.0, 0.0], look: [2.0, 0.0, 0.0] } });

  // ══ Dekor (tıklanamaz) ═════════════════════════════════════════════
  const rail = (letter, x, t, len = 0.8) => { const g = ctx.mount(letter, x, t, 0.0); g.add(kit.handrail(len, { mat: mat.alu })); };
  for (const [l, x, t, len] of [['P', -0.5, 0.1], ['S', 1.45, 0.1, 0.4], ['A', -0.6, 0.2], ['A', 0.9, -0.25], ['F', -1.0, 0.0], ['F', 1.2, 0.3]]) rail(l, x, t, len);
  const mini = (letter, x, t, w, h, d) => { const g = ctx.mount(letter, x, t, 0.02); g.add(kit.ctb(w, h, d, { z: d / 2, label: false })); g.add(kit.strap([-w * 0.48, 0, d + 0.004], [w * 0.48, 0, d + 0.004], { mat: mat.blue, r: 0.006 })); };
  mini('P', -0.3, 0.0, 0.6, 0.38, 0.18); mini('A', 0.1, 0.0, 0.5, 0.36, 0.18); mini('A', -0.9, -0.1, 0.4, 0.3, 0.16); mini('A', 1.2, 0.0, 0.4, 0.3, 0.16);
  // yangın söndürücü (iskele duvarı) ve kablo demeti
  const em = ctx.mount('P', -1.0, -0.1, 0.02); em.add(kit.fireExt({ rz: 0 }));
  ctx.add(kit.tube([[-1.6, -0.72, 0.15], [0, -0.74, 0.17], [1.6, -0.72, 0.15]], 0.022, mat.dark));
  ctx.add(kit.tube([[-1.6, -0.72, -0.2], [0, -0.72, -0.22], [1.6, -0.72, -0.2]], 0.05, mat.fabric, { radial: 10 }));
  const v1 = ctx.mount('S', 1.3, -0.15, 0.0); v1.add(kit.vent(0.3, 0.16));
  const cam = ctx.mount('S', 0.0, 0.3, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.1], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.14, rx: 0.2 }));
  const pc = ctx.mount('P', 1.45, 0.0, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.04, 0.17], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.04, z: 0.25, rx: 0.5, screen: 'procedure', open: 100 }));
  for (const [l, x, t] of [['S', 0.3, -0.25], ['P', -0.9, 0.3], ['A', 0.3, 0.3]]) { const g = ctx.mount(l, x, t, 0.0); g.add(kit.velcro({ w: 0.07, h: 0.07 })); }
  const bot = ctx.mountEnd('x-', 0.74, 0, 0.012); bot.add(kit.text('К ЗВЕЗДЕ', { h: 0.04, bg: '#f4f2ea' }));
}
