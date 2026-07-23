# ADR-006: SELECTION OF POSTGRESQL ROW-LEVEL SECURITY (RLS) MULTI-TENANCY
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Database Architect, Security Architect, CTO  

---

## Context & Problem Statement
BusinessAI OS must guarantee 100% data segregation between competing customer organizations without incurring massive infrastructure costs per SMB workspace.

## Decision Outcome
**Selected Schema-Level Row-Level Security (RLS) for SMB/Growth Tiers + Dedicated Single-Tenant AWS VPCs for Enterprise Tiers.**

### Key Justification
- **PostgreSQL RLS Policies:** Enforces `workspace_id` tenant data isolation directly at the database engine layer, preventing cross-tenant data leakage even if application code contains bugs.

---

*End of ADR-006*
