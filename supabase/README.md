# TutorHub database setup

The app reads and writes these Supabase objects:

| Object | Purpose |
| --- | --- |
| `public.profiles` | One row per student account (name, email, avatar URL, bio, student ID, program, year, campus). |
| `public.sessions` | Tutoring sessions the student can browse and book. |
| `public.bookings` | The signed in student's bookings, with status and check-in. |
| `storage.buckets.avatars` | Profile photos, one folder per student id. |

`migrations/0001_init.sql` creates all of them, adds Row Level
Security, the seat counters and eight demo sessions.

`migrations/0002_grants_and_policies.sql` adds the table privileges
(GRANT) for the `anon` and `authenticated` roles. PostgreSQL checks the GRANT
before RLS, so without it every query answers `permission denied for table ...`
even when the policies are correct. `setup.sql` combines both files
so a fresh project can be initialized in one SQL Editor run.

## Steps

1. Open the Supabase Dashboard for the project connected to this app. Confirm
   the selected project before running SQL; the SQL Editor changes the database
   currently open in the dashboard.
2. To inspect the current database first, open **SQL Editor → New query**, paste
   `checks.sql`, and run it.
3. Open **SQL Editor → New query**, paste the whole of `setup.sql`,
   and click **Run** once. The file runs as one transaction: if a statement
   fails, nothing is created and the editor shows the error. It does not drop
   app tables; it creates or updates the named policies and triggers and adds
   the demo sessions when their IDs are unused.
4. Run `checks.sql` and confirm the tables, policies, RLS and
   the `avatars` bucket are listed.
5. Check **Table Editor**: `profiles`, `sessions` and `bookings` now exist, and
   `sessions` has 8 demo rows.
6. Check **Storage**: the `avatars` bucket exists and is public (read only;
   uploads still need the folder that matches the student id).

## Authentication settings

- **Email provider** is on by default. If "Confirm email" is enabled, a new
  student must open the confirmation link before the first sign in. The app
  shows that instruction on the Register screen.
- For a quick classroom demo you can turn "Confirm email" off in
  **Authentication → Providers → Email**; the profile row is still created by
  the `on_auth_user_created` trigger.

## What the policies allow

- `profiles`: read, insert and update only the row where `auth.uid() = id`.
- `sessions`: every signed in student can read. A tutor can create or change
  only sessions where `tutor_id = auth.uid()`.
- `bookings`: insert, read, update and delete only rows where
  `auth.uid() = user_id`. The `with check` clause also stops a student from
  moving a booking to another account.
- `bookings`: a partial unique index blocks a second confirmed booking of the
  same session, and a trigger rejects a booking when the session is full.
- RLS stays enabled on all three tables. No policy uses `using (true)` for
  bookable rows; only the session list is readable by every signed in student.
- Privileges: `anon` has no table privilege. `authenticated` has select,
  insert and update on `profiles`, select, insert and update on `sessions`
  (tutor rows only, through the policy), and select, insert, update and delete
  on `bookings`. No role gets DELETE on `profiles` or `sessions`.
- `storage.objects`: anyone can read avatars; a student can write only inside
  `avatars/<their-user-id>/`.
