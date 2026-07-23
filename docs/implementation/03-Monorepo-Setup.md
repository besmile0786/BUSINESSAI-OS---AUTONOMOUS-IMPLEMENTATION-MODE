# BUSINESSAI OS — MONOREPO SETUP GUIDE
**Document ID:** `03-Monorepo-Setup.md`  
**Classification:** Turborepo & PNPM Workspace Architecture Guide  
**Author:** BusinessAI OS Chief Software Architect  
**Date:** July 2026  

---

## 1. Turborepo Workspace Architecture

```
+---------------------------------------------------------------------------------------------------+
| TURBOREPO WORKSPACE LINKAGE SPECIFICATION                                                         |
+-------------------+-----------------------+-------------------------------------------------------+
| PACKAGE NAME      | WORKSPACE LOCATION    | IMPORT PROTOCOL                                       |
+-------------------+-----------------------+-------------------------------------------------------+
| `@businessai/web` | `apps/web`            | Next.js 15 Web Application (Port 3000)                |
| `@businessai/admin`| `apps/admin`         | Next.js 15 Admin Workspace (Port 3001)                |
| `@businessai/api` | `apps/api`            | NestJS Microservices Gateway (Port 4000)              |
| `@businessai/database`| `packages/database`| `import { db } from '@businessai/database'`           |
| `@businessai/types`| `packages/types`      | `import type { UserSession } from '@businessai/types'`|
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 2. Common Monorepo Commands

```bash
# Run all apps in parallel development mode
pnpm dev

# Build all packages & apps via Turborepo caching
pnpm build

# Run linting across entire monorepo
pnpm lint

# Execute type-checking across all packages
pnpm type-check
```

---

*End of Document 03-Monorepo-Setup.md*
