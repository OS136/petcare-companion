# PetCare Companion

An Expo and React Native project for iOS and Android. See the [specification](./SPEC.md) and [implementation plan](./IMPLEMENTATION_PLAN.md).

## Setup

Use Node.js 24.21.0 (specified in `.nvmrc`), or another Node version supported by the installed Expo SDK. If you use nvm:

```bash
nvm use
npm install
npm start
```

Follow the Expo CLI instructions to open the app on a device or simulator. Use `npm run ios`, `npm run android`, or `npm run web` to choose a platform directly. Native simulators require the appropriate local platform tools.

Run the TypeScript check with `npm run typecheck`. The app currently contains the Expo starter screens; PetCare features and backend configuration have not yet been implemented.
