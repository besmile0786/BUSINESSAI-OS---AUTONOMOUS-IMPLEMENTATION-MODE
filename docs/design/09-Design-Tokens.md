# BUSINESSAI OS — DESIGN TOKEN SPECIFICATION
**Document ID:** `09-Design-Tokens.md`  
**Classification:** Design Token Data Architecture Specification  
**Author:** SaaS Design System Engineer  
**Date:** July 2026  

---

## 1. Core Design Tokens Specification (JSON Format)

```json
{
  "token_version": "1.0.0",
  "color": {
    "brand": {
      "primary": { "value": "#4F46E5", "type": "color" },
      "primary_hover": { "value": "#4338CA", "type": "color" },
      "accent": { "value": "#06B6D4", "type": "color" }
    },
    "background": {
      "canvas": { "value": "#0B0F19", "type": "color" },
      "surface_glass": { "value": "rgba(30, 41, 59, 0.60)", "type": "color" },
      "border_glass": { "value": "rgba(51, 65, 85, 0.40)", "type": "color" }
    },
    "text": {
      "primary": { "value": "#F8FAFC", "type": "color" },
      "muted": { "value": "#94A3B8", "type": "color" }
    }
  },
  "spacing": {
    "xs": { "value": "4px", "type": "dimension" },
    "sm": { "value": "8px", "type": "dimension" },
    "md": { "value": "16px", "type": "dimension" },
    "lg": { "value": "24px", "type": "dimension" },
    "xl": { "value": "32px", "type": "dimension" }
  },
  "borderRadius": {
    "sm": { "value": "4px", "type": "borderRadius" },
    "md": { "value": "8px", "type": "borderRadius" },
    "lg": { "value": "12px", "type": "borderRadius" },
    "xl": { "value": "16px", "type": "borderRadius" }
  },
  "zIndex": {
    "dropdown": { "value": 1000 },
    "modal": { "value": 1300 },
    "toast": { "value": 1500 }
  }
}
```

---

*End of Document 09-Design-Tokens.md*
