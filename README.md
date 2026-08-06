# BlindUI

> Ekran kapalı. Arayüz hâlâ açık.

BlindUI is a multipurpose accessibility platform designed to reveal the hidden structure, meaning, and interaction layer of the web. It demonstrates that accessible design can also be visually ambitious.

## Project Structure

This project uses a modern React tech stack:

- **Framework**: React 19 + Vite
- **Routing**: TanStack Router (File-based routing)
- **State**: Zustand (App state) + TanStack Query (Server state)
- **Styling**: Tailwind CSS v4
- **Forms**: React Hook Form + Zod
- **Testing**: Vitest + React Testing Library + Playwright + axe-core

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Run unit tests
pnpm run test

# Run e2e tests
pnpm exec playwright test

# Check formatting and linting
pnpm run format:check
pnpm run lint
```

## Documentation

Full project context, design principles, and information architecture can be found in the `/docs` directory.

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
