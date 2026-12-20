// PMA-1: modül kartı + modüldeki nesnelerin bilgi kartları.
export const module = {
  name: 'PMA-1',
  en: 'Pressurized Mating Adapter 1 — Zarya ile Unity arasındaki geçit',
  meta: [['Fırlatma', 'Aralık 1998 · STS-88 (Unity ile birlikte)'], ['Rol', 'ABD ve Rus segmentini bağlayan kalıcı tünel'], ['Uzunluk', '≈ 1,9–2,1 m (kaynaklara göre)'], ['Bağlı olduğu yer', 'Unity’nin kıç kapağı ↔ Zarya']],
  lead: 'Zarya ile Unity’yi birbirine bağlayan kısa tünel. 1998’de bu bağlantı kurulduğunda istasyonun Rus ve ABD parçaları ilk kez tek bir yapı oldu.',
  facts: [
    'PMA-1, Unity’nin kıç bağlantı noktasına önceden takılı hâlde, STS-88 görevinde Endeavour mekiğiyle fırlatıldı.',
    'Rus yapımı Zarya, 20 Kasım 1998’de Proton roketiyle fırlatılmıştı; STS-88 mürettebatı onu yakalayıp 6 Aralık 1998’de Unity’ye bağladı.',
    'ABD tarafından Rus tarafına giden iç yol bu tünelden geçer: Unity → PMA-1 → Zarya → Zvezda.',
  ],
  nurse: 'Bu tünel bakımın “devir teslim” noktasıdır: Rus segmentinin kendi tıbbi kitleri vardır ve envanteri ayrı izlenir. Hasta iki segment arasında geçerse bilginin ve malzemenin de onunla birlikte geçmesi gerekir.',
  didYouKnow: 'Kardeşi PMA-2 aynı uçuşla geldi. Bugün Harmony’nin ileri ucunda, ticari mürettebat kapsülleri için kapı görevi görüyor.',
  sources: [
    { t: 'NASA — Unity Module', u: 'https://www.nasa.gov/international-space-station/unity-module' },
    { t: 'Wikipedia — Pressurized Mating Adapter', u: 'https://en.wikipedia.org/wiki/Pressurized_Mating_Adapter' },
    { t: 'NASA — Pharmaceuticals technical brief (OCHMO-TB-006)', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-006-pharmaceuticals.pdf' },
  ],
};

export default {
  'pma1-tunel': {
    name: 'PMA-1 tüneli',
    en: 'PMA-1 transfer tunnel',
    cat: 'sistem',
    lead: 'Kısa, koyu renkli bir geçit. Bir ucunda ABD tarafının kare kapağı (Unity), öbür ucunda Rus tarafının yuvarlak kapağı (Zarya) bulunur.',
    facts: [
      'Adından da anlaşılacağı gibi, iki farklı bağlantı düzenini birbirine uyduran bir ara parçadır.',
      'PMA-1, 1998’den beri aynı yerde duruyor; PMA-2 ve PMA-3 ise sonradan yer değiştirdi.',
      'Uzunluğu kaynaklarda yaklaşık 1,9–2,1 m olarak verilir. Modeldeki ölçüler yaklaşıktır.',
      'Modelde ekipman, dar geçidi kapatmasın diye duvarlara yakın, düz çantalar hâlinde bağlanmıştır.',
    ],
    how: 'Kapaklar açıkken Unity’nin ve Zarya’nın havası birbirine karışır; mürettebat iki segment arasında tünelden süzülerek geçer.',
    nurse: 'Dar geçitte çarpma ve elin sıkışması riski vardır. Kablo, çanta ve tutamakların düzeni bir çevre güvenliği konusudur; hemşirelikte “bakım ortamının güvenliği” tam olarak budur.',
    sources: [
      { t: 'NASA — Unity Module', u: 'https://www.nasa.gov/international-space-station/unity-module' },
      { t: 'Wikipedia — Pressurized Mating Adapter', u: 'https://en.wikipedia.org/wiki/Pressurized_Mating_Adapter' },
      { t: 'Wikipedia — STS-88', u: 'https://en.wikipedia.org/wiki/STS-88' },
    ],
  },
  'pma1-kargo': {
    name: 'Depolanan kargo çantaları',
    en: 'Cargo Transfer Bags (CTB)',
    cat: 'yasam',
    lead: 'Tünelin duvarları ambar gibi kullanılır: kayışlarla bağlanmış beyaz çantalar istasyonun “dolapları”dır. Ağırlıksızlıkta eşyalar kayış ve cırt cırtla yerinde tutulur.',
    facts: [
      'Standart tek çanta (CTB) yaklaşık 50 × 42 × 25 cm ölçüsündedir; yarım, çift ve üçlü boyları da vardır.',
      'Nomex kumaştan yapılır; içinde bölmeler, fermuar ve file kapak bulunur.',
      'Boş bir tek çanta yaklaşık 1,8 kg gelir.',
      'Ağırlıksızlıkta serbest kalan her nesne süzülür; bu yüzden her şey kayış, cırt cırt ya da tutamakla bağlanır.',
    ],
    nurse: 'Tıbbi sarf malzeme de çantalarda taşınır. Etiket, envanter ve son kullanma tarihi takibi hemşirelikteki stok yönetimidir: ISS’in 2023 ilaç listesinde raf ömrü bilinen 91 ürünün 54’ünün karasal raf ömrü 36 ay ya da daha kısadır.',
    sources: [
      { t: 'NASA NTRS — Cargo Transfer Bag (20160002631)', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
      { t: 'Diaz ve ark. (2024) npj Microgravity — Expiration analysis of the International Space Station formulary for exploration mission planning', u: 'https://www.nature.com/articles/s41526-024-00414-3' },
    ],
  },
};
