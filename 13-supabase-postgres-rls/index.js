const { login, unwrap } = require('../shared/supabase')
async function run() {
  const { db } = await login()
  try {
    const notes = () => db.from('notes')
    const item = unwrap(await notes().insert({ body: 'A private note' }).select().single())
    console.log(unwrap(await notes().select().eq('id', item.id)))
    unwrap(await notes().update({ body: 'Edited' }).eq('id', item.id))
    unwrap(await notes().delete().eq('id', item.id))
  } finally {
    await db.auth.signOut({ scope: 'local' })
  }
}
run().catch((err) => {
  console.error('Check login and SQL setup', err.code)
  process.exitCode = 1
})
