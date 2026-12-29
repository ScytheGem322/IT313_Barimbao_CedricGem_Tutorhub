# TutorHub

<!-- Write the project description in your own words for the assignment. -->

## Screenshots

The sessions screenshot is included. Add at least three more screenshots after removing personal information such as email addresses and student IDs.

![TutorHub sessions screen](docs/screenshots/sessions.png)

<!-- Add more screenshots here after redacting private details. -->

## Features

<!-- Describe the features you personally implemented and can explain. -->

## Tools and what I used them for

<!-- Explain each tool/library's purpose in your own words. -->

## Navigation

<!-- List the app routes/screens and any route parameters. Check src/navigation/types.ts. -->

## State management

<!-- Explain where server data, login state, and saved filters/profile data live. -->

## Booking conflict rule

<!-- Explain the hasConflict rule and what happens when two sessions overlap. -->

## My enhancement

<!-- Describe one enhancement you chose and implemented yourself. -->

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

<!-- Add your EAS preview build link after you create and verify the build. -->

## Project structure

- `src/screens/` — screens
- `src/components/` — reusable UI components
- `src/navigation/` — navigation setup and route types
- `src/hooks/` — app data hooks
- `src/services/` — Supabase access and related services
- `src/utils/` — validation, filtering, schedule, location, and notification helpers
- `supabase/` — database setup and policies
