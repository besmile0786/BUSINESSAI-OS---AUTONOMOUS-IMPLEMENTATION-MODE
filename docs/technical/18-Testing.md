# BUSINESSAI OS — TESTING STRATEGY & SYNTHETIC AI EVALUATION
**Document ID:** `18-Testing.md`  
**Classification:** Quality Assurance & AI Evaluation Specification  
**Author:** BusinessAI OS Lead QA Engineer & AI Eval Lead  
**Date:** July 2026  

---

## 1. Testing Pyramid & Strategy Overview

```mermaid
pie title BusinessAI OS Testing Coverage Allocation
    "Unit Tests (Jest / Vitest)" : 40
    "Synthetic AI Evals (Prompt Regressions)" : 30
    "Integration Tests (Supertest / API)" : 15
    "End-to-End Tests (Playwright Widget UI)" : 10
    "Load & Stress Tests (k6 WebSockets)" : 5
```

---

## 2. Synthetic AI Evaluation Framework (LLM-as-a-Judge)

Before any prompt template or model router change is promoted to production, it must execute against a ground-truth evaluation dataset of **50 complex scenarios**:

```typescript
import { evaluateResponse } from '@businessai/eval-suite';

export interface EvalScenario {
  id: string;
  userPrompt: string;
  expectedToolsExecuted: string[];
  forbiddenTerms: string[];
  groundTruthFacts: string[];
}

export async function runPromptEval(scenario: EvalScenario, agentOutput: string) {
  const score = await evaluateResponse({
    prompt: scenario.userPrompt,
    actualOutput: agentOutput,
    groundTruth: scenario.groundTruthFacts,
    judgeModel: 'gpt-4o'
  });

  if (score.hallucinationDetected || score.factualAccuracy < 0.95) {
    throw new Error(`Eval failed for scenario ${scenario.id}: Accuracy ${score.factualAccuracy}`);
  }
  return score;
}
```

---

## 3. k6 Load Testing Script for WebSocket Ingress (`k6-ws-load.js`)

```javascript
import ws from 'k6/ws';
import { check } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 500 },  // Ramp up to 500 VUs
    { duration: '3m', target: 2000 }, // Sustained 2,000 active concurrent WebSocket chats
    { duration: '1m', target: 0 },    // Ramp down
  ],
};

export default function () {
  const url = 'wss://api.businessaios.com/v1/stream?token=test_jwt';
  const res = ws.connect(url, {}, function (socket) {
    socket.on('open', function () {
      socket.send(JSON.stringify({ event: 'client_message', payload: { content: 'Order status #10492' } }));
    });
    socket.on('message', function (data) {
      const msg = JSON.parse(data);
      check(msg, { 'Received agent response frame': (m) => m.event === 'agent_thinking' || m.event === 'agent_reply' });
      socket.close();
    });
  });
  check(res, { 'WebSocket Handshake 101 OK': (r) => r && r.status === 101 });
}
```

---

*End of Document 18-Testing.md*
