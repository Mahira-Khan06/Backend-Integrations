const env = require('./env')
const { createClient } = require('@supabase/supabase-js')
function unwrap({ error, data }) {
  if (error) throw error
  return data
}
async function login() {
  const db = createClient(env('SUPABASE_URL'), env('SUPABASE_PUBLISHABLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  const { user } = unwrap(
    await db.auth.signInWithPassword({
      email: env('DEMO_EMAIL'),
      password: env('DEMO_PASSWORD'),
    }),
  )
  return { db, user }
}
module.exports = { login, unwrap }
