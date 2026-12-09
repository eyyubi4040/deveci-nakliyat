import path from "path";

const PORT = Number(process.env.PORT || 3000);
const DIST_DIR = path.resolve(import.meta.dir, "dist");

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

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === "/health") {
      return new Response("ok", { status: 200 });
    }

    // Prevent path traversal
    const safePath = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "");
    const isRoot = safePath === "/" || safePath === "\\" || safePath === "";
    const candidatePath = path.join(DIST_DIR, isRoot ? "index.html" : safePath);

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

    // Clean URLs SPA fallback
    const indexFile = Bun.file(path.join(DIST_DIR, "index.html"));
    return new Response(indexFile, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
        ...SECURITY_HEADERS,
      },
    });
  },
});

console.log(`Kırşehir Deveci Nakliyat running on http://localhost:${server.port}`);
