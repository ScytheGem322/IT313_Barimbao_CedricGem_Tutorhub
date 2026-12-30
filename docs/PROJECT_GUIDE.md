# TutorHub implementation guide

This guide explains how the main app features work and where their code lives. It is written to help a classmate follow the flow from the screen to the data layer.

## Session discovery

The Sessions screen first applies the selected category and search text. Search is case-insensitive and checks both the subject and tutor name. The category and text filters are combined, so a session must match both when both are selected. The `All` category leaves the category unrestricted.

When a student chooses **Nearest**, the app asks for foreground location access and reads the phone's current coordinates. It calculates great-circle distances from that point to each session's saved room coordinates, then shows sessions with coordinates from closest to farthest. Sessions without room coordinates are kept at the end. If location access is denied or the phone cannot provide a location, the app keeps the regular session order and displays a message.

Related code: `src/screens/SessionsScreen.tsx`, `src/utils/filterSessions.ts`, `src/utils/sortSessionsByDistance.ts`, and `src/utils/haversine.ts`.
