# BUSINESSAI OS — BACKEND ARCHITECTURE & SAGA ENGINE
**Document ID:** `15-Backend.md`  
**Classification:** Microservices Engineering & Distributed Job Engine  
**Author:** BusinessAI OS Principal Backend Engineer  
**Date:** July 2026  

---

## 1. Microservices Topology & Responsibility Matrix

```mermaid
graph TD
    Ingress["1. Ingress API Service (Node.js)"] --> Queue["2. Redis / BullMQ Job Queue"]
    Queue --> AgentWorker["3. Agent State Execution Worker (TypeScript)"]
    Queue --> RAGWorker["4. Vector Ingestion & RAG Worker (Python)"]
    Queue --> SagaWorker["5. Tool Sandbox Saga Worker (Node/WASM)"]
    
    SagaWorker --> RollbackEngine["6. Compensation Rollback Engine"]
```

---

## 2. Distributed Queue Queue Specification (BullMQ / Redis)

```
+---------------------------------------------------------------------------------------------------+
| BULLMQ QUEUE TOPOLOGY SPECIFICATION                                                               |
+---------------------------+-------------------+-------------------+-------------------------------+
| QUEUE NAME                | CONCURRENCY CAP   | MAX RETRIES       | RETRY BACKOFF STRATEGY        |
+---------------------------+-------------------+-------------------+-------------------------------+
| `queue:agent-turn`        | 500 / Worker Pod  | 3 Retries         | Exponential (100ms, 500ms)    |
| `queue:rag-indexing`      | 50 / Worker Pod   | 5 Retries         | Fixed 2 Seconds               |
| `queue:tool-execution`    | 200 / Worker Pod  | 2 Retries         | Instant Failover              |
| `queue:outbound-sms`      | 100 / Worker Pod  | 3 Retries         | Exponential (10s, 60s)        |
+---------------------------+-------------------+-------------------+-------------------------------+
```

---

## 3. Saga Transaction Orchestrator (Two-Phase Tool Execution)

To guarantee database integrity across external APIs (e.g., Shopify + Stripe), tool executions execute under an **Idempotent Saga Pattern Orchestrator**:

```typescript
export interface SagaStep {
  stepName: string;
  execute: () => Promise<any>;
  compensate: () => Promise<any>; // Rollback endpoint if downstream fails
}

export class SagaOrchestrator {
  private executedSteps: SagaStep[] = [];

  async runSaga(steps: SagaStep[]) {
    for (const step of steps) {
      try {
        const result = await step.execute();
        this.executedSteps.push(step);
      } catch (error) {
        console.error(`Saga failed at step: ${step.stepName}. Initiating compensating rollbacks...`);
        await this.rollback();
        throw new Error(`Saga Transaction Aborted: ${error.message}`);
      }
    }
  }

  private async rollback() {
    for (const step of this.executedSteps.reverse()) {
      try {
        await step.compensate();
      } catch (rollbackError) {
        console.critical(`Rollback failed for ${step.stepName}: ${rollbackError.message}`);
      }
    }
  }
}
```

---

## 4. WASM Sandbox Isolation Runtime
Dynamic code execution (`SND-001` - `SND-004`) runs inside isolated **Wasmtime (WebAssembly)** instances bounded by:
- **Memory Limit:** 512 MB RAM hard limit per execution.
- **CPU Time Limit:** 2,000ms wall-clock execution cap.
- **Network Egress:** Locked to whitelisted workspace API endpoints only.

---

*End of Document 15-Backend.md*
