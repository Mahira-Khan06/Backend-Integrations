const sharp = require('sharp')
const express = require('express')
exports.read = express.raw({ type: ['image/jpeg', 'image/png'], limit: '1mb', inflate: false })
exports.clean = async function (req, res, next) {
  if (!Buffer.isBuffer(req.body)) return res.sendStatus(415)
  try {
    const image = sharp(req.body, { limitInputPixels: 4000000, failOn: 'warning' })
    const { format } = await image.metadata()
    if (!['png', 'jpeg'].includes(format) || !req.is('image/' + format))
      return res.sendStatus(415)
    req.image = await image.jpeg().toBuffer()
    next()
  } catch {
    return res.sendStatus(400)
  }
}
