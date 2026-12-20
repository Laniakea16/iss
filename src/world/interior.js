// İstasyonun iç mekânını kurar: her modül için varsayılan kabuk + modül kurucusu (src/world/modules/<id>.js),
// tıklanabilir nesne kaydı, geçitler (vestibül) ve gezinme grafiği.
import * as THREE from 'three';
import { MODULES, LINKS, MOD, basis, faces, openings, localToWorld, modX0, modX1, segAt, buildNav, BAY } from './layout.js';
import { rng, hashStr, clamp } from '../core/util.js';

/** Modül kurucuları. Her dosya `export function build(ctx)` dışa aktarır. Eksik ya da hatalı dosya yalnızca kendi modülünü etkiler. */
export const BUILDERS = {
  destiny: () => import('./modules/destiny.js'),
  harmony: () => import('./modules/harmony.js'),
  unity: () => import('./modules/unity.js'),
  tranquility: () => import('./modules/tranquility.js'),
  cupola: () => import('./modules/cupola.js'),
  leonardo: () => import('./modules/leonardo.js'),
  beam: () => import('./modules/beam.js'),
  bishop: () => import('./modules/bishop.js'),
  quest: () => import('./modules/quest.js'),
  pma2: () => import('./modules/pma2.js'),
  dragon: () => import('./modules/dragon.js'),
  columbus: () => import('./modules/columbus.js'),
  kibo: () => import('./modules/kibo.js'),
  elm: () => import('./modules/elm.js'),
  pma1: () => import('./modules/pma1.js'),
  zarya: () => import('./modules/zarya.js'),
  zvezda: () => import('./modules/zvezda.js'),
  poisk: () => import('./modules/poisk.js'),
  nauka: () => import('./modules/nauka.js'),
  prichal: () => import('./modules/prichal.js'),
  rassvet: () => import('./modules/rassvet.js'),
};

const AXV = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };

/**
 * Modül kurucusuna verilen bağlam (ctx). Tüm koordinatlar MODÜLÜN YEREL çerçevesindedir:
 *   +x = modül ekseni, +y = yukarı (yatay modüllerde zenit), +z = x × y.
 */
function makeCtx(kit, mod, work, shell, rec) {
  const fmap = faces(mod);
  const rand = rng(hashStr(mod.id));
  const ctx = {
    THREE, kit, mat: kit.mat, mod, root: work, shell, rand,
    /** Modülün eksen boyunca sınırları ve uzunluğu (yerel x). */
    x0: modX0(mod), x1: modX1(mod), length: modX1(mod) - modX0(mod),
    /** Yerel x'teki kesitin yarı yüksekliği / yarı genişliği. */
    hy: (x = 0) => segAt(mod, x).hy, hz: (x = 0) => segAt(mod, x).hz,
    /** Nesneyi modüle ekler (yerel koordinatlar). */
    add(obj) { work.add(obj); return obj; },
    /** ISS duvar harfi (F/A/S/P/O/D) -> yerel yüz anahtarı ('y+','y-','z+','z-'). Yerel anahtar verilirse aynen döner. */
    face(letter) {
      if (kit.FACE_N[letter]) return letter;
      const f = fmap[letter];
      if (!f) throw new Error(`${mod.id}: '${letter}' duvarı yok (mevcut: ${Object.keys(fmap).join(',')})`);
      return f;
    },
    /** Bu modülde hangi duvar harfleri var? (ör. Destiny: P,S,O,D ; Tranquility: F,A,O,D) */
    letters: Object.keys(fmap),
    /**
     * Duvara monte edilmiş boş bir grup döndürür (modüle eklenmiş olarak).
     * Grubun çerçevesi: +Z = koridora (içeri) bakar; yan duvarlarda +Y = yukarı; tavan/zeminde +X = modül ekseni (+x).
     * @param {string} letter duvar harfi (F/A/S/P/O/D) ya da yerel yüz ('z+' vb.)
     * @param {number} x   modül ekseni boyunca konum (yerel x)
     * @param {number} t   yüz üzerindeki yanal konum: yan duvarlarda yerel y, tavan/zeminde yerel z
     * @param {number} lift duvardan içeri doğru uzaklık (m)
     */
    mount(letter, x = 0, t = 0, lift = 0) {
      const f = ctx.face(letter);
      const seg = segAt(mod, x);
      const g = new THREE.Group();
      kit.orientToFace(g, f);
      if (f === 'y+') g.position.set(x, seg.hy - lift, t);
      else if (f === 'y-') g.position.set(x, -seg.hy + lift, t);
      else if (f === 'z+') g.position.set(x, t, seg.hz - lift);
      else if (f === 'z-') g.position.set(x, t, -seg.hz + lift);
      else if (f === 'x+') g.position.set(modX1(mod) - lift, t, x);
      else if (f === 'x-') g.position.set(modX0(mod) + lift, t, x);
      work.add(g);
      return g;
    },
    /** Uç perdesine (modülün başı 'x-' ya da sonu 'x+') monte grup. y,z = perde üzerindeki konum. +Z içeri bakar, +Y yukarı. */
    mountEnd(end, y = 0, z = 0, lift = 0) {
      const g = new THREE.Group();
      kit.orientToFace(g, end);
      g.position.set(end === 'x+' ? modX1(mod) - lift : modX0(mod) + lift, y, z);
      work.add(g);
      return g;
    },
    /** Raf bölmesinin (bay) eksen üzerindeki merkezi. */
    bayX(n) {
      const v = mod.bays && mod.bays[n];
      if (v === undefined) throw new Error(`${mod.id}: ${n} numaralı raf bölmesi tanımlı değil`);
      return v;
    },
    /**
     * Standart raf yüzü yerleştirir ve grubunu döndürür (çerçeve: +Z koridora, raf genişliği X, yüksekliği Y boyunca).
     * opts: style ('express'|'science'|'stowage'|'soft'|'avionics'|'system'|'blank'), seed, label (false = etiketsiz), w, h
     */
    rack(letter, bay, opts = {}) {
      const x = typeof bay === 'number' && mod.bays && mod.bays[bay] !== undefined ? mod.bays[bay] : bay;
      const f = ctx.face(letter);
      const seg = segAt(mod, x);
      const span = (f[0] === 'y' ? seg.hz : seg.hy) * 2;
      const g = ctx.mount(letter, x, 0, 0);
      const w = opts.w || BAY - 0.03, h = opts.h || span - 0.26;
      g.add(kit.rackFront({ w, h, style: opts.style || 'express', seed: opts.seed ?? Math.floor(rand() * 1000) }));
      if (opts.label !== false) {
        const code = typeof opts.label === 'string' ? opts.label : `${mod.code}${kit.FACE_N[letter] ? '' : letter}${typeof bay === 'number' ? bay : ''}`;
        g.add(kit.text(code, { h: 0.032, x: -w / 2 + 0.13, y: h / 2 - 0.05, z: 0.02, bg: '#f4f2ea', color: '#1b1d20' }));
      }
      g.userData.rack = { w, h };
      return g;
    },
    /**
     * Bir grubu tıklanabilir nesne olarak kaydeder. id, src/data/objects/ içindeki kayıtla eşleşmelidir.
     * opts.view = { pos:[x,y,z], look:[x,y,z] } (yerel) kameranın nesneye bakacağı yer; verilmezse otomatik seçilir.
     * opts.anchor = [x,y,z] (yerel) işaretçinin duracağı nokta; verilmezse nesnenin merkezi.
     */
    object(id, group, opts = {}) {
      group.userData.objectId = id;
      rec.pending.push({ id, group, opts });
      return group;
    },
    /** Her karede çağrılacak canlandırma: fn(t, dt). Hareketli parçalarda group.userData.dynamic = true verin. */
    anim(fn) { rec.anims.push(fn); },
    /** Varsayılan kabuğu (duvarlar, kirişler, ışıklar) kaldırır; özel geometrili modüller kendi kabuğunu kurar. */
    clearShell() { work.remove(shell); ctx.shell = null; },
    /** Adlandırılmış konum (hemşire modu figürleri vb. için): yerel pos [x,y,z] ve isteğe bağlı bakış yönü. */
    anchor(name, pos, look) { rec.anchors[name] = { pos, look }; },
    /**
     * Hemşire modu sahnesi kaydeder: figürler ve o göreve özgü eşyalar. Sahne varsayılan olarak GİZLİDİR,
     * yalnızca ilgili görev (src/data/nurse.js içindeki id) seçilince görünür. Grup modülün yerel çerçevesindedir
     * (ctx.add / ctx.mount ile eklenmiş ya da hiç eklenmemiş olabilir).
     * opts.view = { pos:[x,y,z], look:[x,y,z] } (yerel) görev seçilince kameranın duracağı yer.
     * opts.tick = (t, dt) => {} canlandırma; hareket edecek alt gruplara userData.dynamic = true verin.
     */
    scene(id, group, opts = {}) { rec.scenePending.push({ id, group, opts }); return group; },
    /** Bu modülün kapak açıklıkları (yerel): [{face, c:Vector3, size, shape, to}] */
    openings: openings(mod),
  };
  return ctx;
}

function autoView(mod, box) {
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const seg = segAt(mod, c.x);
  const r = Math.max(size.x, size.y, size.z);
  const dist = clamp(r * 1.25 + 0.55, 0.95, 2.2);
  const xm = (modX0(mod) + modX1(mod)) / 2;
  const sx = c.x > xm ? -1 : 1;                       // modülün ortasına doğru
  const toAxis = new THREE.Vector3(0, -c.y, -c.z);
  let pos;
  if (toAxis.length() < 0.25) {
    pos = c.clone().add(new THREE.Vector3(sx * dist, 0, 0));
  } else {
    toAxis.normalize();
    // tavan/zemindeki nesnelere dik bakılmaz (kamera 'yukarı' yönü belirsizleşir): eksen boyunca kaydır
    const vertical = Math.abs(toAxis.y) > 0.8;
    pos = c.clone().addScaledVector(toAxis, dist * (vertical ? 0.78 : 1));
    if (vertical) pos.x += sx * dist * 0.75;
  }
  const m = 0.3;
  pos.x = clamp(pos.x, modX0(mod) + m, modX1(mod) - m);
  pos.y = clamp(pos.y, -seg.hy + m, seg.hy - m);
  pos.z = clamp(pos.z, -seg.hz + m, seg.hz - m);
  if (pos.distanceTo(c) < 0.5) pos.x = clamp(c.x + sx * 0.9, modX0(mod) + m, modX1(mod) - m);
  const d = pos.clone().sub(c);
  if (Math.hypot(d.x, d.z) < 0.3) pos.x = clamp(pos.x + sx * 0.6, modX0(mod) + m, modX1(mod) - m);
  return { pos, look: c };
}

/**
 * @param {object} kit createKit() sonucu
 * @param {(done:number,total:number,id:string)=>void} [onProgress]
 */
export async function buildInterior(kit, onProgress) {
  const root = new THREE.Group(); root.name = 'interior';
  const objects = new Map();
  const modules = new Map();
  const scenes = new Map();
  const errors = [];
  let done = 0;
  for (const mod of MODULES) {
    const b = basis(mod);
    const mg = new THREE.Group(); mg.name = `mod:${mod.id}`;
    mg.position.copy(new THREE.Vector3(...mod.origin)); mg.quaternion.copy(b.quat);
    const work = new THREE.Group(); work.name = 'work';
    mg.add(work); root.add(mg); root.updateMatrixWorld(true);
    const shell = kit.shell(mod, openings(mod));
    work.add(shell);
    const rec = { id: mod.id, mod, group: mg, pending: [], scenePending: [], anims: [], anchors: {}, objects: [], scenes: [], lights: [] };
    const ctx = makeCtx(kit, mod, work, shell, rec);
    const loader = BUILDERS[mod.id];
    if (loader) {
      try { const m = await loader(); if (m && typeof m.build === 'function') m.build(ctx); }
      catch (e) { errors.push({ module: mod.id, error: e }); console.error(`[iç mekân] ${mod.id} modülü kurulamadı:`, e); }
    }
    mg.updateMatrixWorld(true);
    // 1) tıklanabilir nesneleri ayrı ayrı birleştir
    for (const { id, group, opts } of rec.pending) {
      if (!group.parent) { console.warn(`[iç mekân] ${mod.id}/${id}: nesne sahneye eklenmemiş`); continue; }
      if (objects.has(id)) { console.warn(`[iç mekân] yinelenen nesne kimliği: ${id}`); continue; }
      const parent = group.parent;
      group.updateMatrixWorld(true);
      const boxW = new THREE.Box3().setFromObject(group);
      const baked = kit.bake(group, { objectId: id });
      baked.userData.objectId = id; baked.userData.keep = true;
      parent.add(baked); parent.remove(group);
      const boxL = boxW.clone().applyMatrix4(b.inverse);
      const view = opts.view
        ? { pos: new THREE.Vector3(...opts.view.pos), look: new THREE.Vector3(...opts.view.look) }
        : autoView(mod, boxL);
      const anchorL = opts.anchor ? new THREE.Vector3(...opts.anchor) : boxL.getCenter(new THREE.Vector3());
      objects.set(id, {
        id, module: mod.id, group: baked, box: boxW,
        anchor: localToWorld(mod, anchorL),
        view: { pos: localToWorld(mod, view.pos), look: localToWorld(mod, view.look) },
      });
      rec.objects.push(id);
    }
    // 1b) hemşire sahneleri: modül geometrisinden ayrı, gizli gruplar
    for (const { id, group, opts } of rec.scenePending) {
      if (scenes.has(id)) { console.warn(`[iç mekân] yinelenen sahne kimliği: ${id}`); if (group.parent) group.parent.remove(group); continue; }
      if (!group.parent) work.add(group);
      mg.updateMatrixWorld(true);
      mg.attach(group);
      const baked = kit.bake(group, { sceneId: id });
      mg.add(baked); mg.remove(group);
      baked.visible = false; baked.userData.keep = true; baked.userData.sceneId = id;
      const view = opts.view ? { pos: localToWorld(mod, new THREE.Vector3(...opts.view.pos)), look: localToWorld(mod, new THREE.Vector3(...opts.view.look)) } : null;
      scenes.set(id, { id, module: mod.id, group: baked, view, tick: typeof opts.tick === 'function' ? opts.tick : null });
      rec.scenes.push(id);
    }
    // 2) geri kalan sabit geometriyi malzemeye göre birleştir
    mg.updateMatrixWorld(true);
    const bakedWork = kit.bake(work, { moduleId: mod.id });
    mg.remove(work); mg.add(bakedWork);
    // iç aydınlatma noktaları (dünya koordinatı)
    const L = modX1(mod) - modX0(mod), xm = (modX0(mod) + modX1(mod)) / 2;
    const seg = segAt(mod, xm);
    rec.lights = [localToWorld(mod, new THREE.Vector3(xm - L * 0.25, seg.hy * 0.45, 0)), localToWorld(mod, new THREE.Vector3(xm + L * 0.25, seg.hy * 0.45, 0))];
    rec.center = localToWorld(mod, new THREE.Vector3(xm, 0, 0));
    // Varsayılan giriş bakışı: kısa modüllerde kapağın hemen içinden boydan boya; uzunlarda ortadan ileriye
    const defPos = L <= 4.0 ? [modX0(mod) + 0.35, 0, 0] : [xm, 0, 0];
    rec.entry = { pos: localToWorld(mod, new THREE.Vector3(...(mod.entry?.pos || defPos))), look: localToWorld(mod, new THREE.Vector3(...(mod.entry?.look || [modX1(mod), 0, 0]))) };
    modules.set(mod.id, rec);
    done++;
    if (onProgress) onProgress(done, MODULES.length, mod.id);
    await new Promise((r) => setTimeout(r, 0));
  }
  // Geçitler
  const tunnels = [];
  for (const link of LINKS) {
    const ma = MOD[link.a], mb = MOD[link.b];
    const oa = openings(ma).find((o) => o.link === link), ob = openings(mb).find((o) => o.link === link);
    const ca = localToWorld(ma, oa.c), cb = localToWorld(mb, ob.c);
    const dir = cb.clone().sub(ca); const len = dir.length(); dir.normalize();
    if (len < 0.02) continue;
    const g = kit.vestibule(len, link.size, link.shape, ma.style === 'ros' && mb.style === 'ros');
    const up = Math.abs(dir.y) > 0.9 ? AXV.x : AXV.y;
    const X = new THREE.Vector3().crossVectors(up, dir).normalize(), Y = new THREE.Vector3().crossVectors(dir, X);
    g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, dir));
    g.position.copy(ca);
    const wrap = new THREE.Group(); wrap.add(g); wrap.updateMatrixWorld(true);
    const baked = kit.bake(wrap, { tunnel: true });
    root.add(baked);
    tunnels.push({ group: baked, a: link.a, b: link.b, link, center: ca.clone().lerp(cb, 0.5), dir });
  }
  root.updateMatrixWorld(true);
  const nav = buildNav(0.3);
  return { root, objects, modules, scenes, tunnels, nav, errors };
}
