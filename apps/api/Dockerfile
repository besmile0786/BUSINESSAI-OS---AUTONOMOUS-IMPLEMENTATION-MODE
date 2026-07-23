# PRODUCTION MULTI-STAGE DOCKERFILE FOR NESTJS API GATEWAY
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json pnpm-workspace.yaml turbo.json ./
COPY packages/ ./packages/
COPY apps/api/ ./apps/api/
RUN npm install -g pnpm && pnpm install --frozen-lockfile
RUN pnpm build --filter=@businessai/api

FROM gcr.io/distroless/nodejs20-debian12 AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/apps/api/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

USER nonroot
EXPOSE 4000
CMD ["dist/main.js"]
