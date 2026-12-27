const env = require('../shared/env')
const client = new (require('pg').Client)({ connectionString: env('DATABASE_URL') })
async function setup() {
  await client.connect()
  await client.query(require('node:fs').readFileSync('setup.sql', 'utf8'))
  console.log('Passages table ready')
}
setup()
  .catch((err) => {
    console.error(err.code)
    process.exitCode = 1
  })
  .finally(() => client.end())
