const GCS_BASE = "https://storage.googleapis.com/eycodex/deveci-nakliyat/media";
const GCS_OPT = `${GCS_BASE}/opt`;

export const MEDIA = {
  logo: `${GCS_OPT}/logo.webp`,
  logoDark: `${GCS_OPT}/logo-dark.webp`,
  kwdLogo: `${GCS_OPT}/kwd-logo.webp`,
  heroFleetFrontWide: `${GCS_OPT}/hero-fleet-front-wide.webp`,
  heroLiftReal: `${GCS_OPT}/hero-lift-real-wide.webp`,
  liftRedBuilding: `${GCS_OPT}/lift-red-building.webp`,
  liftWhiteCab: `${GCS_OPT}/lift-white-cab.webp`,
  liftGreenYard: `${GCS_OPT}/lift-green-yard.webp`,
  heroTirWide: `${GCS_OPT}/hero-tir-wide.webp`,
  heroWide: `${GCS_OPT}/hero-truck-wide.webp`,
  fleetHero: `${GCS_OPT}/fleet-hero.webp`,
  fleetClean: `${GCS_OPT}/fleet-clean.webp`,
  fleetRear: `${GCS_OPT}/fleet-rear-40.webp`,
  packingLivingroom: `${GCS_OPT}/packing-livingroom.webp`,
  packingBlue: `${GCS_OPT}/packing-blue.webp`,
  packingCabinet: `${GCS_OPT}/packing-cabinet.webp`,
  packingRedDetail: `${GCS_OPT}/packing-red-detail.webp`,
  loadingTruck1: `${GCS_OPT}/loading-truck-1.webp`,
  loadingTruck2: `${GCS_OPT}/loading-truck-2.webp`,
  loadingTruck3: `${GCS_OPT}/loading-truck-3.webp`,
  loadingTruckStack: `${GCS_OPT}/loading-truck-stack.webp`,
  loadingTruckFridge: `${GCS_OPT}/loading-truck-fridge.webp`,
  packingWardrobeBlue: `${GCS_OPT}/packing-wardrobe-blue.webp`,
  packingRoomBlue: `${GCS_OPT}/packing-room-blue.webp`,
  packingFullHomeRed: `${GCS_OPT}/packing-full-home-red.webp`,
  packingFinalCheck: `${GCS_OPT}/packing-final-check.webp`,
  packingArmchairRed: `${GCS_OPT}/packing-armchair-red.webp`,
  packingCornerSofaBlue: `${GCS_OPT}/packing-corner-sofa-blue.webp`,
  packingReadyFlat: `${GCS_OPT}/packing-ready-flat.webp`,
  packingWardrobeTall: `${GCS_OPT}/packing-wardrobe-tall.webp`,
  packingBedroomBlue: `${GCS_OPT}/packing-bedroom-blue.webp`,
  packingSofaBedRed: `${GCS_OPT}/packing-sofa-bed-red.webp`,
  packingVitrineRed: `${GCS_OPT}/packing-vitrine-red.webp`,
  videoWrappedSalon: `${GCS_BASE}/video-wrapped-salon.mp4`,
  videoWrappedSalonPoster: `${GCS_OPT}/video-wrapped-salon-cover.webp`,
  videoWrappingPoster: `${GCS_OPT}/video-wrapping-action-cover.webp`,
  videoSalonPoster: `${GCS_OPT}/video-salon-ready-cover.webp`,
  videoRoomPoster: `${GCS_OPT}/video-room-tour-cover.webp`,
  videoWrapping: `${GCS_BASE}/video-wrapping-action.mp4`,
  videoSalon: `${GCS_BASE}/video-salon-ready.mp4`,
  videoRoom: `${GCS_BASE}/video-room-tour.mp4`,
  videoSofaCabinet: `${GCS_BASE}/video-sofa-cabinet.mp4`,
  videoSofaCabinetPoster: `${GCS_OPT}/video-sofa-cabinet-cover.webp`,
  videoFridge: `${GCS_BASE}/video-fridge.mp4`,
  videoFridgePoster: `${GCS_OPT}/video-fridge-cover.webp`,
  videoConsole: `${GCS_BASE}/video-console.mp4`,
  videoConsolePoster: `${GCS_OPT}/video-console-cover.webp`,
  videoBigPieces: `${GCS_BASE}/video-big-pieces.mp4`,
  videoBigPiecesPoster: `${GCS_OPT}/video-big-pieces-cover.webp`,
} as const;

export const CONTACT = {
  brandName: "Kırşehir Deveci Nakliyat",
  shortName: "Deveci Nakliyat",
  phoneDisplay: "0541 568 00 40",
  phoneTel: "tel:+905415680040",
  whatsappNumber: "905415680040",
  instagramUrl: "https://www.instagram.com/deveci40_nakliyat/",
  instagramHandle: "@deveci40_nakliyat",
  city: "Kırşehir",
  plate: "40 ACV 697",
  address: "Bağbaşı Mah. Muharrem Ertaş Cad. TOKİ C2-5 No:6 G İç Kapı No:12 Merkez / Kırşehir",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ba%C4%9Fba%C5%9F%C4%B1+Mahallesi+Muharrem+Erta%C5%9F+Caddesi+TOK%C4%B0+C2+5+Merkez+K%C4%B1r%C5%9Fehir",
  workingHours: "Haftanın 7 Günü • 07:00 – 23:00",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Hero sayaç değerleri — gerçek rakamlarla buradan güncellenir. */
export const HERO_STATS = [
  { id: "moves", value: 1800, decimals: 0, suffix: "+", label: "Tamamlanan Taşıma" },
  { id: "years", value: 8, decimals: 0, suffix: "+", label: "Yıllık Tecrübe" },
  { id: "cities", value: 81, decimals: 0, suffix: "", label: "İle Hizmet" },
  { id: "packing", value: 3, decimals: 0, suffix: "", label: "Kat Ambalaj" },
] as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imageOrientation: "landscape" | "portrait";
  badge: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "evden-eve",
    number: "01",
    title: "Evden Eve Nakliyat",
    shortTitle: "Evden Eve",
    tagline: "Kırşehir merkez ve ilçelerinde eksiksiz, çiziksiz ev taşıma.",
    description:
      "Koltuk takımınızdan beyaz eşyanıza, gardırobunuzdan cam vitrininize kadar her parça kalın hava kabarcıklı patpat ve streç filmle 3 kat sarılır. Mobilyalarınız marangoz ekibimizce sökülüp yeni evinizde tek tek kurulur.",
    highlights: [
      "3 kat kırmızı & mavi patpat ambalaj",
      "Usta marangozlu gardırop ve mobilya montajı",
      "Beyaz eşya söküm ve bağlantı hazırlığı",
      "Kapalı çelik kasa, temiz ve darbe emici araç içi",
    ],
    image: MEDIA.packingLivingroom,
    imageAlt: "Kırşehir Deveci Nakliyat evden eve taşımacılıkta 3 kat sarılmış salon takımı",
    imageOrientation: "portrait",
    badge: "Kırşehir İçi Aynı Gün",
  },
  {
    id: "ilden-ile",
    number: "02",
    title: "İlden İle Taşımacılık",
    shortTitle: "İlden İle",
    tagline: "Kırşehir çıkışlı Türkiye'nin 81 iline sigortalı ve planlı seferler.",
    description:
      "Ankara, İstanbul, İzmir, Kayseri, Konya, Antalya başta olmak üzere tüm illere doğrudan kapalı kasa araçlarımızla taşırız. Uzun yolda sarsıntıya karşı eşyalarınız araç içine özel bağlama ve istif düzeniyle yerleştirilir.",
    highlights: [
      "81 ile doğrudan, aktarmasız ev taşıma",
      "Taşıma öncesi net ve sabit fiyat sözleşmesi",
      "Uzun yol sarsıntısına karşı özel araç içi istifleme",
      "Tam araç veya ekonomik parça eşya seçeneği",
    ],
    image: MEDIA.heroTirWide,
    imageAlt: "Kırşehir Deveci Nakliyat logolu kapalı kasa TIR ile ilden ile şehirler arası nakliyat",
    imageOrientation: "landscape",
    badge: "81 İl Sigortalı",
  },
  {
    id: "asansorlu",
    number: "03",
    title: "Asansörlü Taşımacılık",
    shortTitle: "Asansörlü",
    tagline: "Yüksek katlarda merdivene değmeden, hızlı ve güvenli taşıma.",
    description:
      "Dar apartman merdivenlerinde eşyaların duvarlara sürtmesi ve bina içi asansör yasakları artık sorun değil. Dış cephe mobil asansörümüz balkondan ya da geniş pencereden eşyalarınızı dakikalar içinde güvenle indirip çıkarır.",
    highlights: [
      "Yüksek katlara ulaşan modern dış cephe asansörü",
      "Duvar, kapı ve mobilya köşelerinde sıfır sürtünme",
      "Taşıma süresini yarıya indiren hızlı operasyon",
      "Site ve apartman yönetimleriyle tam uyum",
    ],
    image: MEDIA.heroLiftReal,
    imageAlt: "Deveci Nakliyat dış cephe mobil asansörlü araç apartman cephesinde eşya taşırken",
    imageOrientation: "landscape",
    badge: "Yüksek Kat Çözümü",
  },
  {
    id: "ofis-tasima",
    number: "04",
    title: "Ofis & İşyeri Taşımacılığı",
    shortTitle: "Ofis Taşıma",
    tagline: "İş akışınız aksamadan, düzenli ve planlı ofis nakliyesi.",
    description:
      "Çalışma masaları, arşiv klasörleri, yazıcı ve bilgisayar ekipmanlarınız oda ve birim bazlı etiketlenerek paketlenir. İsterseniz hafta sonu veya mesai dışı saatlerde taşır, pazartesi sabahı işinize hazır teslim ederiz.",
    highlights: [
      "Birim ve masa bazlı numaralı paketleme düzeni",
      "Bilgisayar, ekran ve ofis elektroniğine özel koruma",
      "Hafta sonu ve mesai dışı esnek taşıma planı",
      "Toplantı masası ve ofis dolaplarının yerinde kurulumu",
    ],
    image: MEDIA.packingCabinet,
    imageAlt: "Kırşehir Deveci Nakliyat ofis ve dolap ambalajlama çalışması",
    imageOrientation: "portrait",
    badge: "Sıfır İş Kaybı",
  },
];

export interface VideoReelItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  src: string;
  poster: string;
}

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: "sofa-cabinet",
    title: "Koltuk & Dolap Paketleme",
    subtitle: "Koltuk takımı ve dolap adım adım, üç kat koruma ile sarılır.",
    tag: "Canlı Paketleme",
    src: MEDIA.videoSofaCabinet,
    poster: MEDIA.videoSofaCabinetPoster,
  },
  {
    id: "fridge",
    title: "Buzdolabı Sarma",
    subtitle: "Beyaz eşya önce streç, sonra patpatla darbeye karşı korunur.",
    tag: "Beyaz Eşya",
    src: MEDIA.videoFridge,
    poster: MEDIA.videoFridgePoster,
  },
  {
    id: "console",
    title: "Konsol & Vitrin Paketleme",
    subtitle: "Cam ve ahşap yüzeyler köşe korumalı şekilde profesyonel ekip tarafından sarılır.",
    tag: "Profesyonel Ekip",
    src: MEDIA.videoConsole,
    poster: MEDIA.videoConsolePoster,
  },
  {
    id: "big-pieces",
    title: "Büyük Parça Sarımı",
    subtitle: "Gardrop ve büyük mobilyalar kırmızı streçle komple kaplıp numaralanır.",
    tag: "Evden Eve",
    src: MEDIA.videoBigPieces,
    poster: MEDIA.videoBigPiecesPoster,
  },
  {
    id: "wrapping-action",
    title: "Yerinde 3 Kat Ambalaj",
    subtitle: "Sandalyeden koltuk takımına her parça patpat + streç ile sarılır.",
    tag: "Canlı Paketleme",
    src: MEDIA.videoWrapping,
    poster: MEDIA.videoWrappingPoster,
  },
  {
    id: "salon-ready",
    title: "Salon & Tablo Koruması",
    subtitle: "Cam tablolar ve hassas mobilyalar köşe korumalı olarak hazırlanır.",
    tag: "Evden Eve",
    src: MEDIA.videoSalon,
    poster: MEDIA.videoSalonPoster,
  },
  {
    id: "room-tour",
    title: "Taşınmaya Hazır Oda Düzeni",
    subtitle: "Yükleme öncesi tüm mobilyalar eksiksiz sarılarak kontrol edilir.",
    tag: "Saha Gerçekliği",
    src: MEDIA.videoRoom,
    poster: MEDIA.videoRoomPoster,
  },
  {
    id: "wrapped-salon",
    title: "Taşıma Günü Sabahı",
    subtitle: "Tüm mobilyalar kırmızı patpatla sarılmış, yüklemeye hazır.",
    tag: "Evden Eve",
    src: MEDIA.videoWrappedSalon,
    poster: MEDIA.videoWrappedSalonPoster,
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: "arac" | "paketleme" | "asansor";
  categoryLabel: string;
  src: string;
  aspect: "landscape" | "portrait";
  fit?: "cover" | "contain";
  caption: string;
}

export const GALLERY_PHOTOS: GalleryItem[] = [
  // 4 balanced 16:9 landscape fleet cards (2x2 grid)
  {
    id: "hero-wide",
    title: "Kırşehir Deveci Nakliyat Kapalı Kasa",
    category: "arac",
    categoryLabel: "Araç Filomuz",
    src: MEDIA.heroWide,
    aspect: "landscape",
    caption: "Kırşehir merkez çıkışlı, 81 ile doğrudan sefer yapan kapalı çelik kasa aracımız.",
  },
  {
    id: "lift-street-work",
    title: "Dış Cephe Mobil Asansör Çalışırken",
    category: "arac",
    categoryLabel: "Araç Filomuz",
    src: MEDIA.heroLiftReal,
    aspect: "landscape",
    caption: "Yüksek katlarda eşyaları merdivene değmeden balkondan indiren mobil asansörümüz.",
  },
  {
    id: "fleet-hero",
    title: "Şehir İçi & Şehirler Arası Çelik Kasa",
    category: "arac",
    categoryLabel: "Araç Filomuz",
    src: MEDIA.fleetHero,
    aspect: "landscape",
    caption: "Kırşehir içi ve ilden ile evden eve taşımalarda kullandığımız geniş hacimli aracımız.",
  },
  {
    id: "fleet-clean",
    title: "Yalıtımlı Kapalı Kasa Nakliye",
    category: "arac",
    categoryLabel: "Araç Filomuz",
    src: MEDIA.fleetClean,
    aspect: "landscape",
    caption: "Yağmur, toz ve yol sarsıntısına karşı tam korumalı kapalı kasa donanımı.",
  },

  // Real exterior lift trucks (portrait cards)
  {
    id: "lift-red-building",
    title: "Apartman Önünde Asansörlü Araç",
    category: "asansor",
    categoryLabel: "Asansörlü Araçlarımız",
    src: MEDIA.liftRedBuilding,
    aspect: "portrait",
    caption: "Merdiven kurulduktan sonra eşyalar balkondan doğrudan araç kasasına alınır.",
  },
  {
    id: "lift-white-cab",
    title: "Dengeli Ayaklı Mobil Asansör",
    category: "asansor",
    categoryLabel: "Asansörlü Araçlarımız",
    src: MEDIA.liftWhiteCab,
    aspect: "portrait",
    caption: "Ayaklar zemine sabitlenir, platform yükle birlikte güvenle yükselir.",
  },
  {
    id: "lift-green-yard",
    title: "Uzun Erişimli Asansör Kolu",
    category: "asansor",
    categoryLabel: "Asansörlü Araçlarımız",
    src: MEDIA.liftGreenYard,
    aspect: "portrait",
    caption: "Uzun kollu mobil asansör ile yüksek katlara hızlı ve güvenli erişim.",
  },

  // 6 balanced 3:4 portrait packing & loading cards (3x2 grid)
  {
    id: "packing-livingroom",
    title: "Salon Takımı 3 Kat Sarım",
    category: "paketleme",
    categoryLabel: "Paketleme & İstifleme",
    src: MEDIA.packingLivingroom,
    aspect: "portrait",
    caption: "Koltuk ve kanepeler kalın kırmızı patpat ve streç film ile tozsuz sarılır.",
  },
  {
    id: "packing-cabinet",
    title: "Mobilya & Dolap Ambalajı",
    category: "paketleme",
    categoryLabel: "Paketleme & İstifleme",
    src: MEDIA.packingCabinet,
    aspect: "portrait",
    caption: "Ahşap ve metal detaylı dolaplar çizilmeye karşı köşeden köşeye kaplanır.",
  },
  {
    id: "packing-blue",
    title: "Mavi Patpat & Streç Koruma",
    category: "paketleme",
    categoryLabel: "Paketleme & İstifleme",
    src: MEDIA.packingBlue,
    aspect: "portrait",
    caption: "Oturma grubu ve modüler parçalar darbe emici çok katmanlı ambalajla hazırlanır.",
  },
  {
    id: "loading-truck-1",
    title: "Araç İçi Dengeli İstifleme",
    category: "paketleme",
    categoryLabel: "Paketleme & İstifleme",
    src: MEDIA.loadingTruck1,
    aspect: "portrait",
    caption: "Yükleme sırasında eşyaların birbirine temas etmemesi için düzenli istif yapılır.",
  },
  {
    id: "loading-truck-3",
    title: "Komple Sarılı Ev Yüklemesi",
    category: "paketleme",
    categoryLabel: "Paketleme & İstifleme",
    src: MEDIA.loadingTruck3,
    aspect: "portrait",
    caption: "Halılardan koltuklara kadar tüm ev eşyaları temiz şekilde araç içine yerleştirilir.",
  },
  ...(
    [
      ["packing-full-home-red", "Komple Ev Kırmızı Patpat Sarım", MEDIA.packingFullHomeRed, "Beyaz eşya, dolap ve koltuklar tek tek kırmızı patpatla kaplanıp etiketlenir."],
      ["packing-room-blue", "Oda Oda Hazırlanan Eşyalar", MEDIA.packingRoomBlue, "Her odadaki mobilya mavi patpat ve streçle sarılarak yükleme sırasına dizilir."],
      ["packing-armchair-red", "Berjer & Vitrin Koruması", MEDIA.packingArmchairRed, "Berjerler ve vitrinler köşe darbelerine karşı çift kat ambalajlanır."],
      ["loading-truck-stack", "Kapalı Kasada Düzenli İstif", MEDIA.loadingTruckStack, "Hassas parçalar üstte, ağır parçalar altta olacak şekilde kasa içinde sabitlenir."],
      ["packing-corner-sofa-blue", "Köşe Takımı Mavi Sarım", MEDIA.packingCornerSofaBlue, "Köşe koltuk modülleri ayrı ayrı sarılarak araçta yer kaplamadan istiflenir."],
      ["packing-vitrine-red", "Vitrin & Ayna Koruması", MEDIA.packingVitrineRed, "Camlı vitrin ve aynalar kırılmaya karşı çok katmanlı sarılır."],
      ["loading-truck-fridge", "Beyaz Eşya Sabitleme", MEDIA.loadingTruckFridge, "Buzdolabı ve beyaz eşyalar streçle sarılıp kasa duvarına halatla sabitlenir."],
      ["packing-wardrobe-blue", "Gardırop & Dolap Mavi Ambalaj", MEDIA.packingWardrobeBlue, "Gardırop kapakları ve gövdeleri mavi patpat ile sarılıp söküm öncesi hazırlanır."],
      ["packing-ready-flat", "Boşaltılmaya Hazır Daire", MEDIA.packingReadyFlat, "Tüm eşyalar sarılıp düzenlendiğinde yükleme birkaç saatte tamamlanır."],
      ["packing-sofa-bed-red", "Kanepe & Baza Koruması", MEDIA.packingSofaBedRed, "Kumaş yüzeyler leke ve yırtılmaya karşı kalın kırmızı patpatla kaplanır."],
      ["packing-final-check", "Yükleme Öncesi Son Kontrol", MEDIA.packingFinalCheck, "Sarılan tüm parçalar salonda toplanır, eksik ve hasar kontrolü yapılır."],
      ["packing-wardrobe-tall", "Gardırop & Şifonyer Ambalajı", MEDIA.packingWardrobeTall, "Uzun boy gardıroplar dikey taşımaya uygun şekilde baştan sona kaplanır."],
      ["loading-truck-2", "Araç İçi Katmanlı Yükleme", MEDIA.loadingTruck2, "Eşyalar kasa içinde katman katman, birbirine temas etmeden yerleştirilir."],
      ["packing-bedroom-blue", "Yatak Odası Takımı Hazır", MEDIA.packingBedroomBlue, "Yatak, baza ve dolaplar toz ve çizik riskine karşı mavi patpatla korunur."],
      ["packing-red-detail", "Kırmızı Patpat Detayı", MEDIA.packingRedDetail, "Köşe ve kenarlar ekstra katla sarılarak darbe riskine karşı güçlendirilir."],
    ] as const
  ).map(
    ([id, title, src, caption]): GalleryItem => ({
      id,
      title,
      category: "paketleme",
      categoryLabel: "Paketleme & İstifleme",
      src,
      aspect: "portrait",
      caption,
    }),
  ),
  {
    id: "fleet-rear",
    title: "40 ACV 697 Kırşehir Özmal Aracımız",
    category: "paketleme",
    categoryLabel: "Kırşehir Özmal Filo",
    src: MEDIA.fleetRear,
    aspect: "portrait",
    fit: "contain",
    caption: "40 ACV 697 — Aracı komisyoncu değil, Kırşehir merkezli kendi özmal aracımız.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Hızlı Keşif & Net Fiyat",
    description:
      "Telefon veya WhatsApp üzerinden evinizin oda sayısını, kat bilgilerini ve rotayı paylaşın; sürprizsiz sabit fiyatınızı dakikalar içinde alın.",
  },
  {
    step: "02",
    title: "3 Kat Patpat Ambalaj",
    description:
      "Taşıma günü ekibimiz tüm mobilya, beyaz eşya ve koltuklarınızı kırmızı-mavi hava kabarcıklı patpat ve streç filmle 3 kat özenle sarar.",
  },
  {
    step: "03",
    title: "Asansörlü & Güvenli Yükleme",
    description:
      "Yüksek katlarda dış cephe mobil asansörümüz kurulur; eşyalarınız duvarlara ve dar merdivenlere değmeden kapalı kasa aracımıza istiflenir.",
  },
  {
    step: "04",
    title: "Yeni Adreste Montaj & Teslim",
    description:
      "Yeni evinizde veya ofisinizde tüm eşyalar istediğiniz odalara yerleştirilir, sökülen mobilyalar marangozumuzca yeniden kurulup teslim edilir.",
  },
];

export const POPULAR_ROUTES = [
  { city: "Kırşehir İçi", km: "Aynı Gün", tag: "Merkez & İlçeler" },
  { city: "Ankara", km: "185 km", tag: "Haftalık Düzenli" },
  { city: "Kayseri", km: "135 km", tag: "Aynı Gün Teslim" },
  { city: "Nevşehir", km: "90 km", tag: "Aynı Gün Teslim" },
  { city: "Konya", km: "225 km", tag: "Sigortalı Sefer" },
  { city: "İstanbul", km: "635 km", tag: "Doğrudan Sefer" },
  { city: "İzmir", km: "760 km", tag: "Doğrudan Sefer" },
  { city: "Antalya", km: "545 km", tag: "Doğrudan Sefer" },
  { city: "Eskişehir", km: "415 km", tag: "Doğrudan Sefer" },
  { city: "Bursa", km: "565 km", tag: "Doğrudan Sefer" },
];

export const ALL_CITIES = [
  "Kırşehir İçi (Merkez & İlçeler)",
  "Adana", "Adıyaman", "Afyonkarahisar", "Ağrı", "Aksaray", "Amasya", "Ankara",
  "Antalya", "Ardahan", "Artvin", "Aydın", "Balıkesir", "Bartın", "Batman",
  "Bayburt", "Bilecik", "Bingöl", "Bitlis", "Bolu", "Burdur", "Bursa",
  "Çanakkale", "Çankırı", "Çorum", "Denizli", "Diyarbakır", "Düzce", "Edirne",
  "Elazığ", "Erzincan", "Erzurum", "Eskişehir", "Gaziantep", "Giresun", "Gümüşhane",
  "Hakkari", "Hatay", "Iğdır", "Isparta", "İstanbul", "İzmir", "Kahramanmaraş",
  "Karabük", "Karaman", "Kars", "Kastamonu", "Kayseri", "Kırıkkale", "Kırklareli",
  "Kırşehir", "Kilis", "Kocaeli", "Konya", "Kütahya", "Malatya", "Manisa",
  "Mardin", "Mersin", "Muğla", "Muş", "Nevşehir", "Niğde", "Ordu", "Osmaniye",
  "Rize", "Sakarya", "Samsun", "Şanlıurfa", "Siirt", "Sinop", "Şırnak", "Sivas",
  "Tekirdağ", "Tokat", "Trabzon", "Tunceli", "Uşak", "Van", "Yalova", "Yozgat",
  "Zonguldak",
];

export const TESTIMONIALS = [
  {
    name: "Mustafa Karahan",
    route: "Kırşehir → Ankara (3+1 Ev Taşıma)",
    text: "Kırşehir Aşıkpaşa'daki 7. kattaki evimizi dış cephe asansörüyle tek çizik olmadan indirip Ankara'ya taşıdılar. Gardırop ve yemek masasını kusursuz kurdular, anlaştığımız fiyattan tek kuruş fazla istemediler.",
  },
  {
    name: "Selin Yılmaz",
    route: "Kırşehir Merkez İçi (Asansörlü Taşıma)",
    text: "Koltukları ve cam vitrinleri 3 kat patpatla sardıklarını görünce içim çok rahatladı. Sabah 08:30'da geldiler, öğleden sonra yeni evimize yerleşmiştik bile. Ekip son derece saygılı ve pratik.",
  },
  {
    name: "Av. Hakan Demir",
    route: "Kırşehir Ofis Taşımacılığı",
    text: "Hukuk büromuzun tüm arşiv dosyalarını, masalarını ve bilgisayarlarını cumartesi günü taşıdık. Pazartesi sabahı hiçbir eksiğimiz olmadan çalışmaya devam ettik. Gönül rahatlığıyla tavsiye ederim.",
  },
];

export const FAQS = [
  {
    question: "Anlaştığımız fiyata taşıma günü ekstra ücret eklenir mi?",
    answer:
      "Hayır. Taşıma öncesi eşya yoğunluğu, kat sayısı ve mesafeyi netleştirip sabit fiyat belirliyoruz. Verdiğiniz bilgiler doğru olduğu sürece kapıda sürpriz ek ücret çıkmaz.",
  },
  {
    question: "Mobilyalarımızı ve beyaz eşyalarımızı siz mi söküp takıyorsunuz?",
    answer:
      "Evet. Gardırop, yatak bazası, yemek masası ve TV ünitesi gibi tüm mobilyalar marangozlu ekibimiz tarafından sökülür, ambalajlanır ve yeni adresinizde tekrar kurulur.",
  },
  {
    question: "Dış cephe mobil asansör kaçıncı kata kadar ulaşabiliyor?",
    answer:
      "Mobil dış cephe asansörlerimiz binanın cephe ve park durumuna göre yüksek katlara kadar güvenle ulaşır. Ekspertiz sırasında binanızın konumu kontrol edilerek uygun asansör yönlendirilir.",
  },
  {
    question: "Kırşehir'den başka illere veya başka illerden Kırşehir'e taşıma yapıyor musunuz?",
    answer:
      "Evet. Kırşehir merkezli olarak hem Kırşehir'den 81 ile hem de diğer illerden Kırşehir'e evden eve, ofis ve parça eşya taşımacılığı yapıyoruz.",
  },
  {
    question: "Eşyalar taşınırken zarar görürse ne olur?",
    answer:
      "Tüm taşımalarımızda 3 kat patpat ambalaj ile hasar riskini en aza indiriyoruz; buna ek olarak eşyalarınız taşıma sigortası güvencesi altında taşınır.",
  },
];
