# ADR-009: SELECTION OF CLIENT-SIDE PII REDACTION & MASTER BOT KILL-SWITCH
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Chief Information Security Officer (CISO), Security Architect  

---

## Context & Problem Statement
BusinessAI OS must guarantee that credit card numbers (PCI), Social Security Numbers (SSN), and medical PHI are never transmitted to external LLM provider APIs.

## Decision Outcome
**Selected Client-Side Edge PII/PCI Redaction Transformer + HashiCorp Vault Secrets + Master Emergency Bot Kill-Switch (`POST /v1/admin/emergency-stop`).**

### Key Justification
- **PII Redaction Transformer:** Luhn algorithm verified credit card and SSN regex masking strips sensitive data before LLM dispatch.
- **Master Emergency Kill-Switch:** Halts all AI dispatches globally in $<500\text{ms}$ and routes 100% of traffic to human queues in case of a prompt injection breach.

---

*End of ADR-009*
