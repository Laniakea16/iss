// Unity (Node 1): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Unity (Node 1)',
  en: 'Node 1 — istasyonun ilk ABD modülü, yemek odası',
  meta: [['Fırlatma', '4 Aralık 1998 · STS-88'], ['Boy × çap', '≈ 5,5 m × 4,6 m'], ['Kütle', '≈ 11,6 ton'], ['Bağlı olduğu yerler', 'Destiny, PMA-1, Tranquility, Quest']],
  lead: 'ABD tarafının “kavşağı”. Altı limanı vardır; mürettebat burada yemek yer, mutfak rafı ve yiyecek deposu da bu modüldedir.',
  facts: [
    'Unity, 4 Aralık 1998’de Endeavour mekiğiyle (STS-88) fırlatıldı ve 6 Aralık’ta Rus Zarya modülüne bağlandı.',
    'Kıçta PMA-1 (Zarya’ya geçit), ileride Destiny, iskelede Tranquility, sancakta Quest hava kilidi bağlıdır; zenit limanında Z1 kafes yapısı bulunur.',
    'Nadir (Dünya’ya bakan) liman kargo araçlarına ayrılmıştır: Cygnus XL araçları 2025 ve 2026’da buraya bağlandı.',
    'Mikrobiyom haritalamasında yiyecek izleri en çok yemek masasının çevresinde ve tavandaki yiyecek raflarında bulundu.',
  ],
  nurse: 'Yemek, ağırlıksız ortamda hem beslenme hem toplumsal bakımdır. NASA mürettebatın birlikte yemek yiyebilmesini şart koşar. Hemşire gözüyle burası iştahın, sıvı alımının ve yemek hijyeninin izlendiği yerdir.',
  didYouKnow: 'Mekik mürettebatları Unity’deki bir panele görev yamalarını yapıştırırdı. Son mekik çıkartmasını 2011’de STS-135 komutanı Chris Ferguson yapıştırdı.',
  sources: [
    { t: 'NASA — STS-88 görev sayfası', u: 'https://www.nasa.gov/mission/sts-88/' },
    { t: 'Wikipedia — Unity (ISS module)', u: 'https://en.wikipedia.org/wiki/Unity_(ISS_module)' },
    { t: 'Salido ve ark. (2025) Cell — ISS’in benzersiz mikrobiyal ve kimyasal ortamı', u: 'https://doi.org/10.1016/j.cell.2025.01.039' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  galley: {
    name: 'Mutfak rafı (Galley)',
    en: 'Node 1 Galley Rack — yemek ısıtıcıları ve soğutucular',
    cat: 'yasam',
    code: 'NOD1P4',
    lead: 'Unity’nin iskele duvarındaki raf: mürettebatın yemeklerini ısıttığı yer. Aynı rafta içme suyu dağıtıcısı da bulunur.',
    facts: [
      'Raf HTV-5 kargo aracıyla geldi ve 24 Eylül 2015’te NOD1P4 konumuna kalıcı olarak sabitlendi.',
      'Planlanan donanım: su dağıtıcısı, iki yemek ısıtıcısı, iki soğutucu (bazı kaynaklar dondurucu der) ve 16 portlu bir ağ anahtarı.',
      'ABD tarafındaki iletim (kondüksiyon) ısıtıcısı tek seferde en çok 32 yemek paketi alır.',
      'Şubat 2017’de mürettebat hâlâ rafın elektrik, veri ve sıvı bağlantılarını tamamlıyordu.',
      'Kasım 2019’da rafta aşırı akım olayı yaşandı; su dağıtıcısı geçici olarak ExPRESS Rack 8’e taşındı, güç kaynağı değişince geri döndü.',
    ],
    how: 'Hazır yemek paketi ısıtıcıya konur; kurutulmuş yemekler ise yandaki dağıtıcıdan su alır. Burada yapılan iş, yemeği ısıtmak ve su ekleyerek hazırlamaktır.',
    nurse: 'Öğün düzeni, iştah ve öğün atlama, uzayda beslenme izleminin ilk işaretleridir. Sıcak yüzeyler ve sıcak su yanık riski taşır; hemşire gözüyle mutfak hem beslenme hem güvenlik denetim noktasıdır.',
    sources: [
      { t: 'NASA — ISS Daily Summary Report, 24 Eylül 2015', u: 'https://www.nasa.gov/blogs/stationreport/2015/09/24/iss-daily-summary-report-09-24-15/' },
      { t: 'NASA — ISS Daily Summary Report, 11 Kasım 2019', u: 'https://www.nasa.gov/blogs/stationreport/2019/11/11/iss-daily-summary-report-11-11-2019/' },
      { t: 'NASA JSC-35301 — Uzun süreli uçuşta yaşanabilirlik dersleri', u: 'https://ntrs.nasa.gov/api/citations/20260001596/downloads/LongDurationSpaceflightHabitabilityLessonsLearned3.pdf' },
    ],
  },
  pwd: {
    name: 'İçme suyu dağıtıcısı (PWD)',
    en: 'Potable Water Dispenser',
    cat: 'yasam',
    code: 'NOD1P4',
    lead: 'Sıcak ve oda sıcaklığında içme suyu verir. Su, içecek torbasına ya da kurutulmuş yemeğin paketine doğrudan doldurulur.',
    facts: [
      'Dağıtıcı oda sıcaklığında ve sıcak su verir; ağırlıksız ortamda bardak yoktur, su torbalara ve yemek paketlerine akıtılır.',
      'İstasyonun suyu geri kazanılır: NASA, Haziran 2023’te geri kazanım oranının %98’e çıktığını duyurdu.',
      'ABD tarafında mikrop üremesini önlemek için iyot kullanılır; iyot içmeden önce giderilir.',
      'Kişi başına içme suyu için en az 2,5 L/gün esas alınır; hijyen, tıbbi ihtiyaç ve uzay yürüyüşü bunun dışındadır.',
      '2019’daki güç arızasında dağıtıcı geçici olarak ExPRESS Rack 8’e taşındı, sonra yerine döndü.',
    ],
    how: 'Su torbasının ya da yemek paketinin ağzı dağıtıcının ucuna takılır; sıcak ya da oda sıcaklığı seçilir. Kurutulmuş yemek, suyla dolan paketin içinde yeniden nemlenir.',
    nurse: 'Hidrasyon uzayda da temel bakım göstergesidir: sıvı alımı böbrek taşı riskini ve idrar yolu sorunlarını etkiler. Suyun kalitesi ve sıcaklığı da hasta güvenliği konusudur.',
    didYouKnow: 'İyotlu su içen 134 astronotun incelendiği çalışmada TSH (tiroit uyarıcı hormon) geçici yükseldi, ancak klinik tiroit hastalığıyla ilişki bulunmadı.',
    sources: [
      { t: 'NASA — ISS Water Balance Operations', u: 'https://ntrs.nasa.gov/api/citations/20110012703/downloads/20110012703.pdf' },
      { t: 'Phys.org (2023) — NASA su geri kazanım dönüm noktası: %98', u: 'https://phys.org/news/2023-06-nasa-recovery-milestone-international-space.html' },
      { t: 'NASA (ICES-2019) — ISS su biyositleri', u: 'https://ntrs.nasa.gov/api/citations/20190027342/downloads/20190027342.pdf' },
    ],
  },
  'yemek-masasi': {
    name: 'Yemek masası',
    en: 'Galley Table',
    cat: 'yasam',
    lead: 'Mürettebatın birlikte yemek yediği masa. Paketler, kutular ve kaşıklar cırt cırt ve lastiklerle tutturulur; yoksa havalanırdı.',
    facts: [
      'Unity başlangıçta mutfak olarak tasarlanmadı; masa, çevresindeki mutfak alanına taşan bir eklentidir (NASA JSC-35301).',
      'NASA HUNCH programında öğrenciler 6 kişiye kadar bir yemek masası tasarladı; fırlatma yılı 2016 olarak bildiriliyor, ancak görev ve kurulum ayrıntıları doğrulanamadı.',
      'NASA mürettebatın birlikte yemek yiyebilmesini şart koşar. Rus tarafında Zvezda’da ayrı, küçük bir masa vardır.',
      'Ekmek yerine tortilla verilir, çünkü kırıntılar havalandırmaya girebilir. Tuz suda eritilmiş, karabiber yağda asılı hâlde, damlalıklı şişelerde sunulur.',
    ],
    how: 'Yiyecek paketleri ve kaşıklar masaya cırt cırt şeritler ve lastik bantlarla tutturulur. Böylece yemek bitene kadar yerlerinde kalırlar.',
    nurse: 'Birlikte yemek, kapalı bir ortamda psikososyal bakımın sade bir aracıdır. Kim, ne kadar yedi, ne kadar su içti? İştah ve içme alışkanlığındaki değişiklik, ruh hâlinin ve sağlığın erken göstergesi olabilir.',
    didYouKnow: 'Uzaya un tortilla taşınmasını, STS-61-B’de (26 Kasım 1985) uçan Meksikalı astronot Rodolfo Neri Vela istedi.',
    sources: [
      { t: 'NASA JSC-35301 — Uzun süreli uçuşta yaşanabilirlik dersleri', u: 'https://ntrs.nasa.gov/api/citations/20260001596/downloads/LongDurationSpaceflightHabitabilityLessonsLearned3.pdf' },
      { t: 'NASA HUNCH — Galley Table System', u: 'https://nasahunch.com/catalog/galley-table-system-3' },
      { t: 'NASA JSC (2002) — Space Food bilgi notu', u: 'https://www.nasa.gov/wp-content/uploads/2016/07/71426main_fs-2002-10-079-jsc.pdf' },
    ],
  },
  'yiyecek-deposu': {
    name: 'Yiyecek deposu',
    en: 'Overhead food stowage',
    cat: 'yasam',
    lead: 'Tavandaki raflarda, öğünlere ayrılmış yiyecek çantaları saklanır. Standart menüde yaklaşık 200 seçenek vardır.',
    facts: [
      'Standart menü yaklaşık 200 seçenek, 8 kategori ve 7–9 günlük bir döngüden oluşur.',
      'Yiyecekler dört biçimdedir: kurutulmuş (suyla hazırlanan), ısıl işlemli, ışınlanmış ve doğal biçimli.',
      'NASA’nın 2002 tarihli bilgi notuna göre yiyecekler soğutulmaz; raf ömrü 1–3 yıldır.',
      'Enerji alımı için tek bir resmî değer yoktur: kaynaklar günde 1.900–3.500 kcal arasında aralıklar verir.',
    ],
    nurse: 'Beslenme izlemi öğün düzenini, enerji ve D vitamini alımını kapsar. Uzun uçuşta günde 800 IU D vitamini önerilir. Yeterli enerji ve D vitamini alımı, kemik ve kas kaybıyla mücadelenin parçasıdır.',
    didYouKnow: 'ISS yiyecekleri başlangıçta günde 5.300 mg sodyum içeriyordu; 90’dan fazla yiyecek yeniden formüle edilerek 3.000 mg’a indirildi.',
    sources: [
      { t: 'NASA JSC (2002) — Space Food bilgi notu', u: 'https://www.nasa.gov/wp-content/uploads/2016/07/71426main_fs-2002-10-079-jsc.pdf' },
      { t: 'Kanada Uzay Ajansı — Eating in space', u: 'https://asc-csa.gc.ca/eng/astronauts/living-in-space/eating-in-space.asp' },
      { t: 'Lane ve ark. (2013) Adv Nutr — Uzay uçuşunda beslenme (PMID 24038244)', u: 'https://doi.org/10.3945/an.113.004101' },
    ],
  },
  'gorev-amblemleri': {
    name: 'Görev yamaları duvarı',
    en: 'Mission patches and decals',
    cat: 'yasam',
    lead: 'Unity’nin duvarları, istasyona gelen ekiplerin bıraktığı yamalar ve çıkartmalarla kaplıdır. Burası bir tür ziyaretçi defteri.',
    facts: [
      'Ziyaretçi mekik mürettebatları Unity’deki uzun bir panele görev çıkartması yapıştırırdı; ilk panel 2009’da Tranquility’nin eklenmesi için sökülmüştür.',
      'Son mekik çıkartmasını 2011’de STS-135 komutanı Chris Ferguson yapıştırdı.',
      'Node 1 yüzeyleri bugün tüm seferlerin yamalarını taşır.',
      'Quest hava kilidine açılan kapakta ölen meslektaşlar için bir anma yeri bulunur; uzay yürüyüşçüleri Quest’in uç duvarına iz bırakma geleneğine uyar.',
      'Maketteki yamalar gerçek amblemlerin kopyası değil, örnek çizimlerdir.',
    ],
    nurse: 'Ritüeller ve semboller ekip aidiyetini güçlendirir. Kapalı bir ortamda anma ve yas, moral bakımının da parçasıdır; hemşire gözüyle bu duvar psikososyal bakımın görünen yüzüdür.',
    sources: [
      { t: 'collectSPACE (2025) — 25 yıllık ISS mürettebat çıkartmaları', u: 'https://www.collectspace.com/news/news-110225a-25-years-continuous-humans-iss-crew-decals.html' },
      { t: 'collectSPACE (2011) — Son mekik mürettebatı çıkartması', u: 'http://www.collectspace.com/news/news-071911a.html' },
    ],
  },
  'unity-limanlar': {
    name: 'Zenit ve nadir limanları',
    en: 'Zenith (Z1) and nadir (CBM) ports',
    cat: 'sistem',
    lead: 'Tavandaki ve zemindeki kapalı kapaklar. Zenit tarafı Z1 kafes yapısına, nadir (Dünya’ya bakan) taraf kargo araçlarına bakar.',
    facts: [
      'Zenit limanında Z1 kafes yapısı bulunur.',
      'Nadir liman bir Ortak Kenetlenme Mekanizması (CBM) kullanır; Canadarm2 robot kolu Cygnus gibi araçları buraya yanaştırır.',
      'Cygnus XL’in ilk uçuşu NG-23, 18 Eylül 2025’te nadir limana bağlandı ve 12 Mart 2026’ya kadar kaldı; NG-24 13 Nisan 2026’da bağlandı.',
      'ABD segmentindeki CBM kapakları yaklaşık 127 cm (50 × 50 inç) kare açıklığa sahiptir.',
      'Leonardo modülü 1 Mart 2011’den 27 Mayıs 2015’e kadar nadir limanda durdu.',
    ],
    didYouKnow: 'Kargo araçları doğrudan kenetlenmez: Canadarm2 aracı serbest uçuştan yakalar ve Unity’nin Dünya’ya bakan limanına yerleştirir.',
    sources: [
      { t: 'Wikipedia — Unity (ISS module)', u: 'https://en.wikipedia.org/wiki/Unity_(ISS_module)' },
      { t: 'Wikipedia — Cygnus NG-23', u: 'https://en.wikipedia.org/wiki/Cygnus_NG-23' },
      { t: 'Wikiwand — Node 1', u: 'https://www.wikiwand.com/en/articles/Node_1' },
    ],
  },
  'unity-acil': {
    name: 'Acil durum donanımı',
    en: 'Portable Fire Extinguisher · Portable Breathing Apparatus',
    cat: 'guvenlik',
    lead: 'Taşınabilir yangın söndürücü ve solunum cihazı. İstasyonda üç acil durum sınıfı vardır: yangın, hızlı basınç kaybı ve zehirli atmosfer.',
    facts: [
      '2001 envanterine göre Unity’de 1 taşınabilir solunum cihazı (PBA) ve 1 taşınabilir yangın söndürücü (PFE) bulunuyordu; envanter eskidir.',
      'PBA’nın oksijen şişesi yaklaşık 15 dakika sağlar; hortumu yaklaşık 30 fit (≈ 9 m) uzunluğundadır.',
      'ABD tarafında CO₂’li, Rus tarafında su-köpüklü söndürücüler kullanılır; 2020’de kabin yangınları için su sisi, raflar için CO₂ anılıyor.',
      'Söndürücü boşaltılınca mürettebat kapakları kapatarak modülü izole eder.',
      'Acil durum panelindeki ışıklar hangi acil durumun yaşandığını gösterir; mürettebat alarmı elle de çalıştırabilir.',
    ],
    nurse: 'Duman soluma, zehirli gaz maruziyeti ve basınç kaybı, bakım ekibinin temel acil senaryolarıdır. Herkes maskesinin yerini ezbere bilmelidir; tatbikat, bakımın bir parçasıdır.',
    sources: [
      { t: 'NASA (2003) — ISS’te ABD yangın algılama ve söndürme genel bakışı', u: 'https://ntrs.nasa.gov/api/citations/20030053429/downloads/20030053429.pdf' },
      { t: 'NASA-STD-3001 — Yangından korunma teknik notu', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-008-fire-protection.pdf' },
      { t: 'NASA (2020) — Yangına müdahale çalışması', u: 'https://ntrs.nasa.gov/api/citations/20200011599/downloads/20200011599.pdf' },
    ],
  },
};
