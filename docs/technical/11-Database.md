# BUSINESSAI OS — DATABASE SCHEMA & DATA ARCHITECTURE
**Document ID:** `11-Database.md`  
**Classification:** Database Architecture & Production SQL DDL Specification  
**Author:** BusinessAI OS Lead Database Architect  
**Date:** July 2026  

---

## 1. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    WORKSPACES ||--o{ USERS : contains
    WORKSPACES ||--o{ CONTACTS : manages
    WORKSPACES ||--o{ CONVERSATIONS : owns
    WORKSPACES ||--o{ WORKFLOWS : executes
    CONTACTS ||--o{ CONVERSATIONS : initiates
    CONVERSATIONS ||--o{ MESSAGES : contains
    CONVERSATIONS ||--o{ RESOLUTIONS : generates
    CONVERSATIONS ||--o{ AUDIT_LOGS : tracks
```

---

## 2. PostgreSQL Production SQL DDL Specifications

```sql
-- Enable UUID and Vector Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. WORKSPACES (Multi-Tenant Master Table)
CREATE TABLE workspaces (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    custom_domain VARCHAR(255) UNIQUE,
    plan_tier VARCHAR(50) NOT NULL DEFAULT 'starter', -- starter, growth, enterprise
    billing_status VARCHAR(50) NOT NULL DEFAULT 'active',
    monthly_resolution_cap INT NOT NULL DEFAULT 300,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. USERS (Human Operators & Admins)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'agent', -- superadmin, admin, supervisor, agent
    status VARCHAR(50) NOT NULL DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. CONTACTS (Unified CRM Customer Profiles)
CREATE TABLE contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    email VARCHAR(255),
    phone VARCHAR(50),
    full_name VARCHAR(255),
    ltv_cents BIGINT DEFAULT 0,
    sentiment_score NUMERIC(3,2) DEFAULT 0.00,
    tags TEXT[] DEFAULT '{}',
    custom_fields JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_workspace_email UNIQUE (workspace_id, email)
);

-- 4. CONVERSATIONS (Omnichannel Conversation Threads)
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
    assigned_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    channel VARCHAR(50) NOT NULL, -- web_chat, email, sms, whatsapp, voice
    status VARCHAR(50) NOT NULL DEFAULT 'bot_handling', -- bot_handling, human_escalated, resolved
    priority VARCHAR(50) NOT NULL DEFAULT 'medium',
    confidence_score NUMERIC(5,2) DEFAULT 100.00,
    summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. MESSAGES (Individual Message Turns)
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_type VARCHAR(50) NOT NULL, -- end_user, ai_agent, human_agent, system
    sender_id VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    generative_ui_payload JSONB,
    tokens_used INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. RESOLUTIONS (Outcome-Based Billing Records)
CREATE TABLE resolutions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    resolution_type VARCHAR(100) NOT NULL, -- address_updated, refund_processed, tracking_provided
    verified_by_user BOOLEAN DEFAULT TRUE,
    cost_cents INT NOT NULL DEFAULT 50, -- $0.50 resolution billing
    billed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

## 3. Redis Key Topology & Caching Architecture

```
+---------------------------------------------------------------------------------------------------+
| REDIS KEY topology SPECIFICATION                                                                  |
+-----------------------------------+-----------------------+-------------------+-------------------+
| KEY PATTERN                       | DATA STRUCTURE        | TTL DURATION      | PURPOSE           |
+-----------------------------------+-----------------------+-------------------+-------------------+
| `session:{conversation_id}:state` | Hash (JSON Serialized)| 24 Hours          | Active graph state|
| `rate:{workspace_id}:tokens`      | String (Token Bucket) | 1 Minute          | API Rate limit    |
| `cache:sem:{query_hash}`          | String (JSON Payload) | 7 Days            | Semantic AI cache |
| `presence:user:{user_id}`         | String (Status)       | 60 Seconds        | Human agent online|
+-----------------------------------+-----------------------+-------------------+-------------------+
```

---

## 4. Qdrant Vector Collection Payload Schema

```json
{
  "collection_name": "workspace_knowledge_v1",
  "vector_size": 1536,
  "distance_metric": "Cosine",
  "payload_schema": {
    "workspace_id": "uuid",
    "document_id": "uuid",
    "chunk_id": "integer",
    "content": "string",
    "source_url": "string",
    "access_level": "public | internal"
  }
}
```

---

*End of Document 11-Database.md*
