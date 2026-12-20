// Nauka (MLM): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Nauka (MLM)',
  en: 'Multipurpose Laboratory Module — Rus çok amaçlı laboratuvar modülü',
  meta: [['Fırlatma', '21 Temmuz 2021 · Proton-M'], ['Boy × çap', '≈ 13,1 m × 4,25 m'], ['Kütle', '≈ 20,4 ton'], ['Bağlı olduğu yer', 'Zvezda’nın nadir (Dünya’ya bakan) kapağı']],
  lead: 'Rus segmentinin en yeni büyük modülü. Zvezda’dan aşağı sarkar; üçüncü Rus uyku kabinini, ikinci Rus tuvaletini, su ve oksijen donanımını ve çalışma yerlerini istasyona ekledi.',
  facts: [
    '21 Temmuz 2021’de fırlatıldı; Pirs ayrıldıktan sonra boşalan yere 29 Temmuz 2021’de kenetlendi.',
    'Kenetlendikten yaklaşık üç saat sonra Nauka’nın iticileri komut verilmeden çalışmaya başladı.',
    'Hacmi yaklaşık 70 m³; kaynaklara göre 21 çalışma yeri, bir eldiven kutusu ve 426 mm’lik bir lumboz içerir.',
    'Avrupa’nın ERA robot kolu Nauka ile birlikte fırlatıldı; Airbus’a göre kol için biri içeride, biri dışarıda iki kumanda istasyonu kuruldu.',
  ],
  nurse: 'Bu modülün öyküsü bir bakım ilkesini gösterir: uyku yeri, tuvalet ve temiz su gibi gündelik gereksinimler karşılanmadan ekibin sağlığı korunamaz. Bir hemşire, “yaşam alanı” donanımını tedavi kadar ciddiye alır.',
  didYouKnow: 'Guinness Dünya Rekorları, 29 Temmuz 2021’de Nauka’nın gelişini “bir uzay istasyonundaki en çok tuvalet” rekoru olarak kaydetti: Zvezda, Tranquility ve Nauka.',
  sources: [
    { t: 'Wikipedia — Nauka (ISS module)', u: 'https://en.wikipedia.org/wiki/Nauka_(ISS_module)' },
    { t: 'NASASpaceflight (2021) — MLM Nauka docks', u: 'https://www.nasaspaceflight.com/2021/07/nauka-docking/' },
    { t: 'Guinness World Records — Most toilets in a space station', u: 'https://www.guinnessworldrecords.com/world-records/676039-most-toilets-in-a-space-station' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  'nauka-kayuta': {
    name: 'Üçüncü Rus kabini (kayuta)',
    en: 'Crew cabin — Каюта',
    cat: 'yasam',
    lead: 'Kozmonotun uyuduğu, eşyalarını sakladığı ve dinlendiği küçük, kapatılabilir oda. Nauka ile Rus tarafındaki uyku yeri sayısı üçe çıktı.',
    facts: [
      'Rus tarafında iki kabin Zvezda’da, biri Nauka’dadır; ABD tarafının kabinleri ise Harmony’de ve Columbus’tadır.',
      'Kabinde kişi uyku tulumuna girer ve süzülerek uyur; küçük bir ekran ya da dizüstü bilgisayar ile kişisel eşyalar için de yer vardır.',
      'Zvezda’daki kabinlerin çevresine ek polietilen koruma konmuştur; radyasyon dozunun yaklaşık %20 azaltılması incelenmiştir.',
      'Zvezda kabinlerinin birer penceresi olduğu, ancak havalandırma ve ses yalıtımının ABD kabinlerinden zayıf olduğu bildirilmiştir.',
    ],
    nurse: 'Uyku, bakımın temel konusudur. Kabinin sessizliği, havalandırması, ışığı ve mahremiyeti uyku kalitesini belirler. Bir hemşire uyku süresini, yorgunluk ve ruh hâli belirtilerini bu koşullarla birlikte değerlendirirdi.',
    didYouKnow: 'Uzay istasyonu kabinleri çoğu kez “telefon kulübesi büyüklüğünde” diye anlatılır (NPR); kesin ölçüleri doğrulanamadı.',
    sources: [
      { t: 'NPR (2021) — International Space Station about to get crowded, and it’s running out of beds', u: 'https://www.npr.org/2021/04/22/989607677/international-space-station-about-to-get-crowded-and-its-running-out-of-beds' },
      { t: 'Shavers ve ark. (2004) — Implementation of ALARA radiation protection on the ISS through polyethylene shielding augmentation of the Service Module Crew Quarters', u: 'https://www.sciencedirect.com/science/article/abs/pii/S0273117704002078' },
      { t: 'Wikipedia — Habitation Module', u: 'https://en.wikipedia.org/wiki/Habitation_Module' },
    ],
  },
  'nauka-asu': {
    name: 'İkinci Rus tuvaleti (ASU)',
    en: 'Second Russian toilet — АСУ',
    cat: 'yasam',
    lead: 'Guinness’e göre Nauka ile istasyondaki tuvalet sayısı üçe çıktı; Tranquility’deki yeni ABD tuvaleti (UWMS) ayrıca sayılırsa sayı değişir. Rus tuvaletinin adı ASU’dur; atıkları fan ve hava akımı toplar.',
    facts: [
      'ABD tarafındaki WHC’nin toplama donanımı, Rus servis modülündeki ASU tasarımından türetilmiştir ve RSC Energia tarafından sağlanmıştır.',
      'Rus tarafında idrar kapları (EDV) dolunca bir Progress aracındaki Rodnik tankına boşaltılır.',
      'Kasım 2021’de Nauka’nın idrar geri dönüşüm sistemi henüz çalışmıyordu; güncel durumu doğrulanamadı.',
      'Guinness, 29 Temmuz 2021’de bir uzay istasyonundaki tuvalet sayısını üç olarak kaydetti: Zvezda, Tranquility ve Nauka.',
    ],
    how: 'Kullanıcı tutamak ve uyluk bantlarıyla kendini sabitler. Fan çalışınca hava akımı idrarı ve katı atığı vücuttan uzaklaştırıp ayrı hatlara yönlendirir.',
    nurse: 'Boşaltım izlemi uzayda da temel hemşirelik gözlemidir. Mahremiyet, hijyen ve kullanım kolaylığı bu kabinde bakım kalitesinin parçasıdır; tasarımın kadın ve erkek kullanıcılara uygun olması kullanımı kolaylaştırır.',
    didYouKnow: 'Aynı tür düzenek yalnız Rus tarafında kalmadı: ABD tuvaletinin toplama bölümü de bu tasarımdan doğdu.',
    sources: [
      { t: 'NASA (ICES-2021-035) — ISS Waste and Hygiene Compartment: idrar toplama ve ön işlem', u: 'https://ntrs.nasa.gov/api/citations/20210015724/downloads/ICES%20WHC%202021_final.pdf' },
      { t: 'Guinness World Records — Most toilets in a space station', u: 'https://www.guinnessworldrecords.com/world-records/676039-most-toilets-in-a-space-station' },
      { t: 'TASS (2021) — Nauka’da deneyler yakında başlayabilir', u: 'https://tass.com/science/1361289' },
      { t: 'NPR (2021) — International Space Station about to get crowded, and it’s running out of beds', u: 'https://www.npr.org/2021/04/22/989607677/international-space-station-about-to-get-crowded-and-its-running-out-of-beds' },
    ],
  },
  'nauka-pencere': {
    name: 'Büyük lumboz',
    en: 'Large observation window — Иллюминатор',
    cat: 'gozlem',
    lead: 'Nauka’nın gözlem penceresi. Çapı kaynaklarda 426 mm olarak geçer; kıç tarafta, alt (nadir) kapağa doğru yer alır.',
    facts: [
      'Wikipedia, pencereyi Destiny’nin Dünya’ya bakan penceresine benzer büyük bir gözlem penceresi olarak tanımlar.',
      'Çap değeri (426 mm) tek kaynaktan gelir; kesin ölçü ikinci bir kaynakla doğrulanamadı.',
      'Pencere, istasyonun Dünya’ya bakan (nadir) ucuna yakın konumdadır.',
    ],
    nurse: 'Uzun süreli yalıtımda dış dünyayla görsel temas ruhsal iyi oluşa katkı sağlayabilir. Bir hemşire bunu bakım planında mola, rutin ve sosyal destekle birlikte düşünür.',
    sources: [
      { t: 'Wikipedia — Nauka (ISS module)', u: 'https://en.wikipedia.org/wiki/Nauka_(ISS_module)' },
      { t: 'RussianSpaceWeb — MLM / FGB-2', u: 'https://www.russianspaceweb.com/iss_fgb2.html' },
    ],
  },
  'era-konsol': {
    name: 'ERA kumanda istasyonu',
    en: 'European Robotic Arm — control station',
    cat: 'sistem',
    lead: 'Avrupa Robot Kolu’nun (ERA) içerideki kumanda yeri; modeldeki görünümü temsilîdir. Kol, Nauka’nın dışında Rus segmentine hizmet eder.',
    facts: [
      'ERA, yedi serbestlik dereceli, yer değiştirebilen bir robot koldur ve Rus segmentine hizmet eder.',
      'Nauka ile birlikte 21 Temmuz 2021’de fırlatıldı; Airbus’a göre iki kumanda istasyonu kuruldu: biri içeride, biri dışarıda.',
      '4 Mayıs 2023’te ERA, harici hava kilidini Nauka’ya taşıyıp yerleştirdi.',
    ],
    how: 'Operatör kolu içeriden bir dizüstü bilgisayarla yönetir; ekranda kolun ve çevresinin bilgisayar modeli görünür. Uzay yürüyüşçüleri için ayrıca bir dış kumanda paneli vardır. Kol, uçlarını sırayla tutup bırakarak istasyon üzerinde yürüyebilir.',
    sources: [
      { t: 'Wikipedia — Nauka (ISS module)', u: 'https://en.wikipedia.org/wiki/Nauka_(ISS_module)' },
      { t: 'ESA — European Robotic Arm', u: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station/European_Robotic_Arm' },
      { t: 'Engineering News (2021) — Airbus integrates robotic arm on new module', u: 'https://www.engineeringnews.co.za/article/airbus-integrates-robotic-arm-on-new-module-for-international-space-station-2021-07-05' },
      { t: 'ESA (2019) — External control interface for European Robotic Arm', u: 'https://esa.int/ESA_Multimedia/Images/2019/09/External_control_interface_for_European_Robotic_Arm' },
    ],
  },
  glavboks: {
    name: 'Eldiven kutusu (Glavbox)',
    en: 'Glovebox — Главбокс',
    cat: 'bilim',
    lead: 'Kapalı bir çalışma haznesi. Operatör ellerini haznenin ön yüzündeki eldivenlere sokar; içerideki malzemeye dokunur ama kabin havasıyla karışmasına izin vermez.',
    facts: [
      'Nauka’nın donanımı arasında bir eldiven kutusu bulunduğu bildirilir; ayrıntılı teknik bilgi bulunamadı.',
      'ESA’ya göre eldiven kutularındaki eldivenler; malzeme bilimi, biyoteknoloji, akışkanlar bilimi, yanma ve kristal büyütme deneylerinde hazneye erişimi sağlar.',
      'İstasyondaki başka bir eldiven kutusu (Portable Glovebox), biyolojik malzemenin bulaşmasını önlemek için iki kat koruma sağlar.',
    ],
    how: 'Genel ilke: hazne kabin havasından ayrı tutulur, numune geçiş odasından girer. Ağırlıksız ortamda sıvı damlaları ve tozlar süzülür; hazne bunları içeride tutar.',
    nurse: 'Aseptik teknik ve biyogüvenlik kabini mantığına benzer: bulaşı kaynağında tutmak, çalışma alanını temiz bölgeden ayırmak. Hemşire için ortak ilke “bariyer”dir.',
    sources: [
      { t: 'ESA — Microgravity Science Glovebox', u: 'https://www.esa.int/esaHS/ESAJVYG18ZC_research_0.html' },
      { t: 'ISS National Lab — Portable Glovebox', u: 'https://issnationallab.org/?p=48312' },
      { t: 'Wikipedia — Nauka (ISS module)', u: 'https://en.wikipedia.org/wiki/Nauka_(ISS_module)' },
    ],
  },
  'nauka-su': {
    name: 'İdrardan su geri kazanım sistemi',
    en: 'Urine water regeneration — регенерация воды из урины',
    cat: 'sistem',
    lead: 'Rus tarafının idrardan içme suyu elde eden donanımı. Nauka’ya kurulduğu bildirilir; Kasım 2021’de henüz çalışmıyordu, güncel durumu doğrulanamadı.',
    facts: [
      'Nauka’ya idrardan su ve sudan oksijen elde eden sistemlerin kurulduğu bildirilir.',
      'Kasım 2021’de Anton Shkaplerov, sistemin yakında çalışabileceğini ve istasyona ek su sağlayabileceğini söyledi.',
      '2024 tarihli bir derlemeye göre “Separation” deneyinde iki deneysel sistem test edildi: biri küçük araştırma modülünde, biri Nauka’da; 2018–2023 sonuçları özetlendi.',
      'Rus tarafı suyu gümüş iyonuyla, ABD tarafı iyotla dezenfekte eder.',
    ],
    nurse: 'Su güvenliği ve hidrasyon izlemi hemşirelik bakımının parçasıdır. İyotlu suyu içen 134 astronotta TSH geçici yükselmiş, ancak klinik tiroid hastalığıyla ilişki bulunmamıştır; bu yüzden biyosit seçimi de sağlık izleminin konusudur.',
    sources: [
      { t: 'TASS (2021) — Nauka’da deneyler yakında başlayabilir', u: 'https://tass.com/science/1361289' },
      { t: 'Bobe ve Dedkov (2024) — İdrardan su geri kazanım sistemi test sonuçları derlemesi', u: 'https://www.gctc.ru/media/files/Periodicheskie_izdaniya/ppk_2024_1_total_50/10_bobe_dedkov.pdf' },
      { t: 'NASA (ICES-2019) — ISS water biocides', u: 'https://ntrs.nasa.gov/api/citations/20190027342/downloads/20190027342.pdf' },
    ],
  },
  'nauka-is-istasyonlari': {
    name: 'Deney iş istasyonları',
    en: 'Experiment workstations — рабочие места',
    cat: 'bilim',
    lead: 'Nauka, Rus segmentinin ana laboratuvarı olarak tasarlandı. Kaynaklara göre modülde 21 çalışma yeri bulunur.',
    facts: [
      'Nauka’da deney yapılır, bilimsel cihaz depolanır; gerektiğinde yedek servis modülü olarak da kullanılabilir.',
      'Çalışma yeri sayısı (21) yalnızca ikincil bir kaynakta geçer; kesin sayı doğrulanamadı.',
      'Kasım 2021’de bir kozmonot, Nauka’da deneylerin yakında başlayabileceğini söyledi.',
    ],
    nurse: 'Çalışma yerinin ergonomisi önemlidir: istasyonda arka plan gürültüsü 56–69 dBA ölçülmüştür. Bir hemşire duruş, gürültü, ayak tutamağı ve yorgunluğu birlikte düşünür; uzun mesai, yaralanma ve dikkat hatası riskini artırır.',
    sources: [
      { t: 'Wikipedia — Nauka (ISS module)', u: 'https://en.wikipedia.org/wiki/Nauka_(ISS_module)' },
      { t: 'TASS (2021) — Nauka’da deneyler yakında başlayabilir', u: 'https://tass.com/science/1361289' },
      { t: 'NASA — Acoustic Issues in Human Spaceflight', u: 'https://ntrs.nasa.gov/citations/20100031889' },
    ],
  },
  'nauka-kargo': {
    name: 'Kargo transfer çantaları',
    en: 'Cargo Transfer Bags (CTB) — грузовые сумки',
    cat: 'yasam',
    lead: 'Duvara bantla bağlanmış beyaz kumaş çantalar. İstasyondaki malzemenin çoğu bu çantalarda taşınır ve saklanır; bağlanmazsa süzülüp uzaklaşır.',
    facts: [
      'Tek bir çanta yaklaşık 50 × 42 × 25 cm boyundadır; yarım, çift ve üçlü boyları da vardır.',
      'Çantalar iç bölmeli, fermuarlı ve file tutuculu Nomex kumaştandır.',
      'Boş ağırlıkları yarım boy için 1,0 kg, tek boy için 1,81 kg, çift boy için 2,04 kg ve üçlü boy için 2,81 kg’dır.',
    ],
    nurse: 'Malzeme yönetimi bakımın bir parçasıdır: hangi sarf malzemesinin nerede olduğu, hangisinin tükendiği ve hangisinin tarihinin geçtiği bilinmelidir. Rus tarafında tıbbi envanter, IBMP’nin yazılımıyla izlenir.',
    sources: [
      { t: 'NASA (NTRS 20160002631) — Cargo Transfer Bag', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
    ],
  },
};
