import { useState } from "react";
import { motion } from "framer-motion";
import { Film, Truck, PackageCheck, Expand, ArrowUpFromLine } from "lucide-react";
import { GALLERY_PHOTOS, VIDEO_REELS } from "../data/siteData";
import { useIdlePrefetch } from "../lib/useIdlePrefetch";
import { VideoReelCard } from "../components/VideoReelCard";
import { LightboxDialog, type LightboxMedia } from "../components/LightboxDialog";
import { SeoHead } from "../components/SeoHead";

type FilterType = "tumu" | "videolar" | "arac" | "asansor" | "paketleme";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "tumu", label: "Tümü" },
  { id: "videolar", label: "Saha Videoları" },
  { id: "arac", label: "Araç Filomuz" },
  { id: "asansor", label: "Asansörlü Araç" },
  { id: "paketleme", label: "Paketleme & İstifleme" },
];

export function WorkPage() {
  const [filter, setFilter] = useState<FilterType>("tumu");
  useIdlePrefetch([...GALLERY_PHOTOS.map((p) => p.src), ...VIDEO_REELS.map((r) => r.poster)]);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);

  const showVideos = filter === "tumu" || filter === "videolar";
  const showFleet = filter === "tumu" || filter === "arac";
  const showLift = filter === "tumu" || filter === "asansor";
  const showPacking = filter === "tumu" || filter === "paketleme";

  const fleetPhotos = GALLERY_PHOTOS.filter((p) => p.category === "arac");
  const liftPhotos = GALLERY_PHOTOS.filter((p) => p.category === "asansor");
  const packingPhotos = GALLERY_PHOTOS.filter((p) => p.category === "paketleme");

  return (
    <div className="bg-[#F6F7F4] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <SeoHead
        title="Çalışmalarımız | Gerçek Paketleme Fotoğrafları & Saha Videoları — Kırşehir Deveci Nakliyat"
        description="Kırşehir Deveci Nakliyat gerçek 3 kat patpat paketleme videoları, kapalı kasa araç içi istifleme ve 40 ACV 697 özmal filo çalışmalarımız."
        keywords="kırşehir deveci nakliyat çalışmaları, evden eve paketleme videoları, kırşehir nakliye araçları, 40 acv 697"
        path="/calismalarimiz"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-black/10 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
              ÇALIŞMALARIMIZ
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0E1612] sm:text-5xl">
              Gerçek araçlarımız, gerçek ambalaj kalitemiz.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70">
              Kırşehir ve şehirler arası taşımalarımızdan çekilen kendi fotoğraf ve videolarımızı
              düzenli kategoriler altında inceleyebilirsiniz.
            </p>
          </div>

          {/* Filter Pills — Always single horizontal row */}
          <div
            role="tablist"
            aria-label="Galeri filtresi"
            className="flex shrink-0 flex-nowrap items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`h-10 shrink-0 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0A100D] text-white"
                      : "border border-black/15 bg-white text-[#0E1612]/75 hover:border-black/35 hover:text-[#0E1612]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Saha Videoları — Aligned 3-column grid */}
        {showVideos && (
          <section className="mt-14">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-base font-extrabold text-[#0E1612]">
                <Film className="h-5 w-5 text-[#16A34A]" />
                <span>Saha Videoları</span>
              </div>
              <span className="font-mono text-xs text-[#0E1612]/50">
                {VIDEO_REELS.length} VİDEO
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VIDEO_REELS.map((reel) => (
                <VideoReelCard
                  key={reel.id}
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
              ))}
            </div>
          </section>
        )}

        {/* 2. Araç Filomuz — Aligned 2x2 16:9 landscape grid */}
        {showFleet && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-base font-extrabold text-[#0E1612]">
                <Truck className="h-5 w-5 text-[#16A34A]" />
                <span>Araç Filomuz</span>
              </div>
              <span className="font-mono text-xs text-[#0E1612]/50">
                {fleetPhotos.length} GÖRSEL
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {fleetPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                  transition={{ duration: 0.4, delay: (idx % 2) * 0.06 }}
                  onClick={() =>
                    setLightboxMedia({
                      type: "image",
                      src: photo.src,
                      title: photo.title,
                      caption: photo.caption,
                    })
                  }
                  className="group flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A100D]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                        {photo.categoryLabel}
                      </span>
                      <h2 className="mt-1 text-lg font-extrabold text-[#0E1612]">{photo.title}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0E1612]/65">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        )}

        {/* 2b. Asansörlü Araçlarımız — real exterior lift trucks (3:4 portrait) */}
        {showLift && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-base font-extrabold text-[#0E1612]">
                <ArrowUpFromLine className="h-5 w-5 text-[#16A34A]" />
                <span>Asansörlü Araçlarımız</span>
              </div>
              <span className="font-mono text-xs text-[#0E1612]/50">
                {liftPhotos.length} FOTOĞRAF
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {liftPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                  onClick={() =>
                    setLightboxMedia({
                      type: "image",
                      src: photo.src,
                      title: photo.title,
                      caption: photo.caption,
                    })
                  }
                  className="group flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A100D]">
                    <img
                      src={photo.src}
                      alt={`${photo.title} — Kırşehir Deveci Nakliyat`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                      {photo.categoryLabel}
                    </span>
                    <h2 className="mt-1 text-base font-extrabold text-[#0E1612]">{photo.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0E1612]/65">{photo.caption}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        )}

        {/* 3. Paketleme & İstifleme — Aligned 3x2 uniform 3:4 portrait grid */}
        {showPacking && (
          <section className="mt-16">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-base font-extrabold text-[#0E1612]">
                <PackageCheck className="h-5 w-5 text-[#16A34A]" />
                <span>Paketleme & Araç İçi İstifleme</span>
              </div>
              <span className="font-mono text-xs text-[#0E1612]/50">
                {packingPhotos.length} FOTOĞRAF
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {packingPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px 400px 0px" }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                  onClick={() =>
                    setLightboxMedia({
                      type: "image",
                      src: photo.src,
                      title: photo.title,
                      caption: photo.caption,
                    })
                  }
                  className="group flex flex-col overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A100D]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        photo.fit === "contain" ? "object-contain p-2" : "object-cover"
                      }`}
                    />
                    <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                      {photo.categoryLabel}
                    </span>
                    <h2 className="mt-1 text-base font-extrabold text-[#0E1612]">{photo.title}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0E1612]/65">
                      {photo.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        )}
      </div>

      <LightboxDialog media={lightboxMedia} onClose={() => setLightboxMedia(null)} />
    </div>
  );
}
