# File Upload API

Validate images and issue temporary download links.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here. Use `http://127.0.0.1:3000` with the temporary key printed on startup in `X-API-Key`.

Use a private bucket with public access blocked. Configure an AWS profile with only GetObject and PutObject for the demo/ prefix. In Postman use **POST /images → Body → binary** with Content-Type image/png or image/jpeg. Limit 1 MiB and four megapixels. Open the returned download link within 120 seconds. Anyone holding that link can read the image. Remove test objects in S3 afterwards.
