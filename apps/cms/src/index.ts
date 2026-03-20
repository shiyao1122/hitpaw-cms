import type { Core } from '@strapi/strapi'
import { parsePage } from './utils/page-validation'

const PAGE_UID = 'api::page.page'

export default {
  register() {},

  bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.db.lifecycles.subscribe({
      models: [PAGE_UID],
      async beforeCreate(event) {
        parsePage(event.params.data)
      },
      async beforeUpdate(event) {
        if (event.params.data) {
          const currentPage = await strapi.documents(PAGE_UID).findOne({
            documentId: event.params.where?.documentId,
            status: 'draft',
          })

          parsePage({
            ...currentPage,
            ...event.params.data,
          })
        }
      },
    })
  },
}
