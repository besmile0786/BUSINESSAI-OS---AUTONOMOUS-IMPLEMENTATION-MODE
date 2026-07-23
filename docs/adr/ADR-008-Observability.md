# ADR-008: SELECTION OF OPENTELEMETRY, PROMETHEUS & GRAFANA LOKI
**Status:** Approved  
**Date:** July 2026  
**Deciders:** SRE Lead, Platform Operations Lead, AI Engineer  

---

## Context & Problem Statement
BusinessAI OS requires end-to-end distributed tracing across microservices, AI token cost tracking, P95 latency monitoring, and centralized log aggregation.

## Decision Outcome
**Selected OpenTelemetry Collector + Prometheus Metrics + Grafana Loki Log Collector + Jaeger Tracing.**

### Key Justification
- **OpenTelemetry Standard:** Unifies distributed tracing with correlation IDs (`trace_id`, `span_id`) across NestJS services and LangGraph workers.
- **Grafana Loki:** Cost-effective JSON log aggregation matching metrics with traces in a single dashboard view.

---

*End of ADR-008*
