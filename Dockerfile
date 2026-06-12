# syntax=docker/dockerfile:1

FROM node:20-bookworm-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    ca-certificates \
    openssl \
    libcurl4 \
    libgssapi-krb5-2 \
    libldap-2.5-0 \
    libsasl2-2 \
    libssl3 \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./

RUN npm ci --omit=dev && npm cache clean --force

COPY server.js ./
COPY src ./src
COPY public ./public

ENV NODE_ENV=production \
    PORT=5050 \
    HOST=0.0.0.0 \
    MONGOMS_DOWNLOAD_DIR=/app/.cache/mongodb \
    MONGOMS_DISTRO=ubuntu-22.04

RUN mkdir -p uploads .cache/mongodb \
  && chown -R node:node /app

USER node

# Pre-download MongoDB binary (no instance start — avoids extra libs during build)
RUN node --input-type=module -e "\
  import { MongoBinary } from 'mongodb-memory-server'; \
  await MongoBinary.getPath(); \
"

EXPOSE 5050

HEALTHCHECK --interval=30s --timeout=10s --start-period=90s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5050) + '/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
