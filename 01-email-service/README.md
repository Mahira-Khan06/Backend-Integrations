# Email Service

Preview welcome and password reset messages or send via SMTP.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Leave SMTP_HOST blank for previews. Try `POST /welcome` with `{"name":"Mahi"}` or `POST /reset` with `{"token":"0123456789abcdef0123456789abcdef"}`.

For real delivery, configure all five settings for TLS SMTP on port 465. Only MAIL_TO receives mail. The reset template uses a placeholder domain and dummy token. Your account server must generate, expire and consume actual tokens.
