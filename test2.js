const fs = require('fs')
const { z } = require('zod')
const { zodTextFormat } = require('openai/helpers/zod')

const corpus = fs.readFileSync('./alice.txt', 'utf-8')
const checks = require('./checks.json')

const main = async () => {
  const start = Date.now()

  const requestBody = {
      model: 'gpt-4.1-mini',
      instructions: 'You are helping me run a topical audit by locating verbatim excerpts from the transcript that relate to each check.',
      input: `Transcript:\n${corpus}`,
      text: {
        format: zodTextFormat(
          z.object({
            checks: z
              .array(
                z.union(
                  checks.map(c => {
                    const obj = z.object({
                      check: z.literal(c.split(':')[0]),
                      excerpts: z.array(z.string()).max(3).describe('Up to 3 short verbatim excerpts relevant to the check word or phrase; empty if none'),
                    })
                    return c.includes(':') ? obj.describe(c.split(':')[1]) : obj
                  })
                )
              )
              .length(checks.length),
          }),
          'audit'
        ),
      },
  }

  const response = await fetch('http://localhost:8080/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(requestBody),
  })

  if (!response.ok) throw new Error(await response.text())

  const result = await response.json()
  const audit = JSON.parse(result.output_text)

  audit.checks.forEach(r =>
    console.log(`${r.excerpts.length ? '✓' : '✗'} ${r.check}${r.excerpts.length ? ` → \x1b[2m${r.excerpts.join(' · ')}\x1b[0m` : ''}`)
  )
  console.log(`\x1b[2m${result.model} ${result.usage.total_tokens.toLocaleString()}t ${Math.round((Date.now() - start) / 1000)}s\x1b[0m`)
}

main()
