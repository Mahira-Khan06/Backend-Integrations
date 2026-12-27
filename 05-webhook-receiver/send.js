const secret = require('../shared/env')('WEBHOOK_SECRET')
const body = JSON.stringify({ action: 'opened' })
const signature = require('node:crypto')
  .createHmac('sha256', secret)
  .update(body)
  .digest('hex')
fetch('http://127.0.0.1:3000/github', {
  method: 'POST',
  body,
  headers: {
    'Content-Type': 'application/json',
    'X-Hub-Signature-256': 'sha256=' + signature,
  },
})
  .then((r) => r.text())
  .then(console.log)
