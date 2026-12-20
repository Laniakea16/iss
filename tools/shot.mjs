// Ekran görüntüsü ve duman testi aracı (Playwright + başsız Chromium).
// Tek kare:  node tools/shot.mjs <çıktı.png> [--q "mod=tranquility&isik=genel"] [--pos x,y,z --look x,y,z] [--eval "js"]
// Seri kare: node tools/shot.mjs <önek> --seq "mod:unity,obj:whc,task:kpr,view:1;0;0>2;0;0,light:kapali,ext"
//            (sayfa bir kez yüklenir; her adım için <önek>-<sıra>-<ad>.png yazılır)
// Ortak:     [--w 1440 --h 810] [--wait 1200] [--noui] [--dpr 1] [--port 8765] [--mobile]
//            --mobile: dokunmatik telefon öykünmesi (pointer: coarse); seri adımlarında "tap:<seçici>" ve "click:<seçici>" arayüze dokunur
// --pos/--look ve view: DÜNYA koordinatıdır; modül yerel koordinatı için "lview:<modül>:x;y;z>x;y;z" kullanın.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const a = process.argv.slice(2);
const out = a[0] && !a[0].startsWith('--') ? a[0] : 'shot.png';
const opt = (k, d) => { const i = a.indexOf(`--${k}`); return i >= 0 ? a[i + 1] : d; };
const W = +opt('w', 1440), H = +opt('h', 810), wait = +opt('wait', 1200), q = opt('q', ''), ev = opt('eval', ''), port = opt('port', 8765), seq = opt('seq', '');
// Aynı anda en çok 3 tarayıcı çalışsın (paralel çalışan araçlar işlemciyi boğmasın): basit kilit dizinleri
import { mkdirSync, rmdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
let slot = null;
for (let tries = 0; tries < 600 && !slot; tries++) {
  for (let i = 0; i < 3 && !slot; i++) {
    const d = `${tmpdir()}/iss-shot-slot-${i}`;
    try { mkdirSync(d); slot = d; }
    catch { try { if (Date.now() - statSync(d).mtimeMs > 240000) rmdirSync(d); } catch { /* yok */ } }
  }
  if (!slot) await new Promise((r) => setTimeout(r, 500));
}
const release = () => { if (slot) { try { rmdirSync(slot); } catch { /* yok */ } slot = null; } };
process.on('exit', release); process.on('SIGINT', () => { release(); process.exit(130); }); process.on('SIGTERM', () => { release(); process.exit(143); });
const browser = await chromium.launch();
const mobile = a.includes('--mobile');
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +opt('dpr', 1), ...(mobile ? { hasTouch: true, isMobile: true } : {}) });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/GPU stall|ReadPixels/.test(t)) errors.push(`[${m.type()}] ${t}`); } });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => errors.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`));
const url = opt('url', `http://127.0.0.1:${port}/index.html${q ? '?' + q : ''}`);
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load' });
try { await page.waitForFunction(() => window.__iss && window.__iss.ready === true, null, { timeout: +opt('timeout', 120000) }); }
catch (e) { errors.push('[timeout] sahne hazır olmadı: ' + e.message.split('\n')[0]); }
const loadMs = Date.now() - t0;
const setView = (pos, look, mod) => page.evaluate(([p, l, m]) => {
  const app = window.__iss, T = app.kit.THREE; let P = new T.Vector3(...p), L = new T.Vector3(...l);
  if (m) { const g = app.int.modules.get(m).group; g.updateMatrixWorld(true); P = g.localToWorld(P); L = g.localToWorld(L); }
  if (app.state.mode !== 'interior') return app.setMode('interior', { view: { pos: P, look: L }, instant: true });
  app.rigInt.cancelGlide && app.rigInt.cancelGlide(); app.rigInt.set(P, L);
}, [pos, look, mod || null]);
const nums = (s) => s.split(/[;,]/).map(Number);
if (opt('pos') && opt('look')) await setView(nums(opt('pos')), nums(opt('look')));
if (ev) { try { const r = await page.evaluate(`(async () => { const app = window.__iss; ${ev} })()`); if (r !== undefined) console.log('eval:', JSON.stringify(r)); } catch (e) { errors.push('[eval] ' + e.message); } }
if (a.includes('--noui')) await page.addStyleTag({ content: '#ui{display:none!important}' });
const files = [];
if (seq) {
  let n = 0;
  for (const step of seq.split(',').map((s) => s.trim()).filter(Boolean)) {
    const [kind, ...rest] = step.split(':'); const arg = rest.join(':');
    try {
      if (kind === 'mod') await page.evaluate((id) => window.__iss.setMode('interior', { module: id, instant: true, force: true }), arg);
      else if (kind === 'obj') await page.evaluate(async (id) => { const app = window.__iss; app.rigInt.cancelGlide && app.rigInt.cancelGlide(); const o = app.int.objects.get(id); if (!o) throw new Error('nesne yok: ' + id); if (app.state.mode !== 'interior') await app.setMode('interior', { module: o.module, instant: true }); await app.select(id, { fly: false }); app.rigInt.set(o.view.pos, o.view.look); }, arg);
      else if (kind === 'task') await page.evaluate(async (id) => { const app = window.__iss; if (!app.scenes.has(id)) throw new Error('sahne yok: ' + id); for (const g of app.scenes.values()) g.visible = false; const sc = app.scenes.get(id); sc.visible = true; const v = sc.userData.view || app.int.modules.get(sc.userData.module).entry; if (app.state.mode !== 'interior') await app.setMode('interior', { view: v, instant: true }); app.rigInt.set(v.pos, v.look); }, arg);
      else if (kind === 'view') { const [p, l] = arg.split('>'); await setView(nums(p), nums(l)); }
      else if (kind === 'lview') { const [m, pl] = [arg.slice(0, arg.indexOf(':')), arg.slice(arg.indexOf(':') + 1)]; const [p, l] = pl.split('>'); await setView(nums(p), nums(l), m); }
      else if (kind === 'light') await page.evaluate((k) => window.__iss.setLight(k), arg);
      else if (kind === 'ext') await page.evaluate(() => window.__iss.setMode('exterior', { instant: true }));
      else if (kind === 'card0') await page.evaluate(() => window.__iss.clearSelection());
      else if (kind === 'tap') await page.locator(arg).first().tap({ timeout: 5000 });
      else if (kind === 'click') await page.locator(arg).first().click({ timeout: 5000 });
      else { errors.push('[seq] bilinmeyen adım: ' + step); continue; }
      if (kind === 'light' || kind === 'card0') continue;
    } catch (e) { errors.push(`[seq ${step}] ` + e.message.split('\n')[0]); continue; }
    await page.waitForTimeout(wait);
    const f = `${out.replace(/\.png$/, '')}-${String(++n).padStart(2, '0')}-${arg.replace(/[^a-z0-9_-]+/gi, '_').slice(0, 24) || kind}.png`;
    await page.screenshot({ path: f }); files.push(f);
  }
} else {
  await page.waitForTimeout(wait);
  await page.screenshot({ path: out }); files.push(out);
}
const info = await page.evaluate(() => {
  const app = window.__iss; if (!app) return null;
  return {
    stats: app.stats ? app.stats() : null,
    buildErrors: (app.int && app.int.errors || []).map((e) => `${e.module}: ${e.error && (e.error.stack || e.error.message || e.error)}`.split('\n').slice(0, 3).join(' | ')),
    dataErrors: (app.data && app.data.errors || []).map((e) => `${e.module}: ${e.error}`),
    noCard: [...app.int.objects.keys()].filter((id) => !app.data.objects[id]),
    noGeometry: Object.keys(app.data.objects).filter((id) => !app.int.objects.has(id)),
  };
}).catch((e) => ({ infoError: String(e) }));
console.log(JSON.stringify({ files, loadMs, ...info, errors: errors.slice(0, 25) }, null, 1));
await browser.close();
