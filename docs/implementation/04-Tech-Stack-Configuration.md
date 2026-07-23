# BUSINESSAI OS — TECH STACK CONFIGURATION GUIDE
**Document ID:** `04-Tech-Stack-Configuration.md`  
**Classification:** Core Frameworks & Tooling Configuration Manual  
**Author:** BusinessAI OS Lead Engineers  
**Date:** July 2026  

---

## 1. Technology Stack Matrix

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query v5, Zustand.
- **Backend:** NestJS, TypeScript, Prisma ORM, PostgreSQL 16, Redis 7.2, RabbitMQ.
- **AI Stack:** LangGraph Core, Qdrant Cloud HNSW, `pgvector`, Anthropic Model Context Protocol (MCP).

---

## 2. Shared Configuration Rules

- **ESLint & Prettier:** Managed centrally via `@businessai/config`.
- **TypeScript:** Strict mode configured in root `tsconfig.json`.

---

*End of Document 04-Tech-Stack-Configuration.md*
