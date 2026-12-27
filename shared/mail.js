const env = require('./env')
const mail = require('nodemailer')
const z = require('zod')
const live = !!process.env.SMTP_HOST
const transport = mail.createTransport(
  live
    ? {
        host: env('SMTP_HOST'),
        port: 465,
        secure: true,
        auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
      }
    : { jsonTransport: true },
)
module.exports = async function send(subject, text) {
  const to = live ? z.email().parse(env('MAIL_TO')) : 'preview@example.test'
  const from = live ? z.email().parse(env('MAIL_FROM')) : 'demo@example.test'
  await transport.sendMail({ from, to, subject, text })
  return live ? { accepted: true } : { preview: { subject, text } }
}
