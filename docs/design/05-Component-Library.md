# BUSINESSAI OS — COMPONENT LIBRARY CATALOG
**Document ID:** `05-Component-Library.md`  
**Classification:** Complete UI Component Architecture Catalog  
**Author:** SaaS Design System Engineer  
**Date:** July 2026  

---

## 1. Master Component Architecture Taxonomy

```mermaid
graph TD
    Catalog["Component Library Catalog"] --> Atoms["1. Atoms (Base Controls)"]
    Catalog --> Molecules["2. Molecules (Composite Controls)"]
    Catalog --> Organisms["3. Organisms (Complex UI Sections)"]
    Catalog --> GenUI["4. Generative UI Components (Dynamic Agent Widgets)"]
```

---

## 2. Atomic Component Specifications

```
+---------------------------------------------------------------------------------------------------+
| ATOMIC COMPONENT SPECIFICATIONS                                                                   |
+-------------------+-----------------------+-------------------+-----------------------------------+
| COMPONENT NAME    | VARIANCE OPTIONS      | STATE STYLES      | ACCESSIBILITY BEHAVIOR            |
+-------------------+-----------------------+-------------------+-----------------------------------+
| `Button`          | Primary, Secondary,   | Default, Hover,   | `type="button"`, focus ring,      |
|                   | Danger, Ghost, Glass  | Focus, Disabled   | `aria-busy` when loading          |
| ----------------- | --------------------- | ----------------- | --------------------------------- |
| `TextInput`       | Text, Email, Password,| Default, Focus,   | `<label>` bound via `htmlFor`,    |
|                   | Search, Monospace     | Error, Valid      | `aria-invalid="true"` on error    |
| ----------------- | --------------------- | ----------------- | --------------------------------- |
| `Badge`           | Success (Green),      | Solid, Outline,   | High contrast color text,         |
|                   | Warning (Amber), Red  | Subtle Glow       | `role="status"`                   |
| ----------------- | --------------------- | ----------------- | --------------------------------- |
| `Avatar`          | Small (24px), Medium, | Image Loaded,     | Alt text with user full name,     |
|                   | Large (48px), Circle  | Fallback Initials | fallback letter badges            |
| ----------------- | --------------------- | ----------------- | --------------------------------- |
| `Switch`          | Toggle On / Off       | Active, Disabled  | `role="switch"`, `aria-checked`   |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 3. Generative UI Component Specs (Dynamic Agent Widgets)

Generative UI components are micro-widgets constructed dynamically by the AI Employee inside conversation threads:

### 1. `AddressFormWidget`
- **Purpose:** Renders an interactive shipping address form directly inside chat for user verification.
- **Props:** `orderId: string`, `currentAddress: string`, `submitAction: string`.
- **States:** Draft, Submitting (Spinner), Success (Green Check), Error (Invalid Address Alert).

### 2. `ProductCarouselWidget`
- **Purpose:** Displays an interactive carousel of alternative replacement products for exchange requests.
- **Props:** `products: Array<{ id, title, price, imageUrl, inStock }>`.
- **States:** Interactive Horizontal Scroll, Item Selected, Confirmation Card.

### 3. `DateSchedulerWidget`
- **Purpose:** Renders an interactive calendar date/time picker for booking support calls or depositions.
- **Props:** `availableSlots: Array<{ date: string, times: string[] }>`.
- **States:** Date Selected, Time Slot Selected, Confirmation Badge.

---

*End of Document 05-Component-Library.md*
