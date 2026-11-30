# Imagem do jogo «tens que programar» para jogo.tiago.md (entrega DJW).
# Temporária: sai quando a cadeira acabar.

# 1) build (Vite, base: "./")
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2) só o dist, nginx sem root, porta 8080 (igual ao túnel Cloudflare)
FROM nginxinc/nginx-unprivileged:1.28-alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
