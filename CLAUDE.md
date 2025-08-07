# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

My Studio is a React Native/Expo mobile application for a project-focused storytelling platform where creators document their workspace building journeys. The app uses TypeScript, Apollo GraphQL, and React Navigation.

## Development Commands

- `yarn dev` or `expo start` - Start the development server
- `yarn android` - Run on Android emulator/device
- `yarn ios` - Run on iOS simulator/device  
- `yarn web` - Run in web browser
- `yarn lint` - Run ESLint linting

## Architecture

### Core Structure
- **Expo Router**: File-based routing with app directory structure
- **Apollo GraphQL**: Data fetching with client-side caching
- **Authentication**: JWT tokens stored in SecureStore with context-based auth state
- **Theme**: React Navigation theming with automatic dark/light mode support

### Key Directories
- `app/` - Expo Router pages (tabs, auth flows, details)
- `components/` - Reusable UI components 
- `context/` - Apollo client and authentication contexts
- `controllers/` - Navigation and splash screen controllers
- `hooks/` - Custom React hooks including storage and theming
- `types/` - TypeScript type definitions
- `graphql/` - GraphQL queries and mutations
- `constants/` - App constants and static data

### Data Flow
1. **ApolloClientProvider** wraps the app with GraphQL client
2. **SessionProvider** manages authentication state and user profile
3. **RootNavigator** handles navigation between authenticated/unauthenticated flows
4. Pages use Apollo hooks (`useQuery`, `useMutation`) for data operations

### Authentication
- JWT tokens stored securely with `expo-secure-store`
- Auth context provides `signIn`, `signOut`, session state, and user profile
- Apollo client automatically adds Authorization header from stored token
- Auth screens: login, sign-up, OTP verification, password reset

### Styling & UI
- Uses React Native Material components (`@react-native-material/core`)
- Custom themed components with automatic dark/light mode
- Path aliases configured (`@/*` maps to root directory)
- Custom form validation with Formik and Yup

## GraphQL Integration

The app connects to a GraphQL API for all data operations. Key patterns:
- Error handling via Apollo error link with user-friendly snackbar notifications
- Automatic retry logic for queries
- Secure token-based authentication via context setters

## Testing

No test framework is currently configured in this project.