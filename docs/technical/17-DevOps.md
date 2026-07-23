# BUSINESSAI OS — DEVOPS, INFRASTRUCTURE & CI/CD ARCHITECTURE
**Document ID:** `17-DevOps.md`  
**Classification:** Cloud Infrastructure & Kubernetes Deployment Specification  
**Author:** BusinessAI OS Head of Infrastructure & SRE  
**Date:** July 2026  

---

## 1. Multi-Region Cloud Infrastructure Topology

BusinessAI OS runs on multi-region **AWS EKS (Elastic Kubernetes Service)** clusters with cross-region active-passive failover and Cloudflare Enterprise edge routing:

```mermaid
graph TD
    User["Global Traffic (Web, App, Voice)"] --> Cloudflare["Cloudflare Enterprise Edge (DNS + WAF + Anycast SSL)"]
    
    subgraph Primary Region: us-east-1 (AWS N. Virginia)
        PrimaryEKS["EKS Kubernetes Cluster (Primary Pods)"]
        PrimaryRDS[("AWS Aurora PostgreSQL (Writer Node)")]
        PrimaryRedis[("Redis Enterprise Cluster (Primary)")]
    end

    subgraph Failover Region: eu-central-1 (AWS Frankfurt)
        SecondaryEKS["EKS Kubernetes Cluster (Standby Pods)"]
        SecondaryRDS[("AWS Aurora PostgreSQL (Read Replica)")]
        SecondaryRedis[("Redis Enterprise Cluster (Replica)")]
    end

    Cloudflare --> PrimaryEKS
    Cloudflare -.->|Automated Failover| SecondaryEKS
    PrimaryRDS -->|Cross-Region Async Sync| SecondaryRDS
```

---

## 2. Kubernetes Pod Deployment Manifest (`agent-state-engine.yaml`)

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: agent-state-engine
  namespace: businessai-production
  labels:
    app: agent-state-engine
spec:
  replicas: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 25%
      maxUnavailable: 0
  selector:
    matchLabels:
      app: agent-state-engine
  template:
    metadata:
      labels:
        app: agent-state-engine
    spec:
      containers:
      - name: engine
        image: registry.businessaios.com/backend/agent-state-engine:v1.0.4
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "2Gi"
            cpu: "2000m"
        readinessProbe:
          httpGet:
            path: /health/ready
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 10
        livenessProbe:
          httpGet:
            path: /health/live
            port: 8080
          initialDelaySeconds: 15
          periodSeconds: 20
        env:
        - name: NODE_ENV
          value: "production"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-credentials
              key: url
```

---

## 3. Horizontal Pod Autoscaler (HPA Configuration)

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: agent-state-engine-hpa
  namespace: businessai-production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: agent-state-engine
  minReplicas: 10
  maxReplicas: 200
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
```

---

## 4. CI/CD GitHub Actions Pipeline Architecture

```mermaid
graph LR
    GitPush["Git Push to Main"] --> LintBuild["Step 1: TypeScript Build & Lint Check"]
    LintBuild --> UnitTest["Step 2: Unit & Integration Tests"]
    UnitTest --> EvalSuite["Step 3: Synthetic AI Prompt Eval Suite (50 Scenarios)"]
    EvalSuite --> DockerBuild["Step 4: Build Container Image & Push to ECR"]
    DockerBuild --> HelmDeploy["Step 5: Canary Deployment to Kubernetes"]
    HelmDeploy --> DatadogCheck["Step 6: Datadog Automated Error Rate Verification"]
```

---

*End of Document 17-DevOps.md*
