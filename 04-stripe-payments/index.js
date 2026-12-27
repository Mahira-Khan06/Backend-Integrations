const { app, start, env, z } = require('../shared/api')({ raw: true, publicRoute: true })
app.get(['/success', '/cancel'], (req, res) =>
  res.send('Return to the API to check payment status.'),
)
const key = crypto.randomUUID()
console.log('Temporary X-API-Key:', key)
app.use((req, res, next) => (req.get('X-API-Key') === key ? next() : res.sendStatus(401)))
const express = require('express')
const secret = env('STRIPE_SECRET_KEY')
if (!secret.startsWith('sk_test_')) throw Error('Use a Stripe test key')
const stripe = require('stripe')(secret)
const db = new (require('node:sqlite').DatabaseSync)('orders.db')
db.exec('CREATE TABLE IF NOT EXISTS paid(id TEXT PRIMARY KEY)')
app.post('/checkout', express.json({ limit: '1kb' }), async (req, res) => {
  const id = z.uuid().parse(req.get('Idempotency-Key'))
  const session = await stripe.checkout.sessions.create(
    {
      metadata: { lesson: '04' },
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: 500,
            product_data: { name: 'Test notebook' },
          },
          quantity: 1,
        },
      ],
      success_url: 'http://127.0.0.1:3000/success',
      cancel_url: 'http://127.0.0.1:3000/cancel',
    },
    { idempotencyKey: id },
  )
  res.json({ url: session.url, id: session.id })
})
app.get('/status/:id', async (req, res) => {
  const id = z
    .string()
    .regex(/^cs_test_[a-zA-Z0-9_]+$/)
    .parse(req.params.id)
  const session = await stripe.checkout.sessions.retrieve(id)
  const paid =
    session.payment_status === 'paid' &&
    session.amount_total === 500 &&
    session.currency === 'usd' &&
    session.metadata?.lesson === '04'
  if (paid) db.prepare('INSERT OR IGNORE INTO paid VALUES(?)').run(id)
  res.json({ paid })
})
start()
