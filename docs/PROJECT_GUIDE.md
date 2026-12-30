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