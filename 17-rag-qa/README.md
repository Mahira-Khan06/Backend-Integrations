# RAG Q&A

Retrieve relevant passages from your own documents.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. After the database setup below, run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Before starting, create a root .env with POSTGRES_PASSWORD set to a new random hex password. Run `docker compose up -d vectors` from the root. Put that same password into DATABASE_URL in this project's .env. From this folder run `npm run setup` once. Use a fresh database.

Send `POST /documents` with `{"text":"The marine lab opens at 9 am."}`, then `POST /ask` with `{"question":"When does the marine lab open?"}`. The closest three passages are returned with the answer for checking. Text goes to the embedding service and relevant passages go to the model. Use non-sensitive documents only. This is one shared local collection.
