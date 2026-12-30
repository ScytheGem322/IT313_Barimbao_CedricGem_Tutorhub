# TutorHub

<!-- Write the project description in your own words for the assignment. -->

## Screenshots

### Sessions

![TutorHub sessions screen](docs/screenshots/sessions.png)

![TutorHub sessions sorted by distance](docs/screenshots/sessions-nearest.png)

### Session details

![TutorHub session details screen](docs/screenshots/session-details.png)

### My bookings

![TutorHub bookings screen](docs/screenshots/bookings.png)

### Profile

![TutorHub profile screen with personal details hidden](docs/screenshots/profile.png)

## Features

- Browse tutoring sessions, search by tutor or subject, filter by category, and sort by distance.
- Open session details and book a session with a student ID and study topic.
- Prevent bookings that overlap with another confirmed session.
- View bookings, cancel a booking, and check in near the tutoring room.
- Manage profile information and choose a profile photo from the gallery or camera.
- Keep search and category filters after closing and reopening the app.
- Receive a local reminder before a booked tutoring session.

## Tools and what I used them for

- **Expo and React Native** — build the Android and iOS mobile app.
- **TypeScript** — describe screen, session, profile, and booking data types.
- **React Navigation** — move between sign-in screens, app tabs, session details, and booking.
- **Supabase** — provide sign-in, the Postgres database, and profile photo storage.
- **TanStack Query** — load and refresh server data and manage booking changes.
- **Zustand and AsyncStorage** — save the search and category filter settings on the device.
- **Expo Location** — read the phone’s location for nearby sorting and session check-in.
- **Expo Image Picker** — choose or take a profile photo.
- **Expo Notifications** — schedule and cancel local session reminders.
- **Jest and React Native Testing Library** — run unit and screen tests.

## Navigation

- The splash screen appears while the app restores the login session.
- Signed-out users can open Login or Register.
- After sign-in, the main tabs are Sessions, My Bookings, and Profile.
- Session Details and Book Session receive a sessionId so they can load the selected session.

## State management

- AuthProvider holds the current login information and checks for a saved Supabase session when the app opens.
- Zustand with AsyncStorage remembers the search text and selected category, even after the app closes.
- TanStack Query requests app data from Supabase and manages loading, errors, and refreshes.

## Profile editing

- Students can edit their name, 10-digit student ID, bio, program, year level, and campus from the Profile tab.
- Email is displayed as read-only account information.
- The app validates profile fields before saving updates to Supabase.
- A saved profile is loaded again when the student returns to the app, so profile details persist across sessions.

## Booking conflict rule

- Before saving a booking, the app compares the selected session with the user’s confirmed bookings.
- A conflict occurs when both sessions are on the same date and their time ranges overlap.
- Different dates don’t conflict, and sessions that end exactly when the next one begins are allowed.
- If it finds an overlap, the app shows a message and asks the user to cancel the other booking first.

## My enhancement

Nearest-first sorting lets students order tutoring sessions by distance from their current location. The Sessions screen requests foreground location when the student selects Nearest. Sessions with saved room coordinates appear from closest to farthest, while sessions without coordinates appear last. If permission is denied or location cannot be read, the list keeps its normal order and displays a message.

## Implementation guide

Read [the project implementation guide](docs/PROJECT_GUIDE.md) for explanations of the app's main flows and data handling.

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

- npm test -- --runInBand — 9 test suites and 49 tests passed.
- npm run typecheck — TypeScript check completed successfully.
- npm run lint — lint check completed successfully.

The first parallel Jest run timed out on screen tests. Running the full suite serially with --runInBand completed all 9 suites and 49 tests.

## Android preview build

[Download the Android preview APK](https://expo.dev/artifacts/eas/CaRdTOmA_WwqbKqT5D2k8zMfypU1isU2wnIdNW4Fj_k.apk)

## Project structure

- `src/screens/` — screens
- `src/components/` — reusable UI components
- `src/navigation/` — navigation setup and route types
- `src/hooks/` — app data hooks
- `src/services/` — Supabase access and related services
- `src/utils/` — validation, filtering, schedule, location, and notification helpers
- `supabase/` — database setup and policies
