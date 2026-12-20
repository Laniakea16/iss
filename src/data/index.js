// Tüm içerik verilerini tek nesnede toplar. Her modülün kartları kendi dosyasındadır (src/data/objects/<id>.js):
//   export const module = { ...modül kartı... };   export default { nesneKimliği: { ...nesne kartı... }, ... };
// Bir dosya hatalıysa yalnızca o modülün kartları eksik kalır; sahne yine açılır.
import { MODULE_INFO } from './modules.js';
import { PARTS } from './exterior.js';
import { NURSE } from './nurse.js';
import { TOUR } from './tour.js';
import { FACTS, ASTROMED, ABOUT } from './facts.js';

const LOADERS = {
  destiny: () => import('./objects/destiny.js'),
  harmony: () => import('./objects/harmony.js'),
  unity: () => import('./objects/unity.js'),
  tranquility: () => import('./objects/tranquility.js'),
  cupola: () => import('./objects/cupola.js'),
  leonardo: () => import('./objects/leonardo.js'),
  beam: () => import('./objects/beam.js'),
  bishop: () => import('./objects/bishop.js'),
  quest: () => import('./objects/quest.js'),
  pma2: () => import('./objects/pma2.js'),
  dragon: () => import('./objects/dragon.js'),
  columbus: () => import('./objects/columbus.js'),
  kibo: () => import('./objects/kibo.js'),
  elm: () => import('./objects/elm.js'),
  pma1: () => import('./objects/pma1.js'),
  zarya: () => import('./objects/zarya.js'),
  zvezda: () => import('./objects/zvezda.js'),
  poisk: () => import('./objects/poisk.js'),
  nauka: () => import('./objects/nauka.js'),
  prichal: () => import('./objects/prichal.js'),
  rassvet: () => import('./objects/rassvet.js'),
};

/** Nesne kategorileri (işaretçi renkleri). */
export const CATS = {
  yasam: { label: 'Yaşam', color: '#7cc7ff' },
  saglik: { label: 'Sağlık', color: '#ff7a85' },
  egzersiz: { label: 'Egzersiz', color: '#9be564' },
  bilim: { label: 'Bilim', color: '#c5a3ff' },
  sistem: { label: 'Sistem', color: '#ffd166' },
  guvenlik: { label: 'Güvenlik', color: '#ff9f43' },
  gozlem: { label: 'Gözlem', color: '#5ee0d0' },
};

export async function loadData() {
  const objects = {}, modules = { ...MODULE_INFO }, errors = [];
  await Promise.all(Object.entries(LOADERS).map(async ([mod, load]) => {
    try {
      const m = await load();
      for (const [id, d] of Object.entries(m.default || {})) objects[id] = { module: mod, ...d };
      if (m.module) modules[mod] = { ...(modules[mod] || {}), ...m.module };
    } catch (e) { errors.push({ module: mod, error: String(e && e.message || e) }); console.error(`[veri] ${mod} kartları yüklenemedi:`, e); }
  }));
  return { cats: CATS, modules, parts: PARTS, objects, nurse: NURSE, tour: TOUR, facts: FACTS, astromed: ASTROMED, about: ABOUT, errors };
}
