# MODULE SPECIFICATION 04 — CRM & UNIFIED CONTACT 360
**Module ID:** `MOD-04-CRM`  
**Classification:** Customer Relationship Management & Identity Aggregation  
**Primary UI Route:** `/app/crm`  
**Primary API Endpoint:** `/v1/crm`  
**Author:** BusinessAI OS Product Management Board  

---

## 1. Module Purpose & Mission
Provides a unified 360-degree customer profile, aggregating contact identity, LTV calculation, sentiment trends, tags, custom fields, and multi-channel activity history timeline.

## 2. Core Functional Capabilities
- Trigram fuzzy matching auto-deduplication engine.
- Customer LTV calculation meter and sentiment score trends ($0.00$ to $1.00$).
- Custom JSONB schema field extension (`custom_fields`).
- Bi-directional sync with Shopify, Salesforce, and HubSpot.

## 3. Data Schema Mapping
- Primary Tables: `contacts`, `companies`, `activity_timeline`, `tags`.

---

*End of Document 04-CRM.md*
