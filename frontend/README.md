# AI Travel Planner Frontend

React + Vite + TypeScript client for the AI Travel Planner service.

## Scripts

```bash
npm run dev          # Start the development server
npm run build        # Type-check and create a production build
npm run lint         # Run ESLint
npm run format:check # Check Prettier formatting
npm run format       # Apply Prettier formatting
```

Copy `.env.example` to `.env` to point the client at a different API base URL.

## Project structure

```text
src/
  app/          Application providers and route definitions
  features/     Vertical feature modules (for example, trips)
  pages/        Route-level screens
  shared/       Reusable API clients, configuration, and UI
```

Create feature-specific API functions, hooks, components, types, and tests inside
`src/features/<feature-name>`. Shared code should stay framework-agnostic where possible.
