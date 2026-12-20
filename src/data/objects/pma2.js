// PMA-2 + IDA-2: modül kartı + modüldeki nesnelerin bilgi kartları.
export const module = {
  name: 'PMA-2 ve IDA-2',
  en: 'Pressurized Mating Adapter 2 — Harmony’nin ileri ucundaki geçit',
  meta: [['Fırlatma', 'Aralık 1998 · STS-88 (Unity ile birlikte)'], ['Kütle', '≈ 1,4 ton (1.376 kg)'], ['Bugünkü yeri', 'Harmony’nin ileri ucu'], ['IDA-2 montajı', '19 Ağustos 2016 · uzay yürüyüşü']],
  lead: 'Harmony’nin ileri ucundaki geçit. Üzerindeki IDA-2 adaptörü sayesinde Crew Dragon gibi ticari mürettebat kapsülleri buraya doğrudan kenetlenir.',
  facts: [
    'PMA-2 de Unity ile birlikte STS-88 görevinde (Aralık 1998) geldi; önce Unity’nin, 2001’den sonra Destiny’nin ileri kapağında mekik bağlantı noktası oldu.',
    'Kasım 2007’de Canadarm2 onu Harmony’nin ileri ucuna taktı; iki gün sonra Harmony ile birlikte Destiny’nin ileri kapağına yerleşti.',
    'IDA-2, 18 Temmuz 2016’da SpaceX CRS-9 ile fırlatıldı; 19 Ağustos 2016’da Jeff Williams ile Kate Rubins bir uzay yürüyüşünde onu yerine taktı.',
  ],
  nurse: 'Tahliye gerekirse hasta kapsüle bu tür bir geçitten geçer. Geçişten önce yaşamsal bulguların, ilaçların ve kayıtların devredilmesi, hemşirelikteki hasta nakli sürecine benzer.',
  didYouKnow: 'Crew Dragon, IDA-2’ye ilk kez 3 Mart 2019’da, mürettebatsız deneme uçuşunda otomatik olarak kenetlendi.',
  sources: [
    { t: 'Wikipedia — Pressurized Mating Adapter', u: 'https://en.wikipedia.org/wiki/Pressurized_Mating_Adapter' },
    { t: 'Space.com (2007) — Space Station Astronauts Move Shuttle Docking Port', u: 'https://www.space.com/4625-space-station-astronauts-move-shuttle-docking-port.html' },
    { t: 'NASA — Spacewalkers Successfully Install New Docking Adapter for Commercial Crew Flights', u: 'https://www.nasa.gov/image-article/spacewalkers-successfully-install-new-docking-adapter-commercial-crew-flights/' },
  ],
};

export default {
  'pma2-tunel': {
    name: 'PMA-2 tüneli',
    en: 'PMA-2 transfer tunnel',
    cat: 'sistem',
    lead: 'Harmony ile Dragon arasındaki kısa, basınçlı tünel. Bir ucunda Harmony’nin kare kapağı, öbür ucunda IDA-2 üzerinden kapsüle açılan yuvarlak kapak bulunur.',
    facts: [
      'Kütlesi yaklaşık 1.376 kg (3.033 lb) olarak bildirilmiştir.',
      'Aynı adaptör 1998’den beri üç farklı yerde durdu: Unity’nin ve Destiny’nin ileri kapağında, şimdi de Harmony’nin ileri ucunda.',
      'Harmony’nin uzaya bakan (zenit) kapağında benzer bir geçit vardır: PMA-3 ve IDA-3.',
    ],
    how: 'Kapsül IDA halkasına kenetlenir ve mandallar kapanır; sızdırmazlık kontrolü ve basınç eşitlemeden sonra mürettebat kapağı açar.',
    nurse: 'Yeni gelen mürettebatın ilk saatleri, hemşirelikteki “kabul ve ilk değerlendirme” anına benzer: kimin neye ihtiyacı var, nelere bakılmalı, hangi bilgi devredilmeli.',
    sources: [
      { t: 'Wikipedia — Pressurized Mating Adapter', u: 'https://en.wikipedia.org/wiki/Pressurized_Mating_Adapter' },
      { t: 'Space.com (2007) — Space Station Astronauts Move Shuttle Docking Port', u: 'https://www.space.com/4625-space-station-astronauts-move-shuttle-docking-port.html' },
    ],
  },
  'pma2-ida': {
    name: 'IDA-2 kenetlenme halkası',
    en: 'International Docking Adapter 2',
    cat: 'sistem',
    lead: 'PMA-2’nin Dragon ucuna takılan halka. Ticari mürettebat araçlarının otomatik kenetlenebilmesi için ortak bir arayüz sağlar.',
    facts: [
      'IDA-2, 18 Temmuz 2016’da SpaceX CRS-9 görevinde fırlatıldı.',
      'İlk IDA 2015’te bir fırlatma kazasında kaybolduğu için IDA-2, önce planlanan PMA-3 yerine PMA-2’ye takıldı.',
      '19 Ağustos 2016’da Jeff Williams ile Kate Rubins uzay yürüyüşüyle monte etti; yürüyüş yaklaşık 5 saat 58 dakika sürdü. Güç ve veri kabloları da bağlandı.',
      'İkinci IDA (IDA-3) 2019’da Harmony’nin zenit kapısındaki PMA-3’e takıldı.',
    ],
    nurse: 'Ortak arayüz fikri hemşirelikte de tanıdıktır: farklı kurumların araçları, ortak protokol ve standart etiketlerle aynı kapıya bağlanınca bakımın kesintisiz sürmesi kolaylaşır.',
    sources: [
      { t: 'Wikipedia — International Docking Adapter', u: 'https://en.wikipedia.org/wiki/International_Docking_Adapter' },
      { t: 'NASA — Spacewalkers Successfully Install New Docking Adapter for Commercial Crew Flights', u: 'https://www.nasa.gov/image-article/spacewalkers-successfully-install-new-docking-adapter-commercial-crew-flights/' },
    ],
  },
};
