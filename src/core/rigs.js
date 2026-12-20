// Kamera düzenekleri: dış görünüm için yörünge kamerası, iç mekân için serbest bakışlı süzülme kamerası.
import * as THREE from 'three';
import { clamp, easeInOut, smooth } from './util.js';
import { MOD } from '../world/layout.js';

const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1);
// "Yukarı" çerçeveleri: yatay modüllerde zenit (+Y), dikey modüllerde ileri (+X).
const QF = { y: new THREE.Quaternion(), x: new THREE.Quaternion().setFromAxisAngle(Z, -Math.PI / 2) };
const QFI = { y: QF.y.clone().invert(), x: QF.x.clone().invert() };
export const frameOf = (modId) => (MOD[modId] && MOD[modId].up === 'x' ? 'x' : 'y');
const PITCH_MAX = 1.45;
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _d = new THREE.Vector3();

// ───────────────────────── Dış görünüm ─────────────────────────
export class ExteriorRig {
  constructor(camera) {
    this.camera = camera;
    this.target = new THREE.Vector3(-8, 0.5, 0);
    this.az = 0.72; this.pol = 1.13; this.dist = 150;
    this.vAz = 0; this.vPol = 0; this.idle = 99; this.autoRotate = true;
    this.minDist = 16; this.maxDist = 330;
    this.fly = null;
  }
  drag(dx, dy) {
    this.fly = null;
    const k = 0.0052;
    this.az -= dx * k; this.pol = clamp(this.pol - dy * k, 0.1, Math.PI - 0.1);
    this.vAz = -dx * k * 60; this.vPol = -dy * k * 60; this.idle = 0;
  }
  zoom(f) { this.fly = null; this.dist = clamp(this.dist * f, this.minDist, this.maxDist); this.idle = 0; }
  /** Yumuşak geçiş: { target:Vector3, az, pol, dist } */
  flyTo(to, dur = 1.4) {
    const from = { target: this.target.clone(), az: this.az, pol: this.pol, dist: this.dist };
    const t = { target: to.target || from.target, az: to.az ?? from.az, pol: to.pol ?? from.pol, dist: to.dist ?? from.dist };
    // en kısa açısal yol
    let dAz = (t.az - from.az) % (Math.PI * 2); if (dAz > Math.PI) dAz -= Math.PI * 2; if (dAz < -Math.PI) dAz += Math.PI * 2;
    return new Promise((res) => { this.fly = { from, t, dAz, k: 0, dur, res }; this.vAz = this.vPol = 0; this.idle = 0; });
  }
  update(dt, dragging) {
    if (this.fly) {
      const f = this.fly; f.k = Math.min(1, f.k + dt / f.dur); const e = easeInOut(f.k);
      this.target.lerpVectors(f.from.target, f.t.target, e);
      this.az = f.from.az + f.dAz * e; this.pol = f.from.pol + (f.t.pol - f.from.pol) * e;
      this.dist = Math.exp(Math.log(f.from.dist) + (Math.log(f.t.dist) - Math.log(f.from.dist)) * e);
      if (f.k >= 1) { this.fly = null; f.res(true); }
    } else if (!dragging) {
      this.az += this.vAz * dt; this.pol = clamp(this.pol + this.vPol * dt, 0.1, Math.PI - 0.1);
      const damp = Math.exp(-dt * 4.5); this.vAz *= damp; this.vPol *= damp;
      this.idle += dt;
      if (this.autoRotate && this.idle > 5) this.az += dt * 0.018 * smooth(clamp((this.idle - 5) / 3, 0, 1));
    }
    const sp = Math.sin(this.pol);
    this.camera.position.set(this.target.x + this.dist * sp * Math.sin(this.az), this.target.y + this.dist * Math.cos(this.pol), this.target.z + this.dist * sp * Math.cos(this.az));
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(this.target);
  }
}

// ───────────────────────── İç mekân ─────────────────────────
export class InteriorRig {
  /** @param nav buildNav() sonucu */
  constructor(camera, nav) {
    this.camera = camera; this.nav = nav;
    this.pos = new THREE.Vector3(); this.yaw = 0; this.pitch = 0;
    this.frame = 'y'; this.blend = 1; this.qFrom = new THREE.Quaternion();
    this.module = null; this.vel = new THREE.Vector3();
    this.keys = { f: 0, r: 0, u: 0, yaw: 0, pitch: 0, fast: false };
    this.glide = null;
    this.onModule = null;
    this.boxes = [...nav.nodes.map((n) => ({ box: n.box, node: n })), ...nav.edges.map((e) => ({ box: e.box, edge: e }))];
  }
  locate(p) { for (const n of this.nav.nodes) if (n.box.containsPoint(p)) return n; return null; }
  nearestNode(p) {
    let best = null, bd = Infinity;
    for (const n of this.nav.nodes) { const d = n.box.distanceToPoint(p); if (d < bd) { bd = d; best = n; } }
    return best;
  }
  /** Noktayı gezilebilir hacmin (kutuların birleşimi) içine çeker. */
  constrain(p) {
    let best = null, bd = Infinity;
    for (const b of this.boxes) {
      if (b.box.containsPoint(p)) return p;
      b.box.clampPoint(p, _v); const d = _v.distanceToSquared(p);
      if (d < bd) { bd = d; best = _v.clone(); }
    }
    return p.copy(best);
  }
  quatFor(yaw, pitch, frame, out) {
    return out.copy(QF[frame]).multiply(_q1.setFromAxisAngle(Y, yaw)).multiply(_q2.setFromAxisAngle(X, pitch));
  }
  anglesFor(dir, frame) {
    _d.copy(dir).normalize().applyQuaternion(QFI[frame]);
    const flat = Math.hypot(_d.x, _d.z);
    return { yaw: flat < 1e-3 ? this.yaw : Math.atan2(-_d.x, -_d.z), pitch: clamp(Math.asin(clamp(_d.y, -1, 1)), -PITCH_MAX, PITCH_MAX) };
  }
  forward(out = new THREE.Vector3()) { return out.set(0, 0, -1).applyQuaternion(this.camera.quaternion); }
  /** Anında yerleştir. */
  set(pos, look, modId) {
    this.cancelGlide();
    this.pos.copy(pos); this.constrain(this.pos);
    const n = this.locate(this.pos) || this.nearestNode(this.pos);
    this.module = modId || n.mod; this.frame = frameOf(this.module);
    const a = this.anglesFor(_d.copy(look).sub(pos), this.frame); this.yaw = a.yaw; this.pitch = a.pitch;
    this.blend = 1; this.vel.set(0, 0, 0);
    this.quatFor(this.yaw, this.pitch, this.frame, this.camera.quaternion);
    this.camera.position.copy(this.pos);
    if (this.onModule) this.onModule(this.module);
  }
  look(dx, dy) {
    if (this.glide) this.cancelGlide();
    this.yaw -= dx * 0.0042; this.pitch = clamp(this.pitch - dy * 0.0042, -PITCH_MAX, PITCH_MAX);
  }
  /** Bakış yönünde it (tekerlek / kıstırma). */
  push(m) { if (this.glide) this.cancelGlide(); this.forward(_d); this.vel.addScaledVector(_d, m); }
  setFrame(f) {
    if (f === this.frame) return;
    const fwd = this.forward(new THREE.Vector3());
    this.qFrom.copy(this.camera.quaternion); this.blend = 0; this.frame = f;
    const a = this.anglesFor(fwd, f); this.yaw = a.yaw; this.pitch = a.pitch;
  }
  cancelGlide() {
    const g = this.glide; if (!g) return;
    this.glide = null;
    const fwd = this.forward(new THREE.Vector3());
    const n = this.locate(this.pos) || this.nearestNode(this.pos);
    this.frame = frameOf(n.mod);
    const a = this.anglesFor(fwd, this.frame); this.yaw = a.yaw; this.pitch = a.pitch;
    this.qFrom.copy(this.camera.quaternion); this.blend = 0; this.vel.set(0, 0, 0);
    g.res(false);
  }
  /** Gezinme grafiği üzerinden iki nokta arasındaki ara noktalar. */
  route(from, to) {
    const a = this.locate(from) || this.nearestNode(from), b = this.locate(to) || this.nearestNode(to);
    const pts = [from.clone()];
    if (a !== b) {
      const prev = new Map([[a.idx, null]]); const q = [a];
      while (q.length) {
        const n = q.shift(); if (n === b) break;
        for (const e of n.adj) { const o = this.nav.nodes[e.a === n.idx ? e.b : e.a]; if (!prev.has(o.idx)) { prev.set(o.idx, { n, e }); q.push(o); } }
      }
      const chain = []; let cur = b;
      while (prev.get(cur.idx)) { const p = prev.get(cur.idx); chain.unshift({ e: p.e, from: p.n }); cur = p.n; }
      for (const { e, from: n } of chain) { if (e.a === n.idx) pts.push(e.pa.clone(), e.pb.clone()); else pts.push(e.pb.clone(), e.pa.clone()); }
    }
    pts.push(to.clone());
    const out = [pts[0]];
    for (let i = 1; i < pts.length; i++) if (pts[i].distanceTo(out[out.length - 1]) > 0.08) out.push(pts[i]);
    if (out.length < 2) out.push(to.clone().add(new THREE.Vector3(0, 0.001, 0)));
    return out;
  }
  /** Hedefe süzül. look: bakılacak nokta. opts: { dur, modId }. Promise<boolean> döner (true = varıldı). */
  glideTo(pos, look, opts = {}) {
    this.cancelGlide();
    const to = this.constrain(pos.clone());
    const pts = this.route(this.pos, to);
    const curve = pts.length === 2 ? new THREE.LineCurve3(pts[0], pts[1]) : new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const len = curve.getLength();
    const endNode = this.locate(to) || this.nearestNode(to);
    const endFrame = frameOf(opts.modId || endNode.mod);
    const a = this.anglesFor(_d.copy(look).sub(to), endFrame);
    const qEnd = this.quatFor(a.yaw, a.pitch, endFrame, new THREE.Quaternion());
    const dur = opts.dur ?? clamp(len / 3.4, 0.9, 5.2);
    return new Promise((res) => {
      this.glide = { curve, len, k: 0, dur, qStart: this.camera.quaternion.clone(), qEnd, endFrame, endYaw: a.yaw, endPitch: a.pitch, long: len > 3.2 && pts.length > 2, res };
      this.vel.set(0, 0, 0);
    });
  }
  update(dt) {
    const cam = this.camera;
    if (this.glide) {
      const g = this.glide;
      g.k = Math.min(1, g.k + dt / g.dur);
      const e = easeInOut(g.k);
      g.curve.getPointAt(e, this.pos);
      if (g.long) {
        const s = e * g.len;
        const tan = g.curve.getTangentAt(clamp(e, 0.001, 0.999), _d);
        const n = this.locate(this.pos);
        const fr = n ? frameOf(n.mod) : this.frame;
        const ang = this.anglesFor(tan, fr);
        const qPath = this.quatFor(ang.yaw, ang.pitch * 0.6, fr, new THREE.Quaternion());
        const wS = smooth(clamp(s / 1.3, 0, 1)), wE = smooth(clamp((s - (g.len - 2.4)) / 2.1, 0, 1));
        const q = g.qStart.clone().slerp(qPath, wS).slerp(g.qEnd, wE);
        cam.quaternion.slerp(q, 1 - Math.exp(-dt * 7));
        if (g.k >= 1) cam.quaternion.slerp(g.qEnd, 0.6);
      } else {
        cam.quaternion.copy(g.qStart).slerp(g.qEnd, e);
      }
      if (g.k >= 1) {
        this.glide = null;
        this.frame = g.endFrame; this.yaw = g.endYaw; this.pitch = g.endPitch;
        this.qFrom.copy(cam.quaternion); this.blend = 0;
        g.res(true);
      }
    } else {
      const k = this.keys;
      this.yaw += k.yaw * dt * 1.35; this.pitch = clamp(this.pitch + k.pitch * dt * 1.0, -PITCH_MAX, PITCH_MAX);
      const qT = this.quatFor(this.yaw, this.pitch, this.frame, new THREE.Quaternion());
      if (this.blend < 1) { this.blend = Math.min(1, this.blend + dt / 0.75); cam.quaternion.copy(this.qFrom).slerp(qT, easeInOut(this.blend)); this.qFrom.slerp(qT, 1 - Math.exp(-dt * 3)); }
      else cam.quaternion.copy(qT);
      const sp = k.fast ? 3.4 : 1.5;
      const want = new THREE.Vector3();
      if (k.f || k.r || k.u) {
        const f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), r = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), u = new THREE.Vector3(0, 1, 0).applyQuaternion(QF[this.frame]);
        want.addScaledVector(f, k.f).addScaledVector(r, k.r).addScaledVector(u, k.u);
        if (want.lengthSq() > 1) want.normalize();
        want.multiplyScalar(sp);
        this.vel.lerp(want, 1 - Math.exp(-dt * 7));
      } else this.vel.multiplyScalar(Math.exp(-dt * 3.2));
      if (this.vel.lengthSq() > 1e-6) {
        const before = this.pos.clone();
        this.pos.addScaledVector(this.vel, dt); this.constrain(this.pos);
        // duvara çarpınca hızı emniyetle sönümle
        const moved = this.pos.distanceTo(before), tried = this.vel.length() * dt;
        if (tried > 1e-5 && moved < tried * 0.5) this.vel.multiplyScalar(0.6);
      }
    }
    cam.position.copy(this.pos);
    const n = this.locate(this.pos);
    if (n && n.mod !== this.module) {
      this.module = n.mod;
      if (!this.glide) this.setFrame(frameOf(n.mod));
      if (this.onModule) this.onModule(n.mod);
    }
  }
}
