import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Layers, Home } from "lucide-react";
import { ALL_CITIES, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

const SERVICE_TYPES = [
  "Evden Eve Nakliyat",
  "Asansörlü Taşıma",
  "İlden İle Taşıma",
  "Ofis / İşyeri Taşıma",
];

const HOME_SIZES = ["1+1", "2+1", "3+1", "4+1 ve Üzeri", "Ofis / Parça Eşya"];

export function QuoteBar() {
  const [fromCity, setFromCity] = useState("Kırşehir");
  const [toCity, setToCity] = useState("Kırşehir İçi (Merkez & İlçeler)");
  const [serviceType, setServiceType] = useState(SERVICE_TYPES[0]);
  const [homeSize, setHomeSize] = useState("3+1");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Merhaba Kırşehir Deveci Nakliyat, fiyat teklifi almak istiyorum.\n• Nereden: ${fromCity}\n• Nereye: ${toCity}\n• Hizmet: ${serviceType}\n• Eşya / Oda: ${homeSize}`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-3xl border border-white/15 bg-[#0A100D]/80 p-3 sm:p-4 backdrop-blur-2xl shadow-2xl shadow-black/50"
      aria-label="Hızlı taşıma fiyat teklifi çubuğu"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_0.85fr_auto] lg:items-center">
        {/* Nereden */}
        <label className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-colors focus-within:border-[#22C55E]/70 focus-within:bg-white/[0.08]">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/55">
            <MapPin className="h-3.5 w-3.5 text-[#22C55E]" />
            Nereden
          </span>
          <select
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
            className="bg-transparent text-sm font-semibold text-white outline-none cursor-pointer [&>option]:bg-[#0E1612] [&>option]:text-white"
          >
            {ALL_CITIES.map((city) => (
              <option key={`from-${city}`} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        {/* Nereye */}
        <label className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-colors focus-within:border-[#22C55E]/70 focus-within:bg-white/[0.08]">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/55">
            <ArrowRight className="h-3.5 w-3.5 text-[#22C55E]" />
            Nereye
          </span>
          <select
            value={toCity}
            onChange={(e) => setToCity(e.target.value)}
            className="bg-transparent text-sm font-semibold text-white outline-none cursor-pointer [&>option]:bg-[#0E1612] [&>option]:text-white"
          >
            {ALL_CITIES.map((city) => (
              <option key={`to-${city}`} value={city}>
                {city}
              </option>
            ))}
          </select>
        </label>

        {/* Hizmet */}
        <label className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-colors focus-within:border-[#22C55E]/70 focus-within:bg-white/[0.08]">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/55">
            <Layers className="h-3.5 w-3.5 text-[#22C55E]" />
            Hizmet Türü
          </span>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="bg-transparent text-sm font-semibold text-white outline-none cursor-pointer [&>option]:bg-[#0E1612] [&>option]:text-white"
          >
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        {/* Oda / Kapsam */}
        <label className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-colors focus-within:border-[#22C55E]/70 focus-within:bg-white/[0.08]">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/55">
            <Home className="h-3.5 w-3.5 text-[#22C55E]" />
            Kapsam
          </span>
          <select
            value={homeSize}
            onChange={(e) => setHomeSize(e.target.value)}
            className="bg-transparent text-sm font-semibold text-white outline-none cursor-pointer [&>option]:bg-[#0E1612] [&>option]:text-white"
          >
            {HOME_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        {/* Submit CTA */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="inline-flex h-14 lg:h-full min-h-[56px] items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 text-sm font-bold text-white shadow-lg shadow-[#16A34A]/30 transition-colors hover:bg-[#15803D] cursor-pointer whitespace-nowrap"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Anında Fiyat Al</span>
        </motion.button>
      </div>
    </motion.form>
  );
}
