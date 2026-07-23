# BUSINESSAI OS — INFORMATION ARCHITECTURE & NAVIGATION SITEMAP
**Document ID:** `03-Information-Architecture.md`  
**Classification:** Navigation Hierarchy & Site Topology Specification  
**Author:** Lead UX Architect & Information Architect  
**Date:** July 2026  

---

## 1. Information Architecture Sitemap & URL Topology

```mermaid
graph TD
    Root["/ (Root App)"] --> Auth["/auth (Login, Signup, Reset)"]
    Root --> Onboarding["/onboarding (3-Min Wizard)"]
    Root --> App["/app (Authenticated Dashboard)"]

    App --> MainDash["/app/dashboard (Executive Overview)"]
    App --> Inbox["/app/inbox (Human Takeover Workspace)"]
    App --> CRM["/app/crm (Unified Contacts & Companies)"]
    App --> KB["/app/knowledge (RAG Documents & Scraper)"]
    App --> Workflow["/app/workflows (Visual Flow Builder)"]
    App --> Analytics["/app/analytics (Telemetry & ROI Reports)"]
    App --> Integrations["/app/integrations (MCP & App Store)"]
    App --> Settings["/app/settings (Organization & Billing)"]

    Inbox --> ThreadDetail["/app/inbox/:conversation_id"]
    CRM --> ContactDetail["/app/crm/contacts/:contact_id"]
    Settings --> TeamSettings["/app/settings/team"]
    Settings --> BillingSettings["/app/settings/billing"]
    Settings --> AuditLogs["/app/settings/audit-logs"]
```

---

## 2. Global Command Palette (`Cmd + K`) Search Index

The Command Palette offers instant sub-50ms search keyboard navigation across all objects in BusinessAI OS:

```
+---------------------------------------------------------------------------------------------------+
| COMMAND PALETTE (CMD + K) SEARCH SCHEMA                                                           |
+-------------------+-----------------------+-----------------------------------+-------------------+
| COMMAND CATEGORY  | TRIGGER KEYWORD       | ACTION EXECUTED                   | PERMISSION SCOPE  |
+-------------------+-----------------------+-----------------------------------+-------------------+
| Navigation        | `Go to Inbox`         | Navigates to `/app/inbox`         | All Roles         |
| Navigation        | `Go to Knowledge`     | Navigates to `/app/knowledge`     | Admin, Supervisor |
| Direct Action     | `Create Workflow`     | Launches `/app/workflows/new`     | Admin             |
| Direct Action     | `Add Team Member`     | Opens Invite Modal                | Admin             |
| Direct Action     | `Emergency Stop`      | Triggers Master Bot Kill-Switch   | Admin             |
| Search Entity     | `Contact <Name>`      | Searches CRM Contact DB           | All Roles         |
| Search Entity     | `Ticket #<ID>`        | Opens Specific Conversation Thread| All Roles         |
+-------------------+-----------------------+-----------------------------------+-------------------+
```

---

## 3. Sidebar Navigation Panel Layout Structure

```
+---------------------------------------------------------------------------------------------------+
| PRIMARY SIDEBAR NAVIGATION PANEL                                                                  |
+---------------------------------------------------------------------------------------------------+
| [ Logo ] BusinessAI OS                        [ Workspace Switcher: Acme Corp ▼ ]                 |
| ───────────────────────────────────────────────────────────────────────────────────────────────── |
|  📊 Dashboard            `/app/dashboard`                                                        |
|  📥 Inbox                `/app/inbox`                    [ Badge: 3 Escalated ]                  |
|  👥 CRM & Contacts       `/app/crm`                                                             |
|  📚 Knowledge Base       `/app/knowledge`                                                       |
|  ⚡ Workflows            `/app/workflows`                                                       |
|  📈 Analytics & ROI      `/app/analytics`                                                       |
|  🔌 Integrations         `/app/integrations`                                                    |
| ───────────────────────────────────────────────────────────────────────────────────────────────── |
|  ⚙️ Settings              `/app/settings`                                                        |
|  ❓ Help & Docs          `/app/help`                                                            |
| ───────────────────────────────────────────────────────────────────────────────────────────────── |
| [ User Profile Avatar ] Sarah Connor (Admin)             [ Logout Icon ]                          |
+---------------------------------------------------------------------------------------------------+
```

---

*End of Document 03-Information-Architecture.md*
