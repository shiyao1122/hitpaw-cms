import { buildPageExperience, injectExperienceIntoPage, parsePage } from '@ai-headless-cms/shared'

interface DecoratePageExperienceInput {
  pageJson: unknown
  cta: string
}

export async function main(input: DecoratePageExperienceInput) {
  const page = parsePage(input.pageJson)
  const experience = buildPageExperience({
    templateKey: page.templateKey,
    topic: page.topic,
    cta: input.cta,
  })

  return injectExperienceIntoPage(page, experience)
}
