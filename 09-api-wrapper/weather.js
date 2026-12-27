const { setTimeout: wait } = require('node:timers/promises')
const cache = new Map()
let pausedUntil = 0
module.exports = async function weather(lat, lon, request = fetch) {
  const key = lat + ',' + lon
  const cached = cache.get(key)
  if (cached?.until > Date.now()) return cached.value
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.search = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m',
  })
  for (let attempt = 0; attempt < 3; attempt++) {
    if (pausedUntil > Date.now()) throw Object.assign(Error(), { status: 429 })
    const r = await request(url, { signal: AbortSignal.timeout(4000) }).catch(() => null)
    if (r?.ok) {
      const value = (await r.json()).current
      if (cache.size >= 100) cache.delete(cache.keys().next().value)
      cache.set(key, { value, until: Date.now() + 300000 })
      return value
    }
    if (r?.status === 429) {
      const seconds = Number(r.headers.get('Retry-After')) || 60
      pausedUntil = Date.now() + Math.max(1, seconds) * 1000
      throw Object.assign(Error(), { status: 429 })
    }
    if (r && r.status < 500) break
    if (attempt < 2) await wait(200 * 2 ** attempt)
  }
  throw Error('Weather unavailable')
}
