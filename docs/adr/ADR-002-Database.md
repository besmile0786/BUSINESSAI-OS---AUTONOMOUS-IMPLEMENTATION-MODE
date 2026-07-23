# ADR-002: SELECTION OF POSTGRESQL 16, PRISMA ORM & PGVECTOR
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Principal Database Architect, PostgreSQL Expert, AI Data Engineer  

---

## Context & Problem Statement
BusinessAI OS needs a high-scale transactional database supporting multi-tenant JSONB documents, sub-10ms query speeds, declarative type-safe schema migrations, and high-dimensional vector search.

## Decision Outcome
**Selected PostgreSQL 16 (AWS RDS Aurora Multi-AZ) + Prisma ORM + pgvector + Qdrant Cloud HNSW Vector Store.**

### Key Justification
- **PostgreSQL 16:** Native JSONB semi-structured data, Row-Level Security (RLS) policies, and pgvector extension.
- **Prisma ORM:** Declarative `schema.prisma`, type-safe TypeScript client generation, zero-downtime migrations.
- **Qdrant Cloud:** Sub-10ms similarity search over 100M+ HNSW high-dimensional vector embeddings with Cohere re-ranking.

---

*End of ADR-002*
