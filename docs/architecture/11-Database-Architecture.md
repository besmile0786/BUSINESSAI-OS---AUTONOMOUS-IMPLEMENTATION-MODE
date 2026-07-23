# BUSINESSAI OS — MASTER DATABASE ARCHITECTURE DOCUMENT
**Document ID:** `11-Database-Architecture.md`  
**Classification:** Production Database Architecture & Data Engineering Specification  
**Author:** BusinessAI OS Database Steering Board (Principal Database Architect, PostgreSQL Expert, Prisma Architect, AI Data Engineer)  
**Date:** July 2026  

---

## 1. Executive Summary & Database Philosophy

**BusinessAI OS** database architecture is designed for **petabyte-scale throughput, strict multi-tenant isolation, sub-10ms transactional reads, and high-dimensional vector search**.

### Core Database Architecture Principles
1. **PostgreSQL 16 as the Relational Source of Truth:** Unifying transactional state, relational integrity, JSONB semi-structured documents, and row-level security (RLS).
2. **Prisma ORM for Type-Safe Schema Evolution:** Type-safe database queries, declarative schema definitions, and automated zero-downtime migration pipelines.
3. **Hybrid High-Dimensional Vector Architecture:** Leveraging `pgvector` for inline operational embeddings and **Qdrant Cloud** for high-throughput enterprise HNSW vector search with Cohere re-ranking.
4. **Strict Multi-Tenant Row-Level Security (RLS):** Logical data isolation enforced directly at the database engine layer via `tenant_id` context session variables.

```mermaid
graph TD
    DBArch["Master Database Architecture"] --> Relational["1. Relational Core (PostgreSQL 16 RDS Aurora)"]
    DBArch --> ORM["2. Prisma Schema & Migration Engine"]
    DBArch --> Vector["3. Vector & RAG Storage (pgvector + Qdrant)"]
    DBArch --> Security["4. Multi-Tenant Security & Row-Level Security (RLS)"]
```

---

## 2. Strategic Database Selection & Rationale

```
+---------------------------------------------------------------------------------------------------+
| DATABASE TECHNOLOGY SELECTION MATRIX                                                              |
+-------------------+-----------------------+-------------------+-----------------------------------+
| TECHNOLOGY CHOICE | PRIMARY ROLE          | ALTERNATIVES      | SELECTION RATIONALE               |
+-------------------+-----------------------+-------------------+-----------------------------------+
| **PostgreSQL 16** | Core Relational DB    | MySQL 8, CockroachDB| Native JSONB, RLS security, pgvector|
|                   |                       |                   | extension, Aurora Multi-AZ scale.|
| **Prisma ORM**    | Type-Safe Query Engine| TypeORM, Drizzle  | Auto-generated TypeScript types,  |
|                   | & Migrations          |                   | schema declarativeness, migrations|
| **pgvector**      | Inline Vector Storage | Pinecone, Milvus  | ACID-compliant vector queries    |
|                   |                       |                   | co-located with relational state. |
| **Qdrant Cloud**  | High-Scale HNSW Vector| Weaviate, Chroma  | Sub-10ms similarity search over   |
|                   | Enterprise RAG        |                   | 100M+ high-dimensional embeddings.|
| **Redis 7.2**     | Session State & Caching| Memcached        | Sub-2ms key-value lookup, Pub/Sub,|
|                   |                       |                   | token bucket rate limiting.       |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 3. Comprehensive Entity-Relationship Diagrams (ERDs)

### 3.1 Authentication & Multi-Tenant Core ERD

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ WORKSPACES : owns
    WORKSPACES ||--o{ USERS : contains
    WORKSPACES ||--o{ ROLES : defines
    ROLES ||--o{ USER_ROLES : assigns
    USERS ||--o{ USER_ROLES : receives
    ROLES ||--o{ ROLE_PERMISSIONS : includes
```

### 3.2 CRM & Contact Architecture ERD

```mermaid
erDiagram
    WORKSPACES ||--o{ COMPANIES : manages
    COMPANIES ||--o{ CONTACTS : employs
    WORKSPACES ||--o{ CONTACTS : owns
    CONTACTS ||--o{ CONVERSATIONS : initiates
    CONTACTS ||--o{ CONTACT_TAGS : tagged
```

### 3.3 AI Agent, Knowledge Base & RAG ERD

```mermaid
erDiagram
    WORKSPACES ||--o{ AI_AGENTS : deploys
    WORKSPACES ||--o{ KNOWLEDGE_DOCUMENTS : ingests
    KNOWLEDGE_DOCUMENTS ||--o{ DOCUMENT_CHUNKS : splits
    DOCUMENT_CHUNKS ||--o{ VECTOR_EMBEDDINGS : embeds
    AI_AGENTS ||--o{ PROMPT_VERSIONS : uses
```

### 3.4 Conversations & Outcomes ERD

```mermaid
erDiagram
    WORKSPACES ||--o{ CONVERSATIONS : owns
    CONVERSATIONS ||--o{ MESSAGES : contains
    CONVERSATIONS ||--o{ RESOLUTIONS : generates
    CONVERSATIONS ||--o{ AUDIT_LOGS : logs
```

---

## 4. Prisma Schema Specification (`schema.prisma`)

```prisma
// BUSINESSAI OS — MASTER PRISMA SCHEMA (V1.0)
datasource db {
  provider   = "postgresql"
  url        = env("DATABASE_URL")
  extensions = [pgvector(map: "vector")]
}

generator client {
  provider        = "prisma-client-js"
  previewFeatures = ["postgresqlExtensions", "multiSchema"]
}

// 1. ORGANIZATIONS (Parent Enterprise Entity)
model Organization {
  id               String      @id @default(uuid()) @db.Uuid
  name             String      @db.VarChar(255)
  slug             String      @unique @db.VarChar(255)
  customDomain     String?     @unique @map("custom_domain") @db.VarChar(255)
  createdAt        DateTime    @default(now()) @map("created_at") @db.Timestamptz
  updatedAt        DateTime    @updatedAt @map("updated_at") @db.Timestamptz
  deletedAt        DateTime?   @map("deleted_at") @db.Timestamptz
  workspaces       Workspace[]

  @@map("organizations")
}

// 2. WORKSPACES (Tenant Workspace Entity)
model Workspace {
  id                   String              @id @default(uuid()) @db.Uuid
  organizationId       String              @map("organization_id") @db.Uuid
  name                 String              @db.VarChar(255)
  slug                 String              @db.VarChar(255)
  planTier             String              @default("starter") @map("plan_tier") @db.VarChar(50)
  resolutionCap        Int                 @default(300) @map("resolution_cap")
  createdAt            DateTime            @default(now()) @map("created_at") @db.Timestamptz
  updatedAt            DateTime            @updatedAt @map("updated_at") @db.Timestamptz
  deletedAt            DateTime?           @map("deleted_at") @db.Timestamptz
  organization         Organization        @relation(fields: [organizationId], references: [id], onDelete: Cascade)
  users                User[]
  contacts             Contact[]
  conversations        Conversation[]
  knowledgeDocuments   KnowledgeDocument[]
  aiAgents             AiAgent[]
  resolutions          Resolution[]

  @@unique([organizationId, slug])
  @@map("workspaces")
}

// 3. USERS (Human Operators & Admins)
model User {
  id           String        @id @default(uuid()) @db.Uuid
  workspaceId  String        @map("workspace_id") @db.Uuid
  email        String        @db.VarChar(255)
  passwordHash String        @map("password_hash") @db.VarChar(255)
  fullName     String        @map("full_name") @db.VarChar(255)
  status       String        @default("active") @db.VarChar(50)
  createdAt    DateTime      @default(now()) @map("created_at") @db.Timestamptz
  deletedAt    DateTime?     @map("deleted_at") @db.Timestamptz
  workspace    Workspace     @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  userRoles    UserRole[]

  @@unique([workspaceId, email])
  @@map("users")
}

// 4. ROLES (RBAC Definitions)
model Role {
  id           String           @id @default(uuid()) @db.Uuid
  workspaceId  String           @map("workspace_id") @db.Uuid
  name         String           @db.VarChar(100)
  userRoles    UserRole[]
  permissions  RolePermission[]

  @@map("roles")
}

model UserRole {
  userId String @map("user_id") @db.Uuid
  roleId String @map("role_id") @db.Uuid
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  role   Role   @relation(fields: [roleId], references: [id], onDelete: Cascade)

  @@id([userId, roleId])
  @@map("user_roles")
}

model RolePermission {
  roleId     String @map("role_id") @db.Uuid
  permission String @db.VarChar(100)
  role       Role   @relation(fields: [roleId], references: [id], onDelete: Cascade)

  @@id([roleId, permission])
  @@map("role_permissions")
}

// 5. CONTACTS (CRM Unified Profile)
model Contact {
  id             String         @id @default(uuid()) @db.Uuid
  workspaceId    String         @map("workspace_id") @db.Uuid
  email          String?        @db.VarChar(255)
  phone          String?        @db.VarChar(50)
  fullName       String?        @map("full_name") @db.VarChar(255)
  ltvCents       BigInt         @default(0) @map("ltv_cents")
  sentimentScore Decimal        @default(0.00) @map("sentiment_score") @db.Decimal(3, 2)
  tags           String[]       @default([])
  customFields   Json?          @default("{}") @map("custom_fields")
  createdAt      DateTime       @default(now()) @map("created_at") @db.Timestamptz
  deletedAt      DateTime?      @map("deleted_at") @db.Timestamptz
  workspace      Workspace      @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  conversations  Conversation[]

  @@unique([workspaceId, email])
  @@map("contacts")
}

// 6. CONVERSATIONS & MESSAGES
model Conversation {
  id              String       @id @default(uuid()) @db.Uuid
  workspaceId     String       @map("workspace_id") @db.Uuid
  contactId       String?      @map("contact_id") @db.Uuid
  channel         String       @db.VarChar(50)
  status          String       @default("bot_handling") @db.VarChar(50)
  confidenceScore Decimal      @default(100.00) @map("confidence_score") @db.Decimal(5, 2)
  createdAt       DateTime     @default(now()) @map("created_at") @db.Timestamptz
  workspace       Workspace    @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  contact         Contact?     @relation(fields: [contactId], references: [id], onDelete: SetNull)
  messages        Message[]
  resolutions     Resolution[]

  @@map("conversations")
}

model Message {
  id             String       @id @default(uuid()) @db.Uuid
  conversationId String       @map("conversation_id") @db.Uuid
  senderType     String       @map("sender_type") @db.VarChar(50)
  senderId       String       @map("sender_id") @db.VarChar(255)
  content        String       @db.Text
  generativeUi   Json?        @map("generative_ui")
  tokensUsed     Int          @default(0) @map("tokens_used")
  createdAt      DateTime     @default(now()) @map("created_at") @db.Timestamptz
  conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)

  @@map("messages")
}

// 7. KNOWLEDGE BASE & PGVECTOR CHUNKS
model KnowledgeDocument {
  id          String          @id @default(uuid()) @db.Uuid
  workspaceId String          @map("workspace_id") @db.Uuid
  title       String          @db.VarChar(255)
  sourceUrl   String?         @map("source_url") @db.VarChar(1024)
  createdAt   DateTime        @default(now()) @map("created_at") @db.Timestamptz
  workspace   Workspace       @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  chunks      DocumentChunk[]

  @@map("knowledge_documents")
}

model DocumentChunk {
  id         String                                @id @default(uuid()) @db.Uuid
  documentId String                                @map("document_id") @db.Uuid
  content    String                                @db.Text
  embedding  Unsupported("vector(1536)")?
  document   KnowledgeDocument                     @relation(fields: [documentId], references: [id], onDelete: Cascade)

  @@map("document_chunks")
}

// 8. AI AGENTS
model AiAgent {
  id          String    @id @default(uuid()) @db.Uuid
  workspaceId String    @map("workspace_id") @db.Uuid
  name        String    @db.VarChar(255)
  role        String    @db.VarChar(100)
  workspace   Workspace @relation(fields: [workspaceId], references: [id], onDelete: Cascade)

  @@map("ai_agents")
}

// 9. RESOLUTIONS (Billing Ledger)
model Resolution {
  id             String       @id @default(uuid()) @db.Uuid
  workspaceId    String       @map("workspace_id") @db.Uuid
  conversationId String       @map("conversation_id") @db.Uuid
  costCents      Int          @default(50) @map("cost_cents")
  billedAt       DateTime     @default(now()) @map("billed_at") @db.Timestamptz
  workspace      Workspace    @relation(fields: [workspaceId], references: [id], onDelete: Cascade)
  conversation   Conversation @relation(fields: [conversationId], references: [id], onDelete: Cascade)

  @@map("resolutions")
}
```

---

## 5. Performance Strategy, Partitioning & Indexing

```sql
-- 1. COMPOSITE INDEXES FOR HIGH-THROUGHPUT LOOKUPS
CREATE INDEX idx_conversations_workspace_status ON conversations(workspace_id, status);
CREATE INDEX idx_contacts_workspace_email ON contacts(workspace_id, email);
CREATE INDEX idx_messages_conversation_created ON messages(conversation_id, created_at DESC);

-- 2. PGVECTOR HNSW INDEX FOR RAG EMBEDDINGS
CREATE INDEX idx_document_chunks_embedding ON document_chunks 
USING hnsw (embedding vector_cosine_ops) 
WITH (m = 16, ef_construction = 64);

-- 3. TIME-BASED PARTITIONING FOR MESSAGES TABLE
CREATE TABLE messages_2026_m07 PARTITION OF messages
FOR VALUES FROM ('2026-07-01 00:00:00+00') TO ('2026-08-01 00:00:00+00');
```

---

## 6. Multi-Tenant Security & Row-Level Security (RLS) Policies

```sql
-- ENABLE ROW LEVEL SECURITY ON ALL TABLES
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- CREATE TENANT ISOLATION POLICY
CREATE POLICY tenant_isolation_policy ON contacts
FOR ALL
USING (workspace_id = current_setting('app.current_workspace_id')::uuid);
```

---

## 7. Zero-Downtime Migration & Rollback Pipeline

```mermaid
graph LR
    Dev["Developer Branch"] --> Mig1["1. Prisma Migrate Dev (Local Validation)"]
    Mig1 --> CI["2. CI Automated Shadow Database Migration Test"]
    CI --> Deploy["3. Zero-Downtime Non-Blocking SQL Apply (Prisma Migrate Deploy)"]
    Deploy --> Verify["4. Post-Deployment Schema Verification"]
```

---

*End of Document 11-Database-Architecture.md — Master Technical Specification*
