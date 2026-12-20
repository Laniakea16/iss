// Rassvet (MRM-1): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Rassvet (MRM-1)',
  en: 'Mini-Research Module 1 — depo, deney ve kenetlenme modülü',
  meta: [['Fırlatma', '14 Mayıs 2010 · STS-132'], ['Boy × çap', '≈ 6,0 m × 2,35 m'], ['Kütle', '≈ 5,1 ton'], ['Bağlı olduğu yer', 'Zarya’nın nadir kapağı']],
  lead: 'Zarya’nın altına sarkan küçük modül. Rusça “şafak” demek; depo, deney iş istasyonu ve Soyuz ile Progress için kenetlenme noktası olarak çalışır.',
  facts: [
    'Space Shuttle Atlantis ile 14 Mayıs 2010’da fırlatıldı; 18 Mayıs 2010’da Zarya’nın nadir kapağına bağlandı.',
    'NASA, modülün ağırlıklı olarak kargo depolama ve bazı deney işleri için kullanıldığını belirtir.',
    'Rus bölümüne Soyuz ve Progress için dördüncü bir kenetlenme noktası kazandırdı.',
    'İlk kenetlenme 28 Haziran 2010’da Soyuz TMA-19 ile yapıldı.',
  ],
  nurse: 'Bir hemşire için burası “lojistik modülü”: araçlarla gelen malzemenin ve numunelerin güvenle saklanması, bakımın sürekliliğinin ön koşuludur.',
  didYouKnow: 'Rassvet “şafak” demektir. Bağlandığı Zarya’nın adı da “gün doğumu” anlamına gelir: iki modülün adı da günün doğuşunu anlatır.',
  sources: [
    { t: 'NASA — Rassvet Mini-Research Module', u: 'https://www.nasa.gov/international-space-station/rassvet-mini-research-module' },
    { t: 'Wikipedia — Rassvet (ISS module)', u: 'https://en.wikipedia.org/wiki/Rassvet_(ISS_module)' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  'rassvet-depo': {
    name: 'Rassvet deposu',
    en: 'Cargo storage · Склад',
    cat: 'yasam',
    lead: 'Rassvet’in başlıca işlevi depolama: ağlı ve bağlı çantalar modülün duvarlarını kaplar.',
    facts: [
      'NASA, modülün ağırlıklı olarak kargo depolama ve bazı deney işleri için kullanıldığını belirtir.',
      'Soyuz ve Progress’in kenetlenebildiği kapı, kargo geçişini kolaylaştırır.',
      'Tek bir kargo transfer çantası (CTB) yaklaşık 50 × 42 × 25 cm’dir; yarım, çift ve üç katlı boyları da vardır.',
    ],
    how: 'Ağırlıksızlıkta eşya süzülür. Çantalar cırt cırt, elastik bağ ve ağlarla duvara bağlanır; etiketler (ГРУЗ kargo, ОТХОДЫ atık) içeriği gösterir.',
    nurse: 'Düzenli stok ve etiketleme, hasta güvenliğinin sessiz bir parçasıdır: doğru malzemeyi çabuk bulmak, kısıtlı bir ortamda bakımın hızını belirler.',
    sources: [
      { t: 'NASA — Rassvet Mini-Research Module', u: 'https://www.nasa.gov/international-space-station/rassvet-mini-research-module' },
      { t: 'NASA (2016) — Cargo Transfer Bag (CTB) bilgi notu', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
    ],
  },
  'rassvet-is-istasyonu': {
    name: 'Deney iş istasyonu (eldivenli kabin)',
    en: 'Workstation with glovebox · Перчаточный бокс, термостат',
    cat: 'bilim',
    lead: 'Rassvet biyoteknoloji, biyoloji, akışkan fiziği ve eğitim deneyleri için tasarlandı. Eldivenli kabin deneyi kabin havasından ayırır.',
    facts: [
      'Tasarım açıklamalarına göre sekiz iş istasyonu vardır: eldivenli kabin, iki kuluçka (termostat) birimi (yüksek ve düşük sıcaklık) ve titreşimden korunan platform.',
      'NASA’nın tarifine göre dört iş istasyonu daha, yükleri raflara ve katlanır kızaklara takmak için mekanik adaptörlerle donatılmıştır.',
      'Rusça kaynaklı bir açıklamaya göre eldivenli kabin steril, tehlikeli veya akışkan maddelerle çalışmak içindir.',
    ],
    how: 'Araştırmacı ellerini kabinin ön yüzündeki lastik eldivenlere sokar. Deney kabin içinde kalır; maddeler kabin havasına karışmaz, kabin havası da deneye bulaşmaz.',
    nurse: 'Eldivenli kabin, mikrobiyoloji ve ilaç hazırlığında kullanılan güvenlik kabinlerinin uzaydaki karşılığıdır. Temiz alan, kontaminasyondan kaçınma ve eldivenli teknik, hemşirenin aseptik tekniğiyle aynı ilkeye dayanır.',
    sources: [
      { t: 'Phys.org (2010) — A new “dawn” in space', u: 'https://phys.org/news/2010-05-dawn-space.html' },
      { t: 'Astronomy.com (2010) — Shuttle Atlantis bringing a new “dawn” for space station science', u: 'https://www.astronomy.com/space-exploration/shuttle-atlantis-bringing-a-new-dawn-for-space-station-science/' },
      { t: 'Wikipedia — Rassvet (ISS module)', u: 'https://en.wikipedia.org/wiki/Rassvet_(ISS_module)' },
    ],
  },
  'rassvet-liman': {
    name: 'Nadir kenetlenme noktası',
    en: 'Docking port · Стыковочный узел',
    cat: 'sistem',
    lead: 'Rassvet’in alt ucundaki kapı: Soyuz ve Progress araçları buraya kenetlenir. Modelde kapak kapalıdır; gerçekte burada çoğu zaman bir araç kenetlidir.',
    facts: [
      'NASA’ya göre Rassvet, Rus bölümüne Soyuz ve Progress için dördüncü kenetlenme noktasını kazandırdı.',
      'İlk kenetlenme 28 Haziran 2010’da Soyuz TMA-19 ile yapıldı.',
      'Soyuz genellikle Rassvet’e ve Prichal’a, Progress ise Zvezda’nın kıç noktasına ve Poisk’e kenetlenir; istisnalar olur.',
      'Progress MS-36 kargo aracı 26 Kasım 2026’da Rassvet’e kenetlendi (Roscosmos, Interfax’a göre).',
    ],
    nurse: 'Mürettebat değişimi ve acil tahliye kenetlenme noktalarında başlar. Soyuz, istasyondan ayrıldıktan yaklaşık 3,5 saat sonra yere iner; bu, iniş sonrası bakımın ilk saatlerinin önceden planlanması demektir.',
    sources: [
      { t: 'NASA — Rassvet Mini-Research Module', u: 'https://www.nasa.gov/international-space-station/rassvet-mini-research-module' },
      { t: 'Wikipedia — Russian Orbital Segment', u: 'https://en.wikipedia.org/wiki/Russian_Orbital_Segment' },
      { t: 'ESA — Proxima: The return home', u: 'https://m.esa.int/Our_Activities/Human_Spaceflight/Proxima/The_return_home' },
      { t: 'Interfax (2026) — Грузовой корабль «Прогресс МС-36» пристыковался к МКС', u: 'https://www.interfax.ru/world/1131603' },
    ],
  },
};
