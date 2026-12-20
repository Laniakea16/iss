// Prichal (UM): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Prichal (UM)',
  en: 'Uzlovoy Modul “Prichal” — Rus düğüm modülü',
  meta: [['Fırlatma', '24 Kasım 2021 · Soyuz-2.1b'], ['Kenetlenme', '26 Kasım 2021 · Nauka’nın alt kapağı'], ['Kütle', '≈ 4 ton'], ['Yanaşma noktası', '6 (1 aktif, 5 pasif hibrit)']],
  lead: 'Nauka’nın altına bağlanan küçük düğüm modülü. Altı yanaşma noktasıyla Rus tarafına yeni araçlar ve ileride yeni modüller bağlamak için yapıldı.',
  facts: [
    'Progress M-UM taşıyıcısıyla 24 Kasım 2021’de fırlatıldı ve 26 Kasım 2021’de Nauka’nın nadir kapağına bağlandı.',
    'Altı yanaşma noktasından biri etkin hibrit, beşi edilgen hibrittir; biri Nauka’ya bağlıdır, beşi serbesttir.',
    'Kütlesi yaklaşık 4 tondur; Nauka’dan sonra gelen bu modül, Rus segmentini aşağıya doğru uzatır.',
    'Aralık 2026 itibarıyla bir izleme sitesine göre Soyuz MS-29 alt yanaşma noktasında kenetli görünüyordu.',
  ],
  nurse: 'Prichal, istasyondaki “geçiş bölgesi”dir: ekipler araçlara buradan biner ve iner. Bir hemşire için bu, taşıma öncesi ve sonrası değerlendirmenin, hijyenin ve ekip değişiminin yapıldığı yerdir.',
  didYouKnow: 'Rusça “причал” iskele, rıhtım demektir: modül, gemilerin yanaştığı bir rıhtım gibi kullanılır.',
  sources: [
    { t: 'Wikipedia — Prichal (ISS module)', u: 'https://en.wikipedia.org/wiki/Prichal_(ISS_module)' },
    { t: 'eoPortal — ISS: Prichal', u: 'https://www.eoportal.org/satellite-missions/iss-prichal' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  'prichal-limanlar': {
    name: 'Kapalı yanaşma noktaları',
    en: 'Docking ports — стыковочные узлы',
    cat: 'sistem',
    lead: 'Prichal’ın beş serbest yanaşma noktası: dördü yan duvarlarda, biri altta. Hepsi şimdilik kapalı, yuvarlak kapaklarla örtülüdür.',
    facts: [
      'Modülün altı yanaşma noktası vardır; biri etkin hibrit, beşi edilgen hibrit türdendir.',
      'Etkin nokta, modülün Nauka’ya bağlanmasında kullanıldı; edilgen noktalara araçlar yanaşır.',
      'Rus pratiğinde Soyuz, Rassvet ve Prichal’ın nadir noktalarına; Progress ise Zvezda’nın kıç ve Poisk’in zenit noktalarına yanaşır.',
    ],
    nurse: 'İstasyonda tıbbi ilke “stabilize et ve Dünya’ya nakleder”dir. Ocak 2026’da Crew-11, istasyonun ilk tıbbi tahliyesiyle erken döndü; yanaşma noktaları bu yüzden hasta nakli açısından da önem taşır.',
    sources: [
      { t: 'Wikipedia — Prichal (ISS module)', u: 'https://en.wikipedia.org/wiki/Prichal_(ISS_module)' },
      { t: 'Space.com (2026) — Crew-11 astronotları, ISS’in ilk tıbbi tahliyesinin ardından Dünya’ya döndü', u: 'https://www.space.com/space-exploration/international-space-station/spacex-crew-11-astronauts-return-to-earth-after-1st-ever-medical-evacuation-of-iss' },
    ],
  },
};
