# Google OAuth Login

Sign in with Google and keep a local session.

Run `npm ci` once at the [root](../). Copy this folder’s `.env.example` to `.env` and fill in the settings. Run `npm run dev` here.

Create a Google web OAuth client and register exactly `http://127.0.0.1:3000/callback`. Open [login](http://127.0.0.1:3000/login) in a browser. Check /me after consent. To log out from the same tab’s console run `fetch('/logout',{method:'POST',headers:{'X-Logout':'1'}})`.

State and PKCE protect the callback. Only a display name and provider ID are kept in the local session. Restarting clears sessions. Use HTTPS, secure cookies and a persistent session store for deployment.
