import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
      {
          path: '/',
          component: () => import('@/views/Home.vue'),
      },
      {
          path: '/submit-word',
          component: () => import('@/views/SubmitWord.vue'),
      },
  ],
})

export default router
