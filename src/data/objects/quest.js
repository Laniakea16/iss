// Quest (Ortak Hava Kilidi): modül kartı + modüldeki nesnelerin bilgi kartları.
// Modül kartı alanları: name, en, meta [[etiket, değer]], lead, facts[], nurse, didYouKnow, sources[{t,u}]
export const module = {
  name: 'Quest (Ortak Hava Kilidi)',
  en: 'Joint Airlock — uzay yürüyüşü kapısı',
  meta: [['Fırlatma', 'Temmuz 2001 · STS-104'], ['Bölümler', 'Ekipman kilidi + mürettebat kilidi'], ['Bağlı olduğu yer', 'Unity’nin sancak kapağı'], ['Giysiler', 'ABD EMU ve Rus Orlan']],
  lead: 'ABD tarafının uzay yürüyüşü kapısı. Ekipman kilidinde giysiler giyilir ve oksijen soluyarak hazırlık yapılır; mürettebat kilidi ise dışarı çıkış bölmesidir.',
  facts: [
    'Quest, Temmuz 2001’de STS-104 (uçuş 7A) ile eklendi; bu hava kilidinden yapılan ilk uzay yürüyüşü, aynı görevin üçüncü yürüyüşüydü.',
    'Ekipman kilidi ön solunum, giysi giyme-çıkarma ve servis donanımına ayrılmıştır; giyinmeye yardım eden üçüncü bir mürettebat için de yer vardır.',
    'Mürettebat kilidinin umbilikal arayüzü iki ABD (EMU) giysisini, iki Rus Orlan giysisini ya da birer tanesini destekler.',
    'Kabin basıncı 14,7 psi’dir; giysiler daha düşük basınçta çalıştığından çıkıştan önce vücuttaki azot atılır.',
  ],
  nurse: 'Çıkış öncesi hazırlık bir bakım protokolüne benzer: oksijen soluma süresi ve maske uyumu dikkatle izlenir. Hemşire gözüyle yakınmaları ve genel durumu sormak da bu listenin doğal parçası olurdu; burası “çıkış öncesi kontrol listesi”nin odasıdır.',
  didYouKnow: 'Geleneğe göre uzay yürüyüşçüleri Quest’in uç duvarına iz bırakır.',
  sources: [
    { t: 'Wikipedia — Quest Joint Airlock', u: 'https://en.wikipedia.org/wiki/Quest_Joint_Airlock' },
    { t: 'Marmolejo ve ark. (2002) SAE — Ortak Hava Kilidi servis ve kontrol donanımının teslimi', u: 'https://doi.org/10.4271/2002-01-2366' },
    { t: 'collectSPACE (2025) — 25 yıllık ISS mürettebat çıkartmaları', u: 'https://www.collectspace.com/news/news-110225a-25-years-continuous-humans-iss-crew-decals.html' },
  ],
};

// Nesne kartları.
// Alanlar: name, en, cat (yasam|saglik|egzersiz|bilim|sistem|guvenlik|gozlem), code, lead, facts[], how, nurse, didYouKnow, sources[{t,u}]
export default {
  emu: {
    name: 'Uzay giysisi (EMU)',
    en: 'Extravehicular Mobility Unit',
    cat: 'sistem',
    lead: 'ABD’nin uzay yürüyüşü giysisi: beyaz gövde, sırtta yaşam destek ünitesi ve altın kaplı vizörlü kask. Ekipman kilidinin duvarında bir sonraki çıkışı bekler.',
    facts: [
      'EMU, Mekik programından kalma giysidir; ISS’te ABD segmentinden çıkan astronotlar (NASA, ESA, JAXA, CSA) bunu, Rus kozmonotlar Orlan ailesinden bir giysiyi kullanır.',
      'Sırttaki taşınabilir yaşam destek sistemi (PLSS) oksijeni ve ısı kontrolünü sağlar.',
      'Kabin basıncı 748 mmHg iken, kullanılan giysiye göre giysi basıncı yaklaşık 220 ya da 295 mmHg’dir (Prisk ve ark., 2005).',
      'Bu basınç farkı yüzünden çıkıştan önce vücuttaki azot, oksijen solunarak azaltılır (ön solunum).',
      'Mekik/ISS EMU programı 2015’te 35 yılı aşmıştı; arıza geçmişinden yeni giysilerin tasarımı için ders çıkarılıyor.',
    ],
    how: 'Giysi tek kişilik küçük bir uzay aracıdır: sırt ünitesi oksijen ve soğutma sağlar, göğüsteki panel işlevleri denetler. Altın kaplı vizör güneş ışığını süzer.',
    nurse: 'Giysi hem koruma hem bakım alanıdır: ısı dengesi, sıvı alımı, ağrı ve yorgunluk izlenir. Mir deneyiminde üşüme, kas ağrısı ve yorgunluk öne çıkmış, kalp ritmi bozuklukları da görülmüştür.',
    didYouKnow: 'Mir’de yapılan 78 iki kişilik uzay yürüyüşünün en uzunu 7 saat 14 dakika sürdü; hepsi güvenle tamamlandı.',
    sources: [
      { t: 'Marmolejo ve Landis (1996) SAE — ISS Ortak Hava Kilidi servis ve kontrol donanımı', u: 'https://doi.org/10.4271/961422' },
      { t: 'Prisk ve ark. (2005) J Appl Physiol — Uzay yürüyüşünden 24 saat sonra gaz değişimi', u: 'https://doi.org/10.1152/japplphysiol.00847.2005' },
      { t: 'Katuntsev ve ark. (2004) Acta Astronautica — Mir’de uzay yürüyüşü tıbbi desteği', u: 'https://doi.org/10.1016/s0094-5765(03)00231-5' },
    ],
  },
  'on-solunum': {
    name: 'Ön solunum maskeleri',
    en: 'Pre-breathe oxygen masks',
    cat: 'saglik',
    lead: 'Uzay yürüyüşünden önce saf oksijen soluturan maskeler ve hortumlar. Amaç, vücuttaki azotu atıp dekompresyon hastalığı riskini azaltmaktır.',
    facts: [
      'İstasyon kabininin basıncı 14,7 psi’dir, giysi ise çok daha düşük basınçta çalışır. Azot kabarcığı oluşmasın diye çıkıştan önce azot vücuttan atılır.',
      'Eski “kamp” yönteminde mürettebat gece boyunca ekipman kilidinde 10,2 psi’de uyurdu; 2000’de 2 saatlik bir ön solunum protokolü tasarlandı.',
      'Hafif egzersizli ISLE protokolü ilk kez STS-134’te kullanıldı; 2013’te 100 dakikalık giysi içi ön solunumun 50 dakikası egzersiz, 50 dakikası dinlenmeydi.',
      'Başka bir 2013 uzay yürüyüşünde, hava kilidi 10,2 psi’deyken 60 dakikalık maske ön solunumu kullanıldı.',
    ],
    how: 'Maske yüze oturur; hortumla gelen saf oksijen solunur. Maske kaçırırsa oda havası karışır ve azot atılımı yavaşlar; bu yüzden maskenin yüze tam oturması önemlidir.',
    nurse: 'Ön solunum, hemşirelikteki oksijen tedavisi izlemine benzer. Hastanede maske uyumu, kaçak, solunum sayısı, SpO₂ ve yakınmalar (eklem ağrısı, baş dönmesi, uyuşma) izlenir; aynı dikkat, dekompresyon hastalığının belirtilerini erken fark etmeye yarar.',
    didYouKnow: 'Mir’de Orlan giysisi (40 kPa) ve yalnızca 30 dakikalık oksijen ön solunumuyla yapılan 78 yürüyüşte dekompresyon hastalığı görülmedi.',
    sources: [
      { t: 'Gernhardt ve ark. (2000) NASA — ISS uzay yürüyüşleri için 2 saatlik ön solunum protokolü', u: 'https://consensus.app/papers/details/w:d7e315d6-9197-4f73-a4f4-a8eaf6beabeb/' },
      { t: 'NASASpaceflight (2013) — EVA 21 canlı', u: 'https://www.nasaspaceflight.com/2013/05/eva21-live-contingency-iss-spacewalk/' },
      { t: 'Katuntsev ve ark. (2004) Acta Astronautica — Mir’de uzay yürüyüşü tıbbi desteği', u: 'https://doi.org/10.1016/s0094-5765(03)00231-5' },
    ],
  },
  'emu-servis': {
    name: 'Giysi servis donanımı',
    en: 'EMU servicing and checkout equipment',
    cat: 'sistem',
    lead: 'Giysilerin şarj edildiği, soğutma suyu ve elektrik bağlandığı, kontrol edildiği donanım: pil şarj cihazları, güç kaynağı ve su pompalama ünitesi.',
    facts: [
      'Ekipman kilidi, servis ve performans kontrol donanımının çoğunu barındırır: giyme-çıkarma sehpaları, pil şarj cihazları, güç kaynağı ve su pompalama.',
      'Donanım, mürettebat kilidindeki umbilikal arayüz birimi (UIA) üzerinden giysiye bağlanır.',
      'Ekipman kilidi, EMU’ların bakımını ve yenilenmesini de destekler.',
      'Giyme bölümünde, giysiyi giyen kişiye yardım eden üçüncü bir mürettebat için yer ayrılmıştır.',
    ],
    nurse: 'Ekipman denetimi hasta güvenliğiyle aynı mantıktadır: kullanım öncesi kontrol listesi, pil ve ısı kontrolü, temizlik. Giysinin bakımı, yürüyüşçünün güvenliğinin ilk halkasıdır.',
    sources: [
      { t: 'NASA CASI (2016) — EVA Vehicle Interfaces', u: 'https://consensus.app/papers/details/w:8f842f4f-7be2-47fd-bb75-e0c9063b80b2/' },
      { t: 'Marmolejo ve ark. (2002) SAE — Ortak Hava Kilidi servis ve kontrol donanımının teslimi', u: 'https://doi.org/10.4271/2002-01-2366' },
      { t: 'Williams ve ark. (2004) SAE — ISS hava kilidi mürettebat kilidi basınç boşaltma yöntemleri', u: 'https://doi.org/10.4271/2004-01-2594' },
    ],
  },
  'crew-lock': {
    name: 'Mürettebat kilidi ve EVA kapağı',
    en: 'Crewlock — spacewalk exit',
    cat: 'sistem',
    lead: 'Quest’in dar ve yuvarlak bölmesi. Giysisini giyen yürüyüşçü buraya geçer; havası boşaltılır ve dış kapak açılır.',
    facts: [
      'Ekipman kilidi ve mürettebat kilidi, istasyondan bağımsız, yalıtılabilir iki ayrı hacimdir.',
      'Mürettebat kilidinin umbilikal arayüzü iki EMU’yu, iki Orlan’ı ya da birer tanesini destekler.',
      'Mürettebat kilidinin havası birkaç farklı yöntemle boşaltılabilir (Williams ve ark., 2004).',
      'Quest hem EMU hem de Orlan giysisiyle uzay yürüyüşü yapılacak şekilde tasarlandı.',
      'Quest’in dışında dört yüksek basınçlı gaz tankı (ikisi oksijen, ikisi azot) bulunur.',
    ],
    how: 'Yürüyüşçüler mürettebat kilidine geçince iç kapak kapatılır; yalnızca bu küçük bölmenin havası alınır. Böylece her çıkışta ekipman kilidinin havası kaybedilmez.',
    nurse: 'Basınç değişimi, hastaya uygulanan bir işlem gibi ele alınabilir: öncesinde ve sonrasında gözlem gerekir. Hemşire gözüyle dönüşte ilk sorulacaklar eklem ağrısı, yorgunluk ve el yaralanmalarıdır.',
    sources: [
      { t: 'Wikipedia — Quest Joint Airlock', u: 'https://en.wikipedia.org/wiki/Quest_Joint_Airlock' },
      { t: 'NASA CASI (2016) — EVA Vehicle Interfaces', u: 'https://consensus.app/papers/details/w:8f842f4f-7be2-47fd-bb75-e0c9063b80b2/' },
      { t: 'Williams ve ark. (2004) SAE — ISS hava kilidi mürettebat kilidi basınç boşaltma yöntemleri', u: 'https://doi.org/10.4271/2004-01-2594' },
    ],
  },
  'quest-aletler': {
    name: 'Uzay yürüyüşü aletleri ve halatları',
    en: 'EVA tools, tethers and SAFER',
    cat: 'sistem',
    lead: 'Yürüyüşçülerin dışarı taşıdığı aletler ve onları istasyona bağlayan halatlar. SAFER adlı küçük kurtarma ünitesi de ABD donanımındandır.',
    facts: [
      'NASA’nın EVA donanım özeti, giysi (EMU), SAFER ve Ortak Hava Kilidi’ni ABD’nin temel uzay yürüyüşü donanımı olarak birlikte tanıtır.',
      'SAFER’in açılımı “Simplified Aid For EVA Rescue”: EVA kurtarma için basitleştirilmiş yardım.',
      'AMS-02’nin soğutma pompasını değiştirmek için Kasım 2019 ile Ocak 2020 arasında dört uzay yürüyüşü yapıldı; ikinci yürüyüşte sekiz paslanmaz çelik boru kesildi.',
      '29 Ekim ve 5 Kasım 2026’daki yürüyüşlerle 7. ve 8. (son) iROSA güneş paneli kuruldu; 5 Kasım yürüyüşü ISS’teki 286. uzay yürüyüşüydü.',
    ],
    nurse: 'Mir deneyiminde uzun yürüyüşlerin başlıca yakınmaları üşüme, kas ağrısı ve yorgunluktu; yürüyüşte kalp atım hızı 150–174/dk’ya çıkabildi. Hemşire gözüyle el, omuz ve iş yükü izlemi öne çıkar.',
    didYouKnow: 'Mir’deki yürüyüşlerin en yoğun anlarında metabolik hız dakikada 9,9–13 kcal’e ulaştı.',
    sources: [
      { t: 'Marmolejo ve Moore (2014) NASA CASI — EVA Hardware & Operations Overview', u: 'https://consensus.app/papers/details/w:b4c05414-8092-4850-bf2d-bdf7209ce110/' },
      { t: 'NASASpaceflight (2020) — AMS onarım uzay yürüyüşleri', u: 'https://www.nasaspaceflight.com/2020/01/nasa-esa-challenging-ams-repair-spacewalks/' },
      { t: 'collectSPACE (2026) — 100. ABD uzay yürüyüşü', u: 'https://www.collectspace.com/news/news-102926a-100th-us-spacewalk-iss-sans-shuttle.html' },
    ],
  },
};
