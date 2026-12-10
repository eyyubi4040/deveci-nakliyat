import { useEffect } from "react";

type NetInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Warms the browser cache with below-the-fold images once the page has finished
 * loading and the main thread is idle. Files are served with an immutable cache
 * header, so when the visitor scrolls the images are already there (no late pop-in)
 * while the first paint / hero are never slowed down.
 */
export function useIdlePrefetch(urls: readonly string[]) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const conn = (navigator as Navigator & { connection?: NetInfo }).connection;
    if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;

    const queue = Array.from(new Set(urls));
    let cancelled = false;
    const keep: HTMLImageElement[] = [];

    const idle: (cb: () => void) => void =
      "requestIdleCallback" in window
        ? (cb) => window.requestIdleCallback(cb, { timeout: 2500 })
        : (cb) => window.setTimeout(cb, 400);

    const next = () => {
      if (cancelled) return;
      const batch = queue.splice(0, 2);
      if (batch.length === 0) return;
      let pending = batch.length;
      const done = () => {
        pending -= 1;
        if (pending === 0) idle(next);
      };
      for (const url of batch) {
        const img = new Image();
        img.decoding = "async";
        img.onload = img.onerror = done;
        img.src = url;
        keep.push(img);
      }
    };

    const start = () => idle(next);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
