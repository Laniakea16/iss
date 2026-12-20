// Rehberli tur: "Astronomi ve Tıp" sunumu için sıralı duraklar.
// go alanları: mode:'exterior' (+ ext:{target,az,pol,dist}, part, rate, phase) | task | object | module (+ view, card); nurse, light isteğe bağlı.
export const TOUR = [
  {
    kicker: 'Başlangıç', title: 'Yörüngede bir ev ve laboratuvar',
    text: 'Uluslararası Uzay İstasyonu (ISS), yaklaşık 400 km yükseklikte, saatte yaklaşık 27.600 km hızla Dünya’nın çevresinde dolanır; bir turu yaklaşık 90 dakika sürer. Kasım 2000’den beri içinde kesintisiz olarak insan yaşıyor.',
    go: { mode: 'exterior', phase: 'day', nurse: false, light: 'genel', ext: { target: [-8, 0.5, 0], az: 0.72, pol: 1.13, dist: 150 } },
  },
  {
    kicker: 'Astronomi', title: 'Günde yaklaşık 16 gün doğumu',
    text: 'İstasyon her turda bir kez gündüzden geceye geçer; günde yaklaşık 16 kez Güneş doğar ve batar. Vücudun yaklaşık 24 saatlik iç saati bu hızlı döngüden doğru ipucu alamaz. Bu yüzden istasyonda uyku ve aydınlatma düzeni başlı başına bir sağlık konusudur.',
    go: { mode: 'exterior', rate: 120, ext: { target: [-8, 0.5, 0], az: 2.3, pol: 1.22, dist: 175 } },
  },
  {
    kicker: 'Dış yapı', title: 'Enerji ve ısı dengesi',
    text: 'Güneş panelleri istasyonun elektriğini üretir; beyaz radyatörler fazla ısıyı uzaya atar. Dışarıda güneşe bakan yüzeylerle gölgedekiler arasındaki sıcaklık farkı iki yüz dereceyi aşabilir; içerisi ise yaşam destek sistemleri sayesinde bir ofis kadar ılımandır.',
    go: { mode: 'exterior', phase: 'day', part: 'solar', ext: { target: [-8, 5, 30], az: 1.25, pol: 1.2, dist: 105 } },
  },
  {
    kicker: 'Harmony', title: 'Uyku kabini',
    text: 'Mürettebat, telefon kulübesi büyüklüğündeki kişisel kabinlerde uyur. Yatak yoktur: uyku tulumu duvara bağlıdır ve “yukarı” ile “aşağı” olmadığı için astronot dik dururken de rahatça uyuyabilir. Kabin aynı zamanda kişinin özel alanıdır: bilgisayarı, aile fotoğrafları ve kişisel eşyaları buradadır.',
    go: { object: 'cq' },
  },
  {
    kicker: 'Hemşirelik gözüyle', title: 'Uyku ve ışık düzeni',
    text: 'Uzayda uyku çoğu zaman kısa ve bölünmüştür. İstasyonun LED lambalarının üç ayarı vardır: genel aydınlatma, uyanıklık için mavisi zengin ışık ve uyku öncesi için sıcak, loş ışık. Yeryüzünde uykuyu izlemek ve düzenlemek hemşireliğin temel işlerindendir; istasyonda bunu mürettebat, uçuş hekimlerinin desteğiyle kendisi yapar.',
    go: { nurse: true, task: 'uyku' },
  },
  {
    kicker: 'Destiny', title: 'İstasyonun “sağlık ocağı”',
    text: 'İstasyonda hastane yoktur: ilaç ve tanı çantaları, bir defibrilatör ve hastanın bağlandığı bir sedye vardır. Mürettebattan en az ikisi, yaklaşık 40 saatlik tıbbi eğitim almış Mürettebat Sağlık Görevlisidir (CMO); yerdeki uçuş hekimleri onlara uzaktan yol gösterir. Modelde bu donanım Destiny’de temsilî olarak gösteriliyor.',
    go: { object: 'ilac-cantalari' },
  },
  {
    kicker: 'Hemşirelik gözüyle', title: 'Ağırlıksız ortamda kalp masajı',
    text: 'Ağırlıksız ortamda göğse bastırdığınızda siz de geriye itilirsiniz. Avrupa uzay tıbbı kılavuzu iki yol önerir: ilk anda kurtarıcı bacaklarını hastanın gövdesine dolayıp bastırır; hasta sedyeye bağlanınca ayaklarını karşı duvara dayayıp “amuda kalkmış” gibi bası uygular. Yöntemler simülasyonlarda denenmiştir.',
    go: { nurse: true, task: 'kpr' },
  },
  {
    kicker: 'Columbus', title: 'Uzaktan yönlendirmeli ultrason',
    text: 'İstasyonun görüntüleme cihazı ultrasondur; röntgen ya da tomografi yoktur. Uzman olmayan mürettebat, yerdeki uzmanın gerçek zamanlı yönlendirmesiyle göz, kalp, damar ve karın görüntüleri alır.',
    go: { nurse: true, task: 'ultrason' },
  },
  {
    kicker: 'Unity', title: 'Mutfak ve yemek masası',
    text: 'Yemekler su eklenerek ya da ısıtılarak hazırlanır. Serbest taneler havada süzülüp göze ya da havalandırmaya kaçabileceği için tuz suda çözülmüş, karabiber yağa karıştırılmış olarak kullanılır. Kemik ve kas kaybı ile böbrek taşı riski nedeniyle enerji, D vitamini ve sıvı alımı izlenir.',
    go: { nurse: true, task: 'beslenme' },
  },
  {
    kicker: 'Tranquility', title: 'En çok sorulan soru: tuvalet',
    text: 'Ağırlıksız ortamda yer çekiminin işini hava akımı görür: fan çalışır, atık emilerek uzaklaştırılır. İdrar ayrı bir huni ve hortumla toplanıp geri kazanım sistemine gönderilir.',
    go: { object: 'whc' },
  },
  {
    kicker: 'Tranquility', title: 'Kapalı döngü: suyun yaklaşık %98’i geri kazanılır',
    text: 'İdrar, ter ve nefesteki nem toplanır, damıtılır, süzülür ve yeniden içme suyu olur. Solunan oksijenin önemli bölümü de sudan elektrolizle üretilir. Bu döngünün güvenliği, düzenli alınan su ve hava örnekleriyle denetlenir.',
    go: { object: 'wrs' },
  },
  {
    kicker: 'Hemşirelik gözüyle', title: 'Kemiğin ve kasın ilacı: egzersiz',
    text: 'Ağırlık taşıyan kemikler yükten kurtulunca, önlem alınmazsa ayda yaklaşık %1–1,5 oranında mineral yoğunluğu kaybedebilir. Karşı önlem, haftada altı gün, hazırlık dâhil günde 2,5 saate varan egzersizdir: ARED ile direnç egzersizi, T2 koşu bandında koşu, CEVIS’in yerini 2023’te alan FERGO ile bisiklet.',
    go: { nurse: true, task: 'egzersiz' },
  },
  {
    kicker: 'Cupola', title: 'Dünya’ya açılan pencere',
    text: 'Yedi pencereli gözlem kubbesi hem robot kol çalışmalarının kumanda yeri hem de birçok astronotun en sevdiği köşedir. Dünya’yı izlemek ve aileyle görüşmek, aylar süren izolasyonda ruh sağlığını korumanın yollarından biridir.',
    go: { nurse: true, task: 'psikososyal' },
  },
  {
    kicker: 'Kibō', title: 'Kozmik ışınlar ve doz izlemi',
    text: 'Yörüngede atmosferin kalkanı yoktur; Dünya’nın manyetik alanı ise yalnızca kısmen korur. Altı aylık bir görevde alınan doz, kaynağa ve Güneş döngüsüne göre yaklaşık 40–160 mSv’dir; yeryüzünde doğal kaynaklardan yılda ortalama 2,4 mSv alırız. Her astronot kişisel dozimetre taşır ve dozlar kariyer boyunca kayıt altında tutulur.',
    go: { nurse: true, task: 'radyasyon' },
  },
  {
    kicker: 'Zvezda', title: 'Rus segmenti: Chibis ile dönüşe hazırlık',
    text: 'Zvezda, istasyonun ilk yaşam modülüdür: uyku kabinleri, yemek masası, tuvalet ve koşu bandı buradadır. Chibis giysisi alt bedene negatif basınç uygulayarak kanı bacaklara çeker; dolaşım sistemini dönüşte karşılaşacağı yer çekimine hazırlar.',
    go: { object: 'chibis' },
  },
  {
    kicker: 'Quest', title: 'Uzay yürüyüşüne hazırlık',
    text: 'Uzay giysisinin iç basıncı kabin basıncının yaklaşık üçte biridir. Vurgun (dekompresyon hastalığı) riskini azaltmak için astronotlar çıkmadan önce saf oksijen soluyarak dokulardaki azotu atar. Yürüyüş boyunca giysi verileri ve kalp hızı yerden izlenir.',
    go: { nurse: true, task: 'eva-hazirlik' },
  },
  {
    kicker: 'Crew Dragon', title: 'Cankurtaran filikası',
    text: 'Kenetli her mürettebat aracı aynı zamanda tahliye aracıdır. Crew-11 ekibi, bir üyesinin sağlık sorunu nedeniyle görevini bir aydan fazla erken bitirip 15 Ocak 2026’da Dünya’ya döndü; bu, ISS tarihindeki ilk tıbbi tahliyeydi. İlke acil bakımdakiyle aynıdır: hastayı stabilize et, kesin tedavinin yapılacağı yere taşı.',
    go: { nurse: true, task: 'tahliye' },
  },
  {
    kicker: 'Kapanış', title: 'Astronomi ve tıp aynı yerde buluşur',
    text: 'Yıldızlara giden yol insan bedeninden geçer. Kemik, kas, göz, uyku, bağışıklık, ruh sağlığı: yörüngede öğrenilenler yeryüzündeki hastalara da yarar sağlar. Ay’dan dönüş günler sürecek, Mars yolculuğunda ise hızlı tahliye mümkün olmayacak; bakımın büyük bölümünü ekip kendisi üstlenecek.',
    go: { mode: 'exterior', phase: 'night', nurse: false, light: 'genel', ext: { target: [-8, 0.5, 0], az: 0.3, pol: 1.3, dist: 165 } },
  },
];
