import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Layers, Home, type LucideIcon } from "lucide-react";
import { ALL_CITIES, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

const SERVICE_TYPES = [
  "Evden Eve Nakliyat",
  "Asansörlü Taşıma",
  "Asansör Kiralama",
  "İlden İle Taşıma",
  "Ofis / İşyeri Taşıma",
];

const HOME_SIZES = ["1+1", "2+1", "3+1", "4+1 ve Üzeri", "Ofis / Parça Eşya"];

const FLOORS = [
  "Müstakil Ev",
  "Bodrum Kat",
  "Zemin / Giriş",
  ...Array.from({ length: 10 }, (_, i) => `${i + 1}. Kat`),
  "11+ Kat",
];

const FIELD =
  "flex flex-col gap-1 rounded-2xl border border-black/10 bg-[#F6F7F4] px-4 py-2.5 transition-colors focus-within:border-[#16A34A]/70 focus-within:bg-white";
const SELECT =
  "min-w-0 bg-transparent text-sm font-semibold outline-none cursor-pointer [&>option]:bg-white [&>option]:text-[#0E1612]";

function LocationField({
  id,
  label,
  icon: Icon,
  city,
  onCity,
  floor,
  onFloor,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  city: string;
  onCity: (v: string) => void;
  floor: string;
  onFloor: (v: string) => void;
}) {
  return (
    <div role="group" aria-labelledby={`${id}-label`} className={`${FIELD} sm:col-span-2 lg:col-span-3`}>
      <span
        id={`${id}-label`}
        className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0E1612]/55"
      >
        <Icon className="h-3.5 w-3.5 text-[#16A34A]" />
        {label}
      </span>
      <div className="flex items-center gap-3">
        <select
          value={city}
          onChange={(e) => onCity(e.target.value)}
          aria-label={`${label} şehir / bölge`}
          className={`${SELECT} flex-1 text-[#0E1612]`}
        >
          {ALL_CITIES.map((c) => (
            <option key={`${id}-${c}`} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="h-5 w-px shrink-0 bg-black/15" aria-hidden="true" />
        <select
          value={floor}
          onChange={(e) => onFloor(e.target.value)}
          aria-label={`${label} kaçıncı kat`}
          className={`${SELECT} w-[128px] shrink-0 ${floor ? "text-[#0E1612]" : "text-[#0E1612]/50"}`}
        >
          <option value="">Kat seçin</option>
          {FLOORS.map((f) => (
            <option key={`${id}-floor-${f}`} value={f}>
              {f}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function QuoteBar() {
  const [fromCity, setFromCity] = useState("Kırşehir");
  const [fromFloor, setFromFloor] = useState("");
  const [toCity, setToCity] = useState("Kırşehir İçi (Merkez & İlçeler)");
  const [toFloor, setToFloor] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_TYPES[0]);
  const [homeSize, setHomeSize] = useState("3+1");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const floorText = (floor: string) => floor || "kat belirtilmedi";
    const message = `Merhaba Kırşehir Deveci Nakliyat, fiyat teklifi almak istiyorum.\n• Nereden: ${fromCity} (${floorText(fromFloor)})\n• Nereye: ${toCity} (${floorText(toFloor)})\n• Hizmet: ${serviceType}\n• Eşya / Oda: ${homeSize}`;
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 400px 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-3xl border border-black/10 bg-white p-3 sm:p-4 shadow-xl shadow-black/5"
      aria-label="Hızlı taşıma fiyat teklifi çubuğu"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <LocationField
          id="from"
          label="Nereden"
          icon={MapPin}
          city={fromCity}
          onCity={setFromCity}
          floor={fromFloor}
          onFloor={setFromFloor}
        />

        <LocationField
          id="to"
          label="Nereye"
          icon={ArrowRight}
          city={toCity}
          onCity={setToCity}
          floor={toFloor}
          onFloor={setToFloor}
        />

        {/* Hizmet */}
        <label className={`${FIELD} lg:col-span-2`}>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0E1612]/55">
            <Layers className="h-3.5 w-3.5 text-[#16A34A]" />
            Hizmet Türü
          </span>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className={`${SELECT} text-[#0E1612]`}
          >
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        {/* Oda / Kapsam */}
        <label className={`${FIELD} lg:col-span-2`}>
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0E1612]/55">
            <Home className="h-3.5 w-3.5 text-[#16A34A]" />
            Kapsam
          </span>
          <select
            value={homeSize}
            onChange={(e) => setHomeSize(e.target.value)}
            className={`${SELECT} text-[#0E1612]`}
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
          className="inline-flex h-full min-h-[56px] sm:col-span-2 lg:col-span-2 items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-6 text-sm font-bold text-white shadow-lg shadow-[#16A34A]/25 transition-colors hover:bg-[#15803D] cursor-pointer whitespace-nowrap"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Anında Fiyat Al</span>
        </motion.button>
      </div>
    </motion.form>
  );
}
