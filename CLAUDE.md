# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

My Studio is a React Native/Expo mobile application for a project-focused storytelling platform where creators document their workspace building journeys. Creators can monetize through affiliate marketing, donations, and audience building. The app uses TypeScript, Apollo GraphQL with client-side caching, Expo Router for file-based navigation, and runs on iOS, Android, and web platforms.

## Development Commands

- `yarn dev` or `expo start` - Start the development server with tunnel connection
- `yarn android` or `expo start --android` - Launch on Android emulator/device
- `yarn ios` or `expo start --ios` - Launch on iOS simulator/device
- `yarn web` or `expo start --web` - Launch in web browser
- `yarn lint` or `expo lint` - Run ESLint linting
- `yarn reset-project` - Reset project using scripts/reset-project.js

## Architecture

### Core Structure
- **Expo Router**: File-based routing with app directory structure and typed routes enabled
- **Apollo GraphQL**: Data fetching with InMemoryCache, automatic retries, and error handling
- **Authentication**: JWT tokens stored in expo-secure-store with context-based auth state
- **Theme**: React Navigation theming with automatic dark/light mode via useColorScheme hook
- **Expo SDK 54**: Using React 19.1.0 and React Native 0.81.5 with New Architecture enabled

### Key Directories
- `app/` - Expo Router pages (tabs, auth flows, details)
- `components/` - Reusable UI components 
- `context/` - Apollo client and authentication contexts
- `controllers/` - Navigation and splash screen controllers
- `hooks/` - Custom React hooks including storage and theming
- `types/` - TypeScript type definitions
- `graphql/` - GraphQL queries and mutations
- `constants/` - App constants and static data

### Application Bootstrap Flow
The app initializes through a specific provider hierarchy in `app/_layout.tsx`:
1. **ApolloClientProvider** - Wraps app with Apollo Client (GraphQL API endpoint at ngrok URL)
2. **ThemeProvider** - Provides React Navigation theme based on color scheme
3. **SessionProvider** - Manages auth state, fetches user profile via GET_USER_PROFILE query
4. **SplashScreenController** - Handles splash screen display during initialization
5. **RootNavigator** - Routes between authenticated/unauthenticated screens using Stack.Protected guards

### Navigation Structure
- **Protected Routes (authenticated)**: `(tabs)` layout with 5 tabs (index, community, create, inbox, account) and `details/[id]` screen
- **Public Routes (unauthenticated)**: `auth/login`, `auth/sign-up`, `auth/otp-verify`, `auth/request-password-reset`, `auth/change-password`
- Route protection uses `Stack.Protected` with session-based guards in RootNavigator

### Authentication Flow
- JWT tokens stored securely in `expo-secure-store` with key 'session'
- `useStorageState` hook manages async SecureStore operations with loading states
- `SessionProvider` exposes: `signIn(token)`, `signOut()`, `session`, `isLoading`, `profile`
- Apollo client auto-injects Authorization header via authLink middleware
- Profile fetched automatically on mount if session exists (GET_USER_PROFILE query)
- Auth screens: login, sign-up, OTP verification, password reset flows

### Styling & UI
- React Native Material components (`@react-native-material/core`) for UI elements
- Custom themed components: ThemedText, ThemedView, ThemedScrollView with auto dark/light mode
- Path aliases: `@/*` maps to root directory (configured in tsconfig.json)
- Form handling: Formik for form state, Yup for validation schemas
- Additional UI libraries: Bottom sheets (@gorhom/bottom-sheet), OTP entry, image picker, tab views

## GraphQL Integration

Apollo Client configuration in `context/apollocontext.tsx`:
- **API Endpoint**: ngrok tunnel URL (hardcoded, should be moved to .env)
- **Link Chain**: authLink → retryLink → errorLink → httpLink
- **Retry Logic**: Max 1 retry for queries only, with jitter and rate limit handling
- **Error Handling**: Global error link displays snackbar notifications for network/GraphQL errors
- **Authentication**: authLink reads token from SecureStore and adds to Authorization header
- **Cache**: InMemoryCache for client-side caching
- **Queries/Mutations**: Defined in `graphql/` directory (identity.ts, content.ts)

## Important Notes

- **GraphQL API URL**: Currently using ngrok tunnel in `context/apollocontext.tsx` - should be moved to environment variables
- **TypeScript**: Strict mode enabled in tsconfig.json
- **Platform Support**: iOS, Android, and web with edge-to-edge enabled on Android
- **New Architecture**: React Native New Architecture is enabled (newArchEnabled: true)
- **Image Assets**: Splash icon, adaptive icon, and favicon configured in app.json
- **Permissions**: Photo library access configured for image picker

## Testing

No test framework is currently configured in this project.