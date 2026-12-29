# blawlor.dev

A developer portfolio and interactive experiments hub built with React, TypeScript,
Vite, React Router, Tailwind CSS v4, and Vitest. Product and architecture rules live
in `SPEC.md`.

## Development

```sh
npm ci
npm run dev
```

## Verification

```sh
npx tsc --noEmit
npx tsc --noEmit -p tsconfig.app.json
npx tsc --noEmit -p tsconfig.node.json
npm run lint
npx vitest run
npm run build
```

The root TypeScript config contains project references; the explicit project checks
above validate source files. The production build also checks both projects.
Build output should include a separate `DemoCounter-*.js` chunk. Its import must
remain dynamic so `/` and `/about` do not load the counter implementation.

## Architecture

- `src/experiments/registry.ts` drives both home cards and slug-based routing.
- `src/experiments/types.ts` defines the manifest contract.
- Each experiment owns its pure TypeScript `engine.ts`, engine tests, thin ViewModel
  hook, and presentational view. A lazy entry component composes the hook and view.
- Add experiments by creating an experiment directory and registering a manifest
  with a `React.lazy()` dynamic import. No route or home-page edits are necessary.
- Theme tokens live in `src/index.css`. Dark is the default; the preference is saved
  under `blawlor.theme`. An early initializer avoids a flash of the wrong theme.
- Vercel SPA rewrites support direct navigation to client-side routes.

## Before publishing

The About page deliberately labels its content as unfinished. Replace the bio,
experience, projects, email, GitHub URL, and LinkedIn URL in `src/content/profile.ts`.
Replace `public/resume.pdf` with the actual resume and update the download filename
and placeholder notice in `src/pages/AboutPage.tsx`. The supplied PDF is a valid,
explicitly labeled placeholder, not a real resume.

Google Fonts loads Plus Jakarta Sans and JetBrains Mono from Google; system
sans-serif and monospace fonts remain available if the network is unavailable.
Clipboard writing requires a secure context (HTTPS or localhost); a visible manual
copy message is shown if it fails. Copy Email appears on hover and keyboard focus,
and stays visible on touch devices.

This slice does not establish Lighthouse scores or browser performance metrics.