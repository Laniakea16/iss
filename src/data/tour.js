// Rehberli tur: "Astronomi ve Tıp" sunumu için sıralı duraklar.
// go alanları: mode:'exterior' (+ ext:{target,az,pol,dist}, part, rate, phase) | task | object | module (+ view, card); nurse, light isteğe bağlı.
export const TOUR = [
  {
    kicker: 'Başlangıç', title: 'Yörüngede bir ev ve laboratuvar',
    text: 'Uluslararası Uzay İstasyonu (ISS), Dünya’dan yaklaşık 400 km yüksekte, saatte yaklaşık 27.700 km hızla döner; bir turu yaklaşık 90 dakika sürer. Kasım 2000’den beri içinde kesintisiz olarak insan yaşıyor.',
    go: { mode: 'exterior', phase: 'day', nurse: false, light: 'genel', ext: { target: [-8, 0.5, 0], az: 0.72, pol: 1.13, dist: 150 } },
  },
  {
    kicker: 'Astronomi', title: 'Günde yaklaşık 16 gün doğumu',
    text: 'İstasyon yaklaşık her 90 dakikada bir gündüzden geceye geçer. Vücudun 24 saatlik iç saati bu ritme uyamaz; bu yüzden istasyonda uyku ve aydınlatma düzeni başlı başına bir sağlık konusudur.',
    go: { mode: 'exterior', rate: 120, ext: { target: [-8, 0.5, 0], az: 2.3, pol: 1.22, dist: 175 } },
  },
  {
    kicker: 'Dış yapı', title: 'Enerji ve ısı dengesi',
    text: 'Güneş panelleri istasyonun elektriğini üretir; beyaz radyatörler fazla ısıyı uzaya atar. Dışarıda güneşte ve gölgede sıcaklık yüzlerce derece değişirken, içerisi yaşam destek sistemleri sayesinde bir ofis kadar ılımandır.',
    go: { mode: 'exterior', phase: 'day', part: 'solar', ext: { target: [-8, 5, 30], az: 1.25, pol: 1.2, dist: 105 } },
  },
  {
    kicker: 'Harmony', title: 'Uyku kabini',
    text: 'Mürettebat, telefon kulübesi büyüklüğündeki kişisel kabinlerde uyur. Uyku tulumu duvara bağlıdır; “yukarı” ve “aşağı” olmadığı için yatak dik de durabilir. Kabin aynı zamanda özel alandır: bilgisayar, aile fotoğrafları, kişisel eşyalar.',
    go: { object: 'cq' },
  },
  {
    kicker: 'Uzay hemşiresi', title: 'Uyku ve ışık düzeni',
    text: 'Uzayda uyku çoğu zaman kısa ve bölünmüştür. İstasyonun LED lambaları üç ayarlıdır: genel aydınlatma, uyanıklık için maviden zengin ışık ve uyku öncesi sıcak, loş ışık. Uykuyu izlemek ve düzenlemek tam bir hemşirelik işidir.',
    go: { nurse: true, task: 'uyku' },
  },
  {
    kicker: 'Destiny', title: 'İstasyonun “sağlık ocağı”',
    text: 'İstasyonda hastane yoktur: ilaç ve tanı çantaları, bir defibrilatör ve hastanın bağlandığı bir sedye vardır. Mürettebattan en az iki kişi, yaklaşık 40 saatlik eğitim almış “mürettebat sağlık görevlisi”dir (CMO); yerdeki uçuş hekimi onlara uzaktan yol gösterir.',
    go: { object: 'ilac-cantalari' },
  },
  {
    kicker: 'Uzay hemşiresi', title: 'Ağırlıksız ortamda kalp masajı',
    text: 'Yerçekimi yokken göğse bastırdığınızda kendiniz geri itilirsiniz. Bu yüzden hasta sedyeye bağlanır; kurtarıcı da kendini sabitler ya da ayaklarını karşı duvara dayayarak “amuda kalkmış” hâlde bası uygular.',
    go: { nurse: true, task: 'kpr' },
  },
  {
    kicker: 'Columbus', title: 'Uzaktan yönlendirmeli ultrason',
    text: 'İstasyonun görüntüleme cihazı ultrasondur; röntgen ya da tomografi yoktur. Uzman olmayan mürettebat, yerdeki uzmanın gerçek zamanlı yönlendirmesiyle göz, kalp, damar ve karın görüntüsü alır.',
    go: { nurse: true, task: 'ultrason' },
  },
  {
    kicker: 'Unity', title: 'Mutfak ve yemek masası',
    text: 'Yemekler su eklenerek ya da ısıtılarak hazırlanır; kırıntı ve damlacık havada süzüldüğü için tuz ve karabiber bile sıvıdır. Yeterli enerji, D vitamini ve sıvı alımı; kemik, kas ve böbrek taşı riski açısından izlenir.',
    go: { nurse: true, task: 'beslenme' },
  },
  {
    kicker: 'Tranquility', title: 'En çok sorulan soru: tuvalet',
    text: 'Yerçekiminin yerini hava akımı alır: fan çalışır, atık emilerek uzaklaştırılır. İdrar ayrı bir huni ve hortumla toplanır ve geri kazanım sistemine gönderilir.',
    go: { object: 'whc' },
  },
  {
    kicker: 'Tranquility', title: 'Kapalı döngü: suyun yaklaşık %98’i geri kazanılır',
    text: 'İdrar, ter ve nefesteki nem toplanır, damıtılır, süzülür ve yeniden içme suyu olur. Solunan oksijenin önemli bölümü de sudan elektrolizle üretilir. Bu döngünün güvenliği düzenli su ve hava örnekleriyle izlenir.',
    go: { object: 'wrs' },
  },
  {
    kicker: 'Uzay hemşiresi', title: 'Kemiğin ve kasın ilacı: egzersiz',
    text: 'Yük binmeyince, ağırlık taşıyan kemikler ayda yaklaşık %1–1,5 mineral yoğunluğu kaybedebilir. Karşı önlem, haftada altı gün, günde yaklaşık iki saatlik egzersizdir: ARED ile direnç, T2 ile koşu, CEVIS ile bisiklet.',
    go: { nurse: true, task: 'egzersiz' },
  },
  {
    kicker: 'Cupola', title: 'Dünya’ya açılan pencere',
    text: 'Yedi pencereli gözlem kubbesi hem robot kol çalışmalarının kumanda yeri hem de mürettebatın en sevdiği köşedir. Dünya’yı izlemek ve aileyle görüşmek, aylar süren izolasyonda ruh sağlığını korumanın yollarındandır.',
    go: { nurse: true, task: 'psikososyal' },
  },
  {
    kicker: 'Kibo', title: 'Kozmik ışınlar ve doz izlemi',
    text: 'Burada atmosferin koruması yoktur: altı aylık bir görevde alınan doz kabaca 40–160 mSv’dir; yeryüzünde doğal kaynaklardan yılda ortalama 2,4 mSv alırız. Her astronot kişisel dozimetre taşır ve dozlar kariyer boyunca kayıt altında tutulur.',
    go: { nurse: true, task: 'radyasyon' },
  },
  {
    kicker: 'Zvezda', title: 'Rus segmenti: Chibis ile dönüşe hazırlık',
    text: 'Zvezda, istasyonun ilk yaşam modülüdür: uyku kabinleri, yemek masası, tuvalet ve koşu bandı buradadır. Chibis giysisi alt bedene negatif basınç uygulayarak kanı bacaklara çeker; dolaşımı dönüşte karşılaşacağı yerçekimine alıştırır.',
    go: { object: 'chibis' },
  },
  {
    kicker: 'Quest', title: 'Uzay yürüyüşüne hazırlık',
    text: 'Uzay giysisinin iç basıncı kabin basıncının yaklaşık üçte biridir. Vurgun (dekompresyon hastalığı) riskini azaltmak için astronotlar çıkmadan önce saf oksijen soluyarak kandaki azotu atar; yürüyüş boyunca yaşam belirtileri yerden izlenir.',
    go: { nurse: true, task: 'eva-hazirlik' },
  },
  {
    kicker: 'Crew Dragon', title: 'Cankurtaran filikası',
    text: 'Kenetli her mürettebat aracı aynı zamanda tahliye aracıdır. Ocak 2026’da Crew-11 ekibi, bir astronotun sağlık sorunu nedeniyle görevini erken bitirip döndü: istasyon tarihinin ilk tıbbi tahliyesi. Yörüngede hedef, stabilize etmek ve güvenle taşımaktır.',
    go: { nurse: true, task: 'tahliye' },
  },
  {
    kicker: 'Kapanış', title: 'Astronomi ve tıp aynı yerde buluşur',
    text: 'Yıldızlara giden yol insan bedeninden geçer. Kemik, kas, göz, uyku, bağışıklık, ruh sağlığı: yörüngede öğrenilenler yeryüzündeki hastalara da döner. Ay ve Mars yolculuklarında ise tahliye mümkün olmayacak; bakım ekibin kendi içinde verilecek.',
    go: { mode: 'exterior', phase: 'night', nurse: false, light: 'genel', ext: { target: [-8, 0.5, 0], az: 0.3, pol: 1.3, dist: 165 } },
  },
];
