const env = require('./env')
const { OpenAI } = require('openai')
const z = require('zod')
const client = new OpenAI({ apiKey: env('OPENAI_API_KEY'), timeout: 30000, maxRetries: 0 })
const model = env('OPENAI_MODEL')
const prompt = z.string().trim().min(1).max(1200)
async function answer(messages) {
  const result = await client.chat.completions.create({
    model,
    messages,
    max_completion_tokens: 400,
    store: false,
  })
  const text = result.choices[0]?.message.content
  if (!text) throw Error('No text returned')
  return { text, usage: result.usage }
}
module.exports = { client, model, prompt, answer }
