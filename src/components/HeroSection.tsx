import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone } from "lucide-react";
import { CONTACT, MEDIA } from "../data/siteData";
import { HeroStats } from "./HeroStats";

const HERO_SLIDES = [
  {
    id: "filo",
    label: "Filomuz",
    src: MEDIA.heroFleetFrontWide,
    alt: "Kırşehir Deveci Nakliyat logolu TIR, büyük kamyon ve küçük kamyondan oluşan özmal nakliye filosu",
  },
  {
    id: "asansor",
    label: "Asansörlü",
    src: MEDIA.heroLiftReal,
    alt: "Deveci Nakliyat dış cephe mobil asansörlü araç apartman cephesinde balkondan eşya taşırken",
  },
  {
    id: "tir",
    label: "TIR",
    src: MEDIA.heroTirWide,
    alt: "Kırşehir Deveci Nakliyat logolu büyük kapalı kasa TIR ile şehirler arası evden eve nakliyat",
  },
  {
    id: "kapali-kasa",
    label: "Kapalı Kasa",
    src: MEDIA.heroWide,
    alt: "Kırşehir Deveci Nakliyat evden eve, asansörlü ve şehirler arası kapalı kasa nakliye kamyonu",
  },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [readySecondSlide, setReadySecondSlide] = useState(false);

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => setReadySecondSlide(true), 1200);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return () => window.clearTimeout(preloadTimer);

    const timer = window.setInterval(() => {
      // Only cycle when hero is near top of viewport to avoid background work during footer scroll
      if (window.scrollY < 900) {
        setReadySecondSlide(true);
        setHeroSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, 5500);
    return () => {
      window.clearTimeout(preloadTimer);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="relative flex w-full flex-col justify-end overflow-hidden bg-[#0A100D] pt-20 pb-8 md:min-h-[100svh] md:pt-24 md:pb-10">
      {/* MOBILE ONLY: Exact 16:9 edge-to-edge full-fit truck showcase */}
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
              animate={{ opacity: isCurrent ? 1 : 0 }}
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

      {/* DESKTOP ONLY: Full-bleed wide-angle branded hero slides */}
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

      {/* Hero Foreground */}
      <div className="relative z-10 mx-auto mt-4 flex w-full max-w-7xl flex-col gap-5 px-4 sm:px-6 md:mt-0 md:gap-6 lg:px-8">
        <div className="max-w-4xl space-y-3.5">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/95 backdrop-blur-md">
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
          </div>

          <h1 className="text-[1.75rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] sm:text-4xl lg:text-5xl xl:text-[3.25rem]">
            <span className="block">Kırşehir&apos;den 81 ile, 81 ilden Kırşehir&apos;e</span>
            <span className="block text-[#22C55E]">
              tek çizik olmadan{" "}
              <span className="relative inline-block align-baseline">
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
                  animate={
                    reduceMotion
                      ? undefined
                      : { opacity: 1, y: 0, scale: 1, backgroundPosition: ["0% 50%", "200% 50%"] }
                  }
                  transition={{
                    opacity: { duration: 0.5, delay: 0.35 },
                    y: { type: "spring", stiffness: 300, damping: 25, delay: 0.35 },
                    scale: { type: "spring", stiffness: 300, damping: 25, delay: 0.35 },
                    backgroundPosition: { duration: 3.2, ease: "linear", repeat: Infinity, delay: 0.9 },
                  }}
                  className="inline-block bg-gradient-to-r from-[#22C55E] via-[#D9F99D] to-[#22C55E] bg-[length:200%_100%] bg-clip-text text-[1.3em] font-black leading-none tracking-[-0.03em] text-transparent"
                >
                  profesyonel
                </motion.span>
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 -bottom-1 h-[3px] origin-left rounded-full bg-gradient-to-r from-[#22C55E] to-[#86EFAC]"
                />
              </span>{" "}
              ekiple taşırız.
            </span>
          </h1>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
          </div>
        </div>

        <HeroStats />
      </div>
    </section>
  );
}
