# ADR-004: SELECTION OF HYBRID RAG ARCHITECTURE
**Status:** Approved  
**Date:** July 2026  
**Deciders:** RAG Architect, AI Safety Engineer, Data Scientist  

---

## Context & Problem Statement
BusinessAI OS requires RAG knowledge retrieval precision exceeding $95\%$ with $<0.5\%$ hallucination rates across scraped domain documentation, PDFs, and Notion notes.

## Decision Outcome
**Selected Parallel Hybrid Search (BM25 Keyword Search + Qdrant Dense Vector Search) + Cohere Cross-Encoder Re-Ranking.**

### Key Justification
- **Hybrid Retrieval:** Sparse BM25 keyword matching guarantees exact product SKU and order number lookups, while dense vector search captures semantic intent.
- **Cohere Cross-Encoder Re-Ranking:** Re-ranks top 20 candidates down to top 3 context chunks with Precision@k $>95.0\%$.

---

*End of ADR-004*
