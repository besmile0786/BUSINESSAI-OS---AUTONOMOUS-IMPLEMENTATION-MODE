# BUSINESSAI OS — DEVELOPMENT WORKFLOW GUIDE
**Document ID:** `05-Development-Workflow.md`  
**Classification:** Day-to-Day Engineering & PR Workflow Guide  
**Author:** BusinessAI OS Engineering Management  
**Date:** July 2026  

---

## 1. Feature Branch & PR Lifecycle

```mermaid
graph LR
    Main["main Branch"] --> Branch["1. Checkout Feature Branch: feature/ws-10492-inbox"]
    Branch --> Commit["2. Commit Changes using Conventional Commits"]
    Commit --> PR["3. Open Pull Request on GitHub"]
    PR --> Gates["4. Pass 5 Automated Quality Gates"]
    Gates --> Approve["5. Obtain 2 Code Reviews -> Squash & Merge to main"]
```

---

## 2. AI Coding Assistant Directives
Engineers using AI assistants (Antigravity, Claude Code, Cursor, Copilot) must enforce human code review, zero hardcoded secrets, and strict TypeScript types.

---

*End of Document 05-Development-Workflow.md*
