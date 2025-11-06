const functions = require('@google-cloud/functions-framework')
const { OpenAI } = require('openai')

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

functions.http('openai-responses', async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Methods', 'POST')
    res.set('Access-Control-Allow-Headers', 'Content-Type')
    res.set('Access-Control-Max-Age', '3600')
    res.status(204).send('')
  } else {
    try {
      const response = await openai.responses.create(req.body)
      res.status(200).json(response)
    } catch (error) {
      res.status(500).json({ error: error.message })
    }
  }
})
