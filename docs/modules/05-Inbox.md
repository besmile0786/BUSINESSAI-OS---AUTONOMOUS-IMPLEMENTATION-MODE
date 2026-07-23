# MODULE SPECIFICATION 05 — HUMAN INBOX WORKSPACE & REALTIME
**Module ID:** `MOD-05-INBOX`  
**Classification:** Omnichannel Desktop Workspace & Human-in-the-Loop  
**Primary UI Route:** `/app/inbox`  
**Primary API Endpoint:** `/v1/inbox`  
**Author:** BusinessAI OS UX & Systems Design Board  

---

## 1. Module Purpose & Mission
Delivers a high-productivity 3-pane split view desktop workspace for human support agents, featuring 1-click takeover (<100ms), copilot draft suggestions, internal whisper notes, and a visual time-travel debugger.

## 2. Core Functional Capabilities
- 3-Pane Split View with virtualized thread rendering (`@tanstack/react-virtual`).
- Sub-100ms 1-click human agent takeover mechanism (`HIT-001`).
- AI Copilot draft suggestions and internal whisper notes.
- WebSockets real-time token streaming (`wss://api.businessaios.com/v1/stream`).
- Visual Time-Travel Debugger (`HIT-007`) for replaying turns and fixing prompt rules inline.

## 3. Data Schema Mapping
- Primary Tables: `conversations`, `messages`, `copilot_drafts`, `human_takeovers`.

---

*End of Document 05-Inbox.md*
