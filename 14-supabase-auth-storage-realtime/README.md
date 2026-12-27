# Supabase Auth, Storage & Realtime

Upload a private file and observe a live database event.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. After completing the service setup below, run `npm run dev` here.

Run [setup.sql](setup.sql) once in a fresh Supabase project. Create a confirmed test user and supply the publishable key. The CLI subscribes before uploading a small private text file. It inserts one metadata row, receives its INSERT event and downloads the file. The demo keeps the row and object for inspection. Remove them from the dashboard after testing.
