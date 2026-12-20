// Destiny (ABD Laboratuvarı): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Destiny (ABD Laboratuvarı)',
  en: 'US Laboratory — bilim, sağlık ve egzersiz modülü',
  meta: [['Fırlatma', '7 Şubat 2001 · STS-98 Atlantis'], ['Boy × çap', '≈ 8,5 m × 4,3 m'], ['Raf yuvası', '24 (13 bilim, 11 sistem)'], ['Bağlantılar', 'Unity (kıç) · Harmony (ileri)']],
  lead: 'ABD’nin istasyondaki ana araştırma laboratuvarı. Dört duvarı raflarla kaplıdır; tıbbi malzeme, egzersiz cihazları ve bilim kabinleri aynı koridoru paylaşır.',
  facts: [
    'Raflar dört duvara (zemin, tavan, iskele, sancak) dizilir; her duvarda altı raf bulunur.',
    'Rafların ölçüleri standarttır; bu sayede raf, kargo aracıyla gelip yerine takılarak değiştirilebilir.',
    'Nadir yönündeki WORF penceresi, Dünya’yı en yüksek optik kaliteyle gözlemeye imkân verir.',
    'Modülde ISS’nin ana egzersiz ve acil sağlık donanımının bir bölümü de yer alır: CEVIS bisikleti, CMRS, AED ve ilaç çantaları.',
  ],
  nurse: 'Bir hemşire gözüyle burası istasyonun “bakım koridoru”: acil müdahale seti, ilaç ve tanı çantaları, kan örneği dondurucusu ve egzersiz cihazı birbirine birkaç metre mesafede.',
  didYouKnow: 'Destiny, 2001’de istasyona bağlandığında ABD’nin yörüngedeki ilk kalıcı araştırma laboratuvarı oldu; adı “kader” anlamına gelir.',
  sources: [
    { t: 'NASA — Destiny, ABD Laboratuvarı modülü', u: 'https://www.nasa.gov/mission_pages/station/structure/elements/us-destiny-laboratory' },
    { t: 'Wikipedia — Destiny (ISS module)', u: 'https://en.wikipedia.org/wiki/Destiny_(ISS_module)' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  msg: {
    name: 'Mikroyerçekimi Eldivenli Kabini (MSG)',
    en: 'Microgravity Science Glovebox',
    cat: 'bilim',
    code: 'LAB1S2',
    lead: 'Tehlikeli ya da dağılabilecek malzemeyle güvenle çalışmak için kapalı bir hazne. Astronot elini eldivenlerden sokar; içerideki sıvı, toz ve duman kabine karışmaz.',
    facts: [
      'Çalışma hacmi yaklaşık 255 litredir.',
      'İki kademeli sızdırmazlık vardır: eldivenli kapalı hazne ve içindeki filtreli, devridaimli hava.',
      'ESA’ya göre kabin Şubat 2008’den sonra Columbus’a taşınmış, sonra yeniden Destiny’ye alınmıştır.',
      'NASA, IVGen Mini adlı damar içi sıvı üretim deneyinin MSG’ye sığacak şekilde tasarlandığını bildirmiştir.',
    ],
    how: 'Eldivenler kabinin ön yüzündeki yuvalara sabittir. Deney içeride kurulur, ışık ve kamera pencereden izlenir; hava kabinden dışarı akmaz.',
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
    lead: 'Uzayda ateşin nasıl yandığını incelemek için tasarlanmış raf. Yerçekimi olmadığında alev küre biçimine yaklaşır ve Dünya’dakinden çok farklı davranır.',
    facts: [
      'Yaklaşık 100 litrelik bir yanma odası vardır.',
      'ISS’te yanma araştırmasına ayrılmış tek rafıdır.',
      'Kasım 2008’de STS-126 ile istasyona taşınmıştır.',
      'Akışkan ve Yanma Tesisi’nin (FCF) parçasıdır; uzaktan, Ohio’daki Glenn Araştırma Merkezi’nin GIPOC ünitesinden işletilir.',
    ],
    how: 'Oda kapatılır, yakıt ve gaz karışımı ayarlanır, ateşleyici çalışır; kameralar alevi izler. Sonuçlar yer kontrolüne aktarılır.',
    didYouKnow: 'Mikroyerçekiminde alev yukarı yükselmez, çünkü sıcak hava yukarı çıkmaz; bu yüzden alev çoğu zaman mavi ve yuvarlak görünür.',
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
    lead: 'Metal ve seramik gibi malzemeleri çok yüksek sıcaklıkta eritip katılaştıran bir fırın rafı. Yerçekimsiz ortamda oluşan yapı, Dünya’dakinden daha düzgün incelenebilir.',
    facts: [
      'NASA ile ESA’nın ortak geliştirdiği raf, Ağustos 2009’da STS-128 ile istasyona taşınmıştır.',
      'ESA’nın Materials Science Laboratory fırınları (LGF ve SQF) bu rafa takılır.',
      'Numune kartuşları 1.400 °C’ye kadar ısıtılabilir.',
      'NASA’nın 2016 tarihli bir raporu, rafın 1.400 saatten uzun süre çalıştığını bildirmektedir.',
    ],
    how: 'Numune bir kartuşa konup fırına takılır. Kartuş ısıtılır, soğutulur ve gerekirse Dünya’ya yeniden döndürülür; yer ekibi sonucu kesit alarak inceler.',
    didYouKnow: 'Yerçekimsiz ortamda çökelme ve ısıl akımlar azalır; bu yüzden malzemenin gerçek yapısı daha az karışmış biçimde incelenebilir.',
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
      'Üç MELFI vardır: biri Destiny’de, ikisi Kibo’da.',
    ],
    how: 'Mürettebat kanı alıp santrifüjler; ayrılan plazma ya da serum etiketlenip MELFI’ye konur. Örnek Dünya’ya inene dek donmuş kalır.',
    nurse: 'Pre-analitik zincir burada tanıdık: doğru tüp, doğru etiket, doğru sıcaklık. Örnek bozulursa sonuç da güvenilmez olur. Bir hemşire, soğuk zincirin kırılmaması için ilk bakacağı yerin burası olduğunu bilir.',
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
    lead: 'Destiny’nin yere bakan penceresine yerleştirilmiş gözlem rafı. Pencere, insanlı bir uzay aracında uçmuş en yüksek optik kaliteli camdır.',
    facts: [
      'Nisan 2010’da STS-131 ile istasyona getirilmiştir.',
      'Boeing yapmış, NASA Marshall Uzay Uçuş Merkezi işletmektedir.',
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
    lead: 'Titreşim yalıtımlı, sabitlenmiş kondisyon bisikleti. Yalıtım sayesinde pedal çevirmek istasyonu ve yakındaki deneyleri sarsmaz.',
    facts: [
      'Güç 25–350 W, pedal hızı 50–120 devir/dakika aralığında çalışır.',
      'İki pasif titreşim yalıtım kutusu (IVIS) istasyondan yalıtımı sağlar.',
      'Sürücü kemerli bir koltuğa bağlanabilir ya da süzülüp çerçeveden tutunabilir.',
      'Mart 2001’den beri hizmettedir. 46 astronotun uçuş verisinde ortanca seans sayısı 65, seans süresi 26 dakikadır.',
      'Ortalama kalp hızı 135 atım/dakikadır; sürenin %76’sı tepe kalp hızının %70’inin üzerinde geçmiştir.',
    ],
    how: 'Astronot bisiklete kendini bağlar, pedalları çevirir. Kalp hızı izlenir; protokole göre yük dakikalar içinde artırılıp azaltılır.',
    nurse: 'Kalp hızı ve algılanan zorluk, egzersiz reçetesinin izlemidir. Bir hemşire hedef bölgeyi, seans süresini ve düzensiz egzersiz sonrası baş dönmesi ya da hipotansiyon belirtilerini takip eder.',
    didYouKnow: 'Aynı çalışmada ortanca pedal hızı 78 devir/dakika, ortanca güç 137 W bulunmuştur.',
    sources: [
      { t: 'npj Microgravity (2023) — ISS’te CEVIS ve egzersiz verisi', u: 'https://doi.org/10.1038/s41526-023-00256-5' },
      { t: 'NASA NTRS — CEVIS değerlendirmesi (2023)', u: 'https://ntrs.nasa.gov/citations/20230007815' },
      { t: 'NASA — Mark Vande Hei egzersiz bisikletini kuruyor', u: 'https://www.nasa.gov/image-article/astronaut-mark-vande-hei-sets-up-space-stations-exercise-bicycle' },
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
    how: 'Bir el robot kolun ucunu döndürür, öbürü onu öteler. Operatör görüntüyü ekranlardaki kamera görüntülerinden ve pencereden izler.',
    didYouKnow: 'Canadarm2 Kanada Uzay Ajansı’nın yapımıdır; robot kol istasyonda bir uçtan öbür ucuna adım adım “yürüyebilir”.',
    sources: [
      { t: 'NASA — Destiny’deki robotik çalışma istasyonu', u: 'https://www.nasa.gov/image-article/robotic-workstation-destiny-lab/' },
      { t: 'Kanada Uzay Ajansı — Canadarm2 ve robotik (2021)', u: 'https://asc-csa.gc.ca/eng/blog/2021/04/28' },
      { t: 'NASA — Mobile Servicing System', u: 'https://www.nasa.gov/international-space-station/mobile-servicing-system/' },
    ],
  },

  cmrs: {
    name: 'Kalp-Akciğer Canlandırma Platformu (CMRS)',
    en: 'Crew Medical Restraint System',
    cat: 'saglik',
    lead: 'Yatan hastayı bağlayan sert bir platform. Yerçekimi olmadığında hasta da, kurtarıcı da süzülür; kalp masajı yapabilmek için ikisinin de sabitlenmesi gerekir.',
    facts: [
      'Sert reçineden yapılmıştır; omurgayı sabitler, taşımaya elverişlidir ve defibrilasyon için elektriksel yalıtım sağlar.',
      'V-kemer, üst ve alt gövde kayışları, baş desteği ve bakım verenin kayışları vardır.',
      'Koltuk raylarına yaklaşık 2 dakikada sabitlenir.',
      'İlk kez 1997’de STS-81’de uçmuştur.',
      'Hinkelbein ve arkadaşlarının 2020 kılavuzu, hastanın sabitlendiği “amuda kalkma” (handstand) yöntemini önerir.',
    ],
    how: 'Hasta platforma bağlanır. Kurtarıcı hastanın yanında baş aşağı durur, ayaklarını tavana dayar ve kollarını göğüs kemiğine sabit tutarak bastırır.',
    nurse: 'Kaliteli kompresyon hız ve derinlikle ölçülür: bir hemşire 100–120/dk hızı ve 5–6 cm derinliği arar. Uzayda bu kuvveti yerçekimi değil, kurtarıcının kollarının ve gövdesinin duruşu sağlar.',
    didYouKnow: 'Parabolik uçuşlarda yapılan çalışmalarda amuda kalkma yöntemi en derin kompresyonu sağlamıştır: yaklaşık 4,0 cm.',
    sources: [
      { t: 'NASA — Crew Medical Restraint System (CMRS)', u: 'https://spaceflight.nasa.gov/history/shuttle-mir/science/lsrm/sc-lsrm-cmrs.htm' },
      { t: 'Hinkelbein ve ark. (2020) — Uzayda kalp-akciğer canlandırma kılavuzu', u: 'https://link.springer.com/article/10.1186/s13049-020-00793-y' },
      { t: 'PubMed — Mikroyerçekiminde kalp masajı yöntemleri', u: 'https://pubmed.ncbi.nlm.nih.gov/14620476/' },
    ],
  },

  aed: {
    name: 'Defibrilatör ve Solunum Destek Seti (AED)',
    en: 'AED and Respiratory Support Pack',
    cat: 'saglik',
    lead: 'Kalp durmasında şok veren otomatik defibrilatör ve nefes destek seti. İstasyonda hastaneye ulaşmak saatler sürer; ilk dakikaları ekip kendisi yönetir.',
    facts: [
      'LIFEPAK 1000, Temmuz 2008’de ISS’in ilk AED’si olarak devreye alınmıştır; eğitim ihtiyacının azlığı nedeniyle seçilmiştir. Güncel model doğrulanamamıştır.',
      'Solunum Destek Paketi, NASA astronotu Anil Menon tarafından istasyonun “ventilatörü” diye anılmıştır.',
      'NASA’nın 2016 tarihli acil durum el kitabı pakette non-rebreather maske ve ambu balon bulunduğunu belirtir.',
      'Cihaz sesli komutla yönlendirir; yalnızca şok gerektiren ritimde şok verir.',
    ],
    how: 'Elektrotlar göğüse yapıştırılır. Cihaz ritmi çözümler ve gerekirse şok uyarısı verir; şok sırasında kimse hastaya dokunmaz.',
    nurse: 'Temel yaşam desteği dizisi burada da aynıdır: bilinç, nefes, kompresyon, AED. İki kişi yan yana çalışır; biri göğüs kompresyonu yapar, öteki cihazı ve solunum desteğini yönetir.',
    sources: [
      { t: 'DAIC — NASA ilk AED’yi seçti', u: 'https://www.dicardiology.com/content/nasa-selects-lifepak-1000-defibrillator-physio-control-first-aed-space' },
      { t: 'NASA — ISS Medical Emergency Manual (2016)', u: 'https://www.governmentattic.org/19docs/NASA-ISSmedicalEmergManual_2016.pdf' },
      { t: 'PubMed — Uzay uçuşunda defibrilasyon', u: 'https://pubmed.ncbi.nlm.nih.gov/15458734/' },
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
      'Raf ömrü verisi olan 91 üründen 54’ünün Dünya’daki raf ömrü ≤36 ay olarak bildirilmiştir.',
      'Uyku ilaçları kullanımının yere göre yaklaşık on kat yüksek olduğu bildirilmiştir (Wotring, 2015).',
    ],
    how: 'Olay bildirilince hekim ya da yer ekibi çanta ve prosedür adını söyler. Çanta açılır, ilaç blister şeritlerden çıkarılır ve kullanım kaydedilir.',
    nurse: 'İlaç yönetimindeki “doğru ilaç, doğru doz” kuralı burada da geçerlidir. Bir hemşire, uyku ilaçlarının sık kullanımına ve raf ömrü yaklaşan ilaçların envanterine dikkat eder.',
    sources: [
      { t: 'NASA — ISS Medical Emergency Manual (2016)', u: 'https://www.governmentattic.org/19docs/NASA-ISSmedicalEmergManual_2016.pdf' },
      { t: 'npj Microgravity (2024) — Uzay uçuşunda ilaçlar', u: 'https://www.nature.com/articles/s41526-024-00414-3' },
      { t: 'NASA OCHMO — Farmasötikler teknik özeti', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-006-pharmaceuticals.pdf' },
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
      'Ultrason, Destiny’deki İnsan Araştırma Tesisi rafından (HRF) yapılır.',
      'Çantanın ayrıntılı içeriği doğrulanamamıştır; modeldeki tansiyon aleti, steteskop, nabız oksimetresi ve ateş ölçer örnekleyicidir.',
    ],
    how: 'Bir mürettebat üyesi ölçümleri yapar, değerleri yer kontrole bildirir. Gerektiğinde ultrason görüntüleri uzaktaki hekime iletilir.',
    nurse: 'Vital bulgular tanının ilk basamağıdır: nabız, solunum, tansiyon, ateş, SpO₂. Uzaktan yönlendirmede doğru ölçüm tekniği ve net bildirim, sonucun yararlı olmasını belirler.',
    sources: [
      { t: 'Lewandowski ve ark. (2024) — Uzayda tanı ve tedavi', u: 'https://doi.org/10.3389/frspt.2024.1384457' },
      { t: 'Marshburn ve ark. — ISS’te acil tıp (PMID 24135505)', u: 'https://pubmed.ncbi.nlm.nih.gov/24135505/' },
      { t: 'NASA — ISS Medical Emergency Manual (2016)', u: 'https://www.governmentattic.org/19docs/NASA-ISSmedicalEmergManual_2016.pdf' },
    ],
  },

  express: {
    name: 'EXPRESS Rafı',
    en: 'EXPRESS Rack',
    cat: 'bilim',
    code: 'LAB1O2',
    lead: 'Küçük deneylerin takılıp çıkarıldığı çok amaçlı raf. Dolaplar, elektrik, soğutma, ısıtma ve veri bağlantısı sağlar; deney yer kontrolden yürütülür.',
    facts: [
      'En fazla sekiz dolap ve iki çekmece alır; güç, soğutma, ısıtma ve veri verir.',
      'Mekik orta güverte dolaplarını ve ISIS çekmecelerini kabul eder.',
      'Deneyler Alabama’daki Marshall Uzay Uçuş Merkezi’nin POIC biriminden işletilir.',
      'EXPRESS rafları, 1 milyon saatlik güçlü çalışma süresini aşmıştır.',
    ],
    how: 'Deney dolabı yuvaya itilir, kablolar takılır; raf elektriği ve veriyi sağlar. Dolabı çıkarmak ve yenisini takmak kolay olduğundan çok sayıda küçük deney aynı raftan geçer.',
    didYouKnow: 'Adındaki “EXPRESS”, EXpedite the PRocessing of Experiments to the Space Station sözlerinin kısaltmasıdır: deneylerin istasyona hızla ulaşması.',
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
      'Taşınabilir Solunum Cihazı (PBA) 15 dakikalık bir oksijen tüpü ve 30 ft’lik (≈ 9 m) hortumla çalışır.',
      'ABD modüllerinde karbondioksitli söndürücüler kullanılır.',
      'Kabin yangınlarında su sisi, raf yangınlarında CO₂ önerilir.',
      '2001’de laboratuvarda iki PBA ve iki taşınabilir söndürücü bulunuyordu.',
    ],
    how: 'Acil durumda PBA’nın maskesi takılır, oksijen tüpü açılır. Söndürücü yangın türüne göre seçilir; amaç yangını kontrol etmek ve solunumu korumaktır.',
    nurse: 'Duman solunumunda ilk hedef hava yolunu ve oksijenlenmeyi korumaktır. Bir hemşire, yangın sonrası kişide öksürük, ses kısıklığı ve nefes darlığı arar.',
    sources: [
      { t: 'NASA NTRS — Taşınabilir solunum cihazı', u: 'https://ntrs.nasa.gov/citations/20110012300' },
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
      'Ağustos 2021’de fırlatılan Four Bed CO₂ Scrubber, o tarihten sonra ana düzenektir.',
      'Law ve ark. (2014), ISS’te CO₂ düzeyi ile baş ağrısı gibi belirtiler arasındaki ilişkiyi incelemiştir.',
    ],
    how: 'Fan, kabin havasını yataklardan geçirir; bir yatak CO₂’yi emerken, öteki ısıtılarak boşaltılır ve bu döngü sürekli yinelenir.',
    nurse: 'Yüksek CO₂ belirtileri baş ağrısı, baş dönmesi, uykulu hâl ve nefes darlığıdır. Bir hemşire, bu belirtileri “kişiden kişiye değişen” ve kolayca başka nedene atfedilen bulgular olarak izler.',
    didYouKnow: 'İstasyonda CO₂ düzeyi, Dünya’daki dışarı hava değerinin çok üzerinde seyreder; mürettebatın belirtileri bu yüzden ayrıca kaydedilir.',
    sources: [
      { t: 'Law ve ark. (2014) — ISS’te CO₂ ve belirtiler', u: 'https://doi.org/10.1097/JOM.0000000000000158' },
      { t: 'NASA NTRS (2015) — CDRA işletme güncellemesi', u: 'https://ntrs.nasa.gov/citations/20150019624' },
      { t: 'NASA NTRS (ICES 2024) — Dört yataklı CO₂ giderici', u: 'https://ntrs.nasa.gov/api/citations/20240005176/downloads/ICES_2024_316_Final.pdf' },
    ],
  },
};
