// Küçük yardımcılar: easing, tween, deterministik rastgele sayı, tuval dokuları.
import * as THREE from 'three';

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const DEG = Math.PI / 180;

/** Deterministik sözde-rastgele üretici (mulberry32). Aynı tohum -> aynı sahne. */
export function rng(seed = 1) {
  let a = (seed >>> 0) || 1;
  const f = () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.range = (lo, hi) => lo + (hi - lo) * f();
  f.int = (lo, hi) => Math.floor(f.range(lo, hi + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.sign = () => (f() < 0.5 ? -1 : 1);
  return f;
}

/** Basit string -> sayı karması (tohum üretmek için). */
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** Tween yöneticisi: tweens.add({dur, ease, update(k), done()}) ; her karede tweens.tick(dt). */
export class Tweens {
  constructor() { this.list = []; }
  add({ dur = 1, ease = easeInOut, update, done, delay = 0, tag = null }) {
    const tw = { t: -delay, dur: Math.max(dur, 1e-4), ease, update, done, tag, dead: false };
    tw.promise = new Promise((res) => { tw._res = res; });
    this.list.push(tw);
    return tw;
  }
  cancel(tag) {
    for (const tw of this.list) if (tw.tag === tag && !tw.dead) { tw.dead = true; tw._res(false); }
  }
  tick(dt) {
    if (!this.list.length) return;
    const cur = this.list.slice();
    for (const tw of cur) {
      if (tw.dead) continue;
      tw.t += dt;
      if (tw.t < 0) continue;
      const k = clamp(tw.t / tw.dur, 0, 1);
      try { tw.update && tw.update(tw.ease(k), k); } catch (e) { console.error(e); tw.dead = true; }
      if (k >= 1 && !tw.dead) { tw.dead = true; try { tw.done && tw.done(); } catch (e) { console.error(e); } tw._res(true); }
    }
    this.list = this.list.filter((tw) => !tw.dead);
  }
}

/** Küçük olay yayıcı. */
export class Emitter {
  constructor() { this._h = new Map(); }
  on(ev, fn) { if (!this._h.has(ev)) this._h.set(ev, new Set()); this._h.get(ev).add(fn); return () => this._h.get(ev).delete(fn); }
  emit(ev, ...args) { const s = this._h.get(ev); if (s) for (const fn of [...s]) { try { fn(...args); } catch (e) { console.error(e); } } }
}

/** Tuval dokusu üretir. draw(ctx, w, h) ile çizilir. */
export function canvasTexture(w, h, draw, { srgb = true, mip = true, aniso = 4 } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = aniso;
  t.generateMipmaps = mip;
  t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  return t;
}

/** Yuvarlatılmış dikdörtgen yolu. */
export function roundRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y); g.quadraticCurveTo(x + w, y, x + w, y + rr);
  g.lineTo(x + w, y + h - rr); g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  g.lineTo(x + rr, y + h); g.quadraticCurveTo(x, y + h, x, y + h - rr);
  g.lineTo(x, y + rr); g.quadraticCurveTo(x, y, x + rr, y);
  g.closePath();
}

/** Bir nesnenin (ve çocuklarının) geometri ve malzemelerini serbest bırakır. */
export function disposeTree(obj) {
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const m = o.material;
    if (m) (Array.isArray(m) ? m : [m]).forEach((mm) => { if (mm.map) mm.map.dispose(); mm.dispose(); });
  });
}

export const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
