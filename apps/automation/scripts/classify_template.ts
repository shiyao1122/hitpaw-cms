import { TEMPLATE_CLASSIFICATION_RULES, type TemplateKey } from '@ai-headless-cms/shared'

export async function main(topic: string): Promise<{ templateKey: TemplateKey }> {
  const normalizedTopic = topic.toLowerCase()

  const matchedRule = TEMPLATE_CLASSIFICATION_RULES.find((rule) =>
    rule.keywords.some((keyword) => normalizedTopic.includes(keyword)),
  )

  return {
    templateKey: matchedRule?.templateKey ?? 'generator_landing_v1',
  }
}
