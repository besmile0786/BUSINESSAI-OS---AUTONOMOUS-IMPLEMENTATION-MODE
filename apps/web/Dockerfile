# PRODUCTION MULTI-STAGE DOCKERFILE FOR NEXT.JS 15 WEB APP
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json pnpm-workspace.yaml turbo.json ./
COPY packages/ ./packages/
COPY apps/web/ ./apps/web/
RUN npm install -g pnpm && pnpm install --frozen-lockfile
RUN pnpm build --filter=@businessai/web

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

EXPOSE 3000
CMD ["node", "apps/web/server.js"]
