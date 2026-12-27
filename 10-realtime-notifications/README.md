# Real-time Notifications

Push messages to live subscribers.

Run `npm ci` once at the [root](../). Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Run `curl -N -H "X-API-Key: KEY" http://127.0.0.1:3000/events` in a second terminal. Replace KEY with your server key. Use curl.exe on Windows. Send `POST /notify` with `{"message":"Order packed"}` from Postman. All current subscribers see the event. Disconnected clients miss it.
