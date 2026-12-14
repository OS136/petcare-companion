# Copilot Instructions

## Project state

- This is an Expo SDK 58 / React Native / TypeScript app named `petcare-companion`.
- The repository currently contains the Expo starter UI. The PetCare product described in `SPEC.md` is the implementation target and is not implemented yet.
- Treat `SPEC.md` as the feature and data-model specification. Treat `IMPLEMENTATION_PLAN.md` as the implementation sequence and list of unresolved decisions. Its dates and recommendations are not approved requirements; unresolved decisions must be recorded in `SPEC.md` or a project decision record before implementation.
- The design reference is `image.jpeg`. It is ignored by Git.

## Setup and validation

Use the pinned Node version:

```bash
nvm use
npm install
npm start
```

Platform entry points:

```bash
npm run ios
npm run android
npm run web
```

Validation commands:

```bash
npm run typecheck
npm run lint
```

- `npm run typecheck` runs `tsc --noEmit` with strict Expo TypeScript settings.
- `npm run lint` runs `expo lint`.
- To lint one file, run `npm run lint -- src/app/index.tsx` (replace the path as needed).
- ESLint uses `eslint.config.js` with `eslint-config-expo`.
- There is currently no test script and no project-owned test runner. Do not claim a test command or test suite exists until a runner is added.
- There is no package build script. Use the Expo platform commands for development; use Expo/EAS build tooling when release builds are explicitly requested.

## Architecture

- Expo Router owns navigation through file-based routes in `src/app/`.
- `src/app/_layout.tsx` is the root layout: it applies the Expo theme provider and renders the app tabs.
- `src/app/index.tsx` and `src/app/explore.tsx` are the two current starter routes.
- `src/components/app-tabs.tsx` provides native tabs, while `src/components/app-tabs.web.tsx` provides the web tab layout.
- Shared UI primitives live in `src/components/`: use `ThemedText` and `ThemedView` for theme-aware content and `src/constants/theme.ts` for theme colors, spacing, fonts, and layout limits.
- `src/hooks/use-theme.ts` is the preferred shared theme hook; `src/hooks/use-color-scheme.*` contains the platform-specific appearance implementation.
- Imports use the `@/*` alias for `src/*` and `@/assets/*` for assets. Prefer these aliases over relative imports outside the immediate component directory.
- `app.json` enables typed routes and the React Compiler. Keep route names and configuration aligned with Expo Router conventions.
- `src/global.css` supplies web font variables used by `Fonts` in `src/constants/theme.ts`.

The planned product architecture is not yet in dependencies or code: the specification targets Expo Router, TanStack Query, Zustand, React Hook Form, Zod, Expo Notifications, Supabase, private storage, and server-side document extraction. Do not introduce this stack piecemeal; first implement the relevant approved slice and add the required dependencies/configuration.

## Key conventions

- The app uses React Native `StyleSheet.create`; maintain platform-specific behavior with `Platform.select` or `.ios/.android/.web` component variants when the existing pattern calls for it.
- Reuse `ThemedText`, `ThemedView`, `Spacing`, `Colors`, and `BottomTabInset` instead of inventing parallel primitives or hard-coded layout constants.
- Keep 48 x 48 or larger interactive targets and tabular numerals for weights, doses, and countdowns, as required by `SPEC.md`.
- Use existing platform-resolved file variants:
  - `app-tabs.tsx` / `app-tabs.web.tsx`
  - `use-color-scheme.ts` / `use-color-scheme.web.ts`
  - `animated-icon.tsx` / `animated-icon.web.tsx`
- Static assets are under `assets/`; use `require('@/assets/...')` for bundled images and Expo Image for rendered images.
- New routes go in `src/app/`; shared UI goes in `src/components/`; shared theme/design values go in `src/constants/`; shared hooks go in `src/hooks/`.
- Future feature work must preserve the four-tab model, selected-pet scope, and the Today / Medicines / Vet & Documents / Food & Diet information architecture in `SPEC.md`.
- Before implementing medicines, food, or document extraction, resolve the behavior marked unresolved in `IMPLEMENTATION_PLAN.md`; especially notification semantics, schedule advancement, food units and deductions, low-stock thresholds, and extraction confirmation.
