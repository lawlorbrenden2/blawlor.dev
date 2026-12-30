# Project Specification: blawlor.dev

## 1. Vision & 30-Second User Journey
A personal developer portfolio and interactive web experiments hub hosted at `blawlor.dev`.
- **0–5s (Landing):** Immediate visual hook—clean hero intro + interactive grid of playable experiments / games (no login, no walls of text).
- **5–20s (Interact):** One-click launch into any experiment with instant feedback and zero onboarding friction.
- **20–30s (Recruiter View):** Persistent top nav to `/about` (bio, experience, GitHub/LinkedIn, one-click Resume PDF, other projects, and a contact link with a hover-to-reveal copy-email button), plus a collapsible "How I Built This" engineering drawer inside each experiment.

## 2. Visual Identity & UX Guardrails
- **Vibe:** Faint graph paper background and a curious, investigative feel.
- **Color Palette (Dark Mode):**
  - Background: `#0B0B0F`
  - Surface / Cards: `#15151E`
  - Primary Text: `#F4F4F6`
  - Accent: `#8B5CF6`
- **Color Palette (Light Mode - Default):**
  - Background: `#F2F2F0`
  - Surface / Cards: `#FFFFFF`
  - Primary Text: `#111118`
  - Accent: `#7C3AED`
- **Typography:** Display font `Plus Jakarta Sans` + UI/Code font `JetBrains Mono`.
- **UX Guardrails:** No generic AI gradients, no stock illustrations, no unnecessary modals. Prioritize snappy micro-interactions and mobile responsiveness on `/` and `/about`.

## 3. Architecture & Engineering Standards
- **Stack:** React, TypeScript (`strict: true`), Vite, React Router, Tailwind CSS v4, Vitest, Vercel (with `vercel.json` SPA rewrites).
- **Plugin / Registry Pattern (Open/Closed Principle):**
  - Every experiment lives in `src/experiments/<slug>/` and exports a typed `ExperimentManifest` (`id`, `slug`, `title`, `tagline`, `tags`, `engineeringNotes`, and a `React.lazy()` entry component).
  - `src/experiments/registry.ts` is the single source of truth for both the home grid and dynamic routing.
- **Headless MVVM Separation:**
  - **Model (`engine.ts`):** TypeScript math, physics, algorithms, and state transitions with zero React imports.
  - **ViewModel (`useExperiment.ts`):** Thin React hook bridging engine state/events to the UI.
  - **View (`ExperimentView.tsx`):** Presentational JSX and input forwarding only.
- **Code Splitting:** Every experiment is lazy-loaded so `/` and `/about` never download unused simulation or canvas code.

## 4. V1 Scope
- **Must Have:**
  - Hub landing page (`/`) + Recruiter About Me page (`/about`) with hover-to-copy email link
  - Experiment #1: `[TBD — e.g., High-FPS Canvas / Physics Simulation]`
  - Experiment #2: `[TBD — e.g., Algorithmic / Daily Game / Audio Tool]`
  - GitHub Actions CI (`tsc --noEmit`, linter, `vitest run`) + Vercel auto-deploy
- **Explicitly NOT in V1:**
  - User accounts / authentication
  - Custom backend database (use a `PersistenceAdapter` over `localStorage` or static JSON for V1)
  - More than 2 experiments

## 5. Target Resume Metrics
- **Lighthouse Performance:** 95+ on desktop and mobile.
- **Bundle Efficiency:** Measure initial JS payload before/after route-based code splitting.
- **Runtime Throughput:** Maintain 60 FPS under load on Experiment #1 (document entity count / frame budget).
- **Test Coverage:** 85%+ unit test coverage across all headless `engine.ts` modules.

## 6. Agentic Workflow Rules
1. Read this `SPEC.md` before proposing changes.
2. Work in small vertical slices: write a brief plan -> implement -> run typecheck, linter, and `vitest run`.
3. Never install new npm packages without asking first.
4. Keep functions small, well-typed, and readable—no opaque one-liners.