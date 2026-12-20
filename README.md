# Uluslararası Uzay İstasyonu — etkileşimli 3B tur

Tarayıcıda çalışan, tıklanabilir bir Uluslararası Uzay İstasyonu (ISS) modeli. “Astronomi ve Tıp” sunumu için hazırlandı: istasyonun dışı ve içi gezilir, her donanımın bilgi kartı açılır, aydınlatma modları değiştirilir ve “Uzay hemşiresi” modunda yörüngedeki bakım işleri sahnelerle gösterilir.

## Nasıl açılır?

**Sunumda (internet gerekmez):** `dist/uzay-istasyonu-3b.html` dosyasına çift tıklayın. Tek dosyadır; Chrome, Edge ya da Firefox’un güncel bir sürümü yeterlidir. Dosyayı USB belleğe kopyalayıp başka bir bilgisayarda da açabilirsiniz.

**Android telefonda:** `dist/uzay-istasyonu-3b.apk` dosyasını telefona indirip açın (Android 8.0 ve üstü). Uygulama mağaza dışından geldiği için Android, dosyayı açtığınız uygulamaya (Chrome, Dosyalar, WhatsApp…) “bilinmeyen uygulama yükleme” izni vermenizi ister; Play Protect uyarı gösterirse “Yine de yükle” seçilir. Uygulama hiçbir izin istemez ve internetsiz çalışır. Ayrıntılar: [Android uygulaması](#android-uygulaması-apk).

**Geliştirme için:**

```bash
npm install
npm run serve      # http://127.0.0.1:8765
npm run build      # dist/uzay-istasyonu-3b.html dosyasını yeniden üretir
npm run apk        # dist/uzay-istasyonu-3b.apk dosyasını yeniden üretir (bkz. Android uygulaması)
```

## Neler var?

| Bölüm | İçerik |
| --- | --- |
| Dış görünüm | 21 modül ve 11 dış yapı (güneş panelleri, radyatörler, robot kol, kargo araçları…); gündüz, gün doğumu, gece ve hızlandırılmış yörünge |
| İç tur | 21 modülün içi; 124 tıklanabilir nesne (uyku kabini, tuvalet, mutfak, egzersiz aletleri, tıbbi donanım, deney rafları…) |
| Aydınlatma | Genel, uyanıklık, uyku öncesi ve kapalı modları; el feneri |
| Uzay hemşiresi | 17 bakım görevi: adımlar, “klinikte / ISS’te” karşılaştırması, kanıt özeti ve kaynaklar |
| Rehberli tur | Sunum sırasına göre 18 durak |
| Astronomi ↔ Tıp | Gökbilim olgularını sağlık etkilerine bağlayan 11 köprü |
| Künye ve Kaynakça | İstasyonun temel sayıları ve bütün kartların kaynak listesi |

## Kısayollar

| Tuş | İşlev |
| --- | --- |
| `1` `2` `3` | Dış görünüm · İç tur · Uzay hemşiresi |
| `T` | Rehberli turu başlat / bitir |
| `→` `PageDown` `Boşluk` `Enter` | Turda sonraki durak (sunum kumandası da çalışır) |
| `←` `PageUp` | Turda önceki durak |
| `L` | Aydınlatma modunu değiştir (iç tur) |
| `K` | El feneri (iç tur) |
| `H` | İşaretçileri göster / gizle |
| `F` | Tam ekran |
| `W` `A` `S` `D` `Q` `E` | İçeride süzül (`Shift` hızlandırır) |
| `?` | Yardım |
| `Esc` | Açık pencereyi, kartı ya da turu kapat |

**Dokunmatik ekranda** (telefon ve tablet):

| Hareket | İşlev |
| --- | --- |
| Tek parmakla sürükle | Dışarıda istasyonu döndür · içeride etrafa bak |
| İki parmağı aç / kıstır | Dışarıda yaklaş / uzaklaş · içeride ileri / geri süzül |
| Dokun | Modülü ya da nesneyi seç, bilgi kartını aç |
| Sol alttaki çubuk | İçeride süzül (ileri, geri, sağa, sola) |
| Telefonun geri tuşu ya da hareketi | Açık pencereyi, kartı ya da turu kapat; iç turdan dışarı çık; iki kez art arda: uygulamadan çık |

Telefon boyutundaki ekranlarda harita ve görev listesi katlanır, rehberli turda bilgi kartı tur şeridindeki “Bilgi kartı” düğmesiyle açılır.

## İçerik hakkında

- Metinlerdeki sayı, tarih ve iddialar yayımlanmış kaynaklara dayanır; her kartın altında kaynakları, Yardım penceresinde tüm kaynakça bulunur.
- ISS’te “hemşire” adıyla bir mürettebat görevi yoktur. Bakımı, kısa bir tıbbi eğitim almış Mürettebat Sağlık Görevlileri (CMO), yerdeki uçuş hekimlerinin rehberliğinde verir. “Uzay hemşiresi” modu, hemşirelik bilgisinin bu işlerde neyi karşıladığını ve gelecekte bir uzay hemşiresinin neler üstlenebileceğini gösterir.
- Model sadeleştirilmiştir; ölçekler birebir değildir, donanımın yerleşimi temsilîdir. İçerik eğitim amaçlıdır; klinik ya da operasyonel karar için kullanılmamalıdır.
- Güncel olaylara bağlı bilgiler (mürettebat, araç trafiği, takvim) Aralık 2026 itibarıyla yazılmıştır.

## Proje yapısı

```
index.html, styles.css   sayfa iskeleti ve arayüz stili
src/data/                bütün metinler: modüller, nesneler, hemşirelik görevleri, tur, künye
src/world/               3B dünya: dış görünüm, modül içleri, sahneler, figürler
src/ui/                  kartlar, harita, tur çubuğu, pencereler
src/core/                kamera, ışık ve uygulama durumu
android/                 Android sarmalayıcısı: bildirim, simge ve tema kaynakları, MainActivity.java, sınamalar
tools/                   derleme, yerel sunucu ve denetim betikleri
research/                içerik için derlenen araştırma notları
dist/                    çevrimdışı tek dosyalık sürüm (.html) ve Android paketi (.apk)
```

## Android uygulaması (APK)

`dist/uzay-istasyonu-3b.apk`, çevrimdışı sayfayı yatay ve tam ekran açan küçük bir sarmalayıcıdır (WebView). İzin istemez, internete bağlanmaz; kaynakçadaki bağlantılar telefonun tarayıcısında açılır.

**Kurulum:** dosyayı telefona aktarın (e-posta, Drive, USB…), dokunup açın ve kurulumu onaylayın. Gerekenler: Android 8.0 ya da üstü ve güncel “Android System WebView” (Play Store kendiliğinden günceller).

**Yeniden üretmek için** Gradle ya da Android Studio gerekmez:

```bash
sudo apt-get install aapt zipalign apksigner default-jdk-headless   # Ubuntu / Debian
node tools/build-apk.mjs --setup --new-key   # ilk kez: android.jar ile D8’i indirir, özetlerini denetler, imza anahtarı üretir, derler
npm run apk                        # sonraki derlemeler
```

- Kaynaklar `android/` klasöründedir: `AndroidManifest.xml`, `res/` (simge, tema, metinler) ve tek sınıflık `MainActivity.java`.
- Paket, `ISS_APK_KEYSTORE` (ve `ISS_APK_KEYSTORE_PASS`) ile gösterilen anahtarla imzalanır; tanımlı değilse `~/.config/iss-apk/imza.keystore` kullanılır. Anahtar yoksa derleme durur; yenisi yalnızca `--new-key` ile üretilir (elinizde anahtar varsa önce onu yerine koyun, `--new-key` yazmayın). Betiğin ilk sürümünün araç önbelleğinde bıraktığı anahtar (`~/.cache/iss-apk-toolchain/imza.keystore`, varsa `.parola` dosyasıyla), `ISS_APK_KEYSTORE` tanımlı değilse ve `~/.config/iss-apk/` altında anahtar yoksa ilk derlemede oraya kopyalanır. **Anahtar depoda tutulmaz; anahtar dosyasını ve yanındaki `.parola` dosyasını yedekleyin.** Android bir güncellemeyi ancak aynı anahtarla imzalanmışsa eskisinin üzerine kurar; başka bir anahtarla imzalanan paketi kurmadan önce telefondaki eski uygulamayı kaldırmak gerekir.
- Betik Linux ve macOS’ta çalışır (Windows’ta WSL içinde). Paket, imza ve içerik denetimlerinden geçmeden `dist/` altına yazılmaz.
- Sürüm adı ve sürüm kodu `package.json` içindeki `version` alanından türetilir (1.0.2 → 10002). Android, sürüm kodu daha küçük olan paketi kurulu uygulamanın üzerine kurmaz.
- `android/test/` altındaki sınamalar sarmalayıcıyı Android’in kendi çatı sınıflarıyla (Robolectric; Android 8–16) çalıştırır: açılış, tam ekran, geri tuşu, dış bağlantılar, WebView işleminin çökmesinden kurtulma. Derleme betiği bunları derlemez; çalıştırma notu dosyanın başındadır.

## Denetimler

```bash
node tools/validate-data.mjs   # metinlerin şeması, uzunlukları ve kimlik eşleşmeleri
node tools/smoke.mjs           # uçtan uca tarayıcı testi (yerel sunucu açıkken; yaklaşık 15 dakika)
node tools/touch-test.mjs      # telefon boyutunda dokunmatik test: sürükleme, kıstırma, çubuk, geri tuşu, dikey ekran (yerel sunucu açıkken)
```
