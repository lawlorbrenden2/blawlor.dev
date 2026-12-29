# AGENTS.md

## Project Context
`blawlor.dev` is a personal developer portfolio and interactive web experiments hub built with React, TypeScript (`strict: true`), Vite, React Router, Tailwind CSS v4, and Vitest. Read `SPEC.md` for product scope, visual palette, and current milestones.

## Commands
- `npm run dev` — Start Vite dev server
- `npm run build` — Production build (verify lazy chunks in output)
- `npx tsc --noEmit` — Strict TypeScript check
- `npm run lint` — Run project linter
- `npx vitest run` — Run unit tests

## Architecture Rules
- **Plugin / Registry Pattern:** Every experiment lives in `src/experiments/<slug>/` and registers via an `ExperimentManifest` in `src/experiments/registry.ts`.
- **Headless MVVM:**
  - `engine.ts` contains pure TypeScript logic, math, and state transitions. **Zero React imports allowed.**
  - `use<Name>.ts` is a thin ViewModel hook connecting the engine to React.
  - `<Name>View.tsx` is presentational JSX and input forwarding only.
- **Code Splitting:** Every experiment entry component must be lazy-loaded with `React.lazy()` so `/` and `/about` never bundle experiment code.
- **Strict Types:** No `any` types, no `@ts-ignore`, and no bypassing strict mode.

## Workflow Guardrails
1. **Plan First:** For non-trivial changes, output a brief file-by-file plan and wait for approval before editing code.
2. **Small Slices:** Implement one vertical slice at a time.
3. **No Unapproved Dependencies:** Never install new npm packages without asking first.
4. **Verify Before Finishing:** Always run `npx tsc --noEmit`, `npm run lint`, and `npx vitest run` (plus `npm run build` when touching routing or registry) and confirm all pass before reporting done.
5. **Code Clarity:** Keep functions small, readable, and well-typed—avoid clever one-liners.