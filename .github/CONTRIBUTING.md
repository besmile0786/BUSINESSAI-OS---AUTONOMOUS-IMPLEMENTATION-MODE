# Contributing Guidelines — BusinessAI OS

Thank you for your interest in contributing to BusinessAI OS!

## Mandatory Development Protocol

All contributors must adhere to our engineering standards:

1. **Conventional Commits:** All commit messages must follow the format `feat(scope): message` or `fix(scope): message`.
2. **Quality Gates:** Your PR must pass all 6 automated quality gates:
   - `pnpm lint` (0 errors)
   - `pnpm type-check` (0 type errors)
   - `pnpm test` (100% unit & integration tests passing)
   - `pnpm build` (Clean build)
3. **No Placeholders:** Code must be production-ready without TODOs or hardcoded secrets.
