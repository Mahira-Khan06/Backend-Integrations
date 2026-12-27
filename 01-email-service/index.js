const { app, start, z, env } = require('../shared/api')()
const send = require('../shared/mail')
app.post('/welcome', async (req, res) => {
  const { name } = z.strictObject({ name: z.string().trim().min(1).max(50) }).parse(req.body)
  res.json(await send('Welcome', 'Hi ' + name + ', your account is ready.'))
})
app.post('/reset', async (req, res) => {
  const token = z
    .string()
    .regex(/^[\w-]{32,128}$/)
    .parse(req.body?.token)
  const url = 'https://example.com/reset?token=' + token
  res.json(
    await send(
      'Reset your password',
      'Use this single-use link: ' + url + '\nIgnore this if you did not request it.',
    ),
  )
})
start()
