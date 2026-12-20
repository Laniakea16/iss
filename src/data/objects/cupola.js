// Cupola: modül kartı + modüldeki nesnelerin bilgi kartları.
export const module = {
  name: 'Cupola',
  en: 'Gözlem kubbesi — İtalyanca “kubbe”',
  meta: [['Fırlatma', '8 Şubat 2010 · STS-130'], ['Pencere', '7 (6 yan + 1 orta)'], ['Orta pencere', '80 cm çap'], ['Bağlı olduğu yer', 'Tranquility’nin Dünya’ya bakan kapağı']],
  lead: 'İstasyonun Dünya’ya açılan “cumbası”. Yedi penceresinden hem gezegen hem de istasyonun dışında yapılan işler izlenir.',
  facts: [
    'Altı yamuk yan pencere, 80 cm çaplı yuvarlak orta pencerenin çevresine dizilidir. ESA, 2010’daki fırlatmada bu pencereyi uzay için yapılmış en büyük pencere olarak tanıttı.',
    'Tranquility ile birlikte fırlatıldı; yörüngede Canadarm2 ile Tranquility’nin Dünya’ya bakan kapağına taşındı.',
    'İstasyonun iki robotik iş istasyonundan biri buradadır: yaklaşan kargo araçları buradan izlenir, robot kol buradan yönetilir.',
  ],
  nurse: 'Kapalı ve yalıtılmış bir ortamda “dışarıya bakabilmek” bir lüks değil, ruh sağlığı aracıdır. Bu durum, uzun süre yatan ya da izole edilen hastalar için pencerenin, gün ışığının ve manzaranın önemini düşündürür.',
  didYouKnow: 'Astronot Don Pettit, Cupola’dan art arda çektiği 30 saniyelik pozları üst üste bindirerek yıldız izi fotoğrafları üretti.',
  sources: [
    { t: 'ESA — Cupola', u: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola' },
    { t: 'NASA — Cupola', u: 'https://www.nasa.gov/international-space-station/cupola' },
  ],
};

export default {
  'cupola-pencereler': {
    name: 'Cupola pencereleri',
    en: 'Cupola windows',
    cat: 'gozlem',
    lead: 'Altı yan pencere ve ortadaki 80 cm’lik yuvarlak pencere. Dünya yaklaşık 400 km aşağıda akar; istasyon yaklaşık 90 dakikada bir tam tur atar.',
    facts: [
      'Orta pencere 80 cm çapındadır; ESA onu fırlatıldığı 2010’da uzay için yapılmış en büyük pencere olarak tanıttı.',
      'Pencerelerin dışında, kullanılmadıkları zaman kapatılan koruyucu kepenkler vardır.',
      'Tasarım amacı manzara değil, iş güvenliğidir: robot kol çalışmaları, araç yaklaşmaları ve uzay yürüyüşleri doğrudan gözle izlenir.',
      'İstasyon Dünya’nın çevresinde günde yaklaşık 16 tur attığı için buradan günde 16 gün doğumu ve 16 gün batımı görülür.',
    ],
    how: 'Pencerelere tıklayıp sürükleyerek çevreye bakın: aşağıda Dünya, yanlarda istasyonun diğer modülleri ve güneş panelleri görünür. Alt çubuktan gece ve gündüz tarafına geçebilirsiniz.',
    nurse: 'Mürettebat boş zamanının önemli bir bölümünü Dünya’ya bakarak ve fotoğraf çekerek geçirir. Yalıtılmış ortamda anlam, aidiyet ve dinlenme sağlayan bu tür etkinlikler psikososyal bakımın parçasıdır.',
    didYouKnow: 'İstasyon saatte yaklaşık 27.600 km hızla gider; Türkiye’nin batısından doğusuna geçmesi birkaç dakika sürer.',
    sources: [
      { t: 'ESA — Cupola', u: 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola' },
      { t: 'NASA — Cupola', u: 'https://www.nasa.gov/international-space-station/cupola' },
    ],
  },
  'rws-cupola': {
    name: 'Robotik iş istasyonu',
    en: 'Robotic Workstation (RWS)',
    cat: 'sistem',
    lead: 'Canadarm2 robot kolunun yönetildiği iki konsoldan biri (diğeri Destiny’de). İki el kumandası ve kol kameralarını gösteren ekranlardan oluşur.',
    facts: [
      'Bir el kumandası kolu öteler (ileri–geri, sağ–sol, yukarı–aşağı), diğeri döndürür.',
      'Cupola’nın pencereleri, kolun ve yaklaşan araçların doğrudan görülmesini sağlar.',
      'Kendi kendine kenetlenmeyen bazı kargo araçları (ör. Cygnus) serbest uçuşta robot kolla yakalanır ve istasyona yanaştırılır.',
    ],
    nurse: 'El–göz eşgüdümü gerektiren bu iş, uykusuzluk ve yorgunluktan doğrudan etkilenir. Kritik görevlerden önce uykuyu ve iş yükünü değerlendirmek, klinikteki “göreve uygunluk” düşüncesine benzer.',
    sources: [
      { t: 'NASA — Robotics workstation in the International Space Station’s Cupola', u: 'https://www.nasa.gov/image-article/robotics-workstation-international-space-stations-cupola/' },
      { t: 'NASA — Cupola', u: 'https://www.nasa.gov/international-space-station/cupola' },
    ],
  },
  'cupola-kamera': {
    name: 'Dünya gözlem kamerası',
    en: 'Crew Earth observation camera',
    cat: 'gozlem',
    lead: 'Uzun odaklı objektifli fotoğraf makinesi. Mürettebat buradan şehirleri, kasırgaları, yanardağları ve gece ışıklarını görüntüler.',
    facts: [
      'Makineler cırt cırtla duvara tutturulur. Ağırlıksız ortamda en ağır objektif bile elde “tüy gibi” durur.',
      'Uzun pozlamalı çekimlerde yıldız izleri ve atmosferin üst katmanlarındaki hava ışıması (airglow) görünür hâle gelir.',
      'Gece çekilen şehir ışıkları fotoğrafları, ışık kirliliği araştırmalarında da kullanılır.',
    ],
    nurse: 'Fotoğrafçılık istasyonda en sevilen boş zaman uğraşlarından biridir. Astronot anlatımları, hobi ve yaratıcı etkinliklerin uzun görevlerde stresle baş etmeye yardım edebileceğini düşündürür.',
    sources: [
      { t: 'NASA Scientific Visualization Studio — Star trails from the ISS', u: 'https://svs.gsfc.nasa.gov/31347' },
    ],
  },
};
