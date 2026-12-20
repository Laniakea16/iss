// Kibō ELM-PS (Deney Lojistik Modülü): modül kartı + bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Kibō ELM-PS (JLP1)',
  en: 'Experiment Logistics Module — Pressurized Section',
  meta: [['Fırlatma', '11 Mart 2008 · STS-123'], ['Uzunluk', '≈ 4,2 m'], ['Raf yeri', '8'], ['Bağlı olduğu yer', 'Kibō’nun tavan kapağı']],
  lead: 'Kibō’nun “kiler”i. Deney malzemeleri, numuneler ve yedek parçalar burada saklanır; mürettebat kapıdan geçip içeride çalışır.',
  facts: [
    'JAXA, ELM-PS’yi deneyler, numuneler ve yedek parçalar için bir depolama alanı olarak tanımlar.',
    '11 Mart 2008’de Endeavour mekiğiyle (STS-123) fırlatıldı ve o görev sırasında geçici olarak Harmony’ye bağlandı.',
    'Fırlatmada sekiz rafın beşi Kibō sistem rafı, ikisi deney rafı, biri depo rafıydı; hepsi sonradan ana modüle taşındı.',
    'SAIBO ve RYUTAI deney rafları da önce bu odada yolculuk etti.',
  ],
  nurse: 'Depo, bakım zincirinin görünmeyen halkasıdır: malzemenin yeri, kalan miktarı ve son kullanma tarihi bilinmeden bakım planlanamaz. Bir sonraki ikmal aracı haftalar, hatta aylar uzakta olabildiğinden stok yönetimi uzayda daha da kritiktir.',
  didYouKnow: 'Aynı uçuş, Kibō’nun robot kol konsolunu da getirdi (STS-123, Mart 2008).',
  sources: [
    { t: 'JAXA — Kibo ELM-PS (JLP)', u: 'https://iss.jaxa.jp/en/about/kibo/jlp' },
    { t: 'JAXA — Kibo structure', u: 'https://humans-in-space.jaxa.jp/en/kibo/structure/' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  'elm-depo': {
    name: 'Depo rafları ve kargo çantaları',
    en: 'Stowage racks and Cargo Transfer Bags (CTB)',
    cat: 'yasam',
    code: 'JLP1P1 · P2',
    lead: 'Duvarlara dizilmiş depo rafları ve cırt cırtlı kayışlarla tutturulmuş beyaz kumaş çantalar. İstasyonda hiçbir şey serbest bırakılamaz; her şeyin bir yeri vardır.',
    facts: [
      'Kargo transfer çantası (CTB) kumaştan yapılır; tek boy çanta yaklaşık 50 × 42 × 25 cm’dir. Yarım, çift ve üçlü boyları da vardır.',
      'Boş bir tek çanta yaklaşık 1,8 kg gelir; kumaşı Nomex’tir.',
      'Ağırlıksızlıkta eşyalar süzülüp kaybolabilir; bu yüzden çantalar kayış, cırt cırt ve fileyle sabitlenir.',
      'ELM-PS ile gelen sekiz raftan biri depo rafıydı; diğerleri sistem ve deney raflarıydı.',
    ],
    how: 'Çantanın içi bölmelidir; fermuarlı bir kapağı ve eşyayı yerinde tutan bir ağı vardır. Kayışlarla rafa ya da duvara bağlanır.',
    nurse: 'İstasyon eczanesinde stok sınırlıdır. 2020’de NEJM’de bildirilen toplardamar pıhtısı vakasında, antikoagülanın etkisini tersine çevirecek bir ilaç istasyonda yoktu; doz, ikmale kadar yetecek şekilde hesaplandı. Bakımda envanter, planın parçasıdır.',
    didYouKnow: 'Çantaların yarım, tek, çift ve üçlü boyları vardır; en büyüğünün boş ağırlığı yaklaşık 2,8 kg’dır.',
    sources: [
      { t: 'NASA (NTRS) — Cargo Transfer Bag (CTB)', u: 'https://ntrs.nasa.gov/api/citations/20160002631/downloads/20160002631.pdf' },
      { t: 'JAXA — Kibo ELM-PS (JLP)', u: 'https://iss.jaxa.jp/en/about/kibo/jlp' },
      { t: 'Auñón-Chancellor ve ark. (2020) — Venous Thrombosis during Spaceflight (N Engl J Med)', u: 'https://www.nejm.org/doi/full/10.1056/NEJMc1905875' },
    ],
  },
};
