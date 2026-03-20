import { errors } from '@strapi/utils'

const PAGE_UID = 'api::page.page'

export default {
  async publish(ctx: any) {
    const { documentId } = ctx.params
    const internalToken = ctx.request.headers['x-internal-token']
    const expectedToken = process.env.CMS_INTERNAL_TOKEN

    if (!documentId) {
      throw new errors.ValidationError('documentId is required')
    }

    if (!expectedToken || internalToken !== expectedToken) {
      throw new errors.UnauthorizedError('Invalid internal token')
    }

    const page = await strapi.documents(PAGE_UID).findOne({
      documentId,
      status: 'draft',
    })

    if (!page) {
      throw new errors.NotFoundError('Page draft not found')
    }

    if (page.reviewStatus !== 'approved') {
      throw new errors.ValidationError('Only approved pages can be published')
    }

    const publishedEntries = await strapi.documents(PAGE_UID).publish({
      documentId,
    })

    ctx.body = {
      data: publishedEntries?.entries ?? publishedEntries,
    }
  },
}
