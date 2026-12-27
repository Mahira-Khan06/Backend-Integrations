# Supabase Postgres + RLS

Read and write rows protected by owner policies.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. After completing the service setup below, run `npm run dev` here.

In a fresh Supabase project run [setup.sql](setup.sql) once in the SQL editor. Create a confirmed test user and use the **publishable** key. Avoid privileged service keys.

The command creates, reads, updates and deletes one note. The owner defaults to the signed-in UUID. USING limits visible rows and WITH CHECK blocks assigning another owner.
