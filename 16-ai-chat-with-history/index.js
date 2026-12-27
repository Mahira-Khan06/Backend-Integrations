const { app, start, z, env } = require('../shared/api')()
const { prompt, answer } = require('../shared/ai')
const db = new (require('node:sqlite').DatabaseSync)('chat.db')
db.exec(
  'CREATE TABLE IF NOT EXISTS turns(id INTEGER PRIMARY KEY,chat TEXT,question TEXT,reply TEXT); CREATE INDEX IF NOT EXISTS by_chat ON turns(chat,id)',
)
const busy = new Set()
app.post('/chat', async (req, res) => {
  const { chat, question } = z
    .strictObject({ chat: z.uuid().default(() => crypto.randomUUID()), question: prompt })
    .parse(req.body)
  if (busy.has(chat)) return res.sendStatus(409)
  busy.add(chat)
  try {
    const rows = db
      .prepare('SELECT * FROM turns WHERE chat=? ORDER BY id DESC LIMIT 4')
      .all(chat)
    const messages = rows.reverse().flatMap((row) => [
      { role: 'user', content: row.question },
      { role: 'assistant', content: row.reply },
    ])
    const { text } = await answer([...messages, { role: 'user', content: question }])
    db.prepare('INSERT INTO turns(chat,question,reply) VALUES(?,?,?)').run(
      chat,
      question,
      text,
    )
    res.json({ chat, text })
  } finally {
    busy.delete(chat)
  }
})
app.delete('/chat/:id', (req, res) => {
  const id = z.uuid().parse(req.params.id)
  if (busy.has(id)) return res.sendStatus(409)
  db.prepare('DELETE FROM turns WHERE chat=?').run(id)
  res.sendStatus(204)
})
start()
