const { login, unwrap } = require('../shared/supabase')
async function run() {
  const { db, user } = await login()
  const id = crypto.randomUUID()
  const path = user.id + '/' + id + '.txt'
  const bucket = db.storage.from('private-demo')
  const channel = db.channel('uploads-' + id)
  try {
    let received
    const event = new Promise((resolve) => {
      received = resolve
    })
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(Error('Timeout')), 10000)
      channel
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'uploads', filter: 'id=eq.' + id },
          received,
        )
        .subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            clearTimeout(timeout)
            resolve()
          }
        })
    })
    unwrap(
      await bucket.upload(path, Buffer.from('Hello from a private bucket'), {
        contentType: 'text/plain',
      }),
    )
    unwrap(await db.from('uploads').insert({ id, path }))
    const result = await Promise.race([
      event,
      require('node:timers/promises').setTimeout(8000, null, { ref: false }),
    ])
    if (!result) throw Error('No realtime event')
    console.log('Received', result.new.path)
    console.log(await unwrap(await bucket.download(path)).text())
  } finally {
    await db.removeChannel(channel)
    await db.auth.signOut({ scope: 'local' })
  }
}
run().catch((err) => {
  console.error('Check login, policies and Realtime', err.code)
  process.exitCode = 1
})
