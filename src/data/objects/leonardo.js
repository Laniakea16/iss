// Leonardo (PMM): modül kartı + modüldeki nesnelerin bilgi kartları.
export const module = {
  name: 'Leonardo (PMM)',
  en: 'Permanent Multipurpose Module — kalıcı depo ve hijyen modülü',
  meta: [['Fırlatma', '24 Şubat 2011 · STS-133'], ['Boy × çap', '≈ 6,6 m × 4,57 m'], ['Kütle', '≈ 10 ton'], ['Bağlı olduğu yer', 'Tranquility’nin ileri kapağı']],
  lead: 'Eski bir kargo taşıyıcısından kalıcı depoya dönüşen modül. Yedek parça, sarf malzeme ve eşya burada saklanır; bir köşesi de kişisel hijyen için kullanılır.',
  facts: [
    'Önce MPLM adlı bir kargo taşıyıcısıydı; kalıcı modüle dönüştürülüp Mart 2011’de Unity’nin nadir kapağına bağlandı.',
    '27 Mayıs 2015’te Canadarm2 ile Tranquility’nin ileri kapağına taşındı; bu hamle Unity’nin nadir kapağını kargo araçlarına açtı.',
    'Taşınmadan önce yedek parça, sarf malzeme ve atık depoluyordu; sonrasında depo ve hijyen için kullanıldığı bildiriliyor.',
    'Rafların iç düzeni kaynaklarda yayımlanmadı; modeldeki çanta ve raf yerleşimi temsilîdir.',
  ],
  nurse: 'Duşun olmadığı bir istasyonda hijyen köşesi de bir bakım alanıdır: cilt, ağız ve el bakımı burada yapılır. Depo ise sarf malzeme yönetimidir: neyin nerede ve ne kadar kaldığını bilmek.',
  didYouKnow: 'Donatello adlı kardeş modül hiç uçmadı; bazı parçaları Leonardo’nun kalıcı modüle dönüştürülmesinde kullanıldı.',
  sources: [
    { t: 'ASI — Permanent Multipurpose Module (PMM)', u: 'https://www.asi.it/en/life-in-space/international-space-station/pmm/' },
    { t: 'ESA — Space Station remodelling', u: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station/Space_Station_remodelling' },
    { t: 'Wikipedia — Leonardo (ISS module)', u: 'https://en.wikipedia.org/wiki/Leonardo_(ISS_module)' },
  ],
};

export default {
  'hijyen-kosesi': {
    name: 'Hijyen köşesi',
    en: 'Personal hygiene area',
    cat: 'yasam',
    lead: 'ISS’te duş yok. PMM’de yıkanma, durulama gerektirmeyen şampuan, ıslak havlu ve çok az suyla yapılır.',
    facts: [
      'ISS’te duş yok. Yıkanmak için durulamasız sabun, yıkama bezi ve ıslak havlu kullanılır.',
      'Diş macunu yutulabilir ya da havluya tükürülür.',
      'Elektrikli tıraş makineleri kılları yakalar; saç kesme makinesi vakumludur.',
      'Bir mikrobiyom çalışmasına (Cell, 2025) göre vücut ve yüz yıkama ile diş fırçalama PMM’de yapılıyor.',
    ],
    nurse: 'Cilt ve ağız bakımı temel hemşirelik gözlemidir. Uçuşta döküntü, bildirilen bağışıklıkla ilişkili olayların başında geliyor (Crucian ve ark., 2016: kişi başına uçuş yılında 1,12 döküntü olayı). Cildi izlemek, hijyen sorusunun bir parçasıdır.',
    didYouKnow: 'Durulamasız şampuan başlangıçta yatalak hastalar için üretilmişti: uzay, yatak başı bakım çözümlerinden doğrudan yararlanıyor.',
    sources: [
      { t: 'Kanada Uzay Ajansı — Personal hygiene in space', u: 'https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/personal-hygiene-in-space.asp' },
      { t: 'Salido ve ark. (2025) Cell — ISS’in kendine özgü mikrobiyal ve kimyasal ortamı', u: 'https://doi.org/10.1016/j.cell.2025.01.039' },
      { t: 'Crucian ve ark. (2016) Int J Gen Med — Uzun süreli yörünge uçuşunda klinik belirtilerin görülme sıklığı (PMID 27843335)', u: 'https://doi.org/10.2147/IJGM.S114188' },
    ],
  },
  'pmm-depo': {
    name: 'Depo rafları ve kargo çantaları',
    en: 'Stowage racks · Cargo Transfer Bags (CTB)',
    cat: 'sistem',
    lead: 'Yumuşak kumaştan kargo transfer çantaları (CTB), istasyonun kolileridir. Raflara ve duvarlara kayış, file ve cırtla bağlanır; ağırlıksızlıkta hiçbir şey yerinde kendiliğinden durmaz.',
    facts: [
      'Tek bir CTB yaklaşık 50 × 42 × 25 cm’dir; yarım, çift ve üçlü boyları da vardır.',
      'Nomex kumaştan yapılır; içinde bölmeler, fermuar ve tutucu file bulunur.',
      'Boş ağırlıkları: yarım 1,0 kg, tek 1,81 kg, çift 2,04 kg, üçlü 2,81 kg.',
      'Standart raf yaklaşık 2 m yüksekliğinde ve 1,05 m genişliğindedir; Cargo Dragon’un 79 cm’lik kapağından geçemez.',
    ],
    nurse: 'Envanter, bakımın görünmeyen parçasıdır: doğru malzemeyi doğru yerde ve süresi dolmadan bulmak. Tıbbi sarf malzemenin yeri ve miktarı da böyle yönetilir; ağırlıksızlıkta kayıp bir malzeme gerçekten “uçup gider”.',
    sources: [
      { t: 'NASA (NTRS 20160002631) — Cargo Transfer Bag teknik bilgileri', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
      { t: 'Wikipedia — International Standard Payload Rack', u: 'https://en.wikipedia.org/wiki/International_Standard_Payload_Rack' },
    ],
  },
  'pmm-cop': {
    name: 'Atık torbaları',
    en: 'Trash bags · waste awaiting disposal',
    cat: 'yasam',
    lead: 'Atıklar torbalarda saklanır ve istasyondan ayrılan bir kargo aracıyla uzaklaştırılır. Leonardo, Tranquility’ye taşınmadan önce atık da depoluyordu; model bu sahneyi temsilî gösterir.',
    facts: [
      'Katı atık tek kullanımlık torbalarda toplanır ve ayrılan kargo araçlarıyla (Progress, Cygnus) atmosferde yakılır; bir kısmı testler için Dünya’ya döner.',
      'Dört kişilik bir mürettebat yılda yaklaşık 2.500–2.600 kg çöp üretir.',
      'Çöp paketleri “trash football” (çöp topu) diye anılır ve Progress ya da Cygnus’a yüklenir.',
      'Giysiler de çamaşır yerine çöp olarak atılır.',
    ],
    nurse: 'Atık yönetimi enfeksiyon kontrolüdür: kirli malzemeyi temiz alandan ayırmak, sızdırmaz kapatmak, zamanında uzaklaştırmak. Hastanede ne kadar doğruysa, kapalı bir kabinde nem ve mikrop birikmesini önlemek için de o kadar doğrudur.',
    didYouKnow: 'Çöp yüklü kargo aracı atmosfere girip yanar; kullanılmış havlular ve giysiler de aynı yolla uzaklaşır.',
    sources: [
      { t: 'NASA (ICES-2023-097) — ISS su yönetimi ve geri kazanım durumu', u: 'https://ntrs.nasa.gov/api/citations/20230006217/downloads/ICES%202023-097%20Status%20of%20ISS%20Water%20Management%20and%20Recovery.pdf' },
      { t: 'NASA — OSCAR: Orbital Syngas Commodity Augmentation Reactor', u: 'https://www.nasa.gov/oscar-orbital-syngas-commodity-augmentation-reactor/' },
    ],
  },
  'pmm-giysi': {
    name: 'Giysi deposu',
    en: 'Clothing stowage',
    cat: 'yasam',
    lead: 'ISS’te çamaşır makinesi yok. Giysiler giyilir, sonra çöp olarak atılır; temiz giysi stoku bu yüzden bir kargo meselesidir.',
    facts: [
      'İç çamaşırı 2–4 günde bir değiştirilir (Don Pettit: 3–4 günde bir); egzersiz giysileri bir haftaya kadar giyilebilir.',
      'JAXA’nın planı: 15 günde bir polo tişört, 3 günde bir iç çamaşırı.',
      'Giysiler, istasyona gönderilen yiyecek dışı sarf malzemenin yaklaşık %25’ini oluşturur.',
      'Bu raftaki giysi türleri ve yerleşim kaynaklarda belgelenmedi; model temsilîdir.',
    ],
    nurse: 'Giysi değişimi hijyenin bir parçasıdır. Bir hemşire şunu sorardı: ne kadar süredir giyiliyor, ter ve sürtünme var mı, kızarıklık ya da döküntü başladı mı? Nemli kalan giysi cildi tahriş edebilir.',
    sources: [
      { t: 'Popular Science (2013) — How often do astronauts do laundry?', u: 'https://www.popsci.com/science/article/2013-08/how-often-do-astronauts-do-laundry/' },
      { t: 'JAXA — Onboard Work Garments', u: 'https://humans-in-space.jaxa.jp/en/life/wear-in-space/onboard-clothing/' },
    ],
  },
  'pmm-yedek': {
    name: 'Yedek parça rafı',
    en: 'Spare parts stowage',
    cat: 'sistem',
    lead: 'Leonardo’nun görevlerinden biri yedek parça ve sarf malzeme saklamaktır. İstasyon bir hastane gibi işler: bozulan şeyin yedeği yakında olmalıdır.',
    facts: [
      'Leonardo, Tranquility’ye taşınmadan önce de yedek parça, sarf malzeme ve atık depoluyordu.',
      'Rafların tam içeriği yayımlanmış kaynaklarda bulunmuyor; modeldeki kutular ve parçalar temsilîdir.',
      '2024’te idrar işleme ünitesinin iki pompası bozulunca mürettebat, iki arızalı pompadan çalışan bir pompa kurdu.',
    ],
    nurse: 'Bakım zincirinde “yedek” hayatidir: ilaç, sarf malzeme ve cihaz stoku, bir olay anında bakımın sürmesini sağlar. Stok sayımı, son kullanma tarihi ve yerine koyma, hemşirelikte de gündelik işlerdir.',
    sources: [
      { t: 'Williamson ve Wilson (2026) — UPA purge pump performance recovery (ICES)', u: 'https://doi.org/10.32865/2346/109058' },
      { t: 'ASI — Permanent Multipurpose Module (PMM)', u: 'https://www.asi.it/en/life-in-space/international-space-station/pmm/' },
    ],
  },
  'pmm-leonardo': {
    name: 'Leonardo levhası',
    en: 'Leonardo nameplate',
    cat: 'bilim',
    lead: 'Modül, İtalyan Rönesans dehası Leonardo da Vinci’nin adını taşır. Modeldeki levha temsilîdir ve onun “Vitruvius Adamı” çizimine gönderme yapar; gerçek modülde böyle bir levha belgelenmedi.',
    facts: [
      'Leonardo, Raffaello ve Donatello adlı üç Çok Amaçlı Lojistik Modülü (MPLM) İtalya’da üretildi; Donatello hiç uçmadı.',
      'MPLM olarak mekik uçuşlarıyla kargo taşıdı; İtalyan yüklenici Thales Alenia Space’in dönüştürmesiyle kalıcı modül (PMM) oldu.',
      'STS-133 (Discovery) ile 24 Şubat 2011’de fırlatıldı; 1 Mart 2011’de Unity üzerinden istasyona bağlandı.',
    ],
    didYouKnow: 'Vitruvius Adamı, ideal insan oranlarını gösteren bir anatomi çizimidir; tıp ve sanatın kesiştiği en bilinen örneklerden biridir.',
    sources: [
      { t: 'ASI — Permanent Multipurpose Module (PMM)', u: 'https://www.asi.it/en/life-in-space/international-space-station/pmm/' },
      { t: 'Wikipedia — Leonardo (ISS module)', u: 'https://en.wikipedia.org/wiki/Leonardo_(ISS_module)' },
      { t: 'Wikipedia — Multi-Purpose Logistics Module', u: 'https://en.wikipedia.org/wiki/Multi-Purpose_Logistics_Module' },
    ],
  },
};
