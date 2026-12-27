# Firebase Cloud Functions

Trigger a welcome email on signup.



This is a standalone first-generation Firebase Auth trigger. Run `npm ci` inside this folder with Node 22. The root install does not package Cloud Functions dependencies. Run `npm run dev` to check that the export loads.

For a real test use a separate Firebase test project with billing enabled, the Firebase CLI and a verified Resend sender. From the **repository root**, replace PROJECT_ID below. The deploy step publishes the function and can incur costs.

```sh
firebase login
firebase functions:secrets:set RESEND_API_KEY --project PROJECT_ID
firebase functions:secrets:set WELCOME_FROM --project PROJECT_ID
firebase deploy --only functions:onSignup --project PROJECT_ID
```

Create a new test account with an email address you control. The trigger skips accounts without an email. Resend receives a stable idempotency key per user. Configure signup abuse controls before allowing public registrations.
