# eShowCase (Expo React Native)

An Expo + React Native application showcasing products with a bottom tab navigation and Redux Toolkit for state management. Includes screens for Home, Product List/Details, Profile, and Authentication (Sign In / Sign Up).

## ✨ Features

- **Expo + React Native** app scaffold
- **TypeScript** for type safety
- **React Navigation** with a custom **BottomTabBar** (`src/components/common/BottomTabBar.tsx`)
- **Redux Toolkit** store with slices for products, auth, user, and profile (`src/store/`)
- **Screens** for Home, Product Details, Product List, Profile, Sign In, and Sign Up (`src/screens/`)
- **Reusable components** such as category buttons and rating stars (`src/components/common/`)

## Project Structure

```
.
├─ App.tsx
├─ index.ts
├─ src/
│  ├─ api/
│  ├─ components/
│  │  ├─ common/
│  │  └─ index.ts
│  ├─ helpers/
│  ├─ navigation/
│  │  ├─ TabNavigator.tsx
│  │  └─ index.tsx
│  ├─ screens/
│  │  ├─ HomeScreen.tsx
│  │  ├─ ProductDetailsScreen.tsx
│  │  ├─ ProductListScreen.tsx
│  │  ├─ ProfileScreen.tsx
│  │  ├─ SignInScreen.tsx
│  │  ├─ SignUpScreen.tsx
│  │  └─ index.ts
│  └─ store/
│     ├─ authSlice.ts
│     ├─ productsSlice.ts
│     ├─ profileSlice.ts
│     ├─ userSlice.ts
│     ├─ hooks.ts
│     └─ store.ts
├─ package.json
├─ tsconfig.json
└─ README.md
```

## Tech Stack

- `expo` ~54
- `react` 19
- `react-native` 0.81
- `@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/stack`
- `@reduxjs/toolkit`, `react-redux`
- `formik`, `yup`
- `expo-linear-gradient`, `expo-status-bar`

See `package.json` for exact versions and scripts.

## Prerequisites

- Node.js LTS (18+ recommended)
- npm (bundled with Node) or Yarn
- Expo CLI (installed automatically when using `npx`)
- For device testing:
  - Android: Android Studio + emulator or a physical device with Expo Go
  - iOS (macOS only): Xcode + Simulator or a physical iPhone with Expo Go

## Getting Started

1) Install dependencies

```bash
npm install
```

2) Start the development server

```bash
# Opens the Expo DevTools
npm run start
```

3) Run on your target platform

```bash
# Android (emulator or device with Expo Go)
npm run android

# iOS (Simulator on macOS)
npm run ios

# Web
npm run web
```

When the QR code appears in the terminal/Expo DevTools, you can scan it with the Expo Go app on your device.

## Create an Account (Sign Up)

The app supports account creation via the `SignUpScreen`.

- Open the app and navigate to the **Profile** tab from the bottom tab bar.
- If you are not signed in, you will see options to **Sign In** or **Create an Account**.
- Tap **Create an Account** to open the **Sign Up** flow (`src/screens/SignUpScreen.tsx`).
- Fill in the required fields (validated with `formik` + `yup`) and submit to create your account.

Note: If your environment requires a backend, connect the sign-up API in `src/api/` and wire actions in `src/store/authSlice.ts`. By default, this template illustrates the UI flow; you may need to integrate your own API endpoints.

## Navigation

- The app uses a bottom tab navigator defined in `src/navigation/TabNavigator.tsx` with the following tabs:
  - `HomeTab` → `HomeScreen`
  - `Favorites` → placeholder
  - `Cart` → placeholder
  - `Profile` → `ProfileScreen`
- Root navigation is wired in `src/navigation/index.tsx` and mounted in `App.tsx`.

## State Management

- Redux Toolkit store is configured in `src/store/store.ts`.
- Feature slices:
  - `authSlice.ts`
  - `productsSlice.ts`
  - `profileSlice.ts`
  - `userSlice.ts`
- Typed hooks for dispatch/selectors in `src/store/hooks.ts`.

## NPM Scripts

- `npm run start` → Start the Expo dev server
- `npm run android` → Launch on Android
- `npm run ios` → Launch on iOS (macOS only)
- `npm run web` → Launch web build

## Testing (optional)

This template does not include tests out-of-the-box. You can add `jest` and `@testing-library/react-native` as needed.

## Configuration

- Update app metadata in `app.json` (name, slug, icons, splash, etc.).
- TypeScript configuration lives in `tsconfig.json`.
- If you add environment variables, consider `expo-constants` or a `.env` solution like `react-native-dotenv`.

## Troubleshooting

- **Android emulator not found**: Open Android Studio, start an emulator, then run `npm run android`.
- **Stuck cache / weird errors**: Try clearing the Expo cache:
  ```bash
  npx expo start -c
  ```
- **Metro bundler fails to resolve modules**: Ensure you are inside the project folder and run `npm install` again.

## Contributing

1) Create a new feature branch
2) Commit changes with clear messages
3) Open a Pull Request for review
