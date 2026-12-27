const { app, start, z, env } = require('../shared/api')()
const redis = require('../shared/redis')
const cache = 'integrations:product:cache'
const source = 'integrations:product:name'
app.get('/product', async (req, res) => {
  const hit = await redis.get(cache)
  if (hit) return res.set('X-Cache', 'HIT').json({ name: hit })
  // Simulate the delay of an expensive lookup.
  await new Promise((resolve) => setTimeout(resolve, 200))
  const name = await redis.eval(
    `
local value=redis.call('GET',KEYS[1]) or 'Notebook'
redis.call('SET',KEYS[2],value,'EX',60)
return value`,
    2,
    source,
    cache,
  )
  res.set('X-Cache', 'MISS').json({ name })
})
app.put('/product', async (req, res) => {
  const { name } = z.strictObject({ name: z.string().trim().min(1).max(60) }).parse(req.body)
  await redis.multi().set(source, name).del(cache).exec()
  res.sendStatus(204)
})
start()
