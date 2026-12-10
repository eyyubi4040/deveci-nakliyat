import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX, Maximize2 } from "lucide-react";
import type { VideoReelItem } from "../data/siteData";

interface VideoReelCardProps {
  reel: VideoReelItem;
  onExpand?: (reel: VideoReelItem) => void;
}

/**
 * Only ONE reel plays at a time on the whole page. This keeps decoding,
 * bandwidth and memory low so scrolling stays smooth even with many reels.
 */
let activeVideo: HTMLVideoElement | null = null;
const IDLE_EVENT = "reel:idle";

function claimPlayback(video: HTMLVideoElement) {
  if (activeVideo && activeVideo !== video && !activeVideo.paused) {
    activeVideo.pause();
  }
  activeVideo = video;
}

export function VideoReelCard({ reel, onExpand }: VideoReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  // Start buffering a reel shortly BEFORE it scrolls into view, so tapping play is instant.
  const [preload, setPreload] = useState<"none" | "auto">("none");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
      .connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPreload("auto");
          near.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(el);
    return () => near.disconnect();
  }, []);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    claimPlayback(video);
    video.play().catch(() => {
      /* autoplay blocked or interrupted: poster stays, user can tap */
    });
  };

  // Desktop only: autoplay the reel that settles in view (one at a time).
  // Touch devices keep the lightweight poster until the user taps play.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canAutoplay =
      !reducedMotion &&
      !window.matchMedia("(hover: none)").matches &&
      window.innerWidth >= 768;

    let settleTimer: number | undefined;

    const tryAutoplay = () => {
      if (!canAutoplay || userPausedRef.current || !visibleRef.current) return;
      const video = videoRef.current;
      if (!video || !video.paused) return;
      if (activeVideo && activeVideo !== video && !activeVideo.paused) return; // someone else is playing
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        if (visibleRef.current && !userPausedRef.current) play();
      }, 250);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            tryAutoplay();
          } else {
            window.clearTimeout(settleTimer);
            userPausedRef.current = false;
            const video = videoRef.current;
            if (video && !video.paused) video.pause();
          }
        }
      },
      { threshold: 0.55 },
    );
    observer.observe(el);

    window.addEventListener(IDLE_EVENT, tryAutoplay);
    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener(IDLE_EVENT, tryAutoplay);
      observer.disconnect();
      const video = videoRef.current;
      if (video && activeVideo === video) activeVideo = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => {
    setIsPlaying(false);
    const video = videoRef.current;
    if (video && activeVideo === video) {
      activeVideo = null;
      // let another visible reel take over
      window.setTimeout(() => window.dispatchEvent(new Event(IDLE_EVENT)), 60);
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      play();
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const expand = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (video && !video.paused) {
      userPausedRef.current = true;
      video.pause();
    }
    onExpand?.(reel);
  };

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden rounded-3xl border border-black/10 bg-[#111A15] shadow-xl shadow-black/25"
    >
      <div
        className="relative aspect-[9/16] w-full cursor-pointer overflow-hidden bg-[#0D1511]"
        onClick={togglePlay}
      >
        {/* preload flips to "auto" just before the reel reaches the screen; far-away reels stay unloaded */}
        <video
          ref={videoRef}
          width={360}
          height={640}
          poster={reel.poster}
          src={reel.src}
          muted={isMuted}
          loop
          playsInline
          preload={preload}
          onPlay={handlePlay}
          onPause={handlePause}
          className="h-full w-full object-cover"
        />

        {/* Overlays fade away while playing so the captions burned into the footage stay readable */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            isPlaying ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A100D] via-[#0A100D]/75 to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
            {reel.tag}
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white shadow-xl">
              <Play className="h-7 w-7 translate-x-0.5 fill-white" />
            </div>
          </div>
          <div className="absolute inset-x-4 bottom-4 pr-14">
            <h3 className="text-lg font-bold tracking-tight text-white">{reel.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-white/75">{reel.subtitle}</p>
          </div>
        </div>

        {/* Controls (always reachable) */}
        <div className="absolute right-4 top-4 flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Sesi aç" : "Sesi kapat"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black/85 cursor-pointer"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4 text-[#22C55E]" />}
          </button>
          {onExpand && (
            <button
              type="button"
              onClick={expand}
              aria-label="Videoyu tam ekran izle"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white transition-colors hover:bg-black/85 cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          aria-label={isPlaying ? "Videoyu duraklat" : "Videoyu oynat"}
          className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur transition-colors hover:bg-[#16A34A] cursor-pointer"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
        </button>
      </div>
    </div>
  );
}
