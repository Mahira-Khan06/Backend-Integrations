const functions = require('firebase-functions/v1')
const { welcome } = require('./welcome')
exports.onSignup = functions
  .runWith({ secrets: ['RESEND_API_KEY', 'WELCOME_FROM'] })
  .auth.user()
  .onCreate((user) => welcome(user))
