const env = require('../shared/env')
const keys = new Map([
  [env('KEY_A'), 'a'],
  [env('KEY_B'), 'b'],
])
if (keys.size !== 2 || [...keys.keys()].some((k) => k.length < 32))
  throw Error('Use two distinct random keys')
const { app, start, z } = require('../shared/api')({ keys })
const { model, prompt, answer } = require('../shared/ai')
const redis = require('../shared/redis')
const price = z.coerce.number().positive()
const input = price.parse(env('INPUT_USD_PER_MILLION'))
const output = price.parse(env('OUTPUT_USD_PER_MILLION'))
app.post('/ask', async (req, res) => {
  const content = prompt.parse(req.body?.prompt)
  const user = req.user
  const digest = require('node:crypto')
    .createHash('sha256')
    .update(JSON.stringify([model, content]))
    .digest('hex')
  const key = 'ai19:' + user + ':' + digest
  const hit = await redis.get(key)
  if (hit) return res.json({ text: hit, cached: true })
  const quota = 'quota19:' + user + ':' + new Date().toISOString().slice(0, 10)
  const allowed = await redis.eval(
    `
local n=redis.call('INCR',KEYS[1])
if n==1 then redis.call('EXPIRE',KEYS[1],86400) end
return n<=10 and 1 or 0`,
    1,
    quota,
  )
  if (!allowed) return res.sendStatus(429)
  const { text, usage } = await answer([{ role: 'user', content }])
  const estimatedUSD =
    (usage.prompt_tokens * input + usage.completion_tokens * output) / 1000000
  console.log(JSON.stringify({ user, model, usage, estimatedUSD }))
  await redis.set(key, text, 'EX', 300)
  res.json({ text, cached: false, estimatedUSD })
})
start()
