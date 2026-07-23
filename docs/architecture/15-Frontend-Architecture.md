# BUSINESSAI OS — MASTER FRONTEND ARCHITECTURE DOCUMENT
**Document ID:** `15-Frontend-Architecture.md`  
**Classification:** Production Frontend Engineering & Design System Architecture  
**Author:** BusinessAI OS Frontend Architecture Board (Principal Frontend Architect, Next.js 15 Architect, Design System Engineer)  
**Date:** July 2026  

---

## 1. Executive Summary & Frontend Philosophy

**BusinessAI OS** frontend is engineered as a modern, high-performance, accessible enterprise web application built on **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **TanStack Query (v5)**, **Zustand**, and **Framer Motion**.

### Core Frontend Architectural Principles
1. **Server-First Next.js 15 App Router Architecture:** Leveraging Server Components (RSC) by default for initial page loads and data fetching, isolating Client Components (`'use client'`) strictly to interactive UI trees.
2. **Sub-15kb Isolated Embeddable Widget SDK:** The customer-facing web chat widget compiles to a zero-dependency, Shadow DOM isolated Vanilla JS SDK with zero global CSS pollution (`14-Frontend.md`).
3. **Generative UI Component Renderer Engine:** Dynamic React micro-widgets (Address forms, order carousels, date schedulers) constructed at runtime from structured JSON payloads emitted by AI Employees.
4. **Sub-100ms Perceived Latency:** Optimistic UI updates, TanStack Query v5 smart caching, React 19 streaming Suspense boundaries, and `@tanstack/react-virtual` list virtualization.

```mermaid
graph TD
    FEArch["Master Frontend Architecture"] --> Next15["1. Next.js 15 App Router & Server Components"]
    FEArch --> UIEngine["2. Generative UI Micro-Widget Engine (React 19)"]
    FEArch --> StateEngine["3. State Management (Zustand + TanStack Query v5)"]
    FEArch --> DesignSys["4. Design System & Tokens (Tailwind + shadcn/ui)"]
```

---

## 2. Project Directory Structure (Next.js 15 App Router)

```
BusinessAI OS Frontend Directory Architecture:
├── app/                        # Next.js 15 App Router Pages & Layouts
│   ├── (auth)/                 # Unauthenticated Routes (Login, Signup, Reset)
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── layout.tsx
│   ├── (onboarding)/           # 3-Minute Onboarding Wizard
│   │   └── page.tsx
│   ├── (dashboard)/            # Authenticated App Workspace
│   │   ├── app/
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── inbox/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [conversationId]/page.tsx
│   │   │   ├── crm/page.tsx
│   │   │   ├── knowledge/page.tsx
│   │   │   ├── workflows/page.tsx
│   │   │   ├── analytics/page.tsx
│   │   │   ├── integrations/page.tsx
│   │   │   └── settings/page.tsx
│   │   └── layout.tsx
│   ├── api/                    # Next.js Route Handlers (Edge Proxy)
│   ├── layout.tsx              # Root Layout (Theme, Providers, Fonts)
│   ├── loading.tsx             # Root Loading Suspense Shimmer
│   ├── error.tsx               # Root Error Boundary Catch
│   └── not-found.tsx           # Custom 404 Page
├── components/                 # Atomic Design Component Library
│   ├── ui/                     # shadcn/ui Base Controls (Button, Input, Modal)
│   ├── generative/             # Generative UI Widgets (AddressForm, ProductCarousel)
│   └── shared/                 # Shared App Layout Organisms (Sidebar, Header, CommandPalette)
├── features/                   # Domain Feature Modules
│   ├── inbox/                  # Inbox 3-Pane Split View Components & Hooks
│   ├── crm/                    # CRM Profile & Timeline Components
│   ├── knowledge/              # Scraper Progress & Chunk Inspector
│   └── workflows/              # React Flow Visual Node Builder
├── hooks/                      # Custom React Custom Hooks (useWebSocket, useDebounce)
├── lib/                        # Third-Party Libraries Config (Axios, Qdrant Client)
├── services/                   # TanStack Query API Service Functions
├── stores/                     # Zustand Global State Stores (useUserStore, useInboxStore)
├── styles/                     # Tailwind CSS Global Design Tokens & Glassmorphism
├── types/                      # TypeScript Global Type Definitions
└── utils/                      # Helper Functions (Formatters, DOMPurify Sanitizer)
```

---

## 3. Routing & Route Protection Architecture

```mermaid
graph TD
    Request["Incoming URL Request"] --> Middleware["Next.js Middleware (`middleware.ts`)"]
    
    Middleware -->|No Auth Token| PublicCheck{"Is Public Route?"}
    PublicCheck -->|Yes: `/`, `/pricing`| AllowPublic["Render Public Page"]
    PublicCheck -->|No: `/app/*`| RedirectLogin["Redirect to `/auth/login`"]

    Middleware -->|Has Valid Auth Token| RoleCheck{"Check RBAC Role"}
    RoleCheck -->|Authorized| RenderApp["Render Protected App Workspace"]
    RoleCheck -->|Unauthorized| Denied403["Render 403 Forbidden Page"]
```

---

## 4. State Management Architecture

```
+---------------------------------------------------------------------------------------------------+
| STATE MANAGEMENT LAYER SPECIFICATION                                                              |
+-------------------+-----------------------+-------------------------------------------------------+
| STATE CATEGORY    | TECHNOLOGY SOLUTION   | APPLICABILITY AND SCOPE                               |
+-------------------+-----------------------+-------------------------------------------------------+
| **Local State**   | React `useState`      | Component-scoped UI toggles (dropdown open, modal).  |
| **Server State**  | TanStack Query v5     | API data fetching, background revalidation, caching. |
| **Global State**  | Zustand               | Active user profile, theme mode, global sidebar state.|
| **Form State**    | React Hook Form + Zod | Form validation, dirty field tracking, auto-save.     |
| **URL State**     | `nuqs` (Next URL State)| Search filters, date ranges, tab selections in URL.   |
+-------------------+-----------------------+-------------------------------------------------------+
```

### Zustand Global Store Example (`useInboxStore.ts`)
```typescript
import { create } from 'zustand';

interface InboxState {
  activeConversationId: string | null;
  isCopilotSuggesting: boolean;
  selectedFilter: 'all' | 'urgent' | 'assigned';
  setActiveConversation: (id: string | null) => void;
  setFilter: (filter: 'all' | 'urgent' | 'assigned') => void;
}

export const useInboxStore = create<InboxState>((set) => ({
  activeConversationId: null,
  isCopilotSuggesting: false,
  selectedFilter: 'urgent',
  setActiveConversation: (id) => set({ activeConversationId: id }),
  setFilter: (filter) => set({ selectedFilter: filter }),
}));
```

---

## 5. Design System & Styling Architecture

- **Tailwind CSS Configuration:** Extended custom theme matching the **Obsidian Dark Mode Core** (`#0B0F19`) and Glassmorphism design tokens (`01-Design-System.md`).
- **Icons:** **Lucide-React** icon library loaded as SVG components.
- **Theme Strategy:** Class-based theme toggling (`<html class="dark">`) supporting `System`, `Dark`, and `Light` modes via `next-themes`.

---

## 6. Feature Modules Architecture (Key Interfaces)

### 1. Human Inbox Workspace (`/app/inbox`)
- **Layout:** 3-Pane Split View (`06-Dashboard-Layouts.md`) using `@tanstack/react-virtual` for high-throughput smooth virtual scrolling over 10,000 threads.

### 2. Generative UI Micro-Widget Engine (`/components/generative`)
- Dynamically renders interactive React micro-widgets based on JSON component schemas (`14-Frontend.md`).

### 3. Visual Workflow Builder (`/app/workflows`)
- Built using **React Flow** with custom nodes, connector ports, and drag-and-drop node palettes.

---

## 7. Realtime WebSockets Protocol Integration

```typescript
// Custom React Hook: useWebSocketStream.ts
import { useEffect, useState } from 'react';
import { useInboxStore } from '@/stores/useInboxStore';

export function useWebSocketStream(conversationId: string) {
  const [messages, setMessages] = useState<any[]>([]);
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(`wss://api.businessaios.com/v1/stream?token=${localStorage.getItem('token')}`);

    ws.onmessage = (event) => {
      const frame = JSON.parse(event.data);
      if (frame.event === 'agent_thinking') {
        setIsThinking(true);
      } else if (frame.event === 'agent_stream_chunk') {
        setIsThinking(false);
        // Append streaming token delta to message thread
      }
    };

    return () => ws.close();
  }, [conversationId]);

  return { messages, isThinking };
}
```

---

## 8. Performance Optimization & Bundle Budgets

```
+---------------------------------------------------------------------------------------------------+
| FRONTEND PERFORMANCE BENCHMARK BUDGETS                                                            |
+-------------------+-----------------------+-------------------------------------------------------+
| PERFORMANCE KPI   | TARGET BUDGET         | OPTIMIZATION TECHNIQUE APPLIED                        |
+-------------------+-----------------------+-------------------------------------------------------+
| **Widget Bundle** | `< 15kb` gzipped      | Vanilla TS compiled with Rollup; Shadow DOM isolation.|
| **First Content** | `< 0.8s` (FCP)        | Next.js Server Components (RSC) + Edge SSR.           |
| **Interaction**   | `< 50ms` (INP)        | React 19 automatic compiler memoization.              |
| **Image Loading** | Next `<Image>` WebP   | Auto-AVIF conversion, responsive `srcset`, lazy load. |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 9. Accessibility (WCAG 2.1 AA Compliance)
- **Radix UI Primitives:** Base components (Modals, Tooltips, Dropdowns) are built on top of Radix UI primitives, ensuring native keyboard focus management and screen reader ARIA roles (`role="dialog"`, `aria-live="polite"`).

---

## 10. Frontend Security & XSS Sanitization
- **DOMPurify Sanitization:** All raw HTML rendered from user inputs or email threads passes through **DOMPurify** before DOM mounting.
- **Content Security Policy (CSP):** Strict CSP headers (`script-src 'self' 'unsafe-inline' cdn.businessaios.com`) blocking unauthorized script execution.

---

## 11. Testing Architecture

```
+---------------------------------------------------------------------------------------------------+
| FRONTEND TESTING MATRIX                                                                           |
+-------------------+-----------------------+-------------------------------------------------------+
| TEST LEVEL        | TOOLING FRAMEWORK     | TARGET COVERAGE                                       |
+-------------------+-----------------------+-------------------------------------------------------+
| **Unit Tests**    | Vitest                | 100% coverage on utils, formatters, and custom hooks. |
| **Component**     | React Testing Library | Interactive testing on forms and Generative UI widgets.|
| **E2E Testing**   | Playwright            | Full end-to-end user journeys (Onboarding to Inbox).  |
| **Accessibility** | `@axe-core/react`     | Automated CI checking for 0 WCAG 2.1 AA violations.   |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

*End of Document 15-Frontend-Architecture.md — Master Technical Specification*
