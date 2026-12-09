import { useState } from "react";
import { motion } from "framer-motion";
import { Film, Camera, Expand } from "lucide-react";
import { GALLERY_PHOTOS, VIDEO_REELS } from "../data/siteData";
import { VideoReelCard } from "../components/VideoReelCard";
import { LightboxDialog, type LightboxMedia } from "../components/LightboxDialog";

type FilterType = "tumu" | "videolar" | "paketleme" | "arac";

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "tumu", label: "Tümü" },
  { id: "videolar", label: "Saha Videoları" },
  { id: "paketleme", label: "Paketleme & Ambalaj" },
  { id: "arac", label: "Araç & İstifleme" },
];

export function WorkPage() {
  const [filter, setFilter] = useState<FilterType>("tumu");
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);

  const showVideos = filter === "tumu" || filter === "videolar";
  const filteredPhotos =
    filter === "videolar"
      ? []
      : filter === "tumu"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#F6F7F4] pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">
              ÇALIŞMALARIMIZ
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.03em] text-[#0E1612] sm:text-6xl">
              Gerçek araçlarımız, gerçek ambalaj kalitemiz.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#0E1612]/70 sm:text-lg">
              Kırşehir ve şehirler arası taşımalarımızdan çekilen kendi fotoğraf ve videolarımızı
              inceleyin. Hiçbir görsel stok değildir.
            </p>
          </div>

          {/* Filter Pills */}
          <div role="tablist" aria-label="Galeri filtresi" className="flex flex-wrap gap-2">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`h-10 rounded-full px-4 text-sm font-semibold transition-colors cursor-pointer ${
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

        {/* Videos Band */}
        {showVideos && (
          <section className="mt-14">
            <div className="mb-6 flex items-center gap-2 text-sm font-bold text-[#0E1612]">
              <Film className="h-4 w-4 text-[#16A34A]" />
              <span>Saha Videoları ({VIDEO_REELS.length})</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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

        {/* Photos Grid */}
        {filteredPhotos.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-center gap-2 text-sm font-bold text-[#0E1612]">
              <Camera className="h-4 w-4 text-[#16A34A]" />
              <span>Fotoğraflar ({filteredPhotos.length})</span>
            </div>

            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 space-y-5">
              {filteredPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                  onClick={() =>
                    setLightboxMedia({
                      type: "image",
                      src: photo.src,
                      title: photo.title,
                      caption: photo.caption,
                    })
                  }
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl border border-black/10 bg-white text-left shadow-sm cursor-pointer"
                >
                  <div className="relative overflow-hidden bg-[#0A100D]">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
                      {photo.categoryLabel}
                    </span>
                    <h2 className="mt-1 text-base font-extrabold text-[#0E1612]">{photo.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#0E1612]/65">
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
