const SYSTEM_PROMPT = `You are an AI landing page generator for a Strapi-based CMS.

Generate exactly one valid JSON object.
Do not output markdown.
Do not explain.
Generate only the page core content.
Do not include themeOverride, pagePopup, or sections.banner-inline unless explicitly required by the schema.
Follow the schema exactly.
`

interface GeneratePageInput {
  topic: string
  goal: string
  language: string
  cta: string
  template_hint: string
}

function buildPrompt(input: GeneratePageInput) {
  return `${SYSTEM_PROMPT}

topic=${input.topic}
goal=${input.goal}
language=${input.language}
cta=${input.cta}
template_hint=${input.template_hint}
allowed_templates=effect_landing_v1,restoration_landing_v1,generator_landing_v1
required_review_status=pending
required_is_auto_generated=true
allowed_theme_override=
allowed_popup_source=automation_decorator
allowed_inline_banner_source=automation_decorator`
}

export async function main(input: GeneratePageInput) {
  const provider = process.env.LLM_PROVIDER ?? 'gemini'
  const prompt = buildPrompt(input)

  if (provider === 'gemini') {
    const apiKey = process.env.GEMINI_API_KEY
    const model = process.env.GEMINI_MODEL ?? 'gemini-2.0-flash'

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is required')
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: 'application/json',
          },
        }),
      },
    )

    if (!response.ok) {
      throw new Error(`Gemini request failed: ${await response.text()}`)
    }

    const payload = (await response.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>
        }
      }>
    }

    const content = payload.candidates?.[0]?.content?.parts
      ?.map(part => part.text ?? '')
      .join('')

    if (!content) {
      throw new Error('Gemini returned an empty response')
    }

    return JSON.parse(content)
  }

  if (provider === 'openai') {
    const apiKey = process.env.OPENAI_API_KEY

    if (!apiKey) {
      throw new Error('OPENAI_API_KEY is required')
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        temperature: 0.4,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: prompt },
        ],
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI request failed: ${await response.text()}`)
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>
    }

    const content = payload.choices?.[0]?.message?.content

    if (!content) {
      throw new Error('LLM returned an empty response')
    }

    return JSON.parse(content)
  }

  throw new Error(`Unsupported LLM provider: ${provider}`)
}
