import { useEffect, useRef } from "react";
import { animate, motion, useInView } from "framer-motion";
import { Award, MapPin, PackageCheck, Truck, type LucideIcon } from "lucide-react";
import { HERO_STATS } from "../data/siteData";

const ICONS: Record<(typeof HERO_STATS)[number]["id"], LucideIcon> = {
  moves: Truck,
  years: Award,
  cities: MapPin,
  packing: PackageCheck,
};

function formatValue(value: number, decimals: number) {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function CountUp({ to, decimals, delay }: { to: number; decimals: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-24px" });

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = formatValue(to, decimals);
      return;
    }
    const controls = animate(0, to, {
      duration: 2,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = formatValue(v, decimals);
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {formatValue(0, decimals)}
    </span>
  );
}

export function HeroStats() {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
      className="grid w-full grid-cols-2 overflow-hidden rounded-3xl border border-white/15 bg-[#0A100D]/90 shadow-2xl shadow-black/50 md:bg-[#0A100D]/75 md:backdrop-blur-2xl lg:grid-cols-4"
      aria-label="Kırşehir Deveci Nakliyat rakamlarla"
    >
      {HERO_STATS.map((stat, idx) => {
        const Icon = ICONS[stat.id];
        return (
          <motion.div
            key={stat.id}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
            }}
            className={`relative flex items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6 sm:py-6 ${
              idx % 2 === 1 ? "border-l border-white/10" : ""
            } ${idx > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${
              idx === 2 ? "lg:border-l" : ""
            }`}
          >
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#22C55E]/25 bg-[#22C55E]/10 sm:flex">
              <Icon className="h-6 w-6 text-[#22C55E]" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-2xl font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl">
                <CountUp to={stat.value} decimals={stat.decimals} delay={0.3 + idx * 0.12} />
                {stat.suffix && (
                  <span className="ml-0.5 text-[#22C55E]">{stat.suffix}</span>
                )}
              </p>
              <p className="mt-1 text-xs font-medium leading-snug text-white/65 sm:text-sm">
                {stat.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
