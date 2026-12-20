// İstasyonun dış modeli: modül gövdeleri, kafes kiriş (truss), güneş panelleri, radyatörler, robot kollar, kenetli araçlar.
// Tümü basit geometrilerden işlemsel olarak üretilir. Seçilebilir parçalar userData.pick = { type, id } taşır.
import * as THREE from 'three';
import { MODULES, MOD, basis, openings, R_HULL } from './layout.js';
import { canvasTexture, rng, DEG } from '../core/util.js';

const TRUSS_Y = 5.3;

function hullTexture(base, line, seed = 1, dots = true) {
  const r = rng(seed);
  const t = canvasTexture(512, 256, (g, W, H) => {
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${0.02 + r() * 0.05})`; g.fillRect(r() * W, r() * H, 2 + r() * 14, 1 + r() * 5); }
    g.strokeStyle = line; g.lineWidth = 2;
    for (let x = 0; x <= W; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    if (dots) for (let x = 8; x < W; x += 64) for (let y = 8; y < H; y += 64) { g.fillStyle = 'rgba(60,60,60,0.5)'; g.fillRect(x, y, 3, 3); g.fillRect(x + 45, y + 45, 3, 3); }
    g.fillStyle = '#c9a23c'; for (let i = 0; i < 10; i++) g.fillRect(r() * W, Math.floor(r() * 4) * 64 + 30, 26, 3); // tutamaklar
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function buildExterior() {
  const root = new THREE.Group(); root.name = 'exterior';
  const picks = [];        // seçilebilir ağlar
  const labels = [];       // { id, type, pos:Vector3 }
  const anims = [];        // fn(t, dt, sunDir)
  const M = (color, rough = 0.7, metal = 0.1, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const texHullW = hullTexture('#d9dadb', 'rgba(70,74,80,0.55)', 3);
  const texHullR = hullTexture('#cfcabd', 'rgba(90,84,70,0.5)', 5, false);
  const texFoil = hullTexture('#b98f3a', 'rgba(60,40,10,0.6)', 7, false);
  const mats = {
    white: M(0xe6e7e8, 0.6, 0.15), silver: M(0xb9bdc2, 0.38, 0.7), dark: M(0x2a2c30, 0.7, 0.3), black: M(0x121316, 0.6, 0.2),
    gold: M(0xc9a24a, 0.35, 0.85), foil: M(0xffffff, 0.35, 0.8, { map: texFoil }), truss: M(0x8d8f93, 0.5, 0.65), trussDark: M(0x5b5d62, 0.55, 0.6),
    radiator: M(0xf1f1ee, 0.55, 0.05, { side: THREE.DoubleSide }), glassDark: M(0x0d1620, 0.1, 0.6),
    window: new THREE.MeshStandardMaterial({ color: 0x20262e, emissive: 0xffe2b0, emissiveIntensity: 0.9, roughness: 0.3 }),
    soyuz: M(0x6b6f63, 0.85, 0.05), soyuzW: M(0xd8d8d2, 0.7, 0.1), orange: M(0xd9722a, 0.7, 0.1),
  };
  const tag = (o, pick) => { o.traverse((c) => { if (c.isMesh) { c.userData.pick = pick; picks.push(c); } }); return o; };
  const cylX = (r1, r2, len, m, seg = 40, open = false) => { const g = new THREE.CylinderGeometry(r2, r1, len, seg, 1, open); g.rotateZ(-Math.PI / 2); return new THREE.Mesh(g, m); };
  const boxM = (w, h, d, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; };
  const hullMat = (tex, len, r, color = 0xffffff, rough = 0.55, metal = 0.35) => { const t = tex.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(len / 2.2)), Math.max(2, Math.round((r * 6.28) / 3.2))); return M(color, rough, metal, { map: t }); };

  // ───────────── Basınçlı modüller ─────────────
  const hullStyle = {
    destiny: [texHullW, 0xf2f3f4], harmony: [texHullW, 0xf2f3f4], unity: [texHullW, 0xeeeeea], tranquility: [texHullW, 0xf2f3f4],
    leonardo: [texHullW, 0xe9ecef], columbus: [texHullW, 0xdfe3e8], kibo: [texHullW, 0xf4f4f1], elm: [texHullW, 0xf4f4f1], quest: [texHullW, 0xececec],
    zarya: [texHullR, 0xf0ede4], zvezda: [texHullR, 0xf0ede4], nauka: [texHullR, 0xf3f1ea], poisk: [texHullR, 0xe9e5da], rassvet: [texHullR, 0xe9e5da], prichal: [texHullR, 0xe6e2d8],
  };
  const modGroups = {};
  for (const mod of MODULES) {
    const b = basis(mod);
    const g = new THREE.Group(); g.name = `ext:${mod.id}`;
    g.position.set(...mod.origin); g.quaternion.copy(b.quat);
    const e = mod.ext, len = e.x1 - e.x0, xc = (e.x0 + e.x1) / 2;
    const [tex, col] = hullStyle[mod.id] || [texHullW, 0xe8e8e8];
    const hm = hullMat(tex, len, e.r, col);
    if (mod.id === 'cupola') {
      // kesik altıgen koni + 7 pencere (6 yamuk + 1 yuvarlak); yerel +x nadire bakar
      const body = cylX(1.48, 1.0, 1.1, mats.dark, 6); body.position.x = -0.1; g.add(body);
      g.add(cylX(1.15, 1.15, 0.3, mats.silver, 24).translateX(-0.72));
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const w = boxM(0.06, 0.78, 0.92, mats.window);
        w.position.set(-0.05, Math.cos(a) * 1.1, Math.sin(a) * 1.1); w.rotation.x = a; w.rotation.order = 'XYZ';
        w.rotateZ(-0.42);
        g.add(w);
      }
      const top = cylX(0.42, 0.42, 0.06, mats.window, 28); top.position.x = 0.47; g.add(top);
      g.add(cylX(0.55, 0.55, 0.05, mats.silver, 28).translateX(0.44));
    } else if (mod.id === 'quest') {
      g.add(cylX(e.r, e.r, 2.9, hm).translateX(0));
      g.add(cylX(e.r, e.r2, 0.5, hm).translateX(1.7));
      g.add(cylX(e.r2, e.r2, 2.1, hullMat(texHullW, 2.1, 1.0, 0xe8e8e8)).translateX(3.0));
      g.add(cylX(e.r2, 0.7, 0.25, mats.silver).translateX(4.15));
      // yüksek basınçlı oksijen/azot tankları
      for (const [y, z] of [[1.7, 1.2], [1.7, -1.2], [-1.7, 1.2], [-1.7, -1.2]]) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), mats.white); t.position.set(2.6, y * 0.72, z * 0.72); g.add(t); }
    } else if (mod.id === 'pma1' || mod.id === 'pma2') {
      g.add(cylX(mod.id === 'pma2' ? 1.15 : 0.75, mod.id === 'pma2' ? 0.75 : 1.15, len, mats.dark, 28).translateX(xc));
      g.add(cylX(0.8, 0.8, 0.25, mats.silver, 28).translateX(mod.id === 'pma2' ? e.x1 + 0.1 : e.x0 - 0.1));
    } else if (mod.id === 'dragon') {
      // Crew Dragon: burun (kenetlenme) -x ucunda; kapsül + gövde (trunk)
      const cap = cylX(1.0, 1.85, 2.4, mats.white, 36); cap.position.x = -0.1; g.add(cap);
      g.add(cylX(0.62, 1.0, 0.5, mats.white, 28).translateX(-1.55));
      g.add(cylX(1.85, 1.85, 0.25, mats.dark, 36).translateX(1.22));
      const trunk = cylX(1.85, 1.85, 3.4, mats.white, 36); trunk.position.x = 3.05; g.add(trunk);
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(1.87, 1.87, 3.3, 36, 1, true, 0, Math.PI), mats.glassDark); sp.geometry.rotateZ(-Math.PI / 2); sp.position.x = 3.05; g.add(sp);
      for (const s of [1, -1]) { const fin = boxM(1.6, 0.06, 0.9, mats.white, 4.0, 0, s * 2.2); g.add(fin); }
      for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.283 + 0.6; const w = boxM(0.3, 0.05, 0.22, mats.glassDark, -0.4, Math.cos(a) * 1.5, Math.sin(a) * 1.5); w.rotation.x = a + Math.PI / 2; g.add(w); }
    } else if (mod.id === 'zvezda') {
      g.add(cylX(1.0, 1.0, 1.9, hm).translateX(-5.6));
      g.add(cylX(1.0, 2.05, 0.5, hm).translateX(-4.5));
      g.add(cylX(2.05, 2.05, 4.9, hm).translateX(-1.8));
      g.add(cylX(2.05, 1.45, 0.7, hm).translateX(1.0));
      g.add(cylX(1.45, 1.45, 3.1, hm).translateX(2.9));
      const sph = new THREE.Mesh(new THREE.SphereGeometry(1.2, 24, 16), hm); sph.position.x = 5.35; g.add(sph);
      for (const s of [1, -1]) { // güneş panelleri (toplam açıklık ~30 m)
        g.add(boxM(0.12, 0.12, 2.2, mats.silver, -1.2, 0, s * 3.1));
        const p = boxM(2.9, 0.05, 11.5, M(0x1a2740, 0.4, 0.3), -1.2, 0, s * 9.8); g.add(p);
        g.add(boxM(2.9, 0.052, 0.08, mats.silver, -1.2, 0, s * 9.8));
      }
    } else if (mod.id === 'zarya') {
      g.add(cylX(2.05, 2.05, 9.6, hm).translateX(-1.5));
      g.add(cylX(2.05, 1.35, 1.6, hm).translateX(4.1));
      const sph = new THREE.Mesh(new THREE.SphereGeometry(1.35, 24, 16), hm); sph.position.x = 5.2; g.add(sph);
      g.add(cylX(2.05, 1.1, 0.4, hm).translateX(-6.5));
      for (const s of [1, -1]) g.add(boxM(3.2, 0.3, 1.4, M(0x1a2740, 0.4, 0.3), -1.0, 0, s * 2.9)); // toplanmış paneller
    } else if (mod.id === 'nauka') {
      g.add(cylX(2.1, 2.1, 10.5, hm).translateX(0.6));
      const s1 = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), hm); s1.position.x = -5.6; g.add(s1);
      g.add(cylX(2.1, 1.3, 1.1, hm).translateX(6.4));
      for (const s of [1, -1]) { g.add(boxM(0.1, 2.0, 0.1, mats.silver, 1.5, s * 3.0, 0)); g.add(boxM(3.0, 9.5, 0.05, M(0x1a2740, 0.4, 0.3), 1.5, s * 8.6, 0)); }
      // Avrupa Robot Kolu (ERA)
      const era = new THREE.Group();
      era.add(boxM(4.9, 0.28, 0.28, mats.white, 0, 0, 0)); const e2 = boxM(4.9, 0.28, 0.28, mats.white, 2.6, 0.0, 2.1); e2.rotation.y = 0.95; era.add(e2);
      era.position.set(-2.0, 0, 2.45); g.add(tag(era, { type: 'part', id: 'era' }));
    } else if (mod.id === 'prichal') {
      const sph = new THREE.Mesh(new THREE.SphereGeometry(1.65, 28, 20), hm); g.add(sph);
      for (const [y, z] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.5, 24), mats.silver); c.position.set(0, y * 1.75, z * 1.75); if (z) c.rotation.x = Math.PI / 2; g.add(c); }
      g.add(cylX(0.65, 0.65, 0.5, mats.silver, 24).translateX(1.75));
    } else if (mod.id === 'beam') {
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(1.6, 1.9, 8, 28), M(0xdfe1e2, 0.9, 0.05)); body.geometry.rotateZ(-Math.PI / 2); body.position.x = 0.1; g.add(body);
      for (let i = -2; i <= 2; i++) g.add(new THREE.Mesh(new THREE.TorusGeometry(1.61, 0.03, 6, 40), mats.silver).rotateY(Math.PI / 2).translateZ(i * 0.45 + 0.1));
    } else if (mod.id === 'bishop') {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), M(0xcfd3d8, 0.5, 0.5)); dome.geometry.rotateZ(-Math.PI / 2); dome.scale.x = 1.1; dome.position.x = -0.2; g.add(dome);
      g.add(cylX(1.0, 1.0, 0.7, M(0xcfd3d8, 0.5, 0.5), 24).translateX(-0.5));
    } else {
      const usos = mod.style === 'usos';
      g.add(cylX(e.r, e.r, len, hm).translateX(xc));
      if (mod.style === 'ros') { // yuvarlak uçlu küçük Rus modülleri
        for (const s of [1, -1]) { const cap = new THREE.Mesh(new THREE.SphereGeometry(e.r, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), hm); cap.geometry.rotateZ(s > 0 ? -Math.PI / 2 : Math.PI / 2); cap.scale.x = 0.55; cap.position.x = s > 0 ? e.x1 : e.x0; g.add(cap); }
      } else {
        for (const s of [1, -1]) { // uç konileri + kenetlenme halkası
          const c = cylX(s > 0 ? e.r : 1.12, s > 0 ? 1.12 : e.r, 0.32, hm); c.position.x = (s > 0 ? e.x1 : e.x0) + s * 0.16; g.add(c);
          g.add(cylX(1.12, 1.12, 0.1, mats.silver, 32).translateX((s > 0 ? e.x1 : e.x0) + s * 0.34));
        }
      }
      if (usos) for (const o of openings(mod)) { // radyal kapak boyunları
        if (o.face[0] === 'x') continue;
        const n = new THREE.Vector3(o.face[0] === 'y' ? 0 : 0, o.face === 'y+' ? 1 : o.face === 'y-' ? -1 : 0, o.face === 'z+' ? 1 : o.face === 'z-' ? -1 : 0);
        const stub = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.9, 28), mats.silver);
        stub.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
        stub.position.set(o.c.x, 0, 0).addScaledVector(n, e.r - 0.1);
        g.add(stub);
      }
      if (mod.id === 'kibo') { // uç pencereleri ve hava kilidi
        for (const s of [1, -1]) { const w = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20), mats.window); w.position.set(e.x1 + 0.36, 0.2, s * 0.75); w.rotation.y = Math.PI / 2; g.add(w); }
        g.add(cylX(0.75, 0.75, 1.2, mats.silver, 24).translateX(e.x1 + 0.8).translateY(-0.55));
      }
      if (mod.id === 'destiny') { const w = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20), mats.window); w.position.set(0.5, -e.r - 0.01, 0); w.rotation.x = Math.PI / 2; g.add(w); }
    }
    tag(g, { type: 'module', id: mod.id });
    root.add(g); modGroups[mod.id] = g;
    const c = new THREE.Vector3(xc, 0, 0).applyMatrix4(b.matrix);
    labels.push({ id: mod.id, type: 'module', pos: c, r: e.r });
  }

  // ───────────── PMA-3 (Harmony zeniti) ve Z1 ─────────────
  const pma3 = new THREE.Group();
  const p3 = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.15, 2.0, 28), mats.dark); p3.position.y = R_HULL + 1.55; pma3.add(p3);
  pma3.add(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.25, 28), mats.silver).translateY(R_HULL + 2.65));
  pma3.position.set(9.95, 0, 0); root.add(tag(pma3, { type: 'part', id: 'pma3' }));
  const z1 = new THREE.Group();
  z1.add(boxM(4.2, 2.2, 3.6, mats.foil, 0, R_HULL + 1.6, 0));
  z1.add(boxM(0.25, 3.4, 0.25, mats.silver, 1.2, R_HULL + 4.2, -1.2));
  const dish = new THREE.Mesh(new THREE.SphereGeometry(1.0, 24, 10, 0, Math.PI * 2, 0, 0.9), M(0xf2f2f0, 0.5, 0.1, { side: THREE.DoubleSide })); dish.position.set(1.2, R_HULL + 6.4, -1.2); dish.rotation.x = Math.PI * 0.9; z1.add(dish);
  z1.position.set(-7.6, 0, 0); root.add(tag(z1, { type: 'part', id: 'truss' }));

  // ───────────── Kafes kiriş (Integrated Truss Structure) ─────────────
  function trussSeg(z0, z1v, w = 4.0, h = 3.2, m = mats.truss) {
    const g = new THREE.Group();
    const L = z1v - z0, n = Math.max(1, Math.round(L / 3.4)), bay = L / n, t = 0.14;
    for (const sx of [1, -1]) for (const sy of [1, -1]) g.add(boxM(t, t, L, m, (sx * w) / 2, (sy * h) / 2, (z0 + z1v) / 2));
    for (let i = 0; i <= n; i++) {
      const z = z0 + i * bay;
      for (const sy of [1, -1]) g.add(boxM(w, t * 0.8, t * 0.8, m, 0, (sy * h) / 2, z));
      for (const sx of [1, -1]) g.add(boxM(t * 0.8, h, t * 0.8, m, (sx * w) / 2, 0, z));
      if (i < n) {
        const dl = Math.hypot(bay, h), a = Math.atan2(h, bay) * (i % 2 ? 1 : -1);
        for (const sx of [1, -1]) { const d = boxM(t * 0.6, t * 0.6, dl, m, (sx * w) / 2, 0, z + bay / 2); d.rotation.x = a; g.add(d); }
        const dl2 = Math.hypot(bay, w), a2 = Math.atan2(w, bay) * (i % 2 ? 1 : -1);
        for (const sy of [1, -1]) { const d = boxM(t * 0.6, t * 0.6, dl2, m, 0, (sy * h) / 2, z + bay / 2); d.rotation.y = -a2; g.add(d); }
      }
    }
    return g;
  }
  function mergeGroup(g, pick) { // çizim çağrılarını azalt: aynı malzemeli kutuları birleştir
    g.updateMatrixWorld(true);
    const by = new Map();
    g.traverse((o) => { if (o.isMesh) { if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(o); } });
    const out = new THREE.Group();
    for (const [m, list] of by) {
      let n = 0; const parts = list.map((o) => { const geo = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld); n += geo.attributes.position.count; return geo; });
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let off = 0;
      for (const geo of parts) { pos.set(geo.attributes.position.array, off * 3); nor.set(geo.attributes.normal.array, off * 3); if (geo.attributes.uv) uv.set(geo.attributes.uv.array, off * 2); off += geo.attributes.position.count; geo.dispose(); }
      const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); bg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      out.add(new THREE.Mesh(bg, m));
    }
    return pick ? tag(out, pick) : out;
  }
  const rr = rng(42);
  const fixed = new THREE.Group();
  fixed.add(trussSeg(-27, 27));
  for (let i = 0; i < 26; i++) { // kiriş üzerindeki donanım kutuları
    const z = -26 + rr() * 52; if (Math.abs(z) < 2.5) continue;
    fixed.add(boxM(1 + rr() * 1.6, 0.8 + rr() * 1.2, 1 + rr() * 2.2, rr() < 0.5 ? mats.white : rr() < 0.5 ? mats.foil : mats.silver, (rr() - 0.5) * 2.6, (rr() < 0.5 ? 1 : -1) * (1.7 + rr() * 0.6), z));
  }
  fixed.add(boxM(3.4, 1.4, 5.5, mats.foil, 0, -2.2, 0)); // S0 alt donanımı (Destiny'ye bağlantı)
  for (const s of [1, -1]) { fixed.add(boxM(0.22, 2.6, 0.22, mats.silver, 1.5, -2.9, s * 2.2)); fixed.add(boxM(0.22, 2.6, 0.22, mats.silver, -1.5, -2.9, s * 2.2)); }
  fixed.position.y = TRUSS_Y;
  const fixedMerged = mergeGroup(fixed, { type: 'part', id: 'truss' });
  root.add(fixedMerged);
  labels.push({ id: 'truss', type: 'part', pos: new THREE.Vector3(0, TRUSS_Y + 2.4, 14) });

  // Radyatörler (S1 ve P1 üzerinde 3'er panel, kıça doğru uzanır)
  const radG = new THREE.Group();
  for (const s of [1, -1]) for (let i = 0; i < 3; i++) {
    const z = s * (10.5 + i * 3.6);
    const pan = new THREE.Group();
    for (let k = 0; k < 8; k++) { const p = boxM(2.75, 0.05, 3.3, mats.radiator, -2.6 - k * 2.85, 0, 0); p.rotation.z = (k % 2 ? 1 : -1) * 0.07; pan.add(p); }
    pan.add(boxM(1.2, 0.5, 2.4, mats.white, -1.0, 0, 0));
    pan.position.set(-1.2, TRUSS_Y - 0.3, z); pan.rotation.x = s * 0.0;
    radG.add(pan);
  }
  root.add(mergeGroup(radG, { type: 'part', id: 'radiator' }));
  labels.push({ id: 'radiator', type: 'part', pos: new THREE.Vector3(-14, TRUSS_Y, 14) });

  // ───────────── Güneş panelleri (SARJ ile Güneş'i izler) ─────────────
  const cellTex = canvasTexture(256, 512, (g, W, H) => {
    g.fillStyle = '#111c33'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 16) for (let x = 0; x < W; x += 16) { g.fillStyle = `rgb(${18 + ((x + y) % 32 ? 6 : 0)},${30 + ((x * 7 + y * 3) % 20)},${62 + ((x + y * 5) % 26)})`; g.fillRect(x + 1, y + 1, 14, 14); }
    g.fillStyle = 'rgba(200,170,90,0.55)'; for (let y = 0; y < H; y += 64) g.fillRect(0, y, W, 2);
  });
  cellTex.wrapS = cellTex.wrapT = THREE.RepeatWrapping; cellTex.repeat.set(2, 8);
  const backTex = canvasTexture(128, 256, (g, W, H) => { g.fillStyle = '#b8752a'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(70,35,5,0.6)'; for (let y = 0; y < H; y += 12) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } });
  backTex.wrapS = backTex.wrapT = THREE.RepeatWrapping; backTex.repeat.set(1, 6);
  const rosaTex = canvasTexture(256, 256, (g, W, H) => {
    g.fillStyle = '#070b14'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 32) for (let x = 0; x < W; x += 16) { g.fillStyle = `rgb(${8 + ((x + y) % 48 ? 3 : 0)},${12 + ((x * 5 + y) % 9)},${24 + ((x + y * 3) % 14)})`; g.fillRect(x + 1, y + 1, 14, 30); }
    g.fillStyle = 'rgba(150,160,180,0.35)'; for (let x = 0; x < W; x += 64) g.fillRect(x, 0, 1.5, H);
  });
  rosaTex.wrapS = rosaTex.wrapT = THREE.RepeatWrapping; rosaTex.repeat.set(6, 2);
  // hücreler mat ve koyu: Güneş'e dönükken parlayıp beyaza kaçmasın
  const mCell = M(0xdfe6ff, 0.62, 0.05, { map: cellTex, envMapIntensity: 0.35 }), mBack = M(0xffffff, 0.6, 0.25, { map: backTex, envMapIntensity: 0.5 }), mRosa = M(0xffffff, 0.58, 0.05, { map: rosaTex, envMapIntensity: 0.3 });
  function wing(len = 34, dir = 1) { // yerel +X boyunca uzanır; ön yüz (hücreler) yerel -Y'ye bakar
    const g = new THREE.Group();
    g.add(boxM(1.4, 1.0, 1.0, mats.white, 0.7 * dir, 0, 0));
    g.add(boxM(len, 0.16, 0.16, mats.silver, dir * (len / 2 + 1.2), 0, 0));
    for (const s of [1, -1]) {
      const f = boxM(len, 0.02, 4.6, mCell, dir * (len / 2 + 1.4), -0.03, s * 3.2); g.add(f);
      const bk = boxM(len, 0.02, 4.6, mBack, dir * (len / 2 + 1.4), 0.0, s * 3.2); g.add(bk);
    }
    g.add(boxM(0.25, 0.25, 11.4, mats.silver, dir * (len + 1.4), 0, 0));
    // iROSA: eski kanadın önünde, daha kısa ve koyu; ~10° eğik
    const rosa = new THREE.Group();
    rosa.add(boxM(18.3, 0.04, 6.0, mRosa, dir * 9.6, 0, 0));
    rosa.add(boxM(18.3, 0.12, 0.12, mats.white, dir * 9.6, 0.05, 2.95)); rosa.add(boxM(18.3, 0.12, 0.12, mats.white, dir * 9.6, 0.05, -2.95));
    rosa.add(boxM(0.5, 0.5, 6.2, mats.white, dir * 0.6, 0, 0));
    rosa.position.set(dir * 2.2, -1.1, 0); rosa.rotation.z = -dir * 0.17;
    g.add(rosa);
    return g;
  }
  const sarj = [];
  for (const s of [1, -1]) {
    const g = new THREE.Group();
    const tr = trussSeg(s > 0 ? 27.6 : -51, s > 0 ? 51 : -27.6, 3.4, 3.0, mats.trussDark);
    const trG = new THREE.Group(); trG.add(tr);
    for (const zz of [31, 47.5]) trG.add(boxM(3.0, 2.6, 3.2, mats.white, 0, 0, s * zz));
    g.add(mergeGroup(trG, { type: 'part', id: 'truss' }));
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 0.5, 40), mats.silver); ring.rotation.x = Math.PI / 2; ring.position.z = s * 27.3; g.add(tag(ring, { type: 'part', id: 'solar' }));
    const wings = [];
    for (const zz of [31, 47.5]) for (const d of [1, -1]) {
      const w = wing(34, d); w.position.set(0, 0, s * zz);
      wings.push(w); g.add(tag(w, { type: 'part', id: 'solar' }));
    }
    for (const zz of [34.5, 44]) { // PV radyatörleri
      const pv = new THREE.Group();
      for (let k = 0; k < 5; k++) pv.add(boxM(0.05, 2.5, 3.3, mats.radiator, 0, -2.8 - k * 2.6, 0));
      pv.position.set(0, 0, s * zz); g.add(tag(pv, { type: 'part', id: 'radiator' }));
    }
    g.position.y = TRUSS_Y;
    root.add(g); sarj.push({ g, wings });
  }
  labels.push({ id: 'solar', type: 'part', pos: new THREE.Vector3(18, TRUSS_Y, 40) });
  anims.push((t, dt, sunDir) => {
    const alpha = Math.atan2(sunDir.x, -sunDir.y);
    const beta = Math.asin(THREE.MathUtils.clamp(sunDir.z, -1, 1));
    for (const s of sarj) { s.g.rotation.z = alpha; for (const w of s.wings) w.rotation.x = -beta; }
  });

  // ───────────── Canadarm2 ─────────────
  const arm = new THREE.Group();
  const armM = mats.white, jointM = mats.silver;
  const seg = (len, r = 0.18) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 16), armM); m.geometry.translate(0, len / 2, 0); return m; };
  const joint = () => new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), jointM);
  const base = new THREE.Group(); base.add(boxM(1.6, 0.6, 1.6, mats.foil)); base.add(joint().translateY(0.5));
  const s1 = seg(7.2); s1.position.y = 0.5; s1.rotation.z = -0.75; s1.rotation.y = 0.5; base.add(s1);
  const j2 = joint(); j2.position.y = 7.2; s1.add(j2);
  const s2 = seg(7.2); s2.position.y = 7.2; s2.rotation.z = 1.9; s1.add(s2);
  const j3 = joint(); j3.position.y = 7.2; s2.add(j3);
  const s3 = seg(1.4, 0.22); s3.position.y = 7.2; s3.rotation.z = -0.9; s2.add(s3);
  arm.add(base); arm.position.set(2.4, TRUSS_Y + 0.2, -6.5); arm.rotation.y = -0.4;
  root.add(tag(arm, { type: 'part', id: 'canadarm2' }));
  labels.push({ id: 'canadarm2', type: 'part', pos: new THREE.Vector3(6.5, TRUSS_Y + 6, -7.5) });

  // ───────────── AMS-02 (S3 zenit) ─────────────
  const ams = new THREE.Group();
  ams.add(boxM(3.6, 1.2, 3.2, mats.silver, 0, 0.6, 0));
  const mag = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 2.4, 28), mats.white); mag.position.y = 2.2; ams.add(mag);
  ams.add(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 0.8, 28), mats.foil).translateY(3.8));
  ams.add(boxM(4.4, 0.08, 1.6, mats.radiator, 0, 2.4, 1.9)); ams.add(boxM(4.4, 0.08, 1.6, mats.radiator, 0, 2.4, -1.9));
  ams.position.set(0.3, TRUSS_Y + 1.6, 23.2);
  root.add(tag(ams, { type: 'part', id: 'ams02' }));
  labels.push({ id: 'ams02', type: 'part', pos: new THREE.Vector3(0.3, TRUSS_Y + 6.2, 23.2) });

  // ───────────── Kibō Açık Platformu (Exposed Facility) + robot kol ─────────────
  const ef = new THREE.Group();
  ef.add(boxM(5.2, 1.0, 5.0, mats.silver, 0, 0, 0));
  const payC = [mats.white, mats.foil, mats.white, mats.silver, mats.foil, mats.white, mats.white, mats.foil];
  for (let i = 0; i < 8; i++) { const sx = i < 4 ? 1 : -1, k = i % 4; ef.add(boxM(1.7, 1.0 + (k % 2) * 0.3, 1.0, payC[i], sx * 3.3, 0.1, -1.9 + k * 1.25)); }
  ef.position.set(9.95, -0.4, -17.1);
  root.add(tag(ef, { type: 'part', id: 'kibo-ef' }));
  const jrms = new THREE.Group();
  const ja = seg(4.6, 0.14); ja.rotation.x = -1.2; jrms.add(ja); const jb = seg(4.6, 0.14); jb.position.y = 4.6; jb.rotation.x = -1.1; ja.add(jb); jb.add(joint().translateY(4.6).scale.setScalar(0.7) && joint().translateY(4.6));
  jrms.position.set(9.95, 2.3, -13.4); root.add(tag(jrms, { type: 'part', id: 'kibo-ef' }));
  labels.push({ id: 'kibo-ef', type: 'part', pos: new THREE.Vector3(9.95, 1.6, -17.5) });

  // ───────────── Kenetli araçlar ─────────────
  function soyuz(isProgress = false) { // burun +Y'ye (kenetlenme) bakar
    const g = new THREE.Group();
    if (isProgress) g.add(new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.1, 2.6, 24), mats.soyuz).translateY(-1.5));
    else { const om = new THREE.Mesh(new THREE.SphereGeometry(1.1, 22, 16), mats.soyuz); om.position.y = -1.3; om.scale.y = 1.1; g.add(om); }
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.5, 20), mats.silver).translateY(-0.15));
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 2.0, 24), isProgress ? mats.soyuz : mats.soyuzW).translateY(-3.6));
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.36, 2.4, 24), mats.soyuzW).translateY(-5.8));
    for (const s of [1, -1]) { g.add(boxM(4.2, 0.04, 1.4, M(0x16233c, 0.4, 0.3), s * 3.4, -5.6, 0)); }
    return g;
  }
  const veh = [];
  const sy1 = soyuz(false); sy1.position.set(-14.5, -8.1, 0); root.add(tag(sy1, { type: 'part', id: 'soyuz' })); veh.push(sy1);
  labels.push({ id: 'soyuz', type: 'part', pos: new THREE.Vector3(-14.5, -13, 0) });
  const pr1 = soyuz(true); pr1.rotation.z = -Math.PI / 2; pr1.position.set(-39.4, 0, 0); pr1.rotation.z = Math.PI / 2; pr1.scale.x = 1; root.add(tag(pr1, { type: 'part', id: 'progress' }));
  pr1.rotation.set(0, 0, -Math.PI / 2); // burun +X'e (Zvezda kıçına)
  const pr2 = soyuz(true); pr2.rotation.x = Math.PI; pr2.position.set(-27.2, 5.75, 0); root.add(tag(pr2, { type: 'part', id: 'progress' }));
  labels.push({ id: 'progress', type: 'part', pos: new THREE.Vector3(-44, 0, 0) });
  const cyg = new THREE.Group(); // Cygnus XL: Unity nadirinde
  cyg.add(new THREE.Mesh(new THREE.CylinderGeometry(1.53, 1.53, 6.2, 30), M(0xc9ccd0, 0.35, 0.7)).translateY(-3.5));
  cyg.add(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.2, 0.5, 24), mats.silver).translateY(-0.2));
  cyg.add(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 1.3, 24), mats.foil).translateY(-7.3));
  for (const s of [1, -1]) { const fan = new THREE.Mesh(new THREE.CircleGeometry(1.85, 10), M(0x1d2c4a, 0.4, 0.3, { side: THREE.DoubleSide })); fan.position.set(s * 3.3, -7.3, 0); fan.rotation.x = Math.PI / 2; cyg.add(fan); cyg.add(boxM(1.6, 0.08, 0.08, mats.silver, s * 1.9, -7.3, 0)); }
  cyg.position.set(-7.6, -R_HULL - 0.5, 0); root.add(tag(cyg, { type: 'part', id: 'cygnus' }));
  labels.push({ id: 'cygnus', type: 'part', pos: new THREE.Vector3(-7.6, -9, 0) });

  return { root, picks, labels, anims, modGroups, mats };
}
