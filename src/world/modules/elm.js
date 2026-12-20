// Kibō ELM-PS (Deney Lojistik Modülü, JLP1): dikey depo odası. Yerel +x = zenit, kapak x− ucunda (altta, Kibō'ya).
// Duvarlar: P (z+, iskele), S (z−, sancak), F (y+, ileri = kamera "yukarısı"), A (y−). Raf bölmeleri x = −0,55 ve 0,55.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const b1 = ctx.bayX(1), b2 = ctx.bayX(2);

  // ══ DEPO (tıklanabilir): iskele duvarındaki iki depo rafı + kargo çantaları ═
  const depo = ctx.add(new THREE.Group());
  for (const [bay, seed] of [[1, 1], [2, 3]]) depo.add(ctx.rack('P', bay, { style: 'stowage', seed, label: `JLP1P${bay}` }));
  const bagsP1 = ctx.mount('P', b1, 0.0, 0.02);
  bagsP1.add(kit.ctb(0.5, 0.42, 0.25, { x: 0.12, y: 0.55, z: 0.13, label: 'CTB' }));
  bagsP1.add(kit.ctb(0.42, 0.3, 0.2, { x: -0.18, y: -0.1, z: 0.11, label: false }));
  bagsP1.add(kit.strap([-0.5, 0.78, 0.02], [0.5, 0.78, 0.02], { mat: mat.blue })); bagsP1.add(kit.strap([-0.5, 0.3, 0.02], [0.5, 0.3, 0.02], { mat: mat.blue }));
  bagsP1.add(kit.strap([-0.5, -0.32, 0.02], [0.5, -0.32, 0.02], { mat: mat.blue }));
  depo.add(bagsP1);
  const bagsP2 = ctx.mount('P', b2, 0.0, 0.02);
  bagsP2.add(kit.ctb(0.5, 0.25, 0.42, { x: 0.0, y: -0.55, z: 0.22, label: false }));
  bagsP2.add(kit.ctb(0.42, 0.3, 0.2, { x: 0.12, y: 0.15, z: 0.11, label: 'CTB' }));
  bagsP2.add(kit.ctb(0.36, 0.2, 0.18, { x: -0.22, y: 0.62, z: 0.1, label: false }));
  bagsP2.add(kit.strap([-0.5, 0.35, 0.02], [0.5, 0.35, 0.02], { mat: mat.yellow })); bagsP2.add(kit.strap([-0.5, -0.2, 0.02], [0.5, -0.2, 0.02], { mat: mat.yellow }));
  bagsP2.add(kit.tube([[0.3, 0.5, 0.03], [0.36, 0.3, 0.1], [0.3, 0.1, 0.05]], 0.01, mat.dark));
  depo.add(bagsP2);
  const handP = ctx.mount('P', (b1 + b2) / 2, 0.0, 0.0);
  handP.add(kit.handrail(0.5, { y: 0.95, rz: 0 })); handP.add(kit.velcro({ x: -0.15, y: 0.1, z: 0.02 })); handP.add(kit.velcro({ x: 0.15, y: 0.1, z: 0.02, yellow: true }));
  depo.add(handP);
  ctx.object('elm-depo', depo, { view: { pos: [0.0, 0.1, -0.7], look: [0.0, 0.05, 1.05] } });

  // ── Karşı duvar (sancak): sarkıtılmış çantalarla dolu depo raflarının devamı ─────
  ctx.rack('S', 1, { style: 'soft', seed: 2, label: 'JLP1S1' });
  ctx.rack('S', 2, { style: 'stowage', seed: 1, label: 'JLP1S2' });
  const bagsS = ctx.mount('S', b2, 0.0, 0.02);
  bagsS.add(kit.ctb(0.5, 0.42, 0.25, { x: 0.0, y: 0.5, z: 0.13, label: false })); bagsS.add(kit.ctb(0.42, 0.3, 0.2, { x: 0.05, y: -0.35, z: 0.11, label: 'CTB' }));
  bagsS.add(kit.strap([-0.5, 0.2, 0.02], [0.5, 0.2, 0.02], { mat: mat.blue })); bagsS.add(kit.strap([-0.5, -0.65, 0.02], [0.5, -0.65, 0.02], { mat: mat.blue }));
  const bagsS1 = ctx.mount('S', b1, 0.0, 0.02);
  bagsS1.add(kit.ctb(0.4, 0.5, 0.22, { x: -0.1, y: 0.3, z: 0.12, label: false })); bagsS1.add(kit.strap([-0.5, 0.0, 0.02], [0.5, 0.0, 0.02], { mat: mat.yellow }));
  // bilgisayar: stok / envanter kaydı
  const pc = ctx.mount('S', b1 + 0.62, -0.5, 0.02);
  pc.add(kit.strap([0, 0, 0], [0, 0.05, 0.22], { mat: mat.dark, r: 0.012 })); pc.add(kit.laptop({ y: 0.05, z: 0.3, rx: 0.5, screen: 'text', open: 100 }));

  // ── Tavan (F) ve zemin (A) rafları ─────────────────────────────────
  ctx.rack('F', 1, { style: 'stowage', seed: 3, label: 'JLP1F1' });
  ctx.rack('F', 2, { style: 'avionics', seed: 2, label: 'JLP1F2' });
  ctx.rack('A', 1, { style: 'stowage', seed: 2, label: 'JLP1A1' });
  ctx.rack('A', 2, { style: 'soft', seed: 1, label: 'JLP1A2' });
  const bagsA = ctx.mount('A', b2, 0.35, 0.03);
  bagsA.add(kit.ctb(0.5, 0.4, 0.25, { x: 0, y: 0, z: 0.13, label: false })); bagsA.add(kit.strap([-0.5, 0.25, 0.02], [0.5, 0.25, 0.02], { mat: mat.blue }));
  const bagsF = ctx.mount('F', b1, -0.4, 0.03);
  bagsF.add(kit.ctb(0.45, 0.4, 0.22, { x: 0, y: 0, z: 0.12, label: false })); bagsF.add(kit.strap([-0.5, 0.25, 0.02], [0.5, 0.25, 0.02], { mat: mat.yellow }));

  // ── Ayrıntılar: kapak tabelaları, tutamaklar, havalandırma, söndürücü, kamera, uç perdesi ──
  const sg1 = ctx.mountEnd('x-', 0.9, 0, 0.012); sg1.add(kit.text('KIBŌ · JPM', { h: 0.045, bg: '#f4f2ea' }));
  const sg2 = ctx.mountEnd('x+', 0.0, 0, 0.012); sg2.add(kit.text('ELM-PS · JLP1', { h: 0.06, bg: '#f4f2ea' }));
  sg2.add(kit.ctb(0.5, 0.4, 0.22, { x: -0.55, y: -0.5, z: 0.12, label: false })); sg2.add(kit.ctb(0.5, 0.4, 0.22, { x: 0.55, y: 0.5, z: 0.12, label: false }));
  sg2.add(kit.vent(0.5, 0.2, { x: 0.5, y: -0.5, z: 0.01 }));
  for (const [letter, x, t] of [['P', 0, -0.75], ['S', 0, -0.75], ['F', 0, 0.7], ['A', 0, -0.7]]) { const h = ctx.mount(letter, x, t, 0.0); h.add(kit.handrail(0.6, { rz: Math.PI / 2 })); }
  const em = ctx.mount('S', b2, 0.75, 0.02); em.add(kit.fireExt({ x: -0.15, y: -0.1 })); em.add(kit.led('green', { x: 0.1, y: 0.05, z: 0.02 }));
  const cam = ctx.mount('S', b1, 0.85, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.12], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.16, rx: 0.3 }));
  const ven = ctx.mount('A', 1.2, 0.5, 0.0); ven.add(kit.vent(0.4, 0.16, { z: 0.01 }));
}
