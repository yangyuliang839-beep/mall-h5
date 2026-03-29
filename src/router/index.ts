import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Category from '../views/Category.vue'
import Cart from '../views/Cart.vue'
import Profile from '../views/Profile.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home, meta: { tab: 'home' } },
    { path: '/category', name: 'category', component: Category, meta: { tab: 'category' } },
    { path: '/cart', name: 'cart', component: Cart, meta: { tab: 'cart' } },
    { path: '/profile', name: 'profile', component: Profile, meta: { tab: 'profile' } },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
