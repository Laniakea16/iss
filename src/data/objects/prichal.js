// Prichal (UM): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Prichal (UM)',
  en: 'Uzlovoy Modul “Prichal” — Rus düğüm modülü',
  meta: [['Fırlatma', '24 Kasım 2021 · Soyuz-2.1b'], ['Kenetlenme', '26 Kasım 2021 · Nauka’nın alt kapağı'], ['Kütle', '≈ 4 ton'], ['Kenetlenme noktası', '6 (1 aktif, 5 pasif hibrit)']],
  lead: 'Nauka’nın altına bağlanan küçük düğüm modülü. Altı kenetlenme noktasıyla Rus tarafına yeni araçlar ve ileride yeni modüller bağlamak için yapıldı.',
  facts: [
    'Progress M-UM taşıyıcısıyla 24 Kasım 2021’de fırlatıldı ve 26 Kasım 2021’de Nauka’nın nadir kapağına bağlandı.',
    'Altı kenetlenme noktasından biri aktif, beşi pasif hibrittir; biri Nauka’ya bağlıdır, alttaki Soyuz için kullanılır, yan noktalar şimdilik boştur.',
    'Kütlesi yaklaşık 4 tondur; Nauka’dan sonra gelen bu modül, Rus segmentini aşağıya doğru uzatır.',
    'Soyuz MS-29, 14 Temmuz 2026’da bu modüle kenetlendi (NASA); Aralık 2026 kaynaklarına göre hâlâ alt noktadadır.',
  ],
  nurse: 'Prichal bir “geçiş bölgesi”dir: Soyuz buraya kenetliyken ekip aracına buradan biner ve iner. Bir hemşire için burası ayrılış öncesi hazırlığın, hijyenin ve ekip değişiminin düşünüldüğü yerdir; iniş sonrası değerlendirme yerde yapılır.',
  didYouKnow: 'Rusça “причал” iskele, rıhtım demektir: modül, uzay araçlarının kenetlendiği bir rıhtım gibi kullanılır.',
  sources: [
    { t: 'Wikipedia — Prichal (ISS module)', u: 'https://en.wikipedia.org/wiki/Prichal_(ISS_module)' },
    { t: 'eoPortal — ISS: Prichal', u: 'https://www.eoportal.org/satellite-missions/iss-prichal' },
    { t: 'NASA (2026) — Soyuz Docks to Station, Hatches Open Soon for Crew Greeting', u: 'https://www.nasa.gov/blogs/spacestation/2026/07/14/soyuz-docks-to-station-hatches-open-soon-for-crew-greeting/' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  'prichal-limanlar': {
    name: 'Kapalı kenetlenme noktaları',
    en: 'Docking ports — стыковочные узлы',
    cat: 'sistem',
    lead: 'Prichal’ın Nauka’ya bağlı olmayan beş noktası: dördü yan duvarlarda, biri altta. Alttaki nokta Soyuz araçlarınca kullanılır; modelde bütün kapaklar kapalı gösterilmiştir.',
    facts: [
      'Modülün altı kenetlenme noktası vardır; biri aktif hibrit, beşi pasif hibrit türdendir.',
      'Kaynaklara göre aktif nokta modülü Nauka’ya bağlamak için kullanıldı; araçlar pasif noktalara kenetlenir.',
      'Soyuz genellikle Rassvet ve Prichal’ın nadir noktalarına, Progress ise Zvezda’nın kıç ve Poisk’in zenit noktalarına kenetlenir; Progress MS-36 gibi istisnalar olur.',
    ],
    nurse: 'İstasyondaki tıbbi yaklaşım “stabilize et ve Dünya’ya naklet” ilkesine dayanır. Ocak 2026’da Crew-11, istasyonun ilk tıbbi tahliyesiyle erken döndü; bu dönüş Prichal’dan değil, ABD tarafına kenetli Crew Dragon ile yapıldı. Kenetli her araç, gerektiğinde bir hasta nakli aracıdır.',
    sources: [
      { t: 'Wikipedia — Prichal (ISS module)', u: 'https://en.wikipedia.org/wiki/Prichal_(ISS_module)' },
      { t: 'Interfax (2026) — Грузовой корабль «Прогресс МС-36» пристыковался к МКС', u: 'https://www.interfax.ru/world/1131603' },
      { t: 'Space.com (2026) — SpaceX Crew-11 astronauts return to Earth after 1st-ever medical evacuation of ISS', u: 'https://www.space.com/space-exploration/international-space-station/spacex-crew-11-astronauts-return-to-earth-after-1st-ever-medical-evacuation-of-iss' },
    ],
  },
};
