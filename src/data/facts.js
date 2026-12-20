// İstasyon düzeyindeki içerik: “Künye” penceresi (FACTS), “Astronomi ↔ Tıp” penceresi (ASTROMED) ve kaynakça/künye notları (ABOUT).
// Rakamlar research/01, 04–10 notlarındaki numaralı iddialardan alınmıştır; kaynaklar çeliştiğinde aralık verilmiştir.

export const FACTS = {
  title: 'Uluslararası Uzay İstasyonu',
  lead: 'Dünya’nın çevresinde yaklaşık 90 dakikada bir dolanan ve 2 Kasım 2000’den beri hiç boş kalmamış bir laboratuvar. Beş uzay ajansının ortak projesi; insan bedeninin ağırlıksızlığa nasıl uyum sağladığını gösteren benzersiz bir gözlem odası.',
  stats: [
    { v: '≈ 27.600 km/sa', k: 'Yörünge hızı', n: 'Saniyede yaklaşık 7,66 km; NASA çoğu kez 28.000’e yuvarlar.' },
    { v: '≈ 400–420 km', k: 'Yükseklik', n: 'Seyrek atmosferin sürtünmesiyle alçalır; kenetli araçlar düzenli olarak yükseltir.' },
    { v: '≈ 16', k: 'Günde tur ve gün doğumu', n: 'Bir tur 90–93 dakika sürer; tam değer günde 15,5–15,9 tur.' },
    { v: '≈ 109 m', k: 'Uçtan uca uzunluk', n: 'Kafes kiriş ≈ 94 m; güneş kanatları uçtan uca ≈ 73 m.' },
    { v: '≈ 410–420 t', k: 'Kütle', n: 'Kenetli araçlara göre değişir.' },
    { v: '≈ 900–1.000 m³', k: 'Basınçlı hacim', n: 'Yaşanabilir hacim ≈ 390 m³; tanıma göre değişir.' },
    { v: '7 kişi', k: 'Tipik mürettebat', n: 'Ajans dağılımı ekip değişimleriyle değişir; devir teslimde sayı kısa süre artar.' },
    { v: '26 yıl', k: 'Kesintisiz insan varlığı', n: '2 Kasım 2000’den beri; 25. yıl 2025’te kutlandı.' },
    { v: '298 kişi · 26 ülke', k: 'Ziyaretçiler', n: 'NASA verisi, 1 Ekim 2026 itibarıyla.' },
    { v: '4.000’i aşkın', k: 'Deney', n: '110’dan fazla ülkeden 5.000’i aşkın araştırmacı (NASA).' },
    { v: '≈ 215 kW', k: 'Hedeflenen elektrik gücü', n: 'Eski panellerle ≈ 160 kW; son iROSA paneli 5 Kasım 2026’da takıldı.' },
    { v: '2030', k: 'Planlanan son yıl', n: 'Kontrollü atmosfere giriş: 2030 sonu–2031 başı (GAO, 2026).' },
  ],
  sections: [
    {
      h: 'Neden bir sağlık laboratuvarı?',
      p: [
        'Ağırlıksızlık, Dünya’da yıllar süren değişimleri aylar içinde gösterir. Önlem alınmazsa yük taşıyan kemikler ayda ortalama %1–1,5 oranında mineral kaybeder; sıvılar başa doğru kayar, göz ve damar yapısı değişir. Mürettebat hem araştırmacı hem de gönüllü katılımcıdır.',
        'NASA, insanlı uzay uçuşunun risklerini beş tehlike altında toplar ve bunların birbirini besleyebileceğini vurgular:',
      ],
      list: [
        'Uzay radyasyonu',
        'İzolasyon ve kapalı ortam',
        'Dünya’dan uzaklık: ikmal, talimat ve tıbbi bakım zorlaşır',
        'Yer çekimi alanları: kas, kemik, iç kulak ve organlar uyum sağlamak zorundadır',
        'Zorlu ve kapalı çevre: sıcaklık, basınç, ışık, gürültü, mikroplar',
      ],
    },
    {
      h: 'Yörüngede bir gün',
      p: [
        'Günde yaklaşık 16 kez Güneş doğar ve batar. Mürettebat haftada 6 gün, hazırlık dâhil günde 2,5 saate kadar egzersiz yapar. İstasyonda kalan 21 astronotla yapılan bir çalışmada gecede ortalama 6,1 saat uyku ölçüldü. Suyun yaklaşık %98’i idrardan, terden ve nefesteki nemden geri kazanılır.',
        'Aileyle haftalık görüntülü görüşme ve psikologlarla düzenli özel görüşmeler programın parçasıdır. Uzay yürüyüşleri de olağan işlerdendir: istasyonun 286. uzay yürüyüşü 5 Kasım 2026’da yapıldı.',
      ],
    },
    {
      h: 'Kim yönetiyor?',
      p: [
        'İstasyon, 15 ülkeyi temsil eden beş ajansın ortaklığıdır: NASA (ABD), Roscosmos (Rusya), ESA (Avrupa), JAXA (Japonya) ve CSA (Kanada). Rus segmenti ile ABD ve ortaklarının segmenti birbirine bağlıdır; mürettebat, kargo ve araç trafiği ortak planlanır.',
        'Türkiye’nin ilk astronotu Alper Gezeravcı, Ocak–Şubat 2024’te Ax-3 göreviyle istasyonda yaklaşık 18 gün kaldı ve 13 deney yürüttü; aralarında bağışıklık hücreleri, genetik, ses ve oksijen satürasyonu çalışmaları vardı.',
      ],
    },
    {
      h: 'Sırada ne var?',
      p: [
        'ABD’nin federal denetim kurumu GAO’nun Haziran 2026 raporuna göre NASA, istasyonu 2030’a kadar işletmeyi planlıyor. SpaceX’in en fazla 843 milyon dolarlık bir sözleşmeyle geliştirdiği yörüngeden çıkarma aracının 2029 ortasında fırlatılması planlanıyor. Son ateşleme 2030 sonunda ya da 2031 başında yapılacak; hedef, Güney Pasifik’in ıssız bir bölgesi.',
        'Yerine geçecek ticari istasyonların hiçbiri henüz yörüngede değil; Vast, Axiom ve Starlab projelerinin takvimleri 2027–2029 arasına kaydı. NASA, Mart 2026’da ISS’in donanımından ve ulaşım olanaklarından yararlanacak yeni bir istasyon yaklaşımı da önerdi. 2027’de verilecek karar, yörüngeden çıkarma aracının 2029’da fırlatılmasını onaylayabilir ya da işletmenin uzatılmasını gündeme getirebilir.',
      ],
    },
  ],
  sources: [
    { t: 'NASA — International Space Station Facts and Figures', u: 'https://www.nasa.gov/international-space-station/space-station-facts-and-figures/' },
    { t: 'NASA JSC — Space Station Orbit Tutorial', u: 'https://eol.jsc.nasa.gov/Tools/orbitTutorial.htm' },
    { t: 'NASA — 25 Years of Continuous Presence', u: 'https://www.nasa.gov/international-space-station/iss25/' },
    { t: 'NASA — International Space Station Visitors by Country', u: 'https://www.nasa.gov/international-space-station/space-station-visitors-by-country/' },
    { t: 'NASA — New Solar Arrays to Power NASA’s ISS Research (iROSA)', u: 'https://www.nasa.gov/missions/station/new-solar-arrays-to-power-nasas-international-space-station-research/' },
    { t: 'NASASpaceflight (Kasım 2026) — Final iROSA installed', u: 'https://www.nasaspaceflight.com/2026/11/final-irosa-install-iss/' },
    { t: 'NASA — Human Research Program: Hazards of Human Spaceflight', u: 'https://www.nasa.gov/hrp/hazards' },
    { t: 'Barger ve ark. (2014) Lancet Neurol — Prevalence of sleep deficiency and use of hypnotic drugs in astronauts before, during, and after spaceflight (PMID 25127232)', u: 'https://doi.org/10.1016/S1474-4422(14)70122-X' },
    { t: 'Phys.org (2023) — NASA achieves water recovery milestone on International Space Station', u:'https://phys.org/news/2023-06-nasa-recovery-milestone-international-space.html' },
    { t: 'SpaceX — Ax-3 Mission', u: 'https://www.spacex.com/launches/ax3' },
    { t: 'TÜBA — Last Hours for Türkiye’s First Space Journey', u: 'https://tuba.gov.tr/en/news/about-academy/last-hours-for-turkiyes-first-space-journey' },
    { t: 'GAO (2026) — Low-Earth Orbit: NASA Faces Impending Decisions for Replacing International Space Station with Commercial Stations (GAO-26-107805)', u: 'https://www.gao.gov/products/gao-26-107805' },
    { t: 'Orbital Radar — Commercial space stations 2026', u: 'https://orbitalradar.com/space-stations/commercial' },
  ],
  note: 'Rakamlar yuvarlanmıştır ve aksi belirtilmedikçe Aralık 2026’da erişilebilen kaynaklara dayanır; kaynaklar çeliştiğinde aralık verilmiştir.',
};

export const ASTROMED = {
  title: 'Gökyüzünden hasta başına',
  lead: 'Astronomi ve uzay bilimiyle tıp ve hemşirelik arasındaki köprüler. Her kartta uzay tarafını, klinik karşılığını ve modelde nereye bakacağınızı bulacaksınız.',
  items: [
    {
      h: 'Ağırlıksızlık: hızlandırılmış osteoporoz modeli',
      astro: 'Yer çekiminin yükü kalkınca kemik ve kas aylar içinde zayıflar.',
      med: 'Osteoporoz, sarkopeni, uzun süreli yatak istirahati.',
      p: 'Önlem alınmazsa yük taşıyan kemikler ayda ortalama %1–1,5 oranında mineral kaybeder; yaşlılıkta yıllar süren kayıp birkaç aya sığar. Altı ayda baldır kas hacmi egzersize rağmen yaklaşık %13 azalabilir. Küçük bir çalışmada ARED direnç cihazını kullanan 5 astronotta, yeterli beslenmeyle kalça kemik yoğunluğu korunabildi (Smith ve ark., 2012). Dönüşte NASA 45 gün boyunca günde 2 saat kişiye özel rehabilitasyon uygular; mantık, yatağa bağımlı hastanın mobilizasyonundakiyle aynıdır.',
      go: { object: 'ared' },
      goLabel: 'ARED cihazını göster',
      sources: [
        { t: 'NASA — The Human Body in Space', u: 'https://www.nasa.gov/humans-in-space/the-human-body-in-space/' },
        { t: 'Smith ve ark. (2012) J Bone Miner Res — Benefits for bone from resistance exercise and nutrition in long-duration spaceflight (PMID 22549960)', u: 'https://doi.org/10.1002/jbmr.1647' },
        { t: 'Trappe ve ark. (2009) J Appl Physiol — Exercise in space: human skeletal muscle after 6 months aboard the International Space Station', u:'https://doi.org/10.1152/japplphysiol.91578.2008' },
        { t: 'NASA NTRS 20110020318 — Uçuş sonrası rehabilitasyon', u: 'https://ntrs.nasa.gov/citations/20110020318' },
      ],
    },
    {
      h: '16 gün doğumu ve ayarlanabilir ışık',
      astro: 'Yaklaşık 90 dakikalık yörünge: günde yaklaşık 16 gün doğumu ve batımı.',
      med: 'Sirkadiyen ritim, vardiyalı çalışma, yoğun bakımda uyku.',
      p: 'Hızlı aydınlık–karanlık döngüsü iç saati şaşırtır. 2006–2011 arasında 21 astronotun bilek aktigrafisi gecede ortalama 6,1 saat uyku gösterdi; günlük tutan 16 kişiden 12’si uyku ilacı kullandığını bildirdi (Barger ve ark., 2014). İstasyonun LED aydınlatmasının üç ayarı var: uyanıklık için mavisi zengin 6500 K, genel 4500 K ve uyku öncesi mavisi azaltılmış 2700 K. Gece vardiyası ve yoğun bakım aydınlatmasında da aynı ilke tartışılıyor.',
      go: { object: 'cq', light: 'uyku' },
      goLabel: 'Uyku ışığına geç',
      sources: [
        { t: 'Barger ve ark. (2014) Lancet Neurol — Prevalence of sleep deficiency and use of hypnotic drugs in astronauts (PMID 25127232)', u: 'https://doi.org/10.1016/S1474-4422(14)70122-X' },
        { t: 'Brainard ve ark. (2013) Acta Astronautica — Solid-state lighting for the International Space Station', u:'https://www.sciencedirect.com/science/article/abs/pii/S0094576512001336' },
        { t: 'NASA Task Book (2023) — ISS aydınlatma karşı önlemi', u: 'https://taskbook.nasaprs.com/tbp/tbpdf.cfm?id=15607' },
      ],
    },
    {
      h: 'Uzaktan yönlendirmeli ultrason',
      astro: 'Hekim olmayan astronot tarar, uzman Dünya’dan canlı yönlendirir.',
      med: 'Kırsal bölgede, afet alanında ve ambulansta tele-ultrason.',
      p: 'ADUM programı 2003’te Expedition 8 ile başladı: yerdeki uzman görüntüyü canlı izler, prob hareketlerini sesli komutlarla yönlendirir. 2020’de yayımlanan bir olguda, bir astronotun boyun toplardamarındaki pıhtı, kendi yaptığı ve Dünya’daki iki radyoloğun okuduğu ultrasonla saptandı; antikoagülan tedavi uzaktan yönetildi. NASA’ya göre aynı yöntemlerle WINFOCUS aracılığıyla 60’ı aşkın ülkede 45.000’den fazla hekim ve sağlık çalışanı eğitildi.',
      go: { task: 'ultrason', nurse: true },
      goLabel: 'Ultrason görevini aç',
      sources: [
        { t: 'NASA — Ultrasound scans in space transform medicine on Earth', u: 'https://www.nasa.gov/missions/station/ultrasound-scans-in-space-transform-medicine-on-earth/' },
        { t: 'ESA — Advanced Ultrasound for the Space Program and on Earth', u: 'https://esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station_Benefits_for_Humanity/Advanced_Ultrasound_for_the_Space_Program_and_on_Earth' },
        { t: 'Auñón-Chancellor ve ark. (2020) NEJM — Venous Thrombosis during Spaceflight', u: 'https://www.nejm.org/doi/full/10.1056/NEJMc1905875' },
      ],
    },
    {
      h: 'Kozmik radyasyon ve dozimetri',
      astro: 'Galaktik kozmik ışınlar, Güneş fırtınaları, Güney Atlantik Anomalisi.',
      med: 'Radyoloji ve onkolojide radyasyon güvenliği, ALARA ilkesi.',
      p: 'İstasyonda altı ayda alınan etkin doz, kaynağa ve Güneş döngüsüne göre yaklaşık 40–160 mSv; NASA’nın kariyer boyu sınırı 600 mSv. Karşılaştırma için: ICRP radyasyon çalışanlarına 5 yıllık ortalamada yılda 20 mSv sınırı önerir; ABD’de uçak mürettebatının yıllık ortalaması yaklaşık 3 mSv. ESA’nın MATROSHKA deneyinde 6.000’i aşkın dedektörlü bir insan gövdesi maketiyle organ dozları ölçüldü. Ölçmek, zırhlamak ve maruziyeti kısaltmak: hastanedeki ilkeler yörüngede de işler.',
      go: { task: 'radyasyon', nurse: true },
      goLabel: 'Radyasyon izlemini aç',
      sources: [
        { t: 'NASA OCHMO — Radiation Protection technical brief (NASA-STD-3001)', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-020-radiation-protection.pdf' },
        { t: 'CDC NIOSH — Aircrew cosmic ionizing radiation', u: 'https://www.cdc.gov/niosh/aviation/prevention/aircrew-radiation.html' },
        { t: 'IAEA — Aircrew and space crew', u: 'https://www.iaea.org/services/networks/orpnet/workers-and-radiation-at-workplaces/aircrew-and-space-crew' },
        { t: 'DLR eLib — MATROSHKA', u: 'https://elib.dlr.de/57927/' },
      ],
    },
    {
      h: 'Gözü kapalı görülen “yıldızlar”',
      astro: 'Tek tek kozmik ışın çekirdekleri retinadan geçer.',
      med: 'Retinanın parçacıklara yanıtı; parçacık tedavisinde benzer çakmalar.',
      p: 'Apollo’dan bu yana astronotlar karanlıkta, gözleri kapalıyken nokta, çizgi ya da bulut biçiminde ışık çakmaları görüyor. Apollo astronotları karanlıkta ortalama yaklaşık 3 dakikada bir çakma bildirdi; kimi gözlemlerde bu sıklık dakikada 1–2’ye çıktı. En çok kabul gören açıklama, ağır kozmik ışın çekirdeklerinin retinayla etkileşimi. 2025 tarihli bir derlemeye göre NASA ve ESA astronotlarının %80’inden fazlası bunu en az bir görevde yaşadı; derleme olguyu parçacık tedavisindeki bildirimlerle birlikte ele alıyor.',
      go: { object: 'cq', light: 'kapali' },
      goLabel: 'Işıkları kapat, kabine bak',
      sources: [
        { t: 'Carozzo ve Sannita (2025) Front Neurol — Phosphenes and the effects of charged particles on the visual system (PMID 41036278)', u: 'https://doi.org/10.3389/fneur.2025.1621659' },
        { t: 'NASA NTRS (1972) — Observations of cosmic-ray induced phosphenes on Apollo 14', u: 'https://ntrs.nasa.gov/api/citations/19720010081/downloads/19720010081.pdf' },
        { t: 'NASA (2012) — Seeing cosmic rays in space', u: 'https://www.nasa.gov/wp-content/uploads/2021/11/seeingcosmicraysinspace.pdf' },
      ],
    },
    {
      h: 'Sıvı kayması, göz ve kafa içi basınç',
      astro: 'Ağırlıksızlıkta kan ve beyin omurilik sıvısı başa doğru kayar.',
      med: 'Papil ödemi, kafa içi basınç, juguler ven trombozu.',
      p: 'NASA’ya göre istasyondaki astronotların yaklaşık %70’inde göz arkasında erken ödem bulguları görülüyor; bu tabloya uzay uçuşuyla ilişkili nöro-oküler sendrom (SANS) deniyor. 11 astronotta optik sinir başı çevresindeki doku yaklaşık 36 µm kalınlaştı (Macias ve ark., 2020). Başka bir çalışmada iç juguler ven kesiti, uçuş öncesi oturur konumdaki 9,8 mm²’den uçuşta 70,3 mm²’ye çıktı; bir astronotta tıkayıcı pıhtı bulundu (Marshall-Goebel ve ark., 2019). Nedeni tam bilinmiyor, kanıtlanmış önlemi de yok.',
      go: { task: 'goz-muayenesi', nurse: true },
      goLabel: 'Göz muayenesini aç',
      sources: [
        { t: 'NASA — SANS infografiği', u: 'https://www.nasa.gov/wp-content/uploads/2021/06/sans_infographic-062821-508c_01.pdf' },
        { t: 'Macias ve ark. (2020) JAMA Ophthalmol — Association of long-duration spaceflight with anterior and posterior ocular structure changes in astronauts (PMID 32239198)', u: 'https://doi.org/10.1001/jamaophthalmol.2020.0673' },
        { t: 'Marshall-Goebel ve ark. (2019) JAMA Netw Open — Assessment of jugular venous blood flow stasis and thrombosis during spaceflight (PMID 31722025)', u: 'https://doi.org/10.1001/jamanetworkopen.2019.15011' },
      ],
    },
    {
      h: 'Uzayda kristal, Dünya’da daha kolay enjeksiyon',
      astro: 'Ağırlıksızlıkta çökelme ve konveksiyon olmadan kristal büyür.',
      med: 'Antikor ilaçlarının formülasyonu, deri altı uygulama.',
      p: 'Merck, kanser ilacı pembrolizumabın (Keytruda) kristallerini istasyonda büyüttü: uzayda 39 µm’lik tek tip parçacıklar oluştu, yerde ise 13 ve 102 µm’lik iki ayrı boyut grubu. Bu bilgiyle Dünya’da, döndürerek karıştırma ve sıcaklık farkından yararlanılarak enjeksiyona uygun, düşük viskoziteli bir süspansiyon elde edildi (npj Microgravity, 2019). NASA, çalışmanın deri altı formülasyona bilgi sağladığını belirtiyor; ilaç uzayda üretilmiyor.',
      go: { module: 'destiny' },
      goLabel: 'Laboratuvar modülüne git',
      sources: [
        { t: 'Reichert ve ark. (2019) npj Microgravity — Pembrolizumab microgravity crystallization experimentation (PMID 31815178)', u:'https://doi.org/10.1038/s41526-019-0090-3' },
        { t: 'NASA — Space Station Research Informs New FDA-Approved Cancer Therapy', u: 'https://www.nasa.gov/missions/station/iss-research/space-station-research-informs-new-fda-approved-cancer-therapy' },
      ],
    },
    {
      h: 'Teleskoptan görüntülemeye: gerçekler ve mitler',
      astro: 'Hubble dedektörleri, uyarlamalı optik, dijital görüntü işleme.',
      med: 'Meme biyopsisi, retina görüntüleme, dijital diş röntgeni.',
      p: 'NASA Spinoff kayıtlarına göre Hubble’ın görüntüleme spektrografı için geliştirilen CCD iyileştirmeleri dijital mamografiye ve stereotaktik meme biyopsisine aktarıldı. Gökbilimcilerin atmosfer türbülansının etkisini düzeltmek için geliştirdiği uyarlamalı optik, canlı retinada tek tek koni hücrelerini görmeyi sağladı. Ancak “MR’ı ya da BT’yi NASA icat etti” bir mittir: NASA’nın katkısı görüntü işleme yazılımı ve dedektör teknolojisi gibi parçalardadır.',
      go: { object: 'cupola-pencereler' },
      goLabel: 'Cupola pencerelerine git',
      sources: [
        { t: 'NASA Spinoff — Health and Medicine', u: 'https://spinoff.nasa.gov/node/9228' },
        { t: 'Williams (2011) Vision Research — Adaptive optics in retinal imaging', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3189497' },
        { t: 'NASA Mythbusters (arşiv)', u: 'https://webarchive.library.unt.edu/eot2008/20090117070915/http:/nctn.hq.nasa.gov/mythbusters.htm' },
        { t: 'JPL — The NASA imager dentists use daily', u: 'https://www.jpl.nasa.gov/news/the-nasa-imager-dentists-use-daily' },
      ],
    },
    {
      h: 'Kozmik ışın avcısı AMS-02 ve PET',
      astro: 'AMS-02 kozmik ışınlarda karşı madde, yani pozitron arıyor.',
      med: 'PET görüntüleme, pozitronları her gün hastanede kullanır.',
      p: 'Mayıs 2011’de kafes kirişe yerleştirilen AMS-02, 2025’e kadar 250 milyardan fazla kozmik ışın olayı kaydetti. Pozitron oranı 10 GeV’in üzerinde beklenmedik biçimde artıyor; kaynağının karanlık madde mi pulsarlar mı olduğu henüz bilinmiyor. Aynı karşı madde parçacığı PET’te radyoaktif izleyiciden salınır; bir elektronla karşılaşıp yok olurken çıkan gama ışınları görüntüyü oluşturur. Uzaydaki dedektörle nükleer tıbbın fiziği ortaktır.',
      go: { part: 'ams02' },
      goLabel: 'AMS-02’yi göster',
      sources: [
        { t: 'NASA — Alpha Magnetic Spectrometer (AMS-02)', u: 'https://www.nasa.gov/international-space-station/alpha-magnetic-spectrometer-ams-02/' },
        { t: 'CERN EP News — AMS-02: A New Chapter in Orbit', u: 'https://ep-news-wp.web.cern.ch/ams-02-new-chapter-orbit-probe-nature-cosmic-rays/' },
        { t: 'Physics World — AMS confirms positron excess', u: 'https://physicsworld.com/a/ams-confirms-positron-excess/' },
      ],
    },
    {
      h: 'İzolasyon ve kapalı ortam',
      astro: 'Aylarca aynı küçük ekip, aynı modüller, Dünya’dan uzakta.',
      med: 'Uzun hastane yatışı, izolasyon odası, yoğun bakım psikolojisi.',
      p: 'NASA, uzay uçuşunun beş tehlikesinden birini “izolasyon ve kapalı ortam” olarak tanımlar. İstasyonda NASA psikologlarıyla yaklaşık iki haftada bir özel görüşme, haftalık aile görüntülü görüşmeleri ve fotoğraf ya da sevilen yiyecekler içeren bakım paketleri bu riske karşı başvurulan yollardır. NASA bu desteği altı aylık görevler için yeterli sayıyor, daha uzun görevlerde fazlasının gerekeceğini belirtiyor. Uzun süre yatan hastada da düzenli temas benzer bir işlev görür.',
      go: { task: 'psikososyal', nurse: true },
      goLabel: 'Psikososyal bakımı aç',
      sources: [
        { t: 'NASA — Human Research Program: Hazards', u: 'https://www.nasa.gov/hrp/hazards' },
        { t: 'NASA — Isolation: what can we learn from astronauts', u: 'https://www.nasa.gov/humans-in-space/isolation-what-can-we-learn-from-the-experiences-of-nasa-astronauts/' },
        { t: 'NASA NTRS (2025) — Operational Psychology in Practice: NASA BHP', u: 'https://ntrs.nasa.gov/api/citations/20250011491/downloads/BHP%20Operations%20Overview_Navy_Revised.pdf' },
      ],
    },
    {
      h: 'İlk tıbbi tahliye: “stabilize et ve taşı”',
      astro: 'Kenetli dönüş araçları aynı zamanda istasyonun cankurtaran filikasıdır.',
      med: 'Acil bakım, triyaj kararı ve kesin tedaviye hasta transferi.',
      p: 'Ocak 2026’da bir mürettebat üyesinde ortaya çıkan sağlık sorunu nedeniyle NASA, Crew-11 görevini bir aydan fazla erken bitirdi: istasyon tarihindeki ilk tıbbi tahliye. Dragon 14 Ocak’ta ayrıldı, 15 Ocak 2026’da San Diego açıklarında suya indi; dört astronot da değerlendirme için hastaneye götürüldü. NASA, durumun acil olmadığını ve hastanın stabil olduğunu açıkladı. İlke, yeryüzündeki acil bakımdakiyle aynı: stabilize et, kesin tedavinin yapılacağı yere taşı.',
      go: { task: 'tahliye', nurse: true },
      goLabel: 'Tahliye senaryosunu aç',
      sources: [
        { t: 'SpaceNews — Medical issue prompts early return of Crew-11', u: 'https://spacenews.com/medical-issue-prompts-early-return-of-crew-11-from-iss/' },
        { t: 'Spaceflight Now (15 Ocak 2026) — Crew 11 safely splashes down', u: 'https://spaceflightnow.com/2026/01/15/crew-11-safely-splashes-down-after-shortened-mission/' },
        { t: 'Space.com — Crew-11 return after 1st-ever medical evacuation', u: 'https://www.space.com/space-exploration/international-space-station/spacex-crew-11-astronauts-return-to-earth-after-1st-ever-medical-evacuation-of-iss' },
      ],
    },
  ],
};

export const ABOUT = {
  sourcesNote: 'Kaynaklar öncelikle uzay ajanslarının (NASA, ESA, JAXA, CSA, Roscosmos) yayınlarından ve hakemli bilimsel literatürden seçildi; güncel olaylar için uzay haber kaynakları da kullanıldı. Rakamlar çeliştiğinde aralık verildi.',
  credits: 'Dünya görüntüleri: NASA Visible Earth / Blue Marble. 3B model, istasyonun sadeleştirilmiş ve kodla çizilmiş bir temsilidir; ölçekler birebir değildir. Yazı tipleri: Barlow Condensed ve IBM Plex Sans (SIL Open Font License).',
  disclaimer: 'Bu, eğitim amaçlı bir modeldir. Donanımın yerleşimi temsilîdir; içerik klinik ya da operasyonel karar için kullanılmamalıdır.',
};
