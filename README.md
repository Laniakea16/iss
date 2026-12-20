# Uluslararası Uzay İstasyonu — etkileşimli 3B tur

Tarayıcıda çalışan, tıklanabilir bir Uluslararası Uzay İstasyonu (ISS) modeli. “Astronomi ve Tıp” sunumu için hazırlandı: istasyonun dışı ve içi gezilir, her donanımın bilgi kartı açılır, aydınlatma modları değiştirilir ve “Uzay hemşiresi” modunda yörüngedeki bakım işleri sahnelerle gösterilir.

## Nasıl açılır?

**Sunumda (internet gerekmez):** `dist/uzay-istasyonu-3b.html` dosyasına çift tıklayın. Tek dosyadır; Chrome, Edge ya da Firefox’un güncel bir sürümü yeterlidir. Dosyayı USB belleğe kopyalayıp başka bir bilgisayarda da açabilirsiniz.

**Geliştirme için:**

```bash
npm install
npm run serve      # http://127.0.0.1:8765
npm run build      # dist/uzay-istasyonu-3b.html dosyasını yeniden üretir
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
tools/                   derleme, yerel sunucu ve denetim betikleri
research/                içerik için derlenen araştırma notları
dist/                    çevrimdışı tek dosyalık sürüm
```

## Denetimler

```bash
node tools/validate-data.mjs   # metinlerin şeması, uzunlukları ve kimlik eşleşmeleri
node tools/smoke.mjs           # uçtan uca tarayıcı testi (yerel sunucu açıkken; yaklaşık 12 dakika)
```
