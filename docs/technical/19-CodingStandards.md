# BUSINESSAI OS — CODING STANDARDS & ENGINEERING CONVENTIONS
**Document ID:** `19-CodingStandards.md`  
**Classification:** Engineering Style Guide & Architectural Patterns Specification  
**Author:** BusinessAI OS Engineering Standards Committee  
**Date:** July 2026  

---

## 1. TypeScript Engineering Conventions

- **Strict Null Checks:** `strict: true` enabled in `tsconfig.json`. No usage of `any` types without explicit approval; use `unknown` or generics instead.
- **Explicit Function Return Types:** All public class methods and exported module functions must specify explicit return types.
- **Naming Conventions:** `PascalCase` for React components, interfaces, and classes. `camelCase` for variables, functions, and properties. `UPPER_CASE` for global environment constants.

```typescript
// Good TypeScript Example
export interface OrderUpdateRequest {
  orderId: string;
  newAddress: string;
}

export async function processOrderAddressUpdate(
  request: OrderUpdateRequest
): Promise<Result<boolean, Error>> {
  if (!request.orderId || !request.newAddress) {
    return Result.err(new InvalidArgumentError('Order ID and address are required.'));
  }
  // Implementation
  return Result.ok(true);
}
```

---

## 2. Structured JSON Logging & Correlation IDs

All microservice logs must output structured JSON payloads containing a mandatory `correlation_id` header for distributed tracing across services:

```json
{
  "timestamp": "2026-07-23T12:00:00.104Z",
  "level": "INFO",
  "service": "agent-state-engine",
  "correlation_id": "corr_99841a0b-3c4d",
  "workspace_id": "ws_10492",
  "conversation_id": "c7f9d8a1",
  "event": "tool_executed_success",
  "tool_name": "update_shipping_address",
  "duration_ms": 142
}
```

---

## 3. Git Workflow & Pull Request Acceptance Criteria

```mermaid
graph LR
    FeatureBranch["feature/AI-007-mcp-client"] --> PR["Pull Request (GitHub)"]
    PR --> Checks["Automated Checks: Lint + Unit + Eval Suite"]
    Checks --> Review["2 Approved Code Reviews (Senior Eng)"]
    Review --> Merge["Squash & Merge to Main"]
```

### Mandatory PR Acceptance Checklist
- [ ] Code compiles with 0 TypeScript/Python linter errors.
- [ ] Unit & integration test coverage $>85\%$ on new modules.
- [ ] Synthetic AI evaluation regression suite passed (50 scenarios).
- [ ] No hardcoded secrets, API keys, or raw SQL strings in code.

---

*End of Document 19-CodingStandards.md*
