// Dokunmatik (telefon) duman testi: Playwright + başsız Chromium, gerçek dokunma olaylarıyla.
// Android uygulamasının içindeki sayfayı (?uygulama=android) telefon boyutunda açar ve parmak hareketlerini sınar:
// sürükleme, kıstırma, dokunma, sanal çubuk, kart kaydırma, geri tuşu, tur ve dikey ekran.
// Kullanım: node tools/touch-test.mjs [--url <adres>] [--w 800 --h 360] [--port 8765]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(`--${k}`); return i >= 0 ? a[i + 1] : d; };
const W = +opt('w', 800), H = +opt('h', 360), port = opt('port', 8765);
const base = opt('url', `http://127.0.0.1:${port}/index.html`);
const url = base + (base.includes('?') ? '&' : '?') + 'uygulama=android';

const fails = [], notes = [], errors = [];
const ok = (cond, name, detail = '') => { if (cond) console.log(`  ✓ ${name}`); else { console.log(`  ✗ ${name} ${detail}`); fails.push(`${name} ${detail}`.trim()); } };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const page = await ctx.newPage();
page.on('console', (m) => { if (m.type() === 'error') { const t = m.text(); if (!/GPU stall|ReadPixels/.test(t)) errors.push(t); } });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
const cdp = await ctx.newCDPSession(page);
const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p) => ({ x: p[0], y: p[1], id: p[2] ?? 0, radiusX: 6, radiusY: 6, force: 1 })) });
const sleep = (ms) => page.waitForTimeout(ms);
const lerp = (p, q, k) => p + (q - p) * k;
async function drag(x0, y0, x1, y1, steps = 10, hold = 0) {
  await touch('touchStart', [[x0, y0]]);
  for (let i = 1; i <= steps; i++) { await touch('touchMove', [[lerp(x0, x1, i / steps), lerp(y0, y1, i / steps)]]); await sleep(16); }
  if (hold) await sleep(hold);
  await touch('touchEnd', []);
}
async function pinch(cx, cy, d0, d1, steps = 10) {
  await touch('touchStart', [[cx - d0 / 2, cy, 0]]);
  await touch('touchStart', [[cx - d0 / 2, cy, 0], [cx + d0 / 2, cy, 1]]);
  for (let i = 1; i <= steps; i++) { const d = lerp(d0, d1, i / steps); await touch('touchMove', [[cx - d / 2, cy, 0], [cx + d / 2, cy, 1]]); await sleep(16); }
  await touch('touchEnd', [[cx - d1 / 2, cy, 0]]);
  await touch('touchEnd', []);
}
const S = (fn, arg) => page.evaluate(fn, arg);
const idle = async () => { await page.waitForFunction(() => { const app = window.__iss; return !app.state.busy && !(app.state.mode === 'interior' ? app.rigInt.glide : app.rigExt.fly); }, null, { timeout: 30000 }).catch(() => notes.push('bekleme: sahne 30 sn içinde durulmadı')); await sleep(250); };
const cardOpen = () => S(() => !document.querySelector('.card').hidden);

console.log(`Dokunmatik test — ${W}×${H} — ${url}`);
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__iss && window.__iss.ready === true, null, { timeout: 120000 });
await sleep(600);

console.log('Ortam');
const env = await S(() => ({ inApp: document.documentElement.classList.contains('in-app'), cls: document.querySelector('.ui-wrap').className, fs: getComputedStyle(document.querySelector('[data-act="fs"]')).display, map: document.querySelector('.mapbox').classList.contains('closed'), stick: document.querySelector('.stick').hidden, minPR: window.__iss.minPR }));
ok(env.inApp, 'uygulama bayrağı tanındı');
ok(/\bcompact\b/.test(env.cls) && /\bcoarse\b/.test(env.cls), 'sıkışık + dokunmatik yerleşim etkin', env.cls);
ok(env.fs === 'none', 'tam ekran düğmesi uygulamada gizli', env.fs);
ok(env.map, 'harita başlangıçta katlı');
ok(env.stick, 'dış görünümde çubuk gizli');
ok(env.minPR === 1, 'çözünürlük tabanı 1,0', String(env.minPR));
const titles = await S(() => [...document.querySelectorAll('.tools .tbtn')].map((b) => ({ t: b.getAttribute('title') || '', n: b.attributes.length })));
ok(titles.length === 6 && titles.every((x) => x.t.length > 3 && x.n === 4), 'üst çubuk düğmelerinin başlıkları sağlam', JSON.stringify(titles));

console.log('Dış görünüm');
await S(() => window.__iss.setMarkers(false));
const cx = Math.round(W * 0.5), cy = Math.round(H * 0.52);
let b = await S(() => ({ az: window.__iss.rigExt.az, pol: window.__iss.rigExt.pol, dist: window.__iss.rigExt.dist }));
await drag(cx - 80, cy, cx + 80, cy - 30); await sleep(200);
let c = await S(() => ({ az: window.__iss.rigExt.az, pol: window.__iss.rigExt.pol, dist: window.__iss.rigExt.dist, sel: window.__iss.state.extSel || null }));
ok(Math.abs(c.az - b.az) > 0.3, 'tek parmakla sürükleme istasyonu döndürür', `Δaz=${(c.az - b.az).toFixed(3)}`);
ok(!c.sel && !(await cardOpen()), 'sürükleme tıklama sayılmaz');
b = c; await pinch(cx, cy, 60, 220); await sleep(200);
c = await S(() => ({ dist: window.__iss.rigExt.dist, sel: window.__iss.state.extSel || null }));
ok(c.dist < b.dist * 0.6, 'iki parmağı açınca yaklaşır', `${b.dist.toFixed(1)} → ${c.dist.toFixed(1)}`);
ok(!c.sel && !(await cardOpen()), 'kıstırma sonrası istem dışı seçim yok');
b = c; await pinch(cx, cy, 220, 90); await sleep(200);
c = await S(() => ({ dist: window.__iss.rigExt.dist }));
ok(c.dist > b.dist * 1.5, 'iki parmağı kapatınca uzaklaşır', `${b.dist.toFixed(1)} → ${c.dist.toFixed(1)}`);
// modüle dokunma: Columbus'un ekrandaki yerine dokun
await S(() => { const app = window.__iss; app.rigExt.flyTo({ az: 0.72, pol: 1.13, dist: 95 }, 0.3); });
await idle(); await sleep(400);
const pt = await S(() => { const app = window.__iss; const l = app.ext.labels.find((x) => x.id === 'columbus'); const o = {}; app.project(l.pos, o); return { x: o.x, y: o.y }; });
await touch('touchStart', [[pt.x, pt.y]]); await sleep(40); await touch('touchEnd', []); await sleep(900);
c = await S(() => ({ sel: window.__iss.state.extSel || null, view: window.__iss.camera.view && window.__iss.camera.view.enabled ? window.__iss.camera.view.offsetX : 0 }));
ok(!!c.sel && (await cardOpen()), 'modüle dokununca bilgi kartı açılır', JSON.stringify(c.sel));
ok(c.view > 20, 'kart açıkken sahne açıkta kalan alana kayar', `kayma=${Math.round(c.view)} px`);
const enter = page.locator('.card [data-enter]');
if (!(await enter.count())) { await S(() => window.__iss.selectExterior('module', 'columbus')); await sleep(400); }
await page.locator('.card [data-enter]').tap({ timeout: 5000 }); await idle();
c = await S(() => ({ mode: window.__iss.state.mode, stick: document.querySelector('.stick').hidden }));
ok(c.mode === 'interior', '“İçeri gir” iç tura geçirir');
ok(!c.stick, 'iç turda çubuk görünür');

console.log('İç tur');
await S(() => window.__iss.setMarkers(false)); await sleep(1500);
const ix = Math.round(W * 0.62), iy = Math.round(H * 0.5);
b = await S(() => ({ yaw: window.__iss.rigInt.yaw, pitch: window.__iss.rigInt.pitch }));
await drag(ix - 70, iy, ix + 70, iy + 40); await sleep(200);
c = await S(() => ({ yaw: window.__iss.rigInt.yaw, pitch: window.__iss.rigInt.pitch, sel: window.__iss.state.selected }));
ok(Math.abs(c.yaw - b.yaw) > 0.3 && Math.abs(c.pitch - b.pitch) > 0.08, 'tek parmakla sürükleme bakışı çevirir', `Δyaw=${(c.yaw - b.yaw).toFixed(2)} Δpitch=${(c.pitch - b.pitch).toFixed(2)}`);
await S(() => { const app = window.__iss; const m = app.int.modules.get(app.state.module); app.rigInt.set(m.entry.pos, m.entry.look); }); await sleep(300);
const pos = () => S(() => window.__iss.rigInt.pos.toArray());
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
let p0 = await pos();
await pinch(ix, iy, 70, 230); await sleep(900);
let p1 = await pos();
ok(dist(p0, p1) > 0.08, 'iki parmağı açınca ileri süzülür', `${dist(p0, p1).toFixed(2)} m`);
ok(!(await S(() => window.__iss.state.selected)), 'kıstırma sonrası istem dışı seçim yok (iç)');
// kıstırmadan sonra kalan parmak: bakış sıçramaz, sürükleme sürer (önce ikinci, sonra ilk parmak kalkarak)
const settledYaw = async () => { let y = await S(() => window.__iss.rigInt.yaw); for (let i = 0; i < 12; i++) { await sleep(90); const n = await S(() => window.__iss.rigInt.yaw); if (n === y) return n; y = n; } return y; };
for (const first of [false, true]) {
  await S(() => { const app = window.__iss; const m = app.int.modules.get(app.state.module); app.rigInt.set(m.entry.pos, m.entry.look); }); await sleep(300);
  const A = [ix - 60, iy, 0], B = [ix + 60, iy, 1];
  await touch('touchStart', [A]); await touch('touchStart', [A, B]);
  for (let i = 1; i <= 6; i++) { A[0] -= 8; B[0] += 8; await touch('touchMove', [A, B]); await sleep(16); }
  const lift = first ? A : B, stay = first ? B : A;             // first: ilk parmak (A) kalkar, B kalır
  await touch('touchEnd', [lift]);                               // touchEnd'de listelenen nokta, kalkan parmaktır
  const ya = await settledYaw();
  for (let i = 0; i < 2; i++) { stay[0] += 1; await touch('touchMove', [stay]); await sleep(30); }
  const yb = await settledYaw();
  for (let i = 1; i <= 6; i++) { stay[0] += 12; await touch('touchMove', [stay]); await sleep(16); }
  const yc = await settledYaw();
  await touch('touchEnd', []); await sleep(250);
  const tag = first ? 'ilk parmak kalkınca' : 'ikinci parmak kalkınca';
  // 2 piksellik hareket ≈ 0,008 rad; eski hata, kıstırma boyunca kat edilen yolu (≈ 48 piksel ≈ 0,2 rad) bir anda eklerdi
  ok(Math.abs(yb - ya) < 0.03, `kıstırma sonrası ${tag} bakış sıçramaz`, `Δyaw=${(yb - ya).toFixed(3)}`);
  ok(Math.abs(yc - yb) > 0.2, `kıstırma sonrası ${tag} kalan parmak sürüklemeyi sürdürür`, `Δyaw=${(yc - yb).toFixed(3)}`);
  ok(!(await S(() => window.__iss.state.selected)) && !(await cardOpen()), `kıstırma sonrası ${tag} istem dışı seçim yok`);
}
// üç parmak: hareket yok sayılır; parmaklar tek tek kalkınca kalan parmak sıçramadan sürüklemeyi sürdürür
{
  await S(() => { const app = window.__iss; const m = app.int.modules.get(app.state.module); app.rigInt.set(m.entry.pos, m.entry.look); }); await sleep(300);
  const A = [ix - 60, iy, 0], B = [ix + 60, iy, 1], C = [ix, iy + 50, 2];
  await touch('touchStart', [A]); await touch('touchStart', [A, B]); await touch('touchStart', [A, B, C]);
  const y0 = await settledYaw(), q0 = await pos();
  for (let i = 1; i <= 6; i++) { A[0] -= 8; B[0] += 8; C[1] += 6; await touch('touchMove', [A, B, C]); await sleep(16); }
  const y1 = await settledYaw(), q1 = await pos();
  ok(Math.abs(y1 - y0) < 0.01 && dist(q0, q1) < 0.02, 'üç parmak hareketi yok sayılır', `Δyaw=${(y1 - y0).toFixed(3)} yol=${dist(q0, q1).toFixed(3)} m`);
  await touch('touchEnd', [A]); await touch('touchEnd', [B]);    // önce ilk, sonra ikinci parmak kalkar; C kalır
  const ya = await settledYaw();
  for (let i = 0; i < 2; i++) { C[0] += 1; await touch('touchMove', [C]); await sleep(30); }
  const yb = await settledYaw();
  for (let i = 1; i <= 6; i++) { C[0] += 12; await touch('touchMove', [C]); await sleep(16); }
  const yc = await settledYaw(), q2 = await pos();
  await touch('touchEnd', []); await sleep(250);
  ok(Math.abs(yb - ya) < 0.03 && dist(q1, q2) < 0.05, 'üç parmaktan sonra bakış ve konum sıçramaz', `Δyaw=${(yb - ya).toFixed(3)} yol=${dist(q1, q2).toFixed(3)} m`);
  ok(Math.abs(yc - yb) > 0.2, 'üç parmaktan sonra kalan parmak sürüklemeyi sürdürür', `Δyaw=${(yc - yb).toFixed(3)}`);
  ok(!(await S(() => window.__iss.state.selected)) && !(await cardOpen()), 'üç parmaktan sonra istem dışı seçim yok');
}
// tek tük uzun ara (arka plandan dönüş, takılma) kalite ölçümüne girmez; art arda süren uzun kareler girer
const q = await S(async () => {
  const app = window.__iss, seen = [], orig = app._adaptQuality;
  app._adaptQuality = (ms) => { seen.push(ms); };
  const raf = (n) => new Promise((r) => { const step = () => (n-- > 0 ? requestAnimationFrame(step) : r()); step(); });
  const block = (ms) => { const t = performance.now(); while (performance.now() - t < ms) { /* ana iş parçacığını oyala */ } };
  await raf(2);
  app._slow = 40; app._fast = 7; app._long = 0;
  block(420); await raf(3);
  const one = { max: Math.max(0, ...seen), n: seen.length, slow: app._slow, fast: app._fast };
  seen.length = 0; app._long = 3;                    // art arda dördüncü uzun kare: gerçekten yavaş cihaz
  block(420); await raf(2);
  const many = { max: Math.max(0, ...seen), n: seen.length };
  app._adaptQuality = orig;
  return { one, many };
});
ok(q.one.n > 0 && q.one.max < 250 && q.one.slow === 0 && q.one.fast === 0, 'tek uzun ara çözünürlük ölçümünü bozmaz', JSON.stringify(q.one));
ok(q.many.max === 250, 'art arda uzun kareler ölçüme (sınırlanmış süreyle) girer', JSON.stringify(q.many));
// sanal çubuk: yukarı it, basılı tut
await S(() => { const app = window.__iss; const m = app.int.modules.get(app.state.module); app.rigInt.set(m.entry.pos, m.entry.look); }); await sleep(300);
const sb = await S(() => { const r = document.querySelector('.stick').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r: r.width / 2 }; });
p0 = await pos();
await touch('touchStart', [[sb.x, sb.y, 5]]); await touch('touchMove', [[sb.x, sb.y - sb.r * 0.4, 5]]); await touch('touchMove', [[sb.x, sb.y - sb.r * 0.75, 5]]);
await sleep(1200);
const held = await S(() => ({ f: window.__iss.rigInt.keys.f, on: document.querySelector('.stick').classList.contains('on') }));
// çubuk basılıyken ikinci parmakla bakış
const y0 = await S(() => window.__iss.rigInt.yaw);
await touch('touchStart', [[sb.x, sb.y - sb.r * 0.75, 5], [ix, iy, 6]]);
for (let i = 1; i <= 8; i++) { await touch('touchMove', [[sb.x, sb.y - sb.r * 0.75, 5], [ix + i * 12, iy, 6]]); await sleep(16); }
const y1 = await S(() => ({ yaw: window.__iss.rigInt.yaw, f: window.__iss.rigInt.keys.f }));
await touch('touchEnd', [[sb.x, sb.y - sb.r * 0.75, 5]]); await touch('touchEnd', []); await sleep(300);
p1 = await pos();
const rel = await S(() => ({ f: window.__iss.rigInt.keys.f, on: document.querySelector('.stick').classList.contains('on') }));
ok(held.f > 0.6 && held.on, 'çubuk ileri itilince hareket girdisi verir', `f=${held.f.toFixed(2)}`);
ok(dist(p0, p1) > 0.25, 'çubukla ileri süzülür', `${dist(p0, p1).toFixed(2)} m`);
ok(Math.abs(y1.yaw - y0) > 0.15 && y1.f > 0.6, 'çubuk basılıyken diğer parmakla bakılabilir', `Δyaw=${(y1.yaw - y0).toFixed(2)}`);
ok(rel.f === 0 && !rel.on, 'çubuk bırakılınca durur', `f=${rel.f}`);
// işaretçiye dokun → kart; kartı parmakla kaydır
await S(() => { const app = window.__iss; app.setMarkers(true); const m = app.int.modules.get(app.state.module); app.rigInt.set(m.entry.pos, m.entry.look); }); await sleep(700);
await page.locator('.hs.obj:not([hidden])').first().tap({ timeout: 5000 }); await idle();
ok(await cardOpen(), 'işaretçiye dokununca bilgi kartı açılır');
const cr = await S(() => { const r = document.querySelector('.card').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.7, h: r.height, sh: document.querySelector('.card').scrollHeight }; });
if (cr.sh > cr.h + 20) { await drag(cr.x, cr.y, cr.x, cr.y - cr.h * 0.5, 8); await sleep(500); ok((await S(() => document.querySelector('.card').scrollTop)) > 20, 'kart parmakla kaydırılır'); }
else notes.push('kart kaydırma sınanmadı: içerik karta sığıyor');
await page.locator('[data-light="uyku"]').tap(); await sleep(150);
const l1 = await S(() => ({ light: window.__iss.state.light, flash: window.__iss.state.flashlight }));
await page.locator('[data-act="flash"]').tap(); await sleep(150);
const l2 = await S(() => ({ light: window.__iss.state.light, flash: window.__iss.state.flashlight }));
await page.locator('[data-act="flash"]').tap(); await page.locator('[data-light="genel"]').tap(); await sleep(150);
ok(l1.light === 'uyku' && l2.flash === !l1.flash, 'aydınlatma düğmeleri ve el feneri dokunmayla çalışır', JSON.stringify([l1, l2]));

console.log('Geri tuşu');
let r = await S(() => window.__issBack()); await sleep(300);
ok(r === true && !(await cardOpen()), 'geri: açık kartı kapatır');
r = await S(() => window.__issBack()); await idle();
ok(r === true && (await S(() => window.__iss.state.mode)) === 'exterior', 'geri: iç turdan dış görünüme döner');
r = await S(() => window.__issBack());
ok(r === false, 'geri: dış görünümde kapatacak bir şey yok (uygulama çıkışı sorar)');

console.log('Uzay hemşiresi');
await page.locator('[data-mode="nurse"]').tap(); await idle();
c = await S(() => ({ list: !document.querySelector('.nursebox').hidden && !document.querySelector('.nursebox').classList.contains('closed') }));
ok(c.list, 'görev listesi açılır');
await page.locator('[data-task="kpr"]').tap(); await idle();
c = await S(() => ({ closed: document.querySelector('.nursebox').classList.contains('closed'), title: (document.querySelector('.card h2') || {}).textContent, task: window.__iss.state.task }));
ok(c.task === 'kpr' && (await cardOpen()) && c.closed, 'görev seçilince kart açılır, liste katlanır', JSON.stringify(c));
await page.locator('[data-act="card-close"]').tap(); await sleep(400);
c = await S(() => ({ closed: document.querySelector('.nursebox').classList.contains('closed'), task: window.__iss.state.task }));
ok(!c.closed && !c.task, 'kart kapanınca liste geri açılır, görev sahnesi kapanır');

console.log('Rehberli tur');
await page.locator('[data-act="tour"]').tap(); await idle();
ok(await S(() => !document.querySelector('.tourbar').hidden), 'tur şeridi açılır');
let found = false;
for (let i = 0; i < 6 && !found; i++) { found = await S(() => !!document.querySelector('.tourbar [data-act="tour-card"]')); if (!found) { await page.locator('[data-act="tour-next"]').tap(); await idle(); } }
ok(found && !(await cardOpen()), 'telefon boyutunda kart turda kendiliğinden açılmaz, “Bilgi kartı” düğmesi çıkar');
if (found) {
  await page.locator('[data-act="tour-card"]').tap(); await sleep(500);
  ok(await cardOpen(), '“Bilgi kartı” düğmesi kartı açar');
  r = await S(() => window.__issBack()); await sleep(300);
  ok(r === true && !(await cardOpen()) && (await S(() => window.__iss.ui.state.tour >= 0)), 'geri: kartı kapatır, tur sürer');
}
r = await S(() => window.__issBack()); await sleep(300);
ok(r === true && (await S(() => document.querySelector('.tourbar').hidden)), 'geri: turu bitirir');

console.log('Dikey ekran');
await page.setViewportSize({ width: Math.min(W, H) < 400 ? 360 : 412, height: 760 }); await sleep(900);
c = await S(() => { const vw = window.innerWidth; const over = [...document.querySelectorAll('.topbar button')].filter((b) => getComputedStyle(b).display !== 'none').map((b) => b.getBoundingClientRect()).filter((r) => r.right > vw + 1 || r.left < -1).length; return { over, sw: document.documentElement.scrollWidth, vw, size: window.__iss.size }; });
ok(c.over === 0 && c.sw <= c.vw, 'dikeyde üst çubuk ekrana sığar', JSON.stringify(c));
ok(Math.abs(c.size.w - c.vw) < 2, 'sahne yeni boyuta uyar', JSON.stringify(c.size));
await page.locator('[data-mode="nurse"]').tap(); await idle();
c = await S(() => {
  const r = (q) => document.querySelector(q).getBoundingClientRect();
  const a = r('.left'), b = r('.stick'), stick = document.querySelector('.stick');
  const hit = !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);
  return { hit, stick: !stick.hidden && getComputedStyle(stick).display !== 'none', list: !document.querySelector('.nursebox').classList.contains('closed'), a: [a.top, a.bottom].map(Math.round), b: [b.top, b.bottom].map(Math.round) };
});
ok(c.list && c.stick && !c.hit, 'dikeyde görev listesi çubuğun altında kalmaz', JSON.stringify(c));
await page.locator('[data-act="tour"]').tap(); await idle();
found = false;
for (let i = 0; i < 6 && !found; i++) { found = await S(() => !!document.querySelector('.tourbar [data-act="tour-card"]')); if (!found) { await page.locator('[data-act="tour-next"]').tap(); await idle(); } }
if (found) {
  await page.locator('[data-act="tour-card"]').tap(); await sleep(500);
  c = await S(() => {
    const card = document.querySelector('.card'), r = card.getBoundingClientRect();
    const at = (x, y) => { const e = document.elementFromPoint(x, y); return !!(e && e.closest('.card')); };
    return { open: !card.hidden, mid: at(r.left + r.width / 2, r.top + r.height / 2), low: at(r.left + r.width / 2, r.bottom - 24), x: at(r.right - 24, r.top + 24) };
  });
  ok(c.open && c.mid && c.low && c.x, 'dikeyde tur kartı tur şeridinin üstünde açılır', JSON.stringify(c));
  r = await S(() => window.__issBack()); await sleep(300);
  ok(r === true && !(await cardOpen()) && (await S(() => !document.querySelector('.tourbar').hidden)), 'dikeyde geri: kart kapanır, tur şeridi görünür');
} else notes.push('dikey tur kartı sınanmadı: ilk altı durakta kart yok');
r = await S(() => window.__issBack()); await sleep(300);

ok(errors.length === 0, 'konsol hatası yok', errors.slice(0, 3).join(' | '));
await browser.close();
console.log(fails.length ? `\nBAŞARISIZ — ${fails.length} sorun` : '\nBAŞARILI — sorun yok');
if (notes.length) console.log('Notlar: ' + notes.join('; '));
process.exit(fails.length ? 1 : 0);
