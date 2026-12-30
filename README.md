# TutorHub

<!-- Write the project description in your own words for the assignment. -->

## Screenshots

### Sessions

![TutorHub sessions screen](docs/screenshots/sessions.png)

### My bookings

![TutorHub bookings screen](docs/screenshots/bookings.png)

### Profile

![TutorHub profile screen with personal details hidden](docs/screenshots/profile.png)

## Features

<!-- Describe the features you personally implemented and can explain. -->

## Tools and what I used them for

<!-- Explain each tool/library's purpose in your own words. -->

## Navigation

- The splash screen appears while the app restores the login session.
- Signed-out users can open Login or Register.
- After sign-in, the main tabs are Sessions, My Bookings, and Profile.
- Session Details and Book Session receive a sessionId so they can load the selected session.

## State management

- AuthProvider holds the current login information and checks for a saved Supabase session when the app opens.
- Zustand with AsyncStorage remembers the search text and selected category, even after the app closes.
- TanStack Query requests app data from Supabase and manages loading, errors, and refreshes.

## Booking conflict rule

- Before saving a booking, the app compares the selected session with the user’s confirmed bookings.
- A conflict occurs when both sessions are on the same date and their time ranges overlap.
- Different dates don’t conflict, and sessions that end exactly when the next one begins are allowed.
- If it finds an overlap, the app shows a message and asks the user to cancel the other booking first.

## My enhancement

Nearest-first sorting lets students order tutoring sessions by distance from their current location. The Sessions screen requests foreground location when the student selects Nearest. Sessions with saved room coordinates appear from closest to farthest, while sessions without coordinates appear last. If permission is denied or location cannot be read, the list keeps its normal order and displays a message.

## Run the app

1. Install dependencies with `npm install`.
2. Create `.env` in the project root with your Supabase project URL and public key:

   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-public-publishable-key
   ```

3. Set up the database using [`supabase/setup.sql`](supabase/setup.sql). See [`supabase/README.md`](supabase/README.md).
4. Start Expo with `npx expo start -c`.

Never place a Supabase service-role or secret key in the app or GitHub.

## Tests and debugging

<!-- Run the tests yourself. List the test command, result, and one debugging issue you solved. -->

## Android preview build

[Download the Android preview APK](https://expo.dev/artifacts/eas/WcGnRHd6dI1GHJW8qhEiWwTWrwwRkE8X3z-Y8FNXJkA.apk)

## Project structure

- `src/screens/` — screens
- `src/components/` — reusable UI components
- `src/navigation/` — navigation setup and route types
- `src/hooks/` — app data hooks
- `src/services/` — Supabase access and related services
- `src/utils/` — validation, filtering, schedule, location, and notification helpers
- `supabase/` — database setup and policies

