# Bet Hope Mobile

Cross-platform mobile app for Bet Hope - AI-powered football match predictions.

## Tech Stack

- **Framework:** React Native + Expo SDK 54
- **Language:** TypeScript
- **Navigation:** Expo Router (file-based)
- **State Management:** Zustand + React Query
- **API Client:** Axios
- **UI:** Custom components with React Native

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (macOS) or Android Emulator

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Environment Setup

Update `src/constants/api.ts` with your backend URL:

```typescript
export const API_BASE_URL = __DEV__
  ? 'http://localhost:8000/api/v1'  // Development
  : 'https://api.yourdomain.com/api/v1';  // Production
```

For testing on a physical device, use your computer's IP address.

## Project Structure

```
Bet_Hope_Mobile/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigation
│   │   ├── index.tsx       # Home screen
│   │   ├── predictions.tsx # Predictions screen
│   │   ├── matches.tsx     # Matches screen
│   │   ├── leagues.tsx     # Leagues screen
│   │   └── settings.tsx    # Settings screen
│   ├── match/[id].tsx      # Match detail
│   ├── team/[id].tsx       # Team detail
│   └── league/[code].tsx   # League detail
├── src/
│   ├── components/         # Reusable components
│   ├── hooks/              # Custom hooks
│   ├── lib/api/            # API client
│   ├── stores/             # Zustand stores
│   ├── types/              # TypeScript types
│   └── constants/          # App constants
└── assets/                 # Images, fonts, etc.
```

## Features

- **Dashboard:** Today's predictions, live matches
- **Predictions:** Browse by date, filter by confidence/value
- **Matches:** Live, today, upcoming fixtures
- **Leagues:** Browse leagues and standings
- **Settings:** Notifications, theme, account

## Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

## Backend Integration

This app connects to the Bet Hope Django REST API. Ensure the backend is running and accessible.

API endpoints used:
- `/api/v1/predictions/` - Match predictions
- `/api/v1/matches/` - Match data
- `/api/v1/leagues/` - League information
- `/api/v1/teams/` - Team details

## Contributing

1. Create a feature branch
2. Make changes
3. Test on both iOS and Android
4. Submit a pull request
