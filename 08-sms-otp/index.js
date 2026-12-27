const { app, start, z, env } = require('../shared/api')({ limit: 8 })
const client = require('twilio')(env('TWILIO_ACCOUNT_SID'), env('TWILIO_AUTH_TOKEN'))
const verify = client.verify.v2.services(env('VERIFY_SERVICE_SID'))
const to = z
  .string()
  .regex(/^\+[1-9]\d{7,14}$/)
  .parse(env('TEST_PHONE'))
let nextSend = 0
app.post('/send', async (req, res) => {
  if (Date.now() < nextSend) return res.sendStatus(429)
  nextSend = Date.now() + 60000
  await verify.verifications.create({ to, channel: 'sms' })
  res.sendStatus(202)
})
app.post('/check', async (req, res) => {
  const code = z
    .string()
    .regex(/^\d{4,10}$/)
    .parse(req.body?.code)
  try {
    const result = await verify.verificationChecks.create({ to, code })
    res.json({ verified: result.status === 'approved' })
  } catch (err) {
    if (err.status === 404) return res.json({ verified: false })
    throw err
  }
})
start()
