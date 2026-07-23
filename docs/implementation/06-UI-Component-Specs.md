# BUSINESSAI OS — MASTER UI COMPONENT SPECIFICATIONS
**Document ID:** `06-UI-Component-Specs.md`  
**Classification:** React 19 / Next.js 15 UI Component Specifications & Design Tokens  
**Author:** BusinessAI OS Lead Product Designer & Design System Engineer  
**Date:** July 2026  

---

## 1. Core Component Catalog & Props Contracts

### Component 1: `AddressFormWidget` (Generative UI Component)
- **Role:** Interactive micro-widget dynamically rendered inside the web chat thread when an AI Employee executes an address update.
- **Props Interface:**
```typescript
export interface AddressFormWidgetProps {
  orderId: string;
  currentAddress: string;
  onAddressSubmit: (newAddress: string) => Promise<void>;
  isReadOnly?: boolean;
}
```

---

*End of Document 06-UI-Component-Specs.md*
