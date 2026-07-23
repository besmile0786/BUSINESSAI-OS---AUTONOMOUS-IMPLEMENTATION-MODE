# BUSINESSAI OS — MASTER CODING STANDARDS & CODE GOVERNANCE
**Document ID:** `19-Coding-Standards.md`  
**Classification:** Enterprise Engineering Coding Standards & AI Agent Code Governance  
**Author:** BusinessAI OS Architecture Review Board (Principal Software Architect, Staff Engineer, TypeScript Lead, NestJS Lead, React Lead)  
**Date:** July 2026  

---

## 1. Executive Summary & Coding Philosophy

**BusinessAI OS** enforces a strict, enterprise-grade engineering standard across all human engineers and AI coding assistants (Antigravity, Claude Code, GitHub Copilot, Cursor).

### Core Engineering Principles
1. **Strict Type-First Safety:** 100% strict TypeScript mode (`noImplicitAny`, `strictNullChecks`). Usage of `any` is strictly **forbidden**.
2. **Domain-Driven Clean Architecture:** Clear layer boundaries: Presentation Layer $\rightarrow$ Application Services $\rightarrow$ Domain Entities $\rightarrow$ Infrastructure Repositories.
3. **Zero Security & Lint Compromise:** Every pull request must pass 0 ESLint errors, 0 Prettier formatting issues, 0 SAST security findings, and $\ge 85\%$ test coverage.
4. **AI Coding Agent Governance:** AI agents must abide by explicit file boundaries, never alter core security guards or database schema files without explicit human approval.

---

## 2. Naming Conventions Matrix

```
+---------------------------------------------------------------------------------------------------+
| COMPREHENSIVE NAMING CONVENTIONS SPECIFICATION                                                    |
+-------------------+-----------------------+-----------------------+-------------------------------+
| ENTITY TYPE       | CASE STYLE            | CORRECT EXAMPLE       | INCORRECT EXAMPLE             |
+-------------------+-----------------------+-----------------------+-------------------------------+
| **Files & Folders**| `kebab-case`          | `crm-service.ts`      | `CRMService.ts`, `crmService` |
| **Classes & Types**| `PascalCase`         | `ConversationService` | `conversationService`         |
| **Interfaces**    | `PascalCase`          | `UserProfile`         | `IUserProfile` (No `I` prefix)|
| **Enums**         | `PascalCase`          | `AgentRole`           | `agent_role`, `AGENT_ROLE`    |
| **Variables**     | `camelCase`           | `contactEmail`        | `ContactEmail`, `contact_email`|
| **Constants**     | `UPPER_SNAKE_CASE`    | `MAX_RETRY_COUNT`     | `maxRetryCount`               |
| **React Components**| `PascalCase`       | `AddressFormWidget`   | `addressFormWidget`           |
| **React Hooks**   | `camelCase` (`use*`)  | `useWebSocketStream`  | `webSocketStream`             |
| **NestJS DTOs**   | `PascalCase` (`*Dto`) | `UpdateContactDto`    | `updateContactPayload`        |
| **DB Tables**     | `snake_case` (plural) | `knowledge_documents` | `KnowledgeDocuments`, `document`|
+-------------------+-----------------------+-----------------------+-------------------------------+
```

---

## 3. TypeScript Standards & Rules

### Rule 1: No `any` — Use `unknown` or Generics
```typescript
// ❌ INCORRECT (Forbidden)
function parsePayload(data: any): any {
  return JSON.parse(data);
}

// ✅ CORRECT (Mandatory)
function parsePayload<T>(data: string): T {
  return JSON.parse(data) as T;
}
```

### Rule 2: Discriminated Unions for Agent States
```typescript
// ✅ MANDATORY PATTERN FOR STATEFUL AGENT NODES
type AgentTurnState =
  | { status: 'idle' }
  | { status: 'thinking'; currentStep: string }
  | { status: 'executing_tool'; toolName: string; args: Record<string, unknown> }
  | { status: 'completed'; finalOutput: string; confidenceScore: number }
  | { status: 'escalated'; escalationReason: string };
```

---

## 4. React 19 & Next.js 15 Standards

### Rule 1: Server Components (RSC) by Default
- All Next.js 15 App Router pages and layouts are **Server Components** by default.
- Add `'use client'` **only** at the leaf node of interactive UI trees (e.g., forms, dropdowns, WebSockets).

```tsx
// ✅ CORRECT: Next.js 15 Server Component fetching data at build/request time
import { db } from '@businessai/db';

export default async function ContactProfilePage({ params }: { params: { contactId: string } }) {
  const contact = await db.contact.findUnique({ where: { id: params.contactId } });
  if (!contact) return <div>Contact Not Found</div>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">{contact.fullName}</h1>
      <p className="text-muted-foreground">{contact.email}</p>
    </div>
  );
}
```

---

## 5. NestJS Standards & Dependency Injection

```typescript
// ✅ MANDATORY NESTJS CONTROLLER PATTERN
import { Controller, Post, Body, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { CreateContactDto } from '../dtos/create-contact.dto';
import { CrmService } from '../services/crm.service';

@Controller('v1/crm/contacts')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Post()
  @Roles('admin', 'agent')
  @HttpCode(HttpStatus.CREATED)
  async createContact(@Body() dto: CreateContactDto) {
    return this.crmService.createContact(dto);
  }
}
```

---

## 6. Git Commit & Branching Standards (Conventional Commits)

### Branch Naming Conventions
- `feature/ws-10492-inbox-takeover` (Feature implementation)
- `fix/ws-10492-rag-rerank-timeout` (Bug fix)
- `refactor/crm-dedup-logic` (Code refactoring)

### Conventional Commit Message Format
- `feat(inbox): add 1-click takeover button for human agents`
- `fix(ai-engine): resolve memory leak in LangGraph turn state serialization`
- `docs(api): update OpenAPI 3.1 schema for POST /v1/knowledge/scrape`
- `sec(auth): enforce TOTP 2FA requirement for Admin logins`

---

## 7. AI Coding Agent Governance & Directives

When AI Coding Assistants (Antigravity, Claude Code, GitHub Copilot, Cursor) operate on the BusinessAI OS codebase, they must follow these strict rules:

```
+---------------------------------------------------------------------------------------------------+
| AI CODING AGENT GOVERNANCE DIRECTIVES                                                             |
+-------------------+-------------------------------------------------------------------------------+
| DIRECTIVE CATEGORY| MANDATORY DIRECTIVE & CONSTRAINTS                                             |
+-------------------+-------------------------------------------------------------------------------+
| **Allowed Scope** | Modifying features inside assigned `apps/` or `services/` sub-directories.    |
| **Forbidden Scope**| Modifying root security guards (`16-Security.md`), database schemas           |
|                   | (`schema.prisma`), or core API contracts without explicit user approval.      |
| **Code Style**    | Must execute Prettier and ESLint formatting prior to proposing code diffs.     |
| **Unit Testing**  | Must write corresponding Jest / Vitest unit tests for all new functions added. |
| **Human Review**  | All AI-generated code diffs require human engineer review before main merge.  |
+-------------------+-------------------------------------------------------------------------------+
```

---

## 8. Quality Gates & Release Checklists

### Mandatory Pull Request Checklist
- [x] Code passes `npm run lint` with 0 warnings/errors.
- [x] Code passes `npm run type-check` with 0 TypeScript compilation errors.
- [x] Unit test coverage maintained $\ge 85.0\%$.
- [x] All exported functions have explicit TypeScript return types.
- [x] Conventional Commit message format enforced.

---

*End of Document 19-Coding-Standards.md — Master Technical Specification*
