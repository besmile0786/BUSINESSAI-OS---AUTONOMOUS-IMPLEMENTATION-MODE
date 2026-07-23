# BUSINESSAI OS — USER FLOWS & INTERACTION PATHWAYS
**Document ID:** `02-User-Flows.md`  
**Classification:** UX Architecture & User Journey Specification  
**Author:** Lead UX Architect  
**Date:** July 2026  

---

## Flow 1: 3-Minute Zero-Config Onboarding & Setup

```mermaid
flowchart TD
    Start([1. Landing Page Sign Up]) --> EnterURL[2. Enter Company Domain URL & Connect Shopify]
    EnterURL --> ScrapeProgress[3. Display 3-Min Auto-Scraper Progress Screen]
    
    ScrapeProgress -->|Scrape Complete| PreviewBot[4. Interactive Sandbox Playground Bot]
    PreviewBot --> EmbedScript[5. Copy 1-Line Embed Script]
    
    EmbedScript --> GoLive([6. Workspace Live Dashboard])
```

---

## Flow 2: End Customer Interaction & Generative UI Action

```mermaid
flowchart TD
    UserMsg([1. End User sends message in Web Widget]) --> AgentEval[2. AI Agent evaluates state & RAG rules]
    
    AgentEval -->|Action Required| GenUIRender[3. Render Generative UI Component e.g. Address Form]
    AgentEval -->|Standard Answer| TextStream[4. Stream Plain Text Reply with Citations]
    
    GenUIRender --> UserSubmit[5. User interacts & submits form in Widget]
    UserSubmit --> ToolExec[6. WASM Sandbox executes Shopify API Action]
    
    ToolExec -->|Success| Complete[7. Resolution Verified - ARR +1]
    ToolExec -->|API Error| Escalate[8. Trigger Human Handoff Workspace]
```

---

## Flow 3: Live Human Takeover & AI Copilot Assistance

```mermaid
flowchart TD
    Alert([1. Escalation Alert in Human Workspace]) --> OpenThread[2. Agent opens thread with 2-Sentence Summary]
    OpenThread --> ReviewDrafts[3. View Top 3 AI Copilot Draft Responses]
    
    ReviewDrafts -->|Inject Draft| ClickInject[4. 1-Click Response Injection into Chat Input]
    ReviewDrafts -->|Custom Reply| TypeManual[5. Human edits or types custom reply]
    
    ClickInject --> SendReply[6. Send Message to Customer]
    TypeManual --> SendReply
    
    SendReply --> CloseTicket([7. Mark Ticket Resolved / Hand back to AI])
```

---

## Flow 4: Visual Time-Travel Debugging & Prompt Tuning

```mermaid
flowchart TD
    AuditLog([1. Select Flagged Ticket in QA Audit Board]) --> TimeTravel[2. Launch Visual Time-Travel Debugger]
    TimeTravel --> SelectTurn[3. Click specific conversation turn to inspect state]
    
    SelectTurn --> EditRule[4. Edit Knowledge Chunk or Prompt Constraint Inline]
    EditRule --> ReSimulate[5. Click 'Re-Simulate Turn']
    
    ReSimulate --> VerifyOutput{Does synthetic output match expectation?}
    VerifyOutput -->|Yes| SaveDeploy[6. Deploy Prompt Revision to Production]
    VerifyOutput -->|No| EditRule
```

---

*End of Document 02-User-Flows.md*
