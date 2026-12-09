import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export interface LightboxMedia {
  type: "image" | "video";
  src: string;
  title: string;
  caption?: string;
  poster?: string;
}

interface LightboxDialogProps {
  media: LightboxMedia | null;
  onClose: () => void;
}

export function LightboxDialog({ media, onClose }: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (media) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [media]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label={media?.title ?? "Medya önizleme"}
      className="lightbox-dialog fixed inset-0 m-auto max-h-[92vh] w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0A100D] p-0 text-white shadow-2xl"
    >
      {media && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <h3 className="text-base font-bold text-white">{media.title}</h3>
              {media.caption && <p className="text-xs text-white/65 mt-0.5">{media.caption}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex max-h-[76vh] items-center justify-center bg-black p-3 sm:p-6">
            {media.type === "video" ? (
              <video
                src={media.src}
                poster={media.poster}
                controls
                autoPlay
                playsInline
                width={720}
                height={1280}
                className="max-h-[70vh] w-auto rounded-2xl object-contain"
              />
            ) : (
              <img
                src={media.src}
                alt={media.title}
                className="max-h-[70vh] w-auto rounded-2xl object-contain"
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
