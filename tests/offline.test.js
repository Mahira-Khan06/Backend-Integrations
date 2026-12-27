const test = require('node:test')
const assert = require('node:assert/strict')
const { welcome } = require('../12-firebase-cloud-functions/welcome')
const weather = require('../09-api-wrapper/weather')
const path = require('node:path')
const fs = require('node:fs')
const { spawn } = require('node:child_process')
const folder = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'integrations-'))
test.after(() => fs.rmSync(folder, { recursive: true, force: true, maxRetries: 5 }))
test('weather retries a failure then reuses cached data', async () => {
  let calls = 0
  const fake = async () =>
    ++calls === 1
      ? new Response(null, { status: 503 })
      : Response.json({ current: { temperature_2m: 25 } })
  for (let i = 0; i < 2; i++) assert.equal((await weather(21, 73, fake)).temperature_2m, 25)
  assert.equal(calls, 2)
})
test('provider cooldown blocks another request', async () => {
  const blocked = async () => new Response(null, { status: 429 })
  await assert.rejects(weather(1, 1, blocked), { status: 429 })
  await assert.rejects(
    weather(2, 2, () => assert.fail()),
    { status: 429 },
  )
})
test('signup ignores users without an email', async () =>
  welcome({ uid: 'x' }, () => assert.fail()))
test('repeat signups reuse a stable delivery key', async () => {
  const keys = []
  const fake = async (url, init) => {
    keys.push(init.headers['Idempotency-Key'])
    return { ok: true }
  }
  for (let i = 0; i < 2; i++) await welcome({ uid: 'abc', email: 'test@example.test' }, fake)
  assert.equal(keys[0], keys[1])
})
const secret = crypto.randomUUID()
async function server(name, check) {
  const child = spawn(process.execPath, [path.resolve(__dirname, '..', name, 'index.js')], {
    cwd: folder,
    env: {
      ...process.env,
      SMTP_HOST: '',
      WEBHOOK_SECRET: secret,
      OPENAI_API_KEY: 'dummy',
      OPENAI_MODEL: 'test',
      NODE_OPTIONS: '',
    },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  let output = ''
  const stopped = new Promise((resolve) => child.once('exit', resolve))
  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(Error('Start timeout')), 6000)
      child.stdout.on('data', (data) => {
        output += data
        if (output.includes('http://127.0.0.1:3000')) {
          clearTimeout(timeout)
          resolve()
        }
      })
      child.once('exit', () => {
        clearTimeout(timeout)
        reject(Error('Check port 3000'))
      })
    })
    const key = output.match(/X-API-Key: (\S+)/)?.[1]
    await check(
      (route, body, headers = {}) =>
        fetch('http://127.0.0.1:3000' + route, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(4000),
        }),
      key,
    )
  } finally {
    child.kill()
    await stopped
  }
}
test('mail requires a key and previews only', () =>
  server('01-email-service', async (post, key) => {
    assert.equal((await post('/welcome', {})).status, 401)
    const headers = { 'X-API-Key': key }
    assert.equal((await post('/welcome', { name: '' }, headers)).status, 400)
    const result = await post('/welcome', { name: 'Mahi' }, headers)
    assert.match((await result.json()).preview.text, /Mahi/)
  }))
test('forged and repeated webhooks', () =>
  server('05-webhook-receiver', async (post) => {
    const body = { action: 'opened' }
    assert.equal((await post('/github', body)).status, 401)
    const sig = require('node:crypto')
      .createHmac('sha256', secret)
      .update(JSON.stringify(body))
      .digest('hex')
    for (const duplicate of [false, true]) {
      const r = await post('/github', body, { 'X-Hub-Signature-256': 'sha256=' + sig })
      assert.deepEqual(await r.json(), { duplicate })
    }
  }))
test('AI input limit applies before the provider call', () =>
  server('15-llm-api-wrapper', async (post, key) => {
    assert.equal(
      (await post('/stream', { prompt: 'a'.repeat(1201) }, { 'X-API-Key': key })).status,
      400,
    )
  }))
