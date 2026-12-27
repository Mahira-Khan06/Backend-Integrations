const env = require('./env')
const express = require('express')
const { rateLimit } = require('express-rate-limit')
const z = require('zod')
module.exports = function api({ publicRoute = false, raw = false, keys, limit = 30 } = {}) {
  const app = express()
  app.use(
    require('helmet')({
      strictTransportSecurity: false,
      contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } },
    }),
  )
  app.use(rateLimit({ limit, windowMs: 60000, legacyHeaders: false, standardHeaders: true }))
  if (!publicRoute) {
    if (!keys) {
      const key = crypto.randomUUID()
      keys = new Map([[key, 'local']])
      console.log('Temporary X-API-Key:', key)
    }
    app.use((req, res, next) => {
      req.user = keys.get(req.get('X-API-Key'))
      if (!req.user) return res.sendStatus(401)
      res.set('Cache-Control', 'no-store')
      next()
    })
  }
  if (!raw) app.use(express.json({ limit: '32kb', inflate: false }))
  function start() {
    app.use((err, req, res, next) => {
      if (res.headersSent) return res.end()
      if (err instanceof z.ZodError)
        return res
          .status(400)
          .json({ field: err.issues[0].path.join('.'), error: 'Invalid value' })
      if (err.type === 'entity.too.large') return res.sendStatus(413)
      if (err.type === 'entity.parse.failed') return res.sendStatus(400)
      if (err.status === 429) return res.status(429).json({ error: 'Try again later' })
      console.warn(err.name)
      res.status(502).json({ error: 'Request failed. Check service settings.' })
    })
    app.listen(3000, '127.0.0.1', () => console.log('http://127.0.0.1:3000'))
  }
  return { app, start, env, z }
}
