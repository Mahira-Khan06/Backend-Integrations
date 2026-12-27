# AI Rate Limit & Cost Control

Limit calls by user, cache prompts and log estimated costs.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Start Redis from the root with `docker compose up -d redis`. Run `npm run dev` here. Use `http://127.0.0.1:3000` with a configured API key in `X-API-Key`.

Generate two different keys with `node -p "require('crypto').randomBytes(32).toString('hex')"`. Use one as X-API-Key per test user. Set the two positive per-million rates for your selected model from your provider's price list. No prices are hardcoded.

Repeat `POST /ask` with `{"prompt":"What is a queue?"}`. A cached response lasts five minutes per user. Each user has 10 uncached attempts per UTC day, including failed attempts. Prompts are limited to 1,200 characters and responses to 400 completion tokens. Costs are estimates that omit discounts and fees. Use provider billing controls too.
