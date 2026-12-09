import { useEffect } from "react";
import { MEDIA } from "../data/siteData";

interface SeoHeadProps {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function SeoHead({
  title,
  description,
  keywords,
  path,
  image = MEDIA.heroWide,
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    const isLocal =
      window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    const origin = isLocal ? window.location.origin : "https://kirsehirdevecinakliyat.com";
    const canonicalUrl = `${origin}${path === "/" ? "" : path}`;

    upsertMeta("name", "description", description);
    if (keywords) {
      upsertMeta("name", "keywords", keywords);
    }
    upsertMeta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1");
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:locale", "tr_TR");
    upsertMeta("property", "og:site_name", "Kırşehir Deveci Nakliyat");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", image);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Sync page-level JSON-LD script
    const existingScript = document.getElementById("page-jsonld");
    if (existingScript) existingScript.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "page-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, keywords, path, image, jsonLd]);

  return null;
}
