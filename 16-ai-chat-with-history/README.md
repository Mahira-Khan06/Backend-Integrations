# AI Chat with History

Store messages and trim the context sent to the model.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Send `POST /chat` with `{"question":"My project is called Hive."}`. Copy the returned chat UUID into `{"chat":"UUID","question":"What is my project called?"}`. Four prior turns are sent each time. SQLite retains all turns locally until `DELETE /chat/:id`. This is a single-user example.
