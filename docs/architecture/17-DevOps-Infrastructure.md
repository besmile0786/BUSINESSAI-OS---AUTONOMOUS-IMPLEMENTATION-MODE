# BUSINESSAI OS — MASTER DEVOPS & INFRASTRUCTURE ARCHITECTURE
**Document ID:** `17-DevOps-Infrastructure.md`  
**Classification:** Enterprise Cloud Infrastructure, SRE & DevSecOps Specification  
**Author:** BusinessAI OS DevOps Steering Board (Principal DevOps Architect, Cloud Solutions Architect, Kubernetes Specialist, SRE Lead)  
**Date:** July 2026  

---

## 1. Executive Summary & Infrastructure Philosophy

**BusinessAI OS** infrastructure is architected for **99.95% availability, sub-15 minute RTO disaster recovery, automated multi-region scaling, and zero-downtime continuous deployment**.

### Core Infrastructure Architectural Principles
1. **Infrastructure as Code (IaC) Everything:** 100% of cloud resources (AWS EKS, Aurora PostgreSQL, Redis, S3, Cloudflare WAF) are declaratively specified using **Terraform** modules with remote state locking.
2. **Kubernetes-Native Cloud Infrastructure:** Stateful workloads (Redis, Qdrant) and stateless microservice worker pods run on **AWS EKS** managed by **Karpenter** for dynamic right-sizing and spot-instance cost optimization.
3. **Continuous DevSecOps Pipeline:** Security scanning (SAST, DAST, Container Scanning, Secret Scanning) is embedded directly into GitHub Actions CI/CD workflows, blocking vulnerabilities prior to production merge.
4. **GitOps & Declarative Delivery:** Production deployments utilize **ArgoCD** for GitOps synchronization, enforcing Blue-Green and Canary release patterns with automated health checks.

```mermaid
graph TD
    InfraArch["Master DevOps Infrastructure"] --> AWSCloud["1. Multi-Region AWS VPC (EKS + RDS Aurora)"]
    InfraArch --> K8sEngine["2. Kubernetes Cluster & Karpenter Autoscaling"]
    InfraArch --> CICDPipeline["3. GitHub Actions CI/CD & ArgoCD GitOps"]
    InfraArch --> ObsStack["4. OpenTelemetry, Prometheus & Grafana Monitoring"]
```

---

## 2. Infrastructure Architecture Diagrams

### 2.1 Multi-Region Production Cloud Architecture

```mermaid
graph TD
    UserTraffic["Global User Traffic"] --> CloudflareWAF["Cloudflare Enterprise Anycast WAF & CDN"]
    
    subgraph AWS Primary Region (us-east-1)
        ALB1["AWS Application Load Balancer"]
        EKS1["AWS EKS Primary Cluster (Karpenter Autoscaled)"]
        AuroraPrimary[("AWS Aurora PostgreSQL (Writer Node)")]
        QdrantPrimary[("Qdrant Vector Cluster Primary")]
    end

    subgraph AWS Secondary DR Region (us-west-2)
        ALB2["AWS ALB Standby"]
        EKS2["AWS EKS Standby Cluster"]
        AuroraReplica[("AWS Aurora Cross-Region Read Replica")]
        S3Glacier[("AWS S3 Cross-Region Backup Vault")]
    end

    CloudflareWAF -->|Primary Route| ALB1
    CloudflareWAF -.->|Failover Route| ALB2
    ALB1 --> EKS1
    EKS1 --> AuroraPrimary
    EKS1 --> QdrantPrimary

    AuroraPrimary -.->|Async Replication < 1s| AuroraReplica
```

---

### 2.2 Production VPC Network Topology

```mermaid
graph TD
    Internet["Internet Ingress"] --> ALB["AWS Public ALB (Public Subnets)"]
    
    subgraph Multi-AZ Private Subnets (us-east-1a, 1b, 1c)
        NAT["NAT Gateways"]
        EKSPods["Kubernetes Worker Pods (Private Subnets)"]
    end

    subgraph Multi-AZ Database Subnets (Isolated)
        PostgresAurora[("PostgreSQL Aurora Primary & Read Replicas")]
        RedisCluster[("Redis Enterprise Cache Cluster")]
        VaultCluster["HashiCorp Vault Cluster"]
    end

    ALB --> EKSPods
    EKSPods --> NAT
    EKSPods --> PostgresAurora
    EKSPods --> RedisCluster
    EKSPods --> VaultCluster
```

---

### 2.3 Kubernetes Cluster Architecture Layout

```mermaid
graph TD
    IngressController["NGINX / Envoy Ingress Controller"] --> K8sNamespaces{"Kubernetes Cluster Layout"}
    
    K8sNamespaces -->|Namespace: production| AppDeployments["Stateless NestJS Microservice Pods (HPA: 10 - 100 pods)"]
    K8sNamespaces -->|Namespace: data| StatefulSets["StatefulSets (Redis, Qdrant Node Workers)"]
    K8sNamespaces -->|Namespace: monitoring| MonitoringStack["Prometheus, Grafana & Loki Collector Pods"]

    AppDeployments --> Karpenter["Karpenter Node Autoscaler (Spot + On-Demand EC2 Nodes)"]
```

---

### 2.4 CI/CD Delivery Pipeline & DevSecOps

```mermaid
sequenceDiagram
    autonumber
    actor Dev as Software Engineer
    participant GitHub as GitHub Actions CI
    participant Scanner as Trivy / Snyk / Checkov
    participant ECR as AWS ECR Image Registry
    participant Argo as ArgoCD GitOps Deployer

    Dev->>GitHub: git push origin feature/xyz (Pull Request)
    GitHub->>GitHub: Execute Lint, Unit & Integration Tests
    GitHub->>Scanner: Run SAST, Secret & IaC Scans
    Scanner-->>GitHub: 0 Critical Vulnerabilities Found
    GitHub->>ECR: Build & Sign Multi-Stage Docker Image (Cosign)
    GitHub->>Argo: Update Helm Values Manifest in Git Repo
    Argo->>Argo: Automated Blue-Green Canary Sync to EKS
```

---

### 2.5 Monitoring & Observability Stack

```mermaid
graph LR
    AppPods["NestJS Pods / Agents"] -->|Prometheus Metrics| Prom["Prometheus Server"]
    AppPods -->|JSON Logs| Loki["Grafana Loki Log Collector"]
    AppPods -->|OpenTelemetry Traces| Jaeger["Jaeger Distributed Tracing"]

    Prom & Loki & Jaeger --> Grafana["Grafana Central Dashboard & PagerDuty Alerts"]
```

---

### 2.6 Disaster Recovery Failover Architecture

```mermaid
flowchart TD
    HealthCheck["Primary Region Health Check (Route53 DNS Probe)"] --> Status{"Is us-east-1 Healthy?"}
    
    Status -->|Yes| NormalOps["Maintain Primary Routing to us-east-1"]
    Status -->|No (Outage Detected)| FailoverTrigger["Trigger Automated DR Failover Script"]

    FailoverTrigger --> PromoteDB["1. Promote Aurora Replica in us-west-2 to Master Writer"]
    FailoverTrigger --> UpdateDNS["2. Update Cloudflare Route53 DNS to us-west-2 ALB"]
    FailoverTrigger --> AlertSRE["3. Page SRE Team & CISO via PagerDuty (RTO < 15 mins)"]
```

---

## 3. Terraform IaC Directory & Module Architecture

```
infra/terraform/
├── main.tf                     # Root Terraform Configuration
├── variables.tf                # Environment Input Variables
├── outputs.tf                  # Infrastructure Outputs (VPC IDs, EKS Endpoints)
├── modules/
│   ├── vpc/                    # Multi-AZ VPC Module (Subnets, NAT, Internet Gateway)
│   ├── eks/                    # EKS Cluster Module + Karpenter Autoscaler
│   ├── aurora/                 # Amazon Aurora PostgreSQL 16 Multi-AZ Module
│   ├── redis/                  # Redis ElastiCache / Enterprise Module
│   ├── s3/                     # Encrypted S3 Buckets + Lifecycle Policies
│   └── cloudflare/             # WAF Rules, DNS Records & SSL Certificates
└── environments/
    ├── staging/                # Staging Environment Backend Config
    └── production/             # Production Environment Backend Config (S3 Remote State)
```

---

## 4. Containerization & Docker Multi-Stage Standards

```dockerfile
# PRODUCTION MULTI-STAGE DOCKERFILE FOR NESTJS MICROSERVICES
# Stage 1: Dependency Builder
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY packages/ ./packages/
RUN npm ci

# Stage 2: Application Build
COPY . .
RUN npm run build --filter=@businessai/api-gateway

# Stage 3: Minimal Production Distroless Runtime
FROM gcr.io/distroless/nodejs20-debian12 AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api-gateway/dist ./dist

USER nonroot
EXPOSE 3000
CMD ["dist/main.js"]
```

---

## 5. Kubernetes Autoscaling & Resource Specifications

```yaml
# Kubernetes Horizontal Pod Autoscaler (HPA) Manifest
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ai-agent-engine-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: ai-agent-engine
  minReplicas: 10
  maxReplicas: 100
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: External
    external:
      metric:
        name: active_websocket_connections
      target:
        type: Value
        averageValue: "500"
```

---

## 6. Backup, Disaster Recovery & FinOps Targets

```
+---------------------------------------------------------------------------------------------------+
| DISASTER RECOVERY & FINOPS SPECIFICATION                                                           |
+-------------------+-----------------------+-------------------------------------------------------+
| TARGET DOMAIN     | METRIC BENCHMARK      | IMPLEMENTED INFRASTRUCTURE MECHANISM                  |
+-------------------+-----------------------+-------------------------------------------------------+
| **RPO**           | `< 1 Minute`          | Aurora PostgreSQL continuous WAL archiving to S3.     |
| **RTO**           | `< 15 Minutes`        | Automated Route53 DNS failover to us-west-2 replica.  |
| **Backup PITR**   | 35-Day Retention      | Point-in-time recovery enabled on Aurora DB clusters. |
| **Spot Cost Cap** | 60% EC2 Savings       | Karpenter dynamic allocation of AWS Spot instances.   |
| **S3 Archiving**  | 90-Day Tier Transition| Auto-move logs & chat assets to S3 Glacier Flexible.  |
+-------------------+-----------------------+-------------------------------------------------------+
```

---

## 7. Operations Runbooks

### SRE Runbook: Kubernetes Outage & Pod Recovery
1. **Identify Unhealthy Pods:** `kubectl get pods -n production --field-selector=status.phase!=Running`
2. **Inspect Failure Logs:** `kubectl logs -n production -l app=ai-agent-engine --tail=100`
3. **Trigger Rolling Restart:** `kubectl rollout restart deployment/ai-agent-engine -n production`
4. **Verify Health Probes:** Ensure `/healthz` endpoints return `200 OK` across all nodes.

---

## 8. Production Readiness Checklist

- [x] Multi-Region AWS VPC setup with 3 Availability Zones per region.
- [x] Karpenter node autoscaling verified under 5,000 synthetic VU load tests.
- [x] Terraform remote state locking configured with S3 + DynamoDB.
- [x] RPO $< 1\text{ minute}$ and RTO $< 15\text{ minutes}$ verified via simulated regional failover game day.
- [x] PagerDuty escalation policies configured for SRE, Security, and Engineering leads.

---

*End of Document 17-DevOps-Infrastructure.md — Master Technical Specification*
