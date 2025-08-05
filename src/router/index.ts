import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router'
import { useLoaderStore } from '@/stores/useLoaderStore'

import { ref } from 'vue'
import Home from '../views/external/Home.vue'
import About from '../views/external/About.vue'
import Contact from '../views/external/Contact.vue'
import Blog from '../views/external/Blog.vue'
import CategoryProducts from '../views/external/CategoryProducts.vue'
import ProductDetails from '../views/external/ProductDetails.vue'
import Cart from '../views/external/Cart.vue'
import Login from '@/views/external/Login.vue'
import Profile from '@/views/internal/UserProfile.vue'
import Register from '@/views/external/Register.vue'
import ResetPassword from '@/views/external/ResetPassword.vue'
import Checkout from '@/views/internal/Checkout.vue'
import { useAuthStore } from '@/stores/useAuthStore.ts'
const previousRoute = ref<string | null>(null)
const routes: RouteRecordRaw[] = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/blog', name: 'Blog', component: Blog },

  {
    path: '/products',
    name: 'CategoryProducts',
    component: CategoryProducts
    // You can access `category` via query param (e.g., /products?category=outdoor)
  },
  {
    path: '/product/:slug',
    name: 'ProductDetails',
    component: ProductDetails,
    props: true
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/register',
    name: 'register',
    component: Register
  },
  {
    path: '/reset-password',
    name: 'ResetPassword',
    component: ResetPassword
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { requiresAuth: true }
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes,
})
router.beforeEach((to, _from, next) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isLoggedIn()) {
    // send to login & keep intended destination
    next({ name: 'Login', query: { redirect: to.fullPath } });
  } else {
    next();
  }
});


router.beforeEach((to, from, next) => {
  const loader = useLoaderStore()
  loader.start()
  setTimeout(() => next(), 300) // add small delay for animation
})

router.afterEach(() => {
  const loader = useLoaderStore()
  loader.stop()
})
export { router, previousRoute }
export default router
