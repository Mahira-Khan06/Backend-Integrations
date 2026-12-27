# Firebase Auth + Firestore

Sign in and manage private notes under security rules.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. After completing the service setup below, run `npm run dev` here.

Before running, use a fresh Firebase test project. Enable email/password authentication, create a test account and Firestore database, then publish [firestore.rules](firestore.rules) in the Firestore Rules tab. Use the web app API key and project ID.

This CLI signs in as the test user, creates one note, reads it, edits it and deletes it. The client SDK enforces the rules. In the rules simulator try reading a different UID’s path and expect denial.
