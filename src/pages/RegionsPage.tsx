import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Phone, Truck, Clock } from "lucide-react";
import { CONTACT, buildWhatsAppUrl } from "../data/siteData";
import { KIRSEHIR_DISTRICTS, SURROUNDING_PROVINCES } from "../data/regionsData";
import { SeoHead } from "../components/SeoHead";
import { WhatsAppIcon } from "../components/WhatsAppIcon";

export function RegionsPage() {
  return (
    <div className="bg-[#F6F7F4] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <SeoHead
        title="Hizmet Bölgelerimiz | Kırşehir İlçeleri & Çevre İller Evden Eve Nakliyat — Deveci Nakliyat"
        description="Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe, Akçakent ile Nevşehir, Aksaray, Kırıkkale, Yozgat, Kayseri, Ankara, Konya, Niğde ve Çorum evden eve asansörlü nakliyat."
        keywords="kırşehir nakliyat bölgeleri, kaman nakliyat, mucur nakliyat, çiçekdağı nakliyat, akpınar nakliyat, boztepe nakliyat, akçakent nakliyat, nevşehir kırşehir nakliyat, ankara kırşehir nakliyat, aksaray kırşehir nakliyat"
        path="/bolgeler"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
              HİZMET BÖLGELERİMİZ
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0E1612] sm:text-5xl">
              Kırşehir&apos;in tüm ilçeleri, komşu iller ve 81 ile sigortalı taşıma.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70">
              Bağbaşı merkezli kendi özmal araçlarımızla Kırşehir&apos;in 6 ilçesine, çevre yakın
              il ve ilçelere aynı gün içinde dış cephe asansörlü ve 3 kat patpat ambalajlı nakliyat
              hizmeti sunuyoruz.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={CONTACT.phoneTel}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0A100D] px-5 text-sm font-bold text-white transition-colors hover:bg-[#16A34A]"
            >
              <Phone className="h-4 w-4 text-[#22C55E]" />
              <span className="font-mono">{CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl("Merhaba Deveci Nakliyat, bölgem için fiyat teklifi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#16A34A] px-5 text-sm font-bold text-white transition-colors hover:bg-[#15803D]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              <span>WhatsApp Teklif</span>
            </a>
          </div>
        </div>

        {/* 1. Kırşehir Merkez & İlçeleri */}
        <section className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-5 w-5 text-[#16A34A]" />
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612]">
                Kırşehir Merkez &amp; Tüm İlçeler
              </h2>
            </div>
            <span className="font-mono text-xs text-[#0E1612]/50">
              {KIRSEHIR_DISTRICTS.length} BÖLGE
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {KIRSEHIR_DISTRICTS.map((region, idx) => (
              <motion.div
                key={region.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
              >
                <Link
                  to={`/bolgeler/${region.slug}`}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A34A] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#15803D]">
                        {region.distanceFromKirsehir}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#0E1612]/60 transition-colors group-hover:border-[#16A34A] group-hover:bg-[#16A34A] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#0E1612] group-hover:text-[#15803D]">
                      {region.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0E1612]/70">
                      {region.intro}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-medium text-[#0E1612]/60">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#16A34A]" />
                      {region.deliveryTime}
                    </span>
                    <span className="font-bold text-[#15803D]">Detay &amp; Fiyat →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 2. Çevre Yakın İller & İlçeleri */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Truck className="h-5 w-5 text-[#16A34A]" />
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612]">
                Çevre Yakın İller, Komşu İlçeler &amp; Büyükşehirler
              </h2>
            </div>
            <span className="font-mono text-xs text-[#0E1612]/50">
              {SURROUNDING_PROVINCES.length} GÜZERGÂH
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SURROUNDING_PROVINCES.map((region, idx) => (
              <motion.div
                key={region.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
              >
                <Link
                  to={`/bolgeler/${region.slug}`}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16A34A] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A100D] px-3 py-1 font-mono text-[11px] font-bold text-white">
                        Kırşehir ↔ {region.name} • {region.distanceFromKirsehir}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#0E1612]/60 transition-colors group-hover:border-[#16A34A] group-hover:bg-[#16A34A] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#0E1612] group-hover:text-[#15803D]">
                      {region.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0E1612]/70">
                      {region.intro}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {region.coveredAreas.slice(0, 4).map((area) => (
                        <span
                          key={area}
                          className="rounded-full bg-[#F6F7F4] px-2.5 py-1 text-[11px] font-medium text-[#0E1612]/70"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-medium text-[#0E1612]/60">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#16A34A]" />
                      {region.deliveryTime}
                    </span>
                    <span className="font-bold text-[#15803D]">Güzergâh Detayı →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
