# 3 Minute Reset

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
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Xcode) or Expo Go app
- Supabase account

### Setup

1. **Clone and install dependencies**
   ```bash
   npm install
   ```

2. **Set up Supabase**
   - Create a new Supabase project
   - Run the schema in `supabase/schema.sql` in the SQL Editor
   - Run the seed data in `supabase/seed.sql` (optional, for testing)
   - Create a Storage bucket called `videos` (if hosting your own)

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your Supabase credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

4. **Start the app**
   ```bash
   npm start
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
    ├── schema.sql        # Table definitions
    └── seed.sql          # Test data
```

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

