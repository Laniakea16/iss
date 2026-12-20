// Uygulama çekirdeği: sahneler, üç geçişli çizim (uzay → istasyon dışı → iç mekân), kamera, seçim, ışık modları.
import * as THREE from 'three';
import { Tweens, Emitter, clamp, easeInOut, smooth, canvasTexture } from './util.js';
import { MODULES, MOD, LINKS, openings, localToWorld, dirToWorld, modX0, modX1, segAt } from '../world/layout.js';
import { createKit } from '../world/kit.js';
import { buildInterior } from '../world/interior.js';
import { buildExterior } from '../world/exterior.js';
import { createSpace, ORBIT_PERIOD } from '../world/space.js';
import { ExteriorRig, InteriorRig } from './rigs.js';
import { buildScenes } from '../world/scenes.js';
import { installFigure } from '../world/figure.js';

/** İç aydınlatma modları. Renk sıcaklıkları ISS'in katı hal aydınlatma düzeneğinin (SSLA) üç ayarıdır. */
export const LIGHT_MODES = {
  genel: { key: 'genel', label: 'Genel', kelvin: '4500 K', color: 0xfff1de, hemi: 0.95, pt: 5.0, lamp: 2.0, env: 0.6 },
  uyanik: { key: 'uyanik', label: 'Uyanıklık', kelvin: '6500 K', color: 0xdfeaff, hemi: 1.15, pt: 6.2, lamp: 2.6, env: 0.75 },
  uyku: { key: 'uyku', label: 'Uyku öncesi', kelvin: '2700 K', color: 0xffc388, hemi: 0.4, pt: 2.2, lamp: 1.1, env: 0.22 },
  kapali: { key: 'kapali', label: 'Kapalı', kelvin: '', color: 0x8fa8ff, hemi: 0.02, pt: 0.0, lamp: 0.0, env: 0.0 },
};
const N_POOL = 5;
const FOV_INT = 70, FOV_EXT = 40;

function buildGraph() {
  const adj = {};
  for (const m of MODULES) adj[m.id] = [];
  for (const l of LINKS) { adj[l.a].push({ to: l.b, link: l }); adj[l.b].push({ to: l.a, link: l }); }
  const distFrom = (src) => {
    const d = { [src]: 0 }, q = [src];
    while (q.length) { const u = q.shift(); for (const { to } of adj[u]) if (d[to] === undefined) { d[to] = d[u] + 1; q.push(to); } }
    return d;
  };
  const chain = (src) => {
    const out = new Set([src]);
    for (const ax of ['x', 'y', 'z']) {
      const q = [src], seen = new Set([src]);
      while (q.length) { const u = q.shift(); for (const { to, link } of adj[u]) if (link.axis === ax && !seen.has(to)) { seen.add(to); out.add(to); q.push(to); } }
    }
    return out;
  };
  return { adj, distFrom, chain };
}

export class App extends Emitter {
  constructor(canvas, data) {
    super();
    this.canvas = canvas; this.data = data;
    this.state = { mode: 'exterior', nurse: false, module: 'harmony', selected: null, light: 'genel', flashlight: false, markers: true, orbitRate: 1, task: null, busy: false };
    this.tweens = new Tweens();
    this.graph = buildGraph();
    this.size = { w: 1, h: 1 };
    this._raf = 0; this._last = 0; this._frameMs = 16; this._slow = 0; this._fast = 0; this._long = 0;
    this._pointer = { x: 0, y: 0, down: false, drag: false, id: null, sx: 0, sy: 0, t: 0, dirty: false, pts: new Map(), pinch: 0 };
    this._tmp = new THREE.Vector3(); this._tmp2 = new THREE.Vector3();
    this._stick = { f: 0, r: 0 };                 // dokunmatik sanal çubuk
    this._shift = { x: 0, y: 0, tx: 0, ty: 0 };   // görüş merkezi kayması (piksel)
  }

  async init(onProgress = () => {}) {
    const renderer = this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.autoClear = false;
    this.maxPR = Math.min(window.devicePixelRatio || 1, 2); this.pr = this.maxPR;
    // Telefon ve tabletlerde çözünürlük 1,0'ın altına inmesin (bulanıklaşır) ve yavaş cihazda daha çabuk uyum sağlasın
    const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    this.minPR = coarse ? Math.min(1, this.maxPR) : 0.6; this._adaptN = coarse ? 50 : 90;
    renderer.setPixelRatio(this.pr);
    this.camera = new THREE.PerspectiveCamera(FOV_EXT, 1, 0.5, 3000);

    onProgress(0.04, 'Dünya ve yıldızlar');
    this.space = await createSpace();
    onProgress(0.14, 'İstasyonun dışı');
    await this._yield();
    this.kit = installFigure(createKit());
    this.ext = buildExterior();
    this.extScene = new THREE.Scene();
    this.extScene.add(this.ext.root);
    this.sun = new THREE.DirectionalLight(0xfff3e0, 3.3); this.extScene.add(this.sun); this.extScene.add(this.sun.target);
    this.earthshine = new THREE.HemisphereLight(0x0a0f1c, 0x5a86d8, 0.6); this.extScene.add(this.earthshine);
    this.extAmbient = new THREE.AmbientLight(0x8fa3c8, 0.08); this.extScene.add(this.extAmbient);
    // seçili modül vurgusu
    this.extGlow = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40, 1, true).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    this.extGlow.visible = false; this.extScene.add(this.extGlow);
    this.extBox = new THREE.Box3Helper(new THREE.Box3(), 0xffb020); this.extBox.visible = false; this.extScene.add(this.extBox);

    this.int = await buildInterior(this.kit, (d, t, id) => onProgress(0.16 + 0.74 * (d / t), `Modül: ${MOD[id].label}`));
    this.intScene = new THREE.Scene();
    this.intScene.add(this.int.root);
    // Yansıma ortamları: metaller (tutamak, alüminyum gövde) kapkara görünmesin diye basit, çizimle üretilen ortam haritaları
    try {
      const pm = new THREE.PMREMGenerator(renderer);
      const mk = (draw) => { const t = canvasTexture(512, 256, draw); t.mapping = THREE.EquirectangularReflectionMapping; const rt = pm.fromEquirectangular(t); t.dispose(); return rt.texture; };
      this.intScene.environment = mk((g, W, H) => {
        const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#fffaf0'); gr.addColorStop(0.28, '#e9e4d8'); gr.addColorStop(0.62, '#c9c3b4'); gr.addColorStop(1, '#8e897c');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
        g.fillStyle = '#ffffff'; for (let i = 0; i < 8; i++) g.fillRect(W * (0.03 + i * 0.125), H * 0.2, W * 0.07, H * 0.045);   // ışık armatürleri
        g.fillStyle = '#4a4d52'; g.fillRect(W * 0.2, H * 0.4, W * 0.05, H * 0.22); g.fillRect(W * 0.7, H * 0.4, W * 0.05, H * 0.22); // kapak açıklıkları
      });
      this.intScene.environmentIntensity = LIGHT_MODES.genel.env;
      this.extScene.environment = mk((g, W, H) => {
        const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#020308'); gr.addColorStop(0.5, '#05070d'); gr.addColorStop(0.56, '#6fa4e6'); gr.addColorStop(0.75, '#3f73c2'); gr.addColorStop(1, '#2a5aa8');
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
      });
      this.extScene.environmentIntensity = 0.5;
      pm.dispose();
    } catch (e) { console.warn('[ortam haritası]', e); }
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xcfc8b4, 1.25); this.intScene.add(this.hemi);
    this.pool = [];
    for (let i = 0; i < N_POOL; i++) { const l = new THREE.PointLight(0xffffff, 0, 0, 2); l.userData = { key: null, fade: 0 }; this.intScene.add(l); this.pool.push(l); }
    this.flash = new THREE.SpotLight(0xfff2dc, 0, 16, 0.46, 0.6, 1.6);
    this.intScene.add(this.camera); this.camera.add(this.flash); this.camera.add(this.flash.target);
    this.flash.position.set(0.14, -0.12, 0.05); this.flash.target.position.set(0, 0, -2);
    this.lightCur = { ...LIGHT_MODES.genel, color: new THREE.Color(LIGHT_MODES.genel.color), flash: 0 };
    // modül başına ışık noktaları
    this.lightPts = [];
    for (const mod of MODULES) {
      const L = modX1(mod) - modX0(mod), n = Math.max(1, Math.round(L / 3.2));
      for (let i = 0; i < n; i++) { const x = modX0(mod) + (L / n) * (i + 0.5); const s = segAt(mod, x); this.lightPts.push({ key: `${mod.id}:${i}`, mod: mod.id, pos: localToWorld(mod, new THREE.Vector3(x, s.hy * 0.35, 0)) }); }
    }
    // geçit kapakları: görünmeyen modüle açılan kapaklar uzaya açılmış gibi görünmesin
    const capMat = new THREE.MeshBasicMaterial({ color: 0x04060a, side: THREE.DoubleSide });
    for (const t of this.int.tunnels) {
      const cap = new THREE.Mesh(new THREE.PlaneGeometry(t.link.size + 0.12, t.link.size + 0.12), capMat);
      cap.position.copy(t.center); cap.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), t.dir); cap.visible = false;
      this.intScene.add(cap); t.cap = cap;
    }
    // pencere (portal) içeren modüller: bunlarda dış sahne de çizilir
    this.hasPortal = {};
    for (const [id, rec] of this.int.modules) { let p = false; rec.group.traverse((o) => { if (o.userData && o.userData.portal) p = true; }); this.hasPortal[id] = p; }
    // seçim çerçeveleri
    this.brSel = new THREE.Group(); this.brHover = new THREE.Group(); this.intScene.add(this.brSel, this.brHover);
    this.brMatSel = new THREE.MeshBasicMaterial({ color: 0xffb020, depthTest: false, transparent: true, opacity: 0.95, toneMapped: false });
    this.brMatHover = new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true, opacity: 0.7, toneMapped: false });
    // hemşire modu sahneleri (figürler)
    onProgress(0.93, 'Mürettebat');
    try { this.scenes = buildScenes(this.kit, this.int) || new Map(); } catch (e) { console.error('[sahneler]', e); this.scenes = new Map(); }
    for (const g of this.scenes.values()) { g.visible = false; }

    this.rigExt = new ExteriorRig(this.camera);
    this.rigInt = new InteriorRig(this.camera, this.int.nav);
    this.rigInt.onModule = (id) => this._onModule(id);
    this.raycaster = new THREE.Raycaster();
    this._bindInput();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this._applyMode();
    onProgress(1, 'Hazır');
    this._last = performance.now();
    const loop = (t) => { this._raf = requestAnimationFrame(loop); this._frame(t); };
    this._raf = requestAnimationFrame(loop);
    return this;
  }
  _yield() { return new Promise((r) => setTimeout(r, 0)); }

  // ───────────────────────── Boyut ve kalite ─────────────────────────
  resize() {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.size.w = w; this.size.h = h;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this._applyShift();
  }
  /** Görüş merkezini piksel cinsinden kaydırır: açık kart ya da tur şeridi sahnenin ortasını örtmesin (x>0: sahne sola, y>0: yukarı). */
  setViewShift(x = 0, y = 0, instant = false) {
    const s = this._shift; s.tx = x; s.ty = y;
    if (instant) { s.x = x; s.y = y; this._applyShift(); }
  }
  _applyShift() {
    const s = this._shift, c = this.camera, w = this.size.w, h = this.size.h;
    if (Math.abs(s.x) < 0.5 && Math.abs(s.y) < 0.5) { if (c.view && c.view.enabled) c.clearViewOffset(); else c.updateProjectionMatrix(); }
    else c.setViewOffset(w, h, s.x, s.y, w, h);
  }
  _adaptQuality(ms) {
    this._frameMs += (ms - this._frameMs) * 0.05;
    if (this._frameMs > 30) { this._slow++; this._fast = 0; } else if (this._frameMs < 13) { this._fast++; this._slow = 0; } else { this._slow = this._fast = 0; }
    if (this._slow > this._adaptN && this.pr > this.minPR) { this.pr = Math.max(this.minPR, this.pr * 0.85); this._slow = 0; this.resize(); }
    else if (this._fast > 240 && this.pr < this.maxPR) { this.pr = Math.min(this.maxPR, this.pr * 1.12); this._fast = 0; this.resize(); }
  }

  // ───────────────────────── Kare ─────────────────────────
  _frame(now) {
    const ms = now - this._last; this._last = now;
    const dt = Math.min(0.05, Math.max(0.001, ms / 1000));
    // Tek tük uzun aralar (arka plandan dönüş, yükleme takılması) kalite ölçümüne girmez; yoksa her dönüşte çözünürlük
    // düşerdi. Art arda süren uzun kareler ise gerçekten yavaş bir cihazdır: sınırlanmış süreyle ölçüme katılır.
    if (ms >= 250 && ++this._long <= 3) this._slow = this._fast = 0;
    else { if (ms < 250) this._long = 0; if (!document.hidden) this._adaptQuality(Math.min(ms, 250)); }
    const st = this.state;
    this.tweens.tick(dt);
    this.space.tick(dt, st.orbitRate);
    const inside = st.mode === 'interior';
    if (inside) this.rigInt.update(dt); else this.rigExt.update(dt, this._pointer.drag);
    const sh = this._shift;
    if (sh.x !== sh.tx || sh.y !== sh.ty) {
      const k = 1 - Math.exp(-dt * 7);
      sh.x += (sh.tx - sh.x) * k; sh.y += (sh.ty - sh.y) * k;
      if (Math.abs(sh.tx - sh.x) < 0.5) sh.x = sh.tx;
      if (Math.abs(sh.ty - sh.y) < 0.5) sh.y = sh.ty;
      this._applyShift();
    }
    this.camera.updateMatrixWorld(true);
    if (this._pointer.dirty) { this._pointer.dirty = false; this._hover(); }
    // dış sahne ışıkları
    const sd = this.space.state.sunDir, sv = this.space.state.sunVisible;
    this.sun.position.copy(sd).multiplyScalar(300); this.sun.target.position.set(0, 0, 0);
    this.sun.intensity = 3.3 * sv;
    const dayK = smooth(clamp((sd.y + 0.12) / 0.5, 0, 1));
    this.earthshine.intensity = 0.05 + 0.75 * dayK;
    this.extScene.environmentIntensity = 0.04 + 0.5 * dayK;
    for (const fn of this.ext.anims) fn(now / 1000, dt, sd);
    if (inside) this._updateInteriorLights(dt);
    for (const rec of this.int.modules.values()) if (rec.group.visible) for (const fn of rec.anims) { try { fn(now / 1000, dt); } catch (e) { /* canlandırma hatası sahneyi durdurmasın */ } }
    for (const [id, g] of this.scenes) if (g.visible && g.userData.tick) g.userData.tick(now / 1000, dt);
    // çizim
    const r = this.renderer;
    this.space.sync(this.camera, this.pr);
    r.clear();
    r.render(this.space.scene, this.space.camera);
    r.clearDepth();
    if (!inside) r.render(this.extScene, this.camera);
    else {
      if (this._needExt) { r.render(this.extScene, this.camera); r.clearDepth(); }
      r.render(this.intScene, this.camera);
    }
    this.emit('frame', dt);
  }

  _updateInteriorLights(dt) {
    const t = LIGHT_MODES[this.state.light], c = this.lightCur, k = 1 - Math.exp(-dt * 5);
    c.hemi += (t.hemi - c.hemi) * k; c.pt += (t.pt - c.pt) * k; c.lamp += (t.lamp - c.lamp) * k; c.env += (t.env - c.env) * k;
    this.intScene.environmentIntensity = c.env + 0.12 * c.flash * (1 - Math.min(1, c.env * 3));
    c.color.lerp(this._tmpColor || (this._tmpColor = new THREE.Color()).set(t.color), k); this._tmpColor.set(t.color);
    c.flash += ((this.state.flashlight ? 1 : 0) - c.flash) * (1 - Math.exp(-dt * 9));
    this.hemi.intensity = c.hemi; this.hemi.color.copy(c.color); this.hemi.groundColor.copy(c.color).multiplyScalar(0.55);
    const lamp = this.kit.mat.lamp; lamp.emissiveIntensity = c.lamp; lamp.emissive.copy(c.color);
    this.flash.intensity = 85 * c.flash;
    // en yakın ışık noktalarını havuza dağıt
    const cam = this.camera.position;
    const cand = this.lightPts.filter((p) => this.visibleSet.has(p.mod)).map((p) => ({ p, d: p.pos.distanceToSquared(cam) })).sort((a, b) => a.d - b.d).slice(0, N_POOL);
    const want = new Set(cand.map((x) => x.p.key));
    const free = this.pool.filter((l) => !want.has(l.userData.key));
    for (const { p } of cand) {
      if (this.pool.some((l) => l.userData.key === p.key)) continue;
      const l = free.pop(); if (!l) break;
      l.userData.key = p.key; l.userData.fade = 0; l.position.copy(p.pos);
    }
    for (const l of this.pool) {
      l.userData.fade = Math.min(1, l.userData.fade + dt * 2.2);
      l.intensity = want.has(l.userData.key) ? c.pt * smooth(l.userData.fade) : 0;
      l.color.copy(c.color);
    }
  }

  // ───────────────────────── Görünürlük ─────────────────────────
  _onModule(id) {
    this.state.module = id;
    const d = this.graph.distFrom(id);
    const vis = new Set(Object.keys(d).filter((k) => d[k] <= 2));
    for (const m of this.graph.chain(id)) vis.add(m);
    for (const { to } of this.graph.adj[id]) for (const m of this.graph.chain(to)) vis.add(m);
    this.visibleSet = vis;
    for (const [mid, rec] of this.int.modules) rec.group.visible = vis.has(mid);
    for (const t of this.int.tunnels) { const a = vis.has(t.a), b = vis.has(t.b); t.group.visible = a || b; t.cap.visible = a !== b; }
    this._needExt = false;
    for (const m of vis) if (this.hasPortal[m] && d[m] <= 2) this._needExt = true;
    // içinde bulunulan ve komşu modüllerin dış gövdeleri gizlenir (pencereden kendi gövdemizi görmeyelim)
    const hide = new Set([id, ...this.graph.adj[id].map((x) => x.to)]);
    if (this.state.mode === 'interior') for (const [mid, g] of Object.entries(this.ext.modGroups)) g.visible = !hide.has(mid);
    this.pickables = [];
    const rec = this.int.modules.get(id);
    for (const oid of rec.objects) this.int.objects.get(oid).group.traverse((o) => { if (o.isMesh) this.pickables.push(o); });
    this.emit('module', id);
  }

  _applyMode() {
    const inside = this.state.mode === 'interior';
    const cam = this.camera;
    cam.fov = inside ? FOV_INT : FOV_EXT; cam.near = inside ? 0.04 : 1.0; cam.far = inside ? 900 : 3000; cam.updateProjectionMatrix();
    if (inside) { this._onModule(this.rigInt.module || this.state.module); }
    else { for (const g of Object.values(this.ext.modGroups)) g.visible = true; this.visibleSet = new Set(); }
    this.brSel.visible = this.brHover.visible = inside;
    this.canvas.style.cursor = 'grab';
  }

  // ───────────────────────── Kip değiştirme ─────────────────────────
  fade(on, dur = 320) { this.emit('fade', on, dur); return new Promise((r) => setTimeout(r, dur + 30)); }

  /** 'exterior' | 'interior'. opts: { module, view:{pos,look} (dünya), instant } */
  async setMode(mode, opts = {}) {
    const st = this.state;
    if (st.busy) return;
    if (mode === st.mode && !opts.force) { if (mode === 'interior' && opts.module) await this.goToModule(opts.module, opts); return; }
    st.busy = true;
    try {
      if (!opts.instant) {
        if (mode === 'interior' && st.mode === 'exterior') {
          const mid = opts.module || st.module; const lab = this.ext.labels.find((l) => l.id === mid && l.type === 'module');
          if (lab) this.rigExt.flyTo({ target: lab.pos.clone(), dist: Math.max(18, this.rigExt.dist * 0.3) }, 0.75);
          await new Promise((r) => setTimeout(r, 380));
        }
        await this.fade(true);
      }
      this.select(null, { silent: true });
      this._selectExt(null);
      st.mode = mode;
      if (mode === 'interior') {
        const mid = opts.module || st.module || 'harmony';
        const v = opts.view || this.int.modules.get(mid).entry;
        this.rigInt.set(v.pos, v.look, opts.view ? undefined : mid);
      } else {
        this.rigExt.target.set(-8, 0.5, 0); this.rigExt.dist = clamp(this.rigExt.dist, 110, 190); this.rigExt.idle = 99;
        if (opts.ext) Object.assign(this.rigExt, opts.ext);
      }
      this._applyMode();
      this.emit('mode', mode);
      if (!opts.instant) await this.fade(false);
    } finally { st.busy = false; }
  }
  setNurse(on) {
    this.state.nurse = !!on;
    if (!on) this.showTask(null);
    this.emit('nurse', this.state.nurse);
  }

  /** Bir modüle git (iç mekânda süzülerek; dışarıdaysa içeri girerek). */
  async goToModule(id, opts = {}) {
    if (!MOD[id]) return;
    if (this.state.mode !== 'interior') return this.setMode('interior', { module: id, ...opts });
    const cur = this.rigInt.module;
    let v = opts.view || null;
    if (!v) {
      const viaLink = this.graph.adj[cur] && this.graph.adj[cur].find((x) => x.to === id);
      if (viaLink && cur !== id && !(MOD[id].entry && MOD[id].entry.fixed)) {
        const mod = MOD[id], o = openings(mod).find((q) => q.to === cur);
        const n = dirToWorld(mod, this.kit.FACE_N[o.face]);
        const depth = o.face[0] === 'x' ? modX1(mod) - modX0(mod) : (o.face[0] === 'y' ? o.seg.hy : o.seg.hz) * 2;
        const c = localToWorld(mod, o.c);
        v = { pos: c.clone().addScaledVector(n, Math.min(1.5, depth * 0.5)), look: c.clone().addScaledVector(n, depth + 0.5) };
      } else v = this.int.modules.get(id).entry;
    }
    if (opts.keepSelection !== true) this.select(null, { silent: false });
    return this.rigInt.glideTo(v.pos, v.look, { modId: opts.view ? undefined : id, dur: opts.dur });
  }

  // ───────────────────────── Seçim ─────────────────────────
  _bracket(group, box, mat) {
    for (const c of [...group.children]) { c.geometry.dispose(); group.remove(c); }
    if (!box) return;
    const b = box.clone().expandByScalar(0.025);
    const s = b.getSize(new THREE.Vector3());
    const t = 0.009, L = (v) => clamp(v * 0.22, 0.04, 0.16);
    const geos = [];
    for (const ix of [0, 1]) for (const iy of [0, 1]) for (const iz of [0, 1]) {
      const cx = ix ? b.max.x : b.min.x, cy = iy ? b.max.y : b.min.y, cz = iz ? b.max.z : b.min.z;
      const sx = ix ? -1 : 1, sy = iy ? -1 : 1, sz = iz ? -1 : 1;
      const lx = L(s.x), ly = L(s.y), lz = L(s.z);
      geos.push(new THREE.BoxGeometry(lx, t, t).translate(cx + (sx * lx) / 2, cy, cz));
      geos.push(new THREE.BoxGeometry(t, ly, t).translate(cx, cy + (sy * ly) / 2, cz));
      geos.push(new THREE.BoxGeometry(t, t, lz).translate(cx, cy, cz + (sz * lz) / 2));
    }
    for (const g of geos) { const m = new THREE.Mesh(g, mat); m.renderOrder = 50; m.frustumCulled = false; group.add(m); }
  }

  /** İç mekân nesnesi seç. opts: { fly=true, silent } */
  async select(id, opts = {}) {
    const st = this.state;
    if (id == null) {
      if (st.selected !== null) { st.selected = null; this._bracket(this.brSel, null); if (!opts.silent) this.emit('select', null); }
      return;
    }
    const o = this.int.objects.get(id);
    if (!o) { st.selected = id; this.emit('select', { type: 'object', id, missing: true }); return; }
    if (st.mode !== 'interior') await this.setMode('interior', { module: o.module });
    st.selected = id;
    this._bracket(this.brSel, o.box, this.brMatSel);
    this._bracket(this.brHover, null);
    this.emit('select', { type: 'object', id });
    if (opts.fly !== false) return this.rigInt.glideTo(o.view.pos, o.view.look);
  }
  /** Seçili nesnenin modülündeki komşu nesneye geç (dir = ±1). */
  selectNext(dir = 1) {
    const cur = this.state.selected; const o = cur && this.int.objects.get(cur); if (!o) return;
    const list = this.int.modules.get(o.module).objects; const i = list.indexOf(cur);
    return this.select(list[(i + dir + list.length) % list.length]);
  }

  _selectExt(pick) {
    this.state.extSel = pick;
    this.extGlow.visible = false; this.extBox.visible = false;
    if (!pick) return;
    if (pick.type === 'module') {
      const mod = MOD[pick.id], e = mod.ext, g = this.ext.modGroups[pick.id];
      this.extGlow.position.copy(new THREE.Vector3((e.x0 + (e.x2 ?? e.x1)) / 2, 0, 0).applyMatrix4(g.matrixWorld));
      this.extGlow.quaternion.copy(g.quaternion);
      this.extGlow.scale.set((e.x2 ?? e.x1) - e.x0 + 0.6, e.r + 0.35, e.r + 0.35);
      this.extGlow.visible = true;
    }
  }
  /** Dış görünümde modül / parça seç. */
  selectExterior(type, id, opts = {}) {
    const pick = { type, id };
    this._selectExt(pick);
    const lab = this.ext.labels.find((l) => l.id === id && l.type === type) || this.ext.labels.find((l) => l.id === id);
    if (lab && opts.fly !== false) this.rigExt.flyTo({ target: lab.pos.clone().multiplyScalar(0.55).add(new THREE.Vector3(-3, 0, 0)), dist: clamp(this.rigExt.dist, 60, 120) }, 1.0);
    this.emit('select', { type, id });
  }
  clearSelection() { this.select(null); this._selectExt(null); this.emit('select', null); }

  // ───────────────────────── Hemşire görevleri ─────────────────────────
  /** Bir hemşire görevini göster: ilgili yere git, sahnesini (figürler) aç. */
  async showTask(id) {
    const st = this.state;
    for (const g of this.scenes.values()) g.visible = false;
    const task = id ? (this.data.nurse.tasks || []).find((t) => t.id === id) : null;
    // görevin kendi aydınlatması varsa (ör. uyku düzeni → loş ışık) uygula; görevden çıkınca eskiye dön
    if (this._taskLightPrev != null && !(task && task.light)) { this.setLight(this._taskLightPrev); this._taskLightPrev = null; }
    st.task = id;
    if (!id) { this.emit('task', null); return; }
    if (!task) return;
    if (task.light && LIGHT_MODES[task.light]) { if (this._taskLightPrev == null) this._taskLightPrev = st.light; this.setLight(task.light); }
    const sc = this.scenes.get(task.scene || id);
    if (sc) sc.visible = true;
    this.emit('task', id);
    const w = task.where || {};
    let v = null, mid = w.module;
    if (sc && sc.userData.view) { v = sc.userData.view; mid = sc.userData.module || mid; }
    else if (w.object && this.int.objects.get(w.object)) { const o = this.int.objects.get(w.object); v = o.view; mid = o.module; }
    if (!mid && !v) return;
    if (st.mode !== 'interior') await this.setMode('interior', { module: mid, view: v || undefined });
    else if (v) await this.rigInt.glideTo(v.pos, v.look);
    else await this.goToModule(mid);
    if (w.object && this.int.objects.get(w.object)) { st.selected = null; this._bracket(this.brSel, this.int.objects.get(w.object).box, this.brMatSel); }
  }

  // ───────────────────────── Işık ─────────────────────────
  setLight(key) {
    if (!LIGHT_MODES[key]) return;
    const was = this.state.light;
    this.state.light = key;
    if (key === 'kapali' && was !== 'kapali') this.state.flashlight = true;
    if (key !== 'kapali') this.state.flashlight = false;
    this.emit('light', key);
  }
  cycleLight() { const keys = Object.keys(LIGHT_MODES); this.setLight(keys[(keys.indexOf(this.state.light) + 1) % keys.length]); }
  toggleFlashlight(v) { this.state.flashlight = v ?? !this.state.flashlight; this.emit('light', this.state.light); }
  setMarkers(v) { this.state.markers = v ?? !this.state.markers; this.emit('markers', this.state.markers); }

  // ───────────────────────── Yörünge ─────────────────────────
  setOrbitRate(rate) { this.state.orbitRate = rate; this.emit('orbit', rate); }
  /** Yörünge evresine yumuşak geçiş: 'day' (Türkiye üzeri, sabah) | 'night' | radyan. */
  setPhase(which, dur = 2.2) {
    const sp = this.space; const from = sp.state.phi;
    let to = which === 'day' ? sp.PHI0 : which === 'night' ? Math.PI : which === 'sunrise' ? -1.93 : which;
    const turn = Math.PI * 2; while (to < from - 0.01) to += turn; while (to - from > turn) to -= turn;
    this.tweens.cancel('phase');
    return this.tweens.add({ dur, tag: 'phase', update: (k) => sp.setPhase(from + (to - from) * k) }).promise;
  }
  orbitInfo() {
    const s = this.space.state;
    return { lit: s.sunVisible > 0.5, sunVisible: s.sunVisible, fraction: this.space.orbitFraction() };
  }

  // ───────────────────────── İzdüşüm ve işaretçiler ─────────────────────────
  project(v, out = {}) {
    const p = this._tmp.copy(v).project(this.camera);
    out.x = (p.x * 0.5 + 0.5) * this.size.w; out.y = (-p.y * 0.5 + 0.5) * this.size.h;
    out.behind = p.z > 1 || p.z < -1; out.dist = this.camera.position.distanceTo(v);
    return out;
  }
  getHotspots() {
    const out = [];
    if (this.state.mode === 'interior') {
      const id = this.rigInt.module || this.state.module, mod = MOD[id];
      for (const oid of this.int.modules.get(id).objects) out.push({ kind: 'object', id: oid, pos: this.int.objects.get(oid).anchor });
      for (const o of openings(mod)) out.push({ kind: 'hatch', id: o.to, pos: localToWorld(mod, o.c).addScaledVector(dirToWorld(mod, this.kit.FACE_N[o.face]), 0.05) });
    } else for (const l of this.ext.labels) out.push({ kind: l.type, id: l.id, pos: l.pos });
    return out;
  }

  // ───────────────────────── Girdi ─────────────────────────
  _ray(x, y) {
    const r = this.canvas.getBoundingClientRect();
    this.raycaster.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), this.camera);
    return this.raycaster;
  }
  _pick(x, y) {
    const rc = this._ray(x, y);
    if (this.state.mode === 'interior') {
      rc.far = 12;
      const hit = rc.intersectObjects(this.pickables || [], false)[0];
      return hit ? { type: 'object', id: hit.object.userData.objectId } : null;
    }
    rc.far = 5000;
    const hit = rc.intersectObjects(this.ext.picks, false)[0];
    return hit ? hit.object.userData.pick : null;
  }
  _hover() {
    const p = this._pointer;
    if (p.down || this.state.busy) return;
    const pick = p.inside ? this._pick(p.x, p.y) : null;
    const key = pick ? `${pick.type}:${pick.id}` : '';
    if (key === this._hoverKey) { if (pick) this.emit('hovermove', p.x, p.y); return; }
    this._hoverKey = key;
    if (this.state.mode === 'interior') this._bracket(this.brHover, pick && pick.id !== this.state.selected ? this.int.objects.get(pick.id).box : null, this.brMatHover);
    this.canvas.style.cursor = pick ? 'pointer' : 'grab';
    this.emit('hover', pick, p.x, p.y);
  }
  _click(x, y) {
    const pick = this._pick(x, y);
    if (this.state.mode === 'interior') { if (pick) this.select(pick.id); return; }
    if (pick) this.selectExterior(pick.type, pick.id); else if (this.state.extSel) this.clearSelection();
  }
  _bindInput() {
    const el = this.canvas, p = this._pointer;
    el.style.touchAction = 'none';
    const span = () => { const [a, b] = [...p.pts.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    el.addEventListener('pointerdown', (e) => {
      if (e.isPrimary) p.pts.clear();                       // yeni hareket: kapanışı gelmemiş eski parmak kaydı kalmasın
      p.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (p.pts.size >= 2) { p.pinch = p.pts.size === 2 ? span() : 0; p.drag = true; return; }
      p.down = true; p.drag = false; p.id = e.pointerId; p.sx = p.x = e.clientX; p.sy = p.y = e.clientY; p.t = performance.now();
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* yoksay */ }
      el.style.cursor = 'grabbing';
    });
    el.addEventListener('pointermove', (e) => {
      const prev = p.pts.get(e.pointerId);
      if (prev && p.pts.size >= 2) {
        prev.x = e.clientX; prev.y = e.clientY;
        if (p.pts.size > 2) return;                         // üç ve daha çok parmak: yok sayılır
        const d = span();
        if (p.pinch > 0 && !this.state.busy) { const f = d / p.pinch; if (this.state.mode === 'interior') this.rigInt.push((f - 1) * 6); else this.rigExt.zoom(1 / f); this.emit('userinput'); }
        p.pinch = d; return;
      }
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY; p.inside = true;
      if (prev) { prev.x = e.clientX; prev.y = e.clientY; }
      if (p.down && e.pointerId === p.id) {
        if (!p.drag && Math.hypot(p.x - p.sx, p.y - p.sy) > 5) p.drag = true;
        if (p.drag && !this.state.busy) { if (this.state.mode === 'interior') this.rigInt.look(-dx, -dy); else this.rigExt.drag(dx, dy); this.emit('userinput'); }
      } else p.dirty = true;
    });
    const up = (e) => {
      p.pts.delete(e.pointerId);
      p.pinch = p.pts.size === 2 ? span() : 0;
      if (p.pts.size >= 1 && p.down) {
        // Parmaklardan biri kalktı, kalan var: sürükleme kalan parmağın şimdiki yerinden sürer (bakış sıçramaz);
        // ilk parmak kalktıysa sürükleme kalan parmağa geçer
        const [id, q] = p.pts.entries().next().value;
        p.x = q.x; p.y = q.y; p.id = id; p.drag = true;
        return;
      }
      if (e.pointerId !== p.id || !p.down) return;
      p.down = false; el.style.cursor = 'grab';
      const wasDrag = p.drag; p.drag = false;
      if (!wasDrag && e.type === 'pointerup' && performance.now() - p.t < 600 && !this.state.busy) this._click(e.clientX, e.clientY);
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', () => { p.inside = false; p.dirty = true; });
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      const d = clamp(e.deltaY, -240, 240) / 100;
      if (this.state.busy) return;
      if (this.state.mode === 'interior') this.rigInt.push(-d * 1.15); else this.rigExt.zoom(Math.exp(d * 0.16));
      this.emit('userinput');
    }, { passive: false });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    const keymap = { KeyW: ['f', 1], KeyS: ['f', -1], KeyA: ['r', -1], KeyD: ['r', 1], KeyQ: ['u', -1], KeyE: ['u', 1], ArrowUp: ['f', 1], ArrowDown: ['f', -1], ArrowLeft: ['yaw', 1], ArrowRight: ['yaw', -1] };
    this._held = new Set();
    const sync = this._syncKeys = () => {
      const k = this.rigInt.keys; k.f = k.r = k.u = k.yaw = k.pitch = 0;
      for (const code of this._held) { const m = keymap[code]; if (m) k[m[0]] += m[1]; }
      k.f += this._stick.f; k.r += this._stick.r;
      k.fast = this._held.has('ShiftLeft') || this._held.has('ShiftRight');
    };
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (this.keyFilter && this.keyFilter(e) === true) return;
      if (keymap[e.code] || e.code.startsWith('Shift')) {
        if (this.state.mode === 'interior' && keymap[e.code]) { if (this.rigInt.glide) this.rigInt.cancelGlide(); e.preventDefault(); this.emit('userinput'); }
        this._held.add(e.code); sync();
      }
    });
    window.addEventListener('keyup', (e) => { this._held.delete(e.code); sync(); });
    window.addEventListener('blur', () => { this._held.clear(); sync(); });
  }
  /** Sanal çubuk (dokunmatik): f ileri(+)/geri(−), r sağ(+)/sol(−); değerler −1..1. */
  setStick(f = 0, r = 0) {
    this._stick.f = clamp(f, -1, 1); this._stick.r = clamp(r, -1, 1);
    if ((f || r) && this.state.mode === 'interior' && !this.state.busy) { if (this.rigInt.glide) this.rigInt.cancelGlide(); this.emit('userinput'); }
    this._syncKeys();
  }

  // ───────────────────────── Tanılama ─────────────────────────
  stats() { const i = this.renderer.info; return { calls: i.render.calls, tris: i.render.triangles, geos: i.memory.geometries, tex: i.memory.textures, pr: this.pr, ms: Math.round(this._frameMs * 10) / 10 }; }
}
