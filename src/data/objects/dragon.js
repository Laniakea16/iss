// SpaceX Crew Dragon: modül kartı + modüldeki nesnelerin bilgi kartları.
export const module = {
  name: 'Crew Dragon',
  en: 'SpaceX Crew Dragon — mürettebat kapsülü',
  meta: [['Üretici', 'SpaceX'], ['Mürettebat', 'Normalde 4 kişi (tasarımda 7’ye kadar)'], ['Bağlantı', 'Harmony’nin ileri ya da zenit ucu (modelde ileri uç · IDA-2 / PMA-2)'], ['Crew-11 dönüşü', 'Ayrılıştan yaklaşık 10,5 saat sonra suya iniş']],
  lead: 'SpaceX’in dört kişilik mürettebat kapsülü. İstasyona bağlı kaldığı sürece mürettebatın eve dönüş aracıdır; Ocak 2026’da ISS tarihindeki ilk tıbbi tahliyeyi bu araç yaptı.',
  facts: [
    'Standart düzende dört koltuk vardır; tasarımda yedi kişiye kadar kapasite öngörülmüştür.',
    'Kontroller büyük ölçüde dokunmatik ekranlarla yapılır; Demo-2 uçuşunda Behnken üç ekranı Uzay Mekiği’nin düğme dolu kokpitiyle karşılaştırdı.',
    'Crew-11’i taşıyan Dragon “Endeavour”, 14 Ocak 2026’da istasyondan ayrıldı; 15 Ocak’ta San Diego açıklarında suya indi.',
    'Dört mürettebat üyesi inişten sonra kurtarma gemisinde muayene edildi ve San Diego’da hastaneye götürüldü.',
  ],
  nurse: 'Kapsül, bakım zincirinin son halkasıdır: yerde hastane hazır bekler, ama dönüş boyunca herkes giysisiyle koltuğuna bağlıdır ve hastaya müdahale olanağı sınırlıdır. Bu yüzden ayrılıştan önceki hazırlık belirleyicidir. Nakil hemşireliği bilgisi, bu hazırlığın nasıl planlanacağını anlamaya yardım eder.',
  didYouKnow: 'Soyuz ayrılıştan yaklaşık 3,5 saat sonra karaya iner; Crew-11’in Dragon’u ise yaklaşık 10,5 saatte suya indi.',
  sources: [
    { t: 'Spaceflight Now (2026) — Crew-11 safely splashes down after shortened mission', u: 'https://spaceflightnow.com/2026/01/15/crew-11-safely-splashes-down-after-shortened-mission/' },
    { t: 'Space.com — The touchscreen controls of SpaceX’s Crew Dragon', u: 'https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html' },
    { t: 'Scientific American (2026) — Evacuated ISS astronauts return to Earth', u: 'https://www.scientificamerican.com/article/evacuated-iss-astronauts-return-to-earth-as-nasa-prepares-for-artemis-moon/' },
  ],
};

export default {
  'dragon-koltuklar': {
    name: 'Mürettebat koltukları',
    en: 'Crew Dragon seats',
    cat: 'yasam',
    lead: 'Dört koltuk yan yana sıralanır ve geriye yaslanır; sırtlar ısı kalkanına, bakışlar burna ve ekranlara dönüktür.',
    facts: [
      'Standart düzende dört koltuk bulunur; tasarımda yedi kişiye kadar kapasite öngörülmüştür.',
      'Demo-2’de 1. ve 4. koltuklar boştu; Hurley 2., Behnken 3. koltukta oturdu.',
      'Mürettebat kalkış ve inişte, her astronot için ölçüye göre üretilmiş basınçlı giysi giyer.',
      'Her koltukta çok noktalı emniyet kemeri ve yan destekler vardır; kargo koltukların altındaki boşlukta taşınır.',
    ],
    nurse: 'Hasta için koltuk ve kemer bir sabitleme aracıdır. Hemşirelikte nakil öncesi son iş “güvenlik kontrolü”dür: kemerler, hatlar ve kablolar, hastanın rahatlığı ve ağrı düzeyi gözden geçirilir.',
    sources: [
      { t: 'Space.com — Tour SpaceX’s Crew Dragon spaceship in orbit with NASA’s Demo-2 astronauts', u: 'https://www.space.com/spacex-crew-dragon-astronauts-demo-2-video-tour.html' },
      { t: 'NASA Commercial Crew — Crew Dragon displays and crew spacesuits ready for mission to space station (2020)', u: 'https://blogs.nasa.gov/commercialcrew/2020/05/12/crew-dragon-displays-and-crew-spacesuits-ready-for-mission-to-space-station' },
    ],
  },
  'dragon-ekranlar': {
    name: 'Dokunmatik ekranlar',
    en: 'Crew Dragon touchscreens',
    cat: 'sistem',
    lead: 'Dragon’un kontrol paneli neredeyse tamamen dokunmatik ekranlardan oluşur. Üç büyük ekran koltukların karşısındadır.',
    facts: [
      'Space.com, arayüzü “neredeyse tümüyle dokunmatik” olarak tanımlar.',
      'Demo-2’de Bob Behnken üç ekranı gösterip bunu Uzay Mekiği’nin düğme dolu kokpitiyle karşılaştırdı.',
      'Dragon, IDA-2’ye ilk kenetlenmesini (3 Mart 2019, mürettebatsız) otomatik yaptı; mürettebat gerektiğinde müdahale edebilir.',
    ],
    nurse: 'Ekrandaki bilgiyi hızlı ve doğru okumak, yoğun bakımda monitör izlemekle aynı insan faktörü sorunudur. Sade arayüz, sınırlı dikkat altında hata riskini azaltır.',
    sources: [
      { t: 'Space.com — The touchscreen controls of SpaceX’s Crew Dragon', u: 'https://www.space.com/spacex-crew-dragon-touchscreen-astronaut-thoughts.html' },
      { t: 'Space.com — Tour SpaceX’s Crew Dragon spaceship in orbit with NASA’s Demo-2 astronauts', u: 'https://www.space.com/spacex-crew-dragon-astronauts-demo-2-video-tour.html' },
    ],
  },
  'dragon-pencereler': {
    name: 'Yan pencereler',
    en: 'Crew Dragon windows',
    cat: 'gozlem',
    lead: 'Kapsülün yan duvarlarında küçük pencereler bulunur. Koltuktan Dünya’yı ve uzayı görmeyi sağlarlar.',
    facts: [
      'SpaceX’in 2015’teki tanıtımında dört pencere anlatıldı; Behnken de Demo-2 turunda dört pencereyi gösterdi.',
      'Pencereler yan duvarlardadır; kapsül istasyona bağlıyken dışarısı (uzay ve istasyonun gövdesi) görünür.',
    ],
    nurse: 'Dışarıya bakabilmek psikososyal bakımın küçük bir parçasıdır: sınırlı, kapalı bir ortamda manzara ve gün ışığı yönelim duygusunu destekler. Yolculuk sırasında hasta için de sakinleştirici olabilir.',
    sources: [
      { t: 'Space.com — Step Inside Crew Dragon: SpaceX Reveals Interior of Crewed Space Capsule (2015)', u: 'https://www.space.com/30518-spacex-crew-dragon-spacecraft-interior-video.html' },
      { t: 'Space.com — Tour SpaceX’s Crew Dragon spaceship in orbit with NASA’s Demo-2 astronauts', u: 'https://www.space.com/spacex-crew-dragon-astronauts-demo-2-video-tour.html' },
    ],
  },
  'dragon-tuvalet': {
    name: 'Tuvalet',
    en: 'Crew Dragon toilet',
    cat: 'yasam',
    lead: 'Burnun yakınında, kapağın yanında, perdeyle ayrılmış küçük bir tuvalet bölmesi bulunur. Mahremiyeti perde sağlar.',
    facts: [
      'Kaynaklara göre tuvalet burun bölümünde, kenetlenme kapağının yanında yer alır ve perdeyle kapatılır.',
      'Dragon’un ayrıntılı tuvalet donanımı kamuya açık kaynaklarda sınırlı anlatılır; modeldeki iç parçalar temsilîdir.',
    ],
    nurse: 'Boşaltım bakımı, tahliye gibi stresli koşullarda da sürer: mahremiyet, onur ve idrar çıkışının izlenmesi hasta güvenliğinin parçasıdır. Dar kabinde bunu sağlamak ayrı bir beceri ister.',
    sources: [
      { t: 'Space.com — Step Inside Crew Dragon: SpaceX Reveals Interior of Crewed Space Capsule (2015)', u: 'https://www.space.com/30518-spacex-crew-dragon-spacecraft-interior-video.html' },
      { t: 'Wikipedia — SpaceX Dragon 2', u: 'https://en.wikipedia.org/wiki/SpaceX_Dragon_2' },
    ],
  },
  'dragon-kargo': {
    name: 'Kargo',
    en: 'Crew Dragon cargo',
    cat: 'yasam',
    lead: 'Koltukların altındaki boşluk kapsülün ambarıdır. Yükler kayışlı kargo çantalarında taşınır.',
    facts: [
      'Koltukların altında kargo için ayrılmış bir bölüm vardır; taşınan yükün miktarı görevden göreve değişir.',
      'Operasyonel uçuşlarda kargo çok daha yoğun yerleştirilir; kabin tanıtımdaki kadar boş değildir.',
      'Kargo çantaları kayışlarla sabitlenir, çünkü ağırlıksızlıkta ve inişte yükler yerinden oynar.',
    ],
    nurse: 'İstasyonda yapılamayan analizler için kan, idrar ve diğer örneklerin Dünya’ya dönüşü sağlık bakımının parçasıdır. Örnek etiketleme ve soğuk zincir hemşirelikte tanıdık işlerdir.',
    sources: [
      { t: 'Space.com — In Photos: A Behind-the-Scenes Look at SpaceX’s Crew Dragon Spaceship', u: 'https://www.space.com/41482-space-crew-dragon-behind-the-scenes-photos.html/2' },
      { t: 'Lewandowski ve ark. (2024) Front Space Technol — spaceflight medical systems', u: 'https://doi.org/10.3389/frspt.2024.1384457' },
    ],
  },
  'dragon-acil': {
    name: 'Acil durum ve tıbbi donanım',
    en: 'Emergency and medical equipment',
    cat: 'guvenlik',
    lead: 'Kapsülde acil durum donanımı bulunur. Yangına karşı azotlu bir söndürme sistemi vardır; kabin tıbbi kitinin içeriği ise kamuya ayrıntılı açıklanmamıştır.',
    facts: [
      'Dragon’da gaz hâlinde azot kullanan, sabit ve taşınabilir hatları olan bir yangın söndürme sistemi bulunur.',
      'Mürettebat kalkış ve inişte basınçlı giysi giyer; giysi, ekipman arızası ya da ani basınç kaybına karşı yedek koruma sağlar.',
      'Haziran 2026’da Zvezda’nın PrK tünelindeki sızıntı artınca NASA, Crew-12’nin dört üyesi ile Chris Williams’ı önlem olarak Dragon’a aldı; ardından normal işleyişe dönüldü.',
      'Dragon’un tıbbi donanımının ayrıntılı listesi bulunamadı; modeldeki yeşil çanta ve etiketler temsilîdir.',
    ],
    nurse: 'Tahliye ya da sığınak durumunda, kısıtlı donanımla öncelik belirlemek hemşirelikteki triyaj mantığına benzer. Kapsülde bulunan malzeme önceden bilinmeli, kullanımı tatbikatla pekiştirilmelidir.',
    sources: [
      { t: 'Silverman, Irby ve Agerton (2020) — Development of the Crew Dragon ECLSS (ICES-2020-333)', u: 'https://web.mit.edu/2.70/Reading%20Materials/SpaceX%20Dragon%20capsule%20ICES-2020-333.pdf' },
      { t: 'NASA Commercial Crew — Crew Dragon displays and crew spacesuits ready for mission to space station (2020)', u: 'https://blogs.nasa.gov/commercialcrew/2020/05/12/crew-dragon-displays-and-crew-spacesuits-ready-for-mission-to-space-station' },
      { t: 'Scientific American (2026) — Astronauts take shelter on the International Space Station because of air leaks', u: 'https://www.scientificamerican.com/article/astronauts-take-shelter-on-the-international-space-station-due-to-air-leaks/' },
    ],
  },
};
