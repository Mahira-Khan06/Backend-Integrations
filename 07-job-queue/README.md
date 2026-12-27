# Background Job Queue

Move email and image tasks to a retrying worker.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Start Redis from the root with `docker compose up -d redis`. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

In a second terminal in this folder run `npm run worker`. Submit `POST /mail` with `{"name":"Mahi"}` or `POST /thumbnail` with a binary JPEG or PNG up to 1 MiB. Poll `GET /jobs/:id`. Images become 160-pixel thumbnails under output/. Jobs retain small test payloads in Redis. Avoid personal files.

SMTP is optional as in [01](../01-email-service). Set DEMO_RETRY=true before starting the worker to simulate a transient failure. Retries can duplicate a real email if SMTP loses its acknowledgement.
