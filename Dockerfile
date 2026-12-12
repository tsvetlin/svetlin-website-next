# Multi-stage Dockerfile for Next.js application
# Supports both linux/amd64 (Intel) and linux/arm64 (Apple Silicon)

# Install dependencies. The "sfw" image runs npm through Socket Firewall,
# which screens package downloads.
FROM dhi.io/node:26-alpine3.24-sfw-dev AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Build the application
FROM dhi.io/node:26-alpine3.24-dev AS builder
WORKDIR /app

# Disable Next.js telemetry during the build: https://nextjs.org/telemetry
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# The runner has no shell, so create its empty cache directory here
RUN mkdir /empty-cache

# Production image: no shell, no package manager, non-root by default
FROM dhi.io/node:26-alpine3.24 AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Application files stay owned by root, so the server cannot modify its own code
# https://nextjs.org/docs/app/api-reference/config/next-config-js/output
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Only the cache (optimized images) is writable by the server
COPY --from=builder --chown=1000:1000 /empty-cache ./.next/cache

# The image's built-in "node" user
USER 1000:1000

EXPOSE 3000

CMD ["node", "server.js"]
