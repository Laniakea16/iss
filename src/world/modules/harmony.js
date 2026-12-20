// Harmony (Node 2): uyku kabinleri (CQ), aviyonik raflar, bakım çalışma alanı, göz muayene seti, ara kapaklar.
// Yerel çerçeve: +x = ileri (PMA-2 ucu), −x = Destiny ucu, +y = zenit.  Duvarlar: O (tavan), D (zemin), S (sancak, +z), P (iskele, −z).
// Kapaklar: x− Destiny, x+ PMA-2, S duvarı x=+1,5 Columbus, P duvarı x=+1,5 Kibo; zenit ve nadir kapakları kapalı.
export function build(ctx) {
  const { kit, mat, THREE } = ctx;
  const B5 = ctx.bayX(5), B4 = ctx.bayX(4), RX = ctx.mod.radialX;
  const HZ = ctx.hz();
  const white = mat.white;
  const pad = kit.color(0xcfc8b4, 1.0), padDk = kit.color(0xb4ad99, 1.0);
  const bagBlue = kit.color(0x56708f, 0.95), bagGrey = kit.color(0x9aa0a8, 0.9);
  const PI = Math.PI;

  // ── Çizimler (tuval) ────────────────────────────────────────────────
  // Kapitone (yastıklı) duvar dokusu
  const quilt = (w, h) => kit.decal(w, h, (g, W, H) => {
    g.fillStyle = '#c3bba5'; g.fillRect(0, 0, W, H);
    const nx = 5, ny = Math.round(nx * h / w), cw = W / nx, ch = H / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const gr = g.createLinearGradient(0, j * ch, 0, (j + 1) * ch); gr.addColorStop(0, '#e2dcca'); gr.addColorStop(1, '#cdc5b0');
      g.fillStyle = gr; g.fillRect(i * cw + 4, j * ch + 4, cw - 8, ch - 8);
    }
  }, { res: 300 });
  // Soyut aile fotoğrafı: gökyüzü, ufuk ve birkaç siluet
  const photo = (w, h, seed) => kit.decal(w, h, (g, W, H) => {
    const sky = [['#7fb2dc', '#f3d9a0'], ['#f0b27a', '#6b8fb5'], ['#9fd3b0', '#e9e1b8']][seed % 3];
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(40,60,50,0.55)'; g.fillRect(0, H * 0.72, W, H * 0.28);
    const cols = ['#3b3b44', '#8a4f3a', '#2f5d9b', '#d9d4c6'];
    for (let k = 0; k < 3 + (seed % 2); k++) {
      const x = W * (0.22 + k * 0.2), s = 0.8 + (k % 2) * 0.35;
      g.fillStyle = cols[(k + seed) % 4]; g.fillRect(x - W * 0.045, H * (0.72 - 0.22 * s), W * 0.09, H * 0.22 * s);
      g.fillStyle = '#e1b48c'; g.beginPath(); g.arc(x, H * (0.72 - 0.22 * s) - H * 0.06, W * 0.05, 0, 7); g.fill();
    }
    g.strokeStyle = '#f4f2ea'; g.lineWidth = Math.max(3, W * 0.05); g.strokeRect(0, 0, W, H);
  }, { res: 700 });
  // OCT ekranı: sol fundus görüntüsü, sağ kesit (B-tarama)
  const octScreen = (g, W, H) => {
    g.fillStyle = '#05080c'; g.fillRect(0, 0, W, H);
    const cx = W * 0.27, cy = H * 0.5, R = H * 0.4;
    const gr = g.createRadialGradient(cx, cy, R * 0.1, cx, cy, R); gr.addColorStop(0, '#e8a05a'); gr.addColorStop(1, '#a8431f');
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    g.fillStyle = '#f6d98a'; g.beginPath(); g.arc(cx + R * 0.38, cy - R * 0.05, R * 0.17, 0, 7); g.fill();
    g.strokeStyle = '#7a1f10'; g.lineWidth = Math.max(1.5, W * 0.006);
    for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(cx + R * 0.38, cy - R * 0.05); g.quadraticCurveTo(cx + R * 0.1, cy + k * R * 0.14, cx - R * 0.8, cy + k * R * 0.26); g.stroke(); }
    g.strokeStyle = '#39ff88'; g.lineWidth = Math.max(1.5, W * 0.006); g.beginPath(); g.moveTo(cx - R * 0.9, cy + R * 0.12); g.lineTo(cx + R * 0.9, cy + R * 0.12); g.stroke();
    const x0 = W * 0.55, w = W * 0.4, y0 = H * 0.14, h = H * 0.72;
    g.fillStyle = '#000'; g.fillRect(x0, y0, w, h);
    for (let b = 0; b < 7; b++) {
      g.strokeStyle = `rgb(${120 + b * 18},${120 + b * 18},${125 + b * 16})`; g.lineWidth = Math.max(1.5, h * (b === 2 ? 0.05 : 0.025)); g.beginPath();
      for (let i = 0; i <= 40; i++) { const u = i / 40, y = y0 + h * (0.34 + b * 0.05) + h * 0.1 * Math.cos((u - 0.5) * 3.2) - (b < 2 ? h * 0.05 * Math.exp(-Math.pow((u - 0.5) * 7, 2)) : 0); i ? g.lineTo(x0 + u * w, y) : g.moveTo(x0 + u * w, y); }
      g.stroke();
    }
    g.fillStyle = '#9fb3c8'; g.font = `600 ${H * 0.09}px sans-serif`; g.textBaseline = 'middle'; g.fillText('OCT', W * 0.56, H * 0.07);
  };
  // Uyku günlüğü (tablet): yedi gecelik çubuklar ve planlanan 8,5 saatlik çizgi
  const sleepLog = (g, W, H) => {
    g.fillStyle = '#0d1b2a'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1f4e79'; g.fillRect(0, 0, W, H * 0.16);
    g.fillStyle = '#dfe9f3'; g.font = `700 ${H * 0.1}px sans-serif`; g.textBaseline = 'middle'; g.fillText('UYKU GÜNLÜĞÜ', W * 0.04, H * 0.08);
    const v = [6.2, 5.8, 6.6, 6.0, 7.0, 6.1, 6.4];
    v.forEach((a, i) => { g.fillStyle = i === 6 ? '#ffd166' : '#4cc9f0'; const bh = (a / 9) * H * 0.62; g.fillRect(W * (0.08 + i * 0.125), H * 0.9 - bh, W * 0.09, bh); });
    g.strokeStyle = '#f72585'; g.lineWidth = Math.max(1.5, H * 0.012); g.setLineDash([H * 0.04, H * 0.03]);
    const ty = H * 0.9 - (8.5 / 9) * H * 0.62; g.beginPath(); g.moveTo(W * 0.04, ty); g.lineTo(W * 0.96, ty); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#f72585'; g.font = `600 ${H * 0.08}px sans-serif`; g.fillText('8,5 sa', W * 0.8, ty - H * 0.06);
  };
  // Alet panosu: köpük içine oyulmuş alet siluetleri
  const toolBoard = (g, W, H) => {
    g.fillStyle = '#34373d'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1b1d21';
    const rows = 4, cols = 3;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = W * (0.07 + i * 0.31), y = H * (0.07 + j * 0.24), w = W * 0.26, h = H * 0.17, k = (i + j * cols) % 4;
      if (k === 0) { g.fillRect(x, y + h * 0.35, w * 0.7, h * 0.3); g.fillRect(x + w * 0.7, y + h * 0.15, w * 0.3, h * 0.7); }
      else if (k === 1) { g.fillRect(x, y + h * 0.4, w, h * 0.2); g.beginPath(); g.arc(x + w * 0.05, y + h * 0.5, h * 0.35, 0, 7); g.fill(); g.beginPath(); g.arc(x + w * 0.95, y + h * 0.5, h * 0.35, 0, 7); g.fill(); }
      else if (k === 2) { g.fillRect(x, y + h * 0.1, w * 0.45, h * 0.35); g.fillRect(x, y + h * 0.55, w * 0.45, h * 0.35); g.fillRect(x + w * 0.45, y + h * 0.4, w * 0.55, h * 0.2); }
      else { for (let n = 0; n < 5; n++) g.fillRect(x + n * w * 0.2, y + h * (0.1 + 0.08 * n), w * 0.09, h * (0.8 - 0.16 * n)); }
    }
  };
  const benchTop = (g, W, H) => {
    g.fillStyle = '#c9ccd0'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#8d9096'; g.lineWidth = 2;
    for (let i = 0; i <= 12; i++) { g.beginPath(); g.moveTo(i * W / 12, 0); g.lineTo(i * W / 12, H); g.stroke(); }
    for (let j = 0; j <= 6; j++) { g.beginPath(); g.moveTo(0, j * H / 6); g.lineTo(W, j * H / 6); g.stroke(); }
    g.fillStyle = 'rgba(31,78,121,0.9)'; g.fillRect(W * 0.04, H * 0.06, W * 0.2, H * 0.12);
  };

  // ── Kapak işaretleri, tutamaklar ────────────────────────────────────
  const sign = (letter, x, txt) => {
    const g = ctx.mount(letter, x, 0, 0.01);
    g.add(kit.text(txt, { h: 0.045, y: 0.86, z: 0.01, bg: '#f4f2ea' }));
    for (const s of [-1, 1]) g.add(kit.handrail(0.45, { x: s * 0.95, y: 0, rz: PI / 2 }));
  };
  sign('S', RX, 'COLUMBUS'); sign('P', RX, 'KIBO');
  const endA = ctx.mountEnd('x-', 0.86, 0, 0.012); endA.add(kit.text('US LAB · DESTINY', { h: 0.045, bg: '#f4f2ea' }));
  const endB = ctx.mountEnd('x+', 0.86, 0, 0.012); endB.add(kit.text('PMA-2 · IDA-2', { h: 0.045, bg: '#f4f2ea' }));

  // ── Zenit ve nadir kapakları (kapalı) ───────────────────────────────
  {
    const grp = ctx.add(new THREE.Group());
    for (const [L, txt] of [['O', 'ZENITH · PMA-3 / IDA-3'], ['D', 'NADIR · CBM']]) {
      const h = ctx.mount(L, RX, 0, 0);
      h.add(kit.hatchFrame(1.2, { z: 0.004 }));
      h.add(kit.hatchDoor(1.12, { z: 0.034 }));
      h.add(kit.text(txt, { h: 0.04, y: 0.38, z: 0.075, bg: '#f4f2ea' }));
      for (const s of [-1, 1]) h.add(kit.handrail(0.5, { x: s * 1.02, y: 0, rz: PI / 2 }));
      for (const s of [-1, 1]) h.add(kit.box(0.04, 0.04, 0.012, mat.velcroBlue, { x: s * 0.2, y: 0.8, z: 0.075 }));
      grp.add(h);
    }
    ctx.object('harmony-limanlar', grp, { view: { pos: [0.1, -0.35, -0.25], look: [RX, 0.5, 0.0] } });
  }

  // ── Aviyonik raflar (4. bölme: tavan, zemin, sancak, iskele) ────────
  {
    const av = ctx.add(new THREE.Group());
    [['O', 1], ['D', 2], ['S', 3], ['P', 4]].forEach(([L, seed], k) => {
      const r = ctx.rack(L, 4, { style: 'avionics', seed });
      r.add(kit.box(0.7, 0.12, 0.05, mat.dark, { y: -0.58, z: 0.045 }));
      for (let i = 0; i < 8; i++) r.add(kit.led((i + k) % 5 === 0 ? 'amber' : 'green', { x: -0.28 + i * 0.08, y: -0.58, z: 0.075, r: 0.007 }));
      r.add(kit.vent(0.46, 0.14, { y: -0.78, z: 0.02 }));
      r.add(kit.tube([[-0.45, 0.2, 0.03], [-0.5, 0.0, 0.07], [-0.46, -0.3, 0.05], [-0.4, -0.55, 0.05]], 0.012, mat.dark));
      r.add(kit.tube([[0.45, 0.35, 0.03], [0.5, 0.1, 0.06], [0.44, -0.2, 0.04], [0.38, -0.5, 0.05]], 0.011, mat.blue));
      av.add(r);
    });
    ctx.object('harmony-avionik', av, { view: { pos: [0.0, 0.1, -0.5], look: [B4, 0.1, 0.8] } });
  }

  // ── Kapalı uyku kabinleri: iskele, zemin, tavan (4. kabin sancakta açık) ──
  {
    const others = ctx.add(new THREE.Group());
    const closed = (letter, name, seed) => {
      const g = ctx.mount(letter, B5, 0, 0);
      const d = 0.36;
      g.add(kit.rbox(1.0, 1.84, d, 0.07, white, { z: d / 2 }));
      g.add(kit.rbox(0.9, 1.4, 0.02, 0.05, pad, { y: -0.1, z: d + 0.006 }));
      g.add(kit.box(0.92, 0.014, 0.006, mat.dark, { y: 0.61, z: d + 0.018 })); g.add(kit.box(0.92, 0.014, 0.006, mat.dark, { y: -0.81, z: d + 0.018 }));
      g.add(kit.box(0.014, 1.44, 0.006, mat.dark, { x: -0.45, y: -0.1, z: d + 0.018 })); g.add(kit.box(0.014, 1.44, 0.006, mat.dark, { x: 0.45, y: -0.1, z: d + 0.018 }));
      g.add(kit.vent(0.5, 0.11, { x: -0.15, y: 0.78, z: d + 0.007 }));
      g.add(kit.vent(0.3, 0.07, { x: 0.22, y: -0.88, z: d + 0.007 }));
      g.add(kit.text(name, { h: 0.06, y: 0.28, z: d + 0.02, bg: '#f4f2ea' }));
      g.add(kit.led('green', { x: 0.36, y: 0.78, z: d + 0.01 })); g.add(kit.led('amber', { x: 0.4, y: 0.78, z: d + 0.01 }));
      g.add(kit.capsule(0.013, 0.22, mat.alu, { axis: 'y', x: -0.34, y: -0.1, z: d + 0.045 }));
      for (const y of [-0.0, -0.2]) g.add(kit.box(0.02, 0.02, 0.03, mat.alu, { x: -0.34, y: y - 0.0, z: d + 0.02 }));
      g.add(kit.velcro({ x: 0.3, y: -0.45, z: d + 0.019, w: 0.07, h: 0.07 })); g.add(kit.velcro({ x: 0.3, y: -0.58, z: d + 0.019, w: 0.07, h: 0.07, yellow: true }));
      others.add(g);
    };
    closed('P', 'CQ-2', 2); closed('D', 'CQ-3', 3); closed('O', 'CQ-4', 4);
    ctx.object('cq-diger', others, { view: { pos: [-1.15, 0.1, 0.05], look: [B5, -0.1, -0.6] } });
  }

  // ── Açık uyku kabini (sancak, 5. bölme) ─────────────────────────────
  const D = 0.42;   // kabinin duvardan çıkıntısı
  // yan duvarda (mount +X yüzü) çerçeve: x = kabin derinliği (0 = arka duvar), y = yukarı, z = kabine doğru
  const utilityWall = (parent) => { const u = kit.group([], { x: 0.475, ry: -PI / 2 }); parent.add(u); return u; };
  {
    const cq = ctx.mount('S', B5, 0, 0);
    // dış kabuk
    cq.add(kit.box(0.03, 1.86, D, white, { x: -0.495, z: D / 2 })); cq.add(kit.box(0.03, 1.86, D, white, { x: 0.495, z: D / 2 }));
    cq.add(kit.box(1.02, 0.03, D, white, { y: 0.915, z: D / 2 })); cq.add(kit.box(1.02, 0.03, D, white, { y: -0.915, z: D / 2 }));
    // iç yastıklar (akustik battaniye + radyasyon kalkanı)
    cq.add(kit.box(0.035, 1.8, D - 0.02, pad, { x: -0.4625, z: D / 2 - 0.01 })); cq.add(kit.box(0.035, 1.8, D - 0.02, pad, { x: 0.4625, z: D / 2 - 0.01 }));
    cq.add(kit.box(0.92, 0.035, D - 0.02, pad, { y: 0.8825, z: D / 2 - 0.01 })); cq.add(kit.box(0.92, 0.035, D - 0.02, padDk, { y: -0.8825, z: D / 2 - 0.01 }));
    cq.add(kit.box(0.93, 1.78, 0.02, pad, { z: 0.01 }));
    cq.add(quilt(0.9, 1.74).translateZ(0.022));
    // tavandaki havalandırma ızgarası (iki fanlı itme-çekme düzeni) ve okuma ışığı
    cq.add(kit.vent(0.34, 0.12, { x: -0.1, y: 0.862, z: 0.2, rx: PI / 2 }));
    cq.add(kit.box(0.3, 0.012, 0.1, mat.lamp, { x: 0.15, y: 0.862, z: 0.3 }));
    // başlık ve alt çıkıntı (ön yüzde)
    cq.add(kit.box(1.02, 0.2, 0.14, white, { y: 0.83, z: D - 0.03 })); cq.add(kit.box(1.02, 0.1, 0.14, white, { y: -0.88, z: D - 0.03 }));
    cq.add(kit.vent(0.5, 0.1, { x: -0.18, y: 0.83, z: D + 0.045 }));
    cq.add(kit.text('CQ-1', { h: 0.045, x: 0.28, y: 0.83, z: D + 0.047, bg: '#f4f2ea' }));
    cq.add(kit.led('green', { x: 0.43, y: 0.83, z: D + 0.047 }));
    cq.add(kit.handrail(0.6, { y: -0.88, z: D + 0.04 }));
    // açık duran körüklü kapı: yakın kenarda katlanmış
    for (let i = 0; i < 6; i++) cq.add(kit.box(0.08, 1.52, 0.012, mat.fabric, { x: -0.47 + i * 0.03, y: -0.02, z: D + 0.03 + (i % 2) * 0.05, ry: i % 2 ? 1.0 : -1.0 }));
    cq.add(kit.box(0.2, 0.025, 0.1, mat.alu, { x: -0.4, y: 0.74, z: D + 0.05 })); cq.add(kit.box(0.2, 0.025, 0.1, mat.alu, { x: -0.4, y: -0.78, z: D + 0.05 }));
    // yan duvardaki (hizmet duvarı) kumanda paneli ve okuma lambası
    const uw = utilityWall(cq);
    uw.add(kit.box(0.26, 0.2, 0.025, mat.dark, { x: 0.25, y: -0.64, z: 0.0125 }));
    uw.add(kit.screen(0.12, 0.08, 'data', { x: 0.2, y: -0.64, z: 0.027, seed: 31 }));
    uw.add(kit.led('green', { x: 0.33, y: -0.6, z: 0.027 })); uw.add(kit.led('amber', { x: 0.33, y: -0.66, z: 0.027 }));
    uw.add(kit.vent(0.14, 0.1, { x: 0.12, y: -0.4, z: 0.006 }));
    uw.add(kit.cyl(0.03, 0.06, mat.lamp, { axis: 'x', x: 0.3, y: 0.78, z: 0.1 }));
    uw.add(kit.tube([[0.04, 0.72, 0.01], [0.08, 0.8, 0.07], [0.22, 0.8, 0.1]], 0.008, mat.dark));
    ctx.object('cq', cq, { view: { pos: [-2.3, 0.15, -0.45], look: [B5 - 0.05, 0.0, HZ - 0.2] } });
  }

  // ── Uyku tulumu (açık kabinin arka duvarına bağlı) ──────────────────
  const bagX = -0.12;
  {
    const sb = ctx.mount('S', B5, 0, 0);
    const up = kit.capsule(0.21, 0.5, bagBlue, { axis: 'y', x: bagX, y: 0.15, z: 0.075 }); up.scale.set(1.0, 1, 0.32); sb.add(up);
    const lo = kit.capsule(0.17, 0.36, bagBlue, { axis: 'y', x: bagX, y: -0.45, z: 0.065 }); lo.scale.set(1.0, 1, 0.34); sb.add(lo);
    sb.add(kit.box(0.007, 1.2, 0.004, mat.alu, { x: bagX + 0.03, y: -0.08, z: 0.133 }));            // fermuar
    const hood = kit.sphere(0.2, kit.color(0x3d5273, 0.95), { x: bagX, y: 0.58, z: 0.07, seg: 14, seg2: 10 }); hood.scale.set(1.0, 0.45, 0.4); sb.add(hood);
    sb.add(kit.box(0.28, 0.03, 0.05, mat.black, { x: bagX, y: 0.62, z: 0.1 }));                     // baş açıklığı
    for (const y of [0.3, -0.05, -0.4]) sb.add(kit.box(0.4, 0.012, 0.012, kit.color(0x3d5273, 0.95), { x: bagX, y, z: 0.13 }));
    sb.add(kit.rbox(0.28, 0.12, 0.05, 0.04, bagGrey, { x: bagX, y: 0.5, z: 0.14 }));                  // yastık
    for (const s of [-1, 1]) {
      sb.add(kit.strap([bagX + s * 0.1, 0.62, 0.1], [bagX + s * 0.14, 0.88, 0.015], { r: 0.009, mat: mat.blue }));
      sb.add(kit.strap([bagX + s * 0.1, -0.7, 0.08], [bagX + s * 0.15, -0.88, 0.015], { r: 0.009, mat: mat.blue }));
      sb.add(kit.box(0.03, 0.03, 0.012, mat.steel, { x: bagX + s * 0.14, y: 0.88, z: 0.018 })); sb.add(kit.box(0.03, 0.03, 0.012, mat.steel, { x: bagX + s * 0.15, y: -0.88, z: 0.018 }));
      sb.add(kit.strap([bagX + s * 0.26, 0.1, 0.012], [bagX + s * 0.2, 0.1, 0.1], { r: 0.007, mat: mat.yellow })); sb.add(kit.strap([bagX + s * 0.26, -0.3, 0.012], [bagX + s * 0.18, -0.3, 0.1], { r: 0.007, mat: mat.yellow }));
    }
    ctx.object('uyku-tulumu', sb, { view: { pos: [-2.4, 0.05, -0.4], look: [B5 - bagX, -0.1, HZ - 0.1] } });
  }

  // ── Kişisel köşe: dizüstüler, fotoğraflar, kulaklık, giysi çantası ──
  {
    const kp = ctx.mount('S', B5, 0, 0);
    const uw = utilityWall(kp);
    // dizüstüler yan duvara yatırılmış; ekran öne (koridora) bakar
    for (const [y, scr] of [[0.3, 'video'], [-0.12, 'procedure']]) {
      uw.add(kit.group([kit.laptop({ rx: PI / 2, screen: scr, seed: 41 + (y > 0 ? 1 : 2), open: 100 })], { x: 0.3, y, z: 0.0, rz: PI / 2 }));
    }
    // aile fotoğrafları arka duvarda
    kp.add(photo(0.1, 0.13, 0).translateX(0.22).translateY(0.62).translateZ(0.032));
    kp.add(photo(0.1, 0.13, 1).translateX(0.36).translateY(0.62).translateZ(0.032));
    kp.add(photo(0.13, 0.1, 2).translateX(0.3).translateY(0.5).translateZ(0.032));
    // kulaklık: kanca üzerinde
    const hp = kit.group([
      kit.torus(0.075, 0.009, mat.black, { arc: PI, seg: 16 }),
      kit.cyl(0.04, 0.03, mat.dark, { axis: 'x', x: -0.085, y: -0.03 }), kit.cyl(0.04, 0.03, mat.dark, { axis: 'x', x: 0.085, y: -0.03 }),
      kit.cyl(0.032, 0.012, mat.red, { axis: 'x', x: -0.065, y: -0.03 }), kit.cyl(0.032, 0.012, mat.red, { axis: 'x', x: 0.065, y: -0.03 }),
    ], { x: 0.3, y: -0.36, z: 0.08 });
    uw.add(hp); uw.add(kit.box(0.02, 0.02, 0.05, mat.steel, { x: 0.3, y: -0.3, z: 0.03 }));
    // giysi çantası arka duvarda
    kp.add(kit.ctb(0.3, 0.26, 0.12, { x: 0.28, y: -0.52, z: 0.08, label: 'GİYSİ', mat: kit.color(0xd7d2c4, 0.95) }));
    kp.add(kit.strap([0.1, -0.52, 0.015], [0.46, -0.52, 0.015], { r: 0.006, mat: mat.blue }));
    ctx.object('cq-kisisel', kp, { view: { pos: [-2.0, 0.3, -0.1], look: [B5 - 0.3, 0.1, HZ - 0.25] } });
  }

  // ── Bakım çalışma alanı (MWA) — iskele duvarı ───────────────────────
  {
    const m = ctx.mount('P', -0.5, 0, 0);
    m.add(kit.rbox(0.94, 1.5, 0.03, 0.04, mat.panel, { y: 0.1, z: 0.025 }));
    m.add(kit.decal(0.84, 0.64, toolBoard, { y: 0.52, z: 0.043 }));
    m.add(kit.text('MAINTENANCE WORK AREA', { h: 0.035, y: 0.86, z: 0.045, bg: '#1f4e79', color: '#ffffff' }));
    m.add(kit.box(0.9, 0.03, 0.46, mat.alu, { y: -0.12, z: 0.26 }));
    m.add(kit.decal(0.84, 0.4, benchTop, { y: -0.103, z: 0.26, rx: -PI / 2 }));
    for (const s of [-1, 1]) {
      m.add(kit.strap([s * 0.42, -0.14, 0.44], [s * 0.42, -0.58, 0.03], { mat: mat.steel, r: 0.013 }));
      m.add(kit.box(0.03, 0.03, 0.46, mat.steel, { x: s * 0.44, y: -0.12, z: 0.26 }));
    }
    // aletler ve donanım
    m.add(kit.cyl(0.013, 0.1, mat.yellow, { axis: 'x', x: -0.3, y: -0.085, z: 0.12 })); m.add(kit.cyl(0.004, 0.09, mat.steel, { axis: 'x', x: -0.2, y: -0.085, z: 0.12 }));
    m.add(kit.box(0.16, 0.012, 0.02, mat.steel, { x: -0.3, y: -0.095, z: 0.2, ry: 0.2 })); m.add(kit.torus(0.018, 0.006, mat.steel, { x: -0.38, y: -0.093, z: 0.19, axis: 'y' }));
    m.add(kit.box(0.1, 0.03, 0.15, mat.dark, { x: -0.08, y: -0.08, z: 0.3, ry: 0.1 })); m.add(kit.screen(0.05, 0.025, 'data', { x: -0.08, y: -0.064, z: 0.27, rx: -PI / 2, ry: 0, seed: 52 }));
    m.add(kit.rbox(0.07, 0.11, 0.03, 0.01, white, { x: 0.05, y: -0.095, z: 0.15, rx: -PI / 2, ry: 0 }));            // el tipi kan ölçüm cihazı
    const tray = kit.group([kit.box(0.26, 0.012, 0.18, mat.lightgrey), kit.box(0.26, 0.03, 0.01, mat.lightgrey, { z: 0.085, y: 0.014 }), kit.box(0.26, 0.03, 0.01, mat.lightgrey, { z: -0.085, y: 0.014 }), kit.box(0.01, 0.03, 0.18, mat.lightgrey, { x: 0.125, y: 0.014 }), kit.box(0.01, 0.03, 0.18, mat.lightgrey, { x: -0.125, y: 0.014 })], { x: 0.28, y: -0.1, z: 0.28 });
    for (let i = 0; i < 6; i++) tray.add(kit.cyl(0.006, 0.03, i % 2 ? mat.steel : mat.gold, { x: -0.1 + i * 0.04, y: 0.02, z: (i % 3) * 0.04 - 0.04, rz: 1.4, seg: 8 }));
    m.add(tray);
    m.add(kit.torus(0.05, 0.012, mat.black, { x: 0.35, y: -0.09, z: 0.1, axis: 'y' }));              // kablo bobini
    m.add(kit.strap([0.1, -0.1, 0.4], [0.2, -0.1, 0.46], { r: 0.005, mat: mat.yellow }));
    // görev ışığı
    m.add(kit.tube([[0.4, 0.4, 0.04], [0.42, 0.45, 0.2], [0.3, 0.38, 0.38]], 0.01, mat.dark));
    m.add(kit.lightFixture(0.32, { x: 0.18, y: 0.34, z: 0.4, rx: PI / 2 }));
    for (const s of [-1, 1]) m.add(kit.handrail(0.4, { x: s * 0.6, y: 0.2, rz: PI / 2 }));
    ctx.object('harmony-bakim', m, { view: { pos: [-0.35, 0.25, 0.5], look: [-0.5, 0.15, -HZ + 0.2] } });
  }

  // ── Göz muayene seti (sancak duvarı, x ≈ 0) ─────────────────────────
  const EX = 0.05;            // mount x
  const octX = 0.2, octZ = 0.3;   // OCT cihazı: mount X ve Z (merceği +X yönüne bakar)
  const lapX = -0.18, lapRy = -1.0;
  {
    const e = ctx.mount('S', EX, 0, 0);
    e.add(kit.rbox(0.96, 1.2, 0.03, 0.04, mat.panel, { y: 0.35, z: 0.025 }));
    e.add(kit.text('OCULAR HEALTH', { h: 0.035, x: -0.15, y: 0.84, z: 0.045, bg: '#1f4e79', color: '#ffffff' }));
    e.add(kit.box(0.9, 0.03, 0.5, mat.alu, { y: 0.305, z: 0.28 }));
    e.add(kit.decal(0.84, 0.44, benchTop, { y: 0.3205, z: 0.28, rx: -PI / 2 }));
    for (const s of [-1, 1]) { e.add(kit.strap([s * 0.42, 0.28, 0.48], [s * 0.42, -0.1, 0.03], { mat: mat.steel, r: 0.013 })); e.add(kit.box(0.03, 0.03, 0.5, mat.steel, { x: s * 0.44, y: 0.305, z: 0.28 })); }
    // OCT cihazı (optik koherans tomografi): merceği +X'e bakar, hasta yandan yaklaşır
    const oct = kit.group([], { x: octX, y: 0.32, z: octZ, ry: PI / 2 });
    oct.add(kit.rbox(0.36, 0.3, 0.3, 0.03, mat.lightgrey, { y: 0.15, z: 0.0 }));
    oct.add(kit.box(0.34, 0.03, 0.31, mat.white, { y: 0.31, z: 0.0 }));
    oct.add(kit.box(0.2, 0.14, 0.05, mat.dark, { y: 0.16, z: 0.14 }));                              // optik baş
    oct.add(kit.cyl(0.04, 0.03, mat.black, { axis: 'z', y: 0.16, z: 0.17 })); oct.add(kit.cyl(0.03, 0.006, mat.glass, { axis: 'z', y: 0.16, z: 0.187 }));
    // yan yüz (koridora bakan): etiket, ışıklar, küçük ekran
    const side = kit.group([], { x: -0.182, ry: -PI / 2 });
    side.add(kit.text('OCT', { h: 0.05, x: -0.05, y: 0.24, z: 0.0, bg: '#1f4e79', color: '#ffffff' }));
    side.add(kit.screen(0.14, 0.09, 'data', { x: 0.04, y: 0.12, z: 0.003, seed: 62 }));
    side.add(kit.led('green', { x: 0.1, y: 0.24, z: 0.004 })); side.add(kit.led('amber', { x: 0.13, y: 0.24, z: 0.004 }));
    oct.add(side);
    // çene ve alın dayanağı
    for (const s of [-1, 1]) oct.add(kit.box(0.014, 0.26, 0.02, mat.black, { x: s * 0.11, y: 0.17, z: 0.19 }));
    oct.add(kit.rbox(0.16, 0.012, 0.08, 0.02, mat.black, { x: 0, y: 0.04, z: 0.2, rx: PI / 2 }));
    oct.add(kit.box(0.24, 0.02, 0.014, mat.black, { y: 0.04, z: 0.235 }));                        // çene yastığı
    oct.add(kit.box(0.24, 0.03, 0.03, mat.black, { y: 0.26, z: 0.19 })); oct.add(kit.box(0.2, 0.025, 0.012, mat.rubber, { y: 0.26, z: 0.208 }));   // alın dayanağı
    e.add(oct);
    // fundoskop (el aleti) askıda
    const fd = kit.group([kit.box(0.05, 0.07, 0.03, mat.dark, { y: -0.02, z: -0.005 })], { x: -0.28, y: 0.66, z: 0.04 });
    fd.add(kit.cyl(0.014, 0.15, mat.black, { y: 0.03, z: 0.035, seg: 12 }));
    fd.add(kit.box(0.06, 0.045, 0.05, mat.grey, { y: 0.13, z: 0.04 })); fd.add(kit.cyl(0.014, 0.02, mat.glass, { axis: 'z', y: 0.13, z: 0.075 }));
    e.add(fd);
    // tonometre: rafın üstünde (kalem biçimli, ayaklı)
    e.add(kit.box(0.06, 0.012, 0.06, mat.dark, { x: -0.38, y: 0.327, z: 0.12 }));
    e.add(kit.cyl(0.012, 0.13, mat.white, { x: -0.38, y: 0.395, z: 0.12 })); e.add(kit.cyl(0.004, 0.04, mat.steel, { x: -0.38, y: 0.47, z: 0.12 }));
    e.add(kit.box(0.26, 0.17, 0.07, kit.color(0x2c6bb3, 0.8), { x: 0.3, y: 0.8, z: 0.045 }));        // mavi tanı çantası
    e.add(kit.text('DIAGNOSTIC', { h: 0.026, x: 0.3, y: 0.8, z: 0.084, bg: '#ffffff' }));
    // dizüstü: ekranı hemşireye (−X, öne) doğru döndürülmüş
    e.add(kit.laptop({ x: lapX, y: 0.32, z: 0.3, ry: lapRy, screen: octScreen, seed: 61, open: 105 }));
    e.add(kit.handrail(0.4, { x: -0.75, y: 0.3, rz: PI / 2 }));
    ctx.object('goz-seti', e, { view: { pos: [0.85, 0.5, -0.55], look: [-0.05, 0.4, 0.45] } });
  }

  // ── Acil durum donanımı: yangın söndürücü + taşınabilir solunum cihazı (iskele) ──
  {
    const em = ctx.mount('P', 0.28, 0.1, 0.02);
    em.add(kit.fireExt({ x: -0.2, y: -0.15 }));
    em.add(kit.text('PFE', { h: 0.035, x: -0.2, y: 0.28, z: 0.01, bg: '#ffffff' }));
    em.add(kit.rbox(0.3, 0.38, 0.14, 0.04, mat.orange, { x: 0.15, y: -0.05, z: 0.09 }));
    em.add(kit.text('PBA', { h: 0.05, x: 0.15, y: 0.08, z: 0.162, bg: '#ffffff' }));
    em.add(kit.torus(0.05, 0.012, mat.black, { x: 0.15, y: -0.1, z: 0.165 })); em.add(kit.cyl(0.04, 0.008, mat.glass, { axis: 'z', x: 0.15, y: -0.1, z: 0.168 }));
    em.add(kit.tube([[0.28, -0.1, 0.12], [0.34, -0.25, 0.2], [0.2, -0.38, 0.18]], 0.014, mat.dark));
    em.add(kit.decal(0.56, 0.07, (g, W, H) => { g.fillStyle = '#b8ff9a'; g.fillRect(0, 0, W, H); g.fillStyle = '#143a14'; g.font = `700 ${H * 0.62}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EMERGENCY · ACİL', W / 2, H / 2); }, { x: 0.0, y: 0.43, z: 0.012, glow: true }));
    ctx.object('harmony-acil', em, { view: { pos: [0.35, 0.2, 0.65], look: [0.4, 0.1, -HZ + 0.1] } });
  }

  // ── Ayrıntılar: çantalar, kablolar, kamera ──────────────────────────
  {
    const bo = ctx.mount('O', -0.2, 0, 0.03);
    bo.add(kit.ctb(0.5, 0.42, 0.25, { x: -0.1, y: 0.3, z: 0.13, label: 'CTB 1213' })); bo.add(kit.ctb(0.42, 0.4, 0.22, { x: 0.15, y: -0.3, z: 0.12, label: false }));
    bo.add(kit.strap([-0.5, 0.58, 0.02], [0.5, 0.58, 0.02], { mat: mat.blue })); bo.add(kit.strap([-0.5, -0.6, 0.02], [0.5, -0.6, 0.02], { mat: mat.blue }));
    const bd = ctx.mount('D', 0.05, 0, 0.03);
    bd.add(kit.ctb(0.5, 0.42, 0.25, { x: -0.2, y: 0.3, z: 0.13, label: 'CTB 0842' })); bd.add(kit.ctb(0.4, 0.34, 0.2, { x: 0.3, y: -0.25, z: 0.11, label: false }));
    bd.add(kit.strap([-0.55, 0.52, 0.02], [0.55, 0.52, 0.02], { mat: mat.blue }));
    const bo2 = ctx.mount('O', 3.0, 0.25, 0.03);
    bo2.add(kit.ctb(0.45, 0.38, 0.22, { x: 0, y: 0, z: 0.12, label: false })); bo2.add(kit.velcro({ x: 0.3, y: 0.4, z: 0.01 })); bo2.add(kit.handrail(0.5, { x: 0, y: -0.5, z: 0.0 }));
    const bd2 = ctx.mount('D', 3.0, -0.2, 0.03);
    bd2.add(kit.ctb(0.45, 0.38, 0.22, { x: 0, y: 0, z: 0.12, label: 'CTB 0377' })); bd2.add(kit.velcro({ x: 0.3, y: 0.4, z: 0.01, yellow: true }));
    const cam = ctx.mount('O', -0.85, 0.6, 0.02); cam.add(kit.strap([0, 0, 0], [0, 0, 0.1], { r: 0.012, mat: mat.dark })); cam.add(kit.camera({ z: 0.14, rx: 0.3 }));
    const h1 = ctx.mount('S', 2.55, 0, 0.0); h1.add(kit.handrail(0.5, { y: 0.1, rz: PI / 2 }));
    const h2 = ctx.mount('P', 2.55, 0, 0.0); h2.add(kit.handrail(0.5, { y: -0.1, rz: PI / 2 }));
    const h3 = ctx.mount('S', -0.85, 0, 0.0); h3.add(kit.handrail(0.5, { y: 0.0, rz: PI / 2 }));
    ctx.add(kit.tube([[B4 + 0.5, 0.97, -0.5], [B4 + 0.9, 0.98, -0.2], [0.4, 0.98, 0.1], [1.0, 0.98, 0.4]], 0.016, mat.fabric));
  }

  // ══ Hemşire modu sahneleri ══
  const NURSE = { shirt: 0x1fa99b, pants: 0x27324a, emblem: 'nurse' };
  const POSE_TYPE = { ...kit.POSES.neutral, spine: 0.12, head: [0.35, 0], sh: [[0.95, 0.15, 0], [0.95, 0.15, 0]], el: [1.15, 1.15] };
  const POSE_OCT = { ...kit.POSES.neutral, spine: 0.2, head: [0, 0], sh: [[0.5, 0.2, 0], [0.5, 0.2, 0]], el: [1.0, 1.0], hip: [[0.55, 0.14], [0.55, 0.14]], kn: [0.7, 0.7] };

  // 1) Uyku: açık kabinde tulumda uyuyan mürettebat + kapının önünde uyku günlüğü tutan hemşire
  {
    const g = new THREE.Group();
    let q0 = null, p0 = null; const qd = new THREE.Quaternion(), zAx = new THREE.Vector3(0, 0, 1);
    const m = ctx.mount('S', B5, 0, 0); g.add(m);
    const full = kit.capsule(0.235, 0.6, kit.color(0x4b6586, 0.95), { axis: 'y', x: bagX, y: -0.32, z: 0.22 }); full.scale.set(1.05, 1, 0.78); m.add(full);
    m.add(kit.box(0.007, 0.7, 0.004, mat.alu, { x: bagX, y: -0.32, z: 0.4 }));
    const sl = new THREE.Group(); sl.userData.dynamic = true; sl.position.set(bagX, 0.0, 0.25); m.add(sl);
    const sleeper = kit.figure({ pose: { ...kit.POSES.sleep, hip: [[0.04, 0.06], [0.05, 0.06]], kn: [0.08, 0.1] }, shirt: 0x5b5f66, pants: 0x1d1f24, skin: 0xc68a62, hair: 0x2b211b, long: true });
    kit.aim(sleeper, [0, 0.05, 1], [0, 1, 0]); sl.add(sleeper);
    const nurse = kit.figure({ ...NURSE, pose: 'hold', x: -0.65, y: -0.05, z: 0.85, skin: 0xe0b08c, hair: 0x6b4a2a });
    const f = new THREE.Vector3(0.72, 0, -0.69).normalize();
    kit.aim(nurse, [f.x, f.y, f.z], [0, 1, 0]); m.add(nurse);
    const tab = kit.group([kit.rbox(0.27, 0.19, 0.012, 0.015, mat.dark), kit.screen(0.25, 0.16, sleepLog, { z: 0.0065 })], { x: -0.65 + f.x * 0.38, y: 0.24, z: 0.85 + f.z * 0.38 });
    kit.aim(tab, [-f.x, 0.1, -f.z], [0, 1, 0]); m.add(tab);
    ctx.scene('uyku', g, { view: { pos: [-3.3, 0.3, -0.75], look: [-2.4, 0.0, 0.5] }, tick: (t) => { if (!q0) { q0 = sl.quaternion.clone(); p0 = sl.position.clone(); } sl.quaternion.copy(q0).multiply(qd.setFromAxisAngle(zAx, 0.03 * Math.sin(t * 0.45))); sl.position.set(p0.x, p0.y + 0.008 * Math.sin(t * 0.6), p0.z); } });
  }
  // 2) Göz muayenesi: OCT çene dayanağında mürettebat + cihazı ve dizüstüyü kullanan hemşire
  {
    const g = new THREE.Group();
    const m = ctx.mount('S', EX, 0, 0); g.add(m);
    const subj = kit.figure({ pose: POSE_OCT, shirt: 0x2f5d9b, pants: 0xb7a47f, skin: 0x8a5a3c, hair: 0x1a1410, x: octX + 0.46, y: -0.23, z: octZ });
    kit.aim(subj, [-1, 0, 0], [0, 1, 0]); m.add(subj);
    const ux = Math.sin(lapRy), uz = Math.cos(lapRy);           // dizüstünün ön (klavye) yönü
    const nurse = kit.figure({ ...NURSE, pose: POSE_TYPE, x: lapX + ux * 0.65, y: -0.18, z: 0.3 + uz * 0.65, skin: 0xe0b08c, hair: 0x6b4a2a });
    kit.aim(nurse, [-ux, 0, -uz], [0, 1, 0]); m.add(nurse);
    ctx.scene('goz-muayenesi', g, { view: { pos: [-1.7, 0.3, -0.6], look: [0.1, 0.25, 0.6] } });
  }
}
