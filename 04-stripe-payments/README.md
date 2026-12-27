# Payments with Stripe

Start a test checkout and confirm payment on the server.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Set a Stripe test secret. Send `POST /checkout` with an additional `Idempotency-Key` header containing a UUID. Reuse the same UUID when retrying. Open the returned URL and use a Stripe test card. Call `GET /status/:id` with the returned session ID to verify payment and record it once in SQLite.

The browser redirect does not confirm payment. This polling exercise requires the status call. Use signed Stripe webhooks for unattended fulfillment.
