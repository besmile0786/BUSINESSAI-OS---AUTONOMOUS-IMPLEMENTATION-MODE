# BUSINESSAI OS — REPOSITORY SETUP GUIDE
**Document ID:** `01-Repository-Setup.md`  
**Classification:** Developer Onboarding & Git Repository Configuration Guide  
**Author:** BusinessAI OS DevOps & Platform Architecture Team  
**Date:** July 2026  

---

## 1. Executive Overview

This document provides step-by-step instructions for initializing, cloning, and configuring the **BusinessAI OS** Git repository.

---

## 2. Git Repository Initialization & Remote Setup

### 2.1 Initializing the Repository
```bash
# Clone the repository
git clone git@github.com:businessai-os/businessai-os.git
cd businessai-os

# Verify current branch is main
git status
```

### 2.2 Branch Protection Rules
The `main` branch is protected and requires:
1. **Mandatory Pull Request:** Direct pushes to `main` are strictly blocked.
2. **2 Code Reviews:** At least 2 approvals from code owners.
3. **CI/CD Quality Gates:** 100% pass rate on all 5 CI quality gates (`18-Testing-Strategy.md`).
4. **Enforced Linear History:** Squash and merge PRs only.

---

## 3. GPG Commit Signing & SSH Authentication

```bash
# Generate GPG Signing Key
gpg --full-generate-key

# List GPG Keys
gpg --list-secret-keys --keyid-format=long

# Configure Git to sign all commits automatically
git config --global user.signingkey <YOUR_GPG_KEY_ID>
git config --global commit.gpgsign true
```

---

*End of Document 01-Repository-Setup.md*
