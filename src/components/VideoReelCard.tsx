import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Maximize2 } from "lucide-react";
import type { VideoReelItem } from "../data/siteData";

interface VideoReelCardProps {
  reel: VideoReelItem;
  onExpand?: (reel: VideoReelItem) => void;
}

export function VideoReelCard({ reel, onExpand }: VideoReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Lazy load + reduced-motion compliant viewport playback
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            const video = videoRef.current;
            if (video && !reducedMotion) {
              video
                .play()
                .then(() => setIsPlaying(true))
                .catch(() => {});
            }
          } else {
            const video = videoRef.current;
            if (video && !video.paused) {
              video.pause();
              setIsPlaying(false);
            }
          }
        }
      },
      { rootMargin: "150px 0px", threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111A15] shadow-2xl shadow-black/40"
    >
      <div
        className="relative aspect-[9/16] w-full cursor-pointer overflow-hidden bg-[#0D1511]"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          width={360}
          height={640}
          poster={reel.poster}
          src={shouldLoad ? reel.src : undefined}
          muted={isMuted}
          loop
          playsInline
          preload={shouldLoad ? "metadata" : "none"}
          {...({ loading: "lazy" } as Record<string, string>)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Top & Bottom subtle gradients */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A100D] via-[#0A100D]/75 to-transparent" />

        {/* Top Bar */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            {reel.tag}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#22C55E]" />}
            </button>
            {onExpand && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand(reel);
                }}
                aria-label="Videoyu tam ekran izle"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/80 cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Center Play indicator when paused */}
        {!isPlaying && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md shadow-xl">
              <Play className="h-7 w-7 translate-x-0.5 fill-white" />
            </div>
          </div>
        )}

        {/* Bottom Caption */}
        <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-white">{reel.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-white/75">{reel.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? "Videoyu duraklat" : "Videoyu oynat"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-[#16A34A] cursor-pointer"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
