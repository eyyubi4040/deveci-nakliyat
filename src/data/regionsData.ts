export interface RegionSeoPage {
  slug: string;
  name: string;
  group: "kirsehir-ilce" | "cevre-il";
  groupLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  distanceFromKirsehir: string;
  deliveryTime: string;
  heroBadge: string;
  headline: string;
  intro: string;
  localDetails: string;
  coveredAreas: string[];
  popularServices: string[];
  faqs: { question: string; answer: string }[];
}

export const REGION_PAGES: RegionSeoPage[] = [
  // =========================================================================
  // KIRŞEHİR MERKEZ VE 6 İLÇESİ (7 SAYFA)
  // =========================================================================
  {
    slug: "kirsehir-merkez-evden-eve-nakliyat",
    name: "Kırşehir Merkez",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Kırşehir Merkez Evden Eve Nakliyat",
    metaTitle: "Kırşehir Evden Eve Nakliyat | Asansörlü & Sigortalı Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Merkez Bağbaşı, Aşıkpaşa, Kuşdilli, Yenice ve tüm mahallelerde 3 kat patpat ambalajlı, dış cephe asansörlü, marangozlu evden eve ve ofis taşımacılığı. 0541 568 00 40.",
    keywords:
      "kırşehir evden eve nakliyat, kırşehir nakliyat, kırşehir asansörlü nakliyat, kırşehir ofis taşıma, bağbaşı nakliyat, aşıkpaşa evden eve taşıma, deveci nakliyat kırşehir",
    distanceFromKirsehir: "Merkez",
    deliveryTime: "Aynı Gün Kurulum",
    heroBadge: "KIRŞEHİR MERKEZ • 40 ACV 697 ÖZMAL FİLO",
    headline: "Kırşehir Merkez'de Çiziksiz, Asansörlü Evden Eve Taşıma.",
    intro:
      "Bağbaşı Mahallesi'ndeki kendi merkezimizden Kırşehir'in tüm mahalle ve sitelerine aynı gün içinde planlı, 3 kat patpat ambalajlı ve marangozlu evden eve nakliyat hizmeti veriyoruz.",
    localDetails:
      "TOKİ konutları, Aşıkpaşa, Kuşdilli, Yenice, Güldiken, Nasuhdede, Kervansaray, Medrese ve Bahçelievler başta olmak üzere yüksek katlı binaların tamamında dış cephe mobil asansörümüzü kurarak bina merdivenine değmeden hızlı taşıma sağlıyoruz.",
    coveredAreas: [
      "Bağbaşı & TOKİ Konutları",
      "Aşıkpaşa Mahallesi",
      "Kuşdilli Mahallesi",
      "Yenice Mahallesi",
      "Güldiken Mahallesi",
      "Nasuhdede Mahallesi",
      "Kervansaray Mahallesi",
      "Medrese & Bahçelievler",
      "Kayabaşı & Hılla",
      "Ahi Evran Üniversitesi Çevresi",
    ],
    popularServices: [
      "Kırşehir içi aynı gün 1+1, 2+1, 3+1, 4+1 ev taşıma",
      "TOKİ ve yüksek katlı sitelerde dış cephe mobil asansör",
      "3 kat kırmızı-mavi patpat ve streç filmle komple sarım",
      "Gardırop, baza ve beyaz eşyaların marangozlu söküm-kurulumu",
    ],
    faqs: [
      {
        question: "Kırşehir merkezde aynı gün ev taşıma yapılabiliyor mu?",
        answer:
          "Evet. Kırşehir merkez içi taşımalarda sabah başlayan operasyon genellikle öğleden sonra yeni evinizde tüm mobilyalar kurulmuş şekilde aynı gün tamamlanır.",
      },
      {
        question: "Bağbaşı TOKİ ve yüksek katlı sitelerde dış cephe asansörü kuruluyor mu?",
        answer:
          "Evet. Bağbaşı TOKİ, Aşıkpaşa ve Kuşdilli'deki tüm yüksek katlı binalara uygun mobil dış cephe asansörümüzle merdivene değmeden taşıma yapıyoruz.",
      },
      {
        question: "Kırşehir merkez evden eve nakliyat fiyatları nasıl belirlenir?",
        answer:
          "Oda sayısı, kat durumu ve asansör ihtiyacına göre telefonda veya WhatsApp'tan dakikalar içinde sabit fiyat veriyoruz; taşıma günü sürpriz ek ücret çıkmaz.",
      },
    ],
  },
  {
    slug: "kaman-evden-eve-nakliyat",
    name: "Kaman",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Kaman Evden Eve Nakliyat",
    metaTitle: "Kaman Evden Eve Nakliyat | Asansörlü & İlden İle Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Kaman evden eve nakliyat, asansörlü taşıma, ofis nakliyesi ve Kaman çıkışlı 81 ile sigortalı şehirler arası nakliyat. 3 kat ambalaj, sabit fiyat: 0541 568 00 40.",
    keywords:
      "kaman nakliyat, kaman evden eve nakliyat, kaman asansörlü nakliyat, kaman şehirler arası nakliyat, kırşehir kaman ev taşıma, kurancılı nakliyat, savcılı nakliyat",
    distanceFromKirsehir: "52 km",
    deliveryTime: "Aynı Gün Hizmet",
    heroBadge: "KAMAN • KIRŞEHİR & 81 İL SEFERİ",
    headline: "Kaman'da Asansörlü, Sigortalı Evden Eve & İlden İle Taşımacılık.",
    intro:
      "Kaman ilçe merkezi, mahalleleri ve beldelerinden Kırşehir merkeze, Ankara'ya ve Türkiye'nin 81 iline 3 kat patpat ambalajlı, marangozlu evden eve taşıma sunuyoruz.",
    localDetails:
      "Kaman merkezdeki apartmanlardan Kurancılı, Savcılı, Çağırkan, Demirli ve Kargın Yenice gibi çevre yerleşimlere kadar kendi özmal kapalı çelik kasa araçlarımız ve mobil asansörümüzle doğrudan geliyoruz.",
    coveredAreas: [
      "Kaman İlçe Merkezi",
      "Cuma & Yeni Mahalle",
      "İstiklal & Gaffar Mahallesi",
      "Kurancılı Beldesi",
      "Çağırkan & Hirfanlı",
      "Savcılı & Demirli",
      "Kaman – Kırşehir Hattı",
      "Kaman – Ankara Direkt Sefer",
    ],
    popularServices: [
      "Kaman içi aynı gün evden eve ve asansörlü nakliyat",
      "Kaman → Kırşehir Merkez ve Kaman → Ankara doğrudan seferler",
      "3 kat hava kabarcıklı patpat ambalaj ve marangozlu kurulum",
      "Kamu personeli, öğretmen ve memur tayin taşımacılığı",
    ],
    faqs: [
      {
        question: "Kaman'a dış cephe mobil asansör gönderiyor musunuz?",
        answer:
          "Evet. Kaman ilçe merkezindeki yüksek katlı apartmanlarda dış cephe mobil asansörümüzü doğrudan adresinize yönlendiriyoruz.",
      },
      {
        question: "Kaman'dan Ankara veya başka illere doğrudan taşıma yapıyor musunuz?",
        answer:
          "Evet. Kaman çıkışlı Ankara, İstanbul, İzmir, Kayseri başta olmak üzere 81 ilin tamamına aktarmasız, kapalı kasa araçlarımızla sigortalı taşıma yapıyoruz.",
      },
      {
        question: "Memur ve öğretmen tayinleri için Kaman'da faturalı taşıma var mı?",
        answer:
          "Evet. Tüm tayin ve şehirler arası taşımalarınızda sözleşmeli, sigortalı ve kurumsal standartlarda hizmet veriyoruz.",
      },
    ],
  },
  {
    slug: "mucur-evden-eve-nakliyat",
    name: "Mucur",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Mucur Evden Eve Nakliyat",
    metaTitle: "Mucur Evden Eve Nakliyat | Asansörlü & Sigortalı Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Mucur evden eve nakliyat, dış cephe asansörlü taşıma ve Mucur'dan 81 ile şehirler arası nakliyat. 3 kat patpat ambalaj ve marangozlu kurulum: 0541 568 00 40.",
    keywords:
      "mucur nakliyat, mucur evden eve nakliyat, mucur asansörlü nakliyat, mucur şehirler arası nakliyat, kırşehir mucur ev taşıma, mucur ofis taşıma",
    distanceFromKirsehir: "22 km",
    deliveryTime: "30 Dk Ulaşım • Aynı Gün",
    heroBadge: "MUCUR • KIRŞEHİR'E 22 KM • HIZLI EKİP",
    headline: "Mucur'da Hızlı, Asansörlü ve 3 Kat Ambalajlı Evden Eve Nakliyat.",
    intro:
      "Kırşehir merkezimize yalnızca 22 km mesafedeki Mucur ilçemizde aynı gün ekspres ekip yönlendirmesiyle evden eve, asansörlü, ofis ve ilden ile taşımacılık hizmeti veriyoruz.",
    localDetails:
      "Mucur merkez, TOKİ konutları, Hamidiye, Yenice, Solaklı, Acıöz ve Kayseri-Ankara karayolu üzerindeki tüm noktalarda kapalı kasa araçlarımızla çiziksiz ve sabit fiyatlı taşıma sağlıyoruz.",
    coveredAreas: [
      "Mucur İlçe Merkezi",
      "Mucur TOKİ Konutları",
      "Hamidiye & Yenice Mahallesi",
      "Solaklı & Şatıroğlu",
      "Acıöz & Karşıyaka",
      "Mucur – Kırşehir Günlük Sefer",
      "Mucur – Kayseri & Nevşehir Hattı",
      "Mucur – Ankara Direkt Taşıma",
    ],
    popularServices: [
      "Mucur içi ve Mucur – Kırşehir arası aynı gün ev taşıma",
      "Mucur TOKİ binalarında dış cephe asansörlü indirme-bindirme",
      "3 kat patpat + streç film ambalaj ve marangozlu montaj",
      "Mucur çıkışlı Kayseri, Nevşehir, Ankara ve 81 ile sefer",
    ],
    faqs: [
      {
        question: "Mucur ile Kırşehir Merkez arası ev taşıma ne kadar sürer?",
        answer:
          "Mesafe yalnızca 22 km olduğu için sabah 08:30'da başlayan bir 3+1 ev taşıması genellikle aynı gün öğleden sonra tüm mobilyaları kurulmuş halde biter.",
      },
      {
        question: "Mucur TOKİ konutlarında asansörlü taşıma yapıyor musunuz?",
        answer:
          "Evet. Mucur'daki tüm yüksek katlı binalar ve TOKİ bloklarında mobil dış cephe asansörümüzle güvenli taşıma yapıyoruz.",
      },
      {
        question: "Mucur'dan parça eşya taşıması yapıyor musunuz?",
        answer:
          "Evet. Öğrenci eşyası, beyaz eşya veya koltuk takımı gibi parça eşyalarınızı da Kırşehir ve çevre illere özenle taşıyoruz.",
      },
    ],
  },
  {
    slug: "cicekdagi-evden-eve-nakliyat",
    name: "Çiçekdağı",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Çiçekdağı Evden Eve Nakliyat",
    metaTitle: "Çiçekdağı Evden Eve Nakliyat | Sigortalı & Asansörlü Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Çiçekdağı ve Yerköy hattında 3 kat patpat ambalajlı, asansörlü, marangozlu evden eve ve şehirler arası nakliyat. Sabit fiyat için hemen arayın: 0541 568 00 40.",
    keywords:
      "çiçekdağı nakliyat, çiçekdağı evden eve nakliyat, çiçekdağı asansörlü nakliyat, çiçekdağı yerköy nakliyat, kırşehir çiçekdağı ev taşıma, köseli nakliyat",
    distanceFromKirsehir: "66 km",
    deliveryTime: "Aynı Gün Hizmet",
    heroBadge: "ÇİÇEKDAĞI & YERKÖY HATTI • SİGORTALI",
    headline: "Çiçekdağı'ndan Kırşehir'e, Yerköy'e ve 81 İle Güvenli Ev Taşıma.",
    intro:
      "Çiçekdağı ilçe merkezi, Köseli beldesi ve komşu Yerköy hattında 3 kat patpat ambalajlı, kapalı kasa, marangozlu evden eve ve şehirler arası taşımacılık sunuyoruz.",
    localDetails:
      "Çiçekdağı merkez mahalleleri, Yenişehir, Bağlarbaşı, Fatih, Boyalık ve Köseli başta olmak üzere hem ilçe içi hem de Kırşehir, Yozgat, Ankara ve tüm Türkiye yönlü taşımalarda tek muhatap ve sabit fiyatla yanınızdayız.",
    coveredAreas: [
      "Çiçekdağı İlçe Merkezi",
      "Köseli Beldesi",
      "Yenişehir & Fatih Mahallesi",
      "Bağlarbaşı & Fevzi Çakmak",
      "Çiçekdağı – Yerköy Hattı",
      "Çiçekdağı – Kırşehir Taşıma",
      "Çiçekdağı – Ankara & Yozgat",
      "81 İl Şehirler Arası Sefer",
    ],
    popularServices: [
      "Çiçekdağı ve Köseli'de komple 3 kat ambalajlı ev taşıma",
      "Yüksek katlı binalarda dış cephe mobil asansör desteği",
      "Çiçekdağı – Yerköy – Kırşehir arası hızlı aynı gün nakliye",
      "Mobilya söküm-kurulum ve sigortalı şehirler arası taşıma",
    ],
    faqs: [
      {
        question: "Çiçekdağı ve Köseli beldesine ek yol ücreti çıkarıyor musunuz?",
        answer:
          "Taşıma öncesinde mesafe ve eşya durumuna göre net, her şey dahil sabit bir fiyat veriyoruz; sonradan hiçbir ek ücret talep etmiyoruz.",
      },
      {
        question: "Çiçekdağı'ndan komşu Yerköy'e veya Ankara'ya taşıma yapıyor musunuz?",
        answer:
          "Evet. Çiçekdağı – Yerköy hattı başta olmak üzere Ankara, Yozgat, Kırşehir ve 81 ilin tamamına doğrudan taşıma sağlıyoruz.",
      },
    ],
  },
  {
    slug: "akpinar-evden-eve-nakliyat",
    name: "Akpınar",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Akpınar Evden Eve Nakliyat",
    metaTitle: "Akpınar Evden Eve Nakliyat | Sigortalı & Asansörlü Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Akpınar evden eve nakliyat, asansörlü taşıma ve Akpınar – Ankara – Kırşehir güzergâhında sigortalı ev ve ofis nakliyesi. Hemen teklif alın: 0541 568 00 40.",
    keywords:
      "akpınar nakliyat, akpınar evden eve nakliyat, kırşehir akpınar nakliyat, akpınar asansörlü taşıma, akpınar ankara nakliyat",
    distanceFromKirsehir: "42 km",
    deliveryTime: "Aynı Gün Hizmet",
    heroBadge: "AKPINAR • ANKARA – KIRŞEHİR ANA HATTI",
    headline: "Akpınar'da Özenli, 3 Kat Ambalajlı Evden Eve ve Şehirler Arası Nakliyat.",
    intro:
      "Ankara – Kırşehir ana güzergâhı üzerindeki Akpınar ilçemizde evden eve, asansörlü, ofis ve ilden ile taşımacılık ihtiyaçlarınız için özmal araçlarımızla hizmetinizdeyiz.",
    localDetails:
      "Akpınar merkez mahalleleri, Köşker, Büyükabdiuşağı, Deveci ve çevre yerleşimlerden Kırşehir merkez, Kırıkkale, Ankara ve 81 ile düzenli, sigortalı taşıma gerçekleştiriyoruz.",
    coveredAreas: [
      "Akpınar İlçe Merkezi",
      "Cumhuriyet & Hacı Hüseyin Efendi",
      "Yenidoğan & Kaleyazı",
      "Köşker & Büyükabdiuşağı",
      "Akpınar – Kırşehir Hattı",
      "Akpınar – Ankara & Kırıkkale",
    ],
    popularServices: [
      "Akpınar ilçe içi ve köylerinden Kırşehir'e ev taşıma",
      "3 kat patpat ambalaj ve marangozlu mobilya kurulumu",
      "Yüksek katlı binalar için dış cephe mobil asansör",
      "Ankara – Kırıkkale – Kırşehir güzergâhında ekonomik seferler",
    ],
    faqs: [
      {
        question: "Akpınar'dan Ankara'ya veya Kırşehir'e aynı gün taşınabilir miyim?",
        answer:
          "Evet. Akpınar hem Kırşehir'e hem Ankara'ya ana karayolu üzerinde olduğu için aynı gün içinde söküm, ambalaj, taşıma ve kurulum tamamlanır.",
      },
    ],
  },
  {
    slug: "boztepe-evden-eve-nakliyat",
    name: "Boztepe",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Boztepe Evden Eve Nakliyat",
    metaTitle: "Boztepe Evden Eve Nakliyat | Kırşehir Boztepe Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Boztepe evden eve nakliyat, asansörlü taşıma ve Boztepe çıkışlı şehirler arası sigortalı ev taşıma. 3 kat patpat ambalaj ve sabit fiyat: 0541 568 00 40.",
    keywords:
      "boztepe nakliyat, boztepe evden eve nakliyat, kırşehir boztepe ev taşıma, boztepe asansörlü nakliyat, boztepe şehirler arası nakliyat",
    distanceFromKirsehir: "15 km",
    deliveryTime: "20 Dk Ulaşım • Aynı Gün",
    heroBadge: "BOZTEPE • KIRŞEHİR'E 15 KM • HIZLI SEVKİYAT",
    headline: "Boztepe'de Aynı Gün, Çiziksiz ve Sabit Fiyatlı Evden Eve Nakliyat.",
    intro:
      "Kırşehir merkezimize yalnızca 15 km mesafedeki Boztepe ilçemizde tüm ev, ofis ve parça eşya taşımalarınızı 3 kat patpat ambalaj ve marangozlu ekibimizle gerçekleştiriyoruz.",
    localDetails:
      "Boztepe ilçe merkezi, Bağbaşı, Yeni Mahalle, Orta Mahalle ve çevre köylerden Kırşehir merkez ve Türkiye'nin tüm illerine kapalı çelik kasa araçlarımızla güvenli taşıma sağlıyoruz.",
    coveredAreas: [
      "Boztepe İlçe Merkezi",
      "Yeni Mahalle & Orta Mahalle",
      "Bağbaşı & Çevre Yerleşimler",
      "Boztepe – Kırşehir Aynı Gün Hat",
      "Boztepe – 81 İl Şehirler Arası",
    ],
    popularServices: [
      "Boztepe – Kırşehir Merkez arası hızlı evden eve nakliyat",
      "3 kat kırmızı-mavi patpat ambalaj ve streç film koruma",
      "Marangozlu dolap, baza ve beyaz eşya söküm-kurulumu",
      "Asansörlü taşıma ve sigortalı şehirler arası nakliye",
    ],
    faqs: [
      {
        question: "Boztepe'ye ücretsiz ekspertiz veya WhatsApp fiyatlandırma var mı?",
        answer:
          "Evet. Boztepe'ye 15 dakika mesafedeyiz; WhatsApp'tan eşya bilgilerinizi iletebilir veya telefonla arayarak anında sabit fiyat alabilirsiniz.",
      },
    ],
  },
  {
    slug: "akcakent-evden-eve-nakliyat",
    name: "Akçakent",
    group: "kirsehir-ilce",
    groupLabel: "Kırşehir Merkez & İlçeleri",
    title: "Akçakent Evden Eve Nakliyat",
    metaTitle: "Akçakent Evden Eve Nakliyat | Sigortalı Taşımacılık — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Akçakent evden eve nakliyat, ilçe içi ve şehirler arası sigortalı ev taşıma. 3 kat patpat ambalaj ve marangozlu kurulum için arayın: 0541 568 00 40.",
    keywords:
      "akçakent nakliyat, akçakent evden eve nakliyat, kırşehir akçakent ev taşıma, akçakent şehirler arası nakliyat",
    distanceFromKirsehir: "68 km",
    deliveryTime: "Aynı Gün Hizmet",
    heroBadge: "AKÇAKENT • KIRŞEHİR & ÇEVRE İLLER",
    headline: "Akçakent'ten Kırşehir Merkez'e ve 81 İle Güvenli Evden Eve Taşıma.",
    intro:
      "Akçakent ilçe merkezi ve tüm mahallelerinde 3 kat patpat ambalaj, kapalı kasa kamyon ve deneyimli marangoz ekibimizle hasarsız evden eve nakliyat sunuyoruz.",
    localDetails:
      "Akçakent'ten Kırşehir merkez, Çiçekdağı, Yerköy, Kırıkkale, Ankara ve Türkiye'nin dört bir yanına söz verdiğimiz saatte gelip sabit fiyatla taşıyoruz.",
    coveredAreas: [
      "Akçakent İlçe Merkezi",
      "Yeniköy & Mahsenli",
      "Akçakent – Kırşehir Hattı",
      "Akçakent – Yerköy & Kırıkkale",
      "Akçakent – Ankara & 81 İl",
    ],
    popularServices: [
      "Akçakent ilçe içi ve Kırşehir yönlü evden eve taşıma",
      "3 kat patpat ambalajlı darbe korumalı paketleme",
      "Kamu personeli ve aileler için sigortalı şehirler arası nakliyat",
      "Marangozlu mobilya söküm ve yeni evde tam kurulum",
    ],
    faqs: [
      {
        question: "Akçakent'ten başka illere taşınırken eşyalar sigortalı mı taşınır?",
        answer:
          "Evet. Tüm şehirler arası taşımalarımızda eşyalarınız 3 kat patpat ambalajlanır ve taşıma sigortası güvencesiyle yeni adresinize teslim edilir.",
      },
    ],
  },

  // =========================================================================
  // ÇEVRE YAKIN İLLER VE İLÇELERİ (10 SAYFA)
  // =========================================================================
  {
    slug: "nevsehir-kirsehir-nakliyat",
    name: "Nevşehir",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Nevşehir – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Nevşehir Kırşehir Evden Eve Nakliyat | Hacıbektaş, Gülşehir, Avanos — Deveci Nakliyat",
    metaDescription:
      "Nevşehir, Hacıbektaş, Gülşehir, Avanos, Ürgüp, Kozaklı ve Kırşehir arası aynı gün asansörlü, 3 kat ambalajlı, sigortalı evden eve nakliyat. 0541 568 00 40.",
    keywords:
      "nevşehir kırşehir nakliyat, kırşehir nevşehir evden eve nakliyat, hacıbektaş nakliyat, hacıbektaş evden eve nakliyat, gülşehir nakliyat, kozaklı nakliyat, avanos nakliyat, ürgüp nakliyat",
    distanceFromKirsehir: "90 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "NEVŞEHİR & HACIBEKTAŞ • 90 KM • AYNI GÜN",
    headline: "Nevşehir, Hacıbektaş ve Kırşehir Arasında Aynı Gün Asansörlü Taşıma.",
    intro:
      "Kırşehir'e komşu Nevşehir merkez ile Hacıbektaş, Gülşehir, Kozaklı, Avanos, Ürgüp ve Derinkuyu ilçelerinde çift yönlü, aynı gün teslimatlı evden eve ve ofis taşımacılığı yapıyoruz.",
    localDetails:
      "Özellikle Kırşehir'e çok yakın olan Hacıbektaş (45 km), Kozaklı ve Gülşehir ilçelerinde ilçe içi kadar hızlı ekip yönlendirmesi yapıyor; 3 kat patpat ambalaj ve mobil asansörle hasarsız teslimat sağlıyoruz.",
    coveredAreas: [
      "Nevşehir Merkez",
      "Hacıbektaş (Kırşehir'e 45 km)",
      "Gülşehir",
      "Kozaklı",
      "Avanos",
      "Ürgüp",
      "Acıgöl & Derinkuyu",
    ],
    popularServices: [
      "Kırşehir ↔ Nevşehir & Hacıbektaş aynı gün evden eve taşıma",
      "Yüksek katlı binalarda dış cephe mobil asansörlü taşıma",
      "3 kat patpat + streç film ambalaj ve marangozlu montaj",
      "Ekonomik parça eşya ve komple kapalı kasa seferler",
    ],
    faqs: [
      {
        question: "Hacıbektaş ve Gülşehir ilçelerinden Kırşehir'e veya başka illere taşıyor musunuz?",
        answer:
          "Evet. Hacıbektaş merkezimize sadece 45 km uzaklıktadır; Hacıbektaş, Gülşehir, Kozaklı ve Nevşehir genelinden hem Kırşehir'e hem 81 ile taşıma yapıyoruz.",
      },
      {
        question: "Kırşehir – Nevşehir arası ev taşıma aynı gün biter mi?",
        answer:
          "Evet. 90 km mesafe sayesinde sabah yüklenen eviniz aynı gün içinde Nevşehir veya Kırşehir'deki yeni adresinizde kurulu şekilde teslim edilir.",
      },
    ],
  },
  {
    slug: "aksaray-kirsehir-nakliyat",
    name: "Aksaray",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Aksaray – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Aksaray Kırşehir Evden Eve Nakliyat | Ortaköy, Sarıyahşi, Ağaçören — Deveci Nakliyat",
    metaDescription:
      "Aksaray, Ortaköy, Sarıyahşi, Ağaçören ve Kırşehir arası aynı gün asansörlü, sigortalı, 3 kat ambalajlı evden eve nakliyat. Net fiyat için arayın: 0541 568 00 40.",
    keywords:
      "aksaray kırşehir nakliyat, kırşehir aksaray evden eve nakliyat, ortaköy aksaray nakliyat, sarıyahşi nakliyat, ağaçören nakliyat, aksaray asansörlü nakliyat",
    distanceFromKirsehir: "110 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "AKSARAY & ORTAKÖY • 110 KM • ÇİFT YÖNLÜ",
    headline: "Aksaray, Ortaköy ve Kırşehir Hattında Aynı Gün Sigortalı Nakliyat.",
    intro:
      "Aksaray merkez ile Kırşehir sınırındaki Ortaköy, Sarıyahşi, Ağaçören, Gülağaç ve Eskil ilçelerinde çift yönlü evden eve, asansörlü ve ofis taşımacılığı hizmeti sunuyoruz.",
    localDetails:
      "Ortaköy (50 km) ve Sarıyahşi gibi Kırşehir'e komşu ilçelerde dakikalar içinde ekspertiz ve aynı gün kurulum sağlıyor; tüm mobilyalarınızı 3 kat patpatla koruma altına alıyoruz.",
    coveredAreas: [
      "Aksaray Merkez",
      "Ortaköy (Kırşehir'e 50 km)",
      "Sarıyahşi",
      "Ağaçören",
      "Gülağaç & Güzelyurt",
      "Eskil & Sultanhanı",
    ],
    popularServices: [
      "Kırşehir ↔ Aksaray ve Ortaköy aynı gün ev taşıma",
      "Dış cephe mobil asansör ve 3 kat patpat ambalaj",
      "Marangozlu mobilya söküm-kurulum garantisi",
      "Sabit fiyat sözleşmeli, sigortalı kapalı kasa taşımacılık",
    ],
    faqs: [
      {
        question: "Aksaray Ortaköy ve Sarıyahşi ilçelerine hizmet veriyor musunuz?",
        answer:
          "Evet. Ortaköy, Sarıyahşi ve Ağaçören Kırşehir'e çok yakın komşu ilçelerimizdir; hem ilçe içi hem şehirler arası düzenli seferlerimiz vardır.",
      },
    ],
  },
  {
    slug: "kirikkale-kirsehir-nakliyat",
    name: "Kırıkkale",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Kırıkkale – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Kırıkkale Kırşehir Evden Eve Nakliyat | Keskin, Yahşihan, Delice — Deveci Nakliyat",
    metaDescription:
      "Kırıkkale, Keskin, Yahşihan, Bahşılı, Delice ve Kırşehir arası aynı gün asansörlü, 3 kat ambalajlı evden eve ve ofis taşımacılığı. 0541 568 00 40.",
    keywords:
      "kırıkkale kırşehir nakliyat, kırşehir kırıkkale evden eve nakliyat, keskin nakliyat, yahşihan nakliyat, delice nakliyat, kırıkkale asansörlü taşıma",
    distanceFromKirsehir: "112 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "KIRIKKALE & KESKİN • 112 KM • AYNI GÜN",
    headline: "Kırıkkale, Keskin, Yahşihan ve Kırşehir Arasında Hasarsız Nakliyat.",
    intro:
      "Kırıkkale merkez, Keskin, Yahşihan, Bahşılı, Delice ve Karakeçili ilçeleri ile Kırşehir arasında her hafta düzenli, aynı gün teslimatlı evden eve nakliyat yapıyoruz.",
    localDetails:
      "Üniversite ve memur hareketliliğinin yoğun olduğu Yahşihan ve Kırıkkale merkezde yüksek katlara dış cephe mobil asansör kuruyor, eşyalarınızı 3 kat patpat ambalajla güvenle taşıyoruz.",
    coveredAreas: [
      "Kırıkkale Merkez",
      "Keskin",
      "Yahşihan",
      "Bahşılı",
      "Delice & Çerikli",
      "Karakeçili & Sulakyurt",
    ],
    popularServices: [
      "Kırşehir ↔ Kırıkkale & Yahşihan aynı gün evden eve nakliyat",
      "Keskin ve Delice ilçelerinden doğrudan kapalı kasa taşıma",
      "Öğrenci, akademisyen ve memur tayin taşımaları",
      "3 kat ambalaj, marangozlu montaj ve sigortalı teslimat",
    ],
    faqs: [
      {
        question: "Kırıkkale Yahşihan'dan Kırşehir'e veya başka illere taşıma yapıyor musunuz?",
        answer:
          "Evet. Kırıkkale merkez, Yahşihan ve Keskin'den Kırşehir'e ve 81 ile düzenli, sigortalı evden eve ve parça eşya taşıması yapıyoruz.",
      },
    ],
  },
  {
    slug: "yozgat-kirsehir-nakliyat",
    name: "Yozgat",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Yozgat – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Yozgat Kırşehir Evden Eve Nakliyat | Yerköy, Şefaatli, Sorgun — Deveci Nakliyat",
    metaDescription:
      "Yozgat, Yerköy, Şefaatli, Sorgun, Boğazlıyan ve Kırşehir arası 3 kat patpat ambalajlı, asansörlü ve sigortalı evden eve nakliyat. Hemen arayın: 0541 568 00 40.",
    keywords:
      "yozgat kırşehir nakliyat, kırşehir yozgat evden eve nakliyat, yerköy nakliyat, yerköy evden eve nakliyat, şefaatli nakliyat, sorgun nakliyat, boğazlıyan nakliyat",
    distanceFromKirsehir: "110 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "YOZGAT & YERKÖY • 110 KM • AYNI GÜN",
    headline: "Yozgat, Yerköy, Şefaatli ve Kırşehir Arasında Sigortalı Ev Taşıma.",
    intro:
      "Yozgat merkez ve özellikle Çiçekdağı ile bitişik Yerköy, Şefaatli, Sorgun, Boğazlıyan ve Sarıkaya ilçelerinde çift yönlü evden eve ve asansörlü taşımacılık sunuyoruz.",
    localDetails:
      "Kırşehir'e sadece 68 km mesafedeki Yerköy ve 110 km mesafedeki Yozgat merkezde marangozlu, 3 kat patpat ambalajlı ve sabit fiyat garantili taşıma gerçekleştiriyoruz.",
    coveredAreas: [
      "Yozgat Merkez",
      "Yerköy (Çiçekdağı Bitişiği)",
      "Şefaatli",
      "Sorgun",
      "Boğazlıyan",
      "Sarıkaya & Akdağmadeni",
    ],
    popularServices: [
      "Yerköy & Yozgat ↔ Kırşehir aynı gün evden eve nakliyat",
      "3 kat patpat ve streç filmle eksiksiz mobilya koruması",
      "Dış cephe mobil asansörlü yüksek kat taşımacılığı",
      "Sabit fiyat sözleşmeli şehirler arası ve ofis taşıma",
    ],
    faqs: [
      {
        question: "Yerköy'den Kırşehir'e veya Ankara'ya taşıma yapıyor musunuz?",
        answer:
          "Evet. Yerköy ve Çiçekdağı hattında düzenli araçlarımız bulunur; Kırşehir, Yozgat, Ankara ve tüm illere aynı özenle taşıma yapıyoruz.",
      },
    ],
  },
  {
    slug: "kayseri-kirsehir-nakliyat",
    name: "Kayseri",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Kayseri – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Kayseri Kırşehir Evden Eve Nakliyat | Melikgazi, Kocasinan, Talas — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Kayseri arası ve Melikgazi, Kocasinan, Talas, İncesu ilçelerinde aynı gün asansörlü, sigortalı, 3 kat ambalajlı evden eve nakliyat. 0541 568 00 40.",
    keywords:
      "kayseri kırşehir nakliyat, kırşehir kayseri evden eve nakliyat, talas nakliyat, melikgazi nakliyat, kocasinan nakliyat, kırşehir kayseri parça eşya",
    distanceFromKirsehir: "135 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "KAYSERİ ↔ KIRŞEHİR • 135 KM • HAFTALIK SEFER",
    headline: "Kırşehir – Kayseri Arasında Aynı Gün Asansörlü Evden Eve Taşıma.",
    intro:
      "Kırşehir ile Kayseri'nin Melikgazi, Kocasinan, Talas, Hacılar ve İncesu ilçeleri arasında haftanın her günü düzenli, aktarmasız ve sigortalı evden eve nakliyat hizmeti sunuyoruz.",
    localDetails:
      "135 km'lik kısa mesafe sayesinde sabah yüklenen eşyalarınız aynı gün içinde yeni evinizde kurulur; Talas ve Melikgazi'deki yüksek katlı sitelerde dış cephe mobil asansör desteği sağlıyoruz.",
    coveredAreas: [
      "Kayseri Merkez",
      "Melikgazi",
      "Kocasinan",
      "Talas",
      "Hacılar & İncesu",
      "Develi & Bünyan",
    ],
    popularServices: [
      "Kırşehir ↔ Kayseri aynı gün komple evden eve nakliyat",
      "Yüksek katlı Kayseri sitelerinde dış cephe mobil asansör",
      "Kırşehir – Kayseri arası düzenli ekonomik parça eşya taşıma",
      "3 kat patpat ambalaj ve usta marangozlu montaj",
    ],
    faqs: [
      {
        question: "Kırşehir – Kayseri arası taşıma aynı gün tamamlanır mı?",
        answer:
          "Evet. Yaklaşık 1,5–2 saatlik yol mesafesiyle aynı gün içinde söküm, 3 kat ambalaj, nakliye ve yeni evde kurulum eksiksiz tamamlanır.",
      },
    ],
  },
  {
    slug: "ankara-kirsehir-nakliyat",
    name: "Ankara",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Ankara – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Ankara Kırşehir Evden Eve Nakliyat | Şereflikoçhisar, Çankaya, Yenimahalle — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Ankara arası haftalık düzenli seferler! Çankaya, Yenimahalle, Keçiören, Etimesgut, Gölbaşı ve Şereflikoçhisar'da asansörlü, sigortalı evden eve nakliyat: 0541 568 00 40.",
    keywords:
      "ankara kırşehir nakliyat, kırşehir ankara evden eve nakliyat, kırşehir ankara nakliye fiyatları, şereflikoçhisar nakliyat, bala nakliyat, kırşehir ankara parça eşya",
    distanceFromKirsehir: "185 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "ANKARA ↔ KIRŞEHİR • 185 KM • EN YOĞUN HAT",
    headline: "Kırşehir – Ankara Hattında Haftalık Düzenli, Asansörlü Evden Eve Nakliyat.",
    intro:
      "Kırşehir ile Ankara'nın tüm ilçeleri (Çankaya, Yenimahalle, Keçiören, Etimesgut, Mamak, Sincan, Gölbaşı, Pursaklar, Bala ve Şereflikoçhisar) arasında haftalık düzenli, aktarmasız ve sigortalı taşımacılık yapıyoruz.",
    localDetails:
      "En sık sefer yaptığımız Kırşehir – Ankara güzergâhında hem komple 1+1'den 4+1'e ev taşıması hem de dönüş araçlarımızla ekonomik parça eşya taşımacılığı imkânı sunuyoruz.",
    coveredAreas: [
      "Çankaya & Gölbaşı",
      "Yenimahalle & Etimesgut",
      "Keçiören & Pursaklar",
      "Mamak & Altındağ",
      "Sincan & Polatlı",
      "Şereflikoçhisar & Bala",
    ],
    popularServices: [
      "Kırşehir ↔ Ankara aynı gün sigortalı evden eve taşıma",
      "Ankara yüksek katlı rezidans ve sitelerde asansörlü kurulum",
      "Haftalık düzenli araçlarla uygun fiyatlı parça eşya taşıma",
      "Ofis, büro ve memur tayin taşımacılığı",
    ],
    faqs: [
      {
        question: "Kırşehir'den Ankara'ya veya Ankara'dan Kırşehir'e haftada kaç seferiniz var?",
        answer:
          "Kırşehir – Ankara en yoğun güzergâhımızdır; haftanın neredeyse her günü çift yönlü komple ev ve parça eşya taşıması gerçekleştiriyoruz.",
      },
      {
        question: "Şereflikoçhisar ve Bala ilçelerinden de taşıma alıyor musunuz?",
        answer:
          "Evet. Kırşehir sınırındaki Şereflikoçhisar ve Bala ilçelerine doğrudan araç ve ekip yönlendiriyoruz.",
      },
    ],
  },
  {
    slug: "konya-kirsehir-nakliyat",
    name: "Konya",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Konya – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Konya Kırşehir Evden Eve Nakliyat | Selçuklu, Meram, Kulu — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Konya arası ve Selçuklu, Meram, Karatay, Kulu, Cihanbeyli ilçelerinde sigortalı, 3 kat ambalajlı, asansörlü evden eve nakliyat. 0541 568 00 40.",
    keywords:
      "konya kırşehir nakliyat, kırşehir konya evden eve nakliyat, kulu nakliyat, cihanbeyli nakliyat, selçuklu nakliyat, konya şehirler arası taşıma",
    distanceFromKirsehir: "225 km",
    deliveryTime: "Aynı Gün / Ertesi Sabah",
    heroBadge: "KONYA ↔ KIRŞEHİR • 225 KM • SİGORTALI SEFER",
    headline: "Kırşehir – Konya Hattında 3 Kat Ambalajlı, Sigortalı Şehirler Arası Taşıma.",
    intro:
      "Konya merkez (Selçuklu, Meram, Karatay) ve Kulu, Cihanbeyli, Ereğli ilçeleri ile Kırşehir arasında kapalı kasa özmal araçlarımızla aktarmasız evden eve nakliyat sağlıyoruz.",
    localDetails:
      "Uzun yol sarsıntısına karşı özel araç içi istifleme, 3 kat patpat ambalaj ve marangozlu söküm-kurulum hizmetiyle eşyalarınız Konya ve Kırşehir arasında çiziksiz teslim edilir.",
    coveredAreas: [
      "Selçuklu",
      "Meram",
      "Karatay",
      "Kulu",
      "Cihanbeyli",
      "Ereğli & Akşehir",
    ],
    popularServices: [
      "Kırşehir ↔ Konya direkt kapalı kasa evden eve nakliyat",
      "3 kat patpat ambalaj ve marangozlu kurulum dahil",
      "Yüksek katlı binalarda dış cephe asansörlü taşıma",
      "Sabit fiyat garantili sigortalı şehirler arası nakliye",
    ],
    faqs: [
      {
        question: "Kırşehir – Konya arası taşıma aktarmalı mı oluyor?",
        answer:
          "Hayır. Eşyalarınız Kırşehir'de yüklenen kapalı çelik kasa araçtan indirilmeden doğrudan Konya'daki yeni adresinize teslim edilir.",
      },
    ],
  },
  {
    slug: "nigde-kirsehir-nakliyat",
    name: "Niğde",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Niğde – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Niğde Kırşehir Evden Eve Nakliyat | Bor, Ulukışla, Çiftlik — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Niğde arası ve Bor, Ulukışla, Çiftlik ilçelerinde asansörlü, 3 kat patpat ambalajlı, sigortalı evden eve nakliyat. Hemen fiyat alın: 0541 568 00 40.",
    keywords:
      "niğde kırşehir nakliyat, kırşehir niğde evden eve nakliyat, bor nakliyat, niğde asansörlü nakliyat",
    distanceFromKirsehir: "170 km",
    deliveryTime: "Aynı Gün Teslim",
    heroBadge: "NİĞDE ↔ KIRŞEHİR • 170 KM • AYNI GÜN",
    headline: "Kırşehir – Niğde & Bor Arasında Güvenli, Sabit Fiyatlı Evden Eve Nakliyat.",
    intro:
      "Niğde merkez, Bor, Çiftlik, Altunhisar ve Ulukışla ilçeleri ile Kırşehir arasında 3 kat ambalajlı, sigortalı ve marangozlu evden eve taşımacılık gerçekleştiriyoruz.",
    localDetails:
      "170 km'lik güzergâhta aynı gün teslimat ve kurulum imkânıyla aileler, öğrenciler ve kamu personeli için stressiz taşınma deneyimi sunuyoruz.",
    coveredAreas: ["Niğde Merkez", "Bor", "Çiftlik", "Altunhisar", "Ulukışla & Çamardı"],
    popularServices: [
      "Kırşehir ↔ Niğde & Bor aynı gün evden eve nakliyat",
      "3 kat patpat ambalaj ve marangozlu kurulum",
      "Yüksek katlar için dış cephe asansörlü taşıma",
      "Sigortalı, sabit fiyatlı şehirler arası nakliye",
    ],
    faqs: [
      {
        question: "Niğde ve Bor'dan Kırşehir'e taşınırken mobilyaları siz mi kuruyorsunuz?",
        answer:
          "Evet. Tüm gardırop, yatak bazası, yemek masası ve beyaz eşyalarınız marangozlu ekibimizce sökülüp yeni evinizde kurulur.",
      },
    ],
  },
  {
    slug: "corum-kirsehir-nakliyat",
    name: "Çorum",
    group: "cevre-il",
    groupLabel: "Çevre İller & Yakın İlçeler",
    title: "Çorum – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Çorum Kırşehir Evden Eve Nakliyat | Sungurlu, Alaca — Deveci Nakliyat",
    metaDescription:
      "Kırşehir Çorum arası ve Sungurlu, Alaca, İskilip ilçelerinde sigortalı, 3 kat ambalajlı, asansörlü evden eve ve şehirler arası nakliyat: 0541 568 00 40.",
    keywords:
      "çorum kırşehir nakliyat, kırşehir çorum evden eve nakliyat, sungurlu nakliyat, alaca nakliyat, çorum şehirler arası nakliyat",
    distanceFromKirsehir: "210 km",
    deliveryTime: "Aynı Gün / Ertesi Sabah",
    heroBadge: "ÇORUM & SUNGURLU • 210 KM • SİGORTALI",
    headline: "Kırşehir – Çorum & Sungurlu Hattında Planlı, Sigortalı Ev Taşıma.",
    intro:
      "Çorum merkez ile Sungurlu, Alaca, Osmancık ve İskilip ilçelerinden Kırşehir'e ve Kırşehir'den Çorum'a kapalı çelik kasa araçlarımızla güvenli nakliyat hizmeti veriyoruz.",
    localDetails:
      "Sungurlu – Yerköy – Kırşehir hattında düzenli geçiş yapan araçlarımızla hem komple ev taşıması hem de ekonomik parça eşya seçenekleri sunuyoruz.",
    coveredAreas: ["Çorum Merkez", "Sungurlu", "Alaca", "İskilip", "Osmancık & Boğazkale"],
    popularServices: [
      "Kırşehir ↔ Çorum & Sungurlu direkt kapalı kasa nakliyat",
      "3 kat patpat ambalajlı hasarsız paketleme",
      "Marangozlu mobilya söküm-kurulum ve sigorta güvencesi",
      "Yüksek katlarda mobil dış cephe asansörü",
    ],
    faqs: [
      {
        question: "Sungurlu ve Alaca ilçelerinden Kırşehir'e taşıma yapıyor musunuz?",
        answer:
          "Evet. Sungurlu, Alaca ve Çorum merkezden Kırşehir'in tüm ilçelerine aktarmasız, sigortalı ev taşıma yapıyoruz.",
      },
    ],
  },
  {
    slug: "istanbul-kirsehir-nakliyat",
    name: "İstanbul",
    group: "cevre-il",
    groupLabel: "Büyükşehirler & 81 İl",
    title: "İstanbul – Kırşehir Evden Eve Nakliyat",
    metaTitle: "Kırşehir İstanbul Evden Eve Nakliyat | 81 İl Sigortalı Taşıma — Deveci Nakliyat",
    metaDescription:
      "Kırşehir İstanbul arası Anadolu ve Avrupa yakasına sigortalı, 3 kat patpat ambalajlı, asansörlü ve marangozlu şehirler arası evden eve nakliyat. 0541 568 00 40.",
    keywords:
      "kırşehir istanbul nakliyat, istanbul kırşehir evden eve nakliyat, kırşehir istanbul ev taşıma fiyatları, kırşehir şehirler arası nakliyat, kırşehir istanbul parça eşya",
    distanceFromKirsehir: "635 km",
    deliveryTime: "24 Saat İçinde Teslim",
    heroBadge: "İSTANBUL ↔ KIRŞEHİR • 635 KM • SİGORTALI",
    headline: "Kırşehir – İstanbul Arasında Sigortalı, Aktarmasız Evden Eve Nakliyat.",
    intro:
      "Kırşehir'den İstanbul'un Anadolu ve Avrupa yakasındaki tüm ilçelerine, ayrıca İstanbul'dan Kırşehir'e uzun yol deneyimli ekibimiz ve kapalı çelik kasa araçlarımızla taşıma yapıyoruz.",
    localDetails:
      "635 km'lik uzun yolda eşyalarınızın sarsıntıdan hiç etkilenmemesi için 3 kat kalın patpat ambalaj, köşe koruması ve dengeli araç içi istifleme uyguluyor; sözleşmeli ve sigortalı teslimat yapıyoruz.",
    coveredAreas: [
      "İstanbul Anadolu Yakası (Kadıköy, Ümraniye, Pendik, Kartal, Ataşehir)",
      "İstanbul Avrupa Yakası (Başakşehir, Beylikdüzü, Bakırköy, Şişli, Beşiktaş)",
      "Kocaeli & Gebze Güzergâhı",
      "Sakarya & Bolu Geçiş Hattı",
      "Kırşehir Merkez & Tüm İlçeler",
    ],
    popularServices: [
      "Kırşehir ↔ İstanbul aktarmasız, sigortalı evden eve nakliyat",
      "3 kat patpat + streç film uzun yol koruma standardı",
      "İstanbul ve Kırşehir'de dış cephe asansörlü taşıma organizasyonu",
      "Komple araç veya ekonomik parça eşya seçeneği",
    ],
    faqs: [
      {
        question: "Kırşehir – İstanbul arası ev eşyası kaç günde teslim edilir?",
        answer:
          "Kırşehir'de yüklenen eşyalarınız genellikle ertesi gün sabah (yaklaşık 24 saat içinde) İstanbul'daki yeni adresinizde tüm mobilyaları kurulmuş halde teslim edilir.",
      },
    ],
  },
];

export function getRegionBySlug(slug: string): RegionSeoPage | undefined {
  return REGION_PAGES.find((r) => r.slug === slug);
}

export const KIRSEHIR_DISTRICTS = REGION_PAGES.filter((r) => r.group === "kirsehir-ilce");
export const SURROUNDING_PROVINCES = REGION_PAGES.filter((r) => r.group === "cevre-il");
