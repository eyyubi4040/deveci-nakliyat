# Kırşehir Deveci Nakliyat Web Sitesi

Bun, React 19, TypeScript, Tailwind CSS v4 ve Framer Motion ile geliştirilmiş; Google Cloud Storage CDN (`eycodex/deveci-nakliyat`) ve Dokploy uyumlu stateless web uygulaması.

## Geliştirme
```bash
bun install
bun run dev
```

## Production Build & Çalıştırma
```bash
bun run build
bun run start
```

## Dokploy Dağıtımı
Proje kökünde bulunan `Dockerfile`, çok aşamalı (multi-stage) Bun build ve minimal production çalışma zamanı (`PORT=3000`, `/health` kontrolü ve temiz URL SPA yönlendirmesi) ile doğrudan Dokploy'da yayına alınmaya hazırdır.
