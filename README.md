# PetCare Companion

An Expo and React Native project for iOS and Android. See the [specification](./SPEC.md) and [implementation plan](./IMPLEMENTATION_PLAN.md).

## Tech Stack

- **Framework:** React Native + Expo SDK 58 + TypeScript
- **Navigation:** Expo Router (file-based routing, four-tab navigation)
- **Icons:** Ionicons from `@expo/vector-icons` (native support across iOS, Android, Web)
- **UI:** React Native `StyleSheet`, theme-aware colors
- **Linting:** Expo Lint (ESLint + TypeScript)

## Setup

Use Node.js 24.21.0 (specified in `.nvmrc`), or another Node version supported by the installed Expo SDK. If you use nvm:

```bash
nvm use
npm install
npm start
```

Follow the Expo CLI instructions to open the app on a device or simulator. Use `npm run ios`, `npm run android`, or `npm run web` to choose a platform directly. Native simulators require the appropriate local platform tools.

## Development

- **Type-check:** `npm run typecheck`
- **Lint:** `npm run lint`
- **iOS Simulator:** `npm run ios` (requires Xcode and iOS Simulator)
- **Android Emulator:** `npm run android` (requires Android Studio)
- **Web:** `npm run web`

The app currently contains the PetCare foundation screens (Today, Medicines, Vet & Documents, Food & Diet) with theme-aware UI. Backend configuration and data operations have not yet been implemented.
