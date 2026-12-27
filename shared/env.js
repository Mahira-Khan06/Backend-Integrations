require('dotenv').config({ quiet: true })
module.exports = function env(name) {
  const value = process.env[name]?.trim()
  if (!value) throw Error('Set ' + name + ' in .env')
  return value
}
