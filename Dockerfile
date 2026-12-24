# syntax=docker/dockerfile:1

# ---- Build: compile the static site -----------------------------------------
FROM node:24-alpine AS build
WORKDIR /app

# Install dependencies first so this layer is cached until the lockfile changes.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ARG SITE_URL=http://localhost:8080
ARG BASE_PATH=/
ENV SITE_URL=$SITE_URL BASE_PATH=$BASE_PATH ASTRO_TELEMETRY_DISABLED=1
RUN npm run build

# ---- Run: serve the static files as a non-root user --------------------------
FROM nginxinc/nginx-unprivileged:1.29-alpine AS run
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
