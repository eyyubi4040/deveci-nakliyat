import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Phone, ShieldCheck, Wrench, PackageCheck } from "lucide-react";
import { CONTACT, SERVICES, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { SeoHead } from "../components/SeoHead";

const STANDARD_INCLUDED = [
  {
    icon: PackageCheck,
    title: "3 Kat Patpat & Streç",
    text: "Koltuk, beyaz eşya, TV ve ahşap mobilyalar önce 3 kat hava kabarcıklı patpat, ardından kalın streç filmle sarılır.",
  },
  {
    icon: Wrench,
    title: "Marangozlu Söküm & Kurulum",
    text: "Gardırop, baza, yemek masası ve konsollarınız ekibimizce sökülür, yeni adresinizde eksiksiz kurulur.",
  },
  {
    icon: ShieldCheck,
    title: "Sigortalı & Sabit Fiyat",
    text: "Taşıma öncesi net fiyat belirlenir; eşyalarınız kapalı çelik kasa araçlarımızda sigorta güvencesiyle taşınır.",
  },
];

export function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace("#", ""));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    }
  }, [location.hash]);

  return (
    <div className="bg-[#F6F7F4] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <SeoHead
        title="Hizmetlerimiz | Evden Eve, Asansörlü, Ofis & İlden İle Nakliyat — Kırşehir Deveci Nakliyat"
        description="Kırşehir Deveci Nakliyat: 3 kat patpat ambalajlı evden eve nakliyat, dış cephe mobil asansörlü taşıma, ofis taşımacılığı ve 81 ile sigortalı şehirler arası nakliye. 0541 568 00 40."
        keywords="kırşehir evden eve nakliyat, kırşehir asansörlü taşıma, kırşehir ofis nakliyat, kırşehir ilden ile nakliyat, 3 kat patpat ambalaj"
        path="/hizmetler"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
            HİZMETLERİMİZ
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0E1612] sm:text-6xl">
            Sadece uzman olduğumuz dört alanda taşıyoruz.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70 sm:text-lg">
            Kırşehir merkezli olarak evden eve, ilden ile, dış cephe asansörlü ve ofis
            taşımacılığında temiz, planlı ve hasarsız hizmet sunuyoruz.
          </p>
        </div>

        {/* Quick Anchor Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-black/15 bg-white px-4 text-sm font-semibold text-[#0E1612] transition-colors hover:border-[#16A34A] hover:bg-[#0A100D] hover:text-white"
            >
              <span className="font-mono text-xs text-[#16A34A]">{s.number}</span>
              <span>{s.shortTitle}</span>
            </a>
          ))}
        </div>

        {/* Services Editorial Bands — Exact Natural Photo Aspect Ratios (Zero Cropping!) */}
        <div className="mt-14 space-y-10">
          {SERVICES.map((service, idx) => {
            const isLandscape = service.imageOrientation === "landscape";
            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm"
              >
                {isLandscape ? (
                  <>
                    {/* Exact 16:9 Uncropped Full-Truck Showcase */}
                    <div className="w-full overflow-hidden bg-[#0A100D]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading={idx === 0 ? undefined : "lazy"}
                        fetchPriority={idx === 0 ? "high" : undefined}
                        className="mx-auto block aspect-[16/9] max-h-[540px] w-full object-contain bg-[#0A100D]"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-7 space-y-4">
                        <span className="font-mono text-xs font-semibold tracking-widest text-[#15803D]">
                          HİZMET {service.number} • {service.badge.toUpperCase()}
                        </span>
                        <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612] sm:text-4xl">
                          {service.title}
                        </h2>
                        <p className="text-lg font-bold text-[#0E1612]/90">{service.tagline}</p>
                        <p className="text-sm leading-relaxed text-[#0E1612]/75 sm:text-base">
                          {service.description}
                        </p>
                      </div>

                      <div className="lg:col-span-5 space-y-6 rounded-2xl bg-[#F6F7F4] p-6">
                        <ul className="space-y-3">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#0E1612]"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2.5 pt-2">
                          <a
                            href={buildWhatsAppUrl(
                              `Merhaba Deveci Nakliyat, ${service.title} hizmeti için fiyat teklifi almak istiyorum.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                          >
                            <WhatsAppIcon className="h-[18px] w-[18px]" />
                            <span>WhatsApp Teklif</span>
                          </a>
                          <a
                            href={CONTACT.phoneTel}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-4 text-sm font-bold text-[#0E1612] hover:bg-black/5"
                          >
                            <Phone className="h-4 w-4 text-[#16A34A]" />
                            <span>Ara</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Exact 3:4 Portrait Layout for Vertical Packing Photos (Zero Clipping!) */
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="flex items-center justify-center bg-[#0A100D] lg:col-span-5">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading={idx === 0 ? undefined : "lazy"}
                        fetchPriority={idx === 0 ? "high" : undefined}
                        className="aspect-[3/4] max-h-[540px] w-full object-contain bg-[#0A100D]"
                      />
                    </div>
                    <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:col-span-7">
                      <div className="space-y-4">
                        <span className="font-mono text-xs font-semibold tracking-widest text-[#15803D]">
                          HİZMET {service.number} • {service.badge.toUpperCase()}
                        </span>
                        <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612] sm:text-4xl">
                          {service.title}
                        </h2>
                        <p className="text-lg font-bold text-[#0E1612]/90">{service.tagline}</p>
                        <p className="text-sm leading-relaxed text-[#0E1612]/75 sm:text-base">
                          {service.description}
                        </p>
                      </div>

                      <div className="space-y-6 rounded-2xl bg-[#F6F7F4] p-6">
                        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#0E1612]"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2.5 pt-1">
                          <a
                            href={buildWhatsAppUrl(
                              `Merhaba Deveci Nakliyat, ${service.title} hizmeti için fiyat teklifi almak istiyorum.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
                          >
                            <WhatsAppIcon className="h-[18px] w-[18px]" />
                            <span>WhatsApp Teklif</span>
                          </a>
                          <a
                            href={CONTACT.phoneTel}
                            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-black/15 bg-white px-5 text-sm font-bold text-[#0E1612] hover:bg-black/5"
                          >
                            <Phone className="h-4 w-4 text-[#16A34A]" />
                            <span>Ara</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Standard Included Band */}
        <div className="mt-16 rounded-[2rem] bg-[#0A100D] p-8 text-white sm:p-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#22C55E]">
            HER TAŞIMADA STANDART
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
            Ayrı ayrı ücret istemiyoruz, hepsi işimizin parçası.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STANDARD_INCLUDED.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
                >
                  <Icon className="h-6 w-6 text-[#22C55E]" />
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
