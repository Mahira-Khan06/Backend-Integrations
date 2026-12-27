const { app, start, env } = require('../shared/api')({ publicRoute: true })
const passport = require('passport')
const { Strategy } = require('passport-google-oauth20')
const session = require('express-session')
app.use(
  session({
    secret: require('node:crypto').randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1800000 },
  }),
)
passport.use(
  new Strategy(
    {
      clientID: env('GOOGLE_CLIENT_ID'),
      clientSecret: env('GOOGLE_CLIENT_SECRET'),
      callbackURL: 'http://127.0.0.1:3000/callback',
      state: true,
      pkce: true,
    },
    (access, refresh, profile, done) =>
      done(null, { id: profile.id, name: profile.displayName }),
  ),
)
passport.serializeUser((user, done) => done(null, user))
passport.deserializeUser((user, done) => done(null, user))
app.use(passport.initialize(), passport.session())
app.get('/login', passport.authenticate('google', { scope: ['profile'] }))
app.get(
  '/callback',
  passport.authenticate('google', { failureRedirect: '/failed' }),
  (req, res) => res.redirect('/me'),
)
app.get('/failed', (req, res) => res.sendStatus(401))
app.get('/me', (req, res) => (req.user ? res.json(req.user) : res.sendStatus(401)))
app.post('/logout', (req, res, next) => {
  if (req.get('X-Logout') !== '1') return res.sendStatus(403)
  req.session.destroy((err) =>
    err ? next(err) : res.clearCookie('connect.sid').sendStatus(204),
  )
})
start()
