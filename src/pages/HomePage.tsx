import { useEffect, useState } from "react";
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
  Star,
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
];

const HERO_SLIDES = [
  {
    id: "kapali-kasa",
    label: "Kapalı Kasa Filo",
    src: MEDIA.heroWide,
    alt: "Kırşehir Deveci Nakliyat evden eve, asansörlü ve şehirler arası kapalı kasa nakliye kamyonu",
  },
  {
    id: "asansorlu",
    label: "Dış Cephe Asansörlü",
    src: MEDIA.heroElevatorWide,
    alt: "Kırşehir Deveci Nakliyat dış cephe mobil asansörlü nakliyat aracı",
  },
];

export function HomePage() {
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [readySecondSlide, setReadySecondSlide] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => setReadySecondSlide(true), 1200);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return () => window.clearTimeout(preloadTimer);

    const timer = window.setInterval(() => {
      setReadySecondSlide(true);
      setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => {
      window.clearTimeout(preloadTimer);
      window.clearInterval(timer);
    };
  }, []);

  const activeService = SERVICES[activeServiceIdx];

  return (
    <div className="bg-[#F6F7F4] text-[#0E1612]">
      <SeoHead
        title="Kırşehir Deveci Nakliyat | Evden Eve, Asansörlü, Ofis ve İlden İle Taşımacılık"
        description="Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe, Akçakent ve çevre illerde 3 kat patpat ambalajlı, dış cephe asansörlü, marangozlu ve sigortalı evden eve nakliyat. 0541 568 00 40."
        keywords="kırşehir evden eve nakliyat, kırşehir nakliyat, kırşehir asansörlü nakliyat, kaman nakliyat, mucur nakliyat, çiçekdağı nakliyat, akpınar nakliyat, boztepe nakliyat, akçakent nakliyat, nevşehir kırşehir nakliyat, ankara kırşehir nakliyat, deveci nakliyat"
        path="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      {/* =====================================================================
          1. FULL-BLEED CINEMA HERO (Auto-crossfade: Kapalı Kasa <-> Mobil Asansörlü)
         ===================================================================== */}
      <section className="relative flex w-full flex-col justify-end overflow-hidden bg-[#0A100D] pt-20 pb-8 md:min-h-[100svh] md:pt-24 md:pb-10">
        {/* MOBILE ONLY: Exact 16:9 edge-to-edge full-fit truck showcase (zero cropping on phones!) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A100D] md:hidden">
          {HERO_SLIDES.map((slide, idx) => {
            if (idx > 0 && !readySecondSlide) return null;
            const isCurrent = idx === heroSlideIdx;
            return (
              <motion.img
                key={`mobile-${slide.id}`}
                src={slide.src}
                alt={slide.alt}
                fetchPriority={idx === 0 ? "high" : "low"}
                decoding={idx === 0 ? "sync" : "async"}
                width={1344}
                height={756}
                initial={false}
                animate={{
                  opacity: isCurrent ? 1 : 0,
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain bg-[#0A100D]"
                aria-hidden={!isCurrent}
              />
            );
          })}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0A100D] to-transparent"
          />
        </div>

        {/* DESKTOP ONLY: Full-bleed wide-angle branded hero slides with smooth cinema crossfade */}
        {HERO_SLIDES.map((slide, idx) => {
          if (idx > 0 && !readySecondSlide) return null;
          const isCurrent = idx === heroSlideIdx;
          return (
            <motion.img
              key={`desktop-${slide.id}`}
              src={slide.src}
              alt={slide.alt}
              fetchPriority={idx === 0 ? "high" : "low"}
              decoding={idx === 0 ? "sync" : "async"}
              width={1344}
              height={756}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1 : 1.03,
              }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-[center_42%] md:block"
              aria-hidden={!isCurrent}
            />
          );
        })}

        {/* DESKTOP ONLY: Editorial Scrim Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-[#0A100D]/75 via-[#0A100D]/30 to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[56%] bg-gradient-to-t from-[#0A100D] via-[#0A100D]/80 to-transparent md:block"
        />

        {/* Hero Foreground — Cleanly below truck on mobile, anchored over road on desktop */}
        <div className="relative z-10 mx-auto mt-4 flex w-full max-w-7xl flex-col gap-5 px-4 sm:px-6 md:mt-0 md:gap-6 lg:px-8">
          <div className="max-w-4xl space-y-3.5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/95 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              <span>KIRŞEHİR MERKEZ</span>
              <span className="text-white/35">•</span>
              <span>EVDEN EVE</span>
              <span className="text-white/35">•</span>
              <span>ASANSÖRLÜ</span>
              <span className="text-white/35">•</span>
              <span>OFİS</span>
              <span className="text-white/35">•</span>
              <span>81 İL</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-[4rem]"
            >
              Kırşehir&apos;den 81 İle,{" "}
              <span className="text-[#22C55E]">Tek Çizik Olmadan.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                3 kat patpat ambalaj, dış cephe mobil asansör ve marangozlu kurulumla evinizi ya da
                ofisinizi söz verdiğimiz saatte, sabit fiyatla taşıyoruz.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-center">
                <a
                  href={CONTACT.phoneTel}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-black/50 px-5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0A100D]"
                >
                  <Phone className="h-4 w-4 text-[#22C55E]" />
                  <span className="font-mono">{CONTACT.phoneDisplay}</span>
                </a>

                {/* Subtle hero slide switcher */}
                <div
                  role="tablist"
                  aria-label="Hero görsel seçimi"
                  className="inline-flex h-12 items-center gap-1 rounded-full border border-white/15 bg-black/45 p-1 backdrop-blur-md"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === heroSlideIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setReadySecondSlide(true);
                          setHeroSlideIdx(idx);
                        }}
                        className={`h-9 whitespace-nowrap rounded-full px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-[#16A34A] text-white"
                            : "text-white/75 hover:text-white"
                        }`}
                      >
                        {slide.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom-Anchored Architectural Quote Bar */}
          <QuoteBar />
        </div>
      </section>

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

      {/* =====================================================================
          3. INTERACTIVE EDITORIAL SERVICE INDEX (Warm Stone — Non-Boxed!)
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

                          {/* Mobile inline preview — exact natural aspect ratio, zero cropping */}
                          <div className="overflow-hidden rounded-2xl bg-[#0A100D] lg:hidden">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              className={`w-full object-contain ${
                                service.imageOrientation === "landscape"
                                  ? "aspect-[16/9]"
                                  : "max-h-[420px]"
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
          4. DARK FULL-BLEED "SAHA GERÇEKLİĞİ" — REAL VIDEOS & PACKING CRAFT
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#0A100D] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-[#16A34A]/15 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#22C55E]">
                SAHADAN GERÇEK GÖRÜNTÜLER
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
                Stok fotoğraf değil, kendi paketlememiz.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Eşyalarınızı nasıl sardığımızı, koltuk ve dolapları nasıl koruduğumuzu gerçek taşıma
                videolarımızdan izleyin. Sesi açmak veya büyütmek için videolara dokunun.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start md:self-end">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{CONTACT.instagramHandle}</span>
              </a>
              <Link
                to="/calismalarimiz"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0A100D]"
              >
                <span>Tüm Fotoğraf &amp; Videolar</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* 3 Staggered Real Vertical Video Reels */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {VIDEO_REELS.map((reel, idx) => (
              <motion.div
                key={reel.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={idx === 1 ? "md:-translate-y-6" : ""}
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
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() =>
                  setLightboxMedia({
                    type: "image",
                    src: photo.src,
                    title: photo.title,
                    caption: photo.caption,
                  })
                }
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#121B16] text-left cursor-pointer"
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
              viewport={{ once: true, margin: "-60px" }}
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
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0E1612]">
              <div className="flex text-[#16A34A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>4.9 / 5 Memnuniyet</span>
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
