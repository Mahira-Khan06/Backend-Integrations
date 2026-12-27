const { app, start, z, env } = require('../shared/api')()
const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3')
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner')
const { read, clean } = require('../shared/image')
const s3 = new S3Client({ region: env('AWS_REGION') })
const Bucket = env('S3_BUCKET')
app.post('/images', read, clean, async (req, res) => {
  const Key = 'demo/' + crypto.randomUUID() + '.jpg'
  await s3.send(
    new PutObjectCommand({ Bucket, Key, Body: req.image, ContentType: 'image/jpeg' }),
  )
  const url = await getSignedUrl(s3, new GetObjectCommand({ Bucket, Key }), { expiresIn: 120 })
  res.status(201).json({ Key, url })
})
start()
