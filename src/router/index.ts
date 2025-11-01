import { createRouter, createWebHistory } from 'vue-router'
import ProfileCard from '../components/ProfileCard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ProfileCard,
    },
  ],
})

export default router
