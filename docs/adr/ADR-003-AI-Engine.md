# ADR-003: SELECTION OF LANGGRAPH CORE & MODEL CONTEXT PROTOCOL (MCP)
**Status:** Approved  
**Date:** July 2026  
**Deciders:** Chief AI Architect, LLM Systems Engineer, AI Platform Engineer  

---

## Context & Problem Statement
BusinessAI OS needs an AI engine capable of executing stateful cyclical agent loops, dynamic model routing, and standardized tool discovery across 1,000+ enterprise software applications.

## Decision Outcome
**Selected LangGraph Core (TypeScript) + Dynamic Model Router (OpenAI, Anthropic, Gemini) + Anthropic Model Context Protocol (MCP).**

### Key Justification
- **LangGraph Core:** Native state graph serialization to Redis, human-in-the-loop state interrupts, cyclical multi-turn execution loops.
- **Anthropic MCP:** Open-source standardized JSON-RPC tool discovery protocol eliminating custom integration technical debt.

---

*End of ADR-003*
