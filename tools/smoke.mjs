// Uçtan uca duman testi (Playwright + başsız Chromium): sunumda kullanılacak her yolu gerçek arayüzden geçirir.
// Dış görünüm etiketleri, haritadan modül gezme, her nesnenin kartı, fareyle nesne seçme, 17 hemşire görevi,
// rehberli turun bütün durakları, pencereler, ışık modları ve Astronomi ↔ Tıp köprü düğmeleri denenir.
// Kullanım: node tools/smoke.mjs [--url http://127.0.0.1:8765/index.html] [--w 1280 --h 720] [--quick] [--only dis,ic,isik,hemsire,pencere,tur,boyut]
// Çıkış kodu: hata varsa 1.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(`--${k}`); return i >= 0 ? a[i + 1] : d; };
const W = +opt('w', 1280), H = +opt('h', 720), quick = a.includes('--quick');
const only = opt('only', '').split(',').filter(Boolean); const run = (k) => !only.length || only.includes(k);
const url = opt('url', 'http://127.0.0.1:8765/index.html');

const fails = [], notes = [];
const T0 = Date.now();
const log = (m) => process.stderr.write(`[${((Date.now() - T0) / 1000).toFixed(0).padStart(4)} sn] ${m}\n`);
const fail = (where, msg) => { fails.push(`${where}: ${msg}`); };
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') { const t = m.text(); if (!/GPU stall|ReadPixels/.test(t)) errors.push(`[${m.type()}] ${t}`); } });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => errors.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`));
page.on('response', (r) => { if (r.status() >= 400) errors.push(`[http ${r.status()}] ${r.url()}`); });

const t0 = Date.now();
await page.goto(url, { waitUntil: 'load' });
try { await page.waitForFunction(() => window.__iss && window.__iss.ready === true, null, { timeout: 120000 }); }
catch { fail('yükleme', 'sahne 120 sn içinde hazır olmadı'); }
const loadMs = Date.now() - t0;

const settle = async (ms = 20000) => {
  try { await page.waitForFunction(() => { const p = window.__iss; return !p.state.busy && (p.state.mode === 'interior' ? !p.rigInt.glide : !p.rigExt.fly); }, null, { timeout: ms }); }
  catch { return false; }
  await page.waitForTimeout(60); return true;
};
const cardTitle = () => page.evaluate(() => { const c = document.querySelector('.card'); if (!c || c.hidden) return null; const h = c.querySelector('h2, h3'); return h ? h.textContent.trim() : ''; });
const key = async (k) => { await page.keyboard.press(k); await page.waitForTimeout(40); };
const errMark = () => errors.length;
const newErrors = (from, where) => { for (const e of errors.slice(from)) fail(where, e); };

const info = await page.evaluate(() => {
  const p = window.__iss;
  return {
    modules: [...p.int.modules.keys()],
    objects: [...p.int.objects.entries()].map(([id, o]) => ({ id, module: o.module, name: (p.data.objects[id] || {}).name })),
    tasks: p.data.nurse.tasks.map((t) => ({ id: t.id, title: t.title, light: t.light || null, module: t.where && t.where.module })),
    tour: p.data.tour.map((s) => s.title),
    labels: p.ext.labels.map((l) => ({ type: l.type, id: l.id })),
    parts: Object.fromEntries(Object.entries(p.data.parts).map(([k, v]) => [k, v.name])),
    modNames: Object.fromEntries(Object.entries(p.data.modules).map(([k, v]) => [k, v.name])),
    buildErrors: (p.int.errors || []).map((e) => `${e.module}: ${e.error && (e.error.message || e.error)}`),
    dataErrors: (p.data.errors || []).map((e) => `${e.module}: ${e.error}`),
    noCard: [...p.int.objects.keys()].filter((id) => !p.data.objects[id]),
    noGeometry: Object.keys(p.data.objects).filter((id) => !p.int.objects.has(id)),
    scenes: [...p.scenes.keys()],
  };
});
for (const k of ['buildErrors', 'dataErrors', 'noCard', 'noGeometry']) for (const e of info[k]) fail(k, e);
newErrors(0, 'yükleme');

log('yüklendi; dış görünüm etiketleri');
// ── 1) Dış görünüm: her etiket (modül + parça) bir kart açmalı ──────────────────────────
if (run('dis')) {
  const m = errMark();
  await key('Digit1'); await settle();
  const targets = [...info.labels.filter((l) => l.type === 'module'), ...Object.keys(info.parts).map((id) => ({ type: 'part', id }))];
  for (const l of targets) {
    log('  etiket ' + l.type + ':' + l.id);
    await page.evaluate(([t, id]) => window.__iss.selectExterior(t, id), [l.type, l.id]);
    await settle(8000);
    const t = await cardTitle();
    const want = l.type === 'module' ? info.modNames[l.id] : info.parts[l.id];
    if (!t) fail('dış etiket', `${l.type}:${l.id} için kart açılmadı`);
    else if (want && t !== want) fail('dış etiket', `${l.type}:${l.id} kart başlığı “${t}”, beklenen “${want}”`);
    else if (!want) fail('dış etiket', `${l.type}:${l.id} için içerik yok`);
  }
  // etiket düğmesine gerçek tıklama
  await page.evaluate(() => window.__iss.clearSelection()); await page.waitForTimeout(500);
  const btn = page.locator('.hs.lab.part:not([hidden])').first();
  if (await btn.count()) { await page.evaluate(() => window.__iss.clearSelection()); await btn.click({ timeout: 5000 }).catch((e) => fail('dış etiket', 'parça etiketine tıklanamadı: ' + e.message.split('\n')[0])); await settle(8000); if (!(await cardTitle())) fail('dış etiket', 'parça etiketine tıklayınca kart açılmadı'); }
  await key('Escape');
  newErrors(m, 'dış görünüm');
}

log('iç tur: modüller ve nesneler');
// ── 2) İç tur: haritadan her modüle git; her nesnenin kartını aç ────────────────────────
const stats = { maxCalls: 0, maxTris: 0, at: '' };
if (run('ic')) {
  const m = errMark();
  await key('Digit2'); await settle();
  if (await page.evaluate(() => window.__iss.state.mode) !== 'interior') fail('iç tur', '2 tuşu iç tura geçirmedi');
  for (const id of info.modules) {
    const m2 = errMark(); log('  modül ' + id);
    const loc = page.locator(`.map-mod[data-id="${id}"]`);
    try { await loc.click({ timeout: 5000 }); } catch (e) { fail('harita', `${id} haritada tıklanamadı: ${e.message.split('\n')[0]}`); await page.evaluate((x) => window.__iss.goToModule(x), id); }
    if (!(await settle(30000))) fail('harita', `${id} modülüne geçiş tamamlanmadı`);
    const cur = await page.evaluate(() => window.__iss.state.module);
    if (cur !== id) fail('harita', `${id} yerine ${cur} modülündeyiz`);
    const t = await cardTitle();
    if (t !== info.modNames[id]) fail('modül kartı', `${id}: başlık “${t}”, beklenen “${info.modNames[id]}”`);
    const objs = info.objects.filter((o) => o.module === id);
    for (const o of objs) {
      await page.evaluate((x) => window.__iss.select(x, { fly: false }), o.id);
      await settle(12000);
      const ct = await cardTitle();
      if (ct !== o.name) fail('nesne kartı', `${o.id}: başlık “${ct}”, beklenen “${o.name}”`);
    }
    // gerçek fare tıklaması: modülün ilk nesnesinin işaretçi düğmesi
    if (objs.length) {
      await key('Escape');
      await page.evaluate((x) => { const p = window.__iss; const e = p.int.modules.get(x).entry; p.rigInt.cancelGlide && p.rigInt.cancelGlide(); p.rigInt.set(e.pos, e.look); }, id);
      await page.waitForTimeout(400);
      const hs = await page.evaluate(() => [...document.querySelectorAll('.hs.obj')].filter((b) => { if (b.hidden || b.offsetParent === null || +getComputedStyle(b).opacity <= 0.5) return false; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + 11, r.top + 11); return !!e && e.closest('.hs') === b; }).map((b) => b.dataset.obj));
      const covered = await page.evaluate(() => [...document.querySelectorAll('.hs.obj')].filter((b) => !b.hidden).map((b) => { const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + 11, r.top + 11); const o = e && e.closest('.hs'); return { id: b.dataset.obj, ok: o === b, by: o ? 'işaretçi:' + (o.dataset.obj || o.dataset.hatch) : 'panel' }; }).filter((x) => !x.ok));
      for (const c of covered) if (c.by.startsWith('işaretçi:')) fail('işaretçi', `${id}: ${c.id} noktası başka bir işaretçinin altında (${c.by})`);
      if (!hs.length) notes.push(`${id}: giriş görünümünde görünür nesne işaretçisi yok`);
      else {
        try { await page.locator(`.hs.obj[data-obj="${hs[0]}"]`).click({ timeout: 4000 }); await settle(12000); const sel = await page.evaluate(() => window.__iss.state.selected); if (sel !== hs[0]) fail('işaretçi', `${id}: ${hs[0]} işaretçisine tıklandı, seçilen ${sel}`); }
        catch (e) { fail('işaretçi', `${id}: ${hs[0]} işaretçisine tıklanamadı (${e.message.split('\n')[0].slice(0, 80)})`); }
      }
    }
    const s = await page.evaluate(() => window.__iss.stats());
    if (s.calls > stats.maxCalls) { stats.maxCalls = s.calls; stats.at = id; }
    stats.maxTris = Math.max(stats.maxTris, s.tris);
    await key('Escape');
    newErrors(m2, `modül ${id}`);
  }
  newErrors(m, 'iç tur');
}

log('ışık modları');
// ── 3) Işık: L dört modu dolaşmalı; K el feneri; H işaretçiler ──────────────────────────
if (run('isik')) {
  const m = errMark();
  const seen = new Set();
  for (let i = 0; i < 4; i++) { await key('KeyL'); await page.waitForTimeout(150); seen.add(await page.evaluate(() => window.__iss.state.light)); }
  if (seen.size !== 4) fail('ışık', `L tuşu 4 mod yerine ${seen.size} mod gösterdi: ${[...seen].join(', ')}`);
  for (const k of ['genel', 'uyanik', 'uyku', 'kapali', 'genel']) {
    const b = page.locator(`[data-light="${k}"]`);
    if (await b.count()) { await b.click({ timeout: 4000 }).catch((e) => fail('ışık', `${k} düğmesine tıklanamadı: ${e.message.split('\n')[0]}`)); await page.waitForTimeout(120); const cur = await page.evaluate(() => window.__iss.state.light); if (cur !== k) fail('ışık', `${k} düğmesi ışığı ${cur} yaptı`); }
    else fail('ışık', `${k} düğmesi yok`);
  }
  const f0 = await page.evaluate(() => window.__iss.state.flashlight); await key('KeyK'); const f1 = await page.evaluate(() => window.__iss.state.flashlight); await key('KeyK');
  if (f0 === f1) fail('ışık', 'K tuşu el fenerini değiştirmedi');
  const k0 = await page.evaluate(() => window.__iss.state.markers); await key('KeyH'); const k1 = await page.evaluate(() => window.__iss.state.markers); await key('KeyH');
  if (k0 === k1) fail('işaretçi', 'H tuşu işaretçileri değiştirmedi');
  newErrors(m, 'ışık');
}

log('hemşire görevleri');
// ── 4) Uzay hemşiresi: listedeki her göreve tıkla; sahne ve kart açılmalı ───────────────
if (run('hemsire')) {
  const m = errMark();
  await key('Digit3'); await settle();
  const n = await page.locator('.nurse-task').count();
  if (n !== info.tasks.length) fail('hemşire', `listede ${n} görev var, veri ${info.tasks.length}`);
  for (const t of info.tasks) {
    const m2 = errMark(); log('  görev ' + t.id);
    const before = await page.evaluate(() => window.__iss.state.light);
    try { await page.locator(`.nurse-task[data-task="${t.id}"]`).click({ timeout: 5000 }); }
    catch (e) { fail('hemşire', `${t.id} düğmesine tıklanamadı: ${e.message.split('\n')[0]}`); continue; }
    if (!(await settle(30000))) fail('hemşire', `${t.id} geçişi tamamlanmadı`);
    const r = await page.evaluate((id) => { const p = window.__iss; const sc = p.scenes.get(id); return { task: p.state.task, vis: sc ? sc.visible : null, others: [...p.scenes.entries()].filter(([k, g]) => k !== id && g.visible).map(([k]) => k), light: p.state.light, mod: p.state.module, figs: sc ? sc.children.length : 0 }; }, t.id);
    if (r.task !== t.id) fail('hemşire', `${t.id}: etkin görev ${r.task}`);
    if (r.vis !== true) fail('hemşire', `${t.id}: sahne görünür değil (${r.vis})`);
    if (r.others.length) fail('hemşire', `${t.id}: başka sahneler de açık: ${r.others.join(', ')}`);
    if (t.module && r.mod !== t.module) fail('hemşire', `${t.id}: ${t.module} yerine ${r.mod} modülünde`);
    if (t.light && r.light !== t.light) fail('hemşire', `${t.id}: ışık ${r.light}, beklenen ${t.light}`);
    const ct = await cardTitle();
    if (ct !== t.title) fail('hemşire', `${t.id}: kart başlığı “${ct}”, beklenen “${t.title}”`);
    if (t.light) { await key('Escape'); await page.waitForTimeout(200); const after = await page.evaluate(() => window.__iss.state.light); if (after !== before) fail('hemşire', `${t.id}: görev kapanınca ışık ${before} yerine ${after}`); }
    newErrors(m2, `görev ${t.id}`);
  }
  // kart içi ileri/geri düğmeleri
  await page.locator('.nurse-task').first().click({ timeout: 5000 }).catch(() => {}); await settle(30000);
  const nx = page.locator('[data-act="task-next"]');
  if (await nx.count()) { await nx.click({ timeout: 4000 }).catch((e) => fail('hemşire', 'sonraki görev düğmesi: ' + e.message.split('\n')[0])); await settle(30000); const ct = await cardTitle(); if (ct !== info.tasks[1].title) fail('hemşire', `sonraki görev düğmesi “${ct}” açtı`); }
  const ab = page.locator('[data-act="nurse-about"]');
  if (await ab.count()) { await ab.first().click({ timeout: 4000 }).catch((e) => fail('hemşire', 'hakkında düğmesi: ' + e.message.split('\n')[0])); await page.waitForTimeout(200); if (await page.evaluate(() => document.querySelector('.modal').hidden)) fail('hemşire', 'hakkında penceresi açılmadı'); await key('Escape'); }
  await key('Escape');
  newErrors(m, 'hemşire');
}

log('pencereler ve köprüler');
// ── 5) Pencereler: künye, astronomi ↔ tıp (her “istasyonda göster” düğmesi), kaynaklar, yardım ──
if (run('pencere')) {
  const m = errMark();
  for (const act of ['facts', 'astro', 'help']) {
    const b = page.locator(`[data-act="${act}"]`).first();
    if (!(await b.count())) { fail('pencere', `${act} düğmesi yok`); continue; }
    try { await b.click({ timeout: 5000 }); } catch (e) { fail('pencere', `${act} düğmesine tıklanamadı: ${e.message.split('\n')[0]}`); continue; }
    await page.waitForTimeout(250);
    const r = await page.evaluate(() => { const md = document.querySelector('.modal'); const c = document.querySelector('.modal-content'); return { hidden: md.hidden, len: c ? c.textContent.length : 0, over: c ? c.scrollWidth - c.clientWidth : 0 }; });
    if (r.hidden || r.len < 200) fail('pencere', `${act}: pencere açılmadı ya da boş (${r.len} karakter)`);
    if (r.over > 4) fail('pencere', `${act}: içerik yatay taşıyor (${r.over} px)`);
    await key('Escape');
    if (!(await page.evaluate(() => document.querySelector('.modal').hidden))) fail('pencere', `${act}: Esc kapatmadı`);
  }
  // kaynakça: yardım penceresindeki düğmeden açılır
  await page.locator('[data-act="help"]').first().click({ timeout: 5000 }).catch(() => {}); await page.waitForTimeout(200);
  const sb = page.locator('.modal [data-act="sources"]');
  if (!(await sb.count())) fail('pencere', 'yardım penceresinde kaynakça düğmesi yok');
  else { await sb.click({ timeout: 5000 }).catch((e) => fail('pencere', 'kaynakça düğmesi: ' + e.message.split('\n')[0])); await page.waitForTimeout(250); const len = await page.evaluate(() => document.querySelector('.modal-content').textContent.length); if (len < 400) fail('pencere', `kaynakça boş görünüyor (${len} karakter)`); }
  await key('Escape');
  const nGo = await (async () => { await page.locator('[data-act="astro"]').first().click({ timeout: 5000 }); await page.waitForTimeout(200); const k = await page.locator('.modal [data-go]').count(); await key('Escape'); return k; })();
  for (let i = 0; i < (quick ? Math.min(3, nGo) : nGo); i++) {
    const m2 = errMark();
    await page.locator('[data-act="astro"]').first().click({ timeout: 5000 }); await page.waitForTimeout(200);
    const b = page.locator('.modal [data-go]').nth(i); const label = (await b.textContent()).trim();
    await b.scrollIntoViewIfNeeded(); await b.click({ timeout: 5000 }).catch((e) => fail('köprü', `${i + 1}. düğme (${label}): ${e.message.split('\n')[0]}`));
    if (!(await settle(30000))) fail('köprü', `${i + 1}. düğme (${label}): geçiş tamamlanmadı`);
    if (!(await page.evaluate(() => document.querySelector('.modal').hidden))) fail('köprü', `${i + 1}. düğme (${label}): pencere kapanmadı`);
    newErrors(m2, `köprü ${i + 1} (${label})`);
    await key('Escape'); await key('Escape');
  }
  newErrors(m, 'pencereler');
}

log('rehberli tur');
// ── 6) Rehberli tur: T ile başlat, sağ okla bütün durakları gez, sol okla geri dön, Esc ile çık ──
if (run('tur')) {
  const m = errMark();
  await key('Digit1'); await settle();
  await key('KeyT');
  for (let i = 0; i < info.tour.length; i++) {
    const m2 = errMark();
    if (!(await settle(40000))) fail('tur', `${i + 1}. durak: geçiş tamamlanmadı`);
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => { const b = document.querySelector('.tourbar'); const h = b && b.querySelector('h3'); const c = b && b.querySelector('.tb-count'); const br = b && b.getBoundingClientRect(); return { hidden: !b || b.hidden, title: h ? h.textContent.trim() : null, count: c ? c.textContent.trim() : null, bottom: br ? br.bottom : 0, top: br ? br.top : 0, vh: innerHeight, vw: innerWidth, right: br ? br.right : 0, left: br ? br.left : 0 }; });
    if (r.hidden) fail('tur', `${i + 1}. durak: tur çubuğu görünmüyor`);
    if (r.title !== info.tour[i]) fail('tur', `${i + 1}. durak: başlık “${r.title}”, beklenen “${info.tour[i]}”`);
    if (r.bottom > r.vh + 1 || r.top < 0 || r.left < 0 || r.right > r.vw + 1) fail('tur', `${i + 1}. durak: tur çubuğu ekrandan taşıyor`);
    newErrors(m2, `tur ${i + 1} (${info.tour[i]})`);
    if (i < info.tour.length - 1) await key('ArrowRight');
  }
  await key('ArrowLeft'); await settle(40000);
  const back = await page.evaluate(() => document.querySelector('.tourbar h3').textContent.trim());
  if (back !== info.tour[info.tour.length - 2]) fail('tur', `sol ok önceki durağa dönmedi (“${back}”)`);
  await key('Escape'); await key('Escape'); await page.waitForTimeout(200);
  const st = await page.evaluate(() => ({ hidden: document.querySelector('.tourbar').hidden, task: window.__iss.state.task, rate: window.__iss.state.orbitRate }));
  if (!st.hidden) fail('tur', 'Esc turu kapatmadı');
  if (st.task) fail('tur', `tur kapanınca görev açık kaldı: ${st.task}`);
  newErrors(m, 'tur');
}

log('pencere boyutları');
// ── 7) Pencere boyutu değişimi: yaygın projeksiyon çözünürlükleri ───────────────────────
if (run('boyut')) {
  const m = errMark();
  for (const [w, h] of [[1024, 768], [1366, 768], [1920, 1080], [W, H]]) {
    await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(350);
    const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, w: innerWidth, h: innerHeight, cw: window.__iss.size.w, ch: window.__iss.size.h }));
    if (r.sw > r.w + 1 || r.sh > r.h + 1) fail('boyut', `${w}×${h}: sayfa taşıyor (${r.sw}×${r.sh})`);
    if (Math.abs(r.cw - r.w) > 2 || Math.abs(r.ch - r.h) > 2) fail('boyut', `${w}×${h}: tuval ${r.cw}×${r.ch}`);
  }
  newErrors(m, 'boyut');
}

await browser.close();
const out = { url, loadMs, modules: info.modules.length, objects: info.objects.length, tasks: info.tasks.length, tour: info.tour.length, labels: info.labels.length, stats, notes, fails };
console.log(JSON.stringify(out, null, 1));
console.log(fails.length ? `BAŞARISIZ — ${fails.length} sorun` : 'BAŞARILI — sorun yok');
process.exit(fails.length ? 1 : 0);
