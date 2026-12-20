// Arayüz: üst çubuk, harita, bilgi kartı, işaretçiler, hemşire paneli, rehberli tur, pencereler.
import { MODULES, MOD } from '../world/layout.js';
import { LIGHT_MODES } from '../core/app.js';
import { ICON } from './icons.js';
import { MAP, MAP_VIEW } from './map.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const SEG_LABEL = { usos: 'ABD segmenti (NASA)', esa: 'Avrupa (ESA)', jaxa: 'Japonya (JAXA)', ros: 'Rus segmenti (Roscosmos)', vehicle: 'Mürettebat aracı' };

export function createUI(root, app, data) {
  const cats = data.cats;
  // Ortam: Android uygulaması mı, telefon boyutunda (sıkışık) ekran mı, parmakla mı kullanılıyor?
  const inApp = document.documentElement.classList.contains('in-app');
  const mq = (q) => (window.matchMedia ? window.matchMedia(q) : { matches: false });
  const mqCompact = mq('(max-height: 540px), (max-width: 700px)'), mqCoarse = mq('(pointer: coarse)');
  const st = { card: null, modal: null, tour: -1, mapOpen: !mqCompact.matches, hot: [], hotEls: [], nurseOpen: true, compact: mqCompact.matches, coarse: mqCoarse.matches, muteCard: false, tourCard: null, hinted: {} };
  let nurseOn = false;
  const objName = (id) => (data.objects[id] && data.objects[id].name) || id;
  const modName = (id) => (data.modules[id] && data.modules[id].name) || (MOD[id] && MOD[id].label) || id;

  root.innerHTML = '';
  root.append(h(`
  <div class="ui-wrap">
    <header class="topbar">
      <div class="brand" title="Uluslararası Uzay İstasyonu">
        <div class="brand-mark">UUİ<small>ISS</small></div>
        <div class="brand-text"><b>Uluslararası Uzay İstasyonu</b><span>Astronomi ve Tıp · 3B etkileşimli tur</span></div>
      </div>
      <nav class="modes" aria-label="Görünüm">
        <button data-mode="exterior">${ICON.orbit}<span>Dış Görünüm</span></button>
        <button data-mode="interior">${ICON.door}<span>İç Tur</span></button>
        <button data-mode="nurse" class="nurse">${ICON.cross}<span>Uzay Hemşiresi</span></button>
      </nav>
      <div class="tools">
        <button class="tbtn text" data-act="tour" data-s="Tur" title="Rehberli tur (T)">${ICON.play}<span>Rehberli Tur</span></button>
        <button class="tbtn text" data-act="astro" data-s="Astro·Tıp" title="Astronomi ve tıp arasındaki köprüler">${ICON.star}<span>Astronomi ↔ Tıp</span></button>
        <button class="tbtn text" data-act="facts" data-s="Künye" title="İstasyonun künyesi">${ICON.info}<span>Künye</span></button>
        <button class="tbtn" data-act="markers" data-s="İşaretler" title="İşaretçileri göster / gizle (H)">${ICON.pin}</button>
        <button class="tbtn" data-act="help" data-s="Yardım" title="Yardım ve kısayollar (?)">${ICON.help}</button>
        <button class="tbtn" data-act="fs" data-s="Tam ekran" title="Tam ekran (F)">${ICON.full}</button>
      </div>
    </header>

    <aside class="left">
      <section class="panel mapbox">
        <button class="panel-head" data-act="map-toggle"><span class="eyebrow">İstasyon haritası</span><span class="map-read">Bir modüle tıklayın</span>${ICON.chev}</button>
        <div class="panel-body">
          <svg class="map" viewBox="${MAP_VIEW.join(' ')}" role="img" aria-label="Modül haritası"></svg>
          <div class="map-foot"><span>◀ kıç</span><span class="map-leg"><i>▲</i> zenit <i>▼</i> nadir (Dünya)</span><span>uçuş yönü ▶</span></div>
        </div>
      </section>
      <section class="panel nursebox" hidden>
        <button class="panel-head" data-act="nurse-toggle"><span class="eyebrow teal">Uzay hemşiresi ne yapar?</span>${ICON.chev}</button>
        <div class="panel-body nurse-body"></div>
      </section>
    </aside>

    <aside class="card" hidden></aside>

    <div class="placard"><div class="pl-code"></div><div class="pl-text"><b></b><span></span></div></div>

    <div class="dock">
      <div class="dock-group lights" hidden>
        <span class="dock-label">${ICON.bulb} Aydınlatma</span>
        <div class="seg" role="radiogroup" aria-label="Aydınlatma modu">
          ${Object.values(LIGHT_MODES).map((m) => `<button data-light="${m.key}" role="radio" title="${esc(m.label)}${m.kelvin ? ' · ' + m.kelvin : ''}"><b>${esc(m.label)}</b>${m.kelvin ? `<small>${m.kelvin}</small>` : '<small>ışıklar sönük</small>'}</button>`).join('')}
        </div>
        <button class="chip-btn" data-act="flash" title="El feneri (K)">${ICON.torch}<span>El feneri</span></button>
      </div>
      <div class="dock-group orbit" hidden>
        <span class="dock-label">${ICON.sun} Yörünge</span>
        <div class="seg">
          <button data-phase="day" title="Gündüz tarafı: Türkiye üzerinde sabah"><b>Gündüz</b><small>Türkiye üzeri</small></button>
          <button data-phase="sunrise" title="Yörüngede gün doğumu"><b>Gün doğumu</b><small>günde 16 kez</small></button>
          <button data-phase="night" title="Dünya'nın gölgesi"><b>Gece</b><small>şehir ışıkları</small></button>
        </div>
        <button class="chip-btn" data-act="lapse" title="Bir tam yörüngeyi (≈93 dk) yaklaşık 45 saniyede izleyin">${ICON.fast}<span>Hızlandır ×120</span></button>
        <span class="orbit-read"></span>
      </div>
    </div>

    <div class="stick" hidden aria-hidden="true"><i></i></div>
    <div class="hint"></div>
    <div class="tourbar" hidden></div>
    <div class="hotspots"></div>
    <div class="tooltip" hidden></div>
    <div class="modal" hidden><div class="modal-box" role="dialog" aria-modal="true"><button class="x" data-act="modal-close" aria-label="Kapat">${ICON.close}</button><div class="modal-content"></div></div></div>
    <div class="fade"></div>
  </div>`));

  const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
  const el = {
    wrap: $('.ui-wrap'), card: $('.card'), map: $('.map'), mapRead: $('.map-read'), hot: $('.hotspots'), tip: $('.tooltip'), modal: $('.modal'), modalC: $('.modal-content'),
    fade: $('.fade'), plCode: $('.pl-code'), plB: $('.pl-text b'), plS: $('.pl-text span'), lights: $('.lights'), orbit: $('.orbit'), orbitRead: $('.orbit-read'),
    hint: $('.hint'), tour: $('.tourbar'), nurseBox: $('.nursebox'), nurseBody: $('.nurse-body'), mapBox: $('.mapbox'),
    modes: $('.modes'), tools: $('.tools'), stick: $('.stick'),
  };
  el.wrap.classList.toggle('compact', st.compact); el.wrap.classList.toggle('coarse', st.coarse);
  el.mapBox.classList.toggle('closed', !st.mapOpen); el.wrap.classList.toggle('map-open', st.mapOpen);

  // ───────────────────────── Sıkışık ekran yardımcıları ─────────────────────────
  function setMapOpen(on) { st.mapOpen = on; el.mapBox.classList.toggle('closed', !on); el.wrap.classList.toggle('map-open', on); }
  function setNurseOpen(on) { st.nurseOpen = on; el.nurseBox.classList.toggle('closed', !on); el.wrap.classList.toggle('nurse-list', nurseOn && on); updateShift(); }
  /** Telefon boyutunda kart, görev listesi ve tur şeridi ekranın büyük bölümünü örter: sahnenin ortasını açıkta kalan alana kaydır. */
  function updateShift() {
    if (!st.compact) { app.setViewShift(0, 0); return; }
    const W = app.size.w, H = app.size.h;
    const free = { l: 0, r: W, t: 0, b: H };
    if (!el.card.hidden) { if (el.card.offsetWidth >= W * 0.7) free.b = Math.min(free.b, el.card.offsetTop); else free.r = Math.min(free.r, el.card.offsetLeft); }
    if (st.tour >= 0 && !el.tour.hidden) free.b = Math.min(free.b, el.tour.offsetTop);
    else if (nurseOn && st.nurseOpen && !el.nurseBox.hidden) { const n = el.nurseBox.getBoundingClientRect(); if (n.width < W * 0.7) free.l = Math.max(free.l, n.right); }
    if (free.b < H) free.t = Math.max(el.modes.getBoundingClientRect().bottom, el.tools.getBoundingClientRect().bottom) + 4;
    if (free.r - free.l < 90 || free.b - free.t < 70) { app.setViewShift(0, 0); return; }
    app.setViewShift(W / 2 - (free.l + free.r) / 2, H / 2 - (free.t + free.b) / 2);
  }

  // ───────────────────────── Harita ─────────────────────────
  const NS = 'http://www.w3.org/2000/svg';
  const mapEls = {};
  (function buildMap() {
    const order = [...MODULES].sort((a, b) => (MAP[a.id] && MAP[a.id].r ? 1 : 0) - (MAP[b.id] && MAP[b.id].r ? 1 : 0));
    for (const l of MAP_LINKS()) { const ln = document.createElementNS(NS, 'line'); ln.setAttribute('x1', l[0]); ln.setAttribute('y1', l[1]); ln.setAttribute('x2', l[2]); ln.setAttribute('y2', l[3]); ln.setAttribute('class', 'map-link'); el.map.append(ln); }
    for (const m of order) {
      const p = MAP[m.id]; if (!p) continue;
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', `map-mod seg-${m.group}`); g.dataset.id = m.id; g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      const t = document.createElementNS(NS, 'title'); t.textContent = modName(m.id); g.append(t);
      let s;
      if (p.r) { s = document.createElementNS(NS, 'circle'); s.setAttribute('cx', p.x); s.setAttribute('cy', p.y); s.setAttribute('r', p.r); }
      else { s = document.createElementNS(NS, 'rect'); s.setAttribute('x', p.x - p.w / 2); s.setAttribute('y', p.y - p.h / 2); s.setAttribute('width', p.w); s.setAttribute('height', p.h); s.setAttribute('rx', Math.min(p.w, p.h) * 0.28); }
      g.append(s);
      if (p.tag) { const tx = document.createElementNS(NS, 'text'); tx.setAttribute('x', p.x); tx.setAttribute('y', p.y + 0.62); tx.setAttribute('class', 'map-tag'); tx.textContent = p.tag; g.append(tx); }
      g.addEventListener('click', () => goModule(m.id));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goModule(m.id); } });
      g.addEventListener('pointerenter', () => { el.mapRead.textContent = modName(m.id); });
      g.addEventListener('pointerleave', () => setMapRead());
      el.map.append(g); mapEls[m.id] = g;
    }
  })();
  function MAP_LINKS() {
    const out = [];
    const pairs = [['zvezda', 'zarya'], ['zarya', 'pma1'], ['pma1', 'unity'], ['unity', 'destiny'], ['destiny', 'harmony'], ['harmony', 'pma2'], ['pma2', 'dragon'], ['unity', 'tranquility'], ['unity', 'quest'], ['tranquility', 'leonardo'], ['tranquility', 'beam'], ['tranquility', 'bishop'], ['harmony', 'columbus'], ['harmony', 'kibo'], ['zvezda', 'poisk'], ['zvezda', 'nauka'], ['nauka', 'prichal'], ['zarya', 'rassvet']];
    for (const [a, b] of pairs) {
      const A = MAP[a], B = MAP[b], aw = (A.w || A.r * 2) / 2;
      if (Math.abs(A.y - B.y) < 0.1) out.push([A.x, A.y, B.x, B.y]);
      else if (Math.abs(B.x - A.x) <= aw) out.push([B.x, A.y, B.x, B.y]);
      else out.push([A.x, B.y, B.x, B.y]);
    }
    return out;
  }
  function setMapRead() { el.mapRead.textContent = app.state.mode === 'interior' ? `Buradasınız: ${modName(app.state.module)}` : 'Bir modüle tıklayın'; }
  function markMap() {
    const cur = app.state.mode === 'interior' ? app.state.module : (app.state.extSel && app.state.extSel.type === 'module' ? app.state.extSel.id : null);
    for (const [id, g] of Object.entries(mapEls)) g.classList.toggle('on', id === cur);
    setMapRead();
  }
  function goModule(id) {
    if (app.state.busy) return;
    if (st.tour >= 0) tourStop();
    if (st.compact && st.mapOpen) setMapOpen(false);
    if (app.state.mode === 'exterior') { app.selectExterior('module', id); return; }
    app.goToModule(id).then(() => {}); showModuleCard(id);
  }

  // ───────────────────────── Bilgi kartı ─────────────────────────
  const srcHtml = (list) => !list || !list.length ? '' : `<details class="src"><summary>Kaynaklar (${list.length})</summary><ol>${list.map((s) => `<li>${s.u ? `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>` : esc(s.t)}</li>`).join('')}</ol></details>`;
  const factsHtml = (facts) => !facts || !facts.length ? '' : `<ul class="facts">${facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`;
  const block = (cls, title, text) => !text ? '' : `<div class="block ${cls}"><div class="block-h">${title}</div><p>${esc(text)}</p></div>`;
  function openCard(html, cls = '') {
    el.card.className = `card ${cls}`; el.card.innerHTML = `<button class="x" data-act="card-close" aria-label="Kapat">${ICON.close}</button>${html}`;
    el.card.hidden = false; el.card.scrollTop = 0; el.wrap.classList.add('has-card');
    if (st.compact && nurseOn && st.nurseOpen) setNurseOpen(false); else updateShift();
  }
  function closeCard(silent) {
    el.card.hidden = true; st.card = null; el.wrap.classList.remove('has-card');
    if (st.compact && nurseOn && !st.nurseOpen && st.tour < 0) setNurseOpen(true); else updateShift();
    if (!silent) app.clearSelection();
  }
  /** Kartı kullanıcı kapattığında: görev sahnesi de kapanır (sıkışık ekranda tur sürerken açılan görev kartı hariç). */
  function dismissCard() {
    // Sıkışık turda görev durağı: görev kartı kapanınca sahne sürer; araya açılmış bir nesne kartı ise seçimiyle birlikte kapanır
    const taskStop = st.tour >= 0 && !!st.tourCard && st.tourCard.type === 'task';
    const isTaskCard = !!(st.card && st.card.type === 'task');
    closeCard(taskStop && isTaskCard);
    if (app.state.task && !taskStop) app.showTask(null);
  }

  function showObjectCard(id) {
    const d = data.objects[id];
    const o = app.int.objects.get(id);
    const modId = (o && o.module) || (d && d.module);
    st.card = { type: 'object', id };
    if (!d) { openCard(`<div class="chips"><span class="chip">Nesne</span></div><h2>${esc(id)}</h2><p class="lead">Bu nesnenin bilgi kartı hazırlanıyor.</p>`); return; }
    const c = cats[d.cat] || { label: 'Nesne', color: '#cbd5e1' };
    const list = modId && app.int.modules.get(modId) ? app.int.modules.get(modId).objects : [];
    const i = list.indexOf(id);
    openCard(`
      <div class="chips"><span class="chip cat" style="--c:${c.color}">${esc(c.label)}</span>${d.code ? `<span class="chip code">${esc(d.code)}</span>` : ''}<button class="chip link" data-mod="${esc(modId)}">${esc(modName(modId))}</button></div>
      <h2>${esc(d.name)}</h2>
      ${d.en ? `<div class="en">${esc(d.en)}</div>` : ''}
      <p class="lead">${esc(d.lead)}</p>
      ${factsHtml(d.facts)}
      ${block('how', 'Nasıl çalışır?', d.how)}
      ${block('nurse', `${ICON.cross} Hemşire gözüyle`, d.nurse)}
      ${block('dyk', `${ICON.star} Biliyor muydunuz?`, d.didYouKnow)}
      ${srcHtml(d.sources)}
      ${list.length > 1 ? `<div class="card-nav"><button data-act="obj-prev">${ICON.left}<span>Önceki</span></button><span>${i + 1} / ${list.length}</span><button data-act="obj-next"><span>Sonraki</span>${ICON.right}</button></div>` : ''}`, 'obj');
  }
  function showModuleCard(id, ext = false) {
    const d = data.modules[id] || {}; const m = MOD[id];
    st.card = { type: 'module', id };
    const objs = (app.int.modules.get(id) || { objects: [] }).objects.filter((o) => data.objects[o]);
    openCard(`
      <div class="chips"><span class="chip cat" style="--c:var(--amber)">Modül</span><span class="chip code">${esc(m.code)}</span><span class="chip">${esc(SEG_LABEL[m.group] || '')}</span></div>
      <h2>${esc(d.name || m.label)}</h2>
      ${d.en ? `<div class="en">${esc(d.en)}</div>` : ''}
      ${d.meta ? `<dl class="meta">${d.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <p class="lead">${esc(d.lead || 'Bu modülün bilgi kartı hazırlanıyor.')}</p>
      ${factsHtml(d.facts)}
      ${block('nurse', `${ICON.cross} Hemşire gözüyle`, d.nurse)}
      ${block('dyk', `${ICON.star} Biliyor muydunuz?`, d.didYouKnow)}
      ${ext ? `<div class="cta"><button class="primary" data-enter="${esc(id)}">${ICON.door}<span>İçeri gir</span></button></div>` : ''}
      ${objs.length ? `<div class="inmod"><div class="block-h">Bu modülde (${objs.length})</div><div class="objlist">${objs.map((o) => `<button data-obj="${esc(o)}"><i style="--c:${(cats[data.objects[o].cat] || {}).color || '#ccc'}"></i>${esc(objName(o))}</button>`).join('')}</div></div>` : ''}
      ${srcHtml(d.sources)}`, 'mod');
  }
  function showPartCard(id) {
    const d = data.parts[id] || {};
    st.card = { type: 'part', id };
    openCard(`
      <div class="chips"><span class="chip cat" style="--c:var(--amber)">Dış yapı</span></div>
      <h2>${esc(d.name || id)}</h2>
      ${d.en ? `<div class="en">${esc(d.en)}</div>` : ''}
      <p class="lead">${esc(d.lead || '')}</p>
      ${factsHtml(d.facts)}
      ${block('nurse', `${ICON.cross} Sağlık bağlantısı`, d.nurse)}
      ${block('dyk', `${ICON.star} Biliyor muydunuz?`, d.didYouKnow)}
      ${srcHtml(d.sources)}`, 'part');
  }
  function showTaskCard(id) {
    const t = (data.nurse.tasks || []).find((x) => x.id === id); if (!t) return;
    st.card = { type: 'task', id };
    const list = data.nurse.tasks, i = list.indexOf(t);
    openCard(`
      <div class="chips"><span class="chip cat" style="--c:var(--teal)">${esc(t.group || 'Hemşirelik')}</span>${t.where && t.where.module ? `<button class="chip link" data-mod="${esc(t.where.module)}">${esc(modName(t.where.module))}</button>` : ''}</div>
      <h2>${esc(t.title)}</h2>
      <p class="lead">${esc(t.lead)}</p>
      ${t.steps && t.steps.length ? `<div class="block steps"><div class="block-h">Uygulama adımları</div><ol>${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>` : ''}
      ${t.compare && t.compare.length ? `<div class="block cmp"><div class="cmp-h"><span>Yeryüzünde</span><span>Yörüngede</span></div>${t.compare.map(([a, b]) => `<div class="cmp-r"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>` : ''}
      ${block('how', 'Kanıt ne diyor?', t.evidence)}
      ${block('dyk', `${ICON.star} Sunum notu`, t.note)}
      ${t.where && t.where.object && data.objects[t.where.object] ? `<div class="cta"><button data-obj="${esc(t.where.object)}">${ICON.pin}<span>${esc(objName(t.where.object))} kartını aç</span></button></div>` : ''}
      ${srcHtml(t.sources)}
      <div class="card-nav"><button data-act="task-prev">${ICON.left}<span>Önceki görev</span></button><span>${i + 1} / ${list.length}</span><button data-act="task-next"><span>Sonraki görev</span>${ICON.right}</button></div>`, 'task');
    for (const b of $$('.nurse-task')) b.classList.toggle('on', b.dataset.task === id);
  }

  // ───────────────────────── Hemşire paneli ─────────────────────────
  function buildNurse() {
    const n = data.nurse || {}; const tasks = n.tasks || [];
    const groups = [];
    for (const t of tasks) { let g = groups.find((x) => x.name === t.group); if (!g) groups.push(g = { name: t.group, items: [] }); g.items.push(t); }
    el.nurseBody.innerHTML = `
      ${n.intro ? `<p class="nurse-intro">${esc(n.intro)}</p>` : ''}
      <button class="nurse-about" data-act="nurse-about">${ICON.info}<span>Uzay hemşireliği: tarihçe ve bugün</span></button>
      ${groups.map((g) => `<div class="nurse-group"><div class="ng-h">${esc(g.name)}</div>${g.items.map((t) => `<button class="nurse-task" data-task="${esc(t.id)}"><b>${esc(t.title)}</b><small>${esc(t.short || '')}</small></button>`).join('')}</div>`).join('')}`;
  }
  function setNurse(on) {
    nurseOn = on; st.nurse = on;
    el.wrap.classList.toggle('nurse-on', on);
    el.nurseBox.hidden = !on;
    // görev listesine yer açmak için harita katlanır; moddan çıkınca eski hâline döner
    if (on) { st.mapWasOpen = st.mapOpen; st.mapOpen = false; } else if (st.mapWasOpen !== undefined) { st.mapOpen = st.mapWasOpen && !st.compact; st.mapWasOpen = undefined; }
    setMapOpen(st.mapOpen);
    st.nurseOpen = !(st.compact && st.card); el.nurseBox.classList.toggle('closed', !st.nurseOpen); el.wrap.classList.toggle('nurse-list', on && st.nurseOpen);
    app.setNurse(on);
    markModes();
    if (!on && st.card && st.card.type === 'task') closeCard(true);
    updateShift();
  }
  function showAbout() {
    const n = data.nurse || {}; const a = n.about || {};
    openModal(`<div class="eyebrow teal">Uzay hemşireliği</div><h2>${esc(a.title || 'Uzay hemşireliği')}</h2>
      ${(a.sections || []).map((s) => `<h3>${esc(s.h)}</h3>${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join('')}${s.list ? `<ul class="facts">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`).join('')}
      ${srcHtml(a.sources)}`);
  }

  // ───────────────────────── Pencereler ─────────────────────────
  function openModal(html, cls = '') { el.modalC.innerHTML = html; el.modal.className = `modal ${cls}`; el.modal.hidden = false; st.modal = true; el.modalC.scrollTop = 0; }
  function closeModal() { el.modal.hidden = true; st.modal = null; }
  function showFacts() {
    const f = data.facts || {};
    openModal(`<div class="eyebrow">İstasyonun künyesi</div><h2>${esc(f.title || 'Uluslararası Uzay İstasyonu')}</h2>
      ${f.lead ? `<p class="lead">${esc(f.lead)}</p>` : ''}
      <div class="statgrid">${(f.stats || []).map((s) => `<div class="stat"><b>${esc(s.v)}</b><span>${esc(s.k)}</span>${s.n ? `<small>${esc(s.n)}</small>` : ''}</div>`).join('')}</div>
      ${(f.sections || []).map((s) => `<h3>${esc(s.h)}</h3>${(s.p || []).map((p) => `<p>${esc(p)}</p>`).join('')}${s.list ? `<ul class="facts">${s.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`).join('')}
      ${srcHtml(f.sources)}
      <p class="fine">${esc(f.note || '')}</p>
      <div class="cta"><button data-act="sources">${ICON.info}<span>Tüm kaynakça</span></button></div>`, 'wide');
  }
  function showAstro() {
    const a = data.astromed || {};
    openModal(`<div class="eyebrow">Astronomi ↔ Tıp</div><h2>${esc(a.title || 'Gökyüzünden hasta başına')}</h2>
      ${a.lead ? `<p class="lead">${esc(a.lead)}</p>` : ''}
      <div class="bridge">${(a.items || []).map((it, i) => `<article><div class="br-n">${String(i + 1).padStart(2, '0')}</div><div><h3>${esc(it.h)}</h3><div class="br-pair"><span>${ICON.star}${esc(it.astro)}</span><span>${ICON.cross}${esc(it.med)}</span></div><p>${esc(it.p)}</p>${it.go ? `<button class="mini" data-go='${esc(JSON.stringify(it.go))}'>${ICON.pin}<span>${esc(it.goLabel || 'İstasyonda göster')}</span></button>` : ''}${srcHtml(it.sources)}</div></article>`).join('')}</div>`, 'wide');
  }
  function showSources() {
    const seen = new Map();
    const add = (list, where) => { for (const s of list || []) { const k = s.u || s.t; if (!seen.has(k)) seen.set(k, { ...s, where: [] }); if (where && seen.get(k).where.length < 3 && !seen.get(k).where.includes(where)) seen.get(k).where.push(where); } };
    for (const [id, d] of Object.entries(data.modules)) add(d.sources, d.name);
    for (const [id, d] of Object.entries(data.objects)) add(d.sources, d.name);
    for (const [id, d] of Object.entries(data.parts)) add(d.sources, d.name);
    for (const t of data.nurse.tasks || []) add(t.sources, t.title);
    add((data.nurse.about || {}).sources, 'Uzay hemşireliği'); add((data.facts || {}).sources, 'Künye');
    for (const it of (data.astromed || {}).items || []) add(it.sources, it.h);
    const list = [...seen.values()].sort((a, b) => a.t.localeCompare(b.t, 'tr'));
    openModal(`<div class="eyebrow">Kaynakça</div><h2>Bu çalışmada kullanılan kaynaklar (${list.length})</h2>
      <p class="lead">${esc((data.about || {}).sourcesNote || '')}</p>
      <ol class="biblio">${list.map((s) => `<li>${s.u ? `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>` : esc(s.t)}<small>${esc(s.where.join(' · '))}</small></li>`).join('')}</ol>
      <p class="fine">${esc((data.about || {}).credits || '')}</p>`, 'wide');
  }
  function showHelp() {
    if (st.coarse) return openModal(`<div class="eyebrow">Yardım</div><h2>Nasıl kullanılır?</h2>
      <div class="help">
        <div><h3>Dış görünüm</h3><ul class="facts"><li>Tek parmakla sürükleyerek istasyonun çevresinde dönün; iki parmağınızı açıp kapatarak yaklaşıp uzaklaşın.</li><li>Bir modüle ya da etikete dokunun; kartındaki <b>İçeri gir</b> düğmesiyle içine girin.</li><li>Alttaki düğmelerle gündüz, gün doğumu ve gece arasında geçin.</li></ul></div>
        <div><h3>İç tur</h3><ul class="facts"><li>Tek parmakla sürükleyerek çevrenize bakın.</li><li>Sol alttaki <b>çubuğu</b> iterek o yöne süzülün; iki parmağınızı açıp kapatarak da ileri-geri gidebilirsiniz.</li><li>Nesnelere ya da renkli işaretçilere dokunun: bilgi kartı açılır.</li><li>Kapak işaretçilerine (ok) ya da haritaya dokunarak modül değiştirin.</li><li>Alttaki düğmelerle aydınlatmayı değiştirin, el fenerini açın.</li></ul></div>
        <div><h3>Üst çubuk</h3><ul class="facts"><li><b>Tur:</b> rehberli tur; ok düğmeleriyle durak değiştirin.</li><li><b>Astro·Tıp:</b> astronomi ile tıp arasındaki köprüler.</li><li><b>Künye:</b> istasyonun sayılarla özeti.</li><li><b>İşaretler:</b> işaretçileri gösterir ya da gizler.</li>${inApp ? '<li>Telefonun <b>geri</b> tuşu açık kartı, pencereyi ya da turu kapatır; dış görünümde iki kez basınca uygulamadan çıkılır.</li>' : ''}</ul></div>
      </div>
      <p class="fine">${esc((data.about || {}).disclaimer || '')}</p>
      <div class="cta"><button data-act="sources">${ICON.info}<span>Kaynakça</span></button></div>`, 'wide');
    openModal(`<div class="eyebrow">Yardım</div><h2>Nasıl kullanılır?</h2>
      <div class="help">
        <div><h3>Dış görünüm</h3><ul class="facts"><li>Sürükleyerek istasyonun çevresinde dönün, tekerlekle yaklaşın.</li><li>Bir modüle ya da etikete tıklayın; kartındaki <b>İçeri gir</b> düğmesiyle içine girin.</li><li>Alttaki <b>Yörünge</b> düğmeleriyle gündüz, gün doğumu ve gece arasında geçin.</li></ul></div>
        <div><h3>İç tur</h3><ul class="facts"><li>Sürükleyerek çevrenize bakın; tekerlek ya da <kbd>W</kbd> <kbd>S</kbd> ile ileri-geri süzülün.</li><li><kbd>A</kbd> <kbd>D</kbd> yana, <kbd>Q</kbd> <kbd>E</kbd> aşağı-yukarı; <kbd>Shift</kbd> hızlandırır.</li><li>Nesnelere ya da renkli işaretçilere tıklayın: bilgi kartı açılır.</li><li>Kapak işaretçilerine (ok) ya da haritaya tıklayarak modül değiştirin.</li></ul></div>
        <div><h3>Kısayollar</h3><ul class="keys"><li><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd><span>Dış görünüm · İç tur · Uzay hemşiresi</span></li><li><kbd>L</kbd><span>Aydınlatma modunu değiştir</span></li><li><kbd>K</kbd><span>El feneri</span></li><li><kbd>H</kbd><span>İşaretçileri göster / gizle</span></li><li><kbd>T</kbd><span>Rehberli turu başlat / bitir</span></li><li><kbd>→</kbd> <kbd>←</kbd><span>Turda sonraki / önceki durak (sunum kumandası da çalışır)</span></li><li><kbd>F</kbd><span>Tam ekran</span></li><li><kbd>Esc</kbd><span>Kartı ya da pencereyi kapat</span></li></ul></div>
      </div>
      <p class="fine">${esc((data.about || {}).disclaimer || '')}</p>
      <div class="cta"><button data-act="sources">${ICON.info}<span>Kaynakça</span></button></div>`, 'wide');
  }

  // ───────────────────────── Rehberli tur ─────────────────────────
  const steps = data.tour || [];
  let tourBusy = false;
  async function tourGo(i) {
    if (!steps.length || tourBusy) return;
    i = Math.max(0, Math.min(steps.length - 1, i));
    st.tour = i; const s = steps[i]; const g = s.go || {};
    // Telefon boyutunda kart tur şeridiyle birlikte sahneyi kapatır: otomatik açılmaz, şeritteki düğmeyle açılır
    const cardOf = g.task ? { type: 'task', id: g.task } : g.object ? { type: 'object', id: g.object } : g.part ? { type: g.partType || 'part', id: g.part } : (g.module && g.card) ? { type: 'module', id: g.module } : null;
    st.tourCard = st.compact ? cardOf : null;
    if (st.compact && st.card) closeCard(true);
    el.wrap.classList.add('tour-on');
    el.tour.hidden = false;
    el.tour.innerHTML = `<button class="tb-nav" data-act="tour-prev" ${i === 0 ? 'disabled' : ''} aria-label="Önceki durak">${ICON.left}</button>
      <div class="tb-main"><div class="tb-top"><span class="tb-count">${String(i + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}</span><span class="tb-kicker">${esc(s.kicker || 'Rehberli tur')}</span>${st.tourCard ? `<button class="tb-card" data-act="tour-card">${ICON.info}<span>Bilgi kartı</span></button>` : ''}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><div class="tb-prog"><i style="width:${((i + 1) / steps.length) * 100}%"></i></div></div>
      <button class="tb-nav" data-act="tour-next" ${i === steps.length - 1 ? 'disabled' : ''} aria-label="Sonraki durak">${ICON.right}</button>
      <button class="tb-x" data-act="tour-stop" title="Turu bitir (Esc)">${ICON.close}</button>`;
    tourBusy = true; st.muteCard = st.compact;
    updateShift();
    try {
      closeModal();
      if (!g.task && app.state.task) app.showTask(null);   // önceki görevin figürlerini ve ışığını bırak
      if (g.nurse !== undefined && g.nurse !== nurseOn) setNurse(g.nurse);
      if (g.light) app.setLight(g.light);
      if (g.rate !== undefined) app.setOrbitRate(g.rate); else if (app.state.orbitRate !== 1) app.setOrbitRate(1);
      if (g.phase) app.setPhase(g.phase);
      if (g.mode === 'exterior') {
        if (st.card) closeCard(true);
        await app.setMode('exterior');
        if (g.ext) app.rigExt.flyTo({ ...g.ext, target: g.ext.target ? new app.kit.THREE.Vector3(...g.ext.target) : undefined }, 1.6);
        if (g.part) { app.selectExterior(g.partType || 'part', g.part, { fly: false }); }
        else app.clearSelection();
      } else if (g.task) { await app.showTask(g.task); if (!st.compact) showTaskCard(g.task); }
      else if (g.object) { await app.select(g.object); }
      else if (g.module) {
        if (st.card) closeCard(true);
        const v = g.view ? { pos: new app.kit.THREE.Vector3(...g.view.pos), look: new app.kit.THREE.Vector3(...g.view.look) } : undefined;
        if (app.state.mode !== 'interior') await app.setMode('interior', { module: g.module, view: v }); else await app.goToModule(g.module, { view: v });
        if (g.card && !st.compact) showModuleCard(g.module);
      }
    } finally { tourBusy = false; st.muteCard = false; updateShift(); }
  }
  function tourStop() {
    st.tour = -1; st.tourCard = null; el.tour.hidden = true; el.wrap.classList.remove('tour-on'); if (app.state.orbitRate !== 1) app.setOrbitRate(1); syncDock();
    if (st.compact && nurseOn && !st.card && !st.nurseOpen) setNurseOpen(true); else updateShift();
  }
  function openTourCard() {
    const c = st.tourCard; if (!c) return;
    if (c.type === 'task') showTaskCard(c.id); else if (c.type === 'object') showObjectCard(c.id);
    else if (c.type === 'module') showModuleCard(c.id, app.state.mode === 'exterior'); else showPartCard(c.id);
  }

  // ───────────────────────── İşaretçiler ─────────────────────────
  function rebuildHotspots() {
    el.hot.innerHTML = ''; st.hot = app.getHotspots(); st.hotEls = [];
    for (const hs of st.hot) {
      let b;
      if (hs.kind === 'object') {
        const d = data.objects[hs.id] || {}; const c = (cats[d.cat] || {}).color || '#e2e8f0';
        b = h(`<button class="hs obj" style="--c:${c}" data-obj="${esc(hs.id)}"><i></i><span>${esc(d.name || hs.id)}</span></button>`);
      } else if (hs.kind === 'hatch') b = h(`<button class="hs hatch" data-hatch="${esc(hs.id)}"><i>${ICON.arrow}</i><span>${esc(modName(hs.id))}</span></button>`);
      else if (hs.kind === 'module') b = h(`<button class="hs lab" data-xmod="${esc(hs.id)}"><i></i><span>${esc(modName(hs.id))}</span></button>`);
      else b = h(`<button class="hs lab part" data-xpart="${esc(hs.id)}"><i></i><span>${esc((data.parts[hs.id] || {}).name || hs.id)}</span></button>`);
      el.hot.append(b); st.hotEls.push(b);
    }
  }
  const P = {};
  function placeHotspots() {
    if (!app.state.markers) return;
    const inside = app.state.mode === 'interior';
    const W = app.size.w, H = app.size.h;
    const placed = [];
    const items = [];
    for (let i = 0; i < st.hot.length; i++) {
      const hs = st.hot[i], b = st.hotEls[i];
      app.project(hs.pos, P);
      const vis = !P.behind && P.x > -40 && P.x < W + 40 && P.y > 40 && P.y < H + 40 && (!inside || P.dist < (hs.kind === 'hatch' ? 9 : 8));
      items.push({ b, hs, x: P.x, y: P.y, d: P.dist, vis });
    }
    if (!inside) items.sort((a, b) => a.d - b.d);
    for (const it of items) {
      let vis = it.vis;
      if (vis && !inside) { // üst üste binen etiketleri seyrelt
        const w = it.b.offsetWidth || 90, r = { x0: it.x - 8, x1: it.x + w, y0: it.y - 11, y1: it.y + 11 };
        if (placed.some((q) => r.x0 < q.x1 && r.x1 > q.x0 && r.y0 < q.y1 && r.y1 > q.y0)) vis = false; else placed.push(r);
      }
      if (vis && inside && it.hs.kind === 'object') { // aynı yere düşen noktaları yan yana aç (tıklanabilir kalsınlar)
        const gap = st.coarse ? 36 : 24;
        for (let k = 0; k < 6 && placed.some((q) => Math.abs(q.x - it.x) < gap && Math.abs(q.y - it.y) < gap); k++) it.y += gap + 2;
        placed.push({ x: it.x, y: it.y });
      }
      if (vis) {
        it.b.style.transform = `translate3d(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px,0)`;
        if (inside) it.b.style.opacity = it.d < 0.55 ? '0.25' : '';
        if (it.b.hidden) it.b.hidden = false;
        it.b.classList.toggle('sel', it.hs.kind === 'object' && it.hs.id === app.state.selected);
      } else if (!it.b.hidden) it.b.hidden = true;
    }
  }

  // ───────────────────────── Durum çubukları ─────────────────────────
  function markModes() {
    const mode = nurseOn ? 'nurse' : app.state.mode;
    for (const b of $$('.modes button')) b.classList.toggle('on', b.dataset.mode === mode);
    el.wrap.classList.toggle('mode-interior', app.state.mode === 'interior');
    el.wrap.classList.toggle('mode-exterior', app.state.mode === 'exterior');
  }
  function syncDock() {
    const inside = app.state.mode === 'interior';
    el.lights.hidden = !inside; el.orbit.hidden = inside;
    for (const b of $$('[data-light]')) { const on = b.dataset.light === app.state.light; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }
    $('[data-act="flash"]').classList.toggle('on', app.state.flashlight);
    $('[data-act="lapse"]').classList.toggle('on', app.state.orbitRate > 1);
    $('[data-act="markers"]').classList.toggle('on', app.state.markers);
    el.hot.hidden = !app.state.markers;
    el.stick.hidden = !(st.coarse && inside);
    el.wrap.classList.toggle('dark', inside && app.state.light === 'kapali');
  }
  function placard() {
    if (app.state.mode === 'interior') {
      const m = MOD[app.state.module]; const d = data.modules[m.id] || {};
      el.plCode.textContent = m.code; el.plB.textContent = d.name || m.label; el.plS.textContent = d.role || SEG_LABEL[m.group] || '';
    } else { el.plCode.textContent = 'LEO'; el.plB.textContent = 'Alçak Dünya yörüngesi'; el.plS.textContent = '≈ 400 km · ≈ 27.600 km/sa'; }
  }
  const hintText = () => (st.coarse
    ? (app.state.mode === 'interior' ? 'Sürükle: bak · Sol alttaki çubuk: ilerle · Nesneye dokun: bilgi' : 'Sürükle: döndür · İki parmak: yaklaş · Modüle dokun: bilgi')
    : (app.state.mode === 'interior' ? 'Sürükle: bak · Tekerlek / W-S: ilerle · Nesneye tıkla: bilgi' : 'Sürükle: döndür · Tekerlek: yaklaş · Modüle tıkla: bilgi'));
  function hint() {
    el.hint.textContent = hintText();
    // Telefon boyutunda kalıcı ipucuna yer yok: her kipte bir kez, kısa süreli gösterilir
    if (st.compact && st.coarse && app.ready && !st.hinted[app.state.mode]) { st.hinted[app.state.mode] = true; toast(hintText()); }
  }
  let orbitT = 0;
  function orbitRead(dt) {
    orbitT += dt; if (orbitT < 0.25) return; orbitT = 0;
    const o = app.orbitInfo();
    el.orbitRead.textContent = o.sunVisible > 0.6 ? 'Güneş ışığında' : o.sunVisible < 0.1 ? 'Dünya’nın gölgesinde' : 'Alacakaranlık';
    el.orbitRead.classList.toggle('night', o.sunVisible < 0.4);
  }

  // ───────────────────────── Olaylar ─────────────────────────
  async function setModeBtn(mode) {
    if (app.state.busy) return;
    if (st.tour >= 0) tourStop();
    if (mode === 'nurse') {
      if (!nurseOn) setNurse(true);
      if (app.state.mode !== 'interior') { if (st.card) closeCard(true); await app.setMode('interior', { module: 'destiny' }); }
      return;
    }
    if (nurseOn) setNurse(false);
    if (st.card) closeCard(true);
    await app.setMode(mode, mode === 'interior' ? { module: (app.state.extSel && app.state.extSel.type === 'module' && app.state.extSel.id) || app.state.module } : {});
  }
  function fullscreen() {
    try {
      const d = document, r = d.documentElement;
      if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
      else { const p = (r.requestFullscreen || r.webkitRequestFullscreen).call(r); if (p && p.catch) p.catch(() => toast('Tam ekran bu ortamda kullanılamıyor. Tarayıcının kendi tam ekran kısayolunu (F11) deneyin.')); }
    } catch (e) { toast('Tam ekran bu ortamda kullanılamıyor. Tarayıcının kendi tam ekran kısayolunu (F11) deneyin.'); }
  }
  let toastT = 0;
  function toast(msg) { el.hint.textContent = msg; el.hint.classList.add('toast'); clearTimeout(toastT); toastT = setTimeout(() => { el.hint.classList.remove('toast'); el.hint.textContent = hintText(); }, 4200); }

  root.addEventListener('click', (e) => {
    const t = e.target.closest('button, [data-id]'); if (!t || !root.contains(t)) return;
    const ds = t.dataset;
    if (ds.mode) return setModeBtn(ds.mode);
    if (ds.light) { app.setLight(ds.light); return; }
    if (ds.phase) { app.setOrbitRate(1); app.setPhase(ds.phase); return; }
    if (ds.obj) { if (st.modal) closeModal(); return app.select(ds.obj); }
    if (ds.hatch) return goModule(ds.hatch);
    if (ds.xmod) return app.selectExterior('module', ds.xmod);
    if (ds.xpart) return app.selectExterior('part', ds.xpart);
    if (ds.enter) { closeCard(true); return app.setMode('interior', { module: ds.enter }); }
    if (ds.mod) { if (app.state.mode === 'interior') { app.goToModule(ds.mod); showModuleCard(ds.mod); } else app.selectExterior('module', ds.mod); return; }
    if (ds.task) { app.showTask(ds.task); showTaskCard(ds.task); return; }
    if (ds.go) { try { runGo(JSON.parse(ds.go)); } catch (err) { console.error(err); } return; }
    switch (ds.act) {
      case 'card-close': dismissCard(); break;
      case 'modal-close': closeModal(); break;
      case 'obj-prev': app.selectNext(-1); break;
      case 'obj-next': app.selectNext(1); break;
      case 'task-prev': case 'task-next': { const l = data.nurse.tasks, i = l.findIndex((x) => x.id === st.card.id), n = l[(i + (ds.act === 'task-next' ? 1 : -1) + l.length) % l.length]; app.showTask(n.id); showTaskCard(n.id); break; }
      case 'tour': st.tour >= 0 ? tourStop() : tourGo(0); break;
      case 'tour-prev': tourGo(st.tour - 1); break;
      case 'tour-next': tourGo(st.tour + 1); break;
      case 'tour-stop': tourStop(); break;
      case 'tour-card': openTourCard(); break;
      case 'facts': showFacts(); break;
      case 'astro': showAstro(); break;
      case 'sources': showSources(); break;
      case 'help': showHelp(); break;
      case 'fs': fullscreen(); break;
      case 'markers': app.setMarkers(); break;
      case 'flash': app.toggleFlashlight(); break;
      case 'lapse': app.setOrbitRate(app.state.orbitRate > 1 ? 1 : 120); break;
      case 'map-toggle': setMapOpen(!st.mapOpen); break;
      case 'nurse-toggle': setNurseOpen(!st.nurseOpen); break;
      case 'nurse-about': showAbout(); break;
      default: break;
    }
  });
  el.modal.addEventListener('pointerdown', (e) => { if (e.target === el.modal) closeModal(); });
  async function runGo(g) {
    closeModal();
    if (!g.task && app.state.task) app.showTask(null);
    if (g.nurse) { if (!nurseOn) setNurse(true); }
    if (g.light) app.setLight(g.light);
    if (g.phase) app.setPhase(g.phase);
    if (g.task) { await app.showTask(g.task); showTaskCard(g.task); }
    else if (g.object) await app.select(g.object);
    else if (g.part) { if (app.state.mode !== 'exterior') await app.setMode('exterior'); app.selectExterior('part', g.part); }
    else if (g.module) { if (app.state.mode !== 'interior') await app.setMode('interior', { module: g.module }); else await app.goToModule(g.module); showModuleCard(g.module); }
  }

  app.keyFilter = (e) => {
    if (e.key === 'Escape') { if (st.modal) closeModal(); else if (st.card) dismissCard(); else if (st.tour >= 0) tourStop(); return true; }
    if (st.modal) return true;
    if (st.tour >= 0) {
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); tourGo(st.tour + 1); return true; }
      if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); tourGo(st.tour - 1); return true; }
    }
    switch (e.code) {
      case 'Digit1': setModeBtn('exterior'); return true;
      case 'Digit2': setModeBtn('interior'); return true;
      case 'Digit3': setModeBtn('nurse'); return true;
      case 'KeyL': if (app.state.mode === 'interior') app.cycleLight(); return true;
      case 'KeyK': if (app.state.mode === 'interior') app.toggleFlashlight(); return true;
      case 'KeyH': app.setMarkers(); return true;
      case 'KeyT': st.tour >= 0 ? tourStop() : tourGo(0); return true;
      case 'KeyF': fullscreen(); return true;
      default: if (e.key === '?') { showHelp(); return true; } return false;
    }
  };

  app.on('fade', (on, dur) => { el.fade.style.transitionDuration = `${dur}ms`; el.fade.classList.toggle('on', on); });
  app.on('mode', () => { markModes(); syncDock(); placard(); hint(); rebuildHotspots(); markMap(); });
  app.on('module', () => { placard(); rebuildHotspots(); markMap(); });
  app.on('light', () => syncDock());
  app.on('markers', () => syncDock());
  app.on('orbit', () => syncDock());
  app.on('nurse', () => markModes());
  app.on('select', (s) => {
    if (!s) { if (st.card && st.card.type !== 'task') closeCard(true); markMap(); return; }
    if (st.muteCard) { if (st.card) closeCard(true); markMap(); return; }
    if (s.type === 'object') showObjectCard(s.id);
    else if (s.type === 'module') { showModuleCard(s.id, app.state.mode === 'exterior'); markMap(); }
    else showPartCard(s.id);
  });
  app.on('hover', (pick, x, y) => {
    if (!pick) { el.tip.hidden = true; return; }
    el.tip.textContent = pick.type === 'object' ? objName(pick.id) : pick.type === 'module' ? modName(pick.id) : ((data.parts[pick.id] || {}).name || pick.id);
    el.tip.hidden = false; el.tip.style.transform = `translate3d(${x + 14}px,${y + 16}px,0)`;
  });
  app.on('hovermove', (x, y) => { el.tip.style.transform = `translate3d(${x + 14}px,${y + 16}px,0)`; });
  app.on('frame', (dt) => { placeHotspots(); if (app.state.mode === 'exterior') orbitRead(dt); });

  // ───────────────────────── Sanal çubuk (dokunmatik) ─────────────────────────
  (function bindStick() {
    const s = el.stick, knob = s.firstElementChild; let id = null, cx = 0, cy = 0;
    const set = (dx, dy) => {
      const r = s.offsetWidth * 0.34 || 30, d = Math.hypot(dx, dy), k = d > r ? r / d : 1; dx *= k; dy *= k;
      knob.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)`;
      const nx = dx / r, ny = dy / r, dead = 0.18;
      app.setStick(Math.abs(ny) < dead ? 0 : -ny, Math.abs(nx) < dead ? 0 : nx);
    };
    const end = (e) => { if (id === null || (e && e.pointerId !== undefined && e.pointerId !== id)) return; id = null; knob.style.transform = ''; s.classList.remove('on'); app.setStick(0, 0); };
    s.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      id = e.pointerId; const b = s.getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + b.height / 2;
      try { s.setPointerCapture(id); } catch (err) { /* yoksay */ }
      s.classList.add('on'); set(e.clientX - cx, e.clientY - cy); e.preventDefault();
    });
    s.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(e.clientX - cx, e.clientY - cy); });
    s.addEventListener('pointerup', end); s.addEventListener('pointercancel', end); s.addEventListener('lostpointercapture', end);
    s.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('blur', () => end());
    app.on('mode', () => end());
  })();

  // ───────────────────────── Geri tuşu (Android uygulaması) ─────────────────────────
  // true: arayüz bir şeyi kapattı; false: kapatacak bir şey yok (uygulama çıkışı sorar)
  window.__issBack = () => {
    if (st.modal) { closeModal(); return true; }
    if (st.card) { dismissCard(); return true; }
    if (st.tour >= 0) { tourStop(); return true; }
    if (app.state.busy) return true;
    if (nurseOn || app.state.mode !== 'exterior') { setModeBtn('exterior'); return true; }
    return false;
  };

  // ───────────────────────── Ekran boyutu / yönü değişimi ─────────────────────────
  const onMedia = () => {
    st.compact = mqCompact.matches; st.coarse = mqCoarse.matches;
    el.wrap.classList.toggle('compact', st.compact); el.wrap.classList.toggle('coarse', st.coarse);
    if (st.compact && st.mapOpen) setMapOpen(false);
    syncDock(); el.hint.textContent = hintText(); updateShift();
  };
  for (const m of [mqCompact, mqCoarse]) { if (m.addEventListener) m.addEventListener('change', onMedia); else if (m.addListener) m.addListener(onMedia); }
  let shiftRaf = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(shiftRaf); shiftRaf = requestAnimationFrame(updateShift); });

  buildNurse(); markModes(); syncDock(); placard(); hint(); rebuildHotspots(); markMap();
  const firstHint = () => { if (!app.ready) return setTimeout(firstHint, 500); if (st.tour < 0 && !st.modal) hint(); };
  if (st.compact && st.coarse) setTimeout(firstHint, 1200);
  return { tourGo, tourStop, showFacts, showAstro, showHelp, showSources, showModuleCard, showObjectCard, showTaskCard, setNurse, setModeBtn, closeCard, closeModal, state: st };
}
