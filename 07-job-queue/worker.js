const { Worker } = require('bullmq')
const send = require('../shared/mail')
const fs = require('node:fs/promises')
const sharp = require('sharp')
const worker = new Worker(
  'integration-jobs',
  async (job) => {
    if (process.env.DEMO_RETRY === 'true' && job.attemptsMade === 0)
      throw Error('Simulated failure')
    if (job.name === 'mail') return send('Welcome', 'Hello ' + job.data.name + '!')
    if (job.name !== 'thumbnail' || !/^[a-f0-9-]{36}$/.test(job.id))
      throw Error('Unknown task')
    await fs.mkdir('output', { recursive: true })
    const file = 'output/' + job.id + '.jpg'
    await sharp(Buffer.from(job.data.image, 'base64'), { limitInputPixels: 4000000 })
      .resize(160, 160)
      .jpeg()
      .toFile(file)
    return { file }
  },
  { connection: { host: '127.0.0.1', port: 6379 } },
)
worker.on('failed', (job) => console.warn('Attempt failed', job?.id))
worker.on('error', (err) => console.warn(err.name))
