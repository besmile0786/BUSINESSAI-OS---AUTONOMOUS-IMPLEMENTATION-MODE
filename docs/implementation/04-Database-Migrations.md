# BUSINESSAI OS — MASTER DATABASE MIGRATIONS
**Document ID:** `04-Database-Migrations.md`  
**Classification:** Production Prisma Schema & SQL DDL Migration Scripts  
**Author:** BusinessAI OS Database Steering Board  
**Date:** July 2026  

---

## 1. Migration Sequence & SQL DDL Scripts

### Migration 001: Baseline Schema (`V1__init_schema.sql`)

```sql
-- BUSINESSAI OS — SQL MIGRATION V1__init_schema.sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "vector";

-- 1. ORGANIZATIONS TABLE
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    custom_domain VARCHAR(255) UNIQUE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMPTZ
);

-- 2. WORKSPACES TABLE
CREATE TABLE workspaces (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    plan_tier VARCHAR(50) DEFAULT 'starter',
    resolution_cap INT DEFAULT 300,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMPTZ,
    UNIQUE(organization_id, slug)
);

-- 3. ENABLE ROW LEVEL SECURITY
ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;
```

---

*End of Document 04-Database-Migrations.md*
