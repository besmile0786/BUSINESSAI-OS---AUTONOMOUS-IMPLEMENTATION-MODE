# SPRINT 01 — MULTI-TENANT FOUNDATION & RLS DATABASE
**Sprint Window:** Week 3 – Week 4 (Sprint 01)  
**Story Points:** 21 Points | **Target Gate:** Internal Alpha 1  

---

## 1. Objectives & User Stories
- Implement baseline PostgreSQL schema (`schema.prisma`) with `organizations` and `workspaces`.
- Enforce PostgreSQL Row-Level Security (RLS) tenant isolation policies (`workspace_id`).
- Build NestJS Auth Module (`@businessai/api`) handling JWT login, refresh tokens, and password hashing.

## 2. Technical Deliverables
- `V1__init_schema.sql` migration script.
- `POST /v1/auth/login` and `POST /v1/auth/refresh` API contracts (`13-API-Specification.md`).
- Testcontainers integration test validating multi-tenant database isolation.

---

*End of Sprint-01.md*
