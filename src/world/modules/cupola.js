// Cupola: yedi pencereli gözlem kubbesi (kesik altıgen koni). Varsayılan kabuk yerine özel kabuk kurulur.
// Yerel çerçeve: +x = nadir (Dünya yönü), +y = istasyonun ileri yönü (kameranın "yukarı"sı), +z = sancak. Kapak −x ucunda (Tranquility'nin zemini).
// Pencereler gerçek açıklıktır: arkalarında Dünya ve istasyonun dışı çizilir (kit.windowPort).
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  ctx.clearShell();
  const X0 = ctx.x0, XS = -0.28, XW = 0.5;          // kapak düzlemi · eteğin bittiği yer · uç pencere düzlemi
  const R1 = 1.22, R2 = 0.6;                         // altıgenin iç teğet yarıçapı: etekte / uçta
  const T30 = Math.tan(Math.PI / 6), C30 = Math.cos(Math.PI / 6);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const nrm = (i) => V(0, Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3));     // i. yüzün dışa bakan yönü
  const tan = (i) => V(0, -Math.sin((i * Math.PI) / 3), Math.cos((i * Math.PI) / 3));    // i. yüz boyunca teğet
  const frame = (X, Y, Z, pos) => { const g = new THREE.Group(); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); g.position.copy(pos); return g; };
  const shapeOf = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], k) => (k ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
  const pathOf = (pts) => new THREE.Path(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  /** Etek (silindirik alt bölüm) üzerinde i. yüze oturan çerçeve: X = teğet, Y = kapağa doğru, Z = içeri. */
  const skirt = (i, u = 0) => frame(tan(i), V(-1, 0, 0), nrm(i).negate(), V((X0 + XS) / 2, 0, 0).addScaledVector(nrm(i), R1).addScaledVector(tan(i), u));
  const hs = XS - X0;

  // ── Pencereler (tıklanabilir): 6 yamuk yan pencere + 80 cm'lik yuvarlak orta pencere ──
  const win = ctx.add(new THREE.Group());
  const dX = XW - XS, dR = R1 - R2, L = Math.hypot(dX, dR);
  for (let i = 0; i < 6; i++) {
    const n = nrm(i);
    const Y = V(-dX / L, 0, 0).addScaledVector(n, dR / L);      // yüzey boyunca kapağa doğru
    const Z = V(-dR / L, 0, 0).addScaledVector(n, -dX / L);     // içeri bakan normal
    const f = frame(tan(i), Y, Z, V((XS + XW) / 2, 0, 0).addScaledVector(n, (R1 + R2) / 2));
    const w1 = R1 * T30, w2 = R2 * T30, h = L / 2;
    const face = shapeOf([[-w2, -h], [w2, -h], [w1, h], [-w1, h]]);
    const hb = -h + 0.07, ht = h - 0.11, wAt = (v) => w2 + (w1 - w2) * ((v + h) / L) - 0.085;
    const hole = [[-wAt(hb), hb], [wAt(hb), hb], [wAt(ht), ht], [-wAt(ht), ht]];
    face.holes.push(pathOf(hole));
    f.add(kit.mesh(new THREE.ShapeGeometry(face), mat.white));
    f.add(kit.windowPort(0, 0, { geo: new THREE.ShapeGeometry(shapeOf(hole)), frame: false }));
    for (let k = 0; k < 4; k++) { const a = hole[k], b = hole[(k + 1) % 4]; f.add(kit.strap([a[0], a[1], 0.012], [b[0], b[1], 0.012], { r: 0.014, mat: mat.alu })); }   // pencere çıtaları
    f.add(kit.cyl(0.026, 0.03, mat.dark, { axis: 'z', x: -0.1, y: h - 0.05, z: 0.015 }));                                  // kepenk kolu
    f.add(kit.text(`W${i + 1}`, { h: 0.022, x: 0.1, y: h - 0.05, z: 0.004, bg: '#f4f2ea' }));
    win.add(f);
  }
  {
    const f = frame(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0), V(XW, 0, 0));
    const hex = shapeOf(Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return [(Math.sin(a) * R2) / C30, (Math.cos(a) * R2) / C30]; }));
    const hole = new THREE.Path(); hole.absarc(0, 0, 0.4, 0, Math.PI * 2, false); hex.holes.push(hole);
    f.add(kit.mesh(new THREE.ShapeGeometry(hex, 28), mat.white));
    f.add(kit.windowPort(0.8, 0.8, { shape: 'round', t: 0.028 }));
    win.add(f);
  }
  ctx.object('cupola-pencereler', win, { view: { pos: [-0.34, 0.1, -0.08], look: [0.5, -0.02, 0.02] }, anchor: [0.42, 0, 0] });

  // ── Kabuk: altıgen etek + kapak perdesi (tıklanamaz) ──
  const sh = ctx.add(new THREE.Group());
  for (let i = 0; i < 6; i++) { const f = skirt(i); f.add(kit.plane(2 * R1 * T30, hs, mat.panel)); sh.add(f); }
  for (let i = 0; i < 6; i++) {   // köşe çıtaları
    const a = Math.PI / 6 + (i * Math.PI) / 3, r = R1 / C30 - 0.012;
    sh.add(kit.strap([X0, Math.cos(a) * r, Math.sin(a) * r], [XS, Math.cos(a) * r, Math.sin(a) * r], { r: 0.02, mat: mat.alu }));
    const r2 = R2 / C30 - 0.008;
    sh.add(kit.strap([XS, Math.cos(a) * r, Math.sin(a) * r], [XW, Math.cos(a) * r2, Math.sin(a) * r2], { r: 0.022, mat: mat.alu }));
  }
  {
    const f = frame(V(0, 0, -1), V(0, 1, 0), V(1, 0, 0), V(X0, 0, 0));
    const hex = shapeOf(Array.from({ length: 6 }, (_, k) => { const a = Math.PI / 6 + (k * Math.PI) / 3; return [(-Math.sin(a) * R1) / C30, (Math.cos(a) * R1) / C30]; }));
    const hole = new THREE.Path(); hole.absarc(0, 0, 0.475, 0, Math.PI * 2, false); hex.holes.push(hole);
    f.add(kit.mesh(new THREE.ShapeGeometry(hex, 28), mat.white));
    f.add(kit.roundHatchRing(0.95, { z: 0.004 }));
    f.add(kit.text('NODE 3 · TRANQUILITY', { h: 0.035, y: 0.86, z: 0.01, bg: '#f4f2ea' }));
    for (const s of [-1, 1]) f.add(kit.lightFixture(0.36, { x: s * 0.86, y: -0.1, z: 0.02, rz: Math.PI / 2 }));
    sh.add(f);
  }
  // tutamaklar ve küçük ayrıntılar
  for (const i of [1, 2, 4, 5]) { const f = skirt(i); f.add(kit.handrail(0.46, { y: -0.02 })); f.add(kit.velcro({ x: 0.45, y: 0.1, z: 0.004 })); f.add(kit.velcro({ x: -0.45, y: -0.08, z: 0.004, yellow: true })); sh.add(f); }
  { const f = skirt(5, 0.38); f.add(kit.vent(0.26, 0.1, { y: 0.08, z: 0.008 })); sh.add(f); }

  // ── Robotik iş istasyonu (RWS): Canadarm2 bu konsoldan da yönetilir ──
  const rws = ctx.add(skirt(3));
  rws.add(kit.rbox(0.66, 0.26, 0.07, 0.03, mat.dark, { z: 0.035 }));
  for (let k = 0; k < 7; k++) rws.add(kit.box(0.03, 0.018, 0.012, k % 3 ? mat.lightgrey : mat.yellow, { x: -0.21 + k * 0.07, y: 0.075, z: 0.076 }));
  rws.add(kit.led('green', { x: -0.28, y: 0.075, z: 0.076 })); rws.add(kit.led('amber', { x: 0.28, y: 0.075, z: 0.076 }));
  rws.add(kit.text('RWS · CANADARM2', { h: 0.026, y: 0.0, z: 0.072, bg: null, color: '#e9edf2' }));
  // el kumandaları: solda öteleme (THC), sağda dönme (RHC)
  rws.add(kit.box(0.085, 0.085, 0.09, mat.grey, { x: -0.21, y: -0.07, z: 0.115 })); rws.add(kit.cyl(0.02, 0.07, mat.black, { axis: 'z', x: -0.21, y: -0.07, z: 0.195 })); rws.add(kit.box(0.07, 0.02, 0.02, mat.black, { x: -0.21, y: -0.07, z: 0.235 }));
  rws.add(kit.cyl(0.035, 0.05, mat.grey, { axis: 'z', x: 0.21, y: -0.07, z: 0.095 })); rws.add(kit.capsule(0.021, 0.1, mat.black, { axis: 'z', x: 0.21, y: -0.07, z: 0.19 }));
  // kollara bağlı iki ekran: kol kameraları ve durum verisi
  for (const s of [-1, 1]) {
    rws.add(kit.strap([s * 0.4, 0.02, 0.06], [s * 0.5, 0.06, 0.3], { r: 0.014, mat: mat.dark }));
    const mon = kit.group([kit.box(0.33, 0.235, 0.03, mat.dark), kit.screen(0.29, 0.195, s < 0 ? 'video' : 'data', { z: 0.017, seed: 31 + s })], { x: s * 0.52, y: 0.07, z: 0.37, rx: -0.55, ry: -s * 0.35 });
    rws.add(mon);
  }
  ctx.object('rws-cupola', rws, { view: { pos: [-0.2, 0.42, 0.0], look: [-0.46, -1.1, 0.0] } });

  // ── Dünya gözlemi için fotoğraf makinesi (uzun odaklı objektifle) ──
  const cam = ctx.add(skirt(0, -0.25));
  cam.add(kit.velcro({ w: 0.12, h: 0.08, z: 0.004 }));
  const body = kit.group([kit.box(0.15, 0.11, 0.08, mat.black), kit.cyl(0.05, 0.3, mat.black, { axis: 'x', x: 0.22 }), kit.cyl(0.058, 0.06, mat.dark, { axis: 'x', x: 0.38 }), kit.cyl(0.05, 0.004, mat.glass, { axis: 'x', x: 0.412 }), kit.box(0.05, 0.03, 0.04, mat.dark, { y: 0.07 })], { z: 0.075 });
  cam.add(body);
  cam.add(kit.strap([-0.05, -0.05, 0.02], [0.3, -0.1, 0.03], { r: 0.006, mat: mat.dark }));
  ctx.object('cupola-kamera', cam, { view: { pos: [-0.3, -0.2, 0.05], look: [-0.46, 1.1, -0.15] } });
  // ikinci, küçük bir dizüstü: gözlem hedefleri listesi
  { const f = ctx.add(skirt(2, 0.1)); f.add(kit.strap([0, 0, 0], [0, 0.02, 0.16], { r: 0.012, mat: mat.dark })); f.add(kit.laptop({ z: 0.2, rx: Math.PI / 2 - 0.25, screen: 'map', open: 110 })); }

  // ══ Hemşire sahnesi: psikososyal destek — Dünya'ya bakmak ve aileyle görüşme ══
  {
    const g = new THREE.Group();
    const crew = kit.figure({ pose: 'look', shirt: 0x2f5d9b, hair: 0x4a3524, x: 0.0, y: -0.42, z: -0.2 });
    kit.aim(crew, [0.9, -0.25, -0.35], [0.25, 0.95, 0.1]);        // pencereden aşağıya, Dünya'ya bakıyor
    g.add(crew);
    const nurse = kit.figure({ pose: 'hold', shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse', skin: 0xc98f67, x: -0.3, y: -0.5, z: -0.86 });
    kit.aim(nurse, [0.45, 0.25, 0.85], [-0.1, 0.95, -0.2]);
    g.add(nurse);
    // aileyle görüntülü görüşme için tablet
    const call = (c, W, H) => { c.fillStyle = '#10202e'; c.fillRect(0, 0, W, H); c.fillStyle = '#f2c9a0'; c.beginPath(); c.arc(W * 0.36, H * 0.42, H * 0.17, 0, 7); c.fill(); c.beginPath(); c.arc(W * 0.66, H * 0.5, H * 0.12, 0, 7); c.fill();
      c.fillStyle = '#c0563f'; c.beginPath(); c.ellipse(W * 0.36, H * 0.92, H * 0.3, H * 0.3, 0, 0, 7); c.fill(); c.fillStyle = '#4c8fd0'; c.beginPath(); c.ellipse(W * 0.66, H * 0.92, H * 0.2, H * 0.25, 0, 0, 7); c.fill();
      c.fillStyle = '#35d07f'; c.fillRect(W * 0.04, H * 0.06, W * 0.05, H * 0.08); };
    const tab = kit.group([kit.box(0.25, 0.18, 0.012, mat.dark), kit.screen(0.23, 0.16, call, { z: 0.007 })], { x: -0.08, y: -0.2, z: -0.58 });
    kit.aim(tab, [-0.5, 0.75, 0.6], [0.3, 0.6, -0.3]); g.add(tab);
    ctx.scene('psikososyal', g, { view: { pos: [-0.34, 0.46, 0.46], look: [0.12, -0.3, -0.36] } });
  }
}
