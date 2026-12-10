import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { ALL_CITIES, CONTACT, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "../components/WhatsAppIcon";
import { InstagramIcon } from "../components/InstagramIcon";
import { SeoHead } from "../components/SeoHead";

const SERVICE_OPTIONS = [
  "Evden Eve Nakliyat",
  "İlden İle Taşımacılık",
  "Asansörlü Taşımacılık",
  "Asansör Kiralama",
  "Ofis & İşyeri Taşımacılığı",
];

const ROOM_OPTIONS = ["1+1", "2+1", "3+1", "4+1 ve Üzeri", "Ofis / İşyeri", "Parça Eşya"];

export function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [fromCity, setFromCity] = useState("Kırşehir");
  const [toCity, setToCity] = useState("Kırşehir İçi (Merkez & İlçeler)");
  const [serviceType, setServiceType] = useState(SERVICE_OPTIONS[0]);
  const [roomCount, setRoomCount] = useState("3+1");
  const [floorInfo, setFloorInfo] = useState("");
  const [needElevator, setNeedElevator] = useState("Evet, asansörlü olsun");
  const [note, setNote] = useState("");

  // Sync aria-invalid after blur/submit per accessible post-interaction validation
  const syncFieldAria = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const isInvalid = !el.validity.valid;
    el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
    const errId = el.dataset.error;
    if (errId) {
      if (isInvalid) {
        el.setAttribute("aria-describedby", errId);
        const errNode = document.getElementById(errId);
        if (errNode?.textContent) {
          setLiveAnnouncement(errNode.textContent.trim());
        }
      } else {
        el.removeAttribute("aria-describedby");
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      if (firstInvalid) {
        firstInvalid.focus();
        if (
          firstInvalid instanceof HTMLInputElement ||
          firstInvalid instanceof HTMLSelectElement ||
          firstInvalid instanceof HTMLTextAreaElement
        ) {
          syncFieldAria(firstInvalid);
        }
      }
      return;
    }

    const lines = [
      "Merhaba Kırşehir Deveci Nakliyat, web sitenizden fiyat teklifi talep ediyorum:",
      `• Ad Soyad: ${fullName}`,
      `• Telefon: ${phone}`,
      `• Nereden: ${fromCity}`,
      `• Nereye: ${toCity}`,
      `• Hizmet: ${serviceType}`,
      `• Oda / Kapsam: ${roomCount}`,
      `• Dış Cephe Asansör: ${needElevator}`,
      floorInfo ? `• Kat Bilgisi: ${floorInfo}` : null,
      note ? `• Not: ${note}` : null,
    ].filter(Boolean);

    setSubmitted(true);
    setLiveAnnouncement("Bilgileriniz WhatsApp teklif mesajına aktarıldı.");
    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#F6F7F4] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <SeoHead
        title="İletişim & Ücretsiz Fiyat Teklifi | Kırşehir Deveci Nakliyat — 0541 568 00 40"
        description="Kırşehir Bağbaşı merkezli Deveci Nakliyat'tan dakikalar içinde sabit fiyat teklifi alın. Telefon: 0541 568 00 40 — 7/24 WhatsApp hızlı teklif hattı."
        keywords="kırşehir deveci nakliyat telefon, kırşehir nakliyat fiyat teklifi, bağbaşı kırşehir nakliyat, 0541 568 00 40"
        path="/iletisim"
      />
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
            ÜCRETSİZ FİYAT TEKLİFİ & İLETİŞİM
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0E1612] sm:text-6xl">
            Dakikalar içinde net, sabit fiyat alın.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70 sm:text-lg">
            Aşağıdaki kısa bilgileri doldurun, tek tıkla WhatsApp üzerinden ekibimize iletin ya da
            doğrudan telefonla arayın.
          </p>
        </div>

        {/* Direct Contact Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={CONTACT.phoneTel}
            className="flex items-center gap-4 rounded-3xl border border-black/10 bg-[#0A100D] p-6 text-white transition-transform hover:-translate-y-0.5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A] text-white">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-white/60">7/24 Direkt Telefon</p>
              <p className="font-mono text-lg font-bold text-white">{CONTACT.phoneDisplay}</p>
            </div>
          </a>

          <a
            href={buildWhatsAppUrl("Merhaba Deveci Nakliyat, taşınma için fiyat teklifi alabilir miyim?")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl border border-black/10 bg-white p-6 transition-transform hover:-translate-y-0.5 hover:border-[#16A34A]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#15803D]">
              <WhatsAppIcon className="h-6 w-6 text-[#25D366]" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#0E1612]/55">WhatsApp Hızlı Hat</p>
              <p className="text-base font-extrabold text-[#0E1612]">Fotoğraf At, Fiyat Al</p>
            </div>
          </a>

          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl border border-black/10 bg-white p-6 transition-transform hover:-translate-y-0.5 hover:border-[#E1306C]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E1306C]/10 text-[#E1306C]">
              <InstagramIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#0E1612]/55">Instagram</p>
              <p className="text-base font-extrabold text-[#0E1612]">{CONTACT.instagramHandle}</p>
            </div>
          </a>

          <a
            href={CONTACT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-3xl border border-black/10 bg-white p-6 transition-transform hover:-translate-y-0.5 hover:border-[#16A34A]"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-black/5 text-[#0E1612]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#0E1612]/55">Adres (Haritada Aç)</p>
              <p className="text-xs font-bold leading-snug text-[#0E1612]">{CONTACT.address}</p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-[#15803D]">
                <Clock className="h-3 w-3" /> {CONTACT.workingHours}
              </p>
            </div>
          </a>
        </div>

        {/* Interactive Quote Form */}
        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-[2rem] border border-black/10 bg-white p-6 sm:p-10 shadow-sm"
        >
          <div className="flex flex-col gap-2 border-b border-black/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0E1612]">
                Hızlı Taşıma Teklif Formu
              </h2>
              <p className="text-sm text-[#0E1612]/65">
                Formu gönderdiğinizde bilgileriniz düzenli şekilde WhatsApp hattımıza aktarılır.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#16A34A]/10 px-3.5 py-1.5 text-xs font-bold text-[#15803D]">
              <CheckCircle2 className="h-4 w-4" />
              Ücretsiz Keşif & Fiyatlandırma
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="full-name" className="text-sm font-bold text-[#0E1612]">
                Adınız Soyadınız *
              </label>
              <input
                id="full-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                aria-invalid="false"
                data-error="full-name-error"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={(e) => syncFieldAria(e.target)}
                placeholder="Örn: Mehmet Kaya"
                className="field-input h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none transition-colors focus:border-[#16A34A] focus:bg-white"
              />
              <div
                id="full-name-error"
                className="field-error items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Lütfen adınızı ve soyadınızı yazınız.</span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="phone-input" className="text-sm font-bold text-[#0E1612]">
                Telefon Numaranız *
              </label>
              <span className="text-xs text-[#0E1612]/55">Örnek: 05XX XXX XX XX</span>
              <input
                id="phone-input"
                name="tel"
                type="tel"
                required
                autoComplete="tel"
                pattern="[0-9\s\+\-\(\)]{10,16}"
                aria-invalid="false"
                data-error="phone-error"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onBlur={(e) => syncFieldAria(e.target)}
                placeholder="05XX XXX XX XX"
                className="field-input h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none transition-colors focus:border-[#16A34A] focus:bg-white"
              />
              <div
                id="phone-error"
                className="field-error items-center gap-1.5 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Lütfen geçerli bir telefon numarası giriniz (en az 10 rakam).</span>
              </div>
            </div>

            {/* From City */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="from-city" className="text-sm font-bold text-[#0E1612]">
                Nereden Taşınacak?
              </label>
              <select
                id="from-city"
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                className="h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              >
                {ALL_CITIES.map((city) => (
                  <option key={`c-from-${city}`} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* To City */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="to-city" className="text-sm font-bold text-[#0E1612]">
                Nereye Taşınacak?
              </label>
              <select
                id="to-city"
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                className="h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              >
                {ALL_CITIES.map((city) => (
                  <option key={`c-to-${city}`} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Service Type */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="service-type" className="text-sm font-bold text-[#0E1612]">
                Hizmet Türü
              </label>
              <select
                id="service-type"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Room Size */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="room-count" className="text-sm font-bold text-[#0E1612]">
                Ev / Ofis Büyüklüğü
              </label>
              <select
                id="room-count"
                value={roomCount}
                onChange={(e) => setRoomCount(e.target.value)}
                className="h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              >
                {ROOM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Floor Info */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="floor-info" className="text-sm font-bold text-[#0E1612]">
                Kat Bilgileri (İsteğe Bağlı)
              </label>
              <input
                id="floor-info"
                type="text"
                value={floorInfo}
                onChange={(e) => setFloorInfo(e.target.value)}
                placeholder="Örn: 5. kattan 3. kata"
                className="h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              />
            </div>

            {/* Elevator */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="elevator-opt" className="text-sm font-bold text-[#0E1612]">
                Dış Cephe Asansör İhtiyacı
              </label>
              <select
                id="elevator-opt"
                value={needElevator}
                onChange={(e) => setNeedElevator(e.target.value)}
                className="h-12 rounded-xl border border-black/15 bg-[#F6F7F4] px-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              >
                <option value="Evet, asansörlü olsun">Evet, dış cephe asansörü istiyorum</option>
                <option value="Emin değilim, görüşelim">Emin değilim, birlikte karar verelim</option>
                <option value="Hayır, gerek yok">Hayır, zemin/giriş kat</option>
              </select>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label htmlFor="move-note" className="text-sm font-bold text-[#0E1612]">
                Taşınma Tarihi veya Ek Notunuz (İsteğe Bağlı)
              </label>
              <textarea
                id="move-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Örn: Önümüzdeki hafta cumartesi taşınmayı planlıyoruz..."
                className="rounded-xl border border-black/15 bg-[#F6F7F4] p-4 text-sm font-medium text-[#0E1612] outline-none focus:border-[#16A34A] focus:bg-white"
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#0E1612]/60">
              Hiçbir bağlayıcılığı yoktur • Ön ödeme gerekmez • Net sabit fiyat verilir
            </p>
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-8 text-base font-bold text-white shadow-lg shadow-[#16A34A]/25 transition-colors hover:bg-[#15803D] cursor-pointer"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>WhatsApp ile Fiyat İste</span>
            </motion.button>
          </div>

          {submitted && (
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-sm font-semibold text-[#15803D]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>
                Teklif mesajınız hazırlandı ve WhatsApp açıldı. Açılmadıysa doğrudan{" "}
                <a href={CONTACT.phoneTel} className="underline font-mono">
                  {CONTACT.phoneDisplay}
                </a>{" "}
                numarasından bize ulaşabilirsiniz.
              </span>
            </div>
          )}
        </motion.form>
      </div>
    </div>
  );
}
