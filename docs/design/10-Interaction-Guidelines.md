# BUSINESSAI OS — INTERACTION GUIDELINES & MOTION SYSTEM
**Document ID:** `10-Interaction-Guidelines.md`  
**Classification:** Motion Design & Interaction Behavior Specification  
**Author:** Lead Interaction Designer  
**Date:** July 2026  

---

## 1. Motion Principles & Transition Curves

Motion in BusinessAI OS is **snappy, responsive, and functional**, providing instant physical feedback to user inputs.

```
+---------------------------------------------------------------------------------------------------+
| MOTION SYSTEM CUBIC-BEZIER CURVES                                                                 |
+-------------------+-----------------------+-------------------+-----------------------------------+
| MOTION ALIAS      | DURATION (MS)         | CUBIC-BEZIER CURVE| APPLICABILITY ROLE                |
+-------------------+-----------------------+-------------------+-----------------------------------+
| `ease-fast`       | 150ms                 | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover states, Tooltips, Buttons   |
| `ease-modal`      | 250ms                 | `cubic-bezier(0, 0, 0.2, 1)`   | Modal entrance & Drawer slide     |
| `ease-generative` | 350ms                 | `cubic-bezier(0.34, 1.56, 0.64, 1)`| Generative UI Micro-Widget Spring |
+-------------------+-----------------------+-------------------+-----------------------------------+
```

---

## 2. Micro-Interactions & Feedback Rules
- **Button Active Press:** Scales down subtely to `transform: scale(0.98)` on active press.
- **Toast Notifications:** Auto-dismiss after **4,000ms** with manual swipe/click dismiss option.
- **Skeleton Shimmer Loading:** Linear gradient shimmer animation (`background-position: -200% to 200%`) running infinitely at 1.5s loop duration.

---

*End of Document 10-Interaction-Guidelines.md — Complete UX & Design Suite*
