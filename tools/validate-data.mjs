// İçerik denetimi: şema, uzunluk sınırları, kaynaklar ve çapraz başvurular (nesne ↔ kart, görev ↔ sahne, tur/köprü hedefleri).
// Kullanım: node tools/validate-data.mjs [--quiet]   → sorun varsa çıkış kodu 1
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadData } from '../src/data/index.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const quiet = process.argv.includes('--quiet');
const errs = [], warns = [];
const E = (where, msg) => errs.push(`${where}: ${msg}`);
const W = (where, msg) => warns.push(`${where}: ${msg}`);
const len = (s) => [...String(s ?? '')].length;
const str = (where, v, max, { req = true } = {}) => {
  if (v === undefined || v === null || v === '') { if (req) E(where, 'boş'); return; }
  if (typeof v !== 'string') return E(where, 'metin değil');
  if (max && len(v) > max) E(where, `${len(v)} karakter (sınır ${max})`);
  if (/\s{2,}|^\s|\s$/.test(v)) W(where, 'fazladan boşluk');
  if (/[A-Za-zçğıöşüÇĞİÖŞÜ0-9]'[a-zçğıöşü]/.test(v)) W(where, 'düz kesme işareti (’ olmalı)');
  if (/undefined|\bTODO\b|lorem/i.test(v)) E(where, 'yer tutucu metin');
};
const sources = (where, list, min = 1) => {
  if (!Array.isArray(list) || list.length < min) return E(where, `en az ${min} kaynak gerekli`);
  list.forEach((s, i) => {
    str(`${where}[${i}].t`, s && s.t, 200);
    if (!s || typeof s.u !== 'string' || !/^https?:\/\/[^\s]+\.[^\s]+$/.test(s.u)) E(`${where}[${i}].u`, `geçersiz adres: ${s && s.u}`);
  });
};

// Geometri tarafındaki kimlikler (kaynak koddan)
const modDir = resolve(ROOT, 'src/world/modules');
const geoObjects = new Map(), geoScenes = new Map();
for (const f of (await readdir(modDir)).filter((x) => x.endsWith('.js'))) {
  const src = await readFile(resolve(modDir, f), 'utf8');
  for (const m of src.matchAll(/ctx\.object\(\s*'([^']+)'/g)) geoObjects.set(m[1], f.replace('.js', ''));
  for (const m of src.matchAll(/ctx\.scene\(\s*'([^']+)'/g)) geoScenes.set(m[1], f.replace('.js', ''));
}

const D = await loadData();
for (const e of D.errors || []) E('veri', String(e));
const CATS = new Set(Object.keys(D.cats || {}));
const LIGHTS = new Set(['genel', 'uyanik', 'uyku', 'kapali']);

// 1) Modül kartları
for (const [id, m] of Object.entries(D.modules)) {
  const w = `modül ${id}`;
  str(`${w}.name`, m.name, 60); str(`${w}.lead`, m.lead, 260);
  if (!Array.isArray(m.facts) || m.facts.length < 2) E(`${w}.facts`, 'en az 2 madde'); else m.facts.forEach((f, i) => str(`${w}.facts[${i}]`, f, 190));
  if (m.nurse !== undefined) str(`${w}.nurse`, m.nurse, 340);
  if (m.didYouKnow !== undefined) str(`${w}.didYouKnow`, m.didYouKnow, 220);
  if (!Array.isArray(m.meta) || !m.meta.every((r) => Array.isArray(r) && r.length === 2)) E(`${w}.meta`, '[etiket, değer] çiftleri olmalı');
  sources(`${w}.sources`, m.sources);
}

// 2) Nesne kartları
for (const [id, o] of Object.entries(D.objects)) {
  const w = `nesne ${id}`;
  str(`${w}.name`, o.name, 60); str(`${w}.lead`, o.lead, 220);
  if (!CATS.has(o.cat)) E(`${w}.cat`, `bilinmeyen kategori: ${o.cat}`);
  if (!Array.isArray(o.facts) || o.facts.length < 2) E(`${w}.facts`, 'en az 2 madde'); else o.facts.forEach((f, i) => str(`${w}.facts[${i}]`, f, 170));
  if (o.how !== undefined) str(`${w}.how`, o.how, 280);
  if (o.nurse !== undefined) str(`${w}.nurse`, o.nurse, 320);
  if (o.didYouKnow !== undefined) str(`${w}.didYouKnow`, o.didYouKnow, 200);
  sources(`${w}.sources`, o.sources);
  if (!geoObjects.has(id)) E(w, 'kart var, 3B nesne yok');
}
for (const [id, f] of geoObjects) if (!D.objects[id]) E(`nesne ${id}`, `3B nesne var (${f}.js), kart yok`);

// 3) Hemşire görevleri
const N = D.nurse || {};
str('hemşire.intro', N.intro, 300);
const taskIds = new Set();
for (const t of N.tasks || []) {
  const w = `görev ${t.id}`; taskIds.add(t.id);
  str(`${w}.title`, t.title, 40); str(`${w}.short`, t.short, 60); str(`${w}.lead`, t.lead, 260); str(`${w}.group`, t.group, 60);
  if (!Array.isArray(t.steps) || t.steps.length < 4 || t.steps.length > 6) E(`${w}.steps`, '4-6 adım olmalı'); else t.steps.forEach((s, i) => str(`${w}.steps[${i}]`, s, 150));
  if (!Array.isArray(t.compare) || t.compare.length < 2 || t.compare.length > 4) E(`${w}.compare`, '2-4 satır olmalı');
  else t.compare.forEach((r, i) => { if (!Array.isArray(r) || r.length !== 2) E(`${w}.compare[${i}]`, 'iki hücre olmalı'); else r.forEach((c, j) => str(`${w}.compare[${i}][${j}]`, c, 110)); });
  str(`${w}.evidence`, t.evidence, 420); if (t.note !== undefined) str(`${w}.note`, t.note, 240);
  sources(`${w}.sources`, t.sources, 2);
  if (t.light !== undefined && !LIGHTS.has(t.light)) E(`${w}.light`, `bilinmeyen ışık modu: ${t.light}`);
  const wh = t.where || {};
  if (!D.modules[wh.module]) E(`${w}.where.module`, `bilinmeyen modül: ${wh.module}`);
  if (wh.object && !D.objects[wh.object]) E(`${w}.where.object`, `bilinmeyen nesne: ${wh.object}`);
  if (!geoScenes.has(t.scene || t.id)) E(w, '3B sahne yok');
  else if (geoScenes.get(t.scene || t.id) !== wh.module) W(w, `sahne ${geoScenes.get(t.scene || t.id)} modülünde, görev ${wh.module} diyor`);
}
for (const [id, f] of geoScenes) if (!taskIds.has(id)) E(`sahne ${id}`, `3B sahne var (${f}.js), görev yok`);
if (N.about) {
  str('hemşire.about.title', N.about.title, 80);
  (N.about.sections || []).forEach((s, i) => { str(`hemşire.about.sections[${i}].h`, s.h, 90); (s.p || []).forEach((p, j) => str(`hemşire.about.sections[${i}].p[${j}]`, p, 520)); (s.list || []).forEach((p, j) => str(`hemşire.about.sections[${i}].list[${j}]`, p, 260)); });
  sources('hemşire.about.sources', N.about.sources, 2);
} else E('hemşire.about', 'yok');

// 4) Hedef denetimi (tur, köprüler)
const goOk = (where, g) => {
  if (!g || typeof g !== 'object') return E(where, 'go yok');
  if (g.task && !taskIds.has(g.task)) E(where, `bilinmeyen görev: ${g.task}`);
  if (g.object && !D.objects[g.object]) E(where, `bilinmeyen nesne: ${g.object}`);
  if (g.module && !D.modules[g.module]) E(where, `bilinmeyen modül: ${g.module}`);
  if (g.part && !(D.parts || {})[g.part]) E(where, `bilinmeyen dış parça: ${g.part}`);
  if (g.light && !LIGHTS.has(g.light)) E(where, `bilinmeyen ışık modu: ${g.light}`);
  if (!g.task && !g.object && !g.module && !g.part && g.mode !== 'exterior') E(where, 'hedef yok');
};
(D.tour || []).forEach((s, i) => { const w = `tur[${i}]`; str(`${w}.title`, s.title, 60); str(`${w}.text`, s.text, 330); str(`${w}.kicker`, s.kicker, 30, { req: false }); goOk(`${w}.go`, s.go); });
if (!(D.tour || []).length) E('tur', 'boş');

// 5) Künye, köprüler, hakkında
const F = D.facts || {};
str('künye.title', F.title, 80); str('künye.lead', F.lead, 420);
if (!Array.isArray(F.stats) || F.stats.length < 8) E('künye.stats', 'en az 8 gösterge'); else F.stats.forEach((s, i) => { str(`künye.stats[${i}].v`, s.v, 24); str(`künye.stats[${i}].k`, s.k, 50); if (s.n !== undefined) str(`künye.stats[${i}].n`, s.n, 110); });
(F.sections || []).forEach((s, i) => { str(`künye.sections[${i}].h`, s.h, 90); (s.p || []).forEach((p, j) => str(`künye.sections[${i}].p[${j}]`, p, 480)); (s.list || []).forEach((p, j) => str(`künye.sections[${i}].list[${j}]`, p, 260)); });
sources('künye.sources', F.sources, 3);
const A = D.astromed || {};
str('köprü.title', A.title, 80); str('köprü.lead', A.lead, 420);
if (!Array.isArray(A.items) || A.items.length < 8) E('köprü.items', 'en az 8 köprü');
(A.items || []).forEach((it, i) => { const w = `köprü[${i}]`; str(`${w}.h`, it.h, 60); str(`${w}.astro`, it.astro, 90); str(`${w}.med`, it.med, 90); str(`${w}.p`, it.p, 520); str(`${w}.goLabel`, it.goLabel, 34); goOk(`${w}.go`, it.go); sources(`${w}.sources`, it.sources); });
const B = D.about || {};
str('hakkında.sourcesNote', B.sourcesNote, 300); str('hakkında.credits', B.credits, 300); str('hakkında.disclaimer', B.disclaimer, 300);

// 6) Dış parçalar
const PARTS = ['truss', 'radiator', 'solar', 'canadarm2', 'ams02', 'kibo-ef', 'soyuz', 'progress', 'cygnus', 'pma3', 'era'];
for (const id of PARTS) {
  const p = (D.parts || {})[id], w = `dış parça ${id}`;
  if (!p) { E(w, 'kart yok'); continue; }
  str(`${w}.name`, p.name, 60); str(`${w}.lead`, p.lead, 220);
  if (!Array.isArray(p.facts) || p.facts.length < 3) E(`${w}.facts`, 'en az 3 madde'); else p.facts.forEach((f, i) => str(`${w}.facts[${i}]`, f, 170));
  if (p.nurse !== undefined) str(`${w}.nurse`, p.nurse, 320);
  if (p.didYouKnow !== undefined) str(`${w}.didYouKnow`, p.didYouKnow, 200);
  sources(`${w}.sources`, p.sources);
}

const count = { modül: Object.keys(D.modules).length, nesne: Object.keys(D.objects).length, görev: taskIds.size, sahne: geoScenes.size, tur: (D.tour || []).length, köprü: (A.items || []).length, dışParça: Object.keys(D.parts || {}).length };
if (!quiet) for (const w of warns) console.log('uyarı  ' + w);
for (const e of errs) console.log('HATA   ' + e);
console.log(`${errs.length} hata, ${warns.length} uyarı — ${Object.entries(count).map(([k, v]) => `${v} ${k}`).join(', ')}`);
process.exit(errs.length ? 1 : 0);
