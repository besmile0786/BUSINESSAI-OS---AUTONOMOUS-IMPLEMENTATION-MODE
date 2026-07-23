# BUSINESSAI OS — MASTER SYSTEM ARCHITECTURE DOCUMENT (SAD)
**Document ID:** `10-System-Architecture.md`  
**Classification:** Enterprise Systems Architecture & Infrastructure Specification  
**Author:** BusinessAI OS Architecture Review Board (Principal Software Architect, Principal AI Architect, Cloud Solutions Architect, Security Architect, DevOps Architect)  
**Date:** July 2026  

---

## 1. Executive Summary & Architecture Philosophy

**BusinessAI OS** is architected as a high-scale, multi-tenant, event-driven **System of Agency**. 

### Architectural Core Principles
1. **Decoupled Real-Time Edge Ingress:** Real-time WebSockets and WebRTC edge proxies are decoupled from async background worker queues via Apache Kafka and Redis cluster memory.
2. **Deterministic State Graph Execution:** Non-deterministic LLM inference is strictly bounded by LangGraph state machines, PII redaction transformers, and two-phase commit Saga transaction rollbacks.
3. **Database-Per-Domain Ownership:** Microservices own their logical database schemas exclusively; cross-service data communication occurs via async Kafka event streams or gRPC contracts.
4. **Sub-600ms Telephony & Sub-800ms Web Latency:** High-throughput streaming token pipelines, speculative tool pre-execution, and semantic vector caching guarantee low latency.

```mermaid
graph TD
    SAD["Master System Architecture"] --> HighLevel["1. High-Level Architecture & Lifecycle Flow"]
    SAD --> Services["2. 19 Core Microservices Breakdown"]
    SAD --> AIArch["3. Deep AI & RAG Engine Architecture"]
    SAD --> Infra["4. Multi-Tenancy, Security, Event Bus & ADRs"]
```

---

## 2. High-Level Architecture & Flow Diagrams

### 2.1 Overall Platform Architecture

```mermaid
graph TD
    subgraph Client & Ingress Edge
        WebSDK["Web Chat Widget (<15kb SDK)"]
        VoiceEdge["Twilio / WebRTC SIP Edge"]
        SocialEdge["Meta / WhatsApp Cloud API"]
        KongGateway["Kong API Gateway & Envoy Ingress"]
    end

    subgraph Service Mesh (gRPC & REST)
        AuthSvc["Identity & Auth Service"]
        AgentSvc["AI Agent State Engine"]
        RAGSvc["Knowledge Base RAG Service"]
        CRMSvc["CRM Contact Service"]
        SagaSvc["Tool Sandbox Saga Orchestrator"]
        InboxSvc["Human Handoff Workspace"]
    end

    subgraph Messaging & Cache Layer
        KafkaBus[("Apache Kafka Event Bus")]
        RedisCluster[("Redis Cluster (State, Sessions & Rate-Limits)")]
    end

    subgraph Enterprise Data Layer
        PostgreSQL[("AWS Aurora PostgreSQL (Multi-AZ Multi-Tenant DB)")]
        QdrantDB[("Qdrant Vector DB (Hybrid Embeddings)")]
        S3Storage[("AWS S3 (Encrypted Document & Audio Storage)")]
    end

    WebSDK --> KongGateway
    VoiceEdge --> KongGateway
    SocialEdge --> KongGateway

    KongGateway --> AuthSvc
    KongGateway --> AgentSvc

    AgentSvc <--> RedisCluster
    AgentSvc --> RAGSvc
    AgentSvc --> SagaSvc
    AgentSvc --> InboxSvc

    RAGSvc <--> QdrantDB
    SagaSvc --> PostgreSQL
    AgentSvc --> KafkaBus
    KafkaBus --> S3Storage
```

---

### 2.2 Ingress Request Lifecycle Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as End Customer
    participant Edge as Kong API Gateway
    participant Auth as Identity Service
    participant Agent as AI Agent Engine
    participant Redis as Redis State Cache
    participant LLM as Dynamic Model Router

    User->>Edge: POST /v1/chat/message (Bearer Token + Payload)
    Edge->>Auth: Validate JWT & Rate Limit (Sub-5ms)
    Auth-->>Edge: Token Valid (Workspace ID, Role)
    Edge->>Agent: Route to Agent Pod
    Agent->>Redis: Fetch Active Session Graph State
    Redis-->>Agent: Returns Conversation State
    Agent->>LLM: Stream Prompt (Claude 3.5 Sonnet / o3-mini)
    LLM-->>Agent: Stream Token Payload
    Agent->>Redis: Save Updated Session Graph
    Agent-->>User: Stream WebSocket Output + Generative UI Component
```

---

### 2.3 AI Request Lifecycle & Tool Execution Flow

```mermaid
sequenceDiagram
    autonumber
    participant Agent as Agent State Engine
    participant RAG as RAG Service
    participant Saga as Saga Tool Sandbox
    participant System as Shopify / Stripe API

    Agent->>RAG: Hybrid Search (BM25 + Dense Qdrant + Cohere Re-Rank)
    RAG-->>Agent: Return Top-3 Grounded Chunks
    Agent->>Agent: Evaluate Plan & Confidence Score (Score: 96.5%)
    Agent->>Saga: Request Tool Exec: update_shipping_address(Order 10492)
    Saga->>System: POST /admin/api/orders/10492.json
    System-->>Saga: 200 OK (Address Updated)
    Saga-->>Agent: Tool Success Payload
    Agent-->>Agent: Self-Audit Reflection Check (Pass)
```

---

### 2.4 Authentication & SAML SSO Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Admin User
    participant App as React App
    participant Auth as Identity Service
    participant IdP as Enterprise Okta / SAML IdP

    User->>App: Click "Login with SAML SSO"
    App->>Auth: GET /auth/saml/login?domain=brand.com
    Auth-->>App: Redirect to Okta IdP Login URL
    User->>IdP: Authenticate via Corporate Credentials
    IdP-->>Auth: SAML Assertion Response (POST /auth/saml/callback)
    Auth->>Auth: Validate Assertion & Issue Session JWT
    Auth-->>App: Redirect to Dashboard with Secure HttpOnly Cookie
```

---

## 3. Core Microservices Breakdown (19 Microservices)

```
+---------------------------------------------------------------------------------------------------+
| 19 CORE MICROSERVICES ARCHITECTURAL SPECIFICATION                                                 |
+----+-----------------------+-----------------------------------+----------------------------------+
| #  | SERVICE NAME          | PRIMARY RESPONSIBILITY            | DATABASE OWNERSHIP               |
+----+-----------------------+-----------------------------------+----------------------------------+
| 1  | Identity Service      | Auth, JWT, SAML SSO, 2FA, OAuth2  | PostgreSQL (`users`, `tokens`)   |
| 2  | Organization Service  | Multi-tenant orgs & sub-accounts  | PostgreSQL (`organizations`)     |
| 3  | Workspace Service     | Workspace domain & branding config| PostgreSQL (`workspaces`)        |
| 4  | User Service          | User profile & RBAC permissions   | PostgreSQL (`users`, `roles`)    |
| 5  | CRM Service           | Unified contact profiles & LTV    | PostgreSQL (`contacts`)          |
| 6  | Knowledge Base Service| Scraping, vector indexing & RAG   | Qdrant DB + S3 (`documents`)     |
| 7  | AI Agent Service      | LangGraph state graph execution   | Redis Cluster (`sessions`)       |
| 8  | Memory Service        | Agentic Memory Graph (AM-Graph)   | Redis + PostgreSQL (`memory`)    |
| 9  | Prompt Service        | Prompt templates & version diffs  | PostgreSQL (`prompts`)           |
| 10 | Conversation Service  | Omnichannel chat & WebSockets     | PostgreSQL (`messages`)          |
| 11 | Workflow Service      | Drag-and-drop node execution DAGs | PostgreSQL (`workflows`)         |
| 12 | Analytics Service     | Operational BI, MTTR, ARR metrics | Snowflake / BigQuery Warehouse   |
| 13 | Billing Service       | Outcome usage metering & Stripe   | PostgreSQL (`resolutions`)       |
| 14 | Notification Service  | Email, SMS, Slack, Web push alerts| Redis Queue (`notifications`)    |
| 15 | Marketplace Service   | App store plugins & templates     | PostgreSQL (`marketplace`)       |
| 16 | Integration Service   | OpenAPI importer & MCP Servers    | PostgreSQL (`integrations`)      |
| 17 | Audit Service         | Append-only immutable system logs | AWS S3 / Elasticsearch Vault     |
| 18 | Search Service        | Sub-50ms Global Command (`Cmd+K`)  | Elasticsearch / Qdrant           |
| 19 | File Service          | PDF, document & voice MP3 storage | AWS S3 Bucket Encrypted          |
+----+-----------------------+-----------------------------------+----------------------------------+
```

---

## 4. AI Engine Architecture & RAG Pipeline

```mermaid
graph TD
    Query["User Query Ingress"] --> Hybrid["1. Hybrid Vector RAG (BM25 + Qdrant Dense)"]
    Hybrid --> ReRank["2. Cohere Cross-Encoder Re-Ranker"]
    ReRank --> Assembly["3. Dynamic Context Prompt Assembler"]
    Assembly --> Router["4. Model Router (o3-mini / Claude 3.5 / Gemini)"]
    Router --> Eval["5. Self-Reflective Hallucination Audit"]
    Eval --> Execution["6. Tool Execution Sandbox (Saga Engine)"]
```

---

## 5. Multi-Tenancy & Data Isolation

```
+---------------------------------------------------------------------------------------------------+
| MULTI-TENANCY ISOLATION TIERS                                                                     |
+-------------------+-----------------------+-------------------------------------------------------+
| TENANT TIER       | DATABASE ARCHITECTURE | ISOLATION SPECIFICATION                               |
+-------------------+-----------------------+-------------------------------------------------------+
| Starter / SMB     | Shared PostgreSQL DB  | Schema-level `workspace_id` isolation + Row-Level     |
|                   |                       | Security (RLS) policies.                              |
| Growth            | Schema-Per-Tenant     | Dedicated logical PostgreSQL schema per customer.     |
| Enterprise        | Dedicated Single-VPC  | Physically isolated RDS Aurora DB + Customer-Managed |
|                   |                       | Encryption Keys (CMEK AWS KMS).                       |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 6. Event-Driven Architecture (Kafka Bus & Dead Letter Queue)

```mermaid
graph LR
    Prod["Microservice Producer"] --> Kafka["Apache Kafka Topic: agent.events"]
    Kafka --> Cons["Worker Consumer Pod"]
    Cons -->|Success| Complete["Acknowledge Message Offset"]
    Cons -->|Error (Retry < 3)| RetryQueue["Kafka Retry Topic (Exponential Backoff)"]
    Cons -->|Error (Retry >= 3)| DLQ["Dead Letter Queue (DLQ Topic)"]
    DLQ --> Alert["PagerDuty & Developer Inspection Alert"]
```

---

## 7. Security Architecture & Threat Defense

```
+---------------------------------------------------------------------------------------------------+
| SECURITY & COMPLIANCE ARCHITECTURE MATRIX                                                        |
+-------------------+-----------------------+-------------------------------------------------------+
| SECURITY DOMAIN   | IMPLEMENTED PROTOCOL  | ARCHITECTURAL SPECIFICATION                           |
+-------------------+-----------------------+-------------------------------------------------------+
| Encryption        | AES-256 / TLS 1.3     | All S3 buckets, PostgreSQL RDS, and Redis encrypted.  |
| PII Masking       | Client-Side Regex/NER | Redacts credit cards (Luhn verified) and SSNs.        |
| Secret Vault      | HashiCorp Vault       | Dynamic short-lived API keys & credentials.           |
| Bot Kill-Switch   | Master Emergency API  | `POST /v1/admin/emergency-stop` halts AI globally.    |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 8. Scalability Strategy

- **API Gateway Scaling:** Kong Gateway autoscales horizontally up to 100 pods handling 50,000 req/sec.
- **AI Worker Scaling:** Kubernetes HPA scales Agent State Pods based on active WebSocket connections.
- **Database Scaling:** PostgreSQL Amazon Aurora Multi-AZ with 5 Read Replicas handling read queries.

---

## 9. Architecture Decision Records (ADRs)

### ADR-001: Selection of LangGraph for Stateful Multi-Agent Execution
- **Status:** Approved.
- **Context:** BusinessAI OS requires cyclical multi-turn execution graphs with human-in-the-loop state interrupts.
- **Decision:** Adopt **LangGraph Core (TypeScript)** over custom state machines or AutoGen.
- **Consequences:** Enables native state serialization to Redis; standardized agent handoff protocols.

### ADR-002: Native Support for Anthropic Model Context Protocol (MCP)
- **Status:** Approved.
- **Context:** Tool integration fragmentation across custom OpenAPI converters created technical debt.
- **Decision:** Adopt **Model Context Protocol (MCP)** as the standard tool discovery protocol.
- **Consequences:** Instantly connects BusinessAI OS agents to 1,000+ open-source MCP tool servers.

---

## 10. Technical Risks & Mitigation Strategies

```
+-----------------------------------+-----------------------+-----------------------------------+
| TECHNICAL RISK                    | SEVERITY LEVEL        | ARCHITECTURAL MITIGATION          |
+-----------------------------------+-----------------------+-----------------------------------+
| LLM Provider Latency Outages      | HIGH                  | Multi-provider sub-1.5s automatic |
|                                   |                       | failover router.                  |
| Multi-Tool Transaction Failures   | HIGH                  | Idempotent Saga Orchestrator      |
|                                   |                       | with compensating rollbacks.      |
| Rogue Agent Loops / High Expenses | MEDIUM                | Hard token spend cap ($2.00/thread)|
|                                   |                       | and execution time budget.        |
+-----------------------------------+-----------------------+-----------------------------------+
```

---

## 11. Future Evolution Architecture

The system architecture natively supports future channel expansion via isolated Ingress Adapter Microservices:

```mermaid
graph TD
    ChannelIngress["Future Channel Adapters"] --> Adapter1["WhatsApp Business Cloud Adapter"]
    ChannelIngress --> Adapter2["Instagram DM Meta Adapter"]
    ChannelIngress --> Adapter3["Telegram Bot API Adapter"]
    ChannelIngress --> Adapter4["WebRTC Voice Telephony Adapter"]

    Adapter1 & Adapter2 & Adapter3 & Adapter4 --> StandardIngress["Normalized JSON Message Payload"]
    StandardIngress --> CoreEngine["Core Agent State Engine"]
```

---

*End of Document 10-System-Architecture.md — Master Technical SAD*
