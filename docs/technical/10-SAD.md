# BUSINESSAI OS — SYSTEM ARCHITECTURE DOCUMENT (SAD)
**Document ID:** `10-SAD.md`  
**Classification:** High-Level Enterprise System Architecture  
**Author:** BusinessAI OS Chief Architect & Technical Steering Committee  
**Date:** July 2026  

---

## 1. High-Level Enterprise System Architecture

BusinessAI OS is architected as an **Event-Driven, Stateful Multi-Agent System of Agency**. 

The system decouples real-time client edge connections from async tool execution queues, using Redis for high-speed state persistence and Kafka for immutable event streaming.

```mermaid
graph TD
    subgraph Edge & Client Layer
        WebWidget["Web Chat Widget (<15kb SDK)"]
        MobileSDK["Mobile iOS / Android SDKs"]
        VoiceEdge["Twilio / WebRTC Voice Edge"]
        SocialEdge["Meta / WhatsApp Cloud API"]
    end

    subgraph API Gateway & Ingress Layer
        KongGateway["Kong API Gateway / Envoy Ingress"]
        AuthService["OAuth2 / SAML / JWT Auth Service"]
        RateLimiter["Redis Token Bucket Rate Limiter"]
    end

    subgraph Core Application & Microservices Layer
        StateEngine["Stateful AI Agent Engine (LangGraph Core)"]
        InboxService["Human Agent Workspace Service"]
        RAGEngine["Hybrid RAG & Vector Engine"]
        WorkflowEngine["Visual Workflow Automation Service"]
        ToolSandbox["WASM / Docker Tool Sandbox (Saga Engine)"]
    end

    subgraph Storage & Infrastructure Layer
        PostgresDB[("PostgreSQL 16 (Primary DB + Multi-Tenant Schemas)")]
        RedisCache[("Redis Cluster (State, Caching & Sessions)")]
        QdrantVector[("Qdrant Vector DB (Hybrid Embeddings)")]
        KafkaStream[("Apache Kafka (Event Stream & Audit Logs)")]
    end

    WebWidget --> KongGateway
    MobileSDK --> KongGateway
    VoiceEdge --> KongGateway
    SocialEdge --> KongGateway

    KongGateway --> AuthService
    KongGateway --> RateLimiter
    KongGateway --> StateEngine

    StateEngine <--> RedisCache
    StateEngine --> RAGEngine
    StateEngine --> ToolSandbox
    StateEngine --> InboxService

    RAGEngine <--> QdrantVector
    ToolSandbox --> PostgresDB
    StateEngine --> KafkaStream
```

---

## 2. Technology Stack & Component Specifications

| Architecture Layer | Component Technology | Selection Rationale & Specification |
| :--- | :--- | :--- |
| **Frontend UI / SDK** | React 19 / Next.js 15 / TailwindCSS | Dynamic UI rendering, zero-dependency async widget script (<15kb gzipped). |
| **API Gateway** | Kong Gateway / Envoy Proxy | Sub-10ms JWT validation, CORS enforcement, and global rate-limiting. |
| **Agent State Engine** | Node.js (TypeScript) + LangGraph Core | Stateful cyclic graph execution, async event loop, native WebSockets. |
| **High-Performance Math**| Python 3.12 (FastAPI / PyTorch) | Async RAG embeddings, visual OCR extraction, and evaluation pipeline. |
| **Primary Relational DB**| PostgreSQL 16 (RDS Aurora Multi-AZ) | Strict ACID transactional compliance, JSONB schema support, row-level RBAC. |
| **Vector Store** | Qdrant Cloud Cluster | High-speed HNSW indexing, sparse/dense hybrid vector search, metadata filtering. |
| **Session & State Cache**| Redis 7.2 Cluster | Sub-2ms key-value lookup, distributed locks, state serialization. |
| **Event Bus & Messaging**| Apache Kafka / AWS MSK | High-throughput event-driven messaging, replayable audit logs. |
| **Code Sandbox** | WebAssembly (Wasmtime) / Docker | Isolated execution sandbox for running dynamic user/agent JS & Python scripts. |

---

## 3. Core Sub-System Interaction Sequences

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Gateway as API Gateway
    participant Agent as Agent State Engine
    participant Redis as Redis State Cache
    participant Sandbox as Saga Tool Sandbox
    participant System as Shopify API

    Customer->>Gateway: POST /v1/chat/turn (Message Payload)
    Gateway->>Agent: Route to Stateful Agent Pod
    Agent->>Redis: Fetch Active Session Graph State
    Redis-->>Agent: Returns Conversation State & Context
    Agent->>Agent: Evaluates Plan (LLM Reasoning + Tool Check)
    Agent->>Sandbox: Execute Tool: UpdateAddress(Order 10492)
    Sandbox->>System: POST /admin/api/orders/10492.json
    System-->>Sandbox: 200 OK (Address Updated)
    Sandbox-->>Agent: Tool Success Result Payload
    Agent->>Redis: Save Updated Session Graph State
    Agent-->>Customer: WebSocket Stream Response + Generative UI Component
```

---

## 4. Event-Driven Messaging Architecture (Kafka Topics)

```
+---------------------------------------------------------------------------------------------------+
| KAFKA EVENT STREAMING ARCHITECTURE                                                                |
+---------------------------+-----------------------------------+-----------------------------------+
| TOPIC NAME                | PRODUCER                          | CONSUMERS                         |
+---------------------------+-----------------------------------+-----------------------------------+
| `agent.conversations.raw` | Ingress API Gateway               | Agent State Engine, Telemetry     |
| `agent.actions.executed`  | Tool Execution Sandbox            | Audit Logging, Billing Meter      |
| `agent.escalations.queued`| Agent State Engine                | Human Inbox Workspace Service     |
| `agent.rag.indexed`       | RAG Ingestion Service             | Qdrant Vector Engine              |
| `billing.resolutions.billed`| Billing Meter Service           | Stripe Sync, Financial BI         |
+---------------------------+-----------------------------------+-----------------------------------+
```

---

## 5. Latency Budget Allocation (Target Turn: 1,500ms)

```mermaid
gantt
    title Sub-1.5s Webchat Response Latency Budget Breakdown
    dateFormat SS.SSS
    axisFormat %S.%L
    Ingress & Gateway Auth          :00.000, 00.050
    State Lookup & RAG Vector Search:00.050, 00.250
    LLM First Token Inference Stream :00.250, 00.850
    API Tool Execution Sandbox       :00.850, 01.350
    Egress WebSocket Rendering      :01.350, 01.450
```

---

*End of Document 10-SAD.md*
