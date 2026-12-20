// Ekran görüntüsü ve duman testi aracı (Playwright + başsız Chromium).
// Kullanım: node tools/shot.mjs <çıktı.png> [--q "mod=tranquility&isik=genel"] [--eval "js"] [--w 1440 --h 810] [--wait 1500] [--pos x,y,z --look x,y,z]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const a = process.argv.slice(2);
const out = a[0] && !a[0].startsWith('--') ? a[0] : 'shot.png';
const opt = (k, d) => { const i = a.indexOf(`--${k}`); return i >= 0 ? a[i + 1] : d; };
const W = +opt('w', 1440), H = +opt('h', 810), wait = +opt('wait', 1200), q = opt('q', ''), ev = opt('eval', ''), port = opt('port', 8765);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: +opt('dpr', 1) });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
page.on('requestfailed', (r) => errors.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`));
const url = opt('url', `http://127.0.0.1:${port}/index.html${q ? '?' + q : ''}`);
const t0 = Date.now();
await page.goto(url, { waitUntil: 'load' });
try { await page.waitForFunction(() => window.__iss && window.__iss.ready === true, null, { timeout: +opt('timeout', 120000) }); }
catch (e) { errors.push('[timeout] sahne hazır olmadı: ' + e.message.split('\n')[0]); }
const loadMs = Date.now() - t0;
if (opt('pos') && opt('look')) {
  const pos = opt('pos').split(',').map(Number), look = opt('look').split(',').map(Number);
  await page.evaluate(([p, l]) => { const T = window.__iss.kit.THREE; window.__iss.rigInt.set(new T.Vector3(...p), new T.Vector3(...l)); }, [pos, look]);
}
if (ev) { try { const r = await page.evaluate(`(async () => { const app = window.__iss; ${ev} })()`); if (r !== undefined) console.log('eval:', JSON.stringify(r)); } catch (e) { errors.push('[eval] ' + e.message); } }
await page.waitForTimeout(wait);
if (a.includes('--noui')) await page.addStyleTag({ content: '#ui{display:none!important}' });
await page.screenshot({ path: out });
const stats = await page.evaluate(() => (window.__iss && window.__iss.stats ? window.__iss.stats() : null)).catch(() => null);
console.log(JSON.stringify({ out, loadMs, stats, errors: errors.slice(0, 25) }, null, 1));
await browser.close();
