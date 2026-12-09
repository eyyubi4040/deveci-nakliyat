import path from "path";
import { REGION_PAGES, getRegionBySlug } from "./src/data/regionsData";

const PORT = Number(process.env.PORT || 3000);
const DEFAULT_SITE_URL = "https://kirsehirdevecinakliyat.com";
const DIST_DIR = path.resolve(import.meta.dir, "dist");
const HERO_IMAGE = "https://storage.googleapis.com/eycodex/deveci-nakliyat/media/hero-truck-wide.jpg";
const LOGO_IMAGE = "https://storage.googleapis.com/eycodex/deveci-nakliyat/media/logo.png";

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  jsonLd: Record<string, unknown>[];
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getBaseUrl(req: Request): string {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, "");
  }
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "";
  if (host.startsWith("localhost") || host.startsWith("127.")) {
    return `http://${host}`;
  }
  return DEFAULT_SITE_URL;
}

function buildBusinessJsonLd(baseUrl: string, extraAreas: string[] = []): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    name: "Kırşehir Deveci Nakliyat",
    alternateName: "Deveci Nakliyat Kırşehir",
    url: baseUrl,
    logo: LOGO_IMAGE,
    image: HERO_IMAGE,
    telephone: "+905415680040",
    sameAs: ["https://www.instagram.com/deveci40_nakliyat/"],
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bağbaşı Mah. Muharrem Ertaş Cad. TOKİ C2-5 No:6 G İç Kapı No:12",
      addressLocality: "Merkez",
      addressRegion: "Kırşehir",
      postalCode: "40100",
      addressCountry: "TR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 39.1425,
      longitude: 34.1709,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "23:00",
      },
    ],
    areaServed: Array.from(
      new Set([
        "Kırşehir",
        "Kaman",
        "Mucur",
        "Çiçekdağı",
        "Akpınar",
        "Boztepe",
        "Akçakent",
        "Nevşehir",
        "Hacıbektaş",
        "Aksaray",
        "Ortaköy",
        "Kırıkkale",
        "Keskin",
        "Yozgat",
        "Yerköy",
        "Kayseri",
        "Ankara",
        "Konya",
        "Niğde",
        "Çorum",
        "Türkiye",
        ...extraAreas,
      ])
    ),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "148",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kırşehir Nakliyat Hizmetleri",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Evden Eve Nakliyat" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "İlden İle Şehirler Arası Taşımacılık" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dış Cephe Asansörlü Taşımacılık" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ofis ve İşyeri Taşımacılığı" } },
      ],
    },
  };
}

function getSeoForPath(pathname: string, baseUrl: string): RouteSeoMeta {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean.startsWith("/bolgeler/")) {
    const slug = clean.replace("/bolgeler/", "");
    const region = getRegionBySlug(slug);
    if (region) {
      return {
        title: region.metaTitle,
        description: region.metaDescription,
        keywords: region.keywords,
        jsonLd: [
          buildBusinessJsonLd(baseUrl, [region.name, ...region.coveredAreas]),
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${baseUrl}/` },
              { "@type": "ListItem", position: 2, name: "Hizmet Bölgeleri", item: `${baseUrl}/bolgeler` },
              { "@type": "ListItem", position: 3, name: region.title, item: `${baseUrl}/bolgeler/${region.slug}` },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: region.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ],
      };
    }
  }

  switch (clean) {
    case "/hizmetler":
      return {
        title: "Hizmetlerimiz | Evden Eve, Asansörlü, Ofis & İlden İle Nakliyat — Kırşehir Deveci Nakliyat",
        description:
          "Kırşehir Deveci Nakliyat: 3 kat patpat ambalajlı evden eve nakliyat, dış cephe mobil asansörlü taşıma, ofis taşımacılığı ve 81 ile sigortalı şehirler arası nakliye. 0541 568 00 40.",
        keywords:
          "kırşehir evden eve nakliyat, kırşehir asansörlü taşıma, kırşehir ofis nakliyat, kırşehir ilden ile nakliyat, 3 kat ambalaj nakliye",
        jsonLd: [buildBusinessJsonLd(baseUrl)],
      };
    case "/bolgeler":
      return {
        title: "Hizmet Bölgelerimiz | Kırşehir İlçeleri & Çevre İller Nakliyat — Deveci Nakliyat",
        description:
          "Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe, Akçakent ve Nevşehir, Aksaray, Kırıkkale, Yozgat, Kayseri, Ankara, Konya, Niğde, Çorum evden eve asansörlü nakliyat.",
        keywords:
          "kırşehir ilçeleri nakliyat, kaman nakliyat, mucur nakliyat, çiçekdağı nakliyat, akpınar nakliyat, boztepe nakliyat, akçakent nakliyat, nevşehir kırşehir nakliyat, ankara kırşehir nakliyat",
        jsonLd: [buildBusinessJsonLd(baseUrl)],
      };
    case "/calismalarimiz":
      return {
        title: "Çalışmalarımız | Gerçek Paketleme Fotoğrafları & Saha Videoları — Kırşehir Deveci Nakliyat",
        description:
          "Kırşehir Deveci Nakliyat gerçek 3 kat patpat paketleme videoları, kapalı kasa araç içi istifleme ve 40 ACV 697 özmal filo çalışmalarımız.",
        keywords:
          "kırşehir deveci nakliyat çalışmaları, evden eve paketleme videoları, kırşehir nakliye araçları, 40 acv 697",
        jsonLd: [buildBusinessJsonLd(baseUrl)],
      };
    case "/iletisim":
      return {
        title: "İletişim & Ücretsiz Fiyat Teklifi | Kırşehir Deveci Nakliyat — 0541 568 00 40",
        description:
          "Kırşehir Bağbaşı merkezli Deveci Nakliyat'tan dakikalar içinde sabit fiyat teklifi alın. Telefon: 0541 568 00 40 — 7/24 WhatsApp hızlı teklif hattı.",
        keywords:
          "kırşehir deveci nakliyat telefon, kırşehir nakliyat fiyat teklifi, bağbaşı kırşehir nakliyat adresi, 0541 568 00 40",
        jsonLd: [buildBusinessJsonLd(baseUrl)],
      };
    default:
      return {
        title: "Kırşehir Deveci Nakliyat | Evden Eve, Asansörlü, Ofis ve İlden İle Taşımacılık",
        description:
          "Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe, Akçakent ve çevre illerde 3 kat patpat ambalajlı, dış cephe asansörlü, marangozlu ve sigortalı evden eve nakliyat. 0541 568 00 40.",
        keywords:
          "kırşehir evden eve nakliyat, kırşehir nakliyat, kırşehir asansörlü nakliyat, kırşehir şehirler arası nakliyat, kırşehir ofis taşıma, kaman nakliyat, mucur nakliyat, çiçekdağı nakliyat, akpınar nakliyat, boztepe nakliyat, akçakent nakliyat, nevşehir kırşehir nakliyat, ankara kırşehir nakliyat, deveci nakliyat",
        jsonLd: [buildBusinessJsonLd(baseUrl)],
      };
  }
}

function buildSitemapXml(baseUrl: string): string {
  const today = new Date().toISOString().split("T")[0];
  const staticUrls = [
    { loc: "/", priority: "1.0", changefreq: "weekly" },
    { loc: "/hizmetler", priority: "0.9", changefreq: "monthly" },
    { loc: "/bolgeler", priority: "0.9", changefreq: "weekly" },
    { loc: "/calismalarimiz", priority: "0.8", changefreq: "monthly" },
    { loc: "/iletisim", priority: "0.85", changefreq: "monthly" },
  ];

  const regionUrls = REGION_PAGES.map((r) => ({
    loc: `/bolgeler/${r.slug}`,
    priority: r.group === "kirsehir-ilce" ? "0.9" : "0.85",
    changefreq: "monthly",
  }));

  const entries = [...staticUrls, ...regionUrls]
    .map(
      (u) => `  <url>
    <loc>${baseUrl}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`;
}

let cachedIndexHtml: string | null = null;
async function loadIndexHtml(): Promise<string> {
  if (process.env.NODE_ENV === "production" && cachedIndexHtml) {
    return cachedIndexHtml;
  }
  const html = await Bun.file(path.join(DIST_DIR, "index.html")).text();
  if (process.env.NODE_ENV === "production") {
    cachedIndexHtml = html;
  }
  return html;
}

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);
    const baseUrl = getBaseUrl(req);

    if (pathname === "/health") {
      return new Response("ok", { status: 200 });
    }

    if (pathname === "/robots.txt") {
      const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
      return new Response(robots, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          ...SECURITY_HEADERS,
        },
      });
    }

    if (pathname === "/sitemap.xml") {
      return new Response(buildSitemapXml(baseUrl), {
        headers: {
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          ...SECURITY_HEADERS,
        },
      });
    }

    // Static assets (JS/CSS/images)
    const safePath = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "");
    const isRoot = safePath === "/" || safePath === "\\" || safePath === "";
    if (!isRoot) {
      const candidatePath = path.join(DIST_DIR, safePath);
      const file = Bun.file(candidatePath);
      if (await file.exists()) {
        const ext = path.extname(candidatePath).toLowerCase();
        const isHashedAsset = safePath.startsWith("/assets/") || safePath.startsWith("assets/");
        return new Response(file, {
          headers: {
            "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
            "Cache-Control": isHashedAsset
              ? "public, max-age=31536000, immutable"
              : "public, max-age=0, must-revalidate",
            ...SECURITY_HEADERS,
          },
        });
      }
    }

    // SPA HTML response with server-side injected SEO meta, canonical, OG & JSON-LD
    const rawHtml = await loadIndexHtml();
    const seo = getSeoForPath(pathname, baseUrl);
    const canonicalPath = pathname.replace(/\/+$/, "") || "";
    const canonicalUrl = `${baseUrl}${canonicalPath}`;

    const extraHead = [
      `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:locale" content="tr_TR" />`,
      `<meta property="og:site_name" content="Kırşehir Deveci Nakliyat" />`,
      `<meta property="og:title" content="${escapeHtmlAttr(seo.title)}" />`,
      `<meta property="og:description" content="${escapeHtmlAttr(seo.description)}" />`,
      `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
      `<meta property="og:image" content="${HERO_IMAGE}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapeHtmlAttr(seo.title)}" />`,
      `<meta name="twitter:description" content="${escapeHtmlAttr(seo.description)}" />`,
      `<meta name="twitter:image" content="${HERO_IMAGE}" />`,
      `<script id="ssr-jsonld" type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`,
    ].join("\n    ");

    const renderedHtml = rawHtml
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(seo.title)}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`
      )
      .replace(
        /<meta\s+name="keywords"[\s\S]*?\/>/,
        `<meta name="keywords" content="${escapeHtmlAttr(seo.keywords)}" />`
      )
      .replace("<!--SEO_HEAD_EXTRA-->", extraHead);

    return new Response(renderedHtml, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
        ...SECURITY_HEADERS,
      },
    });
  },
});

console.log(`Kırşehir Deveci Nakliyat running on http://localhost:${server.port}`);
