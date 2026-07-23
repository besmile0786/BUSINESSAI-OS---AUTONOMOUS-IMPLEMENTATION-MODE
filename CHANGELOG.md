# CHANGELOG — BUSINESSAI OS

All notable changes to **BusinessAI OS** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.0.0] - 2026-07-23 (Commercial GA Release)

### Added
- **Module 01 (Authentication & Identity):** Short-lived JWT (15-min), Refresh Cookies, SAML 2.0 / Okta SSO, SCIM 2.0 user sync, Bcrypt 12 salt rounds password hashing.
- **Module 02 (Organization & Tenancy):** Multi-tenant organization hierarchy, sub-account provisioning (`SOP-01`), custom domain SSL routing, schema-level PostgreSQL Row-Level Security (RLS) policies.
- **Module 03 (Users & RBAC Permissions):** Role-based access control (SuperAdmin, Admin, Supervisor, Agent, Viewer), NestJS `@Roles()` decorators, team invitation workflow.
- **Module 04 (CRM & Unified Contact 360):** Unified customer profiles, customer LTV calculation engine, sentiment trends, trigram fuzzy auto-deduplication, activity history timeline.
- **Module 05 (Knowledge Hub & Hybrid RAG):** 3-minute Playwright web crawler (`RAG-001`), document dropzone, Qdrant HNSW vector store, BM25 + Vector hybrid search, Cohere Re-Ranking ($>95\%$ Prec@k).
- **Module 06 (AI Engine & Agentic State Machine):** LangGraph cyclical state machine (`AI-001`), Model Router (OpenAI o3-mini, Claude 3.5 Sonnet, Gemini 2.0 Flash), Anthropic MCP tool execution sandbox.
- **Module 07 (Human Inbox Workspace):** 3-Pane split view desktop workspace, sub-100ms 1-click human agent takeover, AI copilot draft suggestions, visual time-travel debugger.
- **Module 08 (Visual Workflow Builder):** React Flow drag-and-drop node canvas (`WFL-001`), parallel sub-agent execution, Saga pattern two-phase commit transactional rollbacks (`SND-013`).
- **Module 09 (Native Ecosystem & Integrations):** 1-Click Shopify OAuth handshake, Stripe billing webhooks (`invoice.paid`), Meta Cloud WhatsApp API, timing-safe HMAC-SHA256 signature verification.
- **Module 10 (Marketplace & App Store):** 1-Click community workflow recipe installer (`ADM-034`), agent persona template importer, custom MCP connector discovery.
- **Module 11 (Billing & Financial Metering):** Hybrid pricing meter ($199/mo base + $0.50/resolution overage) (`BIL-001`), resolution verification ledger, real-time ROI savings calculator, BI telemetry dashboards.
- **Module 12 (Security Vault & Bot Kill-Switch):** Master Emergency Bot Kill-Switch (`POST /v1/admin/emergency-stop`) halting AI in $<500\text{ms}$ (`SEC-026`), client-side PII/PCI redaction transformer (`SEC-002`), SOC2 audit logs, GDPR 24h erasure API.
- **DevOps & Infrastructure:** AWS EKS Terraform IaC, Karpenter node autoscaler, Kubernetes Helm manifests, Docker Compose local stack, GitHub Actions CI/CD/DevSecOps pipelines, k6 load testing scripts.
