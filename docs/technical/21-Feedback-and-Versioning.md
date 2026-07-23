# BUSINESSAI OS — HUMAN FEEDBACK, APPROVAL GATEWAYS & VERSION CONTROL ARCHITECTURE
**Document ID:** `21-Feedback-and-Versioning.md`  
**Classification:** Technical Architecture & UX Specification for Human-in-the-Loop (HITL) Feedback Loops  
**Author:** BusinessAI OS AI Governance & Evaluation Team  
**Date:** July 2026  

---

## 1. Executive Summary & HITL Loop Architecture

This document specifies the technical and design architecture for the **Human Feedback, Approval Gateways, and Version History System** in BusinessAI OS.

```mermaid
graph TD
    AgentOutput["AI Agent Output / Tool Proposal"] --> FeedbackGateway{"Human Supervisor Review Gateway"}
    
    FeedbackGateway -->|Correct Answer| POS["1. Correct Answer Loop<br/>(Ingest into Few-Shot RAG Vault)"]
    FeedbackGateway -->|Wrong Answer| NEG["2. Wrong Answer Loop<br/>(Hallucination Tagging & QA Retrain)"]
    FeedbackGateway -->|Approve Action| APP["3. Approve Gateway<br/>(Execute High-Value Tool API)"]
    FeedbackGateway -->|Reject Action| REJ["4. Reject Gateway<br/>(Halt Tool & Request Clarification)"]
    FeedbackGateway -->|Improve Output| IMP["5. Inline Improvement Loop<br/>(Edit Text & Re-Simulate Turn)"]
    
    POS --> Versioning["6. Prompt & Document Version Control Engine<br/>(Git-Style Diffs & Instant Rollbacks)"]
    NEG --> Versioning
    IMP --> Versioning
```

---

## 2. Correct Answer Workflow (`Correct Answer`)

### Purpose & Data Pipeline
When a human supervisor or end user marks an AI response as **Correct Answer** ($\checkmark$), the response is validated as ground-truth data.

```mermaid
sequenceDiagram
    autonumber
    actor Supervisor as Human Supervisor
    participant UI as Human Workspace UI
    participant Pipeline as RLHF / Few-Shot Ingestion Pipeline
    participant Qdrant as Qdrant Vector Vault (Few-Shot Index)

    Supervisor->>UI: Clicks "Correct Answer" (Thumbs Up / Star)
    UI->>Pipeline: POST /v1/feedback/correct (JSON Payload)
    Pipeline->>Pipeline: Extract User Query + AI Response + Context
    Pipeline->>Qdrant: Index as Positive Few-Shot Example (Score: 1.0)
    Qdrant-->>UI: Badge: "Added to Approved Few-Shot RAG Vault"
```

### Technical Specification
- **API Endpoint:** `POST /v1/feedback/correct`
- **Database Action:** Sets `confidence_score = 100.0`, flags `verified_by_human = TRUE` in `messages` table.
- **RAG Impact:** Automatically adds the query/response pair to the dynamic Few-Shot Ingestion Index (`AI-018`), improving future resolution accuracy on similar queries.

---

## 3. Wrong Answer Workflow (`Wrong Answer`)

### Purpose & Root-Cause Classification
When marked as **Wrong Answer** ($\mathbf{\times}$), the supervisor must select a root-cause classification tag to initiate targeted retraining.

```
+---------------------------------------------------------------------------------------------------+
| WRONG ANSWER ROOT-CAUSE TAXONOMY                                                                  |
+-----------------------+---------------------------------------+-----------------------------------+
| ERROR CLASSIFICATION  | DESCRIPTION                           | AUTOMATED RECOVERY ACTION         |
+-----------------------+---------------------------------------+-----------------------------------+
| `Hallucination`       | Agent generated ungrounded claims     | Audit vector RAG chunk & re-index |
| `Wrong Tool Called`   | Selected incorrect API function       | Adjust tool JSON schema spec      |
| `Tone Violation`      | Response was rude, overly casual, etc.| Fine-tune persona system prompt   |
| `Missing Knowledge`   | Information was absent from KB        | Flag Knowledge Gap alert in KB UI |
| `Policy Breach`       | Exceeded refund limits or rules       | Tighten negative constraint prompt|
+-----------------------+---------------------------------------+-----------------------------------+
```

### Technical Specification
- **API Endpoint:** `POST /v1/feedback/wrong`
- **Payload:** `{ "message_id": "uuid", "reason_category": "Hallucination", "notes": "Said refund is 30 days instead of 14" }`
- **System Action:** Subtracts resolution from billed ARR count (0 cost to client), triggers alert in QA Audit Board (`ANA-009`), and queues thread for prompt evaluation regression testing (`AI-019`).

---

## 4. Action Approval & Rejection Gateways (`Approve` / `Reject`)

### High-Value Financial & Tool Approval
For high-risk API operations (e.g., refunds $> \$100$, contract cancellations, enterprise database edits), the workflow execution pauses at a **Human Approval Step Node** (`WFL-005`).

```mermaid
sequenceDiagram
    autonumber
    participant Agent as Agent State Engine
    participant Gate as Approval Gateway Node
    actor Admin as Human Admin
    participant System as Stripe / Shopify API

    Agent->>Gate: Request High-Value Action: Refund $250.00
    Gate->>Gate: Status: PAUSED_WAITING_APPROVAL
    Gate->>Admin: Send Approval Card to Slack & Human Inbox
    
    alt Admin Clicks "Approve"
        Admin->>Gate: POST /v1/actions/approve (Action ID)
        Gate->>System: Execute Stripe Refund ($250.00)
        System-->>Agent: Success Result -> Resume Conversation
    else Admin Clicks "Reject"
        Admin->>Gate: POST /v1/actions/reject (Reason: "No Receipt")
        Gate-->>Agent: Action Rejected -> Prompt Agent for Alternatives
    end
```

---

## 5. Inline Improvement Workflow (`Improve`)

### Purpose & Time-Travel Re-Simulation
The **Improve** workflow allows supervisors to edit an AI response draft or knowledge chunk directly and re-simulate the interaction turn in real time.

```
+---------------------------------------------------------------------------------------------------+
| INLINE IMPROVEMENT & RE-SIMULATION INTERFACE                                                      |
+---------------------------------------------------------------------------------------------------+
|  ORIGINAL AI OUTPUT (Flagged Turn 3):                                                             |
|  "Your order can be returned within 60 days of purchase for a full store credit."                  |
|                                                                                                   |
|  [ EDIT / IMPROVE TEXT BELOW ]                                                                    |
|  "Your order can be returned within 14 days of purchase for a full refund to your credit card."   |
|                                                                                                   |
|  [ RE-SIMULATE TURN WITH IMPROVED TEXT ]  -->  Running Synthetic Test (Pass 100%)              |
|                                                                                                   |
|  [ Apply Improvement to Production Prompt System ]   [ Save as Few-Shot Grounding Example ]        |
+---------------------------------------------------------------------------------------------------+
```

---

## 6. Version History & Diffs (`Version History`)

### Prompt & Knowledge Version Control Architecture
Every system prompt, agent persona, RAG document chunk, and workflow DAG maintains an immutable, Git-style version history with 1-click instant rollbacks:

```mermaid
graph TD
    V1["Version 1.0 (Initial Deploy)"] --> V2["Version 1.1 (Added Address Tool)"]
    V2 --> V3["Version 1.2 (Current Production)"]
    
    V3 -.->|CSAT Drop Detected| Rollback["1-Click Instant Rollback to Version 1.1"]
    Rollback --> V1_1_Live["Version 1.1 Restored to Active Production"]
```

### Visual Semantic Diff Viewer
Admins can view side-by-side green/red visual diffs comparing any two historical prompt versions:

```diff
  System Prompt Version 1.1 vs Version 1.2
  ----------------------------------------
  - You may issue refunds up to $50 without approval.
  + You may issue refunds up to $100 without approval.
  + ALWAYS verify purchase receipt date before executing refund tool.
```

---

## 7. Complete HITL Action Matrix Summary

```
+---------------------------------------------------------------------------------------------------+
| HITL ACTION MATRIX SUMMARY                                                                        |
+-------------------+-----------------------+-----------------------------------+-------------------+
| ACTION BUTTON     | TRIGGER LOCATION      | SYSTEM BACKEND EFFECT             | USER REWARD / KPI |
+-------------------+-----------------------+-----------------------------------+-------------------+
| **Correct Answer**| Inbox / QA Audit Board| Ingests into Few-Shot RAG Vault   | Improves ARR +1   |
| **Wrong Answer**  | Inbox / QA Audit Board| Removes from bill; alerts QA team | Credit Refund     |
| **Approve**       | Inbox / Slack Card    | Executes pending high-value tool  | Transaction Exec  |
| **Reject**        | Inbox / Slack Card    | Aborts tool; prompts fallback turn| Prevents Loss     |
| **Improve**       | Time-Travel Debugger  | Re-simulates turn & edits prompt  | Fixes Bot Error   |
| **Version History**| Prompt Settings      | Shows diffs & 1-click rollback    | Zero Downtime     |
+-------------------+-----------------------+-----------------------------------+-------------------+
```

---

*End of Document 21-Feedback-and-Versioning.md*
