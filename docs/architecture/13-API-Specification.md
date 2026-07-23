# BUSINESSAI OS — MASTER API SPECIFICATION (OPENAPI 3.1)
**Document ID:** `13-API-Specification.md`  
**Classification:** Production API Contract & Integration Architecture Specification  
**Author:** BusinessAI OS API Architecture Board (Principal API Architect, OpenAPI 3.1 Lead, Enterprise Backend Architect)  
**Date:** July 2026  

---

## 1. Executive Summary & API Design Philosophy

**BusinessAI OS** provides an enterprise-grade, RESTful, event-driven, and OpenAPI 3.1-compliant API platform designed for high throughput, sub-10ms edge routing, and seamless developer extensibility.

### Core API Architectural Conventions
1. **OpenAPI 3.1 & RESTful Predictability:** Resource-oriented URLs, plural noun endpoints (`/v1/conversations`), standard HTTP verbs (`GET`, `POST`, `PATCH`, `DELETE`), and ISO-8601 UTC timestamps.
2. **Strict Semantic Error RFC 7807 Standard:** All error responses return uniform `application/problem+json` payloads detailing exact error codes and field validation errors.
3. **Idempotency & Replay Protection:** State-mutating `POST` and `PATCH` requests support `Idempotency-Key` headers to prevent double execution under network retries.
4. **Sub-10ms Edge Ingress & Token Buckets:** API Gateway enforces JWT signature validation and Redis token-bucket rate-limiting before routing payloads to internal microservices.

```mermaid
graph TD
    API["BusinessAI OS API Platform"] --> REST["1. RESTful Endpoints (OpenAPI 3.1 Specs)"]
    API --> Realtime["2. Realtime WebSockets Protocol (wss://api.businessaios.com/v1/stream)"]
    API --> Webhooks["3. Outbound Webhook Subscriptions (HMAC-SHA256 Signed)"]
    API --> MCP["4. Model Context Protocol (Anthropic MCP Tool Servers)"]
```

---

## 2. Authentication & Authorization Protocols

```
+---------------------------------------------------------------------------------------------------+
| API AUTHENTICATION & AUTHORIZATION SCHEMES                                                        |
+-------------------+-----------------------+-------------------+-----------------------------------+
| AUTH TYPE         | HEADER / SCHEME       | TARGET AUDIENCE   | EXPIRATION / LIFETIME             |
+-------------------+-----------------------+-------------------+-----------------------------------+
| **JWT Access**    | `Authorization: Bearer`| User Dashboard UI | Short-lived: 15 Minutes           |
| **Refresh Token** | HttpOnly Cookie       | Session Renewal   | Long-lived: 30 Days               |
| **API Keys**      | `Authorization: Bearer`| Enterprise SDKs &  | Persistent with custom expiration |
|                   | `bai_live_...`        | Background Jobs   | (Scoped RBAC Permissions)         |
| **OAuth2 / SSO**  | SAML 2.0 / OIDC       | Enterprise IdP    | Synchronized with Corporate IdP  |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 3. Core API Endpoint Groups & Specifications

### 3.1 Authentication Endpoint Group (`/v1/auth`)

#### Endpoint 1.1: User Login
- **Method / URL:** `POST /v1/auth/login`
- **Purpose:** Authenticates user credentials and issues short-lived JWT access token and 2FA challenge if enabled.
- **Rate Limit:** 10 requests / minute per IP.
- **Request Body (JSON):**
```json
{
  "email": "sarah.connor@brand.com",
  "password": "SuperSecretPassword123!"
}
```
- **Response 200 OK (JSON):**
```json
{
  "access_token": "eyJhbGciOiJKV1QiLCJhbGci...",
  "token_type": "Bearer",
  "expires_in": 900,
  "user": {
    "id": "usr_99841a0b",
    "email": "sarah.connor@brand.com",
    "role": "admin",
    "workspace_id": "ws_10492"
  }
}
```

---

### 3.2 AI & Agentic Execution Group (`/v1/ai`)

#### Endpoint 2.1: Execute Chat Message & Agent State Engine
- **Method / URL:** `POST /v1/ai/chat/message`
- **Purpose:** Ingests user message, executes RAG lookup, runs tool sandbox, and streams response payload.
- **Headers:** `Authorization: Bearer <API_Key>`, `Idempotency-Key: <UUID>`
- **Rate Limit:** 100 requests / minute.
- **Request Body (JSON):**
```json
{
  "conversation_id": "c7f9d8a1-3b4e-4f2a-8d1e-9a0b1c2d3e4f",
  "channel": "web_chat",
  "message": "I need to update the shipping address for Order #10492 to 456 Elm St, Austin TX",
  "stream": true
}
```
- **Response 200 OK (JSON):**
```json
{
  "message_id": "msg_001928374",
  "sender_type": "ai_agent",
  "sender_name": "Alex (Sales & Support Agent)",
  "content": "I have updated the shipping address for Order #10492 to 456 Elm St, Austin TX.",
  "generative_ui": {
    "type": "AddressFormWidget",
    "props": {
      "order_id": "10492",
      "updated_address": "456 Elm St, Austin TX",
      "status": "success"
    }
  },
  "confidence_score": 96.5,
  "resolution_billed": true,
  "tokens_used": 412
}
```

---

### 3.3 Knowledge Base & RAG Group (`/v1/knowledge`)

#### Endpoint 3.1: Scrape & Ingest Public Domain URL
- **Method / URL:** `POST /v1/knowledge/scrape`
- **Purpose:** Triggers async Playwright web crawler to scrape domain documentation and build RAG vector chunks.
- **Request Body (JSON):**
```json
{
  "domain_url": "https://docs.brand.com",
  "max_pages": 500,
  "auto_index": true
}
```
- **Response 202 Accepted (JSON):**
```json
{
  "job_id": "job_scrape_881920",
  "status": "processing",
  "estimated_time_seconds": 180,
  "message": "Scraper initialized. Tracking progress at /v1/knowledge/jobs/job_scrape_881920"
}
```

---

### 3.4 CRM & Contacts Group (`/v1/crm`)

#### Endpoint 4.1: Retrieve Unified Contact Profile
- **Method / URL:** `GET /v1/crm/contacts/{contact_id}`
- **Response 200 OK (JSON):**
```json
{
  "id": "cnt_10492a0b",
  "email": "sarah.connor@brand.com",
  "full_name": "Sarah Connor",
  "ltv_cents": 142000,
  "sentiment_score": 0.85,
  "tags": ["VIP", "High_LTV"],
  "custom_fields": {
    "preferred_channel": "WhatsApp",
    "shopify_customer_id": "cust_88192"
  },
  "created_at": "2026-07-01T10:00:00Z"
}
```

---

## 4. WebSockets Realtime Protocol (`wss://api.businessaios.com/v1/stream`)

### Stream Frame Architecture
Real-time token streaming and agent thinking states are transmitted over persistent WebSockets:

```json
{
  "event": "agent_stream_chunk",
  "conversation_id": "c7f9d8a1",
  "payload": {
    "token_delta": "I can help ",
    "thinking_step": "Searching Shopify API for Order #10492...",
    "is_final_chunk": false
  }
}
```

---

## 5. Webhook System & Event Subscriptions

Outbound webhooks emitted to enterprise client endpoints are cryptographically signed using **HMAC-SHA256**:

```
+---------------------------------------------------------------------------------------------------+
| WEBHOOK EVENT CATALOG                                                                             |
+---------------------------+-----------------------------------+-----------------------------------+
| EVENT TYPE                | TRIGGER CONDITION                 | PAYLOAD SUMMARY                   |
+---------------------------+-----------------------------------+-----------------------------------+
| `resolution.created`      | AI Agent resolves ticket (ARR +1) | Workspace ID, Order ID, Cost      |
| `human.escalated`         | Confidence drops below 80%        | Conversation ID, Reason, Summary  |
| `knowledge.indexed`       | Scraper finishes 100% indexing    | Document Count, Chunk Total       |
| `audit.security_alert`    | Prompt injection attack blocked   | IP Address, Offending Payload     |
+---------------------------+-----------------------------------+-----------------------------------+
```

### Signature Header Format
- `X-BusinessAI-Signature: t=1721735400,v1=9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c`

---

## 6. Unified RFC 7807 Error Model

All error responses strictly comply with **RFC 7807 Problem Details** formatting:

```json
{
  "type": "https://docs.businessaios.com/errors/invalid_tool_parameters",
  "title": "Invalid Tool Parameters",
  "status": 400,
  "detail": "The shipping address parameter 'zip_code' is missing required 5-digit format.",
  "instance": "/v1/ai/chat/message",
  "code": "ERR_INVALID_TOOL_ARGS",
  "invalid_params": [
    {
      "name": "zip_code",
      "reason": "Must match regex ^[0-9]{5}$"
    }
  ]
}
```

---

## 7. SDK & Client Integration Strategy

Official SDKs are auto-generated from the master OpenAPI 3.1 specification:
- **TypeScript / Node.js:** `@businessai/sdk` (npm)
- **Python:** `businessai-sdk` (PyPI)
- **PHP:** `businessai/sdk` (Packagist)
- **Go:** `github.com/businessai/sdk-go`

---

*End of Document 13-API-Specification.md — Master Technical Specification*
