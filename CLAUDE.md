# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

When working with any third-party library or something similar, you MUST look up the official documentation to ensure that you're working with up-to-date information.
Use the DocsExplorer subagent for efficient documentation lookup.

## Commands

Use Node 24.21.0 (`.nvmrc`): `nvm use && npm install`.

- `npm start` — Expo dev server; `npm run ios` / `npm run android` / `npm run web` open a platform directly.
- `npm run typecheck` — `tsc --noEmit` (strict). Passes on the current tree.
- `npm run lint` — `expo lint` (ESLint 9 flat config in `eslint.config.js`). Passes on the current tree with no findings. `eslint-config-expo` 58 requires `eslint/config`, which exists only in ESLint 9, so keep `eslint` on 9.x.
- `npm test` — Jest with the `jest-expo` preset (config in `package.json`). Tests live in `tests/`. `@/` and `.css` imports are mapped for Jest. Current coverage is theme tokens only; add tests as features land.
- No build script. Release builds go through Expo/EAS tooling, and only when explicitly requested.
- `npm run reset-project` is a one-time starter-template script that moves `src/` and `scripts/` aside. Don't run it.

## Architecture

**Routing and tabs.** Expo Router with file-based routes in `src/app/`. `_layout.tsx` is the root: it applies the theme provider, the splash overlay, and `AppTabs`. The four tabs are `index` (Today), `medicines`, `vet` (Vet & Docs), and `food` (Food & Diet). Keep this four-tab model.

- Tab navigation is split by platform. `app-tabs.tsx` uses `NativeTabs` (SF Symbols on iOS, Material icons on Android). `app-tabs.web.tsx` builds a custom floating tab bar from `expo-router/ui` with Ionicons.
- The two files are not interchangeable. Native triggers use route names (`name="index"`). The web bar uses `name="today"` with `href="/"`. A new tab has to be added to both files.
- `explore.tsx` is a leftover starter screen. It is not in either tab list.

**Theming.** `src/constants/theme.ts` holds the `Colors.light` / `Colors.dark` palettes, `Spacing`, `MaxContentWidth`, and `BottomTabInset`. Use `useTheme()` (`src/hooks/use-theme.ts`) to get the palette for the current scheme. `ThemedText` and `ThemedView` take `type` and `themeColor` props. `use-color-scheme` has a `.web.ts` variant that defaults to light during SSR hydration.

**Screen layout pattern.** Every tab screen is `ThemedView` (background from `useTheme`), then `SafeAreaView edges={['top']}`, then a `ScrollView` whose bottom padding includes `BottomTabInset`. Without that inset, content sits under the tab bar.

**Current state of the screens.** All four tab screens are static mockups with hard-coded data (pet "Leo", "NextGard Spectra", "Raw Beef Mix") and some hex colors inline. There is no data layer, no state management, and no backend yet. `app.json` enables `typedRoutes` and `reactCompiler`.

**Product spec.** `SPEC.md` and `IMPLEMENTATION_PLAN.md` are the feature and data-model spec. They are gitignored, so they exist only in local checkouts. The planned stack (TanStack Query, Zustand, React Hook Form, Zod, Expo Notifications, Supabase) is not installed. Add dependencies one approved slice at a time, not all at once. Before building medicines, food, or document extraction, resolve the open decisions in `IMPLEMENTATION_PLAN.md` and record them in `SPEC.md`.

## Conventions

- Use the `@/*` alias for `src/*` and `@/assets/*` for `assets/`. Prefer it over relative imports outside the component's own directory.
- Interactive targets are at least 48×48. Weights, doses, and countdowns use tabular numerals (per `SPEC.md`).
- New routes go in `src/app/`. Shared UI goes in `src/components/`, theme values in `src/constants/`, hooks in `src/hooks/`.

## Git

Do not commit unless the user asks. Show `git status` or the diff and ask before committing.
