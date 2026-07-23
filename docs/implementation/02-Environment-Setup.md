# BUSINESSAI OS — ENVIRONMENT SETUP GUIDE
**Document ID:** `02-Environment-Setup.md`  
**Classification:** Local Developer Machine & Infrastructure Environment Guide  
**Author:** BusinessAI OS DevOps & Platform Architecture Team  
**Date:** July 2026  

---

## 1. Local Prerequisites & Required Tooling

- **Node.js:** `v20.14.0` (LTS) or higher.
- **Package Manager:** `pnpm v9.0.0` or higher (`npm install -g pnpm`).
- **Container Runtime:** Docker Desktop / OrbStack.
- **Database Tools:** Prisma CLI (`pnpm add -g prisma`), PostgreSQL 16 client (`psql`).

---

## 2. Quickstart Infrastructure Stack (Docker Compose)

Launch local PostgreSQL 16, Redis 7.2, RabbitMQ, and Qdrant Vector DB in 1 command:

```bash
# Start local development infrastructure containers
docker compose up -d

# Verify container health
docker compose ps
```

---

## 3. Environment Variable Configuration (`.env`)

```bash
# Copy example environment configuration
cp .env.example .env

# Generate Prisma Client types
pnpm db:generate
```

---

*End of Document 02-Environment-Setup.md*
