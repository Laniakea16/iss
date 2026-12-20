// BEAM (Bigelow Genişleyebilir Etkinlik Modülü): modül kartı + nesne kartları.
export const module = {
  name: 'BEAM',
  en: 'Bigelow Expandable Activity Module — şişirilebilir modül',
  meta: [['Fırlatma', '8 Nisan 2016 · SpaceX CRS-8'], ['Boy × çap (şişmiş)', '≈ 4,0 m × 3,2 m'], ['İç hacim', '≈ 16 m³'], ['Bağlı olduğu yer', 'Tranquility’nin kıç kapağı']],
  lead: 'Küçük bir paket olarak taşınıp uzayda şişirilen, insanlı kullanıma uygun ilk şişirilebilir modül. Teknoloji denemesinin ardından bugün esas olarak depo işlevi görüyor.',
  facts: [
    'Tranquility’ye 16 Nisan 2016’da bağlandı; 28 Mayıs 2016’da hava verilerek şişirildi. İlk kez 6 Haziran 2016’da Jeff Williams içine girdi.',
    'Duvarı metal değil, çok katmanlı yumuşak malzemedir; içindeki sensörler çarpma, sıcaklık ve radyasyonu izler.',
    'Ömrü uzatıldı; iç hacmi kumaş çantalarla depo olarak donatıldı.',
    '2019 tarihli NASA planı, modülün yaklaşık 2028’e kadar kalmasını öngörüyordu; 2025–2026 için resmî bir güncelleme bulunamadı.',
  ],
  nurse: 'Şişirilebilir bir yaşam alanında radyasyon ve çarpma riskini ölçmek, “ortamı izle” ilkesinin örneğidir: hasta güvenliği gibi mürettebat güvenliği de önce ölçmekle başlar.',
  didYouKnow: 'Duvarın bileşimi ve kalınlığı kamuoyuna açıklanmadı.',
  sources: [
    { t: 'Wikipedia — Bigelow Expandable Activity Module', u: 'https://en.wikipedia.org/wiki/Bigelow_Expandable_Activity_Module' },
    { t: 'SpaceNews — NASA planning to keep BEAM module on ISS for the long haul', u: 'https://spacenews.com/nasa-planning-to-keep-beam-module-on-iss-for-the-long-haul/' },
    { t: 'The Planetary Society (2016) — BEAM preview', u: 'https://www.planetary.org/articles/20160405-beam-preview' },
  ],
};

export default {
  'beam-duvar': {
    name: 'Yumuşak duvar',
    en: 'Multi-layer soft goods wall',
    cat: 'sistem',
    lead: 'BEAM’in duvarı metal değil, çok katmanlı yumuşak malzemedir. Paketlenmiş hâlde fırlatıldı, uzayda hava verilerek şişirildi.',
    facts: [
      'Şişmiş modül yaklaşık 4,01 m uzunluğunda, 3,23 m çapında; iç hacmi yaklaşık 16 m³’tür.',
      'Şişerken boyu yaklaşık 170 cm uzadı; ilk deneme 26 Mayıs 2016’da yüksek basınç nedeniyle durduruldu, işlem 28 Mayıs’ta yaklaşık yedi saatte tamamlandı.',
      'Katmanların sayısı, malzemesi ve kalınlığı açıklanmadı; modeldeki katmanlar ve kesit yalnızca temsilîdir.',
    ],
    sources: [
      { t: 'Wikipedia — Bigelow Expandable Activity Module', u: 'https://en.wikipedia.org/wiki/Bigelow_Expandable_Activity_Module' },
      { t: 'The Planetary Society (2016) — BEAM preview', u: 'https://www.planetary.org/articles/20160405-beam-preview' },
    ],
  },
  'beam-sensorler': {
    name: 'BEAM sensörleri',
    en: 'DIDS · WTS · REM',
    cat: 'gozlem',
    lead: 'Modülün “sağlık takibi”: çarpmaları duyan, sıcaklığı ölçen ve radyasyonu kaydeden sensörler. Amaç, şişirilebilir bir duvarın uzayda nasıl davrandığını görmekti.',
    facts: [
      'DIDS (dağıtık çarpma algılama sistemi): hava bariyerine yapıştırılan 12 piezoelektrik ivmeölçerle mikrometeoroit ve enkaz çarpmalarını ve iç gürültüyü izler.',
      'WTS: modülün içine bantla tutturulan 16 kablosuz sıcaklık sensörü (RTD).',
      'Aktif radyasyon ortam monitörleri (REM) gerçek zamanlı doz ölçer; pasif alan monitörleri de kullanıldı.',
      'Bir yıl sonunda birkaç olası çarpma kaydedildi, koruyucu katmanlar delinmedi; galaktik kozmik ışın dozu istasyonun diğer yerleriyle benzerdi.',
    ],
    nurse: 'Radyasyon uzay sağlığının görünmez parçasıdır: doz ölçülür ve kariyer sınırıyla (NASA: 600 mSv) birlikte izlenir. “Ölç, kaydet, sınırla” yaklaşımı hastanede iyonlaştırıcı radyasyonla çalışırken de geçerlidir.',
    sources: [
      { t: 'NASA (NTRS 20170004708) — Genişleyebilir modüllerde sağlık izleme: BEAM', u: 'https://ntrs.nasa.gov/citations/20170004708' },
      { t: 'Space.com (2017) — BEAM inflatable habitat has successful first year in orbit', u: 'https://space.com/37068-beam-inflatable-habitat-first-year-space.html' },
      { t: 'NASA — NASA-STD-3001 radyasyon koruması teknik özeti', u: 'https://www.nasa.gov/wp-content/uploads/2023/12/ochmo-tb-020-radiation-protection.pdf' },
    ],
  },
  'beam-kargo': {
    name: 'Depolama çantaları',
    en: 'Stowage bags (CTB)',
    cat: 'yasam',
    lead: 'BEAM’in içi depo olarak kullanılıyor: duvarlara kayışlarla bağlanan kumaş kargo transfer çantaları (CTB).',
    facts: [
      'BEAM’in ömrü uzatıldı; teknoloji denemesinin yanında istasyonun depo modülü olarak kullanılıyor.',
      'Tek bir CTB yaklaşık 50 × 42 × 25 cm’dir ve Nomex kumaştan yapılır.',
      'Çantaların içeriği ve yerleşimi yayımlanmadı; modeldeki düzen temsilîdir.',
    ],
    sources: [
      { t: 'Wikipedia — Bigelow Expandable Activity Module', u: 'https://en.wikipedia.org/wiki/Bigelow_Expandable_Activity_Module' },
      { t: 'NASA (NTRS 20160002631) — Cargo Transfer Bag teknik bilgileri', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
    ],
  },
};
