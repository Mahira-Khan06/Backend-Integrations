const { app, start, z, env } = require('../shared/api')()
const { client, model, prompt, answer } = require('../shared/ai')
const { zodResponseFormat, zodFunction } = require('openai/helpers/zod')
const Task = z.strictObject({ title: z.string(), priority: z.enum(['low', 'medium', 'high']) })
app.post('/task', async (req, res) => {
  const result = await client.chat.completions.parse({
    model,
    store: false,
    max_completion_tokens: 200,
    messages: [
      { role: 'system', content: 'Extract one task.' },
      { role: 'user', content: prompt.parse(req.body?.prompt) },
    ],
    response_format: zodResponseFormat(Task, 'task'),
  })
  const task = result.choices[0].message.parsed
  if (!task) return res.sendStatus(422)
  res.json(Task.parse(task))
})
const Product = z.strictObject({ item: z.enum(['pen', 'book']) })
app.post('/stock', async (req, res) => {
  const messages = [{ role: 'user', content: prompt.parse(req.body?.prompt) }]
  const result = await client.chat.completions.create({
    model,
    messages,
    store: false,
    max_completion_tokens: 150,
    tools: [
      zodFunction({
        name: 'lookup_stock',
        description: 'Look up inventory',
        parameters: Product,
      }),
    ],
    tool_choice: 'required',
    parallel_tool_calls: false,
  })
  const message = result.choices[0].message
  const call = message.tool_calls?.[0]
  if (call?.function?.name !== 'lookup_stock') return res.sendStatus(422)
  const { item } = Product.parse(JSON.parse(call.function.arguments))
  const stock = { pen: 8, book: 3 }[item]
  const { text } = await answer([
    ...messages,
    message,
    { role: 'tool', tool_call_id: call.id, content: JSON.stringify({ item, stock }) },
  ])
  res.json({ item, stock, text })
})
start()
