const { app, start, z, env } = require('../shared/api')()
const { Queue } = require('bullmq')
const { read, clean } = require('../shared/image')
const queue = new Queue('integration-jobs', { connection: { host: '127.0.0.1', port: 6379 } })
async function submit(res, name, data) {
  const job = await queue.add(name, data, {
    jobId: crypto.randomUUID(),
    attempts: 3,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: 10,
    removeOnFail: 5,
  })
  res.status(202).json({ id: job.id })
}
app.post('/mail', (req, res) =>
  submit(res, 'mail', { name: z.string().trim().min(1).max(40).parse(req.body?.name) }),
)
app.post('/thumbnail', read, clean, (req, res) =>
  submit(res, 'thumbnail', { image: req.image.toString('base64') }),
)
app.get('/jobs/:id', async (req, res) => {
  const job = await queue.getJob(z.uuid().parse(req.params.id))
  if (!job) return res.sendStatus(404)
  res.json({
    state: await job.getState(),
    attempts: job.attemptsMade,
    result: job.returnvalue,
  })
})
start()
