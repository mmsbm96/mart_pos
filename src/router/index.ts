import { createRouter, createWebHistory } from 'vue-router'
import POS from '../views/POS.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'pos',
      component: POS
    }
  ]
})

export default router
