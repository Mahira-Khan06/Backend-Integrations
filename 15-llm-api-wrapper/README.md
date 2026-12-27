# LLM API Wrapper

Stream text through an Express endpoint.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Send `POST /stream` with `{"prompt":"Explain caching in three sentences."}`. Use a streaming client such as curl -N to see chunks arrive. Closing the connection cancels the upstream request. The API key stays on the server.
