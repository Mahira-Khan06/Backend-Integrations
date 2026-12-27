# Structured Output & Tool Calling

Validate structured output and execute a restricted tool.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Use a model with structured output and function calling. Send `POST /task` with `{"prompt":"Submit the urgent assignment"}` for validated JSON. Send `POST /stock` with `{"prompt":"How many pens are left?"}` to call a read-only tool. Only pen and book are supported. The numeric stock field comes from local inventory.
