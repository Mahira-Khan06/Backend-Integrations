const { app, start, z, env } = require('../shared/api')()
const weather = require('./weather')
app.get('/weather', async (req, res) => {
  const coords = z
    .object({
      lat: z.coerce.number().min(-90).max(90),
      lon: z.coerce.number().min(-180).max(180),
    })
    .parse(req.query)
  res.json(await weather(coords.lat, coords.lon))
})
start()
