# Saurabh AI Portfolio — static site served by nginx.
# This one has a build step: Vite/React source in src/ is built into plain static files in dist/, and nginx serves dist/. The Dockerfile does the build in a first stage, so the final image contains only static files + nginx.
# Primary live hosting is Cloudflare Pages (free). This image is for
# local runs and optional self-hosting. No secrets are needed.
# ---- Stage 1: build the static site (Vite/React -> dist/) ----
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# ---- Stage 2: serve the built static files with nginx ----
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
USER 101
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
