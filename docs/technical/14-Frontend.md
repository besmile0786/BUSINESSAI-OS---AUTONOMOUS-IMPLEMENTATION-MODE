# BUSINESSAI OS — FRONTEND ARCHITECTURE & DESIGN SYSTEM
**Document ID:** `14-Frontend.md`  
**Classification:** Frontend Engineering Specification & Design System  
**Author:** BusinessAI OS Lead Frontend Architect & UX Director  
**Date:** July 2026  

---

## 1. Embeddable Web Chat Widget SDK (<15kb Gzipped)

The customer-facing web chat widget is built using vanilla TypeScript and pre-compiled into an isolated **Shadow DOM** element to guarantee **zero global CSS contamination** on client websites.

```mermaid
graph TD
    HostSite["Client Website Host DOM"] --> ShadowHost["<div id='businessai-os-root'>"]
    ShadowHost --> ShadowDOM["#shadow-root (Closed Isolation Boundary)"]
    ShadowDOM --> WidgetUI["React / Vanilla Shadow Component"]
    WidgetUI --> WSConnection["WebSocket Stream Manager"]
```

### Script Tag Integration Pattern
```html
<!-- BusinessAI OS Embed Snippet (<15kb Async) -->
<script 
  src="https://cdn.businessaios.com/widget/v1/sdk.js" 
  data-workspace-id="ws_99841a0b" 
  async>
</script>
```

---

## 2. Generative UI Component Renderer Engine

When the AI Employee responds with dynamic UI objects, the Frontend Renderer dynamically parses the JSON payload and mounts native interactive React micro-widgets inside the chat thread:

```typescript
// Generative UI Component Registry
import { AddressFormWidget } from './widgets/AddressFormWidget';
import { ProductCarouselWidget } from './widgets/ProductCarouselWidget';
import { DateSchedulerWidget } from './widgets/DateSchedulerWidget';

export const WidgetRegistry: Record<string, React.FC<any>> = {
  AddressFormWidget,
  ProductCarouselWidget,
  DateSchedulerWidget,
};

export const GenerativeUIRenderer: React.FC<{ payload: { type: string; props: any } }> = ({ payload }) => {
  const Component = WidgetRegistry[payload.type];
  if (!Component) return <div className="text-red-400">Unsupported UI Component</div>;
  return <Component {...payload.props} />;
};
```

---

## 3. Design System Tokens & Color Palette

```
+---------------------------------------------------------------------------------------------------+
| DESIGN SYSTEM COLOR TOKENS                                                                        |
+-------------------+-----------------------+-------------------+-----------------------------------+
| TOKEN NAME        | HEX COLOR CODE        | HSL VALUES        | USAGE ROLE                        |
+-------------------+-----------------------+-------------------+-----------------------------------+
| `--color-primary` | `#4F46E5` (Indigo)    | HSL(243, 75%, 59%)| Primary Brand Accent & Action BTNs|
| `--color-accent`  | `#06B6D4` (Cyan)      | HSL(189, 94%, 43%)| Micro-Interaction Active States   |
| `--color-bg-dark` | `#0B0F19` (Obsidian)  | HSL(222, 47%, 7%) | Primary Dark Mode Background      |
| `--color-surface` | `#1E293B` (Slate Dark)| HSL(217, 33%, 17%)| Glassmorphism Dashboard Cards     |
| `--color-text`    | `#F8FAFC` (Off-White) | HSL(210, 40%, 98%)| High-Contrast Body Typography     |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 4. Accessibility & Mobile Responsiveness
- **WCAG 2.1 AA Compliance:** Full keyboard tab-index navigation (`Tab`, `Shift+Tab`, `Enter`, `Escape`), high contrast text ratios ($>4.5:1$), and ARIA live regions for screen readers (`aria-live="polite"`).
- **Mobile Viewport Optimization:** Auto-expands to full screen on viewports $<640\text{px}$ width with native iOS/Android swipe-down gesture to dismiss.

---

*End of Document 14-Frontend.md*
