# Webhook Receiver

Authenticate deliveries and record each payload once.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here.

Generate WEBHOOK_SECRET with `node -p "require('crypto').randomBytes(32).toString('hex')"`. Run `node send.js` twice in a second terminal. The first signed POST /github records the action and the second returns duplicate true. Identical signed bodies intentionally count as one event. GitHub needs a reachable HTTPS endpoint for actual delivery.
