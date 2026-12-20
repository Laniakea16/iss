// Bishop (Nanoracks) hava kilidi: modül kartı + nesne kartları.
export const module = {
  name: 'Bishop hava kilidi',
  en: 'Nanoracks Bishop Airlock — ticari hava kilidi',
  meta: [['Fırlatma', '6 Aralık 2020 · SpaceX CRS-21'], ['Bağlanma', '19 Aralık 2020 · Tranquility’nin iskele kapağı'], ['Basınçlı hacim', '≈ 3,99 m³'], ['Kapasite', 'JEM hava kilidinin ≈ 5 katı']],
  lead: 'İstasyonun ilk ticari olarak finanse edilen hava kilidi. Küp uyduları ve dış yükleri uzaya çıkarmak için kullanılır.',
  facts: [
    'NASA, NanoRacks’in önerisini 2017’de kabul etti; Bishop böylece ilk ticari finansmanlı hava kilidi oldu.',
    'CRS-21 ile fırlatıldı; Canadarm2 onu Tranquility’nin iskele tarafındaki kapağa bağladı.',
    'Küp uydular ve dış yükler için tasarlandı; Japon JEM hava kilidinin yaklaşık beş katı kapasite sunuyor.',
  ],
  didYouKnow: '2 Temmuz 2022’de Bishop’tan ilk kez bir çöp torbası bırakıldı. İçinde yaklaşık 78 kg atık vardı ve atmosfere girince yandı; torba yaklaşık 270 kg’a kadar atık alabiliyor.',
  sources: [
    { t: 'NASA — A New Doorway to Space', u: 'https://www.nasa.gov/humans-in-space/a-new-doorway-to-space' },
    { t: 'ISS National Laboratory — Nanoracks (Bishop) Airlock', u: 'https://issnationallab.org/?p=50240' },
    { t: 'eoPortal — ISS: Bishop Airlock Module', u: 'https://www.eoportal.org/satellite-missions/iss-bishop-airlock' },
    { t: 'Space.com (2022) — Trash bag jettisoned from space station in waste-management first', u: 'https://www.space.com/trash-bag-jettisoned-space-station-nanoracks' },
  ],
};

export default {
  'bishop-kilit': {
    name: 'Hava kilidi odası ve yük montajı',
    en: 'Airlock chamber and payload mounting',
    cat: 'sistem',
    lead: 'Küçük, yuvarlak bir oda: bir ucu Tranquility’ye, öbür ucu uzaya açılır. Yükler iki kapak arasında hazırlanır; oda boşaltılınca dış kapak açılabilir.',
    facts: [
      'İç kapak Tranquility’ye, dış kapak uzaya açılır; iki kapak aynı anda açık olmaz.',
      'Basınçlı hacmi yaklaşık 3,99 m³; kütlesi kabaca bir ton, boyutu yaklaşık 2,4 m çap × 2,1 m (8 × 7 ft).',
      'NASA’ya göre altı dış montaj noktası ve veri iletmek için bir Wi-Fi anteni bulunur.',
      'Odanın içindeki tabla, vana ve panel ayrıntıları kaynaklarda verilmedi; model temsilîdir.',
    ],
    how: 'Yük içeriden hazırlanır, iç kapak kapanır, oda boşaltılır ve dış kapak açılır. Dönüşte oda yeniden basınçlandırılır.',
    sources: [
      { t: 'NASA — A New Doorway to Space', u: 'https://www.nasa.gov/humans-in-space/a-new-doorway-to-space' },
      { t: 'eoPortal — ISS: Bishop Airlock Module', u: 'https://www.eoportal.org/satellite-missions/iss-bishop-airlock' },
      { t: 'SpaceNews — The Nanoracks Bishop airlock at work in orbit on ISS', u: 'https://spacenews.com/the-nanoracks-bishop-airlock-at-work-in-orbit-on-iss/' },
    ],
  },
  'bishop-yuk': {
    name: 'Küp uydu fırlatıcı',
    en: 'NanoRacks CubeSat Deployer',
    cat: 'bilim',
    lead: 'Küp uydular (CubeSat), standart küçük kutulara yerleştirilir ve uzaya bırakılır. Bishop, bu uyduların istasyondan çıkışını kolaylaştırmak için tasarlandı.',
    facts: [
      'Küp uydunun temel birimi “1U”dur: yaklaşık 10 cm’lik bir küp. Bir NanoRacks fırlatıcısı 6U’ya kadar uydu alır.',
      'Bishop, küp uyduların yanında daha büyük uyduların bırakılmasına ve istasyonun içine ve dışına kargo aktarılmasına olanak verir.',
      'Modeldeki fırlatıcılar, tabla ve küp uydular temsilîdir; gerçek düzen kaynaklarda ayrıntılı verilmedi.',
    ],
    sources: [
      { t: 'Wikipedia — Nanoracks CubeSat Deployer', u: 'https://en.wikipedia.org/wiki/Nanoracks_CubeSat_Deployer' },
      { t: 'NASA — A New Doorway to Space', u: 'https://www.nasa.gov/humans-in-space/a-new-doorway-to-space' },
    ],
  },
};
