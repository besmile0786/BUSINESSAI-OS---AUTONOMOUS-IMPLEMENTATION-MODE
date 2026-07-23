# BUSINESSAI OS — MASTER BACKEND ARCHITECTURE DOCUMENT
**Document ID:** `14-Backend-Architecture.md`  
**Classification:** Production NestJS Microservices Architecture & Engineering Specification  
**Author:** BusinessAI OS Backend Steering Board (Principal Backend Architect, NestJS Architect, Distributed Systems Engineer)  
**Date:** July 2026  

---

## 1. Executive Summary & Backend Philosophy

**BusinessAI OS** backend is built as a high-performance, modular, event-driven microservices architecture using **NestJS**, **TypeScript**, **PostgreSQL 16**, **Prisma ORM**, **Redis 7.2**, **RabbitMQ**, **OpenSearch**, and **AWS S3**.

### Core Backend Architectural Rules
1. **NestJS Modular Architecture:** Every microservice follows a strict clean architecture pattern: Controllers $\rightarrow$ Services $\rightarrow$ Repositories $\rightarrow$ Prisma Client $\rightarrow$ PostgreSQL.
2. **Turborepo Monorepo Organization:** Shared DTOs, types, utilities, and database schemas are stored in shared packages (`packages/db`, `packages/types`, `packages/common`), eliminating duplicate code.
3. **Event-Driven Decoupling:** Inter-service communication relies on **RabbitMQ** message brokers and Redis Pub/Sub, keeping HTTP REST API endpoints lightweight and non-blocking.
4. **Idempotency & Resilience:** All background job processors and Saga pattern steps implement strict idempotency keys (`Idempotency-Key`) and dead letter queues (DLQ).

```mermaid
graph TD
    Monorepo["BusinessAI OS Monorepo (`Turborepo + NestJS`)"] --> Apps["`apps/` (Ingress API Gateway & Admin App)"]
    Monorepo --> Services["`services/` (15 NestJS Microservices)"]
    Monorepo --> Packages["`packages/` (Shared DB, Types, Common DTOs)"]
    Monorepo --> Infra["`infra/` (Docker, Terraform, Kubernetes Charts)"]
```

---

## 2. Turborepo Monorepo Directory Architecture

```
BusinessAI OS Monorepo Layout:
├── apps/
│   ├── api-gateway/            # NestJS API Ingress Gateway (Port 3000)
│   ├── admin-dashboard/        # Next.js 15 Admin Workspace UI (Port 3001)
│   └── web-widget/             # Embeddable Web Chat SDK (<15kb gzipped)
├── services/
│   ├── auth-service/           # NestJS Auth & SAML SSO Service (Port 4001)
│   ├── org-service/            # Organization & Workspace Management (Port 4002)
│   ├── user-service/           # User & RBAC Permissions Service (Port 4003)
│   ├── crm-service/            # Contact & Company Management (Port 4004)
│   ├── conversation-service/   # Omnichannel Chat & WebSockets (Port 4005)
│   ├── ai-service/             # LangGraph Agent State Engine (Port 4006)
│   ├── knowledge-service/      # RAG Web Scraper & Chunk Indexer (Port 4007)
│   ├── workflow-service/       # Visual Workflow Execution Engine (Port 4008)
│   ├── billing-service/        # Resolution Metering & Stripe Portal (Port 4009)
│   ├── notification-service/   # Email, SMS & Slack Alerts (Port 4010)
│   ├── integration-service/    # MCP Server Discovery & Webhooks (Port 4011)
│   ├── marketplace-service/    # App Store & Recipe Exchange (Port 4012)
│   ├── analytics-service/      # BI Telemetry & OpenSearch Analytics (Port 4013)
│   ├── audit-service/          # Immutable Audit Log Vault (Port 4014)
│   └── file-service/           # Presigned S3 Media Uploader (Port 4015)
├── packages/
│   ├── db/                     # Prisma Schema & Client Wrapper (@businessai/db)
│   ├── types/                  # Shared TypeScript Interfaces (@businessai/types)
│   ├── common/                 # NestJS Filters, Interceptors, DTOs (@businessai/common)
│   └── logger/                 # OpenTelemetry Pino Logger (@businessai/logger)
└── infra/
    ├── docker/                 # Docker Compose local dev environment
    ├── terraform/              # AWS EKS, RDS Aurora & Redis IaC
    └── k8s/                    # Kubernetes Helm charts & HPA manifests
```

---

## 3. NestJS Standard Module Architecture

Every NestJS microservice enforces a unified internal folder structure:

```
src/
├── controllers/          # HTTP REST / gRPC Controllers
├── services/             # Core Business Logic Services
├── repositories/         # Prisma Database Repositories
├── dtos/                 # Class-Validator Request & Response DTOs
├── entities/             # Domain Entity Models
├── guards/               # Auth & RBAC Permission Guards
├── interceptors/         # Logging & Response Transformer Interceptors
├── filters/              # Global RFC 7807 Exception Filters
├── events/               # RabbitMQ Event Publishers & Handlers
├── jobs/                 # BullMQ Background Job Processors
└── module.ts             # NestJS Main Module Definition
```

### NestJS Global Exception Filter (RFC 7807 Problem Details)
```typescript
import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class ProblemDetailsExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    const problemPayload = {
      type: 'https://docs.businessaios.com/errors/' + (exception.code || 'internal_error'),
      title: exception.name || 'Internal Error',
      status,
      detail: exception.message || 'An unexpected server error occurred.',
      instance: ctx.getRequest().url,
      timestamp: new Date().toISOString(),
    };

    response.status(status).header('Content-Type', 'application/problem+json').json(problemPayload);
  }
}
```

---

## 4. 15 Microservices Architectural Specifications

```
+---------------------------------------------------------------------------------------------------+
| 15 MICROSERVICES NESTJS SPECIFICATION MATRIX                                                      |
+---+-------------------+-----------------------------------+--------------------+------------------+
| # | SERVICE           | PRIMARY NESTJS RESPONSIBILITY     | EVENT PUBLISHED    | RABBITMQ QUEUE   |
+---+-------------------+-----------------------------------+--------------------+------------------+
| 1 | API Gateway       | Ingress routing, JWT validation   | `api.request.raw`  | `queue:ingress`  |
| 2 | Auth Service      | SAML SSO, OAuth2, 2FA, JWT tokens | `user.authenticated`| `queue:auth`    |
| 3 | Org Service       | Orgs, workspaces, white-labeling  | `org.created`      | `queue:org`      |
| 4 | User Service      | User profile, RBAC role assignment| `user.role_updated`| `queue:users`    |
| 5 | CRM Service       | Contacts, companies, LTV tracking | `contact.updated`  | `queue:crm`      |
| 6 | Conversation Svc  | Omnichannel chat, WebSockets      | `chat.message_sent`| `queue:chat`     |
| 7 | AI Agent Engine   | LangGraph execution, state engine | `agent.resolution` | `queue:agent`    |
| 8 | Knowledge Service | Web scraper, chunking, RAG sync   | `rag.indexed`      | `queue:rag`      |
| 9 | Workflow Service  | Drag-and-drop node execution DAGs | `workflow.done`    | `queue:workflow` |
| 10| Billing Service   | Resolution metering & Stripe sync | `billing.invoiced` | `queue:billing`  |
| 11| Notification Svc  | SendGrid email, Twilio SMS, Slack | `notification.sent`| `queue:notify`   |
| 12| Integration Svc   | MCP server discovery, webhooks    | `webhook.dispatched`|`queue:integrations`|
| 13| Marketplace Svc   | App store plugins, template import| `plugin.installed` | `queue:plugins`  |
| 14| Analytics Service | OpenSearch BI telemetry, reports   | `report.generated` | `queue:analytics`|
| 15| Audit Service      | Immutable append-only audit log   | `audit.logged`     | `queue:audit`    |
+---+-------------------+-----------------------------------+--------------------+------------------+
```

---

## 5. Event-Driven Architecture (RabbitMQ & Dead Letter Queues)

```mermaid
graph TD
    Publisher["NestJS Publisher Microservice"] --> Exchange["RabbitMQ Topic Exchange: businessai.events"]
    
    Exchange -->|Routing Key: agent.resolution| Queue1["RabbitMQ Queue: queue:billing"]
    Exchange -->|Routing Key: agent.resolution| Queue2["RabbitMQ Queue: queue:analytics"]

    Queue1 --> Worker1["NestJS Billing Consumer Worker"]
    Worker1 -->|Success| Ack["ACK Message"]
    Worker1 -->|Error (Retries < 3)| Retry["Retry Queue (Exponential Backoff)"]
    Worker1 -->|Error (Retries >= 3)| DLQ["Dead Letter Queue (queue:billing:dlq)"]

    DLQ --> Alert["PagerDuty Alert & Developer Admin UI Inspection"]
```

---

## 6. Background Job Engine (BullMQ + Redis)

Background jobs (web crawling, batch emails, report generation) execute over **BullMQ queues** backed by Redis 7.2:

```typescript
// NestJS BullMQ Queue Processor Example
import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';

@Processor('web-scraping-queue')
export class ScraperConsumer {
  @Process('scrape-domain')
  async handleScrapeJob(job: Job<{ domainUrl: string; workspaceId: string }>) {
    console.log(`Processing scraping job ${job.id} for domain ${job.data.domainUrl}`);
    // Playwright Crawler Execution
    // ...
    return { status: 'completed', pagesIndexed: 142 };
  }
}
```

---

## 7. OpenSearch Search Architecture & Redis Caching

### OpenSearch High-Speed Full-Text Search
- **Primary Search Domain:** Global Command Palette (`Cmd+K`) searching across contacts, tickets, documents, and workflows in $<50\text{ms}$.
- **OpenSearch Index Schema:** `businessai-search-{workspace_id}` partitioned index.

### Redis Caching Topology (L1/L2 Cache)
- **L1 Cache:** In-Memory Node.js LRU cache (100MB cap per pod for hot settings).
- **L2 Cache:** Distributed Redis 7.2 Cluster:
  - `session:{conversation_id}`: Active LangGraph state (TTL: 24h).
  - `cache:sem:{query_hash}`: Semantic AI vector response cache (TTL: 7d).
  - `rate:{workspace_id}:tokens`: Sliding window token bucket for rate limits.

---

## 8. Presigned S3 File Upload Architecture

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Web UI
    participant FileSvc as File Microservice
    participant S3 as AWS S3 Encrypted Bucket

    User->>FileSvc: POST /v1/files/presigned-url (File Name, Type, Size)
    FileSvc->>FileSvc: Validate File Type (PDF/PNG/MP3) & Size (<25MB)
    FileSvc->>S3: Generate Presigned PUT URL (Expiration: 15 mins)
    FileSvc-->>User: Returns Presigned URL + File UUID
    User->>S3: Direct Binary Upload via PUT to Presigned URL
    S3-->>User: 200 OK Upload Success
```

---

## 9. Structured JSON Logging & OpenTelemetry Tracing

All NestJS services output structured JSON logs via **Pino** embedded with **OpenTelemetry `trace_id`** and `span_id`:

```json
{
  "level": 30,
  "time": 1721735400104,
  "pid": 1402,
  "hostname": "agent-pod-7749f",
  "service": "ai-service",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "workspace_id": "ws_10492",
  "msg": "LangGraph turn state transition completed successfully.",
  "duration_ms": 342
}
```

---

## 10. End-to-End Testing Strategy

```
+---------------------------------------------------------------------------------------------------+
| BACKEND TESTING FRAMEWORK MATRIX                                                                  |
+-------------------+-----------------------+-------------------------------------------------------+
| TESTING LEVEL     | FRAMEWORK TOOL        | TARGET ACCEPTANCE BENCHMARK                           |
+-------------------+-----------------------+-------------------------------------------------------+
| **Unit Tests**    | Jest / Vitest         | $\ge 85.0\%$ code coverage on services & repositories.|
| **Integration**   | Supertest + Testcontainers| 100% pass on NestJS controllers with live DB.     |
| **Contract**      | Pact.io               | Zero breaking changes between API Gateway & Services. |
| **Performance**   | k6                    | P95 latency $<800\text{ms}$ under 2,000 VUs.          |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

*End of Document 14-Backend-Architecture.md — Master Technical Specification*
