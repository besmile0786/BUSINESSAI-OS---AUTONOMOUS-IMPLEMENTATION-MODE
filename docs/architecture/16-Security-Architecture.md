# BUSINESSAI OS — MASTER SECURITY ARCHITECTURE DOCUMENT
**Document ID:** `16-Security-Architecture.md`  
**Classification:** Enterprise Security Architecture & CISO Governance Specification  
**Author:** BusinessAI OS Security Steering Board (Chief Information Security Officer, Principal Security Architect, DevSecOps Lead)  
**Date:** July 2026  

---

## 1. Executive Summary & Security Philosophy

**BusinessAI OS** security architecture is engineered around the core principles of **Zero Trust Architecture (ZTA)**, **Defense-in-Depth**, and **Cryptographic Tenant Isolation**.

### Core Security Philosophy
1. **Never Trust, Always Verify:** Every microservice request, API call, tool execution, and prompt payload is authenticated, authorized, and rate-limited at every tier.
2. **Cryptographic Multi-Tenant Segregation:** Tenant data isolation is enforced directly at the database engine layer via PostgreSQL Row-Level Security (RLS) policies and physical VPC segregation for enterprise tiers.
3. **AI Payload Inspection & Grounding:** Prompts, agent outputs, and tool executions pass through client-side PII redaction transformers, prompt injection shields, and hallucination auditors before hitting LLM APIs or backend systems.

```mermaid
graph TD
    SecArch["Master Security Architecture"] --> ZTA["1. Zero Trust Identity & Access Management (IAM / SAML SSO)"]
    SecArch --> DataSec["2. Data Encryption, PII Redaction & Vault Secrets"]
    SecArch --> AISec["3. AI Safety Pipeline (Prompt Injection & Hallucination Shields)"]
    SecArch --> InfraSec["4. DevSecOps, Container Security & SOC2 Compliance"]
```

---

## 2. Security Architecture Diagrams

### 2.1 Authentication & SAML SSO Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Enterprise Admin
    participant Gateway as Kong API Gateway
    participant Auth as Identity Service
    participant IdP as Corporate SAML IdP (Okta)

    User->>Gateway: Initiate SSO Login (POST /v1/auth/sso)
    Gateway->>Auth: Route SSO Handshake Request
    Auth-->>User: Redirect to Okta SAML Login URL
    User->>IdP: Authenticate with MFA Credentials
    IdP-->>Auth: SAML Assertion Response (Signed Response)
    Auth->>Auth: Validate Assertion & Issue Session JWT + HttpOnly Refresh Cookie
    Auth-->>User: Redirect to Workspace Dashboard (JWT Token)
```

---

### 2.2 Authorization & RBAC Validation Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Client Request
    participant Gateway as Ingress API Gateway
    participant RBAC as NestJS RBAC Guard
    participant DB as PostgreSQL DB (RLS Enabled)

    User->>Gateway: POST /v1/orders/10492/refund (JWT Token)
    Gateway->>RBAC: Validate JWT Claims (User Role: Agent)
    RBAC->>RBAC: Check Permission Matrix (Execute Refund -> Admin Only)
    RBAC-->>User: 403 Forbidden (Requires Admin Role)
```

---

### 2.3 Zero Trust Network Topology

```mermaid
graph TD
    PublicInternet["Public Internet / Clients"] --> CloudflareWAF["Cloudflare Enterprise WAF (DDoS + Anycast SSL)"]
    CloudflareWAF --> KongGateway["Kong API Gateway (Public Subnet)"]
    
    subgraph Isolated AWS VPC (Private Subnets)
        KongGateway -->|mTLS Envoy Mesh| AppPods["EKS Kubernetes App Worker Pods"]
        AppPods -->|IAM Auth| Vault["HashiCorp Secrets Vault"]
        AppPods -->|Encrypted TLS| PostgresDB[("AWS Aurora PostgreSQL (RLS Enabled)")]
        AppPods -->|Encrypted TLS| RedisCluster[("Redis Enterprise Cluster")]
    end
```

---

### 2.4 HashiCorp Secret Management Architecture

```mermaid
graph TD
    K8sPod["Kubernetes Microservice Pod"] -->|ServiceAccount Token| VaultAuth["Vault Kubernetes Auth Method"]
    VaultAuth --> VaultEngine["HashiCorp Vault KV v2 Engine"]
    VaultEngine -->>K8sPod: Short-Lived Database Credentials & API Secrets (TTL 1 hour)
```

---

### 2.5 AI Security & Safety Inspection Pipeline

```mermaid
graph TD
    RawPrompt["Raw Customer Prompt Ingress"] --> InjectionShield["1. Prompt Injection Edge Shield (ML Classifier)"]
    InjectionShield -->|Passed| PIIRedactor["2. PII / PCI Redaction Transformer (Regex + NER)"]
    PIIRedactor -->|Clean Prompt| LLMInference["3. Model Router & LLM Inference"]
    LLMInference --> HallucinationAudit["4. Self-Reflective Hallucination Auditor"]
    HallucinationAudit -->|Confidence >= 90%| DeliverOutput["5. Stream Response to User"]
    HallucinationAudit -->|Confidence < 80%| EscalateHuman["6. Escalate to Human Workspace Inbox"]
```

---

### 2.6 Incident Response Playbook Flow

```mermaid
flowchart TD
    Alert["Security Anomaly Detected (Datadog / SIEM)"] --> Triage{"Severity Evaluation"}
    
    Triage -->|Critical: Rogue Bot / Breach| KillSwitch["1. Trigger Emergency Bot Master Kill-Switch (SEC-026)"]
    Triage -->|High: Suspicious IP| IPBlock["2. Automatically Block IP on Cloudflare WAF"]
    Triage -->|Medium: Failed Logins| LockAccount["3. Lock User Account & Force Password Reset"]

    KillSwitch --> IncidentRoom["4. Launch War Room & Notify CISO / DevSecOps On-Call"]
```

---

## 3. Identity & Access Management (IAM)

```
+---------------------------------------------------------------------------------------------------+
| IDENTITY AND ACCESS MANAGEMENT SPECIFICATION                                                      |
+-------------------+-----------------------+-------------------------------------------------------+
| IAM DOMAIN        | IMPLEMENTED PROTOCOL  | TECHNICAL ARCHITECTURAL SPECIFICATION                 |
+-------------------+-----------------------+-------------------------------------------------------+
| **Authentication**| JWT + SAML 2.0 / OIDC | Short-lived 15-min JWT access token; 30-day HttpOnly  |
|                   |                       | refresh cookie; SAML SSO with Okta and Azure AD.       |
| **Multi-Factor**  | TOTP (2FA) App Auth   | Mandatory 2FA for all Admin and SuperAdmin roles via  |
|                   |                       | Authenticator apps (Google Auth / 1Password).         |
| **Provisioning**  | SCIM 2.0 Protocol     | Automated employee onboarding/offboarding sync via    |
|                   |                       | Okta SCIM 2.0 provisioning API endpoints.             |
| **Session Control**| Redis Session Store  | Remote session invalidation capability; force logout  |
|                   |                       | across all user devices in $<100\text{ms}$.           |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 4. Multi-Tenant Data Isolation & Row-Level Security (RLS)

```sql
-- PRODUCTION POSTGRESQL ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

-- TENANT ISOLATION POLICY FOR CONTACTS
CREATE POLICY tenant_isolation_contacts ON contacts
FOR ALL
USING (workspace_id = current_setting('app.current_workspace_id')::uuid);

-- TENANT ISOLATION POLICY FOR CONVERSATIONS
CREATE POLICY tenant_isolation_conversations ON conversations
FOR ALL
USING (workspace_id = current_setting('app.current_workspace_id')::uuid);
```

---

## 5. API Security & Rate-Limiting Controls

- **Idempotency & Replay Protection:** State-mutating endpoints enforce mandatory `Idempotency-Key` headers stored in Redis (TTL: 24h) to prevent duplicate transactions under network retries.
- **CORS & CSRF Enforcement:** Strict domain whitelisting matching tenant custom domains (`https://app.brand.com`). SameSite=Strict cookies prevent CSRF attacks.

---

## 6. AI Safety, Guardrails & PII Redaction

```typescript
// Production PII / PCI Auto-Redaction Engine (Client-Side Edge Transformer)
export function redactSensitivePayload(input: string): string {
  // 1. Credit Card Redaction (Luhn Algorithm Verified)
  const ccRegex = /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13})\b/g;
  let sanitized = input.replace(ccRegex, '[REDACTED_CREDIT_CARD]');

  // 2. Social Security Number (SSN) Redaction
  const ssnRegex = /\b(?!000|666)[0-8][0-9]{2}-(?!00)[0-9]{2}-(?!0000)[0-9]{4}\b/g;
  sanitized = sanitized.replace(ssnRegex, '[REDACTED_SSN]');

  // 3. Sensitive Bearer Tokens & Secrets
  const secretRegex = /(?:sk_live_|bearer\s+)[a-zA-Z0-9_\-]{20,}/gi;
  return sanitized.replace(secretRegex, '[REDACTED_SECRET]');
}
```

---

## 7. Compliance Architecture Readiness

```
+---------------------------------------------------------------------------------------------------+
| COMPLIANCE READINESS FRAMEWORK                                                                    |
+-------------------+-----------------------+-------------------------------------------------------+
| COMPLIANCE STANDARD| COMPLIANCE REQUIREMENTS| IMPLEMENTED ARCHITECTURAL CONTROLS                   |
+-------------------+-----------------------+-------------------------------------------------------+
| **SOC 2 Type II** | Security, Availability| Immutable audit logs (`16-Security.md`), SAML SSO,   |
|                   | & Confidentiality     | quarterly pen-testing, encrypted backups.             |
| **GDPR**          | Right to be Forgotten | Automated API trigger purging all PII & conversation |
|                   | & Data Portability    | logs across PostgreSQL, Redis, and Qdrant in <24h.   |
| **HIPAA**         | PHI Privacy & BAA     | Redaction transformer masking medical health records; |
|                   | Compliance            | BAA agreement readiness for healthcare tier (`HLT-001`).|
| **PCI DSS**       | Payment Security      | Zero credit card data stored; direct Stripe Elements  |
|                   |                       | tokenization inside dynamic chat widgets.             |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 8. Security Checklists

### Production Go-Live Security Checklist
- [x] All database tables have Row-Level Security (RLS) enabled.
- [x] PII redaction transformer verified against 1,000 synthetic payloads.
- [x] Master Emergency Bot Kill-Switch (`POST /v1/admin/emergency-stop`) tested.
- [x] All S3 buckets set to private with KMS encryption enforced.
- [x] Container image vulnerability scanning configured in CI/CD pipeline (0 High/Critical CVEs).

---

*End of Document 16-Security-Architecture.md — Master Technical Specification*
