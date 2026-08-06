# BlindUI — Architecture Note (Phase 0)

## Repository Assessment

**Date**: 2026-08-06
**Phase**: 0 — Repository and Environment Assessment

---

## Starting State

The repository was initialized as a greenfield project with only two specification documents:

- `BlindUI — Master Project Context.md` — permanent product source of truth
- `BlindUI — Master Planning and Execution Command.md` — required development workflow

No existing code, dependencies, configuration, or git history existed prior to this phase.

---

## Environment

| Tool       | Version  | Notes                                       |
| ---------- | -------- | ------------------------------------------- |
| Node.js    | v24.13.1 | LTS-compatible                              |
| pnpm       | v10.30.0 | Required package manager per master context |
| TypeScript | v6.0.3   | Installed via Vite scaffold                 |
| Vite       | v8.2.0   | Build tool and dev server                   |
| React      | v19.2.8  | UI framework                                |
| React DOM  | v19.2.8  | DOM renderer                                |

---

## Repository Structure Decision

**Decision: Single application (not monorepo)**

Rationale:

- The master context states: _"Use this structure only if it improves maintainability. Do not introduce monorepo complexity without a clear benefit."_
- No API layer exists yet. The Site Check API is a Phase 14–17 deliverable.
- No shared packages are needed at this stage.
- A pnpm workspace can be introduced later if the API is added.

---

## Folder Structure

```
blindUi/
├── docs/                   # Architecture notes and decisions
├── public/                 # Static assets (favicon, etc.)
├── src/
│   ├── app/                # App-level setup (providers, router, root layout)
│   ├── components/         # Shared reusable components
│   │   └── ui/             # Design system primitives (Phase 4)
│   ├── content/            # Typed local content data (Phase 7+)
│   ├── features/           # Feature-specific modules
│   │   ├── about/
│   │   ├── accessibility-lab/
│   │   ├── experience/
│   │   ├── learn/
│   │   ├── practice/
│   │   ├── site-check/
│   │   └── tools/
│   ├── hooks/              # Shared custom hooks
│   ├── lib/                # Utilities and helpers (cn(), etc.)
│   ├── routes/             # TanStack Router route definitions (Phase 3)
│   ├── styles/             # Global styles, Tailwind config (Phase 3–4)
│   └── types/              # Shared TypeScript type definitions
├── tests/                  # Playwright end-to-end tests (Phase 3)
├── index.html              # Entry HTML
├── package.json
├── tsconfig.json           # Root project references
├── tsconfig.app.json       # App source TypeScript config (strict mode)
├── tsconfig.node.json      # Node-side config (vite.config.ts)
└── vite.config.ts          # Vite configuration
```

---

## TypeScript Configuration

- **Strict mode**: Enabled (`"strict": true`)
- **Unchecked indexed access**: Enabled (`"noUncheckedIndexedAccess": true`)
- **No unused locals**: Enabled
- **No unused parameters**: Enabled
- **No fallthrough cases in switch**: Enabled
- **Target**: ES2023
- **Module resolution**: Bundler mode
- **JSX**: react-jsx

---

## Scaffold Baseline

The Vite `react-ts` template was used to scaffold the project. It includes:

- Default `App.tsx`, `App.css`, `main.tsx`, `index.css` (placeholder content)
- `oxlint` as the default linter (will be replaced with ESLint in Phase 3)
- React and Vite as the initial dependencies

These placeholder files will be replaced in Phase 3 when the full technical foundation is built.

---

## Pre-existing Failures

None. This is a greenfield project.

---

## Notes for Future Phases

1. **Phase 1** will define routes, information architecture, and content types.
2. **Phase 2** will explore visual directions.
3. **Phase 3** will install the full dependency set (Tailwind v4, TanStack Router, TanStack Query, Zustand, Zod, RHF, Motion, Lucide, Radix, CVA, clsx, tailwind-merge, Sonner, date-fns, ESLint, Prettier, Vitest, RTL, Playwright, axe-core).
4. The current `oxlint` will be replaced with ESLint + Prettier in Phase 3.
5. The `lang="tr"` attribute reflects that primary navigation labels are in Turkish per the master context.
