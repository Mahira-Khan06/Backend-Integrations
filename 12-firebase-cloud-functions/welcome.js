exports.welcome = async function (user, request = fetch) {
  if (!user.email) return
  const id = require('node:crypto').createHash('sha256').update(user.uid).digest('hex')
  const response = await request('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'welcome-' + id,
    },
    body: JSON.stringify({
      from: process.env.WELCOME_FROM,
      to: [user.email],
      subject: 'Welcome',
      text: 'Thanks for joining. Your account is ready.',
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw Error('Welcome delivery failed')
}
