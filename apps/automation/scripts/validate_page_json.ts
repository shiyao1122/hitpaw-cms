import { parsePage } from '@ai-headless-cms/shared'

export async function main(pageJson: unknown) {
  return parsePage(pageJson)
}
