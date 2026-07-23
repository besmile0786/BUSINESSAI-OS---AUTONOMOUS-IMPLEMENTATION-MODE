# TECHNICAL DEBT & REFACTORING BACKLOG — BUSINESSAI OS
**Document Version:** `v1.0.0`  
**Classification:** Post-v1.0.0 Refactoring Backlog & Engineering Debt Ledger  
**Last Updated:** July 2026  

---

## 1. Executive Summary

This document tracks technical debt items, architectural optimization opportunities, and scheduled refactoring tasks deferred past Commercial GA v1.0.0 to accelerate initial time-to-market.

---

## 2. Technical Debt Backlog

```
+---------------------------------------------------------------------------------------------------+
| TECHNICAL DEBT BACKLOG                                                                            |
+--------+--------------------------+------------------------------+--------------------------------+
| DEBT ID| ITEM DESCRIPTION         | IMPACT AREA                  | TARGET MILESTONE / REFACTOR    |
+--------+--------------------------+------------------------------+--------------------------------+
| **TD01**| Hardcoded In-Memory DB   | Mock database fallbacks in   | Replace with real Prisma client|
|        | Mocks in Unit Tests      | `auth.service.spec.ts`       | Testcontainers integration DB.|
| **TD02**| Redis Session Key Expiry | Cold-storage session lookup  | Migrate to Redis Cluster L2    |
|        | Key-Value Invalidation   | under heavy scale            | eviction policy (`allkeys-lru`).|
| **TD03**| OpenSearch Index Mapping | Index mapping updates require| Automate mapping migrations    |
|        | Manual Re-indexing       | manual index alias swap      | using NestJS OpenSearch Module.|
+--------+--------------------------+------------------------------+--------------------------------+
```

---

## 3. Debt Reduction SLA
Technical debt sprint allocations are capped at **15% of engineering velocity per sprint**, ensuring continuous debt payback without delaying product features.
