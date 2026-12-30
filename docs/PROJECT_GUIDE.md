# TutorHub implementation guide

This guide explains how the main app features work and where their code lives. It is written to help a classmate follow the flow from the screen to the data layer.

## Session discovery

The Sessions screen first applies the selected category and search text. Search is case-insensitive and checks both the subject and tutor name. The category and text filters are combined, so a session must match both when both are selected. The `All` category leaves the category unrestricted.

When a student chooses **Nearest**, the app asks for foreground location access and reads the phone's current coordinates. It calculates great-circle distances from that point to each session's saved room coordinates, then shows sessions with coordinates from closest to farthest. Sessions without room coordinates are kept at the end. If location access is denied or the phone cannot provide a location, the app keeps the regular session order and displays a message.

Related code: `src/screens/SessionsScreen.tsx`, `src/utils/filterSessions.ts`, `src/utils/sortSessionsByDistance.ts`, and `src/utils/haversine.ts`.

## Booking and conflict protection

The Book Session screen starts with the student's saved ID and asks for a study topic. Before saving, the form checks that the ID has exactly 10 digits and that the topic has at least 5 characters. The booking hook then checks the student's confirmed bookings for a time conflict.

Two bookings conflict only when they are on the same date and their time ranges overlap. If one session ends exactly when another starts, both are allowed. After the app saves a confirmed booking, it appears in My Bookings. Cancelling changes its status to cancelled, so it no longer counts as an active booking. Supabase also blocks duplicate confirmed bookings for the same session and rejects a booking if that session has no seats left.

Related code: `src/screens/BookSessionScreen.tsx`, `src/hooks/useBookings.ts`, `src/utils/schedule.ts`, and `src/services/bookingsService.ts`.
## Location sorting and check-in

Nearest sorting and on-site check-in both use the phone's coordinates and the session room coordinates. The distance helper uses the Haversine formula to estimate the distance along the Earth's surface and reports it in meters or kilometers.

For check-in, the student must be within 200 meters of the room. The app requests foreground location access when Check In is tapped, compares the two coordinates, and saves the check-in time only when the student is inside the allowed radius. Location denial or a location error prevents check-in and gives the student feedback; it does not change the booking.

Related code: `src/screens/SessionDetailsScreen.tsx`, `src/utils/haversine.ts`, and `src/services/bookingsService.ts`.
## Profile editing and photos

The Profile screen loads the signed-in student's profile from Supabase. Students can update their name, student ID, bio, program, year level, and campus. The email comes from the account and is read-only in this form. The form checks required fields and validates the student ID before saving; successful changes update the screen and remain available after the student signs in again.

A student can choose a square photo from the gallery or take one with the camera. The app handles cancelled picks and denied permissions separately, uploads a selected photo to the student's folder in the `avatars` bucket, and saves its URL in the profile row. Removing a photo clears the saved URL and restores the default avatar.

Related code: `src/screens/ProfileScreen.tsx`, `src/hooks/useProfile.ts`, `src/services/profileService.ts`, and `src/utils/imagePicker.ts`.
## Session reminders

After a booking is confirmed, the app tries to schedule a local notification for 30 minutes before the next session occurrence. The reminder title includes the subject; its message includes the tutor and room. Because sessions repeat weekly, the schedule helper moves a past session date forward to its next occurrence.

Notifications need device permission. If permission is denied, the reminder time has already passed, or the notification API fails, the booking still succeeds. The notification ID is stored on the device with AsyncStorage, not in Supabase. When a booking is cancelled, the app looks up and cancels its reminder.

Related code: `src/utils/notifications.ts`, `src/services/reminderStore.ts`, `src/hooks/useReminder.ts`, and `src/hooks/useBookings.ts`.
## Supabase data and account access

Supabase Auth identifies the signed-in student. The app uses the public client key, while Row Level Security policies restrict profile and booking rows to their account owner. Session records are readable to signed-in students, and tutor policies limit who can change a session.

The database setup creates `profiles`, `sessions`, and `bookings`, plus the `avatars` storage bucket. `supabase/setup.sql` combines the migrations for a fresh project, and `supabase/checks.sql` helps inspect the tables, policies, and bucket afterward. The app must never contain a service-role or secret key; only the public project URL and publishable key belong in its environment configuration.

Related files: `supabase/README.md`, `supabase/setup.sql`, `supabase/migrations/`, and `src/lib/supabase.ts`.
## Validation, tests, and Android preview

Shared validators keep form rules in one place. Login and registration check email and password values; booking checks the student ID and topic; profile editing checks the required name and optional profile fields. Each validator returns a short message for the screen to show beside the related input.

For local development, install dependencies with `npm install`, configure the Supabase environment variables, then start Expo with `npx expo start -c`. The repository's Jest suite covers utility, data-access, authentication, and screen behavior. The Android preview APK is built with the EAS `preview` profile; the current download link is in the README.

Related code: `src/utils/validation.ts`, `src/__tests__/`, `eas.json`, and the README's Run the app and Android preview sections.