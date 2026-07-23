# BUSINESSAI OS — MASTER MODULE ARCHITECTURE & SPECIFICATION MAP
**Document ID:** `01-Module-Architecture-Map.md`  
**Classification:** Complete 19-Module Sub-System Architecture Specification  
**Author:** BusinessAI OS Chief Product Architect & Engineering Steering Committee  
**Date:** July 2026  

---

## Executive Overview

This document specifies the definitive architectural map, functional boundaries, UI routes, database entity mappings, and cross-module interactions for all **19 core sub-systems** comprising **BusinessAI OS**.

```mermaid
graph TD
    Root["BusinessAI OS Architecture (19 Core Sub-Systems)"] --> Layer1["1. Core AI Development & Testing<br/>(AI Studio, AI Playground, Prompt Studio, Memory Studio, AI Observability)"]
    Root --> Layer2["2. Autonomous Digital Workforce<br/>(AI Employees, Inbox, Workflows, Automations)"]
    Root --> Layer3["3. Enterprise Knowledge & Data<br/>(Knowledge Hub, CRM, Analytics)"]
    Root --> Layer4["4. Platform & Ecosystem<br/>(Marketplace, Integrations, Developer Platform, API)"]
    Root --> Layer5["5. Governance & Operations<br/>(Billing, Security, Admin)"]
```

---

## 1. AI Studio (`/app/ai-studio`)
- **Module Purpose:** Central development environment for designing, configuring, and tuning stateful AI agent reasoning graphs.
- **Key Capabilities:** Visual state graph editor, node-based decision routing, dynamic prompt assembler, model router threshold configuration (`AI-001`, `AI-003`).
- **Data Entities:** `agent_graphs`, `node_definitions`, `state_schemas`.
- **Primary Route:** `/app/ai-studio`.
- **Integrations & Triggers:** Connects with **Prompt Studio** for templates and **AI Playground** for testing.
- **RBAC:** SuperAdmin, Admin.

---

## 2. AI Employees (`/app/employees`)
- **Module Purpose:** Management, deployment, and persona configuration for specialized digital workers.
- **Key Capabilities:** Out-of-the-box deployment of 10 specialized AI Employees (Sales, Support, Receptionist, Travel, Medical, Legal, Waiter, Real Estate, HR, SEO), agent squad allocation, tone/persona tuning (`AI-020`, `01-AI-Employee-Personas.md`).
- **Data Entities:** `ai_employees`, `persona_configs`, `squad_assignments`.
- **Primary Route:** `/app/employees`.
- **Integrations & Triggers:** Deploys active bots to **Inbox**, **Web Widgets**, and **Telephony Edge**.
- **RBAC:** Admin, Supervisor.

---

## 3. Knowledge Hub (`/app/knowledge`)
- **Module Purpose:** Ingestion, vector storage, and staleness management for RAG knowledge bases.
- **Key Capabilities:** 3-minute website crawler, PDF/DOCX dropzone, Notion/Confluence sync, visual chunk editor, BM25+Vector hybrid search, Cohere re-ranking (`RAG-001` through `RAG-035`).
- **Data Entities:** `knowledge_documents`, `vector_chunks`, `crawler_schedules`.
- **Primary Route:** `/app/knowledge`.
- **Integrations & Triggers:** Serves vector chunks to **AI Employees** during inference; triggers staleness alerts in **AI Observability**.
- **RBAC:** Admin, Supervisor.

---

## 4. CRM (`/app/crm`)
- **Module Purpose:** Unified 360-degree customer identity management and business relationship tracking.
- **Key Capabilities:** Auto-deduplication, LTV calculation, sentiment trends, lead scoring, B2B account hierarchies, custom fields (`CRM-001` through `CRM-060`).
- **Data Entities:** `contacts`, `organizations`, `activity_timeline`, `tags`.
- **Primary Route:** `/app/crm`.
- **Integrations & Triggers:** Syncs bi-directionally with **Salesforce**, **HubSpot**, and **Shopify**; feeds customer context to **Inbox**.
- **RBAC:** All Authenticated Users.

---

## 5. Inbox (`/app/inbox`)
- **Module Purpose:** High-productivity desktop workspace for human agents managing escalations and approving actions.
- **Key Capabilities:** 3-pane split view, 1-click takeover (<100ms), AI copilot draft suggestions, internal whisper notes, Visual Time-Travel Debugger (`HIT-001` through `HIT-035`).
- **Data Entities:** `conversations`, `messages`, `copilot_drafts`, `human_takeovers`.
- **Primary Route:** `/app/inbox`.
- **Integrations & Triggers:** Receives low-confidence escalations from **AI Employees**; emits resolution events to **Billing**.
- **RBAC:** Admin, Supervisor, Agent.

---

## 6. Workflows (`/app/workflows`)
- **Module Purpose:** Node-based visual drag-and-drop automation canvas for designing multi-step business logic.
- **Key Capabilities:** Parallel sub-agent execution, custom JS/Python code nodes, conditional branching, time delays, error fallback paths (`WFL-001` through `WFL-035`).
- **Data Entities:** `workflow_definitions`, `workflow_executions`, `node_variables`.
- **Primary Route:** `/app/workflows`.
- **Integrations & Triggers:** Invoked by **Automations** webhooks or **AI Employee** tool calls.
- **RBAC:** SuperAdmin, Admin.

---

## 7. Automations (`/app/automations`)
- **Module Purpose:** Event-driven background trigger engine and scheduled batch automation manager.
- **Key Capabilities:** Webhook event listeners, recurring cron schedulers, outbound SMS/Email broadcast campaign orchestrator (`WFL-015`, `COM-019`).
- **Data Entities:** `automation_triggers`, `cron_schedules`, `campaign_batches`.
- **Primary Route:** `/app/automations`.
- **Integrations & Triggers:** Triggers **Workflows** on external API webhooks (`Order_Cancelled`, `Lead_Captured`).
- **RBAC:** Admin.

---

## 8. Marketplace (`/app/marketplace`)
- **Module Purpose:** App store and template exchange for pre-built AI Employees, workflows, and prompts.
- **Key Capabilities:** 1-click installation of community workflow recipes, agent persona blueprints, and custom MCP connectors (`ADM-034`).
- **Data Entities:** `marketplace_items`, `installations`, `reviews`.
- **Primary Route:** `/app/marketplace`.
- **Integrations & Triggers:** Installs ready-to-use configurations directly into **AI Employees** and **Workflows**.
- **RBAC:** All Users (Install requires Admin).

---

## 9. Integrations (`/app/integrations`)
- **Module Purpose:** Ecosystem connector hub supporting native apps and open-source Model Context Protocol (MCP) servers.
- **Key Capabilities:** OpenAPI 3.0 auto-importer, native Shopify, Stripe, Chargebee, Salesforce, HubSpot, Zendesk, Twilio, Meta Cloud API, and Anthropic MCP server discovery (`INT-001` through `INT-035`, `AI-007`).
- **Data Entities:** `integration_connections`, `oauth_tokens`, `mcp_servers`.
- **Primary Route:** `/app/integrations`.
- **Integrations & Triggers:** Registers dynamic tools inside **WASMSandbox** for **AI Employees**.
- **RBAC:** Admin.

---

## 10. Analytics (`/app/analytics`)
- **Module Purpose:** Operational telemetry, financial ROI calculation, and executive BI dashboarding.
- **Key Capabilities:** Autonomous Resolution Rate (ARR), MTTR, CSAT prediction, topic clustering heatmaps, cost-per-resolution calculator, automated PDF presentation exporter (`ANA-001` through `ANA-060`).
- **Data Entities:** `analytics_snapshots`, `topic_clusters`, `csat_scores`.
- **Primary Route:** `/app/analytics`.
- **Integrations & Triggers:** Aggregates execution data from **Inbox**, **Billing**, and **AI Observability**.
- **RBAC:** Admin, Supervisor, Viewer.

---

## 11. Billing (`/app/billing`)
- **Module Purpose:** Consumption metering, subscription management, and outcome-based financial billing.
- **Key Capabilities:** Hybrid pricing meter ($199/mo base + $0.50/resolution), automated resolution verification, real-time ROI savings counter, Stripe Customer Portal sync (`BIL-001` through `BIL-035`).
- **Data Entities:** `subscriptions`, `resolution_ledger`, `usage_meters`, `invoices`.
- **Primary Route:** `/app/settings/billing`.
- **Integrations & Triggers:** Listens to verified resolution events from **Inbox** and **AI Employees**.
- **RBAC:** SuperAdmin, Admin.

---

## 12. Security (`/app/security`)
- **Module Purpose:** Enterprise compliance vault, data privacy redaction, and access security management.
- **Key Capabilities:** SOC2 Type II compliance vault, HIPAA PII/PCI auto-redaction transformer, SAML SSO/2FA, Customer-Managed Keys (CMEK), master emergency bot kill-switch (`SEC-001` through `SEC-035`).
- **Data Entities:** `security_policies`, `sso_configs`, `audit_trail_events`.
- **Primary Route:** `/app/settings/security`.
- **Integrations & Triggers:** Intercepts all prompt payloads before sending to external **AI Models**.
- **RBAC:** SuperAdmin, Admin.

---

## 13. Developer Platform (`/app/developers`)
- **Module Purpose:** Extensibility platform for technical teams building custom tools, SDKs, and WebAssembly sandboxes.
- **Key Capabilities:** Scoped API key management, custom TypeScript/Python SDK generators, WASM sandbox resource governor (`SND-001` through `SND-025`).
- **Data Entities:** `api_keys`, `developer_apps`, `sandbox_limits`.
- **Primary Route:** `/app/developers`.
- **Integrations & Triggers:** Exposes platform APIs for custom enterprise client integrations.
- **RBAC:** Admin.

---

## 14. API (`/v1`)
- **Module Purpose:** High-performance REST, WebSockets, and GraphQL API gateway interface.
- **Key Capabilities:** Sub-10ms JWT authentication, real-time WebSockets token streaming, GraphQL query engine, HMAC-SHA256 webhook signatures (`13-API.md`).
- **Data Entities:** `api_logs`, `active_websockets`, `webhook_subscriptions`.
- **Primary Route:** `https://api.businessaios.com/v1`.
- **Integrations & Triggers:** Ingress boundary for **Web Widgets**, **Mobile SDKs**, and **Third-Party Webhooks**.
- **RBAC:** Scoped via API Tokens / JWT.

---

## 15. AI Playground (`/app/playground`)
- **Module Purpose:** Interactive testing environment for prompt engineering and model evaluation.
- **Key Capabilities:** Side-by-side multi-model comparison (GPT-4o vs Claude Sonnet vs o3-mini), token latency profiler, synthetic scenario runner (`AI-019`).
- **Data Entities:** `playground_sessions`, `test_scenarios`.
- **Primary Route:** `/app/playground`.
- **Integrations & Triggers:** Pulls prompt templates from **Prompt Studio** and pushes approved benchmarks to **AI Studio**.
- **RBAC:** Admin, Supervisor.

---

## 16. Prompt Studio (`/app/prompts`)
- **Module Purpose:** Git-style version-controlled prompt template repository and semantic diff viewer.
- **Key Capabilities:** Version history, side-by-side visual diff viewer, 1-click production rollbacks, A/B testing prompt manager (`21-Feedback-and-Versioning.md`).
- **Data Entities:** `prompt_templates`, `prompt_versions`, `ab_test_experiments`.
- **Primary Route:** `/app/prompts`.
- **Integrations & Triggers:** Feeds production prompts to **AI Employees** and **State Machine Engine**.
- **RBAC:** Admin, Supervisor.

---

## 17. Memory Studio (`/app/memory`)
- **Module Purpose:** Visual inspection and editing environment for the Agentic Memory Graph (AM-Graph).
- **Key Capabilities:** Cross-session entity relationship graph viewer, customer preference editor, TTL memory expiration rule manager (`FUT-001`, `AI-004`).
- **Data Entities:** `memory_nodes`, `entity_edges`, `ttl_rules`.
- **Primary Route:** `/app/memory`.
- **Integrations & Triggers:** Synchronizes customer entity facts between **CRM** and **AI Employees**.
- **RBAC:** Admin, Supervisor.

---

## 18. AI Observability (`/app/observability`)
- **Module Purpose:** Real-time AI SLA monitoring and evaluation board tracking system health and quality.
- **Key Capabilities:** Real-time metrics for **Latency**, **Hallucination %**, **Failure %**, **Token Cost**, **Confidence %**, and **Retrieval Accuracy (MRR)** (`22-AI-Telemetry-and-Observability.md`).
- **Data Entities:** `telemetry_spans`, `hallucination_logs`, `evaluation_scores`.
- **Primary Route:** `/app/observability`.
- **Integrations & Triggers:** Collects OpenTelemetry traces from **State Engine**; triggers alerts to **PagerDuty/Slack**.
- **RBAC:** Admin, Supervisor, Viewer.

---

## 19. Admin (`/app/admin`)
- **Module Purpose:** Master system administration, multi-tenant organization manager, and white-label agency portal.
- **Key Capabilities:** Multi-tenant sub-account provisioning, agency white-label domain configuration, global RBAC permission matrix, platform system status indicators (`ADM-001` through `ADM-035`).
- **Data Entities:** `organizations`, `sub_accounts`, `agency_profiles`, `system_health`.
- **Primary Route:** `/app/admin`.
- **Integrations & Triggers:** Controls master configuration across all 18 other modules.
- **RBAC:** SuperAdmin.

---

## Comprehensive 19-Module Architecture Interconnection Matrix

```
+---------------------------------------------------------------------------------------------------+
| MODULE INTERCONNECTIONS AND DEPENDENCY MATRIX                                                      |
+-------------------+-----------------------------------+-------------------------------------------+
| MODULE NAME       | INPUT DEPENDENCIES                | OUTPUT CONSUMERS                          |
+-------------------+-----------------------------------+-------------------------------------------+
| 1. AI Studio      | Prompt Studio, Knowledge Hub      | AI Employees, Workflows                   |
| 2. AI Employees   | AI Studio, CRM, Memory Studio     | Inbox, API Gateway, Telephony             |
| 3. Knowledge Hub  | Auto-Scraper, Uploads, Notion Sync| AI Employees, AI Studio, RAG Engine       |
| 4. CRM            | Shopify, Salesforce, Inbound Msg  | AI Employees, Inbox, Memory Studio        |
| 5. Inbox          | AI Employees, WebSockets API      | Analytics, Billing, Few-Shot RAG Vault    |
| 6. Workflows      | Node Palette, API Sandbox         | Automations, AI Employees                 |
| 7. Automations    | Webhook Listeners, Cron Timers    | Workflows, Outbound SMS/Email             |
| 8. Marketplace    | Developer Platform, Community     | AI Employees, Workflows                   |
| 9. Integrations   | OpenAPI Auto-Importer, MCP Servers| WASM Sandbox, AI Employees                |
| 10. Analytics     | Inbox, Billing, Observability     | Executive Dashboard, C-Suite PDF Reports  |
| 11. Billing       | Verified Resolutions from Inbox   | Stripe API, Customer Portal               |
| 12. Security      | KMS Keys, SAML SSO, PII Transformers| All API Ingress & Model Payloads       |
| 13. Developer Platform| WASM Sandbox, OpenAPI Specs   | External Third-Party Developer Tools      |
| 14. API Gateway   | Web Widgets, Mobile SDKs, Webhooks| AI Employees, Workflows, Inbox            |
| 15. AI Playground | Models (OpenAI, Anthropic, Gemini)| Prompt Studio, AI Studio                  |
| 16. Prompt Studio | AI Playground, Human Improvements | AI Employees, LangGraph Core Engine        |
| 17. Memory Studio | CRM Activity, Chat Threads        | AI Employees, Stateful Graph Engine       |
| 18. Observability | OpenTelemetry Spans, AI Auditor   | Admin Alerts, Analytics                   |
| 19. Admin         | Master System SuperAdmin Input    | All 18 Sub-System Workspaces              |
+-------------------+-----------------------------------+-------------------------------------------+
```

---

*End of Document 01-Module-Architecture-Map.md*
