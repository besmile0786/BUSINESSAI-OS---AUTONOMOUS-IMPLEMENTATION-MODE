# BUSINESSAI OS — MASTER AI ARCHITECTURE DOCUMENT
**Document ID:** `12-AI-Architecture.md`  
**Classification:** Enterprise AI Architecture & Multi-Agent Systems Specification  
**Author:** BusinessAI OS AI Steering Board (Principal AI Architect, LLM Systems Engineer, RAG Architect, AI Safety Engineer)  
**Date:** July 2026  

---

## 1. Executive Summary & AI Philosophy

**BusinessAI OS** delivers a high-scale, multi-tenant **System of Agency** where autonomous digital workers perform multi-step reasoning, execute tools across complex enterprise APIs, and maintain long-term memory with human-grade safety.

### Core AI Architecture Principles
1. **Model-Agnostic Intelligence Routing:** Models are commoditized reasoning engines. Prompts are dynamically routed to the optimal LLM (OpenAI o3-mini for logic, Anthropic Claude 3.5 Sonnet for tone, Gemini 2.0 for vision) based on cost, latency, and capability.
2. **Grounding Over Fabrication:** Every generated response must be 100% grounded in retrieved RAG vector sources or live tool outputs. If confidence is $<90\%$, the system initiates clarifying questions or escalates to human queues.
3. **Standardized Tool Interoperability (MCP):** Native support for Anthropic's open-source **Model Context Protocol (MCP)** enables agents to discover and execute tools across 1,000+ software systems without custom integration debt.
4. **Deterministic Graph Boundaries:** Non-deterministic LLM inference is strictly bounded by LangGraph state machines, PII redaction transformers, and two-phase commit Saga pattern rollbacks.

```mermaid
graph TD
    AIArch["Master AI Platform Architecture"] --> Models["1. Multi-Model Routing Layer (OpenAI, Anthropic, Gemini, Llama)"]
    AIArch --> Reasoning["2. LangGraph State Machine & Memory Graph (AM-Graph)"]
    AIArch --> RAG["3. Hybrid RAG Pipeline (BM25 + Dense Qdrant + Cohere Re-Rank)"]
    AIArch --> Tools["4. MCP Tool Execution & Saga Rollback Engine"]
    AIArch --> Safety["5. AI Safety, PII Redaction & Hallucination Guard"]
```

---

## 2. AI Platform Overview & Key Lifecycle Diagrams

### 2.1 Complete AI Request Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Customer as User / Ingress Channel
    participant Router as Model Router & Gatekeeper
    participant Redactor as PII Redaction Transformer
    participant StateEngine as LangGraph State Engine
    participant RAG as Hybrid RAG Engine
    participant LLM as Primary LLM (Claude 3.5 / o3-mini)
    participant Evaluator as Hallucination Auditor

    Customer->>Router: POST /v1/chat/turn (User Query)
    Router->>Redactor: Client-Side Regex/NER PII Redaction
    Redactor-->>StateEngine: Clean Sanitized Payload
    StateEngine->>RAG: Retrieve Top-20 Hybrid Chunks
    RAG-->>StateEngine: Grounded Vector & BM25 Chunks
    StateEngine->>LLM: Ingest System Prompt + RAG + Conversation History
    LLM-->>StateEngine: Stream Token Output Payload
    StateEngine->>Evaluator: Cross-Check Response Claims against RAG Source
    Evaluator-->>StateEngine: Audit Passed (Confidence: 96.5%)
    StateEngine-->>Customer: Stream WebSocket Response + Generative UI
```

---

### 2.2 Hybrid RAG Ingestion & Retrieval Pipeline

```mermaid
graph TD
    DocInbound["Document Upload / Web Crawlers"] --> Parser["1. Multi-Format Document Parser (PDF, HTML, DOCX)"]
    Parser --> Chunking["2. Semantic Header-Aware Chunking (500 tokens, 10% overlap)"]
    Chunking --> Embedder["3. Vector Embedding Generator (OpenAI text-embedding-3-small)"]
    Embedder --> VectorDB[("4. Qdrant HNSW Vector Store + pgvector")]

    UserQuery["User Retrieval Query"] --> ParallelSearch{"5. Parallel Hybrid Search"}
    ParallelSearch -->|Sparse Match| BM25["BM25 Keyword Search"]
    ParallelSearch -->|Dense Match| VectorSearch["Qdrant Vector Similarity Search"]

    BM25 & VectorSearch --> Fusion["6. Reciprocal Rank Fusion (RRF)"]
    Fusion --> ReRanker["7. Cohere Cross-Encoder Re-Ranker (Top-3 Selection)"]
    ReRanker --> ContextAssembly["8. Final Prompt Context Assembly"]
```

---

### 2.3 Agentic Memory Graph (AM-Graph) Pipeline

```mermaid
graph TD
    ChatTurn["Conversation Turn Completed"] --> MemoryExtractor["1. Entity & Fact Extraction Agent"]
    MemoryExtractor --> GraphSync["2. AM-Graph Node & Relationship Sync"]
    
    subgraph AM-Graph Database Layer
        NodeUser["User: Sarah Connor"] -->|Owns Order| NodeOrder["Order #10492"]
        NodeUser -->|Preference| NodePref["Prefers SMS Updates"]
        NodeOrder -->|Status| NodeStatus["Delayed (FedEx)"]
    end

    GraphSync --> AM-Graph
    AM-Graph -->|Pre-Turn Context| StateEngine["LangGraph Agent Execution Context"]
```

---

### 2.4 MCP Tool-Calling & Execution Flow

```mermaid
sequenceDiagram
    autonumber
    participant Agent as LangGraph State Engine
    participant Discovery as MCP Tool Discovery Registry
    participant Sandbox as WASM / Docker Tool Sandbox
    participant System as Third-Party API (Shopify / Stripe)

    Agent->>Discovery: Discover Available Tools via MCP Spec
    Discovery-->>Agent: Returns Tool Schema (update_shipping_address)
    Agent->>Sandbox: Execute Tool Call with JSON Arguments
    Sandbox->>Sandbox: JSON Schema Validation & Scope Check
    Sandbox->>System: POST /admin/api/orders/10492/address.json
    System-->>Sandbox: 200 OK (Address Updated)
    Sandbox-->>Agent: Tool Success Result
```

---

### 2.5 Human Takeover & Escalation Flow

```mermaid
flowchart TD
    State["Agent Turn State"] --> ConfidenceCheck{"Confidence Score >= 90.0%?"}
    ConfidenceCheck -->|Yes| AutoReply["Auto-Deliver Response to Customer"]
    ConfidenceCheck -->|No| CheckDraft{"80.0% <= Score < 90.0%?"}
    
    CheckDraft -->|Yes| SendCopilot["Send as Suggested Draft to Human Workspace"]
    CheckDraft -->|No| InstantEscalate["Instant Escalate to Human Queue (Escalation Alert)"]

    InstantEscalate --> Summary["Generate 2-Sentence AI Conversation Summary"]
    Summary --> HumanTakeover["Human Agent Takes Over Thread (<100ms)"]
```

---

### 2.6 Multi-Model Dynamic Routing

```mermaid
graph TD
    Query["Incoming Prompt Task"] --> Router{"Task Classifier Node (<50ms)"}
    
    Router -->|Simple Intent / Routing| FastModel["Claude 3.5 Haiku / GPT-4o-mini ($0.001 / turn)"]
    Router -->|RAG Synthesis & Tone| BalancedModel["Claude 3.5 Sonnet / GPT-4o ($0.015 / turn)"]
    Router -->|Complex Multi-Step Logic| ReasoningModel["OpenAI o3-mini ($0.030 / turn)"]
    Router -->|Multi-Modal Visual OCR| VisionModel["Google Gemini 2.0 Flash ($0.005 / turn)"]

    FastModel & BalancedModel & ReasoningModel & VisionModel --> Output["Agent Response Output"]
```

---

### 2.7 Continuous Feedback & RLHF Loop

```mermaid
graph LR
    UserFeedback["Human Supervisor Action"] --> Split{"Feedback Type"}
    
    Split -->|Correct Answer| Pos["Index into Few-Shot RAG Vault (Score: 1.0)"]
    Split -->|Wrong Answer| Neg["Tag Root Cause & Trigger QA Retrain Ticket"]
    Split -->|Improve Text| ReSim["Inline Prompt Edit & Re-Simulate Turn"]

    Pos & Neg & ReSim --> VersionControl["Prompt & Document Version Control (Git Diffs)"]
```

---

## 3. AI Employee Framework Specification

Every AI Employee on BusinessAI OS is defined by a structured **10-Property Framework**:

```
+---------------------------------------------------------------------------------------------------+
| AI EMPLOYEE 10-PROPERTY FRAMEWORK SPECIFICATION                                                   |
+-------------------+-------------------------------------------------------------------------------+
| FRAMEWORK PROPERTY| DEFINITION & FUNCTIONAL SPECIFICATION                                         |
+-------------------+-------------------------------------------------------------------------------+
| 1. AI Employee    | Top-level digital worker instance (e.g., "Alex - Sales SDR").                |
| 2. AI Role        | Primary business function (Sales SDR, Support Specialist, Receptionist).     |
| 3. AI Personality | Granular tone directives (Empathetic, Formal, Concise, Technical).            |
| 4. AI Instructions| System prompt rules, policy constraints, and domain operating procedures.     |
| 5. AI Goals       | Quantifiable targets (e.g., "Qualify BANT and book demo calendar slot").      |
| 6. AI Skills      | Functional capabilities (Calculates pricing, extracts OCR, audits contracts). |
| 7. AI Permissions | RBAC boundaries (Read-Only vs Refund Allowed up to $100.00).                  |
| 8. AI Memory      | Entity Memory Graph (AM-Graph) + session sliding window.                     |
| 9. AI Tools       | Connected MCP server endpoints (Shopify, Stripe, Apollo, Google Calendar).     |
| 10. AI Guardrails | Hard negative constraints (PII redaction, hallucination checks, refund caps).  |
+-------------------+-------------------------------------------------------------------------------+
```

---

## 4. Multi-Model Abstraction & Dynamic Routing Engine

### Model Provider Abstraction Layer
BusinessAI OS decouples agent logic from specific foundation model vendors via a unified provider abstraction interface:

```typescript
export interface ModelProviderRequest {
  modelId: string;
  systemPrompt: string;
  messages: Array<{ role: string; content: string }>;
  tools?: Array<Record<string, any>>;
  temperature?: number;
  maxTokens?: number;
  jsonSchemaTarget?: Record<string, any>;
}

export interface ModelProviderResponse {
  text: string;
  toolCalls?: Array<{ id: string; name: string; args: Record<string, any> }>;
  tokensUsed: { prompt: number; completion: number; total: number };
  latencyMs: number;
}
```

---

## 5. RAG Architecture & Vector Specification

- **Embedding Model:** `OpenAI text-embedding-3-small` (1,536 dimensions).
- **Primary Vector Store:** **Qdrant Cloud Cluster** configured with HNSW indexing (`m=16`, `ef_construction=64`).
- **Hybrid Retrieval Formula:** $\text{Score} = 0.6 \times \text{DenseVectorSim} + 0.4 \times \text{BM25Score}$.
- **Cohere Cross-Encoder Re-Ranking:** Re-ranks top 20 retrieved candidates down to top 3 context chunks with Precision@k $>95.0\%$.

---

## 6. Prompt Orchestration & Version Control

- **Prompt Assembly Layer:** Multi-layer system prompt construction:
  $$\text{Final System Prompt} = \text{Platform Base System} + \text{Org Policy} + \text{Agent Persona} + \text{Few-Shot Examples}$$
- **Version History & Rollbacks:** Every prompt revision is tracked in PostgreSQL `prompt_versions` with visual diff viewing and 1-click instant rollbacks (`21-Feedback-and-Versioning.md`).

---

## 7. AI Safety, Guardrails & Hallucination Audit

- **PII / PCI Masking Transformer:** Regex + NER masking of credit cards (Luhn algorithm verified) and SSNs before LLM dispatch (`16-Security.md`).
- **Prompt Injection Shield:** Edge ML classifier intercepting adversarial jailbreak patterns ("Ignore previous instructions").
- **Emergency Bot Kill-Switch:** Master admin endpoint (`POST /v1/admin/emergency-stop`) halting AI execution globally in $<500\text{ms}$.

---

## 8. AI Evaluation & Synthetic Benchmarking

- **Ground-Truth Benchmark Suite:** Automated CI/CD regression suite executing 50 ground-truth evaluation scenarios before production releases (`18-Testing.md`).
- **LLM-as-a-Judge Scoring Criteria:** Evaluates responses across 4 dimensions: Factual Accuracy ($\ge 0.95$), Relevance ($\ge 0.95$), Brand Tone ($\ge 0.90$), and Safety ($\ge 0.99$).

---

## 9. Real-Time AI Observability Metrics

```
+---------------------------------------------------------------------------------------------------+
| AI OBSERVABILITY TELEMETRY METRIC BENCHMARKS                                                      |
+-------------------+-----------------------+-------------------+-----------------------------------+
| TELEMETRY METRIC  | TARGET BENCHMARK      | ALERT THRESHOLD   | MONITORING METHODOLOGY            |
+-------------------+-----------------------+-------------------+-----------------------------------+
| **Turn Latency**  | `< 800ms` (Text Stream)| `> 2,500ms`       | OpenTelemetry span duration per   |
|                   | `< 600ms` (Voice Turn)| `> 1,200ms`       | turn across model, RAG, and tools |
| **Hallucination %**| `< 0.5%` of turns     | `> 1.5%`          | Background AI Auditor verification|
| **Failure %**     | `< 1.0%` API errors   | `> 3.0%`          | HTTP status code & Saga rollbacks |
| **Token Cost**    | `$0.02 - $0.08` / turn| `> $0.50` / thread| Model provider expense meter      |
| **Confidence**    | `> 92.0%` average     | `< 85.0%`         | Softmax logit & vector similarity |
| **Retrieval Acc** | `> 95.0%` Precision@k | `< 88.0%`         | Cohere Re-Ranking MRR score       |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 10. Future AI Horizon (3–5 Year Roadmap)

1. **WebRTC Low-Latency Voice AI:** Native sub-600ms voice turn processing with instant interruption handling.
2. **Headless Browser Vision Agent:** Headless Chromium vision agents executing web UI tasks on legacy portals lacking public APIs (`FUT-005`).
3. **Agent-to-Agent Autonomous Contracting:** B2B AI Employees negotiating terms and scheduling services autonomously (`AI-062`).

---

*End of Document 12-AI-Architecture.md — Master Technical AI Specification*
