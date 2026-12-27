const { app, start, z, env } = require('../shared/api')()
const { client, model, prompt } = require('../shared/ai')
app.post('/stream', async (req, res) => {
  const content = prompt.parse(req.body?.prompt)
  const controller = new AbortController()
  res.on('close', () => controller.abort())
  const stream = await client.chat.completions.create(
    {
      model,
      messages: [{ role: 'user', content }],
      stream: true,
      store: false,
      max_completion_tokens: 400,
    },
    { signal: controller.signal },
  )
  res.type('text/plain')
  for await (const part of stream) {
    res.write(part.choices[0]?.delta.content || '')
  }
  res.end()
})
start()
