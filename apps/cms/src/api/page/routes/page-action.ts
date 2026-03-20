export default {
  routes: [
    {
      method: 'POST',
      path: '/page-actions/:documentId/publish',
      handler: 'page-action.publish',
      config: {
        auth: false,
      },
    },
  ],
}
