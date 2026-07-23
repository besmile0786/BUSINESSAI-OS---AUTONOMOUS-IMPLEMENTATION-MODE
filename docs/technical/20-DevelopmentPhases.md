# BUSINESSAI OS — DEVELOPMENT PHASES & SPRINT ROADMAP
**Document ID:** `20-DevelopmentPhases.md`  
**Classification:** Engineering Sprint Plan & Work Breakdown Structure (WBS)  
**Author:** BusinessAI OS VP of Engineering & Program Management  
**Date:** July 2026  

---

## 1. 12-Week MVP Engineering Timeline

```mermaid
gantt
    title BusinessAI OS 12-Week MVP Build Schedule
    dateFormat  YYYY-MM-DD
    section Phase 1: Core Foundation
    DB Schema & Redis Keyspace        :2026-08-01, 14d
    API Gateway & Auth Setup          :2026-08-07, 14d
    section Phase 2: AI Engine & RAG
    LangGraph State Machine Execution :2026-08-15, 21d
    Qdrant Hybrid RAG & Scraper       :2026-08-22, 14d
    section Phase 3: Tool Sandbox & UI
    Shopify/Stripe Tool Sandbox       :2026-09-01, 14d
    Generative UI Widget (<15kb SDK)  :2026-09-08, 14d
    section Phase 4: HITL, Billing & Launch
    Human Agent Inbox & Debugger      :2026-09-15, 14d
    Outcome Billing Meter & Security   :2026-09-22, 14d
    End-to-End QA & Beta Deployment   :2026-10-01, 14d
```

---

## 2. Work Breakdown Structure (WBS) by Sprint Phase

```
+---------------------------------------------------------------------------------------------------+
| MVP WBS MILESTONE SCHEDULE                                                                        |
+-------------------+-----------------------------------+-------------------+-----------------------+
| SPRINT PHASE      | KEY DELIVERABLES                  | TARGET DATES      | COMPLETION ACCEPTANCE |
+-------------------+-----------------------------------+-------------------+-----------------------+
| **Phase 1**       | PostgreSQL DDL, Redis Keyspaces,  | Weeks 1 – 3       | DB migrations clean;  |
| Foundation        | API Gateway, Auth Microservice    |                   | JWT Auth sub-10ms.    |
+-------------------+-----------------------------------+-------------------+-----------------------+
| **Phase 2**       | LangGraph Core Engine, MCP Client,| Weeks 4 – 6       | State machine passes  |
| AI Engine & RAG   | 3-Min Website Scraper, Hybrid RAG |                   | 50 synthetic evals.   |
+-------------------+-----------------------------------+-------------------+-----------------------+
| **Phase 3**       | Shopify/Stripe Tool Sandbox, Saga | Weeks 7 – 9       | Sandbox executes in   |
| Tool Sandbox & UI | Pattern Rollbacks, Widget SDK     |                   | <3.0s; SDK <15kb.     |
+-------------------+-----------------------------------+-------------------+-----------------------+
| **Phase 4**       | Human Inbox, Time-Travel Debugger,| Weeks 10 – 12     | ARR >= 65% in beta;   |
| HITL & Launch     | Hybrid Outcome Billing, QA Launch |                   | SOC2 compliance ready.|
+-------------------+-----------------------------------+-------------------+-----------------------+
```

---

## 3. Engineering Resource Allocation & Team Structure

```mermaid
graph TD
    VP["VP of Engineering / Lead Architect"] --> Tech1["Team 1: AI Engine & RAG (2 ML Engs)"]
    VP --> Tech2["Team 2: Platform & Microservices (3 Backend Engs)"]
    VP --> Tech3["Team 3: Frontend & Widget SDK (2 Frontend Engs)"]
    VP --> Tech4["Team 4: Infrastructure & QA (1 DevOps + 1 QA Eng)"]
```

---

## 4. Risk Management Matrix

```
+-----------------------------------+-----------------------+-----------------------------------+
| IDENTIFIED TECHNICAL RISK         | RISK SEVERITY         | MITIGATION ACTION PLAN            |
+-----------------------------------+-----------------------+-----------------------------------+
| LLM Provider Latency Outages      | HIGH                  | Multi-provider automatic failover |
|                                   |                       | (OpenAI -> Anthropic -> Gemini).  |
+-----------------------------------+-----------------------+-----------------------------------+
| API Sandbox Timeout Spikes        | MEDIUM                | 2,000ms hard wall-clock timeout & |
|                                   |                       | asynchronous tool retry queues.   |
+-----------------------------------+-----------------------+-----------------------------------+
| Customer Website Scraping Errors  | MEDIUM                | Fallback RSS/Sitemap crawler &    |
|                                   |                       | manual document drop importer.    |
+-----------------------------------+-----------------------+-----------------------------------+
```

---

*End of Document 20-DevelopmentPhases.md — Complete Technical Specification Suite*
