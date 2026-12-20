// Giriş noktası: yazı tiplerini bekler, sahneyi kurar, arayüzü bağlar.
import { App } from './core/app.js';
import { createUI } from './ui/ui.js';
import { loadData } from './data/index.js';

const bar = document.getElementById('ld-bar'), status = document.getElementById('ld-status'), loading = document.getElementById('loading');
const progress = (k, msg) => { bar.style.width = `${Math.round(k * 100)}%`; if (msg) status.textContent = msg; };

function fail(msg, err) {
  if (err) console.error(err);
  status.innerHTML = '';
  const d = document.createElement('div'); d.className = 'ld-err'; d.textContent = msg; status.append(d);
}

async function fonts() {
  if (!document.fonts || !document.fonts.load) return;
  const sample = 'ĞÜŞİÖÇ ğüşıöç ABC 123';
  const want = ['500 16px "Barlow Condensed"', '600 16px "Barlow Condensed"', '700 16px "Barlow Condensed"', '400 16px "IBM Plex Sans"', '500 16px "IBM Plex Sans"', '600 16px "IBM Plex Sans"'];
  await Promise.race([Promise.all(want.map((f) => document.fonts.load(f, sample).catch(() => null))), new Promise((r) => setTimeout(r, 2500))]);
}

async function start() {
  const canvas = document.getElementById('gl');
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return fail('Bu tarayıcıda WebGL (3B grafik) kullanılamıyor. Lütfen güncel bir Chrome, Edge veya Firefox ile açın ve donanım hızlandırmanın açık olduğundan emin olun.');
  progress(0.02, 'Yazı tipleri');
  await fonts();
  const DATA = await loadData();
  const app = new App(canvas, DATA);
  window.__iss = app;
  try { await app.init(progress); }
  catch (e) { return fail('Sahne kurulurken bir hata oluştu. Sayfayı yenilemeyi deneyin.', e); }
  const ui = createUI(document.getElementById('ui'), app, DATA);
  app.ui = ui;
  // Sınama ve doğrudan bağlantı için URL parametreleri: ?mod=tranquility&obj=whc&isik=kapali&hemsire=1
  const q = new URLSearchParams(location.search);
  try {
    if (q.get('isik')) app.setLight(q.get('isik'));
    if (q.get('hemsire')) ui.setNurse(true);
    if (q.get('obj')) await app.select(q.get('obj'));
    else if (q.get('mod')) await app.setMode('interior', { module: q.get('mod'), instant: true });
    if (q.get('gorev')) { await app.showTask(q.get('gorev')); ui.showTaskCard(q.get('gorev')); }
    if (q.get('faz')) app.space.setPhase(parseFloat(q.get('faz')));
  } catch (e) { console.error(e); }
  loading.classList.add('done');
  setTimeout(() => loading.remove(), 900);
  app.ready = true;
}
start();
