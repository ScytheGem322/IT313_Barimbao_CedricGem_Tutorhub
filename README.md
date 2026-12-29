# Tutorhub

Tutorhub is a peer tutoring app for students at USTP Villanueva Campus. Students can find tutoring sessions, make bookings, and manage their profiles.

## Features

- Browse tutoring sessions by subject or tutor
- Filter sessions by subject area
- Book a session and review bookings
- Manage a student profile and profile photo
- Check in near a session location

## Tech stack

- Expo and React Native
- TypeScript
- Supabase Auth, Postgres, and Storage
- React Navigation and TanStack Query

## Setup

1. Install dependencies from the project folder:

   ```bash
   npm install
   ```

2. Copy `.env.example` to a file named `.env` in the project root. Add your Supabase project URL and public publishable key:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-public-publishable-key
   ```

   Use only the public/anon publishable key in the app. Never add a `service_role` or secret key to `.env`.

3. Set up the Supabase database by running [`supabase/setup.sql`](supabase/setup.sql) in the SQL Editor for your project. See [`supabase/README.md`](supabase/README.md) for details.

4. Start Expo:

   ```bash
   npx expo start -c
   ```

Scan the QR code with Expo Go. Keep the phone and development computer on the same network.

## Useful commands

```bash
npm run lint
npm run typecheck
npm test
```

## Project layout

- `src/screens/` — app screens
- `src/components/` — shared UI components
- `src/services/` — Supabase data access
- `src/hooks/` — data and state hooks
- `src/types/` — app and database types
- `supabase/` — database setup, policies, and checks

## Security

Local `.env` files are ignored by Git. Keep Supabase secret and service-role keys out of the app and out of GitHub.
