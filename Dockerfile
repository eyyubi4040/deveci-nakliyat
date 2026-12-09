# Stage 1: Build with Bun
FROM oven/bun:1-alpine AS builder
WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
RUN bun run build

# Stage 2: Minimal stateless Bun runtime for Dokploy
FROM oven/bun:1-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV SITE_URL=https://kirsehirdevecinakliyat.com

COPY --from=builder /app/dist ./dist
COPY server.ts ./server.ts
COPY src/data/regionsData.ts ./src/data/regionsData.ts

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/health || exit 1

CMD ["bun", "run", "server.ts"]
