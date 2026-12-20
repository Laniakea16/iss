// Tek dosyalık, internetsiz çalışan sürümü üretir: dist/uzay-istasyonu-3b.html
// Kullanım: node tools/build.mjs [--out yol.html]
// Betikler, stil, yazı tipleri ve Dünya dokuları tek HTML dosyasının içine gömülür; dosyaya çift tıklamak yeterlidir.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OUT = resolve(ROOT, arg('--out', 'dist/uzay-istasyonu-3b.html'));
const b64 = async (rel) => (await readFile(resolve(ROOT, rel))).toString('base64');

// 1) JavaScript: bütün modüller (dinamik içe aktarmalar dâhil) tek ES modülünde toplanır
const js = await build({
  entryPoints: [resolve(ROOT, 'src/main.js')],
  bundle: true, format: 'esm', target: 'es2022', minify: true, legalComments: 'none', write: false,
  alias: { three: resolve(ROOT, 'vendor/three.module.min.js') },
  logLevel: 'warning',
});
let code = js.outputFiles[0].text.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');

// 2) Stil: yazı tipleri data: URI olarak gömülür
let css = await readFile(resolve(ROOT, 'styles.css'), 'utf8');
const fontRefs = [...new Set([...css.matchAll(/url\((assets\/fonts\/[^)]+\.woff2)\)/g)].map((m) => m[1]))];
for (const ref of fontRefs) css = css.split(`url(${ref})`).join(`url(data:font/woff2;base64,${await b64(ref)})`);
css = css.replace(/<\/style/gi, '<\\/style');

// 3) Dokular
const assets = {};
for (const name of ['earth_day.jpg', 'earth_night.jpg', 'earth_clouds.jpg']) assets[name] = `data:image/jpeg;base64,${await b64(`assets/${name}`)}`;

// 4) HTML iskeleti: index.html'den türetilir
let html = await readFile(resolve(ROOT, 'index.html'), 'utf8');
const must = (ok, what) => { if (!ok) throw new Error(`index.html beklenen biçimde değil: ${what}`); };
must(html.includes('<link rel="stylesheet" href="styles.css">'), 'stil bağlantısı');
must(/<script type="importmap">[\s\S]*?<\/script>\n?/.test(html), 'importmap');
must(html.includes('<script type="module" src="src/main.js"></script>'), 'ana betik');
html = html
  .replace('<link rel="stylesheet" href="styles.css">', () => `<style>\n${css}\n</style>`)
  .replace(/<script type="importmap">[\s\S]*?<\/script>\n?/, '')
  .replace('<script type="module" src="src/main.js"></script>', () => `<script>globalThis.__ISS_ASSETS = ${JSON.stringify(assets)};</script>\n<script type="module">\n${code}\n</script>`);

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, html);
console.log(`${OUT} — ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB (JS ${(code.length / 1024).toFixed(0)} KB, CSS ${(css.length / 1024).toFixed(0)} KB, ${fontRefs.length} yazı tipi, ${Object.keys(assets).length} doku)`);
