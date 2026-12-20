// Android paketini (APK) üretir: dist/uzay-istasyonu-3b.apk
// Kullanım: node tools/build-apk.mjs [--setup] [--new-key] [--out yol.apk] [--code 10000]
// Linux ya da macOS'ta çalışır (Windows'ta WSL içinde).
//
// Gradle ve Android Studio gerekmez; paket şu araçlarla doğrudan derlenir:
//   aapt2, zipalign, apksigner  → Ubuntu/Debian: apt-get install aapt zipalign apksigner
//   javac, java, jar, keytool   → JDK 17 ya da üstü
//   android.jar (API 34)        → Maven Central: org.robolectric:android-all (yalnızca derleme için sınıf yolu ve
//                                 sistem kaynak tablosu; Ubuntu'nun aapt2 sürümü daha yeni tabloları okuyamıyor)
//   D8 (R8)                     → Google'ın R8 sürüm deposu (storage.googleapis.com/r8-releases)
// "--setup" son iki dosyayı indirir, SHA-256 özetlerini denetler (ISS_APK_TOOLCHAIN dizinine; varsayılan ~/.cache/iss-apk-toolchain)
// ve ardından derlemeye geçer.
//
// İmza: paket, ISS_APK_KEYSTORE ile gösterilen anahtarla (varsayılan ~/.config/iss-apk/imza.keystore) imzalanır.
// Anahtar yoksa derleme durur; yenisi yalnızca "--new-key" ile üretilir ("--setup" anahtar üretmez). Sessizce
// üretilmez, çünkü farklı bir anahtarla imzalanmış sürüm telefondaki eskisinin üzerine kurulamaz (önce eski uygulamayı
// kaldırmak gerekir). Anahtar depoya KONMAZ; anahtar dosyasını ve yanındaki .parola dosyasını yedekleyin.
import { execFileSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import { createWriteStream, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, chmodSync, copyFileSync, utimesSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));

const APP = {
  minSdk: 26,          // Android 8.0: uyarlanabilir simge ve WebView işlem kurtarma için alt sınır
  targetSdk: 36,       // Android 16 davranışları (kenardan kenara ekran, yeni geri hareketi) kodda karşılanır
  compileSdk: 34, compileName: '14',
  versionName: PKG.version,
  versionCode: +arg('--code', PKG.version.split('.').map(Number).reduce((a, n) => a * 100 + n, 0)),
};
const TOOLCHAIN = resolve(process.env.ISS_APK_TOOLCHAIN || join(homedir(), '.cache', 'iss-apk-toolchain'));
const FILES = {
  androidJar: {
    path: join(TOOLCHAIN, 'android-all-14.jar'),
    // Maven Central'ın Google'daki yansısı; aynı dosya repo1.maven.org/maven2/... altında da bulunur
    url: 'https://maven-central.storage-download.googleapis.com/maven2/org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar',
    sha256: '6be2218c6a53fe3c57bc22ebdc723edcb7270a8a6f187545708aa5c0ed813977',
  },
  r8: {
    path: join(TOOLCHAIN, 'r8lib-8.7.18.jar'),
    url: 'https://storage.googleapis.com/r8-releases/raw/8.7.18/r8lib.jar',
    sha256: '58366f77067207c39a17d469de7b05701d2877212a9c55201bcb0af43e59e903',
  },
};
const OUT = resolve(ROOT, arg('--out', 'dist/uzay-istasyonu-3b.apk'));
const KEY_DIR = join(homedir(), '.config', 'iss-apk');   // kalıcı olmalı: önbellek dizinleri temizlenebilir
const STAGE = join(ROOT, 'build', 'apk');
const EPOCH = new Date('1980-01-01T00:00:00Z');   // zip girdilerinin en erken tarihi

const sha256 = (file) => createHash('sha256').update(readFileSync(file)).digest('hex');
const run = (cmd, args, opts = {}) => {
  try { return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20, ...opts }); }
  catch (e) { throw new Error(`${cmd} başarısız:\n${(e.stderr || '') + (e.stdout || '') || e.message}`); }
};
const has = (cmd) => { try { execFileSync('which', [cmd], { stdio: 'ignore' }); return true; } catch { return false; } };
const walk = (dir, ext, out = []) => { for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) walk(p, ext, out); else if (p.endsWith(ext)) out.push(p); } return out; };

// ───────────────────────── Araçlar ─────────────────────────
async function setup() {
  mkdirSync(TOOLCHAIN, { recursive: true });
  for (const f of Object.values(FILES)) {
    if (existsSync(f.path) && sha256(f.path) === f.sha256) { console.log(`var: ${f.path}`); continue; }
    console.log(`indiriliyor: ${f.url}`);
    let res;
    try { res = await fetch(f.url); }
    catch (e) {
      throw new Error(`indirilemedi: ${f.url}\n  ${(e.cause && e.cause.code) || e.message}\n  Vekil sunucu arkasındaysanız NODE_USE_ENV_PROXY=1 ile çalıştırın`
        + ` ya da dosyayı elle indirip şuraya koyun (SHA-256 denetlenir): ${f.path}`);
    }
    if (!res.ok) throw new Error(`indirilemedi (${res.status}): ${f.url}`);
    await pipeline(Readable.fromWeb(res.body), createWriteStream(f.path + '.part'));
    const sum = sha256(f.path + '.part');
    if (sum !== f.sha256) { rmSync(f.path + '.part'); throw new Error(`SHA-256 uyuşmuyor: ${f.url}\n  beklenen ${f.sha256}\n  gelen    ${sum}`); }
    rmSync(f.path, { force: true }); copyFileSync(f.path + '.part', f.path); rmSync(f.path + '.part');
  }
}
function checkTools() {
  const missing = ['aapt2', 'zipalign', 'apksigner', 'javac', 'java', 'jar', 'keytool'].filter((c) => !has(c));
  if (missing.length) throw new Error(`Eksik araç: ${missing.join(', ')}\n  Ubuntu/Debian: apt-get install -y aapt zipalign apksigner default-jdk-headless`);
  for (const f of Object.values(FILES)) {
    if (!existsSync(f.path)) throw new Error(`Eksik dosya: ${f.path}\n  Önce: node tools/build-apk.mjs --setup${argv.includes('--new-key') ? ' --new-key' : ''}`);
    if (sha256(f.path) !== f.sha256) throw new Error(`SHA-256 uyuşmuyor: ${f.path}`);
  }
}
/** İmza anahtarı: ISS_APK_KEYSTORE (+ ISS_APK_KEYSTORE_PASS) verilmişse o, yoksa ~/.config/iss-apk altındaki anahtar. */
function keystore() {
  const ks = resolve(process.env.ISS_APK_KEYSTORE || join(KEY_DIR, 'imza.keystore'));
  const passFile = ks + '.parola';
  let pass = process.env.ISS_APK_KEYSTORE_PASS;
  // Betiğin ilk sürümü anahtarı araç önbelleğinde tutuyordu: oradaysa kalıcı yerine kopyalanır (aynı imza sürsün)
  const old = join(TOOLCHAIN, 'imza.keystore');
  if (!existsSync(ks) && !process.env.ISS_APK_KEYSTORE && existsSync(old)) {
    mkdirSync(dirname(ks), { recursive: true, mode: 0o700 });
    copyFileSync(old, ks); chmodSync(ks, 0o600);
    if (existsSync(old + '.parola')) { copyFileSync(old + '.parola', passFile); chmodSync(passFile, 0o600); }
    console.log(`İmza anahtarı eski yerinden kopyalandı: ${old} → ${ks}`);
  }
  if (!existsSync(ks)) {
    if (process.env.ISS_APK_KEYSTORE) throw new Error(`İmza anahtarı bulunamadı: ${ks}`);
    if (!argv.includes('--new-key')) {
      throw new Error(`İmza anahtarı yok: ${ks}\n  İlk derlemeyse "--new-key" ekleyin.\n  Telefonda önceki bir sürüm kuruluysa onu imzalayan anahtarı (ve .parola dosyasını) buraya geri koyun`
        + ` ya da ISS_APK_KEYSTORE ile gösterin; yeni anahtarla imzalanan paket eskisinin üzerine kurulamaz.`);
    }
    pass = pass || randomBytes(18).toString('base64url');
    mkdirSync(dirname(ks), { recursive: true, mode: 0o700 });
    run('keytool', ['-genkeypair', '-keystore', ks, '-storetype', 'PKCS12', '-alias', 'iss3b', '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10950',
      '-dname', 'CN=ISS 3B Tur, O=Uzay Istasyonu 3B', '-storepass:env', 'ISS_KS_PASS'], { env: { ...process.env, ISS_KS_PASS: pass } });   // parola komut satırında görünmesin
    writeFileSync(passFile, pass + '\n', { mode: 0o600 }); chmodSync(passFile, 0o600); chmodSync(ks, 0o600);
    console.log(`YENİ imza anahtarı üretildi: ${ks}\n  Bu dosyayı ve ${passFile} dosyasını yedekleyin: sonraki sürümlerin telefondaki uygulamanın üzerine`
      + ` kurulabilmesi için aynı anahtar gerekir.`);
  }
  if (!pass) { if (!existsSync(passFile)) throw new Error(`Anahtar parolası yok: ISS_APK_KEYSTORE_PASS verin ya da ${passFile} dosyasını koyun`); pass = readFileSync(passFile, 'utf8').trim(); }
  return { ks, pass };
}

// ───────────────────────── Derleme ─────────────────────────
function build() {
  checkTools();
  const { ks, pass } = keystore();
  rmSync(STAGE, { recursive: true, force: true });
  for (const d of ['assets/www', 'gen', 'classes', 'dex']) mkdirSync(join(STAGE, d), { recursive: true });

  // 1) Web uygulaması: internetsiz tek dosya → assets/www/index.html
  process.stdout.write(run('node', [join(ROOT, 'tools/build.mjs'), '--out', join(STAGE, 'assets/www/index.html')]));

  // 2) Kaynaklar ve bildirim
  const resZip = join(STAGE, 'res.zip'), base = join(STAGE, 'base.apk');
  run('aapt2', ['compile', '--dir', join(ROOT, 'android/res'), '-o', resZip]);
  run('aapt2', ['link', '-o', base, '-I', FILES.androidJar.path, '--manifest', join(ROOT, 'android/AndroidManifest.xml'), '-A', join(STAGE, 'assets'), '--java', join(STAGE, 'gen'),
    '--min-sdk-version', String(APP.minSdk), '--target-sdk-version', String(APP.targetSdk), '--version-code', String(APP.versionCode), '--version-name', APP.versionName,
    '--compile-sdk-version-code', String(APP.compileSdk), '--compile-sdk-version-name', APP.compileName, resZip]);

  // 3) Java → sınıflar → DEX
  const sources = [...walk(join(ROOT, 'android/java'), '.java'), ...walk(join(STAGE, 'gen'), '.java')];
  run('javac', ['--release', '11', '-Xlint:all,-options,-classfile', '-Werror', '-encoding', 'UTF-8', '-cp', FILES.androidJar.path, '-d', join(STAGE, 'classes'), ...sources]);
  run('java', ['-cp', FILES.r8.path, 'com.android.tools.r8.D8', '--release', '--min-api', String(APP.minSdk), '--lib', FILES.androidJar.path, '--output', join(STAGE, 'dex'), ...walk(join(STAGE, 'classes'), '.class')]);
  // classes.dex, aapt2'nin yazdığı girdilerle aynı sabit tarihi taşısın: aynı kaynaktan hep aynı paket çıksın
  utimesSync(join(STAGE, 'dex', 'classes.dex'), EPOCH, EPOCH);
  run('jar', ['--update', '--file', base, '--no-manifest', '-C', join(STAGE, 'dex'), 'classes.dex'], { env: { ...process.env, TZ: 'UTC' } });

  // 4) Hizalama ve imza
  const aligned = join(STAGE, 'aligned.apk');
  run('zipalign', ['-f', '-p', '4', base, aligned]);
  run('zipalign', ['-c', '4', aligned]);
  const signed = join(STAGE, 'signed.apk');
  run('apksigner', ['sign', '--ks', ks, '--ks-key-alias', 'iss3b', '--ks-pass', 'env:ISS_KS_PASS', '--key-pass', 'env:ISS_KS_PASS', '--min-sdk-version', String(APP.minSdk),
    '--v1-signing-enabled', 'false', '--v2-signing-enabled', 'true', '--v3-signing-enabled', 'true', '--v4-signing-enabled', 'false', '--out', signed, aligned], { env: { ...process.env, ISS_KS_PASS: pass } });

  // 5) Denetim: paket ancak bütün denetimlerden geçerse hedef yola kopyalanır
  const verify = run('apksigner', ['verify', '--verbose', '--print-certs', '--min-sdk-version', String(APP.minSdk), signed]);
  const badging = run('aapt2', ['dump', 'badging', signed]);
  const pick = (re, s) => (s.match(re) || [])[0] || '';
  const arsc = run('zipalign', ['-c', '-v', '4', signed]).split('\n').find((l) => /\sresources\.arsc \(/.test(l)) || '';
  if (!arsc || /compressed/.test(arsc)) throw new Error('resources.arsc sıkıştırılmış ya da bulunamadı: Android 11+ kurulumu reddeder');
  if (!/Verified using v2 scheme \(APK Signature Scheme v2\): true/.test(verify)) throw new Error('v2 imzası doğrulanamadı:\n' + verify);
  if (/uses-permission/.test(badging)) throw new Error('Pakette beklenmeyen izin var:\n' + badging);
  mkdirSync(dirname(OUT), { recursive: true });
  rmSync(OUT, { force: true }); copyFileSync(signed, OUT);
  console.log(pick(/package: .*/, badging));
  console.log(pick(/sdkVersion:.*/, badging), pick(/targetSdkVersion:.*/, badging));
  console.log(pick(/application-label:.*/, badging), '· izin: yok');
  console.log(pick(/Signer #1 certificate SHA-256 digest: .*/, verify));
  console.log(`${OUT} — ${(statSync(OUT).size / 1048576).toFixed(2)} MB · SHA-256 ${sha256(OUT)}`);
}

try {
  if (!argv.includes('--new-key')) keystore();   // anahtar yoksa araçları indirmeden önce, açık bir iletiyle dur
  if (argv.includes('--setup')) await setup();
  build();
} catch (e) {
  console.error(`HATA: ${e.message}`);   // beklenen hatalar (eksik araç, eksik anahtar, başarısız denetim) için yığın izi gereksiz
  process.exit(1);
}
