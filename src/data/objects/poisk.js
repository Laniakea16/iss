// Poisk (MRM-2): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Poisk (MRM-2)',
  en: 'Mini-Research Module 2 — Rus hava kilidi ve kenetlenme noktası',
  meta: [['Kenetlenme', '12 Kasım 2009 · Zvezda’nın zenit portu'], ['Boy × çap', '≈ 4,05 m × 2,55 m'], ['Kütle', '≈ 3,7 ton'], ['Hacim', '≈ 14,8 m³']],
  lead: 'Rus uzay yürüyüşlerinin kapısı. Zvezda’nın tepesindeki bu küçük modülde Orlan giysileri hazırlanır; yürüyüş sırasında modülün basıncı düşürülür.',
  facts: [
    '10 Kasım 2009’da özel donatılmış bir Progress aracıyla fırlatıldı; 12 Kasım’da Zvezda’nın zenit portuna kenetlendi.',
    'İlk adı “Kenetlenme Bölmesi 2” idi; yapısı Pirs’le neredeyse aynıdır. Kasım 2020’den beri Rus bölümünün hava kilidi olarak kullanılıyor; Pirs Temmuz 2021’de ayrıldı.',
    'İki kenetlenme portu ve iki uzay yürüyüşü çıkış kapağı vardır.',
    'Uzay yürüyüşü sırasında modülün basıncı düşürüldüğünden, ona kenetli Soyuz’a geçiş kapanır.',
  ],
  nurse: 'Uzay yürüyüşü, tıbbi açıdan en riskli iş günlerinden biridir; el yaralanmaları bu riskin bilinen bir örneğidir. Hemşire gözüyle hava kilidi, bir “işlem öncesi hazırlık odası” gibidir: kontrol, giysi ve ekip hazır olmadan kapı açılmaz.',
  didYouKnow: 'Poisk adı Rusçada “arama, keşif” anlamına gelir. Modül hava kilidi olarak ilk kez 18 Kasım 2020’deki Rus uzay yürüyüşünde kullanıldı.',
  sources: [
    { t: 'NASA — Poisk Mini-Research Module 2', u: 'https://www.nasa.gov/mission_pages/station/structure/elements/poisk-mini-research-module-2' },
    { t: 'Wikipedia — Poisk (ISS module)', u: 'https://en.wikipedia.org/wiki/Poisk_(ISS_module)' },
    { t: 'collectSPACE (2020) — Poisk ve Pirs, ISS 64 uzay yürüyüşü', u: 'https://www.collectspace.com/news/news-111820a-iss64-spacewalk-poisk-pirs.html' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  orlan: {
    name: 'Orlan uzay giysileri',
    en: 'Orlan-MKS EVA spacesuit · Скафандр «Орлан»',
    cat: 'guvenlik',
    lead: 'Rus uzay yürüyüşü giysisi: sert beyaz gövde ve sırtta hem yaşam destek ünitesi hem giriş kapağı olan tek parça. Giysiye arkadan girilir.',
    facts: [
      'Sırt ünitesi, taşınabilir yaşam destek sisteminin tamamını barındıran büyük bir kapaktır; giysiye bu kapaktan girilir.',
      'Orlan-MKS’nin bağımsız çalışma süresi yaklaşık 7 saattir; kütlesi yaklaşık 110 kg’dır (kaynaklara göre 110–120 kg).',
      'Giysi içindeki çalışma basıncı yaklaşık 40 kPa’dır (5,8 psi): deniz düzeyi basıncının yaklaşık %40’ı.',
      'Mavi ve kırmızı şeritler giyeni ayırt etmeyi kolaylaştırır. Geleneksel olarak mavi şeritlilere çift, kırmızılara tek üretim numarası verilir.',
      'Bir teknik özet, hizmet ömrünü yaklaşık 6 yıl veya 15–20 uzay yürüyüşü olarak verir.',
    ],
    how: 'Sırt kapağı açıkken giyen giysiye süzülür; kapak kapanınca sırt ünitesi (yaşam destek sistemi) giysiyle tek parça olur. Bir kaynağa göre giyinme yaklaşık beş dakika sürer.',
    nurse: 'Basıncı düşük, kapalı bir giysi içinde saatlerce kalmak; susuzluk, ter, ısı ve basınç noktaları demektir. Hemşire gözüyle el yaralanmaları (uzay yürüyüşünde kas-iskelet yaralanmaları en sık elde görülür), cilt bütünlüğü ve sıvı dengesi izlenir.',
    didYouKnow: 'NASA arşivinde, Mir’deki Mir-23 görevinde mavi şeritli (Jerry Linenger) ve kırmızı şeritli (Vasili Tsibliyev) Orlan giysileriyle çekilmiş uzay yürüyüşü fotoğrafları bulunur.',
    sources: [
      { t: 'Wikipedia — Orlan space suit', u: 'https://en.wikipedia.org/wiki/Orlan_space_suit' },
      { t: 'RussianSpaceWeb — Orlan-MKS', u: 'https://www.russianspaceweb.com/orlan_mks.html' },
      { t: 'Space.com — Orlan Overboard: The Suit Behind the Sat', u: 'https://www.space.com/news/cs_060203_suitsat_stats.html' },
    ],
  },
  'poisk-cikis': {
    name: 'Uzay yürüyüşü çıkış kapakları',
    en: 'EVA egress hatches · Люк ВКД',
    cat: 'guvenlik',
    lead: 'Poisk’in iki yan kapağı. Uzay yürüyüşüne çıkanlar buradan dışarı süzülür. Kapaklar yaklaşık 1 m çapındadır ve içeri doğru açılır; modelde kapalıdır.',
    facts: [
      'Poisk’te iki çıkış kapağı vardır; her biri yaklaşık 1 m çapındadır ve içeri doğru açılır.',
      'Bu kapaklar, modülün iki kenetlenme portundan ayrıdır.',
      'Modül Kasım 2020’den beri Rus bölümünün hava kilidi olarak kullanılıyor; öncesinde yalnızca Soyuz ve Progress için bir kenetlenme noktasıydı.',
      'Uzay yürüyüşü sırasında Poisk’in basıncı düşürülür; bu süre boyunca ona kenetli Soyuz’a geçilemez.',
    ],
    nurse: 'Hava kilidi bir geçiş alanıdır: basınç, giysi ve ekip hazır olmadan kapak açılmaz. Hemşire gözüyle bu, ameliyat öncesi “time-out” (cerrahi mola) kontrolüne benzetilebilir: işe başlamadan önce herkes aynı noktada buluşur.',
    sources: [
      { t: 'Wikipedia — Poisk (ISS module)', u: 'https://en.wikipedia.org/wiki/Poisk_(ISS_module)' },
      { t: 'NASA — Poisk Mini-Research Module 2', u: 'https://www.nasa.gov/mission_pages/station/structure/elements/poisk-mini-research-module-2' },
      { t: 'Space.com — Cosmonauts prep space station for module removal on spacewalk out of new airlock', u: 'https://www.space.com/cosmonauts-spacewalk-prepare-module-removal-space-station' },
    ],
  },
  'poisk-pano': {
    name: 'Giysi arayüz ve kumanda paneli',
    en: 'Suit interface and control panel · Пульт скафандров',
    cat: 'sistem',
    lead: 'Orlan giysilerinin hazırlığı için panel: bağlantılar, hortumlar ve basınç göstergeleri. Mürettebat çıkıştan önce giysi basıncını modülde denetler.',
    facts: [
      'NASA fotoğraflarında kozmonotlar, uzay yürüyüşü öncesinde Orlan giysilerinin basınç ölçümünü Poisk içinde yapar.',
      'Orlan-MKS’nin çalışma basıncı yaklaşık 40 kPa olduğundan, giysinin sızdırmazlığı ve basıncı çıkıştan önce kontrol edilir.',
      'Giysiler modülde hazırlanır; uzay yürüyüşlerinde Poisk’in basıncı düşürülür.',
    ],
    nurse: 'Giysi hazırlığı, cerrahi el yıkama ve önlük giyme sürecine benzer: sıra, kontrol ve ekip desteği. Panel, işlem öncesi donanım doğrulamasının uzaydaki karşılığıdır.',
    sources: [
      { t: 'NASA — Expedition 68 uçuş mühendisi Anna Kikina (Orlan giysisi fotoğrafı)', u: 'https://www.nasa.gov/image-article/expedition-68-flight-engineer-anna-kikina-2' },
      { t: 'RussianSpaceWeb — Orlan-MKS', u: 'https://www.russianspaceweb.com/orlan_mks.html' },
      { t: 'Wikipedia — Poisk (ISS module)', u: 'https://en.wikipedia.org/wiki/Poisk_(ISS_module)' },
    ],
  },
  'poisk-liman': {
    name: 'Zenit kenetlenme noktası',
    en: 'Zenith docking port · Стыковочный узел',
    cat: 'sistem',
    lead: 'Poisk’in tepesindeki kapı: Progress ve Soyuz araçlarının kenetlenme yeri. Modelde kapak kapalıdır.',
    facts: [
      'Poisk, Zvezda’nın zenit (Dünya’dan uzağa bakan) portundadır. Yaygın uygulamada Progress buraya ve Zvezda’nın arkasına kenetlenir.',
      'Modül başlangıçta Pirs’in ikizi, bir kenetlenme bölmesi olarak tasarlandı.',
      '19 Eylül 2026’da Progress MS-35 (NASA adıyla Progress 96) bu porta kenetlendi; yaklaşık beş ay kalması planlanıyordu.',
    ],
    nurse: 'Kargo araçları yiyecek, su, ilaç ve sarf malzemesini istasyona taşır. Malzemenin zamanında ve eksiksiz ulaşmasını planlamak, hastanedeki ilaç ve malzeme lojistiğine benzer.',
    sources: [
      { t: 'Wikipedia — Russian Orbital Segment', u: 'https://en.wikipedia.org/wiki/Russian_Orbital_Segment' },
      { t: 'Wikipedia — Poisk (ISS module)', u: 'https://en.wikipedia.org/wiki/Poisk_(ISS_module)' },
      { t: 'Spaceflight Now (2026) — Russian Progress cargo ship arrives at International Space Station', u: 'https://spaceflightnow.com/2026/09/19/russian-progress-cargo-ship-arrives-at-international-space-station/' },
    ],
  },
};
