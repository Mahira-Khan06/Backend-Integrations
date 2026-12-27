# Third-party API Wrapper

Handle timeouts, caching, retries and rate limits.

Run `npm ci` once at the [root](../). Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Try `GET /weather?lat=28.61&lon=77.21` twice. Coordinates are cached for five minutes. The wrapper retries network and server failures twice. A provider 429 pauses requests using Retry-After or a fallback delay. [Weather data by Open-Meteo](https://open-meteo.com/).
