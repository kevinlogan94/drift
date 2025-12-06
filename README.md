# Drift

A mindfulness app that delivers personalized 3-minute reset videos based on your current mood.

## Core Experience

1. **Select your mood** - Choose from 😌 Calm, 😐 Okay, 😰 Stressed, 😟 Anxious, or 😢 Sad
2. **Watch your reset** - A 3-minute video tailored to your emotional state
3. **Quick feedback** - Rate if you feel better to help the app learn

## Tech Stack

- **Framework**: Expo (React Native)
- **Styling**: NativeWind (Tailwind CSS)
- **Backend**: Supabase (Database + Storage)
- **State**: Zustand
- **Video**: expo-video

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- iOS Simulator (Xcode) or Expo Go app
- Supabase account (or local via Docker)

### Setup

1. **Clone and install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up Supabase (Local)**
   ```bash
   pnpm run db:start
   ```
   This runs migrations and seeds test data automatically.

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   For local development, the `.env` is auto-configured when you run `db:start`.

4. **Start the app**
   ```bash
   pnpm start
   ```
   Press `i` for iOS simulator or scan QR with Expo Go.

## Project Structure

```
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Mood selection (home)
│   ├── reset.tsx          # Video player
│   └── rating.tsx         # Post-session feedback
├── components/            # Reusable UI components
│   ├── ui/               # Base components (Button, Card)
│   ├── mood-button.tsx   # Mood selection button
│   └── rating-button.tsx # Rating button
├── lib/                   # Utilities and configuration
│   ├── supabase.ts       # Supabase client
│   ├── database.types.ts # TypeScript types
│   ├── store.ts          # Zustand state
│   └── utils.ts          # Helper functions
└── supabase/             # Database setup
    ├── migrations/       # SQL migrations
    └── seed.sql          # Test data
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm start` | Start Expo dev server |
| `pnpm run ios` | Start on iOS simulator |
| `pnpm run db:start` | Start local Supabase |
| `pnpm run db:stop` | Stop local Supabase |
| `pnpm run db:reset` | Reset database (re-run migrations + seed) |
| `pnpm run db:studio` | Open Supabase Studio |

## Database Schema

### Tables

- **videos**: Meditation video catalog
- **sessions**: Anonymous session tracking

### Views

- **video_effectiveness**: Analytics on which videos work best per mood

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- `sage` - Primary green tones
- `lavender` - Accent purple
- `warmbeige` - Background warmth
- `skyblue` - Calm accents
- `deepnavy` - Text colors

### Adding Videos

1. Upload videos to Supabase Storage (`videos` bucket)
2. Insert metadata into the `videos` table with the storage URL

## License

MIT
