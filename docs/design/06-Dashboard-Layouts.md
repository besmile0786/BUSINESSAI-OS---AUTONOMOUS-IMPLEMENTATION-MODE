# BUSINESSAI OS — DASHBOARD LAYOUTS & GRID SYSTEMS
**Document ID:** `06-Dashboard-Layouts.md`  
**Classification:** Layout Architecture & Grid Specification  
**Author:** Lead UX Architect & SaaS Layout Engineer  
**Date:** July 2026  

---

## 1. Master 12-Column Responsive Grid System

The platform layout is built upon a flexible 12-column responsive CSS grid with fixed sidebar navigation and dynamic fluid content containers:

```
+---------------------------------------------------------------------------------------------------+
| 12-COLUMN DASHBOARD GRID LAYOUT                                                                   |
+-------------------+-------------------------------------------------------------------------------+
| FIXED SIDEBAR     | FLUID CONTENT CANVAS (12 Columns)                                             |
| Width: 260px      | Margins: 24px | Gutter: 16px                                                  |
| Collapsed: 64px   | Column Width: Dynamic                                                         |
+-------------------+-------------------------------------------------------------------------------+
|                   | [ Col 1-3 ]       [ Col 4-6 ]       [ Col 7-9 ]       [ Col 10-12 ]           |
|                   |  KPI Card 1        KPI Card 2        KPI Card 3        KPI Card 4             |
|                   | ----------------------------------------------------------------------------- |
|                   | [ Column 1-8: Main Chart Area ]   | [ Column 9-12: Side Activity Stream ]     |
|                   |  Resolution Velocity Graph        |  Live Resolution Feed                      |
+-------------------+-------------------------------------------------------------------------------+
```

---

## 2. Multi-Panel Split-Pane Architecture

### 3-Pane Workspace (Human Inbox View)
- **Pane 1 (Left 25% Width):** Inbox Queue Filter & Thread List.
- **Pane 2 (Center 50% Width):** Active Conversation Message Stream & Chat Input.
- **Pane 3 (Right 25% Width):** Customer Context, CRM Metadata & AI Copilot Suggestions.

```mermaid
graph LR
    P1["Pane 1: Thread Queue List<br/>(Min 280px / Max 360px)"] --> P2["Pane 2: Conversation Stream<br/>(Fluid Remaining Width)"]
    P2 --> P3["Pane 3: Context & Copilot<br/>(Min 320px / Max 400px)"]
```

---

*End of Document 06-Dashboard-Layouts.md*
