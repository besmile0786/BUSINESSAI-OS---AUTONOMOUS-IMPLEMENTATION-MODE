# ADR-005: SELECTION OF JWT, SAML 2.0 SSO & BCRYPT PASSWORDS
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Chief Information Security Officer (CISO), Security Architect  

---

## Context & Problem Statement
BusinessAI OS requires multi-tenant enterprise authentication supporting single sign-on (SSO), short-lived token lifetimes, remote session revocation, and SCIM 2.0 user directory provisioning.

## Decision Outcome
**Selected Short-Lived JWT Access Tokens (15-Min) + HttpOnly 30-Day Refresh Cookies + SAML 2.0 / Okta SSO + Bcrypt (12 Salt Rounds).**

### Key Justification
- **15-Min JWT Tokens:** Minimizes impact of token compromise while keeping edge ingress validation sub-5ms.
- **SAML 2.0 / Okta SSO:** Essential for enterprise buyers (Okta, Azure AD, Google Workspace).

---

*End of ADR-005*
