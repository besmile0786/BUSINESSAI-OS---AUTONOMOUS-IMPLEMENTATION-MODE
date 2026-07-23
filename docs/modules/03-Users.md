# MODULE SPECIFICATION 03 — USERS & RBAC PERMISSIONS
**Module ID:** `MOD-03-USERS`  
**Classification:** User Profile & Access Control Management  
**Primary UI Route:** `/app/settings/team`  
**Primary API Endpoint:** `/v1/users`  
**Author:** BusinessAI OS Security Architecture Board  

---

## 1. Module Purpose & Mission
Manages user profiles, role-based access control (RBAC) permissions (SuperAdmin, Admin, Supervisor, Agent, Viewer), team invitations, and seat allocations.

## 2. Core Functional Capabilities
- Granular permission matrix validation via NestJS `RolesGuard`.
- Team invitation workflow with email token verification.
- SCIM 2.0 user directory sync.

## 3. Data Schema Mapping
- Primary Tables: `users`, `roles`, `user_roles`, `role_permissions`.

---

*End of Document 03-Users.md*
