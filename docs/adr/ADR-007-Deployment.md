# ADR-007: SELECTION OF AWS EKS, KARPENTER & ARGOCD GITOPS
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Principal DevOps Architect, SRE Lead, Platform Engineer  

---

## Context & Problem Statement
BusinessAI OS infrastructure requires 99.95% uptime, automated horizontal scaling under spike traffic, declarative Infrastructure as Code (IaC), and zero-downtime progressive deployment rollouts.

## Decision Outcome
**Selected AWS EKS + Karpenter Node Autoscaler + Terraform IaC + ArgoCD GitOps (Blue-Green & Canary Deployments).**

### Key Justification
- **AWS EKS + Karpenter:** Dynamic allocation of EC2 Spot instances achieving 60% EC2 compute cost savings while scaling up to 100 worker pods under spike traffic.
- **ArgoCD GitOps:** Declarative progressive Canary deployments with automated metric rollback triggers.

---

*End of ADR-007*
