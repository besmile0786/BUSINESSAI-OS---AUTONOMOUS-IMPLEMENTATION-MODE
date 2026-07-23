# MODULE SPECIFICATION 06 — KNOWLEDGE HUB & HYBRID RAG
**Module ID:** `MOD-06-KNOWLEDGE`  
**Classification:** Vector Search & Document Ingestion Engine  
**Primary UI Route:** `/app/knowledge`  
**Primary API Endpoint:** `/v1/knowledge`  
**Author:** BusinessAI OS AI & RAG Steering Board  

---

## 1. Module Purpose & Mission
Manages document ingestion, Playwright web crawling, vector storage, and hybrid retrieval, guaranteeing $>95\%$ Precision@k and $<0.5\%$ hallucination rates.

## 2. Core Functional Capabilities
- 3-minute Playwright headless website crawler parsing public docs into Markdown chunks (`RAG-001`).
- Drag-and-drop PDF and DOCX dropzone with visual chunk editor.
- Qdrant HNSW vector store (`text-embedding-3-small`, 1,536 dim) + `pgvector`.
- BM25 + Vector hybrid retrieval with Cohere Cross-Encoder Re-Ranking (`RAG-010`).

## 3. Data Schema Mapping
- Primary Tables: `knowledge_documents`, `document_chunks`.

---

*End of Document 06-Knowledge.md*
