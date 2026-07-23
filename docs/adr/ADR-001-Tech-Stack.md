# ADR-001: SELECTION OF ENTERPRISE MONOREPO TECH STACK
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Chief Technology Officer, Principal Software Architect, Frontend Lead, Backend Lead  

---

## Context & Problem Statement
BusinessAI OS requires a scalable, maintainable, type-safe monorepo tech stack supporting full-stack web applications, real-time microservices, and AI state machines across millions of business users.

## Decision Drivers
- High developer velocity and code reuse across frontend apps and backend microservices.
- 100% strict end-to-end type safety (TypeScript).
- Modern server-first rendering (Next.js 15 App Router + React 19).
- Enterprise backend microservice architecture (NestJS).

## Considered Options
1. **Option 1 (Chosen):** Turborepo Monorepo with Next.js 15, React 19, NestJS, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query v5, and Zustand.
2. **Option 2:** Separate Polyglot Repositories (Python FastAPI + Vue.js).
3. **Option 3:** Single Monolithic Express.js Application.

## Decision Outcome
**Chosen Option 1.** Turborepo monorepo with Next.js 15 App Router and NestJS microservices.

### Positive Consequences
- Shared TypeScript types (`@businessai/types`), database clients (`@businessai/database`), and UI components (`@businessai/ui`).
- Sub-800ms text streaming response latency and zero code duplication.

---

*End of ADR-001*
