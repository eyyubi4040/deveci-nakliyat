import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CONTACT,
  FAQS,
  MEDIA,
  POPULAR_ROUTES,
  PROCESS_STEPS,
  SERVICES,
  TESTIMONIALS,
  VIDEO_REELS,
  buildWhatsAppUrl,
} from "../data/siteData";
import { useIdlePrefetch } from "../lib/useIdlePrefetch";
import { HeroSection } from "../components/HeroSection";
import { QuoteBar } from "../components/QuoteBar";
import { VideoReelCard } from "../components/VideoReelCard";
import { LightboxDialog, type LightboxMedia } from "../components/LightboxDialog";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { InstagramIcon } from "../components/InstagramIcon";
import { SeoHead } from "../components/SeoHead";
import { KIRSEHIR_DISTRICTS, SURROUNDING_PROVINCES } from "../data/regionsData";

const MARQUEE_ITEMS = [
  "EVDEN EVE NAKLİYAT",
  "İLDEN İLE 81 İL",
  "DIŞ CEPHE MOBİL ASANSÖR",
  "ASANSÖR KİRALAMA",
  "OFİS & İŞYERİ TAŞIMA",
  "3 KAT PATPAT AMBALAJ",
  "MARANGOZLU SÖKÜM & KURULUM",
  "SABİT FİYAT SÖZÜ",
  `KIRŞEHİR ÖZMAL ARAÇ (${CONTACT.plate})`,
];

const CRAFT_PHOTOS = [
  {
    src: MEDIA.packingLivingroom,
    title: "Salon Takımı 3 Kat Sarım",
    caption: "Koltuk ve kanepeler kalın kırmızı patpat ve streç film ile sarılır.",
  },
  {
    src: MEDIA.packingCabinet,
    title: "Dolap & Mobilya Koruması",
    caption: "Ahşap ve metal detaylı dolaplar çizilmeye karşı komple sarılır.",
  },
  {
    src: MEDIA.loadingTruck1,
    title: "Araç İçi Dengeli İstifleme",
    caption: "Kapalı çelik kasa içinde sarsıntısız yerleşim.",
  },
  {
    src: MEDIA.loadingTruck3,
    title: "Komple Sarılı Ev Yüklemesi",
    caption: "Uzun yola uygun sıkı ve temiz istif düzeni.",
  },
  {
    src: MEDIA.packingFullHomeRed,
    title: "Komple Ev Kırmızı Patpat",
    caption: "Beyaz eşya, dolap ve koltuklar tek tek kaplanıp etiketlenir.",
  },
  {
    src: MEDIA.packingRoomBlue,
    title: "Oda Oda Hazır Eşyalar",
    caption: "Her oda mavi patpat ve streçle sarılıp yükleme sırasına dizilir.",
  },
  {
    src: MEDIA.packingArmchairRed,
    title: "Berjer & Vitrin Koruması",
    caption: "Köşe darbelerine karşı çift kat ambalaj.",
  },
  {
    src: MEDIA.loadingTruckFridge,
    title: "Beyaz Eşya Sabitleme",
    caption: "Buzdolabı streçle sarılıp kasa duvarına halatla sabitlenir.",
  },
];

const LIFT_PHOTOS = [
  {
    src: MEDIA.heroLiftReal,
    title: "Dış Cephe Mobil Asansör Çalışırken",
    caption: "Eşyalar merdivene değmeden balkondan doğrudan araç kasasına alınır.",
    wide: true,
  },
  {
    src: MEDIA.liftRedBuilding,
    title: "Apartman Önünde Asansörlü Araç",
    caption: "Merdiven kurulduktan sonra eşyalar balkondan doğrudan araç kasasına alınır.",
    wide: false,
  },
  {
    src: MEDIA.liftWhiteCab,
    title: "Dengeli Ayaklı Mobil Asansör",
    caption: "Ayaklar zemine sabitlenir, platform yükle birlikte güvenle yükselir.",
    wide: false,
  },
];

const HOME_FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);
  useIdlePrefetch([
    ...CRAFT_PHOTOS.map((p) => p.src),
    ...LIFT_PHOTOS.map((p) => p.src),
    ...VIDEO_REELS.slice(0, 4).map((r) => r.poster),
    MEDIA.liftRedBuilding,
  ]);

  const activeService = SERVICES[activeServiceIdx];

  return (
    <div className="bg-[#F6F7F4] text-[#0E1612]">
      <SeoHead
        title="Kırşehir Deveci Nakliyat | Evden Eve, Asansörlü, Ofis ve İlden İle Taşımacılık"
        description="Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe, Akçakent ve çevre illerde 3 kat patpat ambalajlı, dış cephe asansörlü, marangozlu ve sigortalı evden eve nakliyat. Asansör kiralama hizmeti. 0541 568 00 40."
        keywords="kırşehir evden eve nakliyat, kırşehir nakliyat, kırşehir asansörlü nakliyat, kırşehir asansör kiralama, kiralık asansör kırşehir, kaman nakliyat, mucur nakliyat, çiçekdağı nakliyat, akpınar nakliyat, boztepe nakliyat, akçakent nakliyat, nevşehir kırşehir nakliyat, ankara kırşehir nakliyat, deveci nakliyat"
        path="/"
        jsonLd={HOME_FAQ_JSONLD}
      />

      <HeroSection />

      {/* =====================================================================
          2. ARCHITECTURAL TRUST RIBBON
         ===================================================================== */}
      <div className="overflow-hidden border-y border-white/10 bg-[#0A100D] py-4 text-white">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-white/80">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* Quick quote bar — below the trust ribbon */}
      <section
        aria-labelledby="hizli-teklif"
        className="relative overflow-hidden bg-[#F6F7F4] py-12 md:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 hidden h-64 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-[#22C55E]/10 blur-3xl md:block"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="hizli-teklif"
              className="text-2xl font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0E1612] sm:text-3xl"
            >
              30 saniyede <span className="text-[#15803D]">ücretsiz fiyat teklifi</span> alın.
            </h2>
            <p className="text-sm leading-relaxed text-[#0E1612]/60">
              Bilgileri seçin, WhatsApp'tan anında dönüş yapalım.
            </p>
          </div>
          <QuoteBar />
        </div>
      </section>

      {/* =====================================================================
          3. LIGHT "SAHA GERÇEKLİĞİ" — REAL VIDEOS & PACKING CRAFT
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-black/5 bg-white py-20 text-[#0E1612] sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-24 hidden h-96 w-96 rounded-full bg-[#22C55E]/10 blur-[140px] md:block"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
                SAHADAN GERÇEK GÖRÜNTÜLER
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-[#0E1612] sm:text-5xl">
                Stok fotoğraf değil, kendi paketlememiz.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70">
                Eşyalarınızı nasıl sardığımızı, koltuk ve dolapları nasıl koruduğumuzu gerçek taşıma
                videolarımızdan izleyin. Sesi açmak veya büyütmek için videolara dokunun.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start md:self-end">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-black/15 bg-white px-5 text-sm font-semibold text-[#0E1612] transition-colors hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{CONTACT.instagramHandle}</span>
              </a>
              <Link
                to="/calismalarimiz"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-black/15 bg-white px-6 text-sm font-semibold text-[#0E1612] transition-colors hover:bg-[#0E1612] hover:text-white"
              >
                <span>Tüm Fotoğraf &amp; Videolar</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Real field reels — mobile: stacked one under another, tablet: 2-up, desktop: 4-up. Videos load only when played. */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VIDEO_REELS.slice(0, 4).map((reel, idx) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="mx-auto w-full max-w-[380px] sm:max-w-none"
              >
                <VideoReelCard
                  reel={reel}
                  onExpand={(r) =>
                    setLightboxMedia({
                      type: "video",
                      src: r.src,
                      poster: r.poster,
                      title: r.title,
                      caption: r.subtitle,
                    })
                  }
                />
              </motion.div>
            ))}
          </div>

          {/* Compact Real Packing Photo Mosaic Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CRAFT_PHOTOS.map((photo, idx) => (
              <motion.button
                key={photo.title}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() =>
                  setLightboxMedia({
                    type: "image",
                    src: photo.src,
                    title: photo.title,
                    caption: photo.caption,
                  })
                }
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-black/10 bg-[#E9ECE6] text-left shadow-lg shadow-black/10 transition-shadow hover:shadow-xl hover:shadow-black/15 cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                  <p className="text-sm font-bold text-white">{photo.title}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Real exterior-lift trucks */}
          <p className="mt-14 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
            ASANSÖRLÜ ARAÇLARIMIZ
          </p>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {LIFT_PHOTOS.map((photo, idx) => (
              <motion.button
                key={photo.title}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 25, delay: idx * 0.06 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  setLightboxMedia({
                    type: "image",
                    src: photo.src,
                    title: photo.title,
                    caption: photo.caption,
                  })
                }
                className={`group relative h-[280px] overflow-hidden rounded-2xl border border-black/10 bg-[#E9ECE6] text-left shadow-lg shadow-black/10 transition-shadow hover:shadow-xl hover:shadow-black/15 cursor-pointer sm:h-[340px] lg:h-[380px] ${
                  photo.wide ? "col-span-2" : ""
                }`}
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} — Kırşehir Deveci Nakliyat`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                  <p className="text-sm font-bold text-white">{photo.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INTERACTIVE EDITORIAL SERVICE INDEX (Warm Stone — Non-Boxed!)
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
              NE TAŞIYORUZ?
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-[#0E1612] sm:text-5xl">
              Gereksiz detay yok.
              <br />
              Dört net hizmet, tam özen.
            </h2>
          </div>
          <Link
            to="/hizmetler"
            className="inline-flex items-center gap-2 self-start rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-[#0E1612] transition-colors hover:bg-[#0E1612] hover:text-white md:self-end"
          >
            <span>Tüm Hizmet Detayları</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Index + Live Visual Stage */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Numbered Interactive Rows */}
          <div className="lg:col-span-7 divide-y divide-black/10 border-y border-black/10">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeServiceIdx;
              return (
                <div key={service.id} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    aria-expanded={isActive}
                    className="group flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-sm font-semibold transition-colors ${
                          isActive ? "text-[#16A34A]" : "text-black/35 group-hover:text-black/70"
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`text-xl font-extrabold tracking-tight transition-colors sm:text-3xl ${
                            isActive ? "text-[#0E1612]" : "text-[#0E1612]/55 group-hover:text-[#0E1612]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#0E1612]/65">{service.tagline}</p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isActive
                          ? "border-[#16A34A] bg-[#16A34A] text-white rotate-45"
                          : "border-black/15 text-[#0E1612]/60 group-hover:border-black/40"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`content-${service.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 pl-0 sm:pl-12 space-y-5">
                          <p className="text-sm leading-relaxed text-[#0E1612]/75 sm:text-base">
                            {service.description}
                          </p>

                          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {service.highlights.map((hl) => (
                              <li
                                key={hl}
                                className="flex items-start gap-2 text-sm font-medium text-[#0E1612]"
                              >
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Mobile inline preview — fixed aspect ratio, zero layout shift */}
                          <div className="overflow-hidden rounded-2xl bg-[#0A100D] lg:hidden">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className={`w-full object-contain ${
                                service.imageOrientation === "landscape"
                                  ? "aspect-[16/9]"
                                  : "aspect-[3/4] max-h-[420px]"
                              }`}
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <a
                              href={buildWhatsAppUrl(
                                `Merhaba Deveci Nakliyat, ${service.title} hizmeti için fiyat teklifi almak istiyorum.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#16A34A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                            >
                              <WhatsAppIcon className="h-[18px] w-[18px]" />
                              <span>{service.shortTitle} Fiyatı Al</span>
                            </a>
                            <Link
                              to={`/hizmetler#${service.id}`}
                              className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-[#0E1612]/75 hover:text-[#0E1612]"
                            >
                              <span>Detayları İncele</span>
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Editorial Visual Stage (Desktop — adapts to exact photo orientation, zero cropping!) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2rem] border border-black/10 bg-[#0A100D] shadow-2xl shadow-black/15">
              <div className="relative flex w-full items-center justify-center overflow-hidden bg-[#0D1511]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService.id}
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full object-contain ${
                      activeService.imageOrientation === "landscape"
                        ? "aspect-[16/9]"
                        : "aspect-[3/4] max-h-[500px]"
                    }`}
                  />
                </AnimatePresence>

                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A100D]/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-[#22C55E]" />
                    {activeService.badge}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 p-6 text-white">
                <p className="font-mono text-xs text-[#22C55E]">{activeService.number} / 04</p>
                <p className="mt-1 text-2xl font-extrabold tracking-tight">
                  {activeService.title}
                </p>
                <p className="mt-1 text-sm text-white/75">{activeService.tagline}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4b. ASANSÖR KİRALAMA — stand-alone rental offer
         ===================================================================== */}
      <section
        aria-labelledby="asansor-kiralama"
        className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 400px 0px" }}
          transition={{ type: "spring", stiffness: 120, damping: 22 }}
          className="grid overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-xl shadow-black/5 lg:grid-cols-2"
        >
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
              ASANSÖR KİRALAMA
            </p>
            <h2
              id="asansor-kiralama"
              className="mt-3 text-3xl font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0E1612] sm:text-4xl"
            >
              Sadece asansör mi lazım?{" "}
              <span className="text-[#15803D]">Kiralayın.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70">
              Nakliye hizmeti almasanız bile dış cephe mobil asansörümüzü kiralayabilirsiniz.
              Ağır ve hacimli eşyalarınızı merdiven ya da bina asansörü gerektirmeden balkondan
              güvenle indirip çıkarın.
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Nakliye almadan, yalnızca asansör kiralama",
                "Mobilya, beyaz eşya ve ağır eşyalar için",
                "Yüksek katlarda merdiven sıkıntısı yok",
                "Kat sayısına göre hızlı fiyat bilgisi",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#0E1612]">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#15803D]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={buildWhatsAppUrl(
                  "Merhaba Deveci Nakliyat, asansör kiralamak istiyorum.\n• Kat sayısı: \n• Adres / ilçe: \n• Tarih ve süre: "
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#16A34A] px-6 text-sm font-bold text-white shadow-lg shadow-[#16A34A]/25 transition-colors hover:bg-[#15803D]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>Asansör Kirala</span>
              </motion.a>
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={CONTACT.phoneTel}
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-black/15 bg-white px-6 text-sm font-bold text-[#0E1612] transition-colors hover:bg-[#0E1612] hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#16A34A]" />
                <span className="font-mono">{CONTACT.phoneDisplay}</span>
              </motion.a>
            </div>
          </div>

          <div className="relative order-first h-[300px] overflow-hidden bg-[#0A100D] sm:h-[400px] lg:order-last lg:h-auto lg:min-h-[480px]">
            <img
              src={MEDIA.liftRedBuilding}
              alt="Kiralık dış cephe mobil asansör apartman önünde çalışırken"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A100D]/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#22C55E]" />
              Kiralık Asansör
            </span>
          </div>
        </motion.div>
      </section>

      {/* =====================================================================
          5. MINIMAL 4-STEP PROCESS + INTERACTIVE KIRŞEHİR -> 81 İL ROUTE STRIP
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
            TAŞINMA GÜNÜ NASIL İŞLER?
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-[#0E1612] sm:text-5xl">
            Dört adımda stressiz taşınma.
          </h2>
        </div>

        {/* Hairline Architectural Timeline (No heavy cards) */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-black/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px 400px 0px" }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="flex flex-col gap-3"
            >
              <span className="font-mono text-3xl font-bold text-[#16A34A]">{item.step}</span>
              <h3 className="text-xl font-extrabold tracking-tight text-[#0E1612]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#0E1612]/70">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Kırşehir -> Cities Route Selector */}
        <div className="mt-20 rounded-[2rem] border border-black/10 bg-white p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
                İLDEN İLE GÜZERGÂHLAR
              </p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0E1612] sm:text-3xl">
                Kırşehir&apos;den nereye taşınıyorsunuz?
              </h3>
            </div>
            <p className="text-sm text-[#0E1612]/65">
              Rotayı seçin, WhatsApp&apos;tan anında o il için fiyat alın.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {POPULAR_ROUTES.map((route) => (
              <a
                key={route.city}
                href={buildWhatsAppUrl(
                  route.city === "Kırşehir İçi"
                    ? "Merhaba Deveci Nakliyat, Kırşehir içi evden eve taşıma için fiyat teklifi alabilir miyim?"
                    : `Merhaba Deveci Nakliyat, Kırşehir -> ${route.city} arası ilden ile taşıma için fiyat teklifi alabilir miyim?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-[#F6F7F4] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A34A] hover:bg-[#0A100D] hover:text-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-base font-extrabold tracking-tight">{route.city}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#16A34A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-4 flex items-center justify-between text-[11px] font-mono opacity-65">
                  <span>{route.tag}</span>
                  <span>{route.km}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Dedicated SEO Regional Pages Strip: Kırşehir İlçeleri & Çevre İller */}
          <div className="mt-8 border-t border-black/10 pt-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E1612]/65">
                Kırşehir İlçeleri &amp; Yakın İl Sayfaları
              </p>
              <Link
                to="/bolgeler"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#15803D] hover:underline"
              >
                <span>Tüm Hizmet Bölgeleri</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {[...KIRSEHIR_DISTRICTS, ...SURROUNDING_PROVINCES.slice(0, 6)].map((r) => (
                <Link
                  key={r.slug}
                  to={`/bolgeler/${r.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#F6F7F4] px-3.5 py-1.5 text-xs font-semibold text-[#0E1612]/80 transition-colors hover:border-[#16A34A] hover:bg-[#0A100D] hover:text-white"
                >
                  <span>{r.name} Nakliyat</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. PANORAMIC FLEET PROOF + TESTIMONIALS + FAQ
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        {/* Panoramic Own-Fleet Showcase — Exact Uncropped Aspect Ratios */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-[#0A100D] lg:col-span-8">
            <div className="w-full overflow-hidden bg-[#0D1511]">
              <img
                src={MEDIA.fleetClean}
                alt="Kırşehir Deveci Nakliyat kapalı çelik kasa özmal nakliye aracı"
                loading="lazy"
                width={1672}
                height={941}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-3 p-6 sm:flex-row sm:items-end sm:justify-between text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] px-3 py-1 text-xs font-bold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Kendi Özmal Araçlarımız
                </span>
                <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Aracı komisyoncu değil, Kırşehir&apos;in kendi firması.
                </h3>
              </div>
              <span className="font-mono text-xs text-white/65 shrink-0">KAPALI ÇELİK KASA</span>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-[#0A100D] lg:col-span-4">
            <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#0D1511] p-3">
              <img
                src={MEDIA.fleetRear}
                alt="40 ACV 697 Kırşehir plakalı Deveci Nakliyat aracı"
                loading="lazy"
                width={853}
                height={1844}
                className="max-h-[430px] w-auto rounded-2xl object-contain"
              />
            </div>
            <div className="border-t border-white/10 p-6 text-white">
              <p className="font-mono text-xs uppercase tracking-widest text-[#22C55E]">
                GERÇEK 40 PLAKA
              </p>
              <p className="mt-1 text-2xl font-extrabold">{CONTACT.plate}</p>
              <p className="mt-1 text-xs text-white/75">
                Her gün Kırşehir sokaklarında ve Türkiye yollarında.
              </p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
                MÜŞTERİ DENEYİMLERİ
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0E1612] sm:text-4xl">
                Taşıdığımız aileler ve işyerleri ne diyor?
              </h2>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-7 shadow-sm"
              >
                <p className="text-sm leading-relaxed text-[#0E1612]/80">&ldquo;{item.text}&rdquo;</p>
                <div className="mt-6 border-t border-black/10 pt-4">
                  <p className="text-sm font-bold text-[#0E1612]">{item.name}</p>
                  <p className="text-xs font-medium text-[#15803D]">{item.route}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
              SIK SORULANLAR
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0E1612]">
              Aklınızdaki sorulara net yanıtlar.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0E1612]/70">
              Başka bir sorunuz varsa doğrudan arayabilir ya da WhatsApp&apos;tan fotoğraf gönderip
              anında bilgi alabilirsiniz.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/10 border-y border-black/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-bold text-[#0E1612] sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#16A34A] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pr-8 text-sm leading-relaxed text-[#0E1612]/75">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <LightboxDialog media={lightboxMedia} onClose={() => setLightboxMedia(null)} />
    </div>
  );
}
