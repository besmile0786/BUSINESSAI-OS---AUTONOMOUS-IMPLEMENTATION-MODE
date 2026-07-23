# BusinessAI OS — Enterprise System of Agency

[![Build & CI Pipeline](https://github.com/businessai-os/businessai-os/actions/workflows/ci.yml/badge.svg)](https://github.com/businessai-os/businessai-os/actions/workflows/ci.yml)
[![Security Scan](https://github.com/businessai-os/businessai-os/actions/workflows/security.yml/badge.svg)](https://github.com/businessai-os/businessai-os/actions/workflows/security.yml)
[![License: UNLICENSED](https://img.shields.io/badge/License-Proprietary-blue.svg)](https://businessaios.com)
[![Version](https://img.shields.io/badge/version-1.0.0--GA-brightgreen.svg)](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/docs/RELEASE_NOTES_v1.0.0.md)

**BusinessAI OS** is an Enterprise System of Agency designed to deploy autonomous AI Employees across business operations. It unifies LangGraph cyclical state machines, hybrid vector search (Qdrant + `pgvector`), human-in-the-loop desktop inbox workspaces, visual process automation, and outcome-based billing ($199 base + $0.50/resolution).

---

## Quickstart & Local Infrastructure

```bash
# 1. Clone repository
git clone git@github.com:businessai-os/businessai-os.git
cd businessai-os

# 2. Install pnpm & dependencies
pnpm install

# 3. Start local Docker infrastructure (Postgres 16 pgvector, Redis 7.2, RabbitMQ, Qdrant, OpenSearch)
docker compose up -d

# 4. Copy environment variables & generate Prisma client
cp .env.example .env
pnpm db:generate

# 5. Launch all microservices & web apps in parallel
pnpm dev
```

---

## 12 Core Product Modules (All 100% Verified)

1. **Authentication & Identity (`MOD-01-AUTH`):** Short-lived JWT (15-min), SAML 2.0 / Okta SSO, SCIM 2.0, Bcrypt 12.
2. **Organization & Tenancy (`MOD-02-ORG`):** Multi-tenant org hierarchy, custom domains, schema-level PostgreSQL Row-Level Security (RLS).
3. **Users & RBAC Permissions (`MOD-03-USERS`):** Role-based access control (`superadmin`, `admin`, `supervisor`, `agent`, `viewer`).
4. **CRM Contact 360 (`MOD-04-CRM`):** Unified customer profile, LTV calculation engine, trigram fuzzy auto-deduplication.
5. **Knowledge Hub & Hybrid RAG (`MOD-05-KNOWLEDGE`):** 3-minute Playwright web crawler (`RAG-001`), Qdrant HNSW vector search, Cohere Re-Ranking ($>95\%$ Prec@k).
6. **AI Engine & State Machine (`MOD-06-AI`):** LangGraph state machine (`AI-001`), Model Router (OpenAI, Claude, Gemini), Anthropic MCP tool sandbox.
7. **Human Inbox Workspace (`MOD-07-INBOX`):** 3-Pane split view, sub-100ms 1-click human agent takeover, AI copilot draft suggestions.
8. **Visual Workflow Builder (`MOD-08-WORKFLOW`):** React Flow drag-and-drop canvas (`WFL-001`), parallel sub-agents, Saga pattern rollbacks (`SND-013`).
9. **Native Ecosystem & Integrations (`MOD-09-INTEGRATIONS`):** 1-Click Shopify OAuth, Stripe billing webhooks (`invoice.paid`), Meta Cloud WhatsApp.
10. **Marketplace & App Store (`MOD-10-MARKETPLACE`):** 1-Click community workflow recipe installer (`ADM-034`), agent persona template importer.
11. **Billing & Resolution Metering (`MOD-11-BILLING`):** Hybrid outcome metering ($199 base + $0.50/resolution), real-time ROI tracker, BI dashboards.
12. **Security Vault & Bot Kill-Switch (`MOD-12-SECURITY`):** Sub-500ms Master Emergency Bot Kill-Switch (`POST /v1/admin/emergency-stop`), client-side PII redactor.

---

## Documentation & Governance Index

- **[RELEASE_NOTES.md](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/RELEASE_NOTES.md):** Commercial Release Notes v1.0.0 GA
- **[PROJECT_STATUS.md](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/PROJECT_STATUS.md):** Platform Completion & Quality Matrix
- **[CHANGELOG.md](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/CHANGELOG.md):** Keep a Changelog Version History
- **[ROADMAP.md](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/ROADMAP.md):** Strategic Product Roadmap (v1.0.0 to v2.0.0)
- **[KNOWN_ISSUES.md](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/KNOWN_ISSUES.md):** Known Issues & Edge-Case Mitigation Ledger
- **[TECH_DEBT.md](file:///c:/Users/Hp/OneDrive/Desktop/BusinessAI%20OS/TECH_DEBT.md):** Technical Debt & Refactoring Backlog
