// Zarya (FGB): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Zarya (FGB)',
  en: 'Functional Cargo Block — istasyonun ilk modülü',
  meta: [['Fırlatma', '20 Kasım 1998 · Proton-K'], ['Boy × çap', '≈ 12,6 m × 4,1 m'], ['Kütle', '≈ 19,3 ton'], ['Bağlı olduğu yer', 'PMA-1 ile Zvezda arasında']],
  lead: 'İstasyonun ilk parçası. Başta güç, itki ve yön denetimi sağlayan modül bugün çoğunlukla bir depo; dar koridorunu kutular ve çantalar doldurur.',
  facts: [
    'Rusya’da yapılan ama ABD’nin finanse ettiği Zarya, 20 Kasım 1998’de Proton roketiyle Baykonur’dan fırlatıldı.',
    'Unity, 4 Aralık 1998’de fırlatıldı ve 6 Aralık 1998’de Zarya’ya bağlandı; istasyonun montajı bu iki parçayla başladı.',
    'Zvezda 2000’de gelince Zarya’nın işlerinin çoğunu devraldı; o zamandan beri Zarya ağırlıklı olarak depo işlevi görür.',
    'Ön kapağında PMA-1 ve Unity, arka kapağında Zvezda, nadir kapağında Rassvet vardır.',
  ],
  nurse: 'Dar, kapalı ve kalabalık bir hacim: hemşire gözüyle burası ergonomi, hijyen ve düzen dersi. Eşyaların ve kabloların düzeni, kazaları ve kirlenmeyi önlemenin ilk adımıdır.',
  didYouKnow: 'Zarya, Rusçada “şafak, gün doğumu” demektir. Bu ad, uzayda uluslararası iş birliğinde yeni bir çağın başlangıcına gönderme yapar.',
  sources: [
    { t: 'NASA — Zarya Module', u: 'https://www.nasa.gov/international-space-station/zarya-module/' },
    { t: 'Wikipedia — Zarya (ISS module)', u: 'https://en.wikipedia.org/wiki/Zarya_(ISS_module)' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  'zarya-depo': {
    name: 'Depo ve bağlı çantalar',
    en: 'Stowage · Хранение (ЗИП, ГРУЗ)',
    cat: 'yasam',
    lead: 'Zarya’nın duvarları ve panelleri çantalarla dolu. Bugün modülün asıl işi depolamadır.',
    facts: [
      'NASA, Zvezda’nın Zarya’nın işlerinin çoğunu devraldığını ve Zarya’nın esas olarak depo işlevi gördüğünü belirtir.',
      'Tek bir kargo transfer çantası (CTB) yaklaşık 50 × 42 × 25 cm’dir; yarım, çift ve üç katlı boyları da vardır.',
      'CTB’ler dayanıklı Nomex kumaştan yapılır; içlerinde bölmeler, fermuar ve tutucu ağ bulunur.',
      'İstasyonda çamaşır yıkanmaz: giysiler giyilip atılır; kaynaklara göre giysi, istasyona gönderilen yiyecek dışı malzemenin yaklaşık %25’ini oluşturur.',
    ],
    how: 'Ağırlıksızlıkta eşya yerinde durmaz. Çantalar cırt cırt, elastik bağ ve ağlarla duvara tutturulur; yerini ve içeriğini bilmek için etiketlenir.',
    nurse: 'Malzeme yönetimi hemşirelik bakımının görünmeyen yarısıdır: doğru malzeme, doğru yerde, doğru zamanda. Sarf malzemesini aramakla geçen dakikalar, kısıtlı bir ortamda hasta güvenliği sorunudur; düzenli sayım bu yüzden önemlidir.',
    didYouKnow: 'Etiketlerdeki Rusça sözcükler: ЗИП yedek parça, ГРУЗ kargo, ОДЕЖДА giysi demektir.',
    sources: [
      { t: 'NASA — Zarya Module', u: 'https://www.nasa.gov/international-space-station/zarya-module/' },
      { t: 'NASA (2016) — Cargo Transfer Bag (CTB) bilgi notu', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
      { t: 'JAXA — Onboard Work Garments', u: 'https://humans-in-space.jaxa.jp/en/life/wear-in-space/onboard-clothing/' },
    ],
  },
  'zarya-su': {
    name: 'Su kapları',
    en: 'Water containers · Питьевая вода',
    cat: 'yasam',
    lead: 'İstasyonda su yalnızca içmek için değil; yemek, hijyen ve tıbbi işler için de yedek olarak saklanır. Bu kaplar, acil durum suyunun nasıl tutulduğunu gösterir.',
    facts: [
      'ABD tarafında en az 697 litre içme suyu yedeği, iyotlu acil durum su kaplarında ve içme suyu depolarında tutulur (2022 durumu).',
      'NASA, kişi başına günde en az 2,5 litre içme suyu öngörür; hijyen, tıbbi işler ve uzay yürüyüşü için ek su gerekir.',
      'Mikrop üremesini önlemek için suya biyosit katılır: ABD tarafı iyot, Rus tarafı gümüş iyonu kullanır. İyot içilmeden önce uzaklaştırılır.',
      'Modelde kapların yeri yaklaşık gösterilmiştir; hangi modülde ne saklandığı zamanla değişir.',
    ],
    nurse: 'Hidrasyon, böbrek taşını önlemenin ve yorgunlukla baş etmenin ilk basamağıdır. Hemşire ne kadar su içildiğini, suyun güvenli olup olmadığını ve suya katılan maddelerin etkisini izler; tiroid izlemi de bunlardan biridir.',
    didYouKnow: 'İyotlu su içen 134 astronotta tiroid uyarıcı hormon (TSH) geçici olarak yükseldi; klinik bir tiroid hastalığıyla ilişki bulunmadı.',
    sources: [
      { t: 'NASA (2011) — ISS Water Balance Operations', u: 'https://ntrs.nasa.gov/api/citations/20110012703/downloads/20110012703.pdf' },
      { t: 'NASA (2019, ICES) — ISS su biyositleri', u: 'https://ntrs.nasa.gov/api/citations/20190027342/downloads/20190027342.pdf' },
      { t: 'NASA — ECLSS Technical Brief (OCHMO-TB-002)', u: 'https://www.nasa.gov/wp-content/uploads/2023/07/eclss-technical-brief-ochmo.pdf' },
    ],
  },
  'zarya-panel': {
    name: 'Modülün künyesi ve kumanda panelleri',
    en: 'Functional Cargo Block · ФГБ «Заря»',
    cat: 'sistem',
    lead: 'Zarya, istasyonun ilk parçası olarak 1998’de yörüngeye çıktı. Panelde modülün künyesi ve ilk günlerin kumanda donanımı hatırlatılır.',
    facts: [
      'FGB, Rusça “işlevsel kargo bloğu” adının kısaltmasıdır (İngilizcesi Functional Cargo Block); modül 20 Kasım 1998’de Proton-K ile fırlatıldı.',
      'Rusya’da Khrunichev firmasında üretildi; ancak ABD tarafından finanse edildi ve NASA’ya aittir.',
      'Kütlesi yaklaşık 19,3 ton, boyu yaklaşık 12,6 m, çapı yaklaşık 4,1 m’dir (kaynaklar arasında küçük farklar var).',
      'İlk görevleri elektrik gücü, depolama, itki ve yön denetimiydi; bunların çoğunu sonradan Zvezda devraldı.',
      'Unity, 4 Aralık 1998’de STS-88 ile fırlatıldı ve 6 Aralık 1998’de Zarya’ya bağlandı.',
    ],
    sources: [
      { t: 'NASA — Zarya Module', u: 'https://www.nasa.gov/international-space-station/zarya-module/' },
      { t: 'Wikipedia — Zarya (ISS module)', u: 'https://en.wikipedia.org/wiki/Zarya_(ISS_module)' },
    ],
  },
  'zarya-yangin': {
    name: 'Yangın söndürücü ve gaz maskeleri',
    en: 'Fire extinguisher and gas masks · Огнетушитель, противогаз',
    cat: 'guvenlik',
    lead: 'Rus tarafının acil durum donanımı: yangın söndürücüler ve gaz maskeleri. Yangın, istasyondaki üç temel acil durumdan biridir.',
    facts: [
      'Üç acil durum sınıfı vardır: yangın, ani basınç kaybı ve zehirli atmosfer (örneğin harici soğutma döngüsünden amonyak).',
      'Söndürücüler ABD tarafında karbondioksitli, Rus tarafında su-köpük esaslıdır; bir NASA belgesine (2020) göre ABD tarafında kabin yangınları için su sisi de kullanılır.',
      'NASA belgelerine göre söndürücü boşaltıldıktan sonra mürettebat, kapakları kapatarak modülü istasyonun geri kalanından yalıtır.',
      'Ocak 2026’da ISS-75 ekibi, uçuştan aylar önce yerde, Rus bölümüne yönelik yangın, basınç kaybı ve amonyak sızıntısı tatbikatı yaptı.',
    ],
    how: 'Genel sıra şöyledir: alarm verilir, gaz maskeleri takılır, söndürücü kullanılır. Herkes en yakın söndürücünün yerini bilmelidir.',
    nurse: 'Duman soluma ve zehirli gaz maruziyeti, gelecekteki bir uzay hemşiresinin hazırlanacağı acil durum senaryolarıdır. Bugün bu bakımı, uçuş hekimlerinin yönlendirdiği Mürettebat Sağlık Görevlileri (CMO) verir. Tatbikat güvenliğin özüdür: ezbere bilinen sıra ve yerler hem hastayı hem ekibi korur.',
    sources: [
      { t: 'Curry ve Prokhorov (SAE 2004-01-2549) — Otomatik güvenlik tepkilerinin entegrasyonu', u: 'https://www.sae.org/publications/technical-papers/content/2004-01-2549/' },
      { t: 'Clements (NASA, 2011) — ISS Fine Water Mist Portable Fire Extinguisher', u: 'https://ntrs.nasa.gov/citations/20110012300' },
      { t: 'NASA (2020) — ISS yangın müdahalesi belgesi (NTRS 20200011599)', u: 'https://ntrs.nasa.gov/api/citations/20200011599/downloads/20200011599.pdf' },
      { t: 'NASA (2023) — NASA-STD-3001 Technical Brief: Fire Protection', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-008-fire-protection.pdf' },
      { t: 'www1.ru (2026) — ISS-75 Crew Practiced Emergency Scenarios on the Russian Segment of the Station', u: 'https://www1.ru/en/news/2026/01/24/ekipaz-mks-75-otrabotal-avariinye-scenarii-na-rossiiskom-segmente-stancii.html' },
    ],
  },
  'zarya-temizlik': {
    name: 'Temizlik ve mikrop izleme köşesi',
    en: 'Cleaning wipes and microbial sampling · Салфетки, пробы',
    cat: 'saglik',
    lead: 'Silme mendilleri, eldivenler ve numune tüpleri. Kapalı bir yaşam alanında temizlik, mikrop kontrolünün en sade ve en etkili aracıdır.',
    facts: [
      'İstasyon yüzeylerinde üreyebilen mikrop sayısı 10⁴–10⁹ KOB/m² (koloni oluşturan birim) ölçülmüştür; çoğu insan derisiyle ilişkili Staphylococcus ve Malassezia’dır.',
      'NASA mikropları nem denetimi, hava filtreleri ve düzenli temizlikle kontrol altında tutar.',
      'Rus segmentinde 2004’te, panele bırakılan ıslak havlularda küf oluştuğu bildirilmiştir.',
      'İstasyonda duş yoktur: durulama gerektirmeyen şampuan, durulanmayan sabun ve ıslak bezler kullanılır.',
    ],
    nurse: 'Enfeksiyon kontrolünün sadeleştirilmiş hâli: nem, temizlik ve el hijyeni. Kapalı bir mekânda mikrop yükünü izlemek, hastane hemşireliğindeki yüzey sürveyansıyla aynı mantığı taşır.',
    sources: [
      { t: 'Checinska Sielaff ve ark. (2019) — Characterization of the total and viable bacterial and fungal communities associated with the International Space Station surfaces (Microbiome)', u: 'https://doi.org/10.1186/s40168-019-0666-x' },
      { t: 'Yamaguchi ve ark. (2014) — Microbial monitoring of crewed habitats in space: current status and future perspectives (Microbes Environ)', u: 'https://doi.org/10.1264/jsme2.me14031' },
      { t: 'Canadian Space Agency — Personal hygiene in space', u: 'https://www.asc-csa.gc.ca/eng/astronauts/living-in-space/personal-hygiene-in-space.asp' },
    ],
  },
};
