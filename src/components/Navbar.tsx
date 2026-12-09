import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { CONTACT, MEDIA, buildWhatsAppUrl } from "../data/siteData";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV_LINKS = [
  { label: "Ana Sayfa", to: "/" },
  { label: "Hizmetler", to: "/hizmetler" },
  { label: "Bölgeler", to: "/bolgeler" },
  { label: "Çalışmalarımız", to: "/calismalarimiz" },
  { label: "İletişim", to: "/iletisim" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isDarkHeroPage = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const useDarkSurface = isDarkHeroPage && !scrolled;

  const handleNavClick = (e: React.MouseEvent, to: string) => {
    setMobileOpen(false);
    if (location.pathname === to) {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 transform-gpu">
        <div
          className={`mx-auto flex h-16 sm:h-[70px] max-w-7xl items-center justify-between rounded-full border px-4 sm:px-6 transition-colors duration-200 ${useDarkSurface
            ? "border-white/15 bg-[#0A100D]/85 md:bg-[#0A100D]/65 text-white md:backdrop-blur-xl shadow-lg shadow-black/25"
            : "border-black/10 bg-white/98 md:bg-white/95 text-[#0E1612] md:backdrop-blur-xl shadow-lg shadow-black/5"
            }`}
        >
          {/* Original Deveci Nakliyat Logo */}
          <Link
            to="/"
            onClick={(e) => handleNavClick(e, "/")}
            aria-label="Kırşehir Deveci Nakliyat Ana Sayfa"
            className="flex items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16A34A] rounded-xl cursor-pointer"
          >
            <img
              src={useDarkSurface ? MEDIA.logoDark : MEDIA.logo}
              alt="Kırşehir Deveci Nakliyat Logo"
              width={200}
              height={66}
              className="h-11 sm:h-12 w-auto object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Ana menü" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={(e) => handleNavClick(e, item.to)}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${isActive
                    ? useDarkSurface
                      ? "bg-white/15 text-white"
                      : "bg-[#0E1612] text-white"
                    : useDarkSurface
                      ? "text-white/80 hover:bg-white/10 hover:text-white"
                      : "text-[#0E1612]/75 hover:bg-black/5 hover:text-[#0E1612]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href={buildWhatsAppUrl("Merhaba Deveci Nakliyat, taşıma için fiyat teklifi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-200 active:scale-[0.98] ${useDarkSurface
                ? "border border-white/15 bg-white/10 text-white hover:bg-white/20"
                : "border border-black/10 bg-[#F6F7F4] text-[#0E1612] hover:bg-black/10"
                }`}
            >
              <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              href={CONTACT.phoneTel}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-[#16A34A] px-5 text-sm font-semibold text-white shadow-md shadow-[#16A34A]/25 transition-colors hover:bg-[#15803D]"
            >
              <Phone className="h-4 w-4" />
              <span className="font-mono tracking-tight">{CONTACT.phoneDisplay}</span>
            </motion.a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={CONTACT.phoneTel}
              aria-label="Hemen Ara"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#16A34A] px-3.5 text-xs font-semibold text-white shadow-sm"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Ara</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${useDarkSurface
                ? "border-white/20 bg-white/10 text-white"
                : "border-black/10 bg-black/5 text-[#0E1612]"
                }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-24 rounded-3xl border border-white/15 bg-[#0A100D] p-6 text-white shadow-2xl"
            >
              <nav aria-label="Mobil menü" className="flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={(e) => handleNavClick(e, item.to)}
                    className={({ isActive }) =>
                      `flex h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold transition-colors ${isActive
                        ? "bg-[#16A34A] text-white"
                        : "text-white/85 hover:bg-white/10"
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-xs opacity-60">→</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-6">
                <a
                  href={CONTACT.phoneTel}
                  className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-white text-[#0A100D] font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#16A34A]" />
                  <span className="font-mono">{CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl("Merhaba Deveci Nakliyat, taşınma için fiyat teklifi almak istiyorum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-white font-semibold"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>WhatsApp&apos;tan Fiyat Al</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
