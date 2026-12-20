// Destiny (ABD Laboratuvarı): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Destiny (ABD Laboratuvarı)',
  en: 'US Laboratory — bilim, sağlık ve egzersiz modülü',
  meta: [['Fırlatma', '7 Şubat 2001 · STS-98 Atlantis'], ['Boy × çap', '≈ 8,5 m × 4,3 m'], ['Raf yuvası', '24 (13 bilim, 11 sistem)'], ['Bağlantılar', 'Unity (kıç) · Harmony (ileri)']],
  lead: 'ABD’nin istasyondaki ana araştırma laboratuvarı. Dört duvarı raflarla kaplıdır; bilim kabinlerinin yanında egzersiz bisikleti de buradadır. Modelde tıbbi malzeme de bu koridora yerleştirilmiştir.',
  facts: [
    'Raflar dört duvara (zemin, tavan, iskele, sancak) dizilir; her duvarda altı raf bulunur.',
    'Rafların ölçüleri standarttır; bu sayede raf, kargo aracıyla gelip yerine takılarak değiştirilebilir.',
    'Nadir yönündeki WORF penceresi, Dünya’yı en yüksek optik kaliteyle gözlemeye imkân verir.',
    'Egzersiz bisikleti CEVIS’in Destiny’de kullanıldığı belgelidir. CMRS, OED ve ilaç çantaları modelde bu modüle yerleştirildi; bu donanımın modeldeki yeri temsilîdir.',
  ],
  nurse: 'Bir hemşire gözüyle modeldeki bu koridor bir “bakım koridoru”dur: acil müdahale seti, ilaç ve tanı çantaları, kan örneği dondurucusu ve egzersiz bisikleti birkaç metre arayla dizilidir.',
  didYouKnow: 'Destiny, 2001’de istasyona bağlandığında ABD’nin yörüngedeki ilk kalıcı araştırma laboratuvarı oldu; adı “kader” anlamına gelir.',
  sources: [
    { t: 'NASA — Destiny Laboratory Module', u: 'https://www.nasa.gov/international-space-station/destiny-laboratory-module' },
    { t: 'Wikipedia — Destiny (ISS module)', u: 'https://en.wikipedia.org/wiki/Destiny_(ISS_module)' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  msg: {
    name: 'Mikro Yer Çekimi Bilim Eldivenli Kabini (MSG)',
    en: 'Microgravity Science Glovebox',
    cat: 'bilim',
    code: 'LAB1S2',
    lead: 'Tehlikeli ya da dağılabilecek malzemeyle güvenle çalışmak için kapalı bir hazne. Astronot ellerini eldivenlere geçirir; içerideki sıvı, toz ve duman modülün havasına karışmaz.',
    facts: [
      'Çalışma hacmi yaklaşık 255 litredir.',
      'İki kademeli sızdırmazlık vardır: eldivenli kapalı hazne ve içindeki filtreli, devridaimli hava.',
      'ESA’ya göre kabin Şubat 2008’den sonra Columbus’a taşınmış, sonra yeniden Destiny’ye alınmıştır.',
      'NASA, IVGen Mini adlı damar içi sıvı üretim deneyinin MSG’ye sığacak şekilde tasarlandığını bildirmiştir.',
    ],
    how: 'Eldivenler kabinin ön yüzündeki yuvalara sabittir. Deney içeride kurulur, pencereden ve kamerayla izlenir; hava kabinden dışarı akmaz.',
    nurse: 'Aseptik teknik de aynı fikre dayanır: temiz alanı çevreden ayırıp eldivenle çalışmak. Steril sıvı üretimi gibi işlerin uzayda böyle kapalı bir alanda yapılması hemşirelik açısından tanıdık bir mantıktır.',
    sources: [
      { t: 'ESA — Microgravity Science Glovebox', u: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Columbus/Microgravity_Science_Glovebox' },
      { t: 'NASA GIPOC — Microgravity Science Glovebox', u: 'https://gipoc.grc.nasa.gov/wp/msg' },
    ],
  },

  cir: {
    name: 'Yanma Bütünleşik Rafı (CIR)',
    en: 'Combustion Integrated Rack',
    cat: 'bilim',
    code: 'LAB1S3',
    lead: 'Uzayda ateşin nasıl yandığını incelemek için tasarlanmış raf. Yer çekimi olmadığında alev küre biçimine yaklaşır ve Dünya’dakinden çok farklı davranır.',
    facts: [
      'Yaklaşık 100 litrelik bir yanma odası vardır.',
      'ISS’te yanma araştırmasına ayrılmış tek raftır.',
      'Kasım 2008’de STS-126 ile istasyona taşınmıştır.',
      'Akışkan ve Yanma Tesisi’nin (FCF) parçasıdır; uzaktan, Ohio’daki Glenn Araştırma Merkezi’nin GIPOC ünitesinden işletilir.',
    ],
    how: 'Oda kapatılır, yakıt ve gaz karışımı ayarlanır, ateşleyici çalışır; kameralar alevi izler. Sonuçlar yerdeki ekibe aktarılır.',
    didYouKnow: 'Mikro yer çekiminde sıcak hava yükselmediği için alev yukarı doğru uzamaz; bu yüzden alev çoğu zaman mavi ve yuvarlak görünür.',
    sources: [
      { t: 'NASA GIPOC — Fluids and Combustion Facility: CIR', u: 'https://gipoc.grc.nasa.gov/wp/fcf-cir' },
      { t: 'NASA Glenn — Fluids and Combustion Facility', u: 'https://www.nasa.gov/glenn/glenn-expertise-space-exploration/physical-sciences-program/fluids-combustion-facility/' },
    ],
  },

  msrr: {
    name: 'Malzeme Bilimi Araştırma Rafı (MSRR)',
    en: 'Materials Science Research Rack',
    cat: 'bilim',
    code: 'LAB1O3',
    lead: 'Metal ve seramik gibi malzemeleri çok yüksek sıcaklıkta eritip katılaştıran bir fırın rafı. Yer çekimsiz ortamda oluşan yapı, Dünya’dakinden daha düzgün incelenebilir.',
    facts: [
      'NASA ile ESA’nın ortak geliştirdiği raf, Ağustos 2009’da STS-128 ile istasyona taşınmıştır.',
      'ESA’nın Materials Science Laboratory fırınları (LGF ve SQF) bu rafa takılır.',
      'Numune kartuşları 1.400 °C’ye kadar ısıtılabilir.',
      'NASA’nın 2016 tarihli bir raporu, rafın 1.400 saatten uzun süre çalıştığını bildirmektedir.',
    ],
    how: 'Numune bir kartuşa konup fırına takılır. Kartuş ısıtılır, soğutulur ve gerekirse Dünya’ya gönderilir; yerdeki ekip numuneden kesit alarak inceler.',
    didYouKnow: 'Yer çekimsiz ortamda çökelme ve ısıl akımlar azalır; bu yüzden malzemenin gerçek yapısı daha az karışmış biçimde incelenebilir.',
    sources: [
      { t: 'NASA — MSRR bilgi formu', u: 'https://www.nasa.gov/sites/default/files/380893main_MSRR_factsheet.pdf' },
      { t: 'NASA NTRS — MSRR durum raporu (2016)', u: 'https://ntrs.nasa.gov/api/citations/20160013346/downloads/20160013346.pdf' },
    ],
  },

  melfi: {
    name: 'Eksi 80 Derece Dondurucu (MELFI)',
    en: 'Minus Eighty-Degree Laboratory Freezer for ISS',
    cat: 'saglik',
    lead: 'Kan, tükürük ve idrar gibi biyolojik örnekleri soğuk zincirde tutan dondurucu. Örnekler dönüş araçlarıyla Dünya’ya inene kadar burada bekler.',
    facts: [
      'ESA için Air Liquide tarafından yapılmıştır.',
      'Dört bölmesi −98 °C ile +4 °C arasında ayarlanabilir.',
      'Soğutma, azotlu bir Brayton çevrimiyle sağlanır.',
      'Üç MELFI vardır: biri Destiny’de, ikisi Kibō’da.',
    ],
    how: 'Mürettebat kan örneğini alıp santrifüjler; ayrılan plazma ya da serum etiketlenip MELFI’ye konur. Örnek Dünya’ya inene dek donmuş kalır.',
    nurse: 'Preanalitik süreç burada da tanıdıktır: doğru tüp, doğru etiket, doğru sıcaklık. Örnek bozulursa sonuç da güvenilmez olur. Hemşirelik gözüyle soğuk zincirin kırılmaması, buradaki işin en kritik adımıdır.',
    didYouKnow: 'ESA’nın bir videosu dondurucuyu “bilim o kadar soğuk ki donuyor” diye tanıtır; içindeki bilimin bir bölümü astronotların kendi sağlığına ilişkin örneklerdir.',
    sources: [
      { t: 'Wikipedia — Minus Eighty Degree Laboratory Freezer for ISS', u: 'https://en.wikipedia.org/wiki/Minus_Eighty_Degree_Laboratory_Freezer_for_ISS' },
      { t: 'ESA — Science so cool it is freezing', u: 'https://www.esa.int/ESA_Multimedia/Videos/2021/07/Science_so_cool_it_is_freezing' },
    ],
  },

  worf: {
    name: 'Pencere Gözlem Araştırma Tesisi (WORF)',
    en: 'Window Observational Research Facility',
    cat: 'gozlem',
    code: 'LAB1D3',
    lead: 'Destiny’nin Dünya’ya bakan penceresine yerleştirilmiş gözlem rafı. Pencere, insanlı bir uzay aracında uçmuş en yüksek optik kaliteli camdır.',
    facts: [
      'Nisan 2010’da STS-131 ile istasyona getirilmiştir.',
      'Rafı Boeing yapmıştır; NASA’nın Marshall Uzay Uçuş Merkezi işletir.',
      'Dış kepenk WORF kontrollerinden açılır.',
      'Raf, kamera ve sensörleri pencerede sabit bir konumda tutar.',
    ],
    how: 'Kepenk açılır, kamera ya da sensör cama sabitlenir. Dünya’nın görüntüleri, istasyonun hızıyla akan bir şerit olarak kaydedilir.',
    didYouKnow: 'WORF kısaltması, Star Trek dizisindeki Klingon subayı Worf’un adıyla aynıdır; Space.com bu benzerliği haber yapmıştır.',
    sources: [
      { t: 'NASA — Window Observational Research Facility', u: 'https://science.nasa.gov/earth/earth-observatory/iss-window-observational-research-facility/' },
      { t: 'Wikipedia — Window Observational Research Facility', u: 'https://en.wikipedia.org/wiki/Window_Observational_Research_Facility' },
      { t: 'Space.com — Star Trek’in Worf’u ve uzay istasyonu deneyi', u: 'https://www.space.com/41491-star-trek-worf-space-station-experiment.html' },
    ],
  },

  cevis: {
    name: 'Egzersiz Bisikleti (CEVIS)',
    en: 'Cycle Ergometer with Vibration Isolation and Stabilization',
    cat: 'egzersiz',
    lead: 'Titreşim yalıtımlı, sabitlenmiş kondisyon bisikleti. Modelde, 2001’den 2023’e kadar kullanılan CEVIS görülür; 2023’te yerini yeni nesil FERGO aldı.',
    facts: [
      'CEVIS’te güç 25–350 W, pedal hızı 50–120 devir/dakika aralığında ayarlanıyordu.',
      'İki pasif titreşim yalıtım kutusu (IVIS) bisikleti istasyondan yalıtıyor, pedal çevirmenin istasyonu ve yakındaki deneyleri sarsmasını önlüyordu.',
      'Sürücü kemerli bir koltuğa bağlanabiliyor ya da süzülüp çerçeveden tutunabiliyordu.',
      'CEVIS 2001’de hizmete girdi; üreticisine ve ESA’ya göre 2023’te yerini FERGO aldı. 46 astronotun uçuş verisinde ortanca seans sayısı 65, seans süresi 26 dakikadır.',
      'Ortalama kalp hızı 135 atım/dakikadır; sürenin %76’sı tepe kalp hızının %70’inin üzerinde geçmiştir.',
    ],
    how: 'Astronot bisiklete kendini bağlar, pedalları çevirir. Kalp hızı izlenir; protokole göre yük dakikalar içinde artırılıp azaltılır.',
    nurse: 'Kalp hızı ve algılanan zorluk, egzersiz reçetesini izlemenin iki temel ölçütüdür. Hemşirelik bilgisi burada hedef nabız bölgesini, seans süresini ve egzersiz sonrası baş dönmesi gibi yakınmaları izlemeye yarar.',
    didYouKnow: 'Aynı çalışmada ortanca pedal hızı 78 devir/dakika, ortanca güç 137 W bulunmuştur.',
    sources: [
      { t: 'npj Microgravity (2023) — ISS’te CEVIS ve egzersiz verisi', u: 'https://doi.org/10.1038/s41526-023-00256-5' },
      { t: 'NASA NTRS — CEVIS değerlendirmesi (2023)', u: 'https://ntrs.nasa.gov/citations/20230007815' },
      { t: 'NASA — Mark Vande Hei egzersiz bisikletini kuruyor', u: 'https://www.nasa.gov/image-article/astronaut-mark-vande-hei-sets-up-space-stations-exercise-bicycle' },
      { t: 'Danish Aerospace (2023) — New Danish-produced ergometer becomes operational on the ISS', u: 'https://danishaerospace.com/en/news/new-danishproduced-ergometer-becomes-operational-on-the-iss' },
      { t: 'ESA (2023) — FERGO bike installed on the International Space Station', u: 'https://www.esa.int/ESA_Multimedia/Images/2023/11/FERGO_bike_installed_on_the_International_Space_Station' },
    ],
  },

  'rws-lab': {
    name: 'Robotik Çalışma İstasyonu (RWS)',
    en: 'Robotics Workstation',
    cat: 'sistem',
    lead: 'Canadarm2 robot kolunu ve istasyonun hareketli servis sistemini yöneten çalışma masası. İki elle iki farklı kumanda kolu kullanılır.',
    facts: [
      'Kumandalar: dönme kolu (RHC), öteleme kolu (THC), ekran-kontrol paneli (DCP) ve bir PCS dizüstü bilgisayarı.',
      'İstasyonda iki RWS bulunur: biri Destiny’de, biri Cupola’da.',
      'İlk kez 2001’de, Canadarm2 henüz fırlatılmadan önce paketten çıkarılmıştır.',
      'Canadarm2 17 m boyunda ve 7 eklemlidir. Günümüzde robot işlemlerinin çoğu yerden komutla yapılır.',
    ],
    how: 'Bir el robot kolun ucunu döndürür, öbürü onu öteler. Operatör kolu ekranlardaki kamera görüntülerinden izler; Cupola’daki istasyonda pencereden de bakabilir.',
    didYouKnow: 'Canadarm2 Kanada Uzay Ajansı’nın yapımıdır; robot kol istasyonda bir uçtan öbür ucuna adım adım “yürüyebilir”.',
    sources: [
      { t: 'NASA — Destiny’deki robotik çalışma istasyonu', u: 'https://www.nasa.gov/image-article/robotic-workstation-destiny-lab/' },
      { t: 'Kanada Uzay Ajansı (2021) — Canadarm2: 20 years of Canadian space robotics on the ISS', u: 'https://www.asc-csa.gc.ca/eng/blog/2021/04/28/canadarm2-20-years-of-canadian-space-robotics-on-the-iss.asp' },
      { t: 'NASA — Mobile Servicing System', u: 'https://www.nasa.gov/international-space-station/mobile-servicing-system/' },
    ],
  },

  cmrs: {
    name: 'Tıbbi Sabitleme Platformu (CMRS)',
    en: 'Crew Medical Restraint System',
    cat: 'saglik',
    lead: 'Hastayı sabitleyen sert bir platform. Yer çekimi olmadığında hasta da kurtarıcı da süzülür; kalp masajı ve diğer acil girişimler için ikisinin de sabitlenmesi gerekir.',
    facts: [
      'Sert reçineden yapılmıştır; omurgayı sabitler, taşımaya elverişlidir ve defibrilasyon için elektriksel yalıtım sağlar.',
      'V-kemer, üst ve alt gövde kayışları, baş desteği ve bakım verenin kayışları vardır.',
      'Koltuk raylarına yaklaşık 2 dakikada sabitlenir.',
      'İlk kez 1997’de STS-81’de uçmuştur.',
      'Hinkelbein ve ark. 2020 kılavuzu, ilk temel yaşam desteğinde Evetts-Russomano yöntemini; hasta CMRS’ye sabitlendiğinde ise “amuda kalkma” (handstand) yöntemini önerir.',
    ],
    how: 'Hasta platforma bağlanır. Kurtarıcı hastanın yanında baş aşağı durur, ayaklarını tavana dayar ve kollarını göğüs kemiğine sabit tutarak bastırır.',
    nurse: 'Kaliteli kompresyon hız ve derinlikle ölçülür: bir hemşire 100–120/dk hızı ve 5–6 cm derinliği arar. Uzayda bu kuvveti yer çekimi değil, kurtarıcının kollarının ve gövdesinin duruşu sağlar.',
    didYouKnow: '2003’teki bir parabolik uçuş çalışmasında amuda kalkma yöntemi, denenen üç pozisyon içinde en derin kompresyonu sağladı: yaklaşık 4,0 cm. Bu, bugünkü 5–6 cm hedefinin altındadır.',
    sources: [
      { t: 'NASA — Crew Medical Restraint System (CMRS)', u: 'https://spaceflight.nasa.gov/history/shuttle-mir/science/lsrm/sc-lsrm-cmrs.htm' },
      { t: 'Hinkelbein ve ark. (2020) — Cardiopulmonary resuscitation (CPR) during spaceflight: a guideline for CPR in microgravity', u: 'https://doi.org/10.1186/s13049-020-00793-y' },
      { t: 'Jay ve ark. (2003) — CPR effectiveness in microgravity: comparison of three positions and a mechanical device', u: 'https://pubmed.ncbi.nlm.nih.gov/14620476/' },
    ],
  },

  aed: {
    name: 'Defibrilatör (OED) ve Solunum Destek Paketi',
    en: 'AED and Respiratory Support Pack',
    cat: 'saglik',
    lead: 'Kalp durmasında kullanılan otomatik eksternal defibrilatör (OED; İngilizce kaynaklarda AED) ve solunum destek paketi. İstasyondan hastaneye ulaşmak saatler sürer; ilk dakikaları ekip kendisi yönetir.',
    facts: [
      'LIFEPAK 1000, Temmuz 2008’de ISS’in ilk OED’si olarak devreye alınmıştır; az eğitim gerektirdiği için seçilmiştir. Güncel model doğrulanamamıştır.',
      'Solunum Destek Paketi, solunumu aniden bozulan bir mürettebat üyesini canlandırmak ya da desteklemek için NASA’nın tıbbi sistemine konmuştur.',
      'NASA’nın 2016 tarihli acil durum el kitabı, pakette non-rebreather maske ve ambu balon bulunduğunu belirtir.',
      'Cihaz sesli komutlarla yönlendirir; yalnızca şok gerektiren bir ritim saptarsa şok önerir, şoku kullanıcı düğmeye basarak verir.',
    ],
    how: 'Elektrotlar göğüse yapıştırılır. Cihaz ritmi çözümler ve gerekirse şok önerir; şok sırasında kimse hastaya dokunmaz.',
    nurse: 'Temel yaşam desteği dizisi burada da aynıdır: bilinç, solunum, kompresyon, OED. İki kişi yan yana çalışır; biri göğüs kompresyonu yapar, öteki cihazı ve solunum desteğini yönetir.',
    sources: [
      { t: 'DAIC (2008) — NASA selects LIFEPAK 1000 defibrillator from Physio-Control as first AED in space', u: 'https://www.dicardiology.com/content/nasa-selects-lifepak-1000-defibrillator-physio-control-first-aed-space' },
      { t: 'NASA — ISS Medical Emergency Manual (2016)', u: 'https://www.governmentattic.org/19docs/NASA-ISSmedicalEmergManual_2016.pdf' },
      { t: 'Kaczka ve Beck (2004) — Mechanical ventilation in orbit: emphasis on closed-loop ventilation', u: 'https://doi.org/10.1016/j.rcc.2004.04.001' },
    ],
  },

  'ilac-cantalari': {
    name: 'İlaç ve Tıbbi Malzeme Çantaları',
    en: 'Medical Packs',
    cat: 'saglik',
    lead: 'ISS’in “eczanesi”: renk kodlu yumuşak çantalara bölünmüş ilaç ve tıbbi malzemeler. Çantanın rengine bakıp içindeki grubu anlamak, acil durumda zaman kazandırır.',
    facts: [
      'Dokuz çanta vardır: acil, rahatlık, oral, topikal/enjektabl, tanı, küçük tedavi, tıbbi malzeme, damar yolu malzemesi ve hekim donanımı.',
      '2016 el kitabında renkler: beyaz Convenience, mor Oral, kırmızı Emergency, mavi Diagnostic, kahverengi Topical/Injectable, yeşil Medical Supply.',
      'NASA’nın 2023 formülerine göre 5 kitte 111 ilaç (106 ayrı ürün) bulunur.',
      'Raf ömrü verisi olan 91 üründen 54’ünün Dünya’daki raf ömrü 36 ay ya da daha kısa olarak bildirilmiştir.',
      'Uyku ilacı kullanımının yerdekine göre yaklaşık on kat yüksek olduğu bildirilmiştir (Wotring, 2015).',
    ],
    how: 'Olay bildirilince uçuş hekimi ya da yerdeki ekip çantanın ve prosedürün adını söyler. Çanta açılır, ilaç blister ambalajdan çıkarılır ve kullanım kaydedilir.',
    nurse: 'İlaç yönetimindeki “doğru ilaç, doğru doz” kuralı burada da geçerlidir. Hemşirelik gözüyle uyku ilaçlarının sık kullanımı ve raf ömrü dolmak üzere olan ilaçların envanteri izlenmesi gereken konulardır.',
    sources: [
      { t: 'NASA — ISS Medical Emergency Manual (2016)', u: 'https://www.governmentattic.org/19docs/NASA-ISSmedicalEmergManual_2016.pdf' },
      { t: 'npj Microgravity (2024) — Uzay uçuşunda ilaçlar', u: 'https://www.nature.com/articles/s41526-024-00414-3' },
      { t: 'NASA OCHMO — Farmasötikler teknik özeti', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-006-pharmaceuticals.pdf' },
      { t: 'Wotring (2015) — Medication use by U.S. crewmembers on the International Space Station', u: 'https://doi.org/10.1096/fj.14-264838' },
    ],
  },

  'tani-cantasi': {
    name: 'Tıbbi Tanı Çantası (MDP)',
    en: 'Medical Diagnostic Pack',
    cat: 'saglik',
    lead: 'Mürettebatın muayene aletlerini taşıyan mavi çanta. Uzak bir hekimin yönlendirmesiyle temel bulgular burada ölçülür.',
    facts: [
      '2016 el kitabında tanı çantası mavi renkle gösterilir.',
      'i-STAT cihazı parmak ucundan alınan kanda iki dakikadan kısa sürede sonuç verir: Na, K, glukoz, iyonize kalsiyum, pH, hematokrit.',
      'Ultrason taşınabilir bir cihazla yapılır; Eylül 2025’te gelen GE Vivid iq, 2011’den beri kullanılan Vivid q’nun yerini almıştır.',
      'Çantanın ayrıntılı içeriği doğrulanamamıştır; modeldeki tansiyon aleti, stetoskop, nabız oksimetresi ve ateş ölçer temsilîdir.',
    ],
    how: 'Bir mürettebat üyesi ölçümleri yapar, değerleri görev kontrol merkezine bildirir. Gerektiğinde ultrason görüntüleri uzaktaki hekime iletilir.',
    nurse: 'Yaşamsal bulgular tanının ilk basamağıdır: nabız, solunum, tansiyon, ateş, SpO₂. Uzaktan yönlendirmede doğru ölçüm tekniği ve net bildirim, sonucun yararlı olmasını belirler.',
    sources: [
      { t: 'Lewandowski ve ark. (2024) — Uzayda tanı ve tedavi', u: 'https://doi.org/10.3389/frspt.2024.1384457' },
      { t: 'Marshburn ve ark. (2014) — New heights in ultrasound: first report of spinal ultrasound from the International Space Station', u: 'https://pubmed.ncbi.nlm.nih.gov/24135505/' },
      { t: 'GE HealthCare (2025) — GE HealthCare’s Vivid iq ultrasound system launches to the International Space Station', u: 'https://www.gehealthcare.com/en/about/newsroom/press-releases/taking-innovative-technology-to-the-final-frontier-ge-healthcares-vivid-iq-ultrasound-system-launches-to-the-international-space-station' },
      { t: 'NASA — ISS Medical Emergency Manual (2016)', u: 'https://www.governmentattic.org/19docs/NASA-ISSmedicalEmergManual_2016.pdf' },
    ],
  },

  express: {
    name: 'EXPRESS Rafı',
    en: 'EXPRESS Rack',
    cat: 'bilim',
    code: 'LAB1O2',
    lead: 'Küçük deneylerin takılıp çıkarıldığı çok amaçlı raf. Dolaplar, elektrik, soğutma, ısıtma ve veri bağlantısı sağlar; deneyler yerdeki kontrol merkezinden yürütülür.',
    facts: [
      'En fazla sekiz dolap ve iki çekmece alır; güç, soğutma, ısıtma ve veri verir.',
      'Mekik orta güverte dolaplarını ve ISIS çekmecelerini kabul eder.',
      'Deneyler Alabama’daki Marshall Uzay Uçuş Merkezi’nin POIC biriminden işletilir.',
      'EXPRESS raflarının toplam çalışma süresi 1 milyon saati aşmıştır.',
    ],
    how: 'Deney dolabı yuvaya itilir, kablolar takılır; raf elektriği ve veriyi sağlar. Dolabı çıkarmak ve yenisini takmak kolay olduğundan çok sayıda küçük deney aynı raftan geçer.',
    didYouKnow: 'Adındaki “EXPRESS”, İngilizce EXpedite the PRocessing of Experiments to the Space Station ifadesinin kısaltmasıdır; amaç deneylerin istasyona hızla ulaşmasıdır.',
    sources: [
      { t: 'NASA — EXPRESS rafları 1 milyon saat hizmeti geçti', u: 'https://www.nasa.gov/news-release/nasa-express-racks-achieve-1-million-hours-of-service-on-space-station/' },
      { t: 'NASA — Son EXPRESS rafı istasyona gidiyor', u: 'https://www.nasa.gov/missions/station/last-of-nasas-vital-versatile-science-express-racks-heads-to-space-station/' },
      { t: 'NASA NTRS — EXPRESS Rafı', u: 'https://ntrs.nasa.gov/citations/20080013595' },
    ],
  },

  'destiny-acil': {
    name: 'Acil Durum Köşesi (PBA ve söndürücü)',
    en: 'Emergency Equipment: PBA and Fire Extinguisher',
    cat: 'guvenlik',
    lead: 'Duman ya da yangın durumunda kullanılan taşınabilir solunum cihazı ve yangın söndürücü. Turuncu torba, kullanıcıya kısa süreli temiz oksijen verir.',
    facts: [
      'Taşınabilir Solunum Cihazı (PBA) 15 dakikalık bir oksijen tüpü ve yaklaşık 9 metrelik (30 ft) hortumla çalışır.',
      'ABD modüllerinde uzun süre karbondioksitli söndürücüler kullanıldı; NASA, su sisi püskürten yeni söndürücüleri 2016’ya kadar istasyona gönderdi.',
      'Kabin yangınlarında su sisi, raf yangınlarında CO₂ önerilir.',
      '2001’de laboratuvarda iki PBA ve iki taşınabilir söndürücü bulunuyordu.',
    ],
    how: 'Acil durumda PBA’nın maskesi takılır, oksijen tüpü açılır. Söndürücü yangın türüne göre seçilir; amaç yangını kontrol etmek ve solunumu korumaktır.',
    nurse: 'Duman solunumunda ilk hedef hava yolunu ve oksijenlenmeyi korumaktır. Hemşirelik değerlendirmesinde yangın sonrası öksürük, ses kısıklığı ve nefes darlığı aranır.',
    sources: [
      { t: 'Clements, NASA NTRS (2011) — ISS Fine Water Mist Portable Fire Extinguisher', u: 'https://ntrs.nasa.gov/citations/20110012300' },
      { t: 'NASA Spinoff — Fine-water-mist fire extinguishers for the ISS (Doering valve)', u: 'https://spinoff.nasa.gov/node/11065' },
      { t: 'NASA NTRS (2020) — ISS yangın söndürme yaklaşımı', u: 'https://ntrs.nasa.gov/api/citations/20200011599/downloads/20200011599.pdf' },
    ],
  },

  'destiny-cdra': {
    name: 'Karbondioksit Giderme Düzeneği (CDRA)',
    en: 'Carbon Dioxide Removal Assembly',
    cat: 'sistem',
    lead: 'Mürettebatın verdiği karbondioksiti havadan ayıklayan, zeolit yataklı düzenek. CO₂ birikirse baş ağrısı ve uykulu hâl gibi belirtiler ortaya çıkar.',
    facts: [
      'Zeolit yatakları CO₂’yi tutar; sonra ısıtılarak ve vakuma açılarak boşaltılır.',
      '2012–13 verilerine göre iki CDRA vardı: biri ABD Laboratuvarı’nda, biri Node 3’te.',
      'Ağustos 2021’de fırlatılan dört yataklı CO₂ giderici (Four Bed CO₂ Scrubber) o tarihten bu yana ana düzenektir.',
      'Law ve ark. (2014), ISS’te CO₂ düzeyi ile baş ağrısı gibi belirtiler arasındaki ilişkiyi incelemiştir.',
    ],
    how: 'Fan, kabin havasını yataklardan geçirir; bir yatak CO₂’yi emerken, öteki ısıtılarak boşaltılır ve bu döngü sürekli yinelenir.',
    nurse: 'Yüksek CO₂ belirtileri baş ağrısı, baş dönmesi, uykulu hâl ve nefes darlığıdır. Hemşirelik gözüyle bunlar, kişiden kişiye değişen ve kolayca başka bir nedene bağlanan bulgulardır.',
    didYouKnow: 'İstasyonda CO₂ düzeyi, Dünya’daki açık havanın çok üzerinde seyreder; mürettebatın belirtileri bu yüzden ayrıca kaydedilir.',
    sources: [
      { t: 'Law ve ark. (2014) — ISS’te CO₂ ve belirtiler', u: 'https://doi.org/10.1097/JOM.0000000000000158' },
      { t: 'NASA NTRS (2015) — CDRA işletme güncellemesi', u: 'https://ntrs.nasa.gov/citations/20150019624' },
      { t: 'NASA NTRS (ICES 2024) — Dört yataklı CO₂ giderici', u: 'https://ntrs.nasa.gov/api/citations/20240005176/downloads/ICES_2024_316_Final.pdf' },
    ],
  },
};
