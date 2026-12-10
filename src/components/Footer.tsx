import { Link, useLocation } from "react-router-dom";
import { Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { CONTACT, MEDIA, buildWhatsAppUrl } from "../data/siteData";
import { KIRSEHIR_DISTRICTS, SURROUNDING_PROVINCES } from "../data/regionsData";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";

export function Footer() {
  const location = useLocation();

  const handleHomeLink = (e: React.MouseEvent) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  };

  return (
    <>
      <footer className="relative overflow-hidden bg-[#0A100D] text-white pt-20 pb-28 md:pb-12 border-t border-white/10">
        {/* Subtle emerald ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 hidden h-64 w-[480px] -translate-x-1/2 rounded-full bg-[#16A34A]/12 blur-3xl md:block"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Giant Direct Call Headline */}
          <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#22C55E]">
                KIRŞEHİR MERKEZ • 81 İLE SİGORTALI TAŞIMA
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Taşınmaya hazır mısınız?
              </h2>
              <p className="mt-3 max-w-xl text-base text-white/65">
                Evinizi veya ofisinizi çiziksiz, sabit fiyatla ve söz verdiğimiz saatte taşıyalım.
                Ücretsiz fiyat bilgisi için hemen arayın ya da WhatsApp'tan yazın.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={CONTACT.phoneTel}
                className="group inline-flex h-14 items-center justify-center gap-3 rounded-2xl bg-white px-7 text-lg font-extrabold text-[#0A100D] shadow-xl transition-transform hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <Phone className="h-5 w-5 text-[#16A34A]" />
                <span className="font-mono tracking-tight">{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl("Merhaba Deveci Nakliyat, taşınma için fiyat teklifi almak istiyorum.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-[#16A34A] px-7 text-base font-bold text-white shadow-lg shadow-[#16A34A]/25 transition-all hover:-translate-y-0.5 hover:bg-[#15803D] active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>WhatsApp Teklif</span>
              </a>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 gap-10 py-12 md:grid-cols-12">
            <div className="md:col-span-5 space-y-5">
              <Link
                to="/"
                onClick={handleHomeLink}
                aria-label="Kırşehir Deveci Nakliyat Ana Sayfa"
                className="inline-block"
              >
                <img
                  src={MEDIA.logoDark}
                  alt="Kırşehir Deveci Nakliyat"
                  loading="lazy"
                  width={216}
                  height={72}
                  className="h-14 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)]"
                />
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-white/65">
                Kırşehir merkezli kendi özmal kapalı kasa araçlarımız ve deneyimli ekibimizle evden
                eve, asansörlü, ofis ve ilden ile taşımacılık hizmeti sunuyoruz.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-mono text-white/80">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                <span>KIRŞEHİR ÖZMAL FİLO • {CONTACT.plate}</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/45">
                Hizmetlerimiz
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <Link to="/hizmetler#evden-eve" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                    Evden Eve Nakliyat <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                </li>
                <li>
                  <Link to="/hizmetler#ilden-ile" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                    İlden İle Taşımacılık <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                </li>
                <li>
                  <Link to="/hizmetler#asansorlu" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                    Asansörlü Taşımacılık <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                </li>
                <li>
                  <Link to="/hizmetler#ofis-tasima" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                    Ofis & İşyeri Taşımacılığı <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/45">
                İletişim Bilgileri
              </h3>
              <div className="space-y-3 text-sm text-white/75">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                  <a
                    href={CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT.address}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                  <span>{CONTACT.workingHours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                  <a href={CONTACT.phoneTel} className="font-mono font-semibold text-white hover:text-[#22C55E]">
                    {CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]" />
                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white hover:text-[#22C55E] transition-colors"
                  >
                    {CONTACT.instagramHandle}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Clean Regional SEO Links Bar (Kırşehir İlçeleri & Çevre İller) */}
          <div className="border-t border-white/10 py-6">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#22C55E]">
                  Kırşehir İlçeleri:
                </span>
                {KIRSEHIR_DISTRICTS.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/bolgeler/${r.slug}`}
                    className="text-white/60 transition-colors hover:text-white"
                  >
                    {r.name} Nakliyat
                  </Link>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#22C55E]">
                  Çevre İller:
                </span>
                {SURROUNDING_PROVINCES.map((r) => (
                  <Link
                    key={r.slug}
                    to={`/bolgeler/${r.slug}`}
                    className="text-white/60 transition-colors hover:text-white"
                  >
                    {r.name} – Kırşehir Nakliyat
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <p>© {new Date().getFullYear()} Kırşehir Deveci Nakliyat. Tüm hakları saklıdır.</p>
              <div className="flex items-center gap-5">
                <Link
                  to="/"
                  onClick={handleHomeLink}
                  className="hover:text-white transition-colors"
                >
                  Ana Sayfa
                </Link>
                <Link to="/hizmetler" className="hover:text-white transition-colors">Hizmetler</Link>
                <Link to="/calismalarimiz" className="hover:text-white transition-colors">Çalışmalarımız</Link>
                <Link to="/iletisim" className="hover:text-white transition-colors">İletişim</Link>
              </div>
            </div>

            <a
              href="https://kirsehirwebdesign.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Kırşehir Web Design — Web Tasarım & Dijital Çözümler"
              aria-label="Tasarım ve Yazılım: Kırşehir Web Design"
              className="group inline-flex self-start md:self-auto items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 transition-all hover:border-violet-400/40 hover:bg-white/[0.08]"
            >
              <span className="font-mono text-[10px] font-medium tracking-wider text-white/55 uppercase group-hover:text-white/85">
                Tasarım
              </span>
              <img
                src={MEDIA.kwdLogo}
                alt="Kırşehir Web Design"
                height={24}
                loading="lazy"
                decoding="async"
                className="h-6 w-auto object-contain opacity-95 transition-opacity group-hover:opacity-100"
              />
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar (always 1 tap away on phones) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0A100D] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transform-gpu md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={CONTACT.phoneTel}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white text-sm font-bold text-[#0A100D]"
          >
            <Phone className="h-4 w-4 text-[#16A34A]" />
            <span>Hemen Ara</span>
          </a>
          <a
            href={buildWhatsAppUrl("Merhaba Deveci Nakliyat, taşınma için fiyat teklifi alabilir miyim?")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#16A34A] text-sm font-bold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>WhatsApp Fiyat</span>
          </a>
        </div>
      </div>
    </>
  );
}
