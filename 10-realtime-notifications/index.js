const { app, start, z, env } = require('../shared/api')()
const clients = new Set()
app.get('/events', (req, res) => {
  if (clients.size >= 10) return res.sendStatus(429)
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' })
  res.write(': connected\n\n')
  clients.add(res)
  const timer = setInterval(() => res.write(': ping\n\n'), 15000)
  res.on('close', () => {
    clearInterval(timer)
    clients.delete(res)
  })
})
app.post('/notify', (req, res) => {
  const message = z.string().trim().min(1).max(200).parse(req.body?.message)
  for (const client of clients) {
    if (!client.write('data: ' + JSON.stringify({ message }) + '\n\n')) client.end()
  }
  res.json({ subscribers: clients.size })
})
start()
