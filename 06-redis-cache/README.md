# Redis Caching Layer

Cache an expensive query and invalidate on writes.

Run `npm ci` once at the [root](../). Start Redis from the root with `docker compose up -d redis`. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Call `GET /product` twice. Compare X-Cache and the time taken. The source is a second Redis key with 200 ms of simulated latency. Send `PUT /product` with `{"name":"Pen"}`. It removes the stale copy immediately. Otherwise the cache expires in 60 seconds.
