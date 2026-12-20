// Tüm içerik verilerini tek nesnede toplar.
import { MODULE_INFO } from './modules.js';
import { PARTS } from './exterior.js';
import { NURSE } from './nurse.js';
import { TOUR } from './tour.js';
import { FACTS, ASTROMED, ABOUT } from './facts.js';
import destiny from './objects/destiny.js';
import harmony from './objects/harmony.js';
import unity from './objects/unity.js';
import tranquility from './objects/tranquility.js';
import cupola from './objects/cupola.js';
import leonardo from './objects/leonardo.js';
import beam from './objects/beam.js';
import bishop from './objects/bishop.js';
import quest from './objects/quest.js';
import pma2 from './objects/pma2.js';
import dragon from './objects/dragon.js';
import columbus from './objects/columbus.js';
import kibo from './objects/kibo.js';
import elm from './objects/elm.js';
import pma1 from './objects/pma1.js';
import zarya from './objects/zarya.js';
import zvezda from './objects/zvezda.js';
import poisk from './objects/poisk.js';
import nauka from './objects/nauka.js';
import prichal from './objects/prichal.js';
import rassvet from './objects/rassvet.js';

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

const byModule = { destiny, harmony, unity, tranquility, cupola, leonardo, beam, bishop, quest, pma2, dragon, columbus, kibo, elm, pma1, zarya, zvezda, poisk, nauka, prichal, rassvet };
const objects = {};
for (const [mod, set] of Object.entries(byModule)) for (const [id, d] of Object.entries(set || {})) objects[id] = { module: mod, ...d };

export const DATA = { cats: CATS, modules: MODULE_INFO, parts: PARTS, objects, nurse: NURSE, tour: TOUR, facts: FACTS, astromed: ASTROMED, about: ABOUT };
