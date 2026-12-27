# SMS / OTP Verification

Send and check expiring codes.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Configure a Twilio Verify service and a phone number you control in international format. **SMS can cost money.** Send `POST /send` once, then `POST /check` with `{"code":"123456"}` using the received code. Twilio manages expiry and one-time use. The server accepts a single configured recipient and waits a minute between sends.
