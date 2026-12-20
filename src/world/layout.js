// İstasyon yerleşim planı: basınçlı modüllerin dünya koordinatlarındaki yeri, iç hacimleri ve aralarındaki kapaklar.
//
// DÜNYA EKSENLERİ (metre):  +X = ileri (hız yönü, "forward"),  +Y = zenit (Dünya'dan uzağa),  +Z = sancak ("starboard").
//   -X = kıç ("aft"), -Y = nadir (Dünya'ya doğru), -Z = iskele ("port").
// ISS duvar harfleri: F = forward(+X), A = aft(-X), S = starboard(+Z), P = port(-Z), O = overhead(+Y), D = deck(-Y).
//
// Her modülün YEREL çerçevesi: +x = modül ekseni (axis*dir), +y = "up" (yatay modüllerde zenit; dikey modüllerde ileri),
// +z = x × y. İç hacim, eksen boyunca dizilmiş kutu kesitli parçalardan (segs) oluşur: x0..x1, yarı yükseklik hy, yarı genişlik hz.
import * as THREE from 'three';

export const H = 1.07;      // ABD segmenti koridor yarı genişliği (raf yüzleri arası ~2,14 m)
export const R_HULL = 2.15; // ABD segmenti dış gövde yarıçapı
export const HATCH = 1.2;   // ABD segmenti kare kapak açıklığı (gerçekte ~1,27 m)
export const RHATCH = 0.8;  // Rus segmenti yuvarlak kapak çapı
export const BAY = 1.05;    // raf aralığı (ISPR genişliği ~1,05 m)

const AX = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };

/** @type {Array<object>} */
export const MODULES = [
  // ───────────── ABD Yörünge Segmenti (USOS) ─────────────
  {
    id: 'destiny', label: 'Destiny', group: 'usos', style: 'usos', code: 'LAB1',
    axis: 'x', dir: 1, up: 'y', origin: [0, 0, 0],
    segs: [{ x0: -4.25, x1: 4.25, hy: H, hz: H }],
    bays: { 1: 2.625, 2: 1.575, 3: 0.525, 4: -0.525, 5: -1.575, 6: -2.625 },
    ext: { r: R_HULL, x0: -4.25, x1: 4.25 },
  },
  {
    id: 'harmony', label: 'Harmony', group: 'usos', style: 'usos', code: 'NOD2',
    axis: 'x', dir: 1, up: 'y', origin: [8.45, 0, 0],
    segs: [{ x0: -3.6, x1: 3.6, hy: H, hz: H }],
    bays: { 4: -1.5, 5: -2.55 },
    radialX: 1.5,
    ext: { r: R_HULL, x0: -3.6, x1: 3.6 },
  },
  {
    id: 'unity', label: 'Unity', group: 'usos', style: 'usos', code: 'NOD1',
    axis: 'x', dir: 1, up: 'y', origin: [-7.6, 0, 0],
    segs: [{ x0: -2.75, x1: 2.75, hy: H, hz: H }],
    bays: { 4: -1.7 },
    radialX: 0,
    ext: { r: R_HULL, x0: -2.75, x1: 2.75 },
  },
  {
    id: 'tranquility', label: 'Tranquility', group: 'usos', style: 'usos', code: 'NOD3',
    axis: 'z', dir: -1, up: 'y', origin: [-7.6, 0, -6.0],
    segs: [{ x0: -3.35, x1: 3.35, hy: H, hz: H }],
    bays: { 3: 0.2, 4: -0.85, 5: -1.9 },
    radialX: 1.9,
    ext: { r: R_HULL, x0: -3.35, x1: 3.35 },
    entry: { pos: [-2.5, -0.05, -0.4], look: [3.35, 0, 0.25] },   // Unity ucundan: ARED'in içine düşmesin
  },
  {
    id: 'cupola', label: 'Cupola', group: 'usos', style: 'custom', code: 'CUP',
    axis: 'y', dir: -1, up: 'x', origin: [-7.6, -2.1, -7.9],
    segs: [{ x0: -0.65, x1: 0.65, hy: 0.8, hz: 0.8 }],
    ext: { r: 1.48, x0: -0.75, x1: 0.75 },
    entry: { pos: [-0.3, 0, 0.3], look: [0.4, 0.3, -0.8], fixed: true },   // ufka doğru: Dünya'nın kenarı ve istasyon görünsün
  },
  {
    id: 'leonardo', label: 'Leonardo (PMM)', group: 'usos', style: 'usos', code: 'PMM1',
    axis: 'x', dir: 1, up: 'y', origin: [-1.95, 0, -7.9],
    segs: [{ x0: -3.0, x1: 3.0, hy: H, hz: H }],
    bays: { 1: -1.575, 2: -0.525, 3: 0.525, 4: 1.575 },
    ext: { r: R_HULL + 0.1, x0: -3.0, x1: 3.3 },
  },
  {
    id: 'beam', label: 'BEAM', group: 'usos', style: 'soft', code: 'BEAM',
    axis: 'x', dir: -1, up: 'y', origin: [-12.05, 0, -7.9],
    segs: [{ x0: -1.8, x1: 1.8, hy: 1.35, hz: 1.35, round: true }],
    ext: { r: 1.6, x0: -1.8, x1: 2.0 },
  },
  {
    id: 'bishop', label: 'Bishop', group: 'usos', style: 'custom', code: 'NRAL',
    axis: 'z', dir: -1, up: 'y', origin: [-7.6, 0, -10.75],
    segs: [{ x0: -0.8, x1: 0.8, hy: 0.85, hz: 0.85, round: true }],
    ext: { r: 1.0, x0: -0.8, x1: 0.9 },
    entry: { pos: [-0.72, 0.18, 0], look: [0.5, -0.32, 0] },
  },
  {
    id: 'quest', label: 'Quest', group: 'usos', style: 'usos', code: 'A/L',
    axis: 'z', dir: 1, up: 'y', origin: [-7.6, 0, 4.1],
    segs: [
      { x0: -1.45, x1: 1.45, hy: 1.0, hz: 1.0 },            // ekipman kilidi (Equipment Lock)
      { x0: 1.45, x1: 4.05, hy: 0.6, hz: 0.6, round: true }, // mürettebat kilidi (Crew Lock)
    ],
    ext: { r: 2.0, x0: -1.45, x1: 1.45, r2: 1.0, x2: 4.05 },
  },
  {
    id: 'pma2', label: 'PMA-2', group: 'usos', style: 'pma', code: 'PMA2',
    axis: 'x', dir: 1, up: 'y', origin: [13.35, 0, 0],
    segs: [{ x0: -1.0, x1: 1.0, hy: 0.62, hz: 0.62 }],
    ext: { r: 1.2, x0: -1.0, x1: 1.0 },
  },
  {
    id: 'dragon', label: 'Crew Dragon', group: 'vehicle', style: 'custom', code: 'DRGN',
    axis: 'x', dir: 1, up: 'y', origin: [16.15, 0, 0],
    segs: [{ x0: -1.3, x1: 1.3, hy: 1.15, hz: 1.25 }],
    ext: { r: 2.0, x0: -1.3, x1: 2.2 },
  },
  // ───────────── Avrupa ve Japonya ─────────────
  {
    id: 'columbus', label: 'Columbus', group: 'esa', style: 'usos', code: 'COL1',
    axis: 'z', dir: 1, up: 'y', origin: [9.95, 0, 6.1],
    segs: [{ x0: -3.45, x1: 3.45, hy: H, hz: H }],
    bays: { 1: -1.575, 2: -0.525, 3: 0.525, 4: 1.575 },
    ext: { r: R_HULL + 0.1, x0: -3.45, x1: 3.45 },
  },
  {
    id: 'kibo', label: 'Kibō (JPM)', group: 'jaxa', style: 'usos', code: 'JPM1',
    axis: 'z', dir: -1, up: 'y', origin: [9.95, 0, -8.25],
    segs: [{ x0: -5.6, x1: 5.6, hy: H, hz: H }],
    bays: { 1: -2.625, 2: -1.575, 3: -0.525, 4: 0.525, 5: 1.575, 6: 2.625 },
    ext: { r: R_HULL + 0.05, x0: -5.6, x1: 5.6 },
  },
  {
    id: 'elm', label: 'Kibō ELM-PS', group: 'jaxa', style: 'usos', code: 'JLP1',
    axis: 'y', dir: 1, up: 'x', origin: [9.95, 4.25, -5.625],
    segs: [{ x0: -1.6, x1: 1.6, hy: H, hz: H }],
    bays: { 1: -0.55, 2: 0.55 },
    ext: { r: R_HULL + 0.05, x0: -1.6, x1: 2.2 },
  },
  // ───────────── Rus Yörünge Segmenti (ROS) ─────────────
  {
    id: 'pma1', label: 'PMA-1', group: 'usos', style: 'pma', code: 'PMA1',
    axis: 'x', dir: 1, up: 'y', origin: [-11.625, 0, 0],
    segs: [{ x0: -0.975, x1: 0.975, hy: 0.62, hz: 0.62 }],
    ext: { r: 1.2, x0: -0.975, x1: 0.975 },
  },
  {
    id: 'zarya', label: 'Zarya (FGB)', group: 'ros', style: 'ros', code: 'FGB',
    axis: 'x', dir: 1, up: 'y', origin: [-19.2, 0, 0],
    segs: [{ x0: -6.3, x1: 6.3, hy: 1.0, hz: 0.85 }],
    ext: { r: 2.05, x0: -6.3, x1: 6.3 },
  },
  {
    id: 'zvezda', label: 'Zvezda (SM)', group: 'ros', style: 'ros', code: 'SM',
    axis: 'x', dir: 1, up: 'y', origin: [-32.65, 0, 0],
    segs: [
      { x0: -6.55, x1: -4.65, hy: 0.6, hz: 0.6, round: true, name: 'PrK' },   // kıç geçiş odası
      { x0: -4.65, x1: 0.85, hy: 1.1, hz: 1.3, name: 'RO-geniş' },            // çalışma bölmesi, geniş çap
      { x0: 0.85, x1: 4.35, hy: 1.0, hz: 0.95, name: 'RO-dar' },              // çalışma bölmesi, dar çap
      { x0: 4.35, x1: 6.55, hy: 0.95, hz: 0.95, round: true, name: 'PkhO' },  // küresel geçiş bölmesi
    ],
    ext: { r: 2.05, x0: -6.55, x1: 6.55 },
  },
  {
    id: 'poisk', label: 'Poisk (MRM-2)', group: 'ros', style: 'ros', code: 'MRM2',
    axis: 'y', dir: 1, up: 'x', origin: [-27.2, 3.55, 0],
    segs: [{ x0: -2.0, x1: 2.0, hy: 0.85, hz: 0.85, round: true }],
    ext: { r: 1.28, x0: -2.0, x1: 2.0 },
  },
  {
    id: 'nauka', label: 'Nauka (MLM)', group: 'ros', style: 'ros', code: 'MLM',
    axis: 'y', dir: -1, up: 'x', origin: [-27.2, -8.05, 0],
    segs: [{ x0: -6.5, x1: 6.5, hy: 1.05, hz: 1.05 }],
    ext: { r: 2.1, x0: -6.5, x1: 6.5 },
  },
  {
    id: 'prichal', label: 'Prichal', group: 'ros', style: 'ros', code: 'UM',
    axis: 'y', dir: -1, up: 'x', origin: [-27.2, -16.65, 0],
    segs: [{ x0: -1.5, x1: 1.5, hy: 1.1, hz: 1.1, round: true }],
    ext: { r: 1.65, x0: -1.5, x1: 1.5 },
  },
  {
    id: 'rassvet', label: 'Rassvet (MRM-1)', group: 'ros', style: 'ros', code: 'MRM1',
    axis: 'y', dir: -1, up: 'x', origin: [-14.5, -4.9, 0],
    segs: [{ x0: -3.0, x1: 3.0, hy: 0.8, hz: 0.8, round: true }],
    ext: { r: 1.18, x0: -3.0, x1: 3.0 },
  },
];

/** Kapak bağlantıları. p = geçişin dünya koordinatındaki orta noktası, axis = geçiş ekseni. */
export const LINKS = [
  { a: 'destiny', b: 'harmony', axis: 'x', p: [4.55, 0, 0], size: HATCH, shape: 'sq' },
  { a: 'unity', b: 'destiny', axis: 'x', p: [-4.55, 0, 0], size: HATCH, shape: 'sq' },
  { a: 'pma1', b: 'unity', axis: 'x', p: [-10.5, 0, 0], size: HATCH, shape: 'sq' },
  { a: 'zarya', b: 'pma1', axis: 'x', p: [-12.75, 0, 0], size: RHATCH, shape: 'round' },
  { a: 'zvezda', b: 'zarya', axis: 'x', p: [-25.8, 0, 0], size: RHATCH, shape: 'round' },
  { a: 'zvezda', b: 'poisk', axis: 'y', p: [-27.2, 1.25, 0], size: RHATCH, shape: 'round' },
  { a: 'nauka', b: 'zvezda', axis: 'y', p: [-27.2, -1.25, 0], size: RHATCH, shape: 'round' },
  { a: 'prichal', b: 'nauka', axis: 'y', p: [-27.2, -14.85, 0], size: RHATCH, shape: 'round' },
  { a: 'rassvet', b: 'zarya', axis: 'y', p: [-14.5, -1.45, 0], size: RHATCH, shape: 'round' },
  { a: 'tranquility', b: 'unity', axis: 'z', p: [-7.6, 0, -1.86], size: HATCH, shape: 'sq' },
  { a: 'unity', b: 'quest', axis: 'z', p: [-7.6, 0, 1.86], size: HATCH, shape: 'sq' },
  { a: 'cupola', b: 'tranquility', axis: 'y', p: [-7.6, -1.26, -7.9], size: 0.95, shape: 'round' },
  { a: 'tranquility', b: 'leonardo', axis: 'x', p: [-5.74, 0, -7.9], size: HATCH, shape: 'sq' },
  { a: 'beam', b: 'tranquility', axis: 'x', p: [-9.46, 0, -7.9], size: HATCH, shape: 'sq' },
  { a: 'bishop', b: 'tranquility', axis: 'z', p: [-7.6, 0, -9.65], size: HATCH, shape: 'sq' },
  { a: 'harmony', b: 'columbus', axis: 'z', p: [9.95, 0, 1.86], size: HATCH, shape: 'sq' },
  { a: 'kibo', b: 'harmony', axis: 'z', p: [9.95, 0, -1.86], size: HATCH, shape: 'sq' },
  { a: 'kibo', b: 'elm', axis: 'y', p: [9.95, 1.86, -5.625], size: HATCH, shape: 'sq' },
  { a: 'harmony', b: 'pma2', axis: 'x', p: [12.2, 0, 0], size: HATCH, shape: 'sq' },
  { a: 'pma2', b: 'dragon', axis: 'x', p: [14.6, 0, 0], size: RHATCH, shape: 'round' },
];

export const MOD = Object.fromEntries(MODULES.map((m) => [m.id, m]));

// ───────────── Geometri yardımcıları ─────────────

/** Modülün yerel eksenlerinin dünya koordinatlarındaki birim vektörleri. */
export function basis(mod) {
  if (mod._basis) return mod._basis;
  const ex = new THREE.Vector3(...AX[mod.axis]).multiplyScalar(mod.dir);
  const ey = new THREE.Vector3(...AX[mod.up || 'y']);
  const ez = new THREE.Vector3().crossVectors(ex, ey);
  const m = new THREE.Matrix4().makeBasis(ex, ey, ez);
  m.setPosition(new THREE.Vector3(...mod.origin));
  mod._basis = { ex, ey, ez, matrix: m, inverse: m.clone().invert(), quat: new THREE.Quaternion().setFromRotationMatrix(m) };
  return mod._basis;
}
export const localToWorld = (mod, v) => v.clone().applyMatrix4(basis(mod).matrix);
export const worldToLocal = (mod, v) => v.clone().applyMatrix4(basis(mod).inverse);
export const dirToWorld = (mod, v) => v.clone().transformDirection(basis(mod).matrix);
export const dirToLocal = (mod, v) => v.clone().transformDirection(basis(mod).inverse);

const DIRNAME = [
  [new THREE.Vector3(1, 0, 0), 'F'], [new THREE.Vector3(-1, 0, 0), 'A'],
  [new THREE.Vector3(0, 0, 1), 'S'], [new THREE.Vector3(0, 0, -1), 'P'],
  [new THREE.Vector3(0, 1, 0), 'O'], [new THREE.Vector3(0, -1, 0), 'D'],
];
export const LETTER_TR = { F: 'ön duvar', A: 'arka duvar', S: 'sancak duvarı', P: 'iskele duvarı', O: 'tavan', D: 'zemin' };

/**
 * Modülün yan yüzleri: ISS duvar harfi (F/A/S/P/O/D) -> yerel yüz ('y+','y-','z+','z-').
 * Harf, duvarın BULUNDUĞU taraftır (ör. 'O' = zenit tarafındaki duvar).
 */
export function faces(mod) {
  if (mod._faces) return mod._faces;
  const b = basis(mod);
  const out = {};
  const local = { 'y+': b.ey, 'y-': b.ey.clone().negate(), 'z+': b.ez, 'z-': b.ez.clone().negate() };
  for (const [key, vec] of Object.entries(local)) {
    for (const [d, name] of DIRNAME) if (vec.dot(d) > 0.9) out[name] = key;
  }
  mod._faces = out;
  mod._faceLetters = Object.fromEntries(Object.entries(out).map(([k, v]) => [v, k]));
  return out;
}
export function faceLetter(mod, key) { faces(mod); return mod._faceLetters[key]; }

/** Verilen yerel x'i içeren parça (segment). */
export function segAt(mod, x) {
  for (const s of mod.segs) if (x >= s.x0 - 1e-6 && x <= s.x1 + 1e-6) return s;
  return x < mod.segs[0].x0 ? mod.segs[0] : mod.segs[mod.segs.length - 1];
}
export const modLength = (mod) => mod.segs[mod.segs.length - 1].x1 - mod.segs[0].x0;
export const modX0 = (mod) => mod.segs[0].x0;
export const modX1 = (mod) => mod.segs[mod.segs.length - 1].x1;

/** Parçanın dünya AABB'si (margin kadar içeri çekilmiş). */
export function segBoxWorld(mod, seg, margin = 0) {
  const mx = Math.min(margin, (seg.x1 - seg.x0) * 0.45);
  const my = Math.min(margin, seg.hy * 0.5), mz = Math.min(margin, seg.hz * 0.5);
  const box = new THREE.Box3();
  for (const sx of [seg.x0 + mx, seg.x1 - mx]) for (const sy of [-seg.hy + my, seg.hy - my]) for (const sz of [-seg.hz + mz, seg.hz - mz]) {
    box.expandByPoint(localToWorld(mod, new THREE.Vector3(sx, sy, sz)));
  }
  return box;
}

/**
 * Bir modülün kapak açıklıkları (yerel koordinatlarda).
 * @returns {Array<{face:string, seg:object, c:THREE.Vector3, size:number, shape:string, to:string, link:object}>}
 */
export function openings(mod) {
  if (mod._openings) return mod._openings;
  const out = [];
  for (const link of LINKS) {
    if (link.a !== mod.id && link.b !== mod.id) continue;
    const to = link.a === mod.id ? link.b : link.a;
    const pl = worldToLocal(mod, new THREE.Vector3(...link.p));
    const al = dirToLocal(mod, new THREE.Vector3(...AX[link.axis]));
    let face, seg, c;
    if (Math.abs(al.x) > 0.9) {
      const mid = (modX0(mod) + modX1(mod)) / 2;
      if (pl.x > mid) { face = 'x+'; seg = mod.segs[mod.segs.length - 1]; c = new THREE.Vector3(seg.x1, pl.y, pl.z); }
      else { face = 'x-'; seg = mod.segs[0]; c = new THREE.Vector3(seg.x0, pl.y, pl.z); }
    } else if (Math.abs(al.y) > 0.9) {
      seg = segAt(mod, pl.x);
      face = pl.y > 0 ? 'y+' : 'y-';
      c = new THREE.Vector3(pl.x, pl.y > 0 ? seg.hy : -seg.hy, pl.z);
    } else {
      seg = segAt(mod, pl.x);
      face = pl.z > 0 ? 'z+' : 'z-';
      c = new THREE.Vector3(pl.x, pl.y, pl.z > 0 ? seg.hz : -seg.hz);
    }
    out.push({ face, seg, c, size: link.size, shape: link.shape, to, link });
  }
  mod._openings = out;
  return out;
}

/** Modüller arası komşuluk. */
export function neighbors(id) {
  const out = [];
  for (const l of LINKS) { if (l.a === id) out.push(l.b); else if (l.b === id) out.push(l.a); }
  return out;
}

/**
 * Gezinme grafiği: düğümler = iç hacim kutuları (modül parçaları), kenarlar = kapaklar ve parça geçişleri.
 * Kamera yalnızca bu kutuların (ve geçiş kutularının) birleşimi içinde dolaşabilir.
 */
export function buildNav(margin = 0.3) {
  const nodes = [];
  const edges = [];
  const segNode = new Map();
  for (const mod of MODULES) {
    mod.segs.forEach((seg, i) => {
      const n = { idx: nodes.length, mod: mod.id, seg, segIndex: i, box: segBoxWorld(mod, seg, margin), adj: [] };
      segNode.set(`${mod.id}:${i}`, n);
      nodes.push(n);
    });
    // aynı modülün ardışık parçaları arasında geçiş
    for (let i = 0; i + 1 < mod.segs.length; i++) {
      const a = segNode.get(`${mod.id}:${i}`), b = segNode.get(`${mod.id}:${i + 1}`);
      const x = mod.segs[i].x1;
      const h = Math.min(mod.segs[i].hy, mod.segs[i + 1].hy, mod.segs[i].hz, mod.segs[i + 1].hz);
      const hh = Math.max(0.1, h - Math.min(margin, h * 0.5));
      const pa = localToWorld(mod, new THREE.Vector3(x - 0.45, 0, 0));
      const pb = localToWorld(mod, new THREE.Vector3(x + 0.45, 0, 0));
      const box = new THREE.Box3();
      for (const sx of [x - 0.5, x + 0.5]) for (const sy of [-hh, hh]) for (const sz of [-hh, hh]) box.expandByPoint(localToWorld(mod, new THREE.Vector3(sx, sy, sz)));
      const e = { a: a.idx, b: b.idx, pa, pb, box, link: null };
      edges.push(e); a.adj.push(e); b.adj.push(e);
    }
  }
  for (const link of LINKS) {
    const ma = MOD[link.a], mb = MOD[link.b];
    const oa = openings(ma).find((o) => o.link === link), ob = openings(mb).find((o) => o.link === link);
    const na = segNode.get(`${ma.id}:${ma.segs.indexOf(oa.seg)}`), nb = segNode.get(`${mb.id}:${mb.segs.indexOf(ob.seg)}`);
    const ca = localToWorld(ma, oa.c), cb = localToWorld(mb, ob.c);
    const dir = cb.clone().sub(ca).normalize();
    const pa = ca.clone().addScaledVector(dir, -0.45), pb = cb.clone().addScaledVector(dir, 0.45);
    const half = Math.max(0.1, link.size / 2 - 0.26);
    const box = new THREE.Box3().setFromPoints([pa, pb]);
    const pad = new THREE.Vector3(half, half, half);
    const axisVec = new THREE.Vector3(...AX[link.axis]);
    pad.x *= 1 - Math.abs(axisVec.x); pad.y *= 1 - Math.abs(axisVec.y); pad.z *= 1 - Math.abs(axisVec.z);
    box.min.sub(pad); box.max.add(pad);
    const e = { a: na.idx, b: nb.idx, pa, pb, box, link, center: ca.clone().lerp(cb, 0.5) };
    edges.push(e); na.adj.push(e); nb.adj.push(e);
  }
  return { nodes, edges, segNode };
}
