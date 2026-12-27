const { app, start, env } = require('../shared/api')({ publicRoute: true, raw: true })
const { createHmac, timingSafeEqual } = require('node:crypto')
const secret = env('WEBHOOK_SECRET')
if (secret.length < 32) throw Error('Use a random secret of at least 32 characters')
const db = new (require('node:sqlite').DatabaseSync)('events.db')
db.exec('CREATE TABLE IF NOT EXISTS events(signature TEXT PRIMARY KEY,action TEXT)')
app.post(
  '/github',
  require('express').raw({ type: 'application/json', limit: '256kb', inflate: false }),
  (req, res) => {
    if (!Buffer.isBuffer(req.body)) return res.sendStatus(415)
    const signature = req.get('X-Hub-Signature-256') || ''
    const expected = 'sha256=' + createHmac('sha256', secret).update(req.body).digest('hex')
    if (
      !/^sha256=[a-f0-9]{64}$/.test(signature) ||
      !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
    )
      return res.sendStatus(401)
    let payload
    try {
      payload = JSON.parse(req.body)
    } catch {
      return res.sendStatus(400)
    }
    const action =
      typeof payload?.action === 'string' ? payload.action.slice(0, 60) : 'received'
    const result = db.prepare('INSERT OR IGNORE INTO events VALUES(?,?)').run(expected, action)
    res.json({ duplicate: !result.changes })
  },
)
start()
